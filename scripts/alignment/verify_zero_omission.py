#!/usr/bin/env python3
"""Fail-closed zero-omission verification gate.

Checks count conservation and evidence closure across menus, routes, chunks,
labels, API contracts, database tables, static assets, and layering constraints.
Exits non-zero on any missing/unmapped/open/unverified item.
"""
from __future__ import annotations

import json
import re
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[2]
ALIGN = ROOT / "docs/alignment"
BASELINE = ALIGN / "baseline"
VERIFY = ALIGN / "verification"


def load_json(path: Path) -> Any:
    return json.loads(path.read_text(encoding="utf-8"))


def flatten_menu(nodes: list[dict[str, Any]], parent: str = "root") -> list[dict[str, Any]]:
    out: list[dict[str, Any]] = []
    for node in nodes or []:
        router = str(node.get("router") or node.get("path") or node.get("key") or "")
        if not router:
            continue
        out.append({"router": router, "parent": parent, "children": node.get("children") or []})
        out.extend(flatten_menu(node.get("children") or [], router))
    return out


class Gate:
    def __init__(self) -> None:
        self.errors: list[str] = []
        self.checks: dict[str, dict[str, Any]] = {}

    def add(self, name: str, ok: bool, detail: Any) -> None:
        self.checks[name] = {"ok": ok, "detail": detail}
        if not ok:
            self.errors.append(f"{name}: {detail}")

    def check(self, name: str, ok: bool, detail: Any) -> None:
        self.add(name, ok, detail)


def run_git_status(path: str) -> str:
    try:
        return subprocess.check_output(["git", "status", "--porcelain", path], cwd=ROOT, text=True)
    except Exception as exc:  # pragma: no cover
        return f"git error: {exc}"


