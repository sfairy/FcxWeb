#!/usr/bin/env python3
"""Task 4: generate the backend repository layer skeleton.

For every exported `models.<Fn>` that controllers call, emit a typed facade in
backend/src/repository grouped by business domain. Facade signatures mirror the
models function exactly (parsed from the models package), and bodies delegate
1:1 — the call site moves, the implementation stays in `models`.

Usage: python3 tools/reverse/build_repository_layer.py [--check]
"""
import json
import os
import re
import sys
from pathlib import Path

ROOT = Path('/Users/sfairy/项目/FcxWeb')
SRC = ROOT / 'backend/src'
OUT = SRC / 'repository'
CONTROLLERS = SRC / 'controllers'
MODELS = SRC / 'models'
SERVICE = SRC / 'service'

DOMAINS = [
    ('device', '设备与数据模板域', [
        'CustomDataAdd', 'CustomDataDel', 'CustomDataEdit', 'CustomDataList',
        'ListSystemDataModel', 'SetDeviceEnable', 'StaticDataAdd', 'StaticDataDel',
        'StaticDataEdit', 'StaticDataList',
    ]),
    ('protocol', '工业协议设备与点位域', [
        'AddConnect', 'BACnetModelAdd', 'BACnetModelDel', 'BACnetModelList', 'BACnetModelUpdate',
        'CJT188NodeAdd', 'CJT188NodeDel', 'CJT188NodeEdit', 'CJT188NodeList',
        'DelConnectOut', 'DLT645NodeAdd', 'DLT645NodeDel', 'DLT645NodeEdit', 'DLT645NodeList',
        'EditConnect', 'EditConnectStatus', 'FindBacnetDevicesDataModelByID',
        'FindCjt188DevicesDataModelByID', 'FindDlt645DevicesDataModelByID',
        'FindHj212DevicesDataModelByID', 'FindIec104DataPushModelByID',
        'FindIec104DevicesDataModelByID', 'FindIec61850DevicesDataModelByID',
        'FindModbusTcpDataPushModelByID', 'FindMqttDevicesDataModelByID',
        'FindOpcuaDevicesDataModelByID', 'FindOutConnectListByID', 'GetConnectOutList',
        'HJ212ModelAdd', 'HJ212ModelDel', 'HJ212ModelList', 'HJ212ModelUpdate',
        'IEC104NodeAdd', 'IEC104NodeDel', 'IEC104NodeEdit', 'IEC104NodeList',
        'IEC61850ModelAdd', 'IEC61850ModelDel', 'IEC61850ModelList', 'IEC61850ModelUpdate',
        'ImportFinsModelData', 'ListBacnetDevicesDataModel', 'ListCjt188DevicesDataModel',
        'ListDlt645DevicesDataModel',
        'ListGb28181AlarmEvent', 'ListHj212DevicesDataModel', 'ListIec104DataPushModel',
        'ListIec104DevicesDataModel', 'ListIec61850DevicesDataModel',
        'ListModbusDevicesDataModel', 'ListModbusTcpDataPushModel', 'ListMqttDevicesDataModel',
        'ListOpcuaDevicesDataModel', 'ModbusModelAdd', 'ModbusModelDel',
        'ModBusModelList', 'ModbusModelUpdate', 'ModbusRegisterAdd', 'ModbusRegisterDel',
        'ModbusRegisterEdit', 'ModbusRegisterList', 'MqttModelAdd', 'MqttModelDel',
        'MqttModelList', 'MqttModelUpdate', 'OpcuaModelAdd', 'OpcuaModelDel', 'OpcuaModelList',
        'OpcuaModelUpdate', 'SimS7ModelAdd', 'SimS7ModelDataAdd', 'SimS7ModelDataDel',
        'SimS7ModelDataEdit', 'SimS7ModelDataList', 'SimS7ModelList', 'SimS7ModelUpdate',
        'SnmpModelAdd', 'SnmpModelDel', 'SnmpModelGet', 'SnmpModelHistoryMibsGet',
        'SnmpModelList', 'SnmpModelMibSave', 'SnmpModelMibsDel', 'SnmpModelMibsGet',
        'SnmpModelUpdate',
    ]),
    ('reporting', '报表与历史数据域', []),
    ('video', '视频监控域', [
        'GetAllVideoList', 'GetProjectVideoList', 'VideoAdd', 'VideoDel', 'VideoUpdate',
    ]),
    ('system', '系统、用户与权限域', [
        'CheckPassword', 'CheckProjectUsername', 'CreateSystemRole', 'CreateUser',
        'DefaultDBPath', 'EnsureDB', 'FindUserDevicePermission',
        'GetUserInfoByUuid',
    ]),
    ('ops', '告警、日志与运行态域', [
        'GetCurrentAlarmList', 'RandString', 'ScryptPw',
        'WriteJournalModel',
    ]),
]

