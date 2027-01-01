#!/usr/bin/env python3
"""构建功能追溯矩阵 docs/analysis/alignment-traceability.json。

四段清单，每项含 impl_file / impl_symbol / evidence_level / status：
  backend_routes   —— contracts/routes.json 的 545 条路由 → Go 控制器方法
  backend_symbols  —— docs/analysis/current-baseline/backend-symbol-gap.json 的当前基线符号
  frontend_routes  —— frontend/src/router/Index.js 的路由条目 → SFC 视图文件
  frontend_modules —— docs/analysis/frontend-modules.json 的 651 个当前模块 → 恢复路径

只读消费既有契约与台账，不修改任何源文件。
用法: python3 tools/reverse/build_alignment_trace.py
"""
import json
import os
import re
import sys

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
OUT = os.path.join(ROOT, "docs/analysis/alignment-traceability.json")

# Mapping 形如 "*:Login" / "get:Get;post:Update" / "get:Retention;post:Retention"
MAPPING_RE = re.compile(r"(?:(\w+):)?([A-Za-z0-9_]+)")
GO_METHOD_RE = re.compile(
    r"func\s*\(\s*\w*\s*\*?([A-Za-z0-9_]+)\s*\)\s*([A-Z][A-Za-z0-9_]*)\s*\("
)


def load_json(rel, default=None):
    p = os.path.join(ROOT, rel)
    if not os.path.exists(p):
        return default
    with open(p, encoding="utf-8") as f:
        return json.load(f)


