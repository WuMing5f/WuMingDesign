"""Offline verification of the Image Design candidate only; no host compatibility claim."""
import argparse
import hashlib
import json
from pathlib import Path, PurePosixPath
import re
import stat
import tempfile
import zipfile

ROOT = Path(__file__).resolve().parent.parent
ID = 'wuming-image-design'


def verify(root=ROOT):
    archive = root / 'packages/candidates/wuming-image-design-0.2.0-alpha.zip'
    manifest = json.loads((root / 'packages/candidates/manifest.json').read_text())
    record = next(r for r in manifest['archives'] if r['file'] == archive.name)
    blob = lambda data: hashlib.sha1(b'blob ' + str(len(data)).encode() + b'\0' + data).hexdigest()
    contents = archive.read_bytes()
    assert blob(contents) == record['git_blob'], 'Archive Git blob mismatch'
    expected = {r['path']: r['git_blob'] for r in record['source_files']}
    checked = 0
    with zipfile.ZipFile(archive) as package, tempfile.TemporaryDirectory(prefix='wuming-install-') as temp:
        names = package.namelist()
        assert len(names) == len(set(names)) == record['count'], 'Duplicate or missing entries'
        assert set(names) == set(expected), 'Archive inventory differs from manifest'
        assert package.testzip() is None, 'CRC mismatch'
        source_names = {ID + '/' + str(p.relative_to(root / 'skills' / ID)).replace('\\', '/')
                        for p in (root / 'skills' / ID).rglob('*')
                        if p.is_file() and not p.name.startswith('._') and p.name != '.DS_Store'}
        assert set(names) == source_names, 'Archive inventory differs from source'
        install = Path(temp) / '.agents/skills'
        for info in package.infolist():
            rel = PurePosixPath(info.filename)
            assert not rel.is_absolute() and '..' not in rel.parts and rel.parts[0] == ID, 'Unsafe archive path'
            assert not stat.S_ISLNK(info.external_attr >> 16), 'Archive symlink'
            data = package.read(info)
            assert blob(data) == expected[info.filename], 'Entry Git blob mismatch'
            assert data == (root / 'skills' / info.filename).read_bytes(), 'Candidate/source drift'
            target = install / info.filename
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(data)
        # Check every Markdown reference after relocation, including nested indexes.
        skill = (install / ID).resolve()
        for markdown in skill.rglob('*.md'):
            for link in re.findall(r'\]\(([^)\s]+)\)', markdown.read_text()):
                link = link.split('#')[0]
                if not link or re.match(r'^[a-z]+:|^//', link, re.I):
                    continue
                target = (markdown.parent / link).resolve()
                assert skill in target.parents and target.is_file(), 'Non-portable reference: ' + str(markdown) + ': ' + link
                checked += 1
    return {'status': 'PASS', 'skill': ID, 'files': len(names), 'relative_links': checked,
            'archive_sha256': hashlib.sha256(contents).hexdigest(),
            'source_bytes_identical': True, 'relocated_install_files_verified': True,
            'host_trigger_tested': False}


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--root', type=Path, default=ROOT)
    print(json.dumps(verify(parser.parse_args().root), indent=2))
