#!/usr/bin/env python3
"""零引用（dead_code）度量：统计 src 下每个 func 的被引用次数。

与 stub 是两个正交维度：
  stub      = 函数体为空 / 仅有注释（无实现）
  dead_code = 有真实实现，但仓库内没有任何调用点

引用点判定：排除声明行与纯注释行后，标识符 `\bName\b` 仍出现即算被引用。
测试文件不计入引用（避免测试把死代码撑活）。
"""
import collections
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, 'src')

FUNC_RE = re.compile(r'^func\s+(?:\([^)]*\)\s*)?([A-Za-z_]\w*)')
COMMENT_RE = re.compile(r'^\s*//')


def go_files(include_tests=False):
    for root, dirs, files in os.walk(SRC):
        dirs[:] = [d for d in dirs if d not in ('.git', 'vendor', 'third_party')]
        for f in sorted(files):
            if f.endswith('.go') and (include_tests or not f.endswith('_test.go')):
                yield os.path.join(root, f)


def main():
    decls = []            # (rel, line, name)
    body_lines = []       # 非声明、非注释行（含测试），用于引用计数
    for path in go_files(include_tests=True):
        rel = os.path.relpath(path, ROOT)
        is_test = path.endswith('_test.go')
        for i, l in enumerate(open(path, encoding='utf-8', errors='ignore').read().split('\n')):
            m = FUNC_RE.match(l)
            if m:
                # 声明清单只收非测试文件，与 quality.json 的 total_funcs 同口径
                if not is_test:
                    decls.append((rel, i + 1, m.group(1)))
                continue
            if is_test or COMMENT_RE.match(l):
                continue
            body_lines.append(l)
    text = '\n'.join(body_lines)

    dead = []
    for rel, line, name in decls:
        if not re.search(r'\b' + re.escape(name) + r'\b', text):
            dead.append({'file': rel, 'line': line, 'func': name})

    by_pkg = collections.Counter()
    for d in dead:
        # 与 quality.json 同口径：去掉 'src' 前缀
        parts = d['file'].split('/')
        if parts and parts[0] == 'src':
            parts = parts[1:]
        by_pkg['/'.join(parts[:2]) if len(parts) > 2 else (parts[0] if parts else d['file'])] += 1

    out = {
        'note': 'dead_code = 有实现但仓库内零调用点；与 stub（无实现）是不同维度',
        'total_funcs': len(decls),
        'dead_code': len(dead),
        'dead_rate': round(len(dead) / len(decls), 4) if decls else 0,
        'by_pkg': dict(sorted(by_pkg.items(), key=lambda kv: -kv[1])),
        'items': dead,
    }
    p = os.path.join(ROOT, 'analysis', 'deadcode.json')
    json.dump(out, open(p, 'w'), ensure_ascii=False, indent=1)
    print(f"dead_code={len(dead)}/{len(decls)} rate={out['dead_rate']:.2%}")
    for k, v in list(sorted(by_pkg.items(), key=lambda kv: -kv[1]))[:10]:
        print(f'  {k}: {v}')


if __name__ == '__main__':
    main()