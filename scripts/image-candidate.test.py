"""Software tests for the experimental skill; no generated-image/effect evidence."""
import copy
import importlib.util
import json
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile
import unittest
import zipfile

ROOT = Path(__file__).resolve().parent.parent
SKILL = ROOT / 'experimental/wuming-image-design'

def load(name, file):
    spec = importlib.util.spec_from_file_location(name, file)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module

PLAN = load('visual_plan', SKILL / 'scripts/visual_plan.py')
PACK = load('package_candidate', ROOT / 'scripts/package-image-experiment.py')


class CandidateTests(unittest.TestCase):
    def setUp(self):
        self.plan = json.loads((SKILL / 'examples/visual-plan.json').read_text())

    def test_prompt_only_preserves_brief_dimensions_and_no_execution_claim(self):
        out = PLAN.compile_plan(self.plan)
        self.assertEqual(out['status'], 'PROMPT_READY')
        self.assertEqual(out['provider_calls'], 0)
        self.assertFalse(out['image_quality_verified'])
        for field in ['brief', 'subject', 'style', 'technique', 'use']:
            self.assertIn(self.plan[field], out['prompt'])
        for d in self.plan['decisions']:
            self.assertIn(d['choice'], out['prompt'])
            self.assertNotIn(d['because'], out['prompt'])

    def test_observed_tool_settings_are_typed_not_guessed(self):
        self.plan['capabilities']['source'] = 'Synthetic tool schema for software testing only'
        self.plan['capabilities']['settings'] = {'quality': {'type': 'string', 'enum': ['medium', 'high']}}
        self.plan['parameters'] = {'quality': 'high'}
        self.assertEqual(PLAN.compile_plan(self.plan)['supported_parameters'], {'quality': 'high'})
        self.plan['parameters']['quality'] = 'invented'
        with self.assertRaises(PLAN.PlanError): PLAN.compile_plan(self.plan)

    def test_unknown_setting_rejected(self):
        self.plan['parameters'] = {'seed': 1234}
        with self.assertRaises(PLAN.PlanError): PLAN.compile_plan(self.plan)

    def test_invalid_types_and_numeric_limits(self):
        self.plan['capabilities']['settings'] = {'width': {'type': 'integer', 'minimum': 512, 'maximum': 2048}}
        for value in [True, '1024', 0, 4096, float('inf')]:
            self.plan['parameters'] = {'width': value}
            with self.assertRaises(PLAN.PlanError): PLAN.compile_plan(self.plan)

    def test_no_text_cannot_erase_requested_copy(self):
        self.plan['required_text'] = ['周末读书会 / 12月12日']
        with self.assertRaises(PLAN.PlanError): PLAN.compile_plan(self.plan)
        self.plan['no_text'] = False
        self.assertIn('周末读书会 / 12月12日', PLAN.compile_plan(self.plan)['prompt'])

    def test_user_count_and_budget_cannot_be_expanded(self):
        self.plan['output']['count'] = 2
        with self.assertRaises(PLAN.PlanError): PLAN.compile_plan(self.plan)
        self.plan['output']['count'] = 1
        self.plan['capabilities']['settings'] = {'n': {'type': 'integer'}}
        self.plan['parameters'] = {'n': 2}
        with self.assertRaises(PLAN.PlanError): PLAN.compile_plan(self.plan)
        self.plan['parameters'] = {}
        self.plan['budget']['allow_paid'] = True
        with self.assertRaises(PLAN.PlanError): PLAN.compile_plan(self.plan)

    def test_missing_edit_target_blocks_instead_of_making_a_lookalike(self):
        self.plan['mode'] = 'edit'
        self.plan['preserve'] = ['人物身份、服装、姿态和裁切']
        self.plan['capabilities'].update(editing=True, reference_input=True)
        out = PLAN.compile_plan(self.plan)
        self.assertEqual(out['status'], 'BLOCKED')
        self.assertIn('MISSING_EDIT_TARGET', out['blockers'])
        self.assertIn(self.plan['preserve'][0], out['prompt'])

    def test_reference_edit_requires_observed_reference_capability(self):
        self.plan.update(mode='edit', preserve=['原人物身份'])
        self.plan['references'] = [{'id': 'synthetic-user-target', 'role': 'edit-target', 'available': True}]
        self.plan['capabilities']['editing'] = True
        self.assertIn('REFERENCE_INPUT_UNAVAILABLE', PLAN.compile_plan(self.plan)['blockers'])
        self.plan['capabilities']['reference_input'] = True
        self.assertEqual(PLAN.compile_plan(self.plan)['status'], 'PLAN_READY')

    def test_unavailable_requested_identity_reference_cannot_be_silently_dropped(self):
        self.plan['mode'] = 'generate'
        self.plan['capabilities'].update(generation=True, reference_input=True)
        self.plan['references'] = [{'id': 'requested-identity-photo', 'role': 'identity', 'available': False}]
        self.assertIn('MISSING_REFERENCE_INPUT', PLAN.compile_plan(self.plan)['blockers'])
        self.plan['references'][0]['available'] = True
        self.assertEqual(PLAN.compile_plan(self.plan)['status'], 'PLAN_READY')

    def test_critique_without_access_is_not_inspected(self):
        self.plan['mode'] = 'critique'
        self.plan['capabilities']['inspection'] = True
        self.assertIn('OUTPUT_NOT_INSPECTED', PLAN.compile_plan(self.plan)['blockers'])
        self.assertNotIn('scores', PLAN.compile_plan(self.plan))

    def test_capability_missing_does_not_block_text_only_use(self):
        self.plan['mode'] = 'generate'
        self.assertIn('GENERATION_CAPABILITY_UNAVAILABLE', PLAN.compile_plan(self.plan)['blockers'])
        self.plan['mode'] = 'prompt-only'
        self.assertFalse(PLAN.compile_plan(self.plan)['blockers'])

    def test_cli_stdin_and_blocked_exit_codes_from_another_working_directory(self):
        with tempfile.TemporaryDirectory() as temp:
            command = [sys.executable, str(SKILL / 'scripts/visual_plan.py')]
            r = subprocess.run(command, input=json.dumps(self.plan), text=True, capture_output=True, cwd=temp)
            self.assertEqual(r.returncode, 0, r.stderr)
            self.assertEqual(json.loads(r.stdout)['status'], 'PROMPT_READY')
            self.plan['mode'] = 'generate'
            r = subprocess.run(command, input=json.dumps(self.plan), text=True, capture_output=True, cwd=temp)
            self.assertEqual(r.returncode, 2)
            r = subprocess.run(command, input='not json', text=True, capture_output=True, cwd=temp)
            self.assertEqual(r.returncode, 1)
            self.assertEqual(json.loads(r.stderr)['provider_calls'], 0)

    def test_standalone_zip_is_reproducible_and_relocatable(self):
        with tempfile.TemporaryDirectory() as temp:
            temp = Path(temp)
            a, b = temp / 'a.zip', temp / 'b.zip'
            first, second = PACK.package(SKILL, a), PACK.package(SKILL, b)
            self.assertEqual(first['sha256'], second['sha256'])
            self.assertEqual(len(first['files']), 33)
            with zipfile.ZipFile(a) as z: z.extractall(temp / 'installed')
            target = temp / 'installed/wuming-image-design'
            r = subprocess.run([sys.executable, str(target / 'scripts/visual_plan.py'), str(target / 'examples/visual-plan.json')], cwd=temp, capture_output=True, text=True)
            self.assertEqual(r.returncode, 0, r.stderr)
            self.assertEqual(json.loads(r.stdout)['provider_calls'], 0)
            with self.assertRaises(FileExistsError): PACK.package(SKILL, a)

    def test_package_refuses_an_external_reference_dependency(self):
        with tempfile.TemporaryDirectory() as temp:
            temp = Path(temp)
            clone = temp / 'wuming-image-design'
            shutil.copytree(SKILL, clone, ignore=shutil.ignore_patterns('._*', '__pycache__'))
            with (clone / 'SKILL.md').open('a') as f: f.write('\n[missing](../private-file.md)\n')
            with self.assertRaises(ValueError): PACK.package(clone, temp / 'candidate.zip')

    def test_portable_chat_document_has_real_knowledge_and_resolved_links(self):
        with tempfile.TemporaryDirectory() as temp:
            a, b = Path(temp) / 'a.md', Path(temp) / 'b.md'
            first = PACK.portable_text(SKILL, a)
            self.assertEqual(first['sha256'], PACK.portable_text(SKILL, b)['sha256'])
            text = a.read_text()
            anchors = set(re.findall(r'<a id="([^"]+)"', text))
            for link in re.findall(r'\]\(([^)\s]+)\)', text):
                if link.startswith('#'):
                    self.assertIn(link[1:], anchors)
                else:
                    self.assertRegex(link, r'^[a-z]+:|^//')
            subjects = {row['path'] for row in first['source_files'] if row['path'].startswith('references/subjects/')}
            self.assertEqual(len(subjects), 9)
            self.assertIn('CHAT_DOCUMENT_NOT_NATIVE_SKILL_INSTALL', first['mode'])
            self.assertEqual(first['provider_calls'], 0)
            self.assertIn((SKILL/'references/subjects/product.md').read_text().strip(), text)
            with self.assertRaises(FileExistsError): PACK.portable_text(SKILL, a)

    def test_portable_document_rejects_a_dependency_not_included_in_text(self):
        with tempfile.TemporaryDirectory() as temp:
            temp = Path(temp)
            clone = temp / 'wuming-image-design'
            shutil.copytree(SKILL, clone, ignore=shutil.ignore_patterns('._*', '__pycache__'))
            with (clone / 'SKILL.md').open('a') as f: f.write('\n[private](../private.md)\n')
            with self.assertRaises(ValueError): PACK.portable_text(clone, temp/'chat.md')
            self.assertFalse((temp/'chat.md').exists())


if __name__ == '__main__':
    unittest.main(verbosity=2)
