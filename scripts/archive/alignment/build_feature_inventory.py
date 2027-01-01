#!/usr/bin/env python3
"""Generate stable-ID feature inventory from demo + original baselines."""
import json
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DEMO = ROOT / "docs/alignment/baseline/demo"
BASE = ROOT / "docs/alignment/baseline"
OUT = ROOT / "docs/alignment/feature-inventory.json"


def load(path: Path, default):
    try:
        return json.loads(path.read_text())
    except Exception:
        return default


def main():
    routes = load(DEMO / "extracted/routes.json", {})
    chunks = load(DEMO / "extracted/chunks.json", {})
    menu = load(DEMO / "login-menu.json", [])
    labels = load(DEMO / "extracted/labels.json", {})
    backend = load(BASE / "backend-inventory.json", {})
    manifest = load(DEMO / "manifest.json", {})
    items = []

    def add(cat, fid, title, evidence, status="missing", impl=""):
        items.append({"id": fid, "category": cat, "title": title, "baselineEvidence": evidence, "implementation": impl, "status": status})

    def walk(nodes, parent=""):
        for n in nodes or []:
            router = n.get("router") or n.get("name") or n.get("path")
            fid = f"menu:{parent + '/' if parent else ''}{router}"
            add("menu", fid, n.get("title") or n.get("name") or router, {"router": router, "parent": parent, "meta": n.get("meta", {})})
            walk(n.get("children"), router if not parent else parent + "/" + router)
    walk(menu)

    for p in routes.get("uniquePaths", []):
        add("route", f"route:{p}", p, {"path": p})

    for c in chunks.get("chunks", []):
        add("chunk", f"chunk:{c['id']}", c["id"], {"js": c["js"], "css": c["css"], "modules": c["modules"][:5]})

    for locale, catalog in labels.items():
        for key, value in catalog.items():
            add("label", f"label:{locale}:{key}", str(value), {"locale": locale, "key": key, "value": value})

    routes_doc = load(ROOT / "legacy/contracts/routes.json", {})
    route_list = routes_doc.get("routes", []) if isinstance(routes_doc, dict) else routes_doc
    for r in route_list:
        if isinstance(r, dict):
            path = r.get("path") or r.get("pattern") or r.get("Path") or r.get("url") or ""
            actions = r.get("actions") or []
            actions_key = ",".join(sorted(str(a.get("action") if isinstance(a, dict) else a) for a in actions))
            methods = ",".join(sorted(set(r.get("methods") or [])))
            controller = r.get("controller", "")
            fid = f"api:{controller}:{path}:{actions_key}:{methods}" if (actions_key or methods) else f"api:{controller}:{path}"
        else:
            fid = f"api:{r}"
        if not any(x["id"] == fid for x in items):
            add("api", fid, fid, {"contract": r})

    for table in load(ROOT / "legacy/contracts/db.json", {}).get("tables", []) or []:
        name = table.get("name") if isinstance(table, dict) else str(table)
        add("db-table", f"table:{name}", name, {"table": name, "columns": table.get("column_count") if isinstance(table, dict) else None})

    for asset in manifest.get("assets", []):
        add("asset", f"asset:{asset['path']}", asset["path"], {"sha256": asset.get("sha256"), "size": asset.get("size")}, status="verified")

    payload = {
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "baseline": {
            "routeEntries": routes.get("count"),
            "uniquePaths": routes.get("uniquePathCount"),
            "menuNodes": len([i for i in items if i["category"] == "menu"]),
            "chunks": chunks.get("count"),
            "assets": len(manifest.get("assets", [])),
            "apiRoutes": backend.get("routes", {}).get("contractCount"),
            "dbTables": backend.get("database", {}).get("tableCount"),
        },
        "counts": {},
        "items": items,
    }
    counts = {}
    for it in items:
        counts[it["category"]] = counts.get(it["category"], 0) + 1
    payload["counts"] = counts
    OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2))
    (OUT.with_suffix(".md")).write_text(
        "# Feature Inventory\n\n"
        + "\n".join(f"- {k}: {v}" for k, v in sorted(counts.items()))
        + f"\n- total: {len(items)}\n"
    )
    print(json.dumps({"counts": counts, "total": len(items)}, ensure_ascii=False))


if __name__ == "__main__":
    main()
