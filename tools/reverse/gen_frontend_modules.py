#!/usr/bin/env python3
"""Build docs/analysis/frontend-modules.json from deobf chunks and current sources.

Every active webpack module definition across the current 155 baseline chunks is
recorded with moduleId, source chunk, classification, recovered path, import
references and route references. Old-baseline entries are archived separately
under docs/analysis/archive/. External shared modules reconstructed from bundle
evidence are kept in `external_modules`.
"""
from __future__ import annotations

import collections
import glob
import json
import os
import re

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
DEOBF = os.path.join(ROOT, "docs", "analysis", "chunks", "deobf")
SRC = os.path.join(ROOT, "frontend", "src")
OUT = os.path.join(ROOT, "docs", "analysis", "frontend-modules.json")

MODULE_RE = re.compile(r'^\s{2}["\']?([0-9a-zA-Z]{4,5})["\']?\s*:\s*function\s*\(', re.M)
COMMENT_RE = re.compile(r'Recovered (?:webpack module|external module) ([0-9a-zA-Z]{4,5})')


def rel_src(path: str) -> str:
    return os.path.relpath(path, SRC).replace(os.sep, "/")


def classify(rel: str | None) -> str:
    if not rel:
        return "unresolved"
    if rel.startswith("views/"):
        return "page"
    if rel.startswith("components/"):
        return "component"
    if rel.startswith("api/services/"):
        return "api"
    if rel.startswith("constants/modules/") or rel == "constants/routes.js":
        return "constants"
    if rel.startswith("utils/runtime/"):
        return "runtime"
    if rel.startswith("utils/"):
        return "utils"
    if rel.startswith("store/") or rel.startswith("mixins/") or rel.startswith("directives/") or rel.startswith("filters/"):
        return "shared"
    return "source"


def parse_component_map() -> dict[str, str]:
    wire_txt = open(os.path.join(ROOT, "tools", "reverse", "wire_views.js"), encoding="utf-8").read()
    wire = dict(re.findall(r"^\s*([A-Za-z0-9_]+): '([^']+)'", wire_txt, re.M))
    mig = open(os.path.join(ROOT, "tools", "reverse", "migrate_views_components.py"), encoding="utf-8").read()
    ph_txt = mig[mig.index("placeholder={"):mig.index("\n}", mig.index("placeholder={"))]
    ph = dict(re.findall(r"'([^']+)':'([^']+)'", ph_txt))
    ph["account"] = "Module_e2d1"
    extra_txt = wire_txt[wire_txt.index("const extra = {"):] if "const extra = {" in wire_txt else ""
    extra = dict(re.findall(r"^\s*([A-Za-z0-9_]+): '([^']+)'", extra_txt, re.M))
    viewmap: dict[str, str] = {}
    viewmap.update(wire)
    viewmap.update(extra)
    viewmap.update(ph)

    all_vue = glob.glob(os.path.join(SRC, "**", "*.vue"), recursive=True)
    comps = json.load(open(os.path.join(ROOT, "docs", "analysis", "recovered-components.json"), encoding="utf-8"))["components"]
    compmap: dict[str, str] = {}
    for c in comps:
        name = c["fileBase"]
        safe = re.sub(r"[^A-Za-z0-9_]", "_", name)
        cands: list[str] = []
        for folder, comp in viewmap.items():
            vf = os.path.join(SRC, "views", folder, "index.vue")
            if comp == name and os.path.exists(vf):
                cands.append(rel_src(vf))
        if not cands:
            for f in all_vue:
                b = os.path.basename(f)[:-4]
                if b == name or b == safe or b.startswith("Recovered_" + c["moduleId"] + "_"):
                    cands.append(rel_src(f))
        if cands:
            # Prefer an unclaimed view/component path; duplicates can share target.
            compmap[c["moduleId"]] = cands[0]
    return compmap


