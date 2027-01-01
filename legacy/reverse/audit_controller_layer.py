#!/usr/bin/env python3
"""Task 6：控制层职责审计（只读，不改代码）。

统计 controllers 包中每个源文件的：
  - 行数、顶层函数数、导出方法数（beego action 候选）
  - 直接依赖 gorm / models.EnsureDB 的行数（数据访问泄漏点）
  - 直接依赖 net/http 与 beego web 的行数（HTTP 契约）
  - 包内私有函数中被其他文件引用（说明已是共享辅助）
输出 docs/analysis/controller-layer-audit.json，供对齐报告与后续收口使用。
"""
import json
import re
from pathlib import Path

ROOT = Path('/Users/sfairy/项目/FcxWeb')
SRC = ROOT / 'backend' / 'src'
OUT = ROOT / 'docs' / 'analysis' / 'controller-layer-audit.json'

FUNC_RE = re.compile(r'^func (?:\(([^)]*)\) )?([A-Za-z][A-Za-z0-9_]*)\(', re.M)
DB_PATTERNS = [
    re.compile(r'\bgorm\.DB\b'),
    re.compile(r'\bmodels\.EnsureDB\(\)'),
    re.compile(r'\bglobal\.DB\b'),
]
HTTP_PATTERNS = [
    re.compile(r'\bweb\.Controller\b'),
    re.compile(r'\bhttp\.Request\b'),
    re.compile(r'\bbctx\.'),
    re.compile(r'ctx\.(Input|Output|ServeJSON|JSON|SetStatus|Ctx)'),
]


def count_patterns(text, patterns):
    return sum(len(p.findall(text)) for p in patterns)


def main():
    files = sorted((SRC / 'controllers').glob('*.go'))
    all_funcs = {}
    for f in files:
        text = f.read_text(encoding='utf-8')
        names = [(m.group(2), bool(m.group(1))) for m in FUNC_RE.finditer(text)]
        all_funcs[f.name] = [n for n, _ in names]

    # 跨文件引用索引：某私有函数被多少个其他文件用到
    texts = {f: f.read_text(encoding='utf-8') for f in files}
    report = []
    for f in files:
        text = texts[f]
        names = [(m.group(2), bool(m.group(1))) for m in FUNC_RE.finditer(text)]
        exported = [n for n, is_method in names if not n[0].islower()]
        private = [n for n, is_method in names if n[0].islower()]
        shared = []
        for n in private:
            users = [g for g in files if g != f and re.search(r'\b%s\b' % re.escape(n), texts[g])]
            if users:
                shared.append((n, len(users)))
        report.append({
            'file': f.name,
            'lines': len(text.splitlines()),
            'funcs': len(names),
            'exported': len(exported),
            'private': len(private),
            'shared_private': shared,
            'db_access_lines': count_patterns(text, DB_PATTERNS),
            'http_lines': count_patterns(text, HTTP_PATTERNS),
        })

    payload = {
        'generated': 'Task 6 controller layer audit',
        'files': len(report),
        'total_funcs': sum(r['funcs'] for r in report),
        'total_exported': sum(r['exported'] for r in report),
        'total_private': sum(r['private'] for r in report),
        'total_shared_private': sum(len(r['shared_private']) for r in report),
        'total_db_access': sum(r['db_access_lines'] for r in report),
        'total_http_lines': sum(r['http_lines'] for r in report),
        'detail': sorted(report, key=lambda r: -r['db_access_lines']),
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(json.dumps({k: v for k, v in payload.items() if k != 'detail'}, ensure_ascii=False))


if __name__ == '__main__':
    main()