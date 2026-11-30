"""Build and verify the private Image Design experimental ZIP; never publish."""
import argparse
import hashlib
import json
from pathlib import Path, PurePosixPath
import re
import zipfile

ROOT = Path(__file__).resolve().parent.parent


def package(source, destination):
    source = source.resolve()
    if source.name != 'wuming-image-design' or not (source / 'SKILL.md').is_file():
        raise ValueError('Use a complete wuming-image-design skill directory')
    if destination.exists():
        raise FileExistsError('Will not overwrite an existing candidate')
    files = []
    for file in sorted(source.rglob('*')):
        if any(p.startswith('._') or p in ['__pycache__', '.DS_Store'] for p in file.relative_to(source).parts):
            continue
        if file.is_symlink():
            raise ValueError('No symlinks in standalone candidates')
        if file.is_file():
            files.append(file)
    inventory = {str(file.relative_to(source)) for file in files}
    for file in files:
        if file.suffix != '.md':
            continue
        for link in re.findall(r'\]\(([^)\s]+)\)', file.read_text()):
            link = link.split('#')[0]
            if not link or re.match(r'^[a-z]+:|^//', link, re.I):
                continue
            target = (file.parent / link).resolve()
            if source not in target.parents or str(target.relative_to(source)) not in inventory:
                raise ValueError('Missing/external dependency: ' + link)
    destination.parent.mkdir(parents=True, exist_ok=True)
    records = []
    with zipfile.ZipFile(destination, 'x', compression=zipfile.ZIP_DEFLATED) as archive:
        for file in files:
            relative = source.name + '/' + file.relative_to(source).as_posix()
            data = file.read_bytes()
            # Fixed metadata makes the archive reproducible; source hashes prove bytes.
            info = zipfile.ZipInfo(relative, date_time=(2026, 12, 1, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = 0o100644 << 16
            archive.writestr(info, data)
            records.append({'path': relative, 'sha256': hashlib.sha256(data).hexdigest()})
    with zipfile.ZipFile(destination) as archive:
        if archive.testzip() is not None or len(archive.namelist()) != len(records):
            raise ValueError('Candidate archive verification failed')
        for record in records:
            rel = PurePosixPath(record['path'])
            if '..' in rel.parts or rel.is_absolute() or hashlib.sha256(archive.read(record['path'])).hexdigest() != record['sha256']:
                raise ValueError('Candidate content mismatch')
    return {'status': 'PRIVATE_EXPERIMENTAL_NOT_RELEASED', 'version': '0.3.0-experimental',
            'archive': destination.name, 'sha256': hashlib.sha256(destination.read_bytes()).hexdigest(),
            'files': records, 'provider_calls': 0, 'image_quality_verified': False}


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('destination', type=Path)
    parser.add_argument('--source', type=Path, default=ROOT / 'experimental/wuming-image-design')
    args = parser.parse_args()
    result = package(args.source, args.destination)
    args.destination.with_suffix('.manifest.json').write_text(json.dumps(result, indent=2) + '\n')
    print(json.dumps({k: v for k, v in result.items() if k != 'files'}, indent=2))
