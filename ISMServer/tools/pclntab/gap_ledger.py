#!/usr/bin/env python3
"""终版缺口台账：把 pclntab 符号缺口分类为「已还原 / 不可还原」。

不可还原的六类（均有明确判据，见 analysis/EVIDENCE.md 第四节）：
  1. 编译器生成符号（.funcN/.gowrapN/.deferwrapN/.init*/-fm/泛型实例化/哈希名）
  2. beego 框架继承接口（Get/Post/Render/BindJSON 等，由框架提供）
  3. 点号子包闭包 artifact（pclntab 把子包路径切坏产生的 "go"/数字名）
  4. 类型名误判（GORM 结构体/方法字段被当成函数名，Go 不允许同名）
  5. 括号截断名（pclntab 字符串边界残缺，如 "Approval)"）
  6. cgo 生成物（_Cfunc_*）与字符串常量误判

输出：analysis/gap_ledger.json（restorable / not_restorable 两桶）+ stdout 摘要。
用法：python3 tools/pclntab/gap_ledger.py
"""
import collections
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SKIP_TOP = {'analysis', 'tools', 'third_party', '.git', 'node_modules'}

FUNC_RE = re.compile(r'^func\s+(?:\([^)]*\)\s*)?([A-Za-z_]\w*)')
TYPE_RE = re.compile(r'^type\s+([A-Za-z_]\w*)')

# 编译器生成 / 点号子包 artifact / 泛型实例化 / cgo
ARTIFACT = re.compile(
    r'(?:^go$|^[0-9a-f]{32,}$|^[0-2]$|^0646085f'
    r'|\.func\d*|func\d+(?:\.\d+)*'
    r'|\.gowrap\d*|gowrap\d+'
    r'|\.deferwrap\d*|deferwrap\d+'
    r'|^init$|^init\.|\.init|map\.init'
    r'|\.fm\d*|-fm$|\.gocc'
    r'|^Wrap$|\.Wrap'
    r'|\[go\.shape'
    r'|_Cfunc_'
    r')'
)

# 括号截断名
TRUNCATED = re.compile(r'^[\)\]]|[\)\]]$')

# 字符串常量误判
CONSTANT = {'takeover_blocked_unconfirmedunsupported'}

# 无包名前缀的短符号 / 字段名误判（pclntab filetab 残留，非函数）
BARE_TYPEISH = {'models.Format', 'models.ValueFormatter', 'recipe.ExecuteResult',
                'ISMServer/models.Decimal', 'ISMServer/protocol/gb28281Server/server.SDPInfo.Audio'}

# beego.Controller 继承接口
FRAME = {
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


def scan():
    funcs, types = set(), set()
    for root, dirs, files in os.walk(ROOT):
        if root == ROOT:
            dirs[:] = [d for d in dirs if d not in SKIP_TOP]
        for f in files:
            if not f.endswith('.go'):
                continue
            with open(os.path.join(root, f), encoding='utf-8', errors='ignore') as fh:
                for line in fh:
                    m = FUNC_RE.match(line)
                    if m:
                        funcs.add(m.group(1))
                        continue
                    m = TYPE_RE.match(line)
                    if m:
                        types.add(m.group(1))
    return funcs, types


def classify(fn, pkg, funcs, types, s_name=''):
    if ARTIFACT.search(fn) or ARTIFACT.search(s_name):
        return 'compiler_artifact'
    if 'map.init' in fn or 'map.init' in s_name:
        return 'compiler_artifact'
    if TRUNCATED.search(fn):
        return 'truncated_name'
    if fn in CONSTANT:
        return 'constant_misread'
    if s_name in BARE_TYPEISH:
        return 'type_misread'
    if pkg == 'controllers' and fn in FRAME:
        return 'framework_inherited'
    if fn in funcs:
        return 'restored'
    if fn in types:
        return 'type_misread'
    # 大小写不敏感的类型名匹配（pclntab 对 GORM 模型名大小写不稳定，
    # 如 COMLIDevicesDataModel vs ComliDevicesDataModel）
    lower = {t.lower(): t for t in types}
    if fn.lower() in lower:
        return 'type_misread'
    # 点号子包成员（类型字段/方法，如 SDPInfo.Audio、Config.normalized）：
    # pkg 以「类型名」结尾且 func 是小写方法名片段 → 视为类型成员误判
    if pkg and '.' in pkg:
        tail = pkg.rsplit('.', 1)[-1]
        if tail and tail[0].isupper() and fn and fn[0].islower():
            return 'type_misread'
    return 'restorable'


def main():
    syms = json.load(open(os.path.join(ROOT, 'analysis', 'symbols.json')))
    funcs, types = scan()
    buckets = collections.defaultdict(list)
    for s in syms:
        kind = classify(s['func'], s.get('pkg') or '?', funcs, types, s['name'])
        buckets[kind].append({'name': s['name'], 'pkg': s.get('pkg'), 'func': s['func']})
    out = os.path.join(ROOT, 'analysis', 'gap_ledger.json')
    json.dump({k: v for k, v in buckets.items()}, open(out, 'w'), ensure_ascii=False, indent=1)

    total = len(syms)
    print(f'total symbols: {total}')
    for kind in ('restored', 'compiler_artifact', 'framework_inherited',
                 'type_misread', 'truncated_name', 'constant_misread', 'restorable'):
        items = buckets.get(kind, [])
        print(f'  {kind}: {len(items)}')
    if buckets.get('restorable'):
        print('\n[restorable — 仍需补齐]')
        for it in buckets['restorable']:
            print(f"  {it['pkg']} :: {it['name']}")


if __name__ == '__main__':
    main()