def main() -> None:
    compmap = parse_component_map()
    src_comment: dict[str, str] = {}
    imports_by_file: dict[str, list[str]] = {}
    for path in glob.glob(os.path.join(SRC, "**", "*"), recursive=True):
        if not path.endswith((".js", ".vue")):
            continue
        text = open(path, encoding="utf-8", errors="ignore").read()
        m = COMMENT_RE.search(text[:1500])
        if m:
            src_comment.setdefault(m.group(1), rel_src(path))
        imports_by_file[rel_src(path)] = sorted(set(re.findall(r'from\s+["\']@/([^"\']+)["\']', text)))

    # Reverse import references (target relative path -> files importing it)
    refs: dict[str, set[str]] = collections.defaultdict(set)
    for src_rel, imps in imports_by_file.items():
        for imp in imps:
            target = imp if os.path.splitext(imp)[1] else imp + ".js"
            refs[target].add(src_rel)
            # also match .vue without extension and index.js conventions
            refs[imp].add(src_rel)

    route_refs_by_chunk: dict[str, set[str]] = collections.defaultdict(set)
    for r in json.load(open(os.path.join(ROOT, "docs", "analysis", "recovered-components.json"), encoding="utf-8"))["components"]:
        pass
    ui = json.load(open(os.path.join(ROOT, "contracts", "ui_routes.json"), encoding="utf-8"))
    for ch in ui.get("chunks", []):
        for ref in ch.get("route_refs", []):
            route_refs_by_chunk[ch["chunk_id"]].add(ref)

    chunks: dict[str, list[tuple[str, str]]] = {}
    for f in sorted(glob.glob(os.path.join(DEOBF, "*.js"))):
        base = os.path.basename(f)
        cid = base.split(".")[0]
        text = open(f, encoding="utf-8", errors="ignore").read()
        ids = MODULE_RE.findall(text)
        for mid in ids:
            chunks.setdefault(mid, []).append((cid, base))

    def path_for(mid: str) -> str | None:
        return src_comment.get(mid) or compmap.get(mid)

    modules = []
    for mid, occurrences in sorted(chunks.items()):
        path = path_for(mid)
        for cid, file in occurrences:
            entry = {
                "moduleId": mid,
                "chunk": cid,
                "sourceFile": file,
                "type": classify(path),
                "recoveredPath": path,
                "references": sorted(refs.get(path, set())) if path else [],
                "routes": sorted(route_refs_by_chunk.get(cid, set())),
                "status": "recovered" if path else "unresolved",
            }
            if not path:
                entry["reason"] = "no recovered source path mapped"
            modules.append(entry)

    external = {}
    dest = json.load(open(os.path.join(ROOT, "docs", "analysis", "module-destinations.json"), encoding="utf-8"))
    for key, path in sorted(dest["destinations"].items()):
        if key.startswith("fallback_function"):
            continue
        rel = path
        if os.path.isabs(path):
            if not os.path.exists(path):
                mid = key.replace("fallback_", "")
                rel = path_for(mid) or ""
            else:
                rel = rel_src(path)
        if rel and not rel.startswith("frontend/src/"):
            rel = rel.replace("frontend/src/", "", 1)
        if rel and not os.path.exists(os.path.join(SRC, rel)):
            mid = key.replace("fallback_", "")
            rel = path_for(mid) or ""
        if not rel:
            continue
        external[key] = {
            "moduleId": key.replace("fallback_", ""),
            "type": classify(rel),
            "recoveredPath": rel,
            "references": sorted(refs.get(rel, set())),
        }

    out = {
        "source": [
            "docs/analysis/chunks/deobf/*.js (148 chunks)",
            "frontend/src reconstructed sources",
            "contracts/ui_routes.json",
        ],
        "chunk_count": len(glob.glob(os.path.join(DEOBF, "*.js"))),
        "definition_count": len(modules),
        "unique_module_count": len(chunks),
        "external_module_count": len(external),
        "classification_counts": dict(collections.Counter(m["type"] for m in modules)),
        "modules": modules,
        "external_modules": external,
    }
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
    un = [m for m in modules if not m["recoveredPath"]]
    print(f"frontend-modules: definitions={len(modules)} unique={len(chunks)} external={len(external)} unresolved={len(un)}")
    if un:
        print("unresolved sample:", [(m['moduleId'], m['chunk']) for m in un[:10]])


if __name__ == "__main__":
    main()
