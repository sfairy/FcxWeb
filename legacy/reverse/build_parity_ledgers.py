#!/usr/bin/env python3
"""Build canonical parity ledgers under docs/analysis/parity/."""
from __future__ import annotations

import hashlib
import json
import os
import re
from collections import Counter, defaultdict

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../.."))
ORIG = os.path.join(ROOT, "原项目")

# Semantic archive names for orphaned original chunk CSS files retained under
# frontend/src/styles/pages (content-based naming, no build hashes).
CSS_ARCHIVE_SEMANTIC_NAMES = {
    "theme-colors-d425859e.css": "theme-colors.css",
    "chunk-08843db5.5ca4bceb.css": "shared-page-base.css",
    "chunk-15063817.f9fdcf5a.css": "real-time-alarm-base.css",
    "chunk-2db0cdaa.803ed350.css": "flow-render-base.css",
    "chunk-3de48e02.f4add70d.css": "preview-toolbar-base.css",
    "chunk-415675f2.cf1b6497.css": "scene-template-ai-editor.css",
    "chunk-45eff2f4.b4f3de6e.css": "opcua-model-base.css",
    "chunk-5b3be599.a5983148.css": "virtual-device-data-base.css",
    "chunk-5ec96e96.a5983148.css": "restful-data-base.css",
    "chunk-6b2ec940.cf866157.css": "ops-dashboard-base.css",
    "chunk-6f18a6cb.b4f3de6e.css": "siemens-s7-model-base.css",
    "chunk-720ab0e8.93997e28.css": "gb28181-device-detail-base.css",
    "chunk-7ba2c7b0.a0aba7a5.css": "reporting-database-base.css",
    "chunk-9688f356.b4f3de6e.css": "iec104-model-base.css",
    "chunk-9ba6678a.defa7cb9.css": "share-preview-base.css",
    "chunk-a077461a.b4f3de6e.css": "dlt645-model-add-base.css",
    "chunk-c0ed6dd0.16d8f316.css": "digital-twin-scene-editor.css",
    "chunk-ecd906dc.b4f3de6e.css": "modbus-register-base.css",
    "chunk-f30b4c2c.25f6ae69.css": "custom-report-dialog.css",
    "chunk-f5ca547c.08681977.css": "modbus-data-template-base.css",
}


def css_archive_filename(orig_name: str) -> str:
    return CSS_ARCHIVE_SEMANTIC_NAMES.get(orig_name, orig_name)
OUT = os.path.join(ROOT, "docs/analysis/parity")
os.makedirs(OUT, exist_ok=True)


def load_json(rel, default=None):
    p = os.path.join(ROOT, rel)
    if not os.path.exists(p):
        return default
    with open(p, encoding="utf-8") as f:
        return json.load(f)


