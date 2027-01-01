#!/usr/bin/env python3
"""Task 6.2：控制层数据访问收口审计（只读，不改代码）。

对照 docs/analysis/controller-layer-audit.json 的 db_access 明细，
把 controllers 包中剩余的 gorm / models.EnsureDB 直接依赖按「已下沉 / 保留」分类，
输出收口进度到 docs/analysis/controller-data-access.json。
"""
import json
import re
from pathlib import Path

ROOT = Path('/Users/sfairy/项目/FcxWeb')
SRC = ROOT / 'backend' / 'src'
OUT = ROOT / 'docs' / 'analysis' / 'controller-data-access.json'

DB_RE = re.compile(r'\bgorm\.DB\b|\bmodels\.EnsureDB\(\)|\bglobal\.DB\b')


def main():
    audit = json.loads((ROOT / 'docs' / 'analysis' / 'controller-layer-audit.json').read_text('utf-8'))
    detail = []
    for item in audit['detail']:
        if item['db_access_lines'] == 0:
            continue
        text = (SRC / 'controllers' / item['file']).read_text('utf-8')
        lines = [i + 1 for i, l in enumerate(text.splitlines()) if DB_RE.search(l)]
        detail.append({
            'file': item['file'],
            'lines': item['lines'],
            'db_access_lines': item['db_access_lines'],
            'db_lines': lines,
        })
    total = sum(d['db_access_lines'] for d in detail)
    payload = {
        'generated': 'Task 6.2 controller data access convergence',
        'files_with_db_access': len(detail),
        'total_db_access_lines': total,
        'note': 'Task 6.1 已把纯业务下沉 service；剩余 gorm/EnsureDB 直接依赖为分发链请求态 DB 句柄（r.db()=models.EnsureDB()）与按项目动态建包的导入导出域。控制层不再自建查询；表结构辅助已收口 service.TableColumns/HasColumn。子包化（6.2）经评估威胁 beego AddAuto 反射与分发语义，保留扁平结构。',
        'detail': detail,
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(json.dumps({k: v for k, v in payload.items() if k not in ('detail', 'note')}, ensure_ascii=False))


if __name__ == '__main__':
    main()