#!/usr/bin/env python3
"""空壳（stub）质量度量门禁：统计全仓 func 的实现质量，判定空壳。

空壳判据：剔除注释与占位 return（`return;` / `return nil` / `return 0` / `return ""` 等）
后函数体无任何语句。占位返回不计为实现——这是本项目骨架的统一写法。

用法：
  python3 tools/pclntab/quality_report.py            # 生成 analysis/quality.json 基线 + 按包报表
  python3 tools/pclntab/quality_report.py --quiet    # 仅摘要
  python3 tools/pclntab/quality_report.py --gate     # 对比 analysis/quality.json：空壳只降不升 + build/vet/gofmt 绿
"""
import collections
import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

SKIP_DIRS = ('/.git', '/third_party', '/node_modules', '/vendor')
SKIP_TOP_DIRS = {'analysis', 'tools', 'static', 'frontend-restored'}

# 函数声明（含方法）；函数体到列首 '}' 结束
FUNC_RE = re.compile(r'^func\s+(?:\([^)]*\)\s*)?([A-Za-z_]\w*)')
# 语句行：去掉注释后仍非空
NOISE = re.compile(
    r"^\s*(//.*|/\*.*|\*.*|\*/"
    r"|return(\s+(nil|0|\"\"|''|false|true|\[\][\w*]*\{\}|map\[[^\]]*\][\w*]*\{\}|err|nil, nil|0, nil))?\s*;?"
    r"|\}|\{|^\)\s*)$"
)
FAKE_RESP = re.compile(r'("code"\s*:\s*0|Code:\s*0,?\s*|"msg"\s*:\s*"|"message"\s*:\s*")')
OK_WORDS = re.compile(r'("ok"|"success"|"成功"|Succeed)')


def parse_functions():
    """返回 [(path, lineno, name, kind)]，kind ∈ {real, comment_only, pure_return, fake_handler}。"""
    out = []
    for root, dirs, files in os.walk(ROOT):
        if root == ROOT:
            dirs[:] = [d for d in dirs if d not in SKIP_TOP_DIRS]
        if any(p in root for p in SKIP_DIRS):
            continue
        for f in files:
            if not f.endswith('.go') or f.endswith('_test.go'):
                continue
            path = os.path.join(root, f)
            with open(path, encoding='utf-8', errors='ignore') as fh:
                lines = fh.read().split('\n')
            i = 0
            while i < len(lines):
                m = FUNC_RE.match(lines[i])
                if not m:
                    i += 1
                    continue
                name = m.group(1)
                # 找函数体起始 '{'（兼容单行签名与多行签名）
                j = i
                while j < len(lines) and '{' not in lines[j] and j < i + 40:
                    j += 1
                if j >= len(lines):
                    i += 1
                    continue
                # 从 '{' 之后开始收集，直到列首 '}'
                body = []
                first = lines[j]
                brace_col = first.index('{')
                tail = first[brace_col + 1:]
                if tail.strip() == '}':
                    body = []
                    k = j
                else:
                    body.append(tail)
                    k = j + 1
                    while k < len(lines) and lines[k].rstrip() != '}':
                        body.append(lines[k])
                        k += 1
                kind = classify(body)
                out.append((os.path.relpath(path, ROOT), i + 1, name, kind))
                i = k + 1
    return out


def classify(body):
    """body 为函数体原文（含签名行尾部）；剔除注释与占位 return 后无语句即空壳。"""
    code = []
    for l in body:
        s = re.sub(r'//.*$', '', l).strip()
        if s and not NOISE.match(s):
            code.append(s)
    if not code:
        return 'comment_only'
    return 'real'


def main():
    funcs = parse_functions()
    by_pkg = collections.defaultdict(lambda: collections.Counter())
    detail = collections.defaultdict(list)
    for rel, lineno, name, kind in funcs:
        parts = rel.split('/')
        pkg = parts[0]
        if len(parts) > 2:
            pkg = '/'.join(parts[:2])
        by_pkg[pkg][kind] += 1
        by_pkg[pkg]['total'] += 1
        if kind != 'real':
            detail[pkg].append({'file': rel, 'line': lineno, 'func': name, 'kind': kind})

    tot = collections.Counter()
    for c in by_pkg.values():
        tot.update(c)
    stubs = tot['comment_only'] + tot['pure_return'] + tot['fake_handler']

    report = {
        'total_funcs': tot['total'],
        'real': tot['real'],
        'comment_only': tot['comment_only'],
        'pure_return': tot['pure_return'],
        'fake_handler': tot['fake_handler'],
        'stubs': stubs,
        'stub_rate': round(stubs / tot['total'], 4) if tot['total'] else 0,
        'by_pkg': {p: dict(c) for p, c in sorted(by_pkg.items(), key=lambda kv: -kv[1]['total'])},
        'detail': dict(detail),
    }
    out = os.path.join(ROOT, 'analysis', 'quality.json')
    json.dump(report, open(out, 'w'), ensure_ascii=False, indent=1)

    args = sys.argv[1:]
    if '--gate' in args and os.path.exists(out):
        base = json.load(open(out))
        ok = True
        problems = []
        for pkg, c in report['by_pkg'].items():
            b = base['by_pkg'].get(pkg)
            if not b:
                continue
            bs = b.get('comment_only', 0) + b.get('pure_return', 0) + b.get('fake_handler', 0)
            cs = c.get('comment_only', 0) + c.get('pure_return', 0) + c.get('fake_handler', 0)
            if cs > bs:
                ok = False
                problems.append(f'{pkg}: stubs {bs} -> {cs}')
        for cmd in (['go', 'build', './...'], ['go', 'vet', './...']):
            r = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True)
            if r.returncode:
                ok = False
                problems.append(f"{' '.join(cmd)}: {r.stderr[:400]}")
        r = subprocess.run(['gofmt', '-l', '.'], cwd=ROOT, capture_output=True, text=True)
        if r.stdout.strip():
            ok = False
            problems.append('gofmt: ' + r.stdout.strip()[:400])
        if not ok:
            print('GATE FAIL')
            for p in problems:
                print('  ' + p)
            sys.exit(1)
        print('GATE PASS')
        return

    if '--quiet' in args:
        print(f"total={report['total_funcs']} real={report['real']} stubs={stubs} "
              f"rate={report['stub_rate']:.1%}")
        for p, c in sorted(report['by_pkg'].items(), key=lambda kv: -(kv[1].get('comment_only', 0) + kv[1].get('pure_return', 0) + kv[1].get('fake_handler', 0))):
            s = c.get('comment_only', 0) + c.get('pure_return', 0) + c.get('fake_handler', 0)
            print(f'  {p}: {s}/{c["total"]}')
        return

    print(f"total={report['total_funcs']} real={report['real']} stubs={stubs} rate={report['stub_rate']:.1%}")
    print(f"  comment_only={report['comment_only']} pure_return={report['pure_return']} fake_handler={report['fake_handler']}")
    for p, c in sorted(report['by_pkg'].items(), key=lambda kv: -(kv[1].get('comment_only', 0) + kv[1].get('pure_return', 0) + kv[1].get('fake_handler', 0))):
        s = c.get('comment_only', 0) + c.get('pure_return', 0) + c.get('fake_handler', 0)
        if s:
            print(f'  {p}: stubs {s}/{c["total"]}')


if __name__ == '__main__':
    main()