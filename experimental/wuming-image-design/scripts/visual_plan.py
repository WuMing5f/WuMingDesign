"""Validate a caller-authored visual plan and compile text. No model/network calls."""
import argparse
import json
from pathlib import Path
import sys


class PlanError(ValueError):
    pass


def ensure(condition, message):
    if not condition:
        raise PlanError(message)


def nonempty(value):
    return isinstance(value, str) and bool(value.strip())


def strings(value, label):
    ensure(isinstance(value, list) and all(nonempty(x) for x in value), label + ' must be a list of nonempty strings')


def integer(value):
    return isinstance(value, int) and not isinstance(value, bool)


def compile_plan(plan):
    ensure(isinstance(plan, dict) and plan.get('schema_version') == '0.3-experimental', 'Unsupported visual-plan schema')
    mode = plan.get('mode')
    ensure(mode in ['generate', 'edit', 'prompt-only', 'critique'], 'Invalid mode')
    for key in ['brief', 'subject', 'style', 'technique', 'use']:
        ensure(nonempty(plan.get(key)), key + ' is required')
    language = plan.get('language', 'zh-CN')
    ensure(language in ['zh-CN', 'en'], 'language must be zh-CN or en')
    for key in ['required', 'preserve', 'avoid', 'required_text']:
        strings(plan.get(key, []), key)
    ensure(not (plan.get('no_text') and plan.get('required_text')), 'no_text conflicts with required_text')
    direction = plan.get('direction')
    ensure(direction is None or direction in ['W%02d' % i for i in range(1, 9)], 'Invalid optional direction')
    decisions = plan.get('decisions')
    ensure(isinstance(decisions, list) and decisions, 'Provide contextual art-direction decisions')
    for decision in decisions:
        ensure(isinstance(decision, dict), 'Invalid decision')
        for key in ['dimension', 'choice', 'because', 'check', 'repair']:
            ensure(nonempty(decision.get(key)), 'Each decision needs ' + key)
    references = plan.get('references', [])
    ensure(isinstance(references, list), 'references must be a list')
    for reference in references:
        ensure(isinstance(reference, dict) and nonempty(reference.get('id')) and reference.get('role') in ['edit-target', 'identity', 'style', 'content'] and isinstance(reference.get('available'), bool), 'References require id, role and observed availability')
    output = plan.get('output', {})
    count = output.get('count', 1)
    ensure(integer(count) and count > 0, 'Output count must be a positive integer')
    aspect = output.get('aspect_ratio')
    if aspect is not None:
        ensure(isinstance(aspect, str), 'Invalid aspect ratio')
        try:
            a, b = map(float, aspect.split(':'))
            ensure(0 < a < float('inf') and 0 < b < float('inf'), 'Invalid aspect ratio')
        except (ValueError, TypeError):
            raise PlanError('Invalid aspect ratio')
    budget = plan.get('budget', {})
    ensure(budget.get('new_spend_cny_max') == 0 and budget.get('allow_paid') is False, 'This experimental candidate permits no new paid spend')
    ensure(integer(budget.get('max_outputs')) and count <= budget['max_outputs'], 'Requested outputs exceed the caller budget')
    ensure(integer(budget.get('max_corrections', 0)) and budget.get('max_corrections', 0) >= 0, 'Invalid correction allowance')
    caps = plan.get('capabilities', {})
    ensure(isinstance(caps, dict), 'capabilities must be an observed capability object')
    specs = caps.get('settings', {})
    parameters = plan.get('parameters', {})
    ensure(isinstance(specs, dict) and isinstance(parameters, dict), 'Invalid settings/parameters')
    if parameters:
        ensure(nonempty(caps.get('source')), 'Settings require an observed schema source')
    for key, value in parameters.items():
        ensure(key in specs and isinstance(specs[key], dict), 'Unsupported setting: ' + key)
        spec = specs[key]
        kind = spec.get('type')
        valid = {'string': isinstance(value, str), 'boolean': isinstance(value, bool),
                 'integer': integer(value), 'number': isinstance(value, (int, float)) and not isinstance(value, bool)}
        ensure(valid.get(kind, False), 'Wrong setting type: ' + key)
        if 'enum' in spec:
            ensure(value in spec['enum'], 'Unsupported setting value: ' + key)
        if kind in ['number', 'integer']:
            ensure(float('-inf') < value < float('inf'), 'Non-finite setting: ' + key)
            ensure('minimum' not in spec or value >= spec['minimum'], 'Setting below minimum: ' + key)
            ensure('maximum' not in spec or value <= spec['maximum'], 'Setting above maximum: ' + key)
    for key in ['n', 'count', 'num_images', 'num_outputs', 'number_of_images']:
        if key in parameters:
            ensure(parameters[key] == count, 'Image-count setting conflicts with the requested count/budget')
    blockers = []
    if mode == 'edit':
        if not any(r['role'] == 'edit-target' and r['available'] for r in references):
            blockers.append('MISSING_EDIT_TARGET')
        ensure(plan.get('preserve'), 'An edit needs explicit preservation invariants')
        if caps.get('editing') is not True:
            blockers.append('EDIT_CAPABILITY_UNAVAILABLE')
    if mode == 'generate' and caps.get('generation') is not True:
        blockers.append('GENERATION_CAPABILITY_UNAVAILABLE')
    if mode in ['generate', 'edit'] and any(not r['available'] for r in references):
        blockers.append('MISSING_REFERENCE_INPUT')
    if mode in ['generate', 'edit'] and any(r['available'] for r in references) and caps.get('reference_input') is not True:
        blockers.append('REFERENCE_INPUT_UNAVAILABLE')
    if mode == 'critique' and (caps.get('inspection') is not True or not any(r['available'] for r in references)):
        blockers.append('OUTPUT_NOT_INSPECTED')
    zh = language == 'zh-CN'
    labels = ['原始需求', '主体', '艺术风格', '表现技法', '使用场景'] if zh else ['Original brief', 'Subject', 'Style', 'Technique', 'Use']
    lines = [label + ': ' + plan[key] for label, key in zip(labels, ['brief', 'subject', 'style', 'technique', 'use'])]
    lines += [d['dimension'] + ': ' + d['choice'] for d in decisions]
    for key, label in [('required', '必须包含' if zh else 'Required'), ('preserve', '保持不变' if zh else 'Preserve'), ('avoid', '避免' if zh else 'Avoid')]:
        if plan.get(key):
            lines.append(label + ': ' + '; '.join(plan[key]))
    if references:
        lines.append(('参考图角色' if zh else 'Reference roles') + ': ' + '; '.join(r['id'] + '=' + r['role'] for r in references if r['available']))
    if plan.get('required_text'):
        lines.append(('准确文字，仅使用' if zh else 'Exact text only') + ': ' + json.dumps(plan['required_text'], ensure_ascii=False))
    if plan.get('no_text'):
        lines.append('不添加文字。' if zh else 'Do not add text.')
    if aspect:
        lines.append(('画面宽高比意图' if zh else 'Intended image aspect ratio') + ': ' + aspect)
    if mode != 'critique':
        lines.append(('输出图片数量' if zh else 'Requested image count') + ': ' + str(count))
    status = 'BLOCKED' if blockers else 'PROMPT_READY' if mode == 'prompt-only' else 'PLAN_READY'
    return {'status': status, 'mode': mode, 'prompt': '\n'.join(lines),
            'supported_parameters': parameters, 'blockers': blockers,
            'checks': [d['check'] for d in decisions],
            'repair_options': [{'when': d['check'], 'change': d['repair']} for d in decisions],
            'remaining_correction_allowance': budget.get('max_corrections', 0),
            'provider_calls': 0, 'image_quality_verified': False}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('plan', nargs='?', default='-', help='JSON file or - for stdin')
    parser.add_argument('--text', action='store_true', help='Emit just the compiled prompt')
    args = parser.parse_args()
    try:
        raw = sys.stdin.read() if args.plan == '-' else Path(args.plan).read_text(encoding='utf-8')
        result = compile_plan(json.loads(raw))
        print(result['prompt'] if args.text else json.dumps(result, ensure_ascii=False, indent=2))
        return 2 if result['blockers'] else 0
    except (PlanError, ValueError, OSError, TypeError, AttributeError) as error:
        print(json.dumps({'status': 'INVALID_PLAN', 'error': str(error), 'provider_calls': 0}, ensure_ascii=False), file=sys.stderr)
        return 1


if __name__ == '__main__':
    sys.exit(main())