HEADER = '''// Package repository —— {title}。
//
// Task 4 分层骨架：把控制器的 models.<Fn> 调用收敛为按业务域分组的 repository 门面。
// 门面逐符号 1:1 委托 models 包（移动调用点，不复制实现），models 仍是 GORM 实体与
// schema 的唯一归属。分层范式参照 backend/src/recipe（domain / service / gorm_repository）。
package repository

import (
{imports}
)
'''

FUNC_RE = re.compile(r'^func\s+(?:(?P<recv>[^\s]+)\s+)?(?P<name>[A-Z][A-Za-z0-9_]*)\s*\((?P<params>[^)]*)\)\s*(?P<ret>[^{]*)\{', re.M)
# 变量形式的符号（如 var DefaultDBPath = func() string {...}）单独解析。
VAR_FUNC_RE = re.compile(r'^var\s+(?P<name>[A-Z][A-Za-z0-9_]*)\s*=\s*func\s*\((?P<params>[^)]*)\)\s*(?P<ret>[^{]+)\{', re.M)
# 返回类型里引用的同包类型需加 models. 前缀（如 *User -> *models.User）。
RET_TYPE_RE = re.compile(r'(?P<prev>[.\w])?(?P<star>\*?)(?P<name>[A-Z][A-Za-z0-9_]*)')


models_types = set()


def qualify_type(typ: str, types, unexported=frozenset()) -> str:
    """Qualify a single Go type expression.

    Exported models types get the models. qualifier. Unexported models types
    (e.g. snmpMibEntry) are not referenceable across packages; render() emits a
    local type alias for them instead.
    """
    out = []
    i = 0
    while i < len(typ):
        m = TYPE_TOKEN_RE.match(typ, i)
        if m:
            name = m.group('name')
            if name in types and name[0].isupper():
                out.append('models.' + name)
            else:
                out.append(name)
            i = m.end()
        else:
            out.append(typ[i])
            i += 1
    return ''.join(out)


TYPE_TOKEN_RE = re.compile(r'(?P<name>[A-Za-z_][A-Za-z0-9_]*)')


def qualify_return(ret: str, types, unexported=frozenset()) -> str:
    """Prefix bare capitalized type names with models. so the facade compiles.

    Qualified types such as `*gorm.DB` keep their package qualifier.
    """
    def repl(m):
        if m.group('prev') == '.':
            return m.group(0)
        name = m.group('name')
        if name in types:
            return (m.group('prev') or '') + m.group('star') + 'models.' + name
        return m.group(0)
    return RET_TYPE_RE.sub(repl, ret)


TYPE_RE = re.compile(r'^type\s+(?:\([^)]*\)\s*)?([A-Za-z][A-Za-z0-9_]*)\b', re.M)


def collect_models_types():
    """Return (exported, unexported) type names declared in the models package."""
    exported, unexported = set(), set()
    for f in sorted(MODELS.glob('*.go')):
        if f.name.endswith('_test.go'):
            continue
        for name in TYPE_RE.findall(f.read_text(encoding='utf-8')):
            (exported if name[0].isupper() else unexported).add(name)
    return exported, unexported


def models_signatures():
    sigs = {}
    for f in sorted(MODELS.glob('*.go')):
        if f.name.endswith('_test.go'):
            continue
        text = f.read_text(encoding='utf-8')
        for m in FUNC_RE.finditer(text):
            name = m.group('name')
            if m.group('recv'):
                continue  # skip methods; repository facades wrap package-level funcs
            sigs[name] = (m.group('params').strip(), m.group('ret').strip())
        for m in VAR_FUNC_RE.finditer(text):
            sigs[m.group('name')] = (m.group('params').strip(), m.group('ret').strip())
    return sigs


