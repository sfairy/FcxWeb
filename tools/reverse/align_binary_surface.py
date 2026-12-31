#!/usr/bin/env python3
"""业务对齐补强 B2：原项目二进制（FcxServer）与还原实现的业务对齐度量。

方法说明：原二进制为 stripped ELF。字符串常量在 Go 编译器中按包内连续
存储（相邻字面量拼接），短常量无法逐条独立检索；符号面已由 pclntab 工具链
判定（backend/analysis/gap.json：true_gap=37，全部已解决）。因此本工具以
三个不受 strip 影响的字节面度量业务对齐：

  1. 路由面：contracts/routes.json 全部路由 path 是否出现在原二进制。
  2. 动作面：还原分发链 canonicalAction 动作名是否全部出现在原二进制。
  3. 中文常量面：还原源码中的中文业务常量是否能在原二进制字节区命中
     （UTF-8 连续存储，子串包含可靠），按去重集合度量。

任一面低于阈值即 FAIL（exit 1）。输出: docs/analysis/binary-surface-align.json
"""
import json
import os
import re
import sys

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
import current_baseline
ORIG = sys.argv[1] if len(sys.argv) > 1 else current_baseline.current_binary()
OUT = os.path.join(ROOT, "docs/analysis/binary-surface-align.json")

ROUTE_THRESHOLD = 100.0
ACTION_THRESHOLD = 95.0
CN_CONST_THRESHOLD = 10.0
# 原二进制字符串区抽样核对得到的词频（python3 data.count）：
# 短中文词存在但频次低，长错误消息几乎不独立存储 —— 原二进制的中文常量
# 覆盖率天然远低于路由/动作面，此阈值用于拦截「大面积业务文案丢失」级回退。


def read_bytes(path):
    with open(path, "rb") as f:
        return f.read()


def main():
    orig_blob = read_bytes(ORIG)

    # ---- 1. 路由面 ----
    routes = json.load(open(os.path.join(ROOT, "contracts/routes.json"), encoding="utf-8"))
    entries = routes if isinstance(routes, list) else routes.get("routes", [])
    route_paths = [e.get("path") or e.get("pattern") or "" for e in entries]
    route_missing = [p for p in route_paths if p and p.encode("utf-8") not in orig_blob]
    route_pct = round(100.0 * (len(route_paths) - len(route_missing)) / max(len(route_paths), 1), 2)

    # ---- 2. 动作面 ----
    dispatcher = open(os.path.join(ROOT, "backend/src/controllers/action_dispatcher.go"),
                      encoding="utf-8").read()
    actions = sorted(set(re.findall(r'case "([^"]+)":', dispatcher)))
    action_missing = [a for a in actions if a.encode("utf-8") not in orig_blob]
    action_pct = round(100.0 * (len(actions) - len(action_missing)) / max(len(actions), 1), 2)

    # ---- 3. 中文常量面（去重集合，UTF-8 子串包含） ----
    cn_literals = set()
    str_re = re.compile(r'"((?:[^"\\\n]|\\.){2,120})"')
    src_dirs = ["backend/src/controllers", "backend/src/service", "backend/src/repository",
                "backend/src/models", "backend/src/routers"]
    for d in src_dirs:
        full = os.path.join(ROOT, d)
        for dirpath, _dirs, files in os.walk(full):
            for fn in files:
                if not fn.endswith(".go") or fn.endswith("_test.go"):
                    continue
                text = open(os.path.join(dirpath, fn), encoding="utf-8", errors="ignore").read()
                for m in str_re.finditer(text):
                    literal = m.group(1)
                    if not re.search(r"[\u4e00-\u9fa5]", literal):
                        continue
                    if re.search(r"[+%\[\]{}]", literal):
                        continue
                    cn_literals.add(literal.replace("\\n", "\n").replace('\\"', '"'))
    cn_hit = {c for c in cn_literals if c.encode("utf-8") in orig_blob}
    cn_pct = round(100.0 * len(cn_hit) / max(len(cn_literals), 1), 2)
    cn_missing = sorted(cn_literals - cn_hit)[:30]

    payload = {
        "generated": "tools/reverse/align_binary_surface.py (B2 业务对齐度量)",
        "orig_binary": ORIG,
        "orig_binary_bytes": len(orig_blob),
        "route_face": {
            "routes": len(route_paths),
            "missing_count": len(route_missing),
            "missing_sample": route_missing[:20],
            "coverage_pct": route_pct,
            "status": "pass" if route_pct >= ROUTE_THRESHOLD else "fail",
        },
        "action_face": {
            "actions": len(actions),
            "missing_count": len(action_missing),
            "missing_sample": action_missing[:20],
            "coverage_pct": action_pct,
            "status": "pass" if action_pct >= ACTION_THRESHOLD else "fail",
        },
        "cn_const_face": {
            "unique_cn_literals": len(cn_literals),
            "found_in_orig_binary": len(cn_hit),
            "missing_sample": cn_missing,
            "coverage_pct": cn_pct,
            "status": "pass" if cn_pct >= CN_CONST_THRESHOLD else "fail",
        },
        "note": "原二进制为 stripped ELF：指令级 1:1 不可行（backend/analysis/EVIDENCE.md）；"
                "符号面缺口由 pclntab 工具链判定（backend/analysis/gap.json true_gap=37 已解决）；"
                "短 ASCII 常量因 Go 字符串表按包拼接存储无法逐条检索，故常量面以中文业务常量度量。",
    }
    overall = all(payload[k]["status"] == "pass"
                  for k in ("route_face", "action_face", "cn_const_face"))
    payload["overall_status"] = "pass" if overall else "fail"
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)
        f.write("\n")
    print(json.dumps({
        "route": route_pct, "action": action_pct, "cn": cn_pct,
        "overall": payload["overall_status"],
    }, ensure_ascii=False))
    return 0 if overall else 1


if __name__ == "__main__":
    sys.exit(main())