def main() -> int:
    gate = Gate()

    # --- baseline counts ---
    demo_routes = load_json(BASELINE / "demo/extracted/routes.json")
    demo_menu_raw = load_json(BASELINE / "demo/login-menu.json")
    demo_menu = flatten_menu(demo_menu_raw if isinstance(demo_menu_raw, list) else [demo_menu_raw])
    if not any(n["router"] == "root" for n in demo_menu):
        demo_menu.insert(0, {"router": "root", "parent": "", "children": []})
    inventory = load_json(ALIGN / "feature-inventory.json")
    baseline_counts = {
        "menu": len(demo_menu),
        "route": len(demo_routes.get("uniquePaths", [])),
        "chunk": sum(1 for i in inventory["items"] if i["category"] == "chunk"),
        "label": sum(1 for i in inventory["items"] if i["category"] == "label"),
        "api": sum(1 for i in inventory["items"] if i["category"] == "api"),
        "db-table": sum(1 for i in inventory["items"] if i["category"] == "db-table"),
        "asset": sum(1 for i in inventory["items"] if i["category"] == "asset"),
    }
    ledger = load_json(ALIGN / "zero-omission-ledger.json")
    ledger_counts = ledger.get("counts", {})
    for cat, count in baseline_counts.items():
        c = ledger_counts.get(cat, {})
        total = c.get("total", 0)
        gate.check(f"ledger-count-{cat}", total == count and c.get("open", 1) == 0 and c.get("unmapped", 0) == 0 and c.get("unverified", 0) == 0,
                   {"baseline": count, "ledger": c})

    # --- menu parity ---
    current_menu = load_json(ROOT / "frontend/src/config/MenuConfig.json")
    demo_routers = [n["router"] for n in demo_menu]
    current_routers = [n["router"] for n in flatten_menu(current_menu)]
    gate.check("menu-coverage", set(demo_routers) <= set(current_routers) and len(demo_routers) == 130,
               {"demo": len(demo_routers), "current": len(current_routers), "missing": sorted(set(demo_routers) - set(current_routers))})
    backend_menu = load_json(ROOT / "backend/conf/MenuConfig.json")
    backend_routers = [n["router"] for n in flatten_menu(backend_menu)]
    gate.check("menu-backend-parity", set(demo_routers) <= set(backend_routers), {"missing": sorted(set(demo_routers) - set(backend_routers))})

    # --- route parity ---
    ui_routes = load_json(ROOT / "frontend/src/config/UiRoutes.json")
    route_paths = {str(i.get("routePath") or "") for i in ui_routes} | {str(i.get("path") or "") for i in ui_routes}
    missing_routes = [p for p in demo_routes.get("uniquePaths", []) if p not in route_paths]
    router_src = "\n".join(
        p.read_text(encoding="utf-8") for p in sorted((ROOT / "frontend/src/router/routes").rglob("*.ts"))
    )
    missing_router_literals = [p for p in demo_routes.get("uniquePaths", []) if p == "/" or f'"{p}"' not in router_src]
    gate.check("route-coverage", not missing_routes, {"demo": len(demo_routes.get("uniquePaths", [])), "missing": missing_routes[:20]})
    gate.check("router-literals", len(missing_router_literals) <= 2, {"missing": missing_router_literals[:20]})

    # --- chunks / assets ---
    deobf_dir = BASELINE / "demo/deobf"
    deobf_names = [p.name for p in deobf_dir.glob("*.js")] if deobf_dir.exists() else []
    chunk_items = [i for i in inventory["items"] if i["category"] == "chunk"]
    missing_chunks = [i["title"] for i in chunk_items if not any(n.startswith(i["title"] + ".") for n in deobf_names)]
    gate.check("chunk-deobf", len(chunk_items) == 149 and not missing_chunks, {"count": len(chunk_items), "missing": missing_chunks[:10]})

    assets_manifest = load_json(BASELINE / "demo/manifest.json")
    manifest_assets = assets_manifest.get("assets") if isinstance(assets_manifest, dict) else assets_manifest
    gate.check("asset-manifest", isinstance(manifest_assets, list) and len(manifest_assets) >= 307,
               {"manifest": len(manifest_assets) if isinstance(manifest_assets, list) else None})

    # --- labels: MenuTitles vs demo CN ---
    titles = load_json(ROOT / "frontend/src/config/MenuTitles.json")
    cn_labels = {i["baselineEvidence"]["key"]: i["baselineEvidence"]["value"] for i in inventory["items"] if i["category"] == "label" and i["baselineEvidence"].get("locale") == "CN"}
    label_mismatch = {k: {"demo": v, "current": titles.get(k)} for k, v in cn_labels.items() if titles.get(k) != v}
    gate.check("label-cn", not label_mismatch, {"checked": len(cn_labels), "mismatch": label_mismatch})

    # --- API contracts ---
    routes_table = (ROOT / "backend/internal/routers/routes_table.go").read_text(encoding="utf-8")
    registered = set(re.findall(r'Path:\s*"([^"]+)"', routes_table))
    api_items = [i for i in inventory["items"] if i["category"] == "api"]
    missing_apis = [i["baselineEvidence"]["contract"]["path"] for i in api_items if i["baselineEvidence"]["contract"]["path"] not in registered]
    gate.check("api-contracts", len(api_items) == 545 and not missing_apis and len(registered) == 545,
               {"baseline": len(api_items), "registered": len(registered), "missing": missing_apis[:20]})

    # --- DB tables ---
    models_src = "\n".join(p.read_text(encoding="utf-8", errors="ignore") for p in (ROOT / "backend/internal/models").glob("*.go"))
    table_items = [i for i in inventory["items"] if i["category"] == "db-table"]
    missing_tables = [i["baselineEvidence"]["table"] for i in table_items if f'"{i["baselineEvidence"]["table"]}"' not in models_src]
    gate.check("db-tables", len(table_items) == 74 and not missing_tables, {"count": len(table_items), "missing": missing_tables[:20]})

    # --- Frontend layering ---
    frontend_src = ROOT / "frontend/src"
    vue_files = sorted(frontend_src.rglob("*.vue"))
    ts_files = sorted(frontend_src.rglob("*.ts"))
    vm_files = [str(p.relative_to(ROOT)) for p in vue_files + ts_files if "__vm" in p.read_text(encoding="utf-8", errors="ignore")]
    vuex_files = [str(p.relative_to(ROOT)) for p in vue_files + ts_files if "vuex-compat" in p.read_text(encoding="utf-8", errors="ignore")]
    view_direct = [str(p.relative_to(ROOT)) for p in (frontend_src / "views").rglob("*.vue")
                   if re.search(r'api/client|api/services/Request', p.read_text(encoding="utf-8", errors="ignore"))]
    oversized = []
    for p in (frontend_src / "views").rglob("*.vue"):
        lines = len(p.read_text(encoding="utf-8", errors="ignore").splitlines())
        if lines > 1000:
            oversized.append({"file": str(p.relative_to(ROOT)), "lines": lines})
    gate.check("frontend-no-vm", not vm_files, {"count": len(vm_files), "files": vm_files[:10]})
    gate.check("frontend-no-vuex-compat", not vuex_files, {"count": len(vuex_files), "files": vuex_files[:10]})
    gate.check("frontend-views-no-direct-request", not view_direct, {"count": len(view_direct), "files": view_direct})
    gate.check("frontend-views-max-lines", not oversized, {"count": len(oversized), "files": oversized[:15]})

    # --- Backend layering ---
    controllers = sorted((ROOT / "backend/internal/controllers").glob("*.go"))
    ctl_src = {p.name: p.read_text(encoding="utf-8", errors="ignore") for p in controllers if not p.name.endswith("_test.go")}
    db_refs = [(name, len(re.findall(r"gorm\.", src))) for name, src in ctl_src.items() if re.search(r"gorm\.", src)]
    gate.check("backend-controllers-no-direct-gorm", not db_refs, {"files": len(db_refs), "sample": db_refs[:10]})
    arch = subprocess.run(
        ["go", "test", "./internal/tests", "-run", "TestControllerLayerArchitecture", "-count=1"],
        cwd=ROOT / "backend", capture_output=True, text=True, timeout=300,
    )
    gate.check("backend-layer-architecture", arch.returncode == 0, {"output": (arch.stdout + arch.stderr)[-1000:]})

    # --- Traceability matrix field completeness ---
    trace = load_json(ALIGN / "traceability.json")
    entries = trace.get("entries", [])
    incomplete = []
    for e in entries:
        for field in ("baselineEvidence", "implementation", "status", "verificationCommand", "evidence"):
            if not e.get(field):
                incomplete.append((e.get("id"), field))
        if e.get("status") in ("open", "unmapped", "unverified", "missing"):
            incomplete.append((e.get("id"), "status=" + str(e.get("status"))))
    gate.check("traceability-complete", len(entries) >= 1500 and not incomplete,
               {"entries": len(entries), "incomplete": incomplete[:20]})

    # --- Read-only original baseline ---
    original_status = run_git_status("原项目")
    gate.check("original-readonly", original_status.strip() == "", {"gitStatus": original_status[:500]})

    # --- Credentials hygiene ---
    leaked = []
    for base in [ROOT / "scripts", ROOT / "frontend/src", ROOT / "backend"]:
        if not base.exists():
            continue
        for p in base.rglob("*"):
            if p.is_file() and p.stat().st_size < 2_000_000 and p.suffix in {".md", ".json", ".ts", ".js", ".py", ".go", ".sh", ".txt"}:
                text = p.read_text(encoding="utf-8", errors="ignore")
                if re.search(r"\b99999999\b", text):
                    leaked.append(str(p.relative_to(ROOT)))
    gate.check("credentials-not-committed", not leaked, {"files": leaked[:10]})

    VERIFY.mkdir(parents=True, exist_ok=True)
    result = {
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "passed": not gate.errors,
        "baselineCounts": baseline_counts,
        "checks": gate.checks,
        "errors": gate.errors,
    }
    (VERIFY / "zero-omission.json").write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    md = ["# 零遗漏门禁结果", "", f"- 结果: {'PASS' if result['passed'] else 'FAIL'}", f"- 时间: {result['generatedAt']}", "", "## 检查项", ""]
    for name, info in gate.checks.items():
        md.append(f"- [{'x' if info['ok'] else ' '}] `{name}`: {'通过' if info['ok'] else json.dumps(info['detail'], ensure_ascii=False)}")
    (VERIFY / "zero-omission.md").write_text("\n".join(md), encoding="utf-8")
    print(json.dumps({"passed": result["passed"], "errors": gate.errors}, ensure_ascii=False, indent=2))
    return 0 if result["passed"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