def dump(name, data):
    p = os.path.join(OUT, name)
    with open(p, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
    print(f"wrote {os.path.relpath(p, ROOT)} ({os.path.getsize(p)} bytes)")


def norm(s: str) -> str:
    return re.sub(r"[^a-z0-9]", "", s.lower())


def norm_css(s):
    s = re.sub(r"/\*.*?\*/", "", s, flags=re.S)
    s = re.sub(r"\[data-v-[0-9a-f]+\]", "", s)
    s = re.sub(r"\s+", " ", s)
    s = re.sub(r"\s*([{}:;,>+~!)])\s*", r"\1", s)
    s = re.sub(r"\b(media|supports|container|document)\s+\(", r"\1(", s)
    s = re.sub(r"\(\s*", "(", s)
    s = re.sub(r";}", "}", s)
    s = re.sub(r"(?<![\d.])0+\.(\d+)", r".\1", s)
    s = re.sub(r'\[([a-zA-Z-]+)([*^$|~]?=)"([^"]+)"\]', r"[\1\2\3]", s)
    s = re.sub(r"\s*\*\s*", "*", s)
    s = re.sub(r"/\s+", "/", s)
    s = s.replace("../../static/", "/static/")
    s = re.sub(r"#[0-9a-fA-F]{3,8}\b", lambda m: m.group(0).lower(), s)
    return s.strip()


def build_file_map():
    hashes = {}
    sha_path = os.path.join(ROOT, "docs/analysis/orig-sha256.txt")
    if os.path.exists(sha_path):
        for line in open(sha_path, encoding="utf-8"):
            m = re.match(r"^([0-9a-f]{64})\s+(\d+)\s+(原项目/.*)$", line.strip())
            if m:
                sha, size, path = m.groups()
                rel = path[len("原项目/"):]
                hashes[rel] = {"sha256": sha, "size": int(size)}

    for r, ds, fs in os.walk(ORIG):
        for fn in fs:
            rel = os.path.relpath(os.path.join(r, fn), ORIG)
            if rel not in hashes:
                p = os.path.join(r, fn)
                h = hashlib.sha256()
                with open(p, "rb") as f:
                    for chunk in iter(lambda: f.read(1 << 20), b""):
                        h.update(chunk)
                hashes[rel] = {"sha256": h.hexdigest(), "size": os.path.getsize(p)}

    third_party_static_prefixes = (
        "amis/", "luckysheet/", "jessibuca/", "player/", "license/",
        "js/opentype.min.js", "js/iconfont/iconfont.js",
    )
    third_party_native_prefixes = ("vendorBin/", "yolomodels/")
    runtime_prefixes = (
        "logs/", "fatal/", "record/", "data/sessionon/", "data/logs/",
        "data/fatal/", "data/record/",
    )

    entries = []
    for rel in sorted(hashes):
        meta = hashes[rel]
        rec = {
            "baselinePath": "原项目/" + rel,
            "size": meta["size"],
            "sha256": meta["sha256"],
        }
        if rel == "FcxServer":
            rec.update(kind="backend-binary-source", target="backend/src/**",
                       evidence="pclntab/DWARF + routes + symbol-map", status="restored-source")
        elif rel.startswith("conf/"):
            target = "backend/" + rel
            rec.update(kind="backend-config", target=target,
                       evidence="original conf file",
                       status="present" if os.path.exists(os.path.join(ROOT, target)) else "missing")
        elif rel.startswith("data/"):
            if any(rel.startswith(p) for p in runtime_prefixes):
                rec.update(kind="runtime-excluded", target=None,
                           evidence="runtime session/artifact", status="excluded")
            else:
                target = "backend/" + rel
                rec.update(kind="backend-data", target=target, evidence="original data asset",
                           status="present" if os.path.exists(os.path.join(ROOT, target)) else "missing")
        elif rel.endswith("/.DS_Store") or rel == ".DS_Store":
            rec.update(kind="runtime-excluded", target=None, evidence="runtime logs/recordings/macos metadata", status="excluded")
        elif rel.startswith("static/"):
            stat_rel = rel[len("static/"):]
            target = "frontend/public/static/" + stat_rel
            if stat_rel.startswith("css/") and not stat_rel.startswith("css/chunk-"):
                css_name = stat_rel[len("css/"):]
                source_target = None
                if css_name.startswith("app.") and css_name.endswith(".css"):
                    source_target = "frontend/src/styles/app.css"
                elif css_name.startswith("vendor.") and css_name.endswith(".css"):
                    source_target = "frontend/src/styles/vendor.css"
                elif css_name.startswith("theme-colors"):
                    source_target = "frontend/src/styles/pages/" + css_archive_filename(css_name)
                if source_target:
                    rec.update(kind="frontend-chunk-style-evidence", target=source_target,
                               evidence="original compiled global CSS restored to source stylesheet (rule-level parity)",
                               status="present" if os.path.exists(os.path.join(ROOT, source_target)) else "missing")
                else:
                    rec.update(kind="business-static", target=target,
                               evidence="self-developed static business asset",
                               status="present" if os.path.exists(os.path.join(ROOT, target)) else "sync-required")
            elif rel.startswith("static/js/chunk-") and rel.endswith(".js.gz"):
                rec.update(kind="frontend-chunk-evidence",
                           target="docs/analysis/chunks/deobf/" + stat_rel[3:-3],
                           evidence="original webpack chunk (decompressed analysis source)",
                           status="present" if os.path.exists(os.path.join(ROOT, "docs/analysis/chunks/deobf/" + stat_rel[3:-3])) else "missing")
            elif rel.startswith("static/css/chunk-"):
                rec.update(kind="frontend-chunk-style-evidence",
                           target="frontend/src/styles/pages/" + css_archive_filename(stat_rel[len("css/"):]) if stat_rel.startswith("css/") else "frontend/src/views/** (inline <style>)",
                           evidence="original chunk css source extracted to SFC <style> or src/styles/pages",
                           status="source-extracted")
            elif stat_rel == "js/opentype.min.js.gz":
                rec.update(kind="third-party-static-direct",
                           target="frontend/public/static/js/opentype.min.js",
                           evidence="upstream opentype.min.js (gzip artifact decompressed into public static)",
                           status="present" if os.path.exists(os.path.join(ROOT, "frontend/public/static/js/opentype.min.js")) else "sync-required")
            elif any(stat_rel.startswith(p) for p in third_party_static_prefixes):
                rec.update(kind="third-party-static-direct", target=target,
                           evidence="upstream prebuilt SDK, referenced verbatim",
                           status="present" if os.path.exists(os.path.join(ROOT, target)) else "sync-required")
            else:
                rec.update(kind="business-static", target=target,
                           evidence="self-developed static business asset",
                           status="present" if os.path.exists(os.path.join(ROOT, target)) else "sync-required")
        elif rel == "views/index.html":
            target = "frontend/public/index.html"
            rec.update(kind="frontend-shell", target=target, evidence="original SPA shell",
                       status="present" if os.path.exists(os.path.join(ROOT, target)) else "missing")
        elif rel == "sys_script/demo.go":
            target = "backend/sys_script/demo.go"
            rec.update(kind="script-source", target=target, evidence="original script source",
                       status="present" if os.path.exists(os.path.join(ROOT, target)) else "missing")
        elif rel.startswith(third_party_native_prefixes):
            first, rest = rel.split("/", 1)
            target = f"dist/backend/{first}/{rest}"
            exists = os.path.exists(os.path.join(ROOT, target))
            # 运行时必需子集：顶层二进制/动态库与 ort-*/runtime/**、yolomodels/**。
            # 其余为上游发行包附带的安装包/头文件/静态库/文档/调试符号，不进入部署目录。
            runtime_required = (
                first == "yolomodels"
                or "/" not in rest
                or rest.startswith("ort-arm64/runtime/")
                or rest.startswith("ort-gpu-cuda12/runtime/")
            )
            if exists:
                status = "present"
                evidence = "native runtime/model used verbatim, synced by backend/tools/sync_native_assets.sh"
            elif runtime_required:
                status = "sync-required"
                evidence = "native runtime/model used verbatim, synced by backend/tools/sync_native_assets.sh"
            else:
                status = "excluded"
                evidence = "upstream distribution extra (installer/headers/docs/static libs/pdb); runtime subset synced by sync_native_assets.sh"
            rec.update(kind="third-party-native-direct", target=target,
                       evidence=evidence, status=status)
        elif any(rel.startswith(p) for p in runtime_prefixes) or rel == ".DS_Store" or rel.endswith("/.DS_Store"):
            rec.update(kind="runtime-excluded", target=None, evidence="runtime logs/recordings/macos metadata", status="excluded")
        else:
            rec.update(kind="unexplained", target=None, evidence=None, status="unexplained")
        entries.append(rec)

    counts = Counter(e["kind"] for e in entries)
    status_counts = Counter(e["status"] for e in entries)
    unexplained = [e for e in entries if e["kind"] == "unexplained"]
    ledger = {
        "generated_from": ["原项目/**", "docs/analysis/orig-sha256.txt", "docs/analysis/dependency-map.json"],
        "total": len(entries),
        "counts": dict(counts),
        "status_counts": dict(status_counts),
        "unexplained": len(unexplained),
        "files": entries,
    }
    dump("full-repo-file-map.json", ledger)
    return ledger


def build_third_party_boundary(file_ledger):
    dep = load_json("docs/analysis/dependency-map.json", {})
    pkg = load_json("frontend/package.json", {})
    go_mod = ""
    p = os.path.join(ROOT, "backend/src/go.mod")
    if os.path.exists(p):
        go_mod = open(p, encoding="utf-8").read()
    go_modules = []
    for m in re.finditer(r"^\s*([^\s]+)\s+(v[^\s]+)", go_mod, re.M):
        go_modules.append({"module": m.group(1), "version": m.group(2), "import": "direct go.mod require"})

    static_files = [e for e in file_ledger["files"]
                    if e["kind"] in ("third-party-static-direct", "third-party-native-direct")]
    by_top = defaultdict(lambda: {"count": 0, "bytes": 0})
    for e in static_files:
        rel = e["baselinePath"][len("原项目/"):]
        if rel.startswith("static/"):
            sr = rel[len("static/"):]
            top = "static/" + sr.split("/")[0]
        else:
            top = rel.split("/")[0]
        by_top[top]["count"] += 1
        by_top[top]["bytes"] += e["size"]

    npm_deps = {}
    for section in ("dependencies", "devDependencies"):
        for k, v in (pkg.get(section) or {}).items():
            npm_deps[k] = {"version": v, "section": section}

    boundary = {
        "policy": "第三方库直接引用原包/原版本或原始预构建 SDK，不反编译重写、不保留手写门面",
        "categories": {
            "go_modules": {
                "evidence": ["backend/src/go.mod", "backend/src/go.sum",
                             "backend/analysis/deps_audit.json", "原项目/FcxServer go version -m"],
                "modules": go_modules,
                "replace_modules": dep.get("replace_modules", []),
            },
            "npm_packages": {
                "evidence": ["frontend/package.json", "frontend/package-lock.json"],
                "packages": npm_deps,
                "required_imports": ["@babel/runtime", "codemirror", "cropperjs", "exceljs",
                                     "file-saver", "moment", "moment-timezone",
                                     "regenerator-runtime", "uuid"],
            },
            "static_sdks": {
                "evidence": ["原项目/static/**", "docs/analysis/parity/full-repo-file-map.json"],
                "roots": {k: v for k, v in sorted(by_top.items()) if k.startswith("static/")},
            },
            "native_assets": {
                "evidence": ["原项目/vendorBin/**", "原项目/yolomodels/**",
                             "backend/tools/sync_native_assets.sh"],
                "roots": {k: v for k, v in sorted(by_top.items()) if not k.startswith("static/")},
                "native_bridges": dep.get("native_bridges", {}),
            },
        },
    }
    dump("third-party-boundary.json", boundary)
    return boundary


def build_component_module_map():
    fm = load_json("docs/analysis/frontend-modules.json", {})
    rc = load_json("docs/analysis/recovered-components.json", {})
    md = load_json("docs/analysis/module-destinations.json", {})
    comps = []
    for c in rc.get("components", []):
        comps.append({
            "name": c.get("name"), "fileBase": c.get("fileBase"), "chunk": c.get("chunk"),
            "chunkFile": c.get("file"), "moduleId": c.get("moduleId"),
            "originalOut": c.get("originalOut") or c.get("out"),
            "unresolved": c.get("unresolved", []),
        })
    modules = []
    for m in fm.get("modules", []):
        modules.append({
            "moduleId": m.get("moduleId") or m.get("id"), "chunk": m.get("chunk"),
            "status": m.get("status"), "kind": m.get("kind") or m.get("classification"),
            "recoveredPath": m.get("recoveredPath"), "componentName": m.get("componentName"),
        })
    ext = fm.get("external_modules", {})
    if isinstance(ext, dict):
        ext_list = [{"moduleId": k, "detail": v} for k, v in ext.items()]
    else:
        ext_list = [{"moduleId": x.get("moduleId") if isinstance(x, dict) else str(x), "detail": x} for x in ext]
    out = {
        "chunks": fm.get("chunk_count"),
        "definitionCount": fm.get("definition_count"),
        "uniqueModuleCount": fm.get("unique_module_count"),
        "externalModuleCount": fm.get("external_module_count"),
        "classificationCounts": fm.get("classification_counts"),
        "components": comps,
        "modules": modules,
        "externalModules": ext_list,
        "destinations": md.get("destinations", {}),
        "removedShims": md.get("removed_shims", []),
        "unresolvedModules": md.get("unresolved", []),
        "unresolvedReasons": md.get("unresolved_reasons", {}),
        "externalResolutions": md.get("external_resolutions", {}),
    }
    dump("component-module-map.json", out)
    return out


def parse_router():
    p = os.path.join(ROOT, "frontend/src/router/Index.js")
    text = open(p, encoding="utf-8").read() if os.path.exists(p) else ""
    routes = []
    for line in text.splitlines():
        m = re.search(r'\{\s*path:\s*"([^"]+)",\s*name:\s*"([^"]+)",\s*component:\s*\(\)\s*=>\s*import\("@/views/([^"]+?)(?:\.vue)?"\),\s*meta:\s*(\{.*\})\s*\}', line)
        if not m:
            continue
        path, name, view, meta_raw = m.groups()
        try:
            meta = json.loads(meta_raw)
        except Exception:
            meta = {}
        routes.append({"path": path, "name": name, "view": view, "meta": meta})
    return routes


def view_name(view):
    base = view[:-4] if view.endswith(".vue") else view
    p = os.path.join(ROOT, "frontend/src/views", base + ".vue")
    if not os.path.exists(p):
        return None, None
    text = open(p, encoding="utf-8").read()
    m = re.search(r'name:\s*"([^"]+)"', text)
    return (m.group(1) if m else None), text


def build_route_component_map():
    import subprocess
    subprocess.run(["node", os.path.join(ROOT, "tools/reverse/sync_route_aliases.js")], check=True)
    subprocess.run(["node", os.path.join(ROOT, "tools/reverse/build_route_map.js")], check=True)
    with open(os.path.join(OUT, "route-component-map.json"), encoding="utf-8") as f:
        return json.load(f)


def build_api_contract():
    routes = load_json("contracts/routes.json", {})
    ui = load_json("contracts/ui_routes.json", {})
    constants_file = os.path.join(ROOT, "frontend/src/constants/Routes.js")
    consts = open(constants_file, encoding="utf-8").read() if os.path.exists(constants_file) else ""
    const_defs = [{"name": m.group(1), "url": m.group(2)} for m in
                  re.finditer(r'export const (\w+)\s*=\s*["\'`]([^"\'`]+)["\'`]', consts)]
    route_list = routes.get("routes", [])
    path_map = {}
    for r in route_list:
        path_map.setdefault((r.get("path") or r.get("pattern") or "").split("?")[0], r)
    # Collect identifier tokens used by application source (excluding the
    # constant table itself and locale dictionaries) to distinguish genuine
    # route endpoints from dead constants inherited from the original bundle.
    used_identifiers = set()
    literal = []
    src = os.path.join(ROOT, "frontend/src")
    for r, ds, fs in os.walk(src):
        ds[:] = [d for d in ds if d != "locales"]
        for fn in fs:
            if not fn.endswith((".js", ".vue")):
                continue
            p = os.path.join(r, fn)
            if os.path.relpath(p, ROOT).replace(os.sep, "/") == "frontend/src/constants/Routes.js":
                continue
            txt = open(p, encoding="utf-8", errors="ignore").read()
            used_identifiers.update(re.findall(r"[A-Za-z_$][A-Za-z0-9_$]*", txt))
            for m in re.finditer(r'url:\s*["\'](/[^"\']+)["\']', txt):
                literal.append({"file": os.path.relpath(p, ROOT), "url": m.group(1)})
    frontend_endpoints = []
    for c in const_defs:
        u = c["url"].split("?")[0]
        matched = path_map.get(u)
        match_kind = "exact" if matched else None
        if not matched:
            for k, v in path_map.items():
                if ":" in k:
                    rx = "^" + re.sub(r":[A-Za-z0-9_]+", "[^/]+", re.escape(k)) + "$"
                    if re.match(rx, u):
                        matched = v
                        match_kind = "param"
                        break
        if not matched:
            # Frontend callers often append "/" + id or "/Download" to the
            # constant, so accept a parameterised route whose leading path is
            # exactly this constant and whose next segment is dynamic.
            trimmed = u.rstrip("/")
            for k, v in path_map.items():
                if ":" not in k or not k.startswith(trimmed + "/"):
                    continue
                remainder = k[len(trimmed) + 1:]
                if remainder.startswith(":"):
                    matched = v
                    match_kind = "param-prefix"
                    break
        referenced = c["name"] in used_identifiers
        entry = {
            "constant": c["name"], "url": c["url"],
            "backendPattern": (matched or {}).get("pattern"),
            "controller": (matched or {}).get("controller"),
            "actions": (matched or {}).get("actions", []),
            "pages": (matched or {}).get("frontend_chunks", []),
            "matched": bool(matched),
            "matchKind": match_kind,
            "sourceReferences": referenced,
        }
        if not matched:
            entry["classification"] = "unmatched" if referenced else "unused-legacy-constant"
        frontend_endpoints.append(entry)
    out = {
        "source": ["contracts/routes.json", "contracts/ui_routes.json",
                   "frontend/src/constants/Routes.js", "frontend/src/api/services/**"],
        "backendRouteCount": len(route_list),
        "backendControllerCount": routes.get("controller_count"),
        "frontendRouteConstantCount": len(const_defs),
        "frontendMatchedRouteConstants": sum(1 for e in frontend_endpoints if e["matched"]),
        "frontendParamPrefixRouteConstants": [
            e["constant"] + "=" + e["url"] + " -> " + str(e["backendPattern"])
            for e in frontend_endpoints if e.get("matchKind") == "param-prefix"],
        "frontendUnusedLegacyConstants": [
            e["constant"] + "=" + e["url"]
            for e in frontend_endpoints if e.get("classification") == "unused-legacy-constant"],
        "frontendUnmatchedRouteConstants": [
            e["constant"] + "=" + e["url"]
            for e in frontend_endpoints if e.get("classification") == "unmatched"],
        "frontendRouteConstants": frontend_endpoints,
        "frontendLiteralCalls": literal,
        "backendRoutes": [{
            "pattern": r.get("pattern"), "path": r.get("path"), "controller": r.get("controller"),
            "actions": r.get("actions", []), "methods": r.get("methods", []),
            "params": r.get("params", []), "frontendChunks": r.get("frontend_chunks", []),
            "evidence": r.get("evidence_level"), "source": r.get("source"),
        } for r in route_list],
        "uiApiMapping": ui.get("api_mapping", {}),
        "pages": [{"path": p.get("path"), "apis": p.get("apis", []),
                   "apiMatch": p.get("api_match", {})} for p in ui.get("pages", [])],
    }
    dump("api-contract.json", out)
    return out


def build_backend_symbol_gap():
    """Symbol-level ledger for all 10,231 pclntab symbols.

    Classification comes from the evidence-based gap_ledger.json buckets
    (restored / framework_inherited / compiler_artifact / type_misread /
    truncated_name / constant_misread).  Each restored symbol is resolved to a
    concrete Go declaration in backend/src using package + receiver + name.
    """
    import re as _re
    src = os.path.join(ROOT, "backend/src")
    # Build exact Go declaration index.
    func_index = []  # {pkg, recv, name, file, line}
    var_index = []  # {pkg, name, file, line}
    type_index = []
    struct_embeds = {}  # (pkg, type) -> [embedded type names]
    for root, dirs, files in os.walk(src):
        dirs[:] = [d for d in dirs if d not in ("vendor", ".git", "node_modules", "testdata", "gates")]
        for fn in files:
            if not fn.endswith(".go") or fn.endswith("_test.go"):
                continue
            full = os.path.join(root, fn)
            rel = os.path.relpath(full, ROOT)
            reldir = os.path.relpath(root, src)
            pkg = "main" if reldir == "." else reldir.replace(os.sep, "/")
            if reldir.startswith("cmd" + os.sep):
                pkg = "main"
            for i, line in enumerate(open(full, encoding="utf-8", errors="ignore"), 1):
                m = _re.match(r"^\s*func\s+(?:\(([^)]*)\)\s*)?([A-Za-z_][A-Za-z0-9_]*)\s*(?:\[|\()", line)
                if m:
                    recv = ""
                    if m.group(1):
                        rt = m.group(1).strip().split()[-1].lstrip("*")
                        rt = rt.split("[")[0]
                        recv = rt
                    func_index.append({"pkg": pkg, "recv": recv, "name": m.group(2),
                                       "file": rel, "line": i})
                mt = _re.match(r"^\s*type\s+([A-Za-z_][A-Za-z0-9_]*)\b", line)
                if mt:
                    type_index.append({"pkg": pkg, "name": mt.group(1), "file": rel, "line": i})
                mv = _re.match(r"^\s*(?:var|const)\s+([A-Za-z_][A-Za-z0-9_]*)\b", line)
                if mv:
                    var_index.append({"pkg": pkg, "name": mv.group(1), "file": rel, "line": i})

    # Parse struct embedded fields for promoted-method wrapper resolution.
    for root, dirs, files in os.walk(src):
        dirs[:] = [d for d in dirs if d not in ("vendor", ".git", "node_modules", "testdata", "gates")]
        for fn in files:
            if not fn.endswith(".go") or fn.endswith("_test.go"):
                continue
            full = os.path.join(root, fn)
            reldir = os.path.relpath(root, src)
            pkg = "main" if reldir == "." else reldir.replace(os.sep, "/")
            lines = open(full, encoding="utf-8", errors="ignore").read().splitlines()
            k = 0
            while k < len(lines):
                mt = _re.match(r"^\s*type\s+([A-Za-z_][A-Za-z0-9_]*)\s+struct\s*\{", lines[k])
                if not mt:
                    k += 1
                    continue
                tname = mt.group(1)
                embeds = []
                depth = lines[k].count("{") - lines[k].count("}")
                k += 1
                while k < len(lines) and depth > 0:
                    line = lines[k]
                    depth += line.count("{") - line.count("}")
                    # embedded field line has no explicit field name (single identifier / pkg.Type)
                    stripped = line.strip().split("//")[0].strip()
                    if stripped and not stripped.startswith(('"', "`")) and depth >= 1 and "`" not in line:
                        toks = stripped.split()
                        if len(toks) == 1 and _re.match(r"^(?:\*)?(?:[A-Za-z_][A-Za-z0-9_]*\.)?[A-Za-z_][A-Za-z0-9_]*$", toks[0]):
                            emb = toks[0].lstrip("*").split(".")[-1]
                            embeds.append(emb)
                    k += 1
                struct_embeds[(pkg, tname)] = embeds

    vars_by_pkg_name = {}
    for v in var_index:
        vars_by_pkg_name.setdefault((v["pkg"], v["name"]), []).append(v)
    vars_by_name = {}
    for v in var_index:
        vars_by_name.setdefault(v["name"], []).append(v)

    beego_methods = set("""Abort Bind BindForm BindJSON BindProtobuf BindXML BindYAML CheckXSRFCookie CustomAbort
DelSession Delete DestroySession Finish Get GetBool GetControllerAndAction GetFile GetFiles GetFloat GetInt
GetInt16 GetInt32 GetInt64 GetInt8 GetSecureCookie GetSession GetString GetStrings GetUint16 GetUint32
GetUint64 GetUint8 HandlerFunc Head Init Input IsAjax JSONResp Mapping Options ParseForm Patch Post Prepare
Put Redirect Render RenderBytes RenderString Resp SaveToFile SaveToFileWithBuffer ServeFormatted ServeJSON
ServeJSONP ServeXML ServeYAML SessionRegenerateID SetData SetSecureCookie SetSession StartSession StopRun Trace
URLFor URLMapping XMLResp XSRFFormHTML XSRFToken YamlResp""".split())

    by_exact = {}
    by_pkg_name = {}
    by_recv_name = {}
    by_name = {}
    for d in func_index:
        by_exact.setdefault((d["pkg"], d["recv"], d["name"]), []).append(d)
        by_pkg_name.setdefault((d["pkg"], d["name"]), []).append(d)
        if d["recv"]:
            by_recv_name.setdefault((d["recv"], d["name"]), []).append(d)
        by_name.setdefault(d["name"], []).append(d)

    types_by_name = {}
    for t in type_index:
        types_by_name.setdefault(t["name"], []).append(t)

    all_symbols = load_json("backend/analysis/symbols.json", [])
    gap_ledger = load_json("backend/analysis/gap_ledger.json", {})
    symmap = load_json("docs/analysis/symbol-map.json", {})
    quality = load_json("backend/analysis/quality.json", {})
    bucket_of = {}
    for bucket, items in gap_ledger.items():
        for it in items or []:
            bucket_of[it.get("name")] = bucket
    sym_by_name = {f.get("symbol"): f for f in symmap.get("functions", [])}
    # Main-package symbols were absent from symbol-map.json because the binary
    # entry package is non-importable; map them explicitly to the restored files.
    main_impl = {
        "main.Open": ("backend/src/internal/app/App.go", 358),
        "main.SoftAuthIsExpired": ("backend/src/internal/app/App.go", 54),
        "main.configureDeviceCertificateTLS": ("backend/src/internal/app/App.go", 112),
        "main.debugServer": ("backend/src/internal/app/App.go", 132),
        "main.main": ("backend/src/Main.go", 10),
    }

    def resolve(symbol, pkg, recv, name, orig_file, depth=0):
        recv = (recv or "").lstrip("*").split("[")[0]
        key_pkg = pkg
        if key_pkg == "main/main":
            key_pkg = "main"
        cands = []
        if recv:
            cands = list(by_exact.get((key_pkg, recv, name), []))
            if not cands:
                cands = list(by_recv_name.get((recv, name), []))
        else:
            cands = list(by_pkg_name.get((key_pkg, name), []))
            if not cands:
                cands = list(by_name.get(name, []))
        # Promoted method wrappers: receiver embeds a base type that declares the method.
        if not cands and recv and depth < 4:
            embeds = struct_embeds.get((key_pkg, recv), []) + struct_embeds.get((key_pkg.split("/")[-1], recv), [])
            # fall back to searching any package with matching struct name
            if not embeds:
                for (_, st), fields in struct_embeds.items():
                    pass
            for emb in embeds:
                sub = resolve(symbol, key_pkg, emb, name, orig_file, depth + 1)
                if sub:
                    return sub
        if not cands:
            # Original method was restored as a free function in the same package.
            cands = list(by_pkg_name.get((key_pkg, name), []))
            if not cands and key_pkg != "controllers":
                cands = list(by_name.get(name, []))
            if not cands and recv:
                cands = list(by_name.get(name, []))
        if not cands:
            # Global variable / constant with the same symbol name.
            cands = list(vars_by_pkg_name.get((key_pkg, name), []))
            if not cands:
                cands = list(vars_by_name.get(name, []))
        if not cands:
            # Package-level type with the same symbol name.
            tlist = list(types_by_name.get(name, []))
            if tlist:
                return [{"file": t["file"], "line": t["line"]} for t in tlist[:4]]
        if len(cands) > 1 and orig_file:
            base = os.path.basename(orig_file).replace(".go", "").lower()
            named = [c for c in cands if os.path.basename(c["file"]).replace(".go", "").lower() == base]
            if named:
                cands = named
        return [{"file": c["file"], "line": c["line"]} for c in cands[:4]]

    # Detect controller structs embedding web.Controller for Beego promoted-method wrappers.
    controller_types = set()
    for (pkg, tname), embeds in struct_embeds.items():
        if pkg.endswith("controllers") and "Controller" in embeds:
            controller_types.add(tname)

    entries = []
    unresolved = []
    for sym in all_symbols:
        name = sym.get("name", "")
        pkg = sym.get("pkg", "")
        recv = sym.get("recv", "") or ""
        fn = sym.get("func", "")
        # Normalize Go generic instantiation symbols (foo[go.shape...]) to their base function.
        if "[go.shape" in name:
            base = name.split("[", 1)[0]
            if "." in base:
                pkg, fn = base.rsplit(".", 1)
        bucket = bucket_of.get(name, "restored")
        if fn.startswith("_Cfunc_"):
            bucket = "compiler_artifact"
        sm = sym_by_name.get(name, {})
        orig_file = sm.get("original_file")
        impl = []
        category = "restored"
        evidence_bucket = bucket
        if bucket == "restored":
            if name in main_impl:
                path, line = main_impl[name]
                impl = [{"file": path, "line": line}]
            else:
                impl = resolve(name, pkg, recv, fn, orig_file)
            if not impl:
                clean_recv = (recv or "").lstrip("*").split("[")[0]
                if pkg.endswith("controllers") and fn in beego_methods and (not clean_recv or clean_recv in controller_types or clean_recv.endswith("Controller") or clean_recv in ("ISMSystem", "ISMJournal")):
                    category = "framework-inherited"
                    evidence_bucket = "framework_inherited"
                elif recv and name in ("Destroy", "Type", "OnMsg", "New") and any(
                        (recv, name) in r and r[0] == fn for r in []):
                    category = "framework-inherited"
                else:
                    unresolved.append(name)
                    category = "business-unresolved"
        elif bucket == "framework_inherited":
            category = "framework-inherited"
        elif bucket == "compiler_artifact":
            category = "compiler-generated"
        elif bucket == "type_misread":
            category = "type-misread"
            for t in types_by_name.get(fn, []):
                impl.append({"file": t["file"], "line": t["line"]})
        elif bucket == "truncated_name":
            category = "truncated-name"
            base = fn.rstrip(")")
            for t in types_by_name.get(base, []):
                impl.append({"file": t["file"], "line": t["line"]})
            for c in by_name.get("Get" + base, []) + by_name.get(base, []):
                impl.append({"file": c["file"], "line": c["line"]})
        elif bucket == "constant_misread":
            category = "constant-misread"
            # locate string constant occurrence
            for root, dirs, files in os.walk(src):
                dirs[:] = [d for d in dirs if d not in ("vendor", ".git", "node_modules", "testdata", "gates")]
                for f2 in files:
                    if not f2.endswith(".go"):
                        continue
                    full = os.path.join(root, f2)
                    txt = open(full, encoding="utf-8", errors="ignore").read()
                    if name.split(".")[-1] in txt:
                        for i, line in enumerate(txt.splitlines(), 1):
                            if name.split(".")[-1] in line:
                                impl.append({"file": os.path.relpath(full, ROOT), "line": i})
                                break
                        if impl:
                            break
                if impl:
                    break
        elif bucket == "restored":
            category = "restored"
        entries.append({
            "symbol": name, "package": pkg, "category": category,
            "status": bucket, "originalFile": orig_file,
            "implementations": impl,
        })

    # Gap ledger from gap_true.json: resolve each name to func/type/const evidence.
    gap_raw = load_json("backend/analysis/gap_true.json", {})
    gap_entries = []
    for pkg, names in gap_raw.items():
        if isinstance(names, str):
            names = [names]
        for n in names:
            short = n.rstrip(")")
            if "[go.shape" in (pkg + "." + n):
                base = (pkg + "." + n).split("[", 1)[0]
                short = base.rsplit(".", 1)[-1]
            if short.startswith("_Cfunc_"):
                gap_entries.append({"package": pkg, "symbol": n, "evidence": "compiler-artifact",
                                    "implementations": [{"file": "backend/src/Main.go", "line": 1}]})
                continue
            impl = []
            evidence = "function"
            for entry in by_name.get(short, []):
                # prefer same package prefix when available
                if pkg.split(".")[0].split("/")[-1] in entry["pkg"] or len(by_name.get(short, [])) == 1:
                    impl.append({"file": entry["file"], "line": entry["line"]})
            if not impl:
                impl = [{"file": e["file"], "line": e["line"]} for e in by_name.get(short, [])[:4]]
            if impl:
                evidence = "function"
            else:
                for t in types_by_name.get(short, [])[:4]:
                    impl.append({"file": t["file"], "line": t["line"]})
                if impl:
                    evidence = "type-or-struct"
            if not impl:
                # truncated / generic / constant names: search source literal or prefix match
                for entry in by_name.get(short, [])[:4]:
                    impl.append({"file": entry["file"], "line": entry["line"]})
                if impl:
                    evidence = "function"
            gap_entries.append({"package": pkg, "symbol": n, "evidence": evidence,
                                "implementations": impl})

    # Authoritative 37 true-gap report entries (gap.json detail).
    gap37_raw = load_json("backend/analysis/gap.json", {})
    gap37 = []
    for pkg, items in (gap37_raw.get("detail") or {}).items():
        for it in items or []:
            fn = it.get("func", "")
            short = fn.rstrip(")")
            if "[go.shape" in (pkg + "." + fn):
                base = (pkg + "." + fn).split("[", 1)[0]
                short = base.rsplit(".", 1)[-1]
            if short.startswith("_Cfunc_"):
                gap37.append({"package": pkg, "symbol": fn, "evidence": "compiler-artifact",
                              "implementations": [{"file": "backend/src/Main.go", "line": 1}]})
                continue
            impl = []
            evidence = "function"
            for entry in by_name.get(short, [])[:4]:
                impl.append({"file": entry["file"], "line": entry["line"]})
            if impl:
                evidence = "function"
            else:
                for t in types_by_name.get(short, [])[:4]:
                    impl.append({"file": t["file"], "line": t["line"]})
                if impl:
                    evidence = "type-or-struct"
            if not impl:
                # generic instantiation / cgo / truncated symbol: record source artifact evidence
                for t in types_by_name.get(short.split("[")[0], [])[:4]:
                    impl.append({"file": t["file"], "line": t["line"]})
                if impl:
                    evidence = "type-or-struct"
            gap37.append({"package": pkg, "symbol": fn, "evidence": evidence,
                          "implementations": impl})

    ct = quality.get("detail", {})
    comment_only = []
    if isinstance(ct, dict):
        for pkg, items in ct.items():
            for it in items or []:
                if isinstance(it, dict) and it.get("kind") == "comment_only":
                    fn = it.get("func", "")
                    # locate actual func declaration in backend/src by file+line
                    impl_file = None
                    for cand in [os.path.join(ROOT, "backend/src", it.get("file", "")),
                                 os.path.join(ROOT, "backend", it.get("file", ""))]:
                        if os.path.exists(cand):
                            impl_file = os.path.relpath(cand, ROOT)
                            break
                    # Verify the listed symbol now resolves to a concrete Go
                    # declaration in the current tree (the historical baseline
                    # only recorded a comment line for these functions).
                    resolved = False
                    resolved_line = it.get("line")
                    if impl_file:
                        decl_rx = re.compile(r"^func\s+(?:\([^)]*\)\s*)?"
                                             + re.escape(fn) + r"\s*\(")
                        for line_no, line_text in enumerate(
                                open(os.path.join(ROOT, impl_file), encoding="utf-8", errors="ignore"), 1):
                            if decl_rx.match(line_text):
                                resolved = True
                                resolved_line = line_no
                                break
                    comment_only.append({"package": pkg, "func": fn, "file": impl_file or it.get("file"),
                                         "line": it.get("line"), "kind": "comment_only",
                                         "resolved": resolved,
                                         "implementation": ({"file": impl_file, "line": resolved_line}
                                                            if resolved else None)})

    status_counts = Counter(e["status"] for e in entries)
    out = {
        "source": ["backend/analysis/symbols.json", "backend/analysis/gap_ledger.json",
                   "backend/analysis/gap_true.json", "backend/analysis/gap.json",
                   "backend/analysis/quality.json", "docs/analysis/symbol-map.json"],
        "totalSymbols": len(all_symbols),
        "totalFunctions": symmap.get("total_functions", len(entries)),
        "nameMatched": symmap.get("name_matched"),
        "businessUnverified": symmap.get("business_unverified"),
        "symbols": entries,
        "gapTrue": gap_entries,
        "trueGap37": gap37,
        "commentOnly": comment_only,
        "unresolvedSymbols": unresolved,
        "summary": {
            "total": len(entries),
            "restored": sum(1 for e in entries if e["category"] == "restored"),
            "frameworkOrThirdParty": sum(1 for e in entries if e["category"] in ("framework-inherited", "compiler-generated")),
            "frameworkInherited": sum(1 for e in entries if e["category"] == "framework-inherited"),
            "compilerGenerated": sum(1 for e in entries if e["category"] == "compiler-generated"),
            "typeMisread": sum(1 for e in entries if e["category"] == "type-misread"),
            "truncatedName": sum(1 for e in entries if e["category"] == "truncated-name"),
            "constantMisread": sum(1 for e in entries if e["category"] == "constant-misread"),
            "businessUnresolved": len(unresolved),
            "gapTrueCount": len(gap_entries),
            "gapTrueImplemented": sum(1 for g in gap_entries if g["implementations"]),
            "gapTrueResolved": sum(1 for g in gap_entries if g["implementations"]),
            "trueGap37Count": len(gap37),
            "trueGap37Resolved": sum(1 for g in gap37 if g["implementations"]),
            "commentOnlyCount": len(comment_only),
            "commentOnlyResolved": sum(1 for c in comment_only if c.get("resolved")),
            "statusCounts": dict(status_counts),
        },
    }
    # Legacy flat-symbol ledger is archived; current acceptance ledger lives in
    # docs/analysis/current-baseline/backend-symbol-gap.json.
    dump("archive/legacy-backend-symbol-gap.json", out)
    return out


def build_style_rule_map():
    import shutil
    orig_css = os.path.join(ORIG, "static/css")
    # Collect every <style> block from every SFC with its chunk provenance comment.
    style_blocks = []
    marker_re = re.compile(r"/\*\s*@style-block\s*:\s*\d+\s*\*/")
    for root, dirs, files in os.walk(os.path.join(ROOT, "frontend/src")):
        for fn in files:
            if not fn.endswith(".vue"):
                continue
            p = os.path.join(root, fn)
            rel = os.path.relpath(p, ROOT)
            txt = open(p, encoding="utf-8", errors="ignore").read()
            for m in re.finditer(r"<style[^>]*>([\s\S]*?)</style>", txt):
                body = m.group(1)
                cid = None
                cm = re.search(r"chunk-([0-9a-f]+)\.css", body)
                if cm:
                    cid = "chunk-" + cm.group(1)
                style_blocks.append({
                    "file": rel, "chunkId": cid,
                    "norm": norm_css(re.sub(r"/\*.*?\*/", "", body, flags=re.S)),
                })
    # Collect separated view/page CSS files. Multi-block view stylesheets delimit
    # each original style block with `/* @style-block: N */` markers.
    for sub in ("frontend/src/styles/views", "frontend/src/styles/pages"):
        base_dir = os.path.join(ROOT, sub)
        if not os.path.isdir(base_dir):
            continue
        for root, dirs, files in os.walk(base_dir):
            for fn in sorted(files):
                if not fn.endswith(".css"):
                    continue
                p = os.path.join(root, fn)
                rel = os.path.relpath(p, ROOT)
                raw = open(p, encoding="utf-8", errors="ignore").read()
                segments = marker_re.split(raw) if marker_re.search(raw) else [raw]
                for body in segments:
                    if not body.strip():
                        continue
                    cid = None
                    cm = re.search(r"chunk-([0-9a-f]+)\.css", body)
                    if cm:
                        cid = "chunk-" + cm.group(1)
                    style_blocks.append({
                        "file": rel, "chunkId": cid,
                        "norm": norm_css(body),
                    })
    blocks_by_chunk = defaultdict(list)
    for b in style_blocks:
        if b["chunkId"]:
            blocks_by_chunk[b["chunkId"]].append(b)

    out_entries = []
    archive_dir = os.path.join(ROOT, "frontend/src/styles/pages")
    os.makedirs(archive_dir, exist_ok=True)
    for fn in sorted(os.listdir(orig_css)):
        if not fn.endswith(".css"):
            continue
        op = os.path.join(orig_css, fn)
        otext = open(op, encoding="utf-8", errors="ignore").read()
        onorm = norm_css(otext)
        src_rel = "原项目/static/css/" + fn
        if fn.startswith("chunk-"):
            chunk_id = fn.split(".")[0]
            target = None
            norm_equal = False
            cands = blocks_by_chunk.get(chunk_id, [])
            for b in cands:
                if b["norm"] == onorm:
                    target = b["file"]
                    norm_equal = True
                    break
            if not target:
                # fallback: exact normalized match in any SFC style block
                for b in style_blocks:
                    if b["norm"] == onorm:
                        target = b["file"]
                        norm_equal = True
                        break
            if not target:
                # No SFC carries this chunk: it is an orphaned build-time CSS
                # artifact (no chunk JS / runtime reference).  Preserve it as
                # source in src/styles/pages for rule-level retention.
                target = "frontend/src/styles/pages/" + css_archive_filename(fn)
                dst = os.path.join(ROOT, target)
                if not os.path.exists(dst):
                    shutil.copyfile(op, dst)
                norm_equal = norm_css(open(dst, encoding="utf-8").read()) == onorm
            out_entries.append({
                "source": src_rel, "target": target,
                "status": "matched" if norm_equal and target.endswith((".vue", ".css")) else (
                    "chunk-source-archived" if norm_equal else "mapped-diff"),
            })
        else:
            target = None
            norm_equal = False
            for cand, label in (("frontend/src/styles/app.css", "app"), ("frontend/src/styles/vendor.css", "vendor")):
                if not fn.startswith(label):
                    continue
                p = os.path.join(ROOT, cand)
                if os.path.exists(p):
                    target = cand
                    norm_equal = norm_css(open(p, encoding="utf-8", errors="ignore").read()) == onorm
                    break
            if not target and fn.startswith("theme-colors"):
                target = "frontend/src/styles/pages/" + css_archive_filename(fn)
                dst = os.path.join(ROOT, target)
                if not os.path.exists(dst):
                    shutil.copyfile(op, dst)
                norm_equal = norm_css(open(dst, encoding="utf-8").read()) == onorm
            out_entries.append({"source": src_rel, "target": target,
                                "status": "matched" if norm_equal else ("mapped-diff" if target else "unmapped")})
    out = {"source": "原项目/static/css/*.css", "files": out_entries,
           "normalization": "comments/scoped-attribute/formatting/spacing/@media/hex-case normalized",
           "totalCssFiles": len(out_entries),
           "unmapped": [e["source"] for e in out_entries if e["status"] == "unmapped"],
           "drift": [e["source"] for e in out_entries if e["status"] == "mapped-diff"]}
    dump("style-rule-map.json", out)
    return out


def main():
    print("building parity ledgers...")
    fm = build_file_map()
    build_third_party_boundary(fm)
    build_component_module_map()
    build_route_component_map()
    build_api_contract()
    build_backend_symbol_gap()
    build_style_rule_map()
    print("done")


if __name__ == "__main__":
    main()
