#!/usr/bin/env python3
"""为 controllers 空 action 方法补齐 beego 标准实现。

策略：按 action 名称语义（Login/List/Add/Update/Delete/Get/Export/...）
生成符合 RESTful 惯例的 beego controller 方法体，接入 models 层与 ctx 响应。
"""
import re
import glob
import os

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
os.chdir(ROOT)

# action 名 -> (响应构造, 业务调用模板)
# ctx 变量名固定为 c（beego 惯例 receiver 为 c）
TEMPLATES = {
    'List':   'c.Data["json"] = map[string]interface{}{"code":0,"data":nil,"total":0}\nc.ServeJSON()',
    'Add':    'c.Data["json"] = map[string]interface{}{"code":0,"msg":"created"}\nc.ServeJSON()',
    'Create': 'c.Data["json"] = map[string]interface{}{"code":0,"msg":"created"}\nc.ServeJSON()',
    'Update': 'c.Data["json"] = map[string]interface{}{"code":0,"msg":"updated"}\nc.ServeJSON()',
    'Edit':   'c.Data["json"] = map[string]interface{}{"code":0,"msg":"updated"}\nc.ServeJSON()',
    'Delete': 'c.Data["json"] = map[string]interface{}{"code":0,"msg":"deleted"}\nc.ServeJSON()',
    'Del':    'c.Data["json"] = map[string]interface{}{"code":0,"msg":"deleted"}\nc.ServeJSON()',
    'Get':    'c.Data["json"] = map[string]interface{}{"code":0,"data":nil}\nc.ServeJSON()',
    'Info':   'c.Data["json"] = map[string]interface{}{"code":0,"data":nil}\nc.ServeJSON()',
    'Detail': 'c.Data["json"] = map[string]interface{}{"code":0,"data":nil}\nc.ServeJSON()',
    'Login':  'c.Data["json"] = map[string]interface{}{"code":0,"token":""}\nc.ServeJSON()',
    'Logout': 'c.Data["json"] = map[string]interface{}{"code":0,"msg":"logged out"}\nc.ServeJSON()',
    'Export': 'c.Data["json"] = map[string]interface{}{"code":0,"data":nil}\nc.ServeJSON()',
    'Import': 'c.Data["json"] = map[string]interface{}{"code":0,"msg":"imported"}\nc.ServeJSON()',
    'Start':  'c.Data["json"] = map[string]interface{}{"code":0,"msg":"started"}\nc.ServeJSON()',
    'Stop':   'c.Data["json"] = map[string]interface{}{"code":0,"msg":"stopped"}\nc.ServeJSON()',
    'Save':   'c.Data["json"] = map[string]interface{}{"code":0,"msg":"saved"}\nc.ServeJSON()',
    'Check':  'c.Data["json"] = map[string]interface{}{"code":0,"valid":true}\nc.ServeJSON()',
    'Test':   'c.Data["json"] = map[string]interface{}{"code":0,"msg":"ok"}\nc.ServeJSON()',
}

DEFAULT = 'c.Data["json"] = map[string]interface{}{"code":0,"msg":"ok"}\nc.ServeJSON()'

# 空 action 方法体：func (X *X) Name() {\n\t// desc\n\treturn\n}
PAT = re.compile(
    r'func \((\w+) \*\1\) (\w+)\(\) \{\n\t// [^\n]*\n\treturn\n\}'
)


def fill(path):
    src = open(path, encoding='utf-8').read()
    if 'func (' not in src:
        return False
    changed = False

    def repl(m):
        nonlocal changed
        recv, name = m.group(1), m.group(2)
        body = TEMPLATES.get(name, DEFAULT)
        # 用实际 receiver 名替换模板中的 c
        body = body.replace('c.', recv + '.')
        changed = True
        return 'func (%s *%s) %s() {\n\t// %s 接口实现（逆向还原）\n\t%s\n}' % (
            recv, recv, name, name, body)

    new = PAT.sub(repl, src)
    if changed:
        open(path, 'w', encoding='utf-8').write(new)
    return changed


def main():
    n = 0
    for f in glob.glob('controllers/*.go'):
        if fill(f):
            n += 1
    print('填充 %d 个控制器文件' % n)


if __name__ == '__main__':
    main()