def dump(name, data):
    with open(os.path.join(ROOT, "docs/analysis", name), "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write("\n")


def expand_actions(raw_actions):
    """契约 action 字段可为 "Login" 或复合 "get:Get;post:Update"，统一拆为动作名列表。"""
    acts, mapping = [], []
    for a in raw_actions:
        raw = a.get("action", "")
        for part in raw.split(";"):
            m = MAPPING_RE.match(part.strip())
            if not m:
                continue
            mapping.append(part.strip())
            if m.group(2) and m.group(2) not in acts:
                acts.append(m.group(2))
    return acts, mapping


def collect_controller_methods():
    """controllers 包内所有 Go 方法：类型名 -> {方法名: 文件路径}。"""
    ctl_dir = os.path.join(ROOT, "backend/src/controllers")
    types = {}
    for fname in sorted(os.listdir(ctl_dir)):
        if not fname.endswith(".go"):
            continue
        text = open(os.path.join(ctl_dir, fname), encoding="utf-8").read()
        for m in GO_METHOD_RE.finditer(text):
            types.setdefault(m.group(1), {}).setdefault(m.group(2), fname)
    return types


def resolve_controller_type(name, types):
    for cand in (name, name + "Controller", name + "Ctl"):
        if cand in types:
            return cand
    return None


def build_backend_routes(types):
    contract = load_json("contracts/routes.json", {})
    rows = []
    for r in contract.get("routes", []):
        path = r.get("path", "")
        ctl = r.get("controller", "")
        acts, actions_raw = expand_actions(r.get("actions", []))
        tname = resolve_controller_type(ctl, types)
        if tname is None:
            rows.append({
                "path": path,
                "controller": ctl,
                "actions": acts,
                "impl_file": None,
                "impl_symbol": None,
                "evidence_level": r.get("evidence_level"),
                "status": "unresolved-controller-type",
            })
            continue
        files, symbols, missing = [], [], []
        for a in acts:
            f = types[tname].get(a)
            if f is None:
                missing.append(a)
                continue
            if f not in files:
                files.append(f)
            symbols.append("%s.%s" % (tname, a))
        status = "resolved" if not missing else "missing-action"
        rows.append({
            "path": path,
            "controller": ctl,
            "actions": acts,
            "impl_file": ["backend/src/controllers/" + f for f in files],
            "impl_symbol": symbols,
            "missing_actions": missing,
            "evidence_level": r.get("evidence_level"),
            "status": status,
        })
    return rows


def build_backend_symbols():
    gap = load_json("docs/analysis/current-baseline/backend-symbol-gap.json", {})
    rows = []
    for s in gap.get("matched", []):
        sym = s.get("symbol", "")
        decl = s.get("decl_file")
        files = [decl] if decl else []
        dangling = [f for f in files if not os.path.exists(os.path.join(ROOT, "backend/src", f))]
        rows.append({
            "symbol": sym,
            "package": "",
            "ledger_status": "matched",
            "original_file": None,
            "impl_file": ["backend/src/" + f for f in files if f],
            "impl_symbol": sym.rsplit("(", 1)[-1].rstrip(")") if "(" in sym else sym,
            "evidence_level": "A" if files and not dangling else "C",
            "status": "resolved" if files and not dangling else "unresolved",
        })
    for s in gap.get("missing", []):
        sym = s.get("symbol", "")
        rows.append({
            "symbol": sym,
            "package": s.get("pkg", ""),
            "ledger_status": "missing",
            "original_file": s.get("file"),
            "impl_file": [],
            "impl_symbol": sym.rsplit("(", 1)[-1].rstrip(")") if "(" in sym else sym,
            "evidence_level": "C",
            "status": "unresolved",
        })
    summary = {
        "source": gap.get("source"),
        "elf_function_count": gap.get("elf_function_count", 0),
        "elf_artifact_count": gap.get("elf_artifact_count", 0),
        "backend_decl_count": gap.get("backend_decl_count", 0),
        "matched_count": gap.get("matched_count", 0),
        "missing_count": gap.get("missing_count", 0),
    }
    return rows, summary


VIEW_INDEX_CACHE = {}

# beego v2.1.0 *web.Controller 内嵌基类的公开方法（ELF 符号台账把它们误归为 restored）。
# 项目控制器内嵌 *web.Controller，这些方法由第三方库提供，无需项目侧实现。
BEEGO_EMBEDDED_METHODS = frozenset({
    "Bind", "BindForm", "GetSecureCookie", "Resp", "ServeJSON", "ServeJSONP",
    "ServeXML", "ServeYAML", "SessionRegenerateID", "SetData", "StartSession",
    "StopRun", "URLFor", "XMLResp", "XSRFFormHTML", "YamlResp",
})


def view_index():
    """递归扫描 frontend/src/views，建 canonical-key -> 相对路径 映射。

    key 同时包含去域前缀的 basename 与完整相对路径（归一化后），
    以兼容 router 中 `x.vue` 与 `<domain>/x.vue` 两种 import 形式。
    """
    if VIEW_INDEX_CACHE:
        return VIEW_INDEX_CACHE
    root = os.path.join(ROOT, "frontend/src/views")

    def canon(v):
        return re.sub("Templete", "Template", v).lower()

    index = {}
    for dirpath, _dirs, files in os.walk(root):
        for fn in files:
            if not fn.endswith(".vue"):
                continue
            rel = os.path.relpath(os.path.join(dirpath, fn), root)
            index.setdefault(canon(fn[:-4]), rel)
            index.setdefault(canon(rel[:-4]), rel)
    VIEW_INDEX_CACHE["index"] = index
    VIEW_INDEX_CACHE["canon"] = canon
    return VIEW_INDEX_CACHE


def build_frontend_routes():
    """解析 router/Index.js 的全部路由条目（含嵌套 children）。"""
    idx = view_index()["index"]
    canon = view_index()["canon"]
    text = open(os.path.join(ROOT, "frontend/src/router/Index.js"), encoding="utf-8").read()
    entry_re = re.compile(
        r'\{\s*path:\s*"([^"]+)",\s*name:\s*"([^"]+)",\s*component:\s*\(\)\s*=>\s*import\("@/views/([^"]+)"\)'
    )
    rows = []
    for m in entry_re.finditer(text):
        path, name, view = m.groups()
        if view.endswith(".vue"):
            view = view[:-4]
        rel = idx.get(canon(view))
        rows.append({
            "path": path,
            "name": name,
            "view": view,
            "impl_file": ["frontend/src/views/" + rel] if rel else [],
            "impl_symbol": view,
            "evidence_level": "A" if rel else "C",
            "status": "resolved" if rel else "unresolved-view",
        })
    return rows


def build_frontend_modules():
    ledger = load_json("docs/analysis/frontend-modules.json", {})
    rows = []
    for m in ledger.get("modules", []):
        mid = m.get("moduleId")
        status = m.get("status")
        recovered = m.get("recoveredPath")
        if recovered:
            full = "frontend/src/" + recovered
            exists = os.path.exists(os.path.join(ROOT, full))
            rows.append({
                "moduleId": mid,
                "type": m.get("type"),
                "impl_file": [full],
                "impl_symbol": mid,
                "evidence_level": "A" if exists else "C",
                "status": "resolved" if exists else "dangling-recovered-path",
            })
        elif status == "shim_removed":
            rows.append({
                "moduleId": mid,
                "type": m.get("type"),
                "impl_file": [],
                "impl_symbol": mid,
                "evidence_level": "B",
                "status": "removed-compatibility-shim",
            })
        else:
            rows.append({
                "moduleId": mid,
                "type": m.get("type"),
                "impl_file": [],
                "impl_symbol": mid,
                "evidence_level": "C",
                "status": "unresolved",
            })
    return rows


def build_frontend_css():
    """148 个基线 CSS 到源码的映射（style-rule-map）。"""
    sm = load_json("docs/analysis/parity/style-rule-map.json", {})
    rows = []
    for f in sm.get("files", []):
        target = f.get("target")
        exists = bool(target) and os.path.exists(os.path.join(ROOT, target))
        rows.append({
            "source": f.get("source"),
            "impl_file": [target] if target else [],
            "status": f.get("status") if exists else "dangling-target",
            "evidence_level": "A" if exists else "C",
        })
    return rows


def main():
    types = collect_controller_methods()
    backend_routes = build_backend_routes(types)
    backend_symbols, symbol_summary = build_backend_symbols()
    frontend_routes = build_frontend_routes()
    frontend_modules = build_frontend_modules()
    frontend_css = build_frontend_css()

    def counts(rows):
        out = {}
        for r in rows:
            out[r.get("status")] = out.get(r.get("status"), 0) + 1
        return out

    doc = {
        "generatedBy": "tools/reverse/build_alignment_trace.py",
        "sources": {
            "backend_routes": "contracts/routes.json",
            "backend_symbols": "docs/analysis/current-baseline/backend-symbol-gap.json",
            "frontend_routes": "frontend/src/router/Index.js + frontend/src/views/**",
            "frontend_modules": "docs/analysis/frontend-modules.json",
            "frontend_css": "docs/analysis/parity/style-rule-map.json",
        },
        "counts": {
            "backend_routes": len(backend_routes),
            "backend_symbols": len(backend_symbols),
            "frontend_routes": len(frontend_routes),
            "frontend_modules": len(frontend_modules),
            "frontend_css": len(frontend_css),
        },
        "statusCounts": {
            "backend_routes": counts(backend_routes),
            "backend_symbols": counts(backend_symbols),
            "frontend_routes": counts(frontend_routes),
            "frontend_modules": counts(frontend_modules),
            "frontend_css": counts(frontend_css),
        },
        "symbolLedgerSummary": symbol_summary,
        "unresolved": {
            "backend_routes": [r for r in backend_routes if r["status"] != "resolved"],
            "backend_symbols": [r for r in backend_symbols if r["status"] == "unresolved"],
            "frontend_routes": [r for r in frontend_routes if r["status"] != "resolved"],
            "frontend_modules": [r for r in frontend_modules if r["status"] == "unresolved"],
            "frontend_css": [r for r in frontend_css if r["status"] == "dangling-target"],
        },
        "backend_routes": backend_routes,
        "backend_symbols": backend_symbols,
        "frontend_routes": frontend_routes,
        "frontend_modules": frontend_modules,
        "frontend_css": frontend_css,
    }
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(doc, f, ensure_ascii=False, indent=2)
        f.write("\n")
    dump("alignment-traceability-summary.json", {
        "counts": doc["counts"],
        "statusCounts": doc["statusCounts"],
        "unresolvedCounts": {k: len(v) for k, v in doc["unresolved"].items()},
    })
    print(json.dumps(doc["counts"], ensure_ascii=False))
    print(json.dumps({k: len(v) for k, v in doc["unresolved"].items()}, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())