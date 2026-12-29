#!/usr/bin/env python3
"""统计源码相对 pclntab 符号的真实缺口，剔除编译器生成符号与 beego 框架继承接口。

用法：python3 tools/pclntab/gap_report.py
输出：按包分组的可还原缺口清单（stdout），以及 analysis/gap.json。
"""
import collections
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# 编译器生成符号（pclntab 点号子包闭包 / 闭包包装 / 泛型实例化 / init 包装）
ARTIFACT = re.compile(
    r'(?:'
    r'^go$|^[0-9a-f]{32,}$|^0$|^1$|^2$|^3$'          # 点号子包闭包 artifact
    r'|\.func\d*|func\d+(?:\.\d+)*'
    r'|\.gowrap\d*|gowrap\d+'
    r'|\.deferwrap\d*|deferwrap\d+'
    r'|^init$|^init\.|\.init|map\.init'
    r'|\.fm\d*|-fm$|\.gocc'
    r'|^Wrap$|\.Wrap'
    r')'
)

# beego.Controller 继承接口：由框架提供，源码无需重复声明
BEEGO_FRAME = {
    'Get', 'Post', 'Head', 'Options', 'Patch', 'Put', 'Delete', 'Trace',
    'URLMapping', 'XSRFToken', 'Prepare', 'Finish', 'InsertFilter',
    'Render', 'RenderString', 'RenderBytes', 'ServeFormatted', 'Redirect',
    'SetCookie', 'SetSecureCookie', 'DelSession', 'SetSession', 'GetSession',
    'DestroySession', 'GetControllerAndAction', 'HandlerFunc', 'Mapping',
    'AutoExec', 'GetBool', 'GetFloat', 'GetInt', 'GetInt8', 'GetInt16',
    'GetInt32', 'GetInt64', 'GetUint', 'GetUint8', 'GetUint16', 'GetUint32',
    'GetUint64', 'GetString', 'GetStrings', 'GetFile', 'GetFiles',
    'BindJSON', 'BindXML', 'BindYAML', 'BindProtobuf', 'CheckXSRFCookie',
    'ParseForm', 'Input', 'IsAjax', 'JSONResp', 'JSONP', 'SaveToFile',
    'SaveToFileWithBuffer', 'CustomAbort', 'Abort', 'AbortWithStatus',
    'AbortWithStatusJSON', 'Error', 'String', 'Error500', 'Error404',
    'Error403', 'Error400', 'Error401',
}

SKIP_DIRS = ('/.git', '/third_party', '/node_modules')
# 只跳过仓库根的 analysis/ 与 tools/（不含 protocol 下的同名子包）
SKIP_TOP_DIRS = {'analysis', 'tools'}

FUNC_RE = re.compile(r'^func\s+(?:\([^)]*\)\s*)?([A-Za-z_]\w*)')


def declared_names():
    names = set()
    for root, dirs, files in os.walk(ROOT):
        # 仅跳过仓库根级的 analysis/ 与 tools/（不递归过滤，避免误伤 protocol 下同名子包）
        if root == ROOT:
            dirs[:] = [d for d in dirs if d not in SKIP_TOP_DIRS]
        if any(p in root for p in SKIP_DIRS):
            continue
        for f in files:
            if not f.endswith('.go'):
                continue
            with open(os.path.join(root, f), encoding='utf-8', errors='ignore') as fh:
                for line in fh:
                    m = FUNC_RE.match(line)
                    if m:
                        names.add(m.group(1))
    return names


def main():
    syms = json.load(open(os.path.join(ROOT, 'analysis', 'symbols.json')))
    declared = declared_names()
    by_pkg = collections.Counter()
    detail = collections.defaultdict(list)
    artifact_cnt = 0
    frame_cnt = 0
    for s in syms:
        fn = s['func']
        if ARTIFACT.search(fn):
            artifact_cnt += 1
            continue
        if s['pkg'] == 'controllers' and fn in BEEGO_FRAME:
            frame_cnt += 1
            continue
        if fn in declared:
            continue
        pkg = s.get('pkg') or '?'
        by_pkg[pkg] += 1
        detail[pkg].append({'recv': s.get('recv') or '', 'func': fn})

    report = {
        'total_symbols': len(syms),
        'compiler_artifacts': artifact_cnt,
        'framework_inherited': frame_cnt,
        'true_gap': sum(by_pkg.values()),
        'by_pkg': dict(by_pkg.most_common()),
        'detail': {k: v for k, v in detail.items()},
    }
    out = os.path.join(ROOT, 'analysis', 'gap.json')
    json.dump(report, open(out, 'w'), ensure_ascii=False, indent=1)

    if len(sys.argv) > 1 and sys.argv[1] == '--quiet':
        print(f"artifacts={artifact_cnt} frame={frame_cnt} true_gap={report['true_gap']}")
        for p, c in by_pkg.most_common():
            print(f'  {p}: {c}')
        return
    for pkg, cnt in by_pkg.most_common():
        print(f'== {pkg} ({cnt})')
        for d in detail[pkg]:
            print(f"   {d['recv']} {d['func']}")


if __name__ == '__main__':
    main()