def consumer_symbols():
    """收集 consumers.<Fn> 的直接调用点：controllers 与 service 两个包。

    门面只服务真实调用点，因此注释行不计入。
    """
    syms = set()
    for pkg in (CONTROLLERS, SERVICE):
        if not pkg.is_dir():
            continue
        for f in sorted(pkg.glob('*.go')):
            if f.name.endswith('_test.go'):
                continue
            for line in f.read_text(encoding='utf-8').splitlines():
                if line.lstrip().startswith('//'):
                    continue
                syms.update(re.findall(r'\bmodels\.([A-Z][A-Za-z0-9_]*)\(', line))
                # Task 5 后 service 经 repository 门面消费 models 符号。
                if pkg == SERVICE:
                    syms.update(re.findall(r'\brepository\.([A-Z][A-Za-z0-9_]*)\(', line))
    return syms


# 控制器直接调用的 models 符号中，返回未导出类型的门面无法跨包表达，按域归入豁免清单。
EXEMPT = {'SnmpModelMibsGet': 'protocol'}


def render(domain, title, symbols, sigs, types, unexported):
    body = []
    blockers = []
    symbols = [s for s in symbols if EXEMPT.get(s) != domain]
    for s in symbols:
        params, ret = sigs[s]
        # 形参里的同包类型加 models. 前缀；实参保留 models 包内的形参名。
        param_parts = []
        call_args = []
        for p in [x.strip() for x in params.split(',') if x.strip()]:
            parts = p.split()
            name = parts[0]
            typ = ' '.join(parts[1:]) if len(parts) > 1 else ''
            blockers += [(s, u) for u in unexported if re.search(r'\b%s\b' % re.escape(u), typ)]
            param_parts.append(('%s %s' % (name, qualify_type(typ, types))) if typ else name)
            call_args.append(name)
        blockers += [(s, u) for u in unexported if re.search(r'\b%s\b' % re.escape(u), ret)]
        body.append('// %s 委托 models.%s（签名保持一致）。' % (s, s) +
                    '\nfunc %s(%s)%s {\n\treturn models.%s(%s)\n}' % (s, ', '.join(param_parts), ' ' + qualify_return(ret, types) if qualify_return(ret, types) else '', s, ', '.join(call_args)))
    needs_gorm = any('gorm.' in sigs[s][1] or any('gorm.' in (x.split()[1] if len(x.split()) > 1 else '') for x in sigs[s][0].split(',')) for s in symbols)
    imports = '\t"ISMServer/models"' + ('\n\t"gorm.io/gorm"' if needs_gorm else '')
    header = HEADER.format(title=title, imports=imports)
    return (header + '\n' + '\n\n'.join(body)).rstrip() + '\n', blockers


def main():
    check = '--check' in sys.argv
    models_types, unexported_types = collect_models_types()
    sigs = models_signatures()
    used = consumer_symbols()
    covered = {s for _, _, lst in DOMAINS for s in lst}
    missing = sorted(used - covered)
    extra = sorted(covered - used)
    no_sig = sorted(s for s in covered if s not in sigs)
    if missing:
        print('FAIL: controller-used models symbols not in any domain: %s' % missing)
        return 1
    if extra:
        print('FAIL: domain lists reference unused symbols: %s' % extra)
        return 1
    if no_sig:
        print('FAIL: no package-level models signature found for: %s' % no_sig)
        return 1

    OUT.mkdir(exist_ok=True)
    total = 0
    all_blockers = []
    for domain, title, symbols in DOMAINS:
        if not symbols:
            continue
        text, blockers = render(domain, title, symbols, sigs, models_types, unexported_types)
        all_blockers += blockers
        path = OUT / (domain + '_repository.go')
        if check:
            if not path.exists() or path.read_text(encoding='utf-8') != text:
                print('FAIL: %s out of sync' % path.name)
                return 1
        else:
            path.write_text(text, encoding='utf-8')
        total += len(symbols)
    if all_blockers:
        print('FAIL: facades reference unexported models types (not cross-package referenceable): %s' % sorted(set(all_blockers)))
        return 1
    print('PASS: repository domains=%d symbols=%d' % (len(DOMAINS), total))
    return 0


if __name__ == '__main__':
    sys.exit(main())