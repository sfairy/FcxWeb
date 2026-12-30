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
# 语句行：去掉注释后仍非空。
# 占位返回 = 无值 return，或仅返回 nil / 0 / "" / false / true / 空复合字面量
# （T{}）/ err。带值的 return（如 return "custom_data"、return aiHelpLimits{...}）
# 是真实实现，不计入空壳。
NOISE = re.compile(
    r"^\s*(//.*|/\*.*|\*.*|\*/"
    r"|return(\s+([A-Za-z_]\w*\{\}|nil|0|\"\"|''|false|true))?\s*;?"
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
                # 函数体起始 '{'：签名可能跨行（参数或返回类型里带匿名
                # struct / interface），故逐行下探直到找到函数体的 '{'。
                j = i
                open_col = -1
                while j < len(lines) and j < i + 60:
                    col = body_brace_col(lines, j)
                    if col is not None:
                        open_col = col
                        break
                    j += 1
                if open_col < 0:
                    i += 1
                    continue
                body, end = collect_body(lines, j, open_col)
                kind = classify(body)
                out.append((os.path.relpath(path, ROOT), i + 1, name, kind))
                i = end + 1
    return out


def _mask_strings(s):
    """把字符串/字符/rune 字面量与行注释替换成等长空白，避免花括号误配。

    Go 的 rune 字面量（`'{'`、`'}'`、`'\\}'`）里就带花括号，必须一并屏蔽，
    否则深度统计会被它们带偏。
    """
    out = []
    i = 0
    n = len(s)
    while i < n:
        c = s[i]
        if c == '/' and i + 1 < n and s[i + 1] == '/':
            out.append(' ' * (n - i))
            break
        if c == "'":
            j = i + 1
            if j < n and s[j] == '\\':
                j += 2
                while j < n and s[j] != "'":
                    j += 1
            else:
                j += 1
            while j < n and s[j] != "'":
                j += 1
            j = min(j + 1, n)
            out.append(' ' * (j - i))
            i = j
            continue
        if c in '"`':
            q = c
            j = i + 1
            while j < n:
                if s[j] == '\\' and q == '"':
                    j += 2
                    continue
                if s[j] == q:
                    j += 1
                    break
                j += 1
            out.append(' ' * min(j - i, n - i))
            i = j
            continue
        out.append(c)
        i += 1
    return ''.join(out)


def _paren_open(line):
    """该行圆括号是否未闭合（多行签名 / 参数里的匿名 interface）。"""
    s = _mask_strings(re.sub(r'//.*$', '', line))
    return s.count('(') > s.count(')')


def body_brace_col(lines, idx):
    """返回 idx 行上函数体起始 '{' 的列；签名未在本行闭合时返回 None。

    判定优先级：
    1. 行尾「其后仅剩空白」的顶层 '{' —— 覆盖绝大多数多行体写法 `... ) {`；
    2. 否则取最后一个顶层 '{' —— 覆盖单行体 `func f() T { return &T{} }`，
       此时行尾不是 '{'，需回退。
    两者都跳过参数/返回类型内部（圆括号、方括号深度 >0）的 '{'，
    以免切进 `interface{}` 或 `map[string]interface{}{}`。
    """
    s = _mask_strings(lines[idx])
    paren = 0
    bracket = 0
    last = None
    tail = None
    cands = []
    for c, ch in enumerate(s):
        if ch == '(':
            paren += 1
        elif ch == ')':
            # 续行签名（`}, data interface{}, ...)`）会让 paren 先变负；
            # 钳到 0，否则后续真正的函数体 '{' 会被误判成「在参数内部」。
            paren = max(0, paren - 1)
        elif ch == '[':
            bracket += 1
        elif ch == ']':
            bracket = max(0, bracket - 1)
        elif ch == '{' and paren == 0 and bracket == 0:
            last = c
            cands.append(c)
            if not s[c + 1:].strip():
                tail = c
    if tail is not None:
        return tail
    if last is not None and s.rstrip().endswith('}'):
        # 单行体：`func f() T { return &T{} }`。整行以 '}' 收尾说明这是完整单行
        # 函数；`&T{}` 的 '{' 紧跟 '}'，而函数体 '{' 后面是真实语句，据此取前者之后。
        for c in cands:
            if not s[c + 1:].lstrip().startswith('}'):
                return c
    return last


def collect_body(lines, j, open_col):
    """按花括号深度收集函数体；返回 (body 行片段列表, 结束行下标)。

    首行余下部分也要参与深度统计，否则单行函数（`func f() { ... }`）
    无法在同行闭合，深度会一路穿透到文件末尾。
    """
    seg = lines[j][open_col + 1:]
    s0 = _mask_strings(seg)
    depth = 1
    cut0 = None
    for idx, ch in enumerate(s0):
        if ch == '{':
            depth += 1
        elif ch == '}':
            depth -= 1
            if depth == 0:
                cut0 = idx
                break
    if cut0 is not None:
        return [seg[:cut0]], j
    body = [seg]
    for k in range(j + 1, len(lines)):
        s = _mask_strings(lines[k])
        cut = None
        for idx, ch in enumerate(s):
            if ch == '{':
                depth += 1
            elif ch == '}':
                depth -= 1
                if depth == 0:
                    cut = idx
                    break
        body.append(lines[k][:cut] if cut is not None else lines[k])
        if cut is not None:
            return body, k
    return body, len(lines) - 1


def classify(body):
    """body 为函数体原文（含签名行尾部）；剔除注释与占位 return 后无语句即空壳。

    以「括号深度」聚合逻辑行：深度 >0 处的换行只是跨行续行（复合字面量、
    多行条件），拼回同一条语句后再判定，避免 `return aiHelpLimits{\\n...}`
    这类真实实现被首行 `return aiHelpLimits{` 误判成占位。
    """
    stmts = []
    buf = ''
    depth = 0
    for raw in body:
        s = _mask_strings(re.sub(r'//.*$', '', raw))
        # 深度归零即语句结束：`x := 1`、`return nil` 这类无括号语句必须在
        # 本行就落地，否则会被误当成跨行续行拼进下一条。
        for ch in s:
            if ch in '{([':
                depth += 1
            elif ch in '})]':
                depth -= 1
        buf = (buf + ' ' + raw.strip()).strip() if buf else raw.strip()
        if depth <= 0 and buf.strip():
            stmts.append(buf.strip())
            buf = ''
    if buf.strip():
        stmts.append(buf.strip())
    if not stmts:
        return 'comment_only'
    return 'real' if any(not NOISE.match(s) for s in stmts) else 'comment_only'


def main():
    funcs = parse_functions()
    by_pkg = collections.defaultdict(lambda: collections.Counter())
    detail = collections.defaultdict(list)
    for rel, lineno, name, kind in funcs:
        # 包名以 src/ 为根（去掉 'src' 前缀），与历史报表口径一致：
        # `protocol/gb28281Server`、`task/CustomReport`，而非 `src/protocol`。
        parts = rel.split('/')[1:]
        pkg = parts[0] if parts else rel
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
            # go.mod 在 src/ 下，不在 backend/，否则 ./... 无主模块可解析
            r = subprocess.run(cmd, cwd=os.path.join(ROOT, 'src'),
                               capture_output=True, text=True)
            if r.returncode:
                ok = False
                problems.append(f"{' '.join(cmd)}: {r.stderr[:400]}")
        r = subprocess.run(['gofmt', '-l', '.'], cwd=os.path.join(ROOT, 'src'),
                           capture_output=True, text=True)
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