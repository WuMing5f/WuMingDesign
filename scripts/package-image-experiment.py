"""Build and verify the private Image Design experimental ZIP; never publish."""
import argparse
import hashlib
import json
from pathlib import Path, PurePosixPath
import re
import zipfile

ROOT = Path(__file__).resolve().parent.parent


def portable_text(source, destination):
    """Bundle the real instructions/knowledge for chat clients without file access."""
    source = source.resolve()
    if source.name != 'wuming-image-design' or not (source / 'SKILL.md').is_file():
        raise ValueError('Use a complete wuming-image-design skill directory')
    if destination.exists():
        raise FileExistsError('Will not overwrite an existing portable document')
    files = [source / 'SKILL.md'] + sorted(
        p for p in (source / 'references').rglob('*.md')
        if not any(part.startswith('._') for part in p.relative_to(source).parts))
    files.append(source / 'examples/visual-plan.json')
    if any(file.is_symlink() or source not in file.resolve().parents for file in files):
        raise ValueError('No external/symlink knowledge in the portable document')
    anchors = {file.resolve(): 'source-' + re.sub(r'[^a-z0-9]+', '-', file.relative_to(source).as_posix().lower()) for file in files}
    header = ('# WUMING Image Design · 0.3.0 experimental · 单文件试用版\n\n'
              '适用于能读取长文本/附件、但不能安装 Skills 的工具。请按下面的入口与相关知识处理用户需求，'
              '无需总结全文；选择任务相关章节即可。本文不等同于原生 Skill 安装，不包含可执行脚本。'
              '入口和知识中的 Python 校验步骤均为可选；本模式直接用文字执行，不要声称运行了未提供的脚本。'
              '章节中的原文件名只标明来源，不代表你已经访问过本地路径。\n\n'
              '有已授权、预算允许的生图工具就按用户要求调用；没有则交付完整提示词。'
              '只使用现有已授权额度，不购买或配置付费服务。不能读取本文或观察图片就明确说明。'
              '简版 Prompt、完整 Skill 与本模式分别记录，不混称正式视觉评测结果。\n\n')
    sections = []
    records = []
    for file in files:
        data = file.read_bytes()
        body = data.decode('utf-8')
        if file.name == 'SKILL.md':
            body = re.sub(r'\A---\n.*?\n---\n', '', body, count=1, flags=re.S)
        if file.suffix == '.md':
            def rewrite(match):
                link = match.group(1)
                if link.startswith('#') or re.match(r'^[a-z]+:|^//', link, re.I):
                    return match.group(0)
                target = (file.parent / link.split('#')[0]).resolve()
                if target not in anchors:
                    raise ValueError('Portable knowledge dependency missing: ' + link)
                return '](#' + anchors[target] + ')'
            body = re.sub(r'\]\(([^)\s]+)\)', rewrite, body)
        else:
            body = '```json\n' + body.rstrip() + '\n```\n'
        relative = file.relative_to(source).as_posix()
        sections.append('<a id="' + anchors[file.resolve()] + '"></a>\n\n## 来源：' + relative + '\n\n' + body.strip() + '\n')
        records.append({'path': relative, 'sha256': hashlib.sha256(data).hexdigest()})
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_text(header + '\n\n'.join(sections), encoding='utf-8')
    return {'file': destination.name, 'sha256': hashlib.sha256(destination.read_bytes()).hexdigest(),
            'mode': 'CHAT_DOCUMENT_NOT_NATIVE_SKILL_INSTALL', 'source_files': records,
            'provider_calls': 0, 'image_quality_verified': False}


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
    parser.add_argument('--portable-text', type=Path, help='Also build a self-contained chat knowledge document')
    args = parser.parse_args()
    if args.portable_text and args.portable_text.exists():
        parser.error('Will not overwrite an existing portable document')
    result = package(args.source, args.destination)
    if args.portable_text:
        result['portable_text'] = portable_text(args.source, args.portable_text)
    args.destination.with_suffix('.manifest.json').write_text(json.dumps(result, indent=2) + '\n')
    print(json.dumps({k: v for k, v in result.items() if k not in ['files', 'portable_text']}, indent=2))
    if args.portable_text:
        print(json.dumps({k: v for k, v in result['portable_text'].items() if k != 'source_files'}, indent=2))
