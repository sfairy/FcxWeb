#!/usr/bin/env python3
"""Capture or verify the external contract baseline and source/build metrics.

Usage:
  python3 scripts/alignment/capture_refactor_baseline.py            # capture baseline
  python3 scripts/alignment/capture_refactor_baseline.py --verify   # contract diff gate
"""
from __future__ import annotations

import argparse
import hashlib
import json
import re
import sys
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[2]
OUT_DIR = ROOT / "docs/refactor-baseline"
CONTRACTS_FILE = OUT_DIR / "contracts.json"
METRICS_FILE = OUT_DIR / "metrics.json"

FIXED_STORAGE_KEYS = [
    "ism-token",
    "ism-project",
    "expireAt",
    "ism-locale",
    "XSRF-TOKEN",
    "Authorization",
    "ProjectUuid",
    "ShareAppToken",
]


def read(path: Path) -> str:
    return path.read_text(encoding="utf-8", errors="ignore")


def balanced_block(source: str, start: int) -> str:
    """Return balanced braces starting at the first '{' at or after start."""
    open_index = source.find("{", start)
    if open_index < 0:
        return ""
    depth = 0
    quote: str | None = None
    index = open_index
    while index < len(source):
        ch = source[index]
        if quote:
            if ch == "\\":
                index += 2
                continue
            if ch == quote:
                quote = None
        elif ch in ('"', "'"):
            quote = ch
        elif ch == "{":
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth == 0:
                return source[open_index : index + 1]
        index += 1
    return source[open_index:]


def normalize_whitespace(value: str) -> str:
    return re.sub(r"\s+", " ", value).strip()


def capture_frontend_routes() -> list[dict[str, Any]]:
    router_dir = ROOT / "frontend/src/router/routes"
    entries: list[dict[str, Any]] = []
    for file in sorted(router_dir.rglob("*.ts")):
        source = read(file)
        path_matches = list(re.finditer(r'path:\s*"([^"]+)"', source))
        for index, match in enumerate(path_matches):
            start = match.end()
            end = path_matches[index + 1].start() if index + 1 < len(path_matches) else len(source)
            window = source[start:end]
            name_match = re.search(r'name:\s*"([^"]+)"', window)
            component_match = re.search(r'component:\s*\(\)\s*=>\s*import\("@\/([^"]+)"\)', window)
            component_alias = re.search(r'component:\s*([A-Za-z_][A-Za-z0-9_]*)\s*[,}]', window)
            meta_match = re.search(r'meta:\s*\{', window)
            meta_raw = normalize_whitespace(balanced_block(window, meta_match.start())) if meta_match else ""
            entries.append(
                {
                    "path": match.group(1),
                    "name": name_match.group(1) if name_match else "",
                    "component": (component_match.group(1) if component_match else (component_alias.group(1) if component_alias else "")),
                    "meta": meta_raw,
                    "file": str(file.relative_to(ROOT)),
                }
            )
    return entries


def capture_backend_routes() -> list[dict[str, str]]:
    source = read(ROOT / "backend/internal/routers/routes_table.go")
    entries = []
    for match in re.finditer(
        r'\{Path:\s*"([^"]+)",\s*Controller:\s*"([^"]+)",\s*Mapping:\s*"([^"]+)"\}',
        source,
    ):
        entries.append({"path": match.group(1), "controller": match.group(2), "mapping": match.group(3)})
    return entries


def capture_dispatcher_actions() -> list[str]:
    files = sorted((ROOT / "backend/internal/controllers").glob("action_dispatcher*.go"))
    dispatch_dir = ROOT / "backend/internal/controllers/dispatch"
    if dispatch_dir.exists():
        files.extend(sorted(dispatch_dir.rglob("*.go")))
    actions: set[str] = set()
    for file in files:
        if file.name.endswith("_test.go") or not file.exists():
            continue
        source = read(file)
        for match in re.finditer(r'case\s+((?:"[^"]+"\s*,?\s*)+):', source):
            for literal in re.findall(r'"([^"]+)"', match.group(1)):
                actions.add(literal)
        for match in re.finditer(r'\bAction\s*==\s*"([^"]+)"', source):
            actions.add(match.group(1))
        for match in re.finditer(r'\baction\s*==\s*"([^"]+)"', source):
            actions.add(match.group(1))
        for match in re.finditer(r'\bHas(?:Prefix|Suffix)\(\s*[^,]+,\s*"([^"]+)"\s*\)', source):
            actions.add(match.group(1))
        for match in re.finditer(r'Register(?:Handler|FallbackHandler|Protocol)\(\s*"([^"]+)"', source):
            actions.add(match.group(1))
    return sorted(actions)


def parse_locale_keys(path: Path) -> list[str]:
    text = read(path)
    data = json.loads(text[text.index("{") : text.rindex("}") + 1])

    def flatten(obj: dict[str, Any], prefix: str, out: set[str]) -> None:
        for key, value in obj.items():
            full = f"{prefix}.{key}" if prefix else key
            if isinstance(value, dict):
                flatten(value, full, out)
            else:
                out.add(full)

    keys: set[str] = set()
    flatten(data, "", keys)
    return sorted(keys)


def capture_storage_keys() -> list[str]:
    keys: set[str] = set(FIXED_STORAGE_KEYS)
    pattern = re.compile(
        r'(?:localStorage|sessionStorage)\.(?:getItem|setItem|removeItem)\(\s*["\']([^"\']+)["\']'
    )
    for file in sorted((ROOT / "frontend/src").rglob("*")):
        if file.suffix not in {".ts", ".vue"}:
            continue
        for match in pattern.finditer(read(file)):
            keys.add(match.group(1))
    return sorted(keys)


def capture_contracts() -> dict[str, Any]:
    zh = parse_locale_keys(ROOT / "frontend/src/locales/Zh.ts")
    en = parse_locale_keys(ROOT / "frontend/src/locales/En.ts")
    backend_routes = capture_backend_routes()
    return {
        "frontendRoutes": capture_frontend_routes(),
        "backendRoutes": backend_routes,
        "dispatcherActions": capture_dispatcher_actions(),
        "i18n": {"zh": zh, "en": en},
        "storageKeys": capture_storage_keys(),
        "routeTableHash": hashlib.sha256(
            read(ROOT / "backend/internal/routers/routes_table.go").encode("utf-8")
        ).hexdigest(),
    }


def count_occurrences(files: list[Path], pattern: re.Pattern[str]) -> int:
    return sum(len(pattern.findall(read(file))) for file in files)


def capture_metrics() -> dict[str, Any]:
    frontend_src = ROOT / "frontend/src"
    vue_files = sorted(frontend_src.rglob("*.vue"))
    ts_files = sorted(frontend_src.rglob("*.ts"))
    go_files = sorted((ROOT / "backend/internal").rglob("*.go"))
    all_code = vue_files + ts_files
    app_css = ROOT / "frontend/src/styles/app.css"
    view_css = sorted((frontend_src / "styles/views").rglob("*.css"))

    def large_files(files: list[Path], threshold: int) -> list[dict[str, Any]]:
        out = []
        for path in files:
            lines = len(read(path).splitlines())
            if lines > threshold:
                out.append({"file": str(path.relative_to(ROOT)), "lines": lines})
        return sorted(out, key=lambda item: -item["lines"])

    visual_spec = read(ROOT / "frontend/tests/visual.spec.ts")
    visual_pages = re.findall(r'"(/[A-Za-z0-9_/-]*)"', visual_spec.split("const MOCK_RESPONSE")[0])
    snapshot_dir = ROOT / "frontend/tests/visual.spec.ts-snapshots"
    metrics: dict[str, Any] = {
        "visual": {
            "spec": "frontend/tests/visual.spec.ts",
            "pages": visual_pages,
            "snapshots": sorted(p.name for p in snapshot_dir.glob("*.png")) if snapshot_dir.exists() else [],
        },
        "source": {
            "vueFiles": len(vue_files),
            "tsFiles": len(ts_files),
            "tsNocheckFiles": sum(1 for f in all_code if "@ts-nocheck" in read(f)),
            "sfcVmOccurrences": count_occurrences(all_code, re.compile(r"\bsfcVm\b")),
            "dynamicValueOccurrences": count_occurrences(all_code, re.compile(r"\bDynamicValue\b")),
            "momentImportFiles": sum(1 for f in all_code if re.search(r"from ['\"]moment", read(f))),
            "staticInlineStyleVue": count_occurrences(vue_files, re.compile(r'(?<!:)style="')),
            "dynamicStyleVue": count_occurrences(vue_files, re.compile(r':style=')),
            "appCssBytes": app_css.stat().st_size if app_css.exists() else 0,
            "viewCssFiles": len(view_css),
            "goFiles": len(go_files),
            "largeFrontendFiles": large_files(all_code, 1000),
            "largeBackendFiles": large_files(go_files, 800),
        }
    }

    dist_frontend = ROOT / "dist/frontend"
    if dist_frontend.exists():
        index_html = dist_frontend / "index.html"
        assets = sorted((dist_frontend / "assets").glob("*")) if (dist_frontend / "assets").exists() else []
        asset_sizes = [
            {"name": path.name, "bytes": path.stat().st_size}
            for path in assets
            if path.is_file()
        ]
        classic_refs = []
        if index_html.exists():
            html = read(index_html)
            for match in re.finditer(r'<(script[^>]+src|link[^>]+href)="([^"]+)"', html):
                ref = match.group(2)
                target = dist_frontend / ref.lstrip("/")
                classic_refs.append(
                    {
                        "ref": ref,
                        "bytes": target.stat().st_size if target.exists() else 0,
                        "synchronous": match.group(1).startswith("script") and "module" not in match.group(0),
                    }
                )
        metrics["build"] = {
            "assets": asset_sizes,
            "assetTotalBytes": sum(item["bytes"] for item in asset_sizes),
            "indexRefs": classic_refs,
            "synchronousClassicBytes": sum(item["bytes"] for item in classic_refs if item["synchronous"]),
        }
    return metrics


def verify_contracts() -> int:
    if not CONTRACTS_FILE.exists():
        print("baseline contracts.json missing; run capture first", file=sys.stderr)
        return 1
    baseline = json.loads(read(CONTRACTS_FILE))
    current = capture_contracts()
    diffs: list[str] = []
    for key in baseline:
        if key in {"i18n"}:
            for locale in ("zh", "en"):
                before = baseline[key][locale]
                after = current[key][locale]
                missing = sorted(set(before) - set(after))
                added = sorted(set(after) - set(before))
                if missing:
                    diffs.append(f"i18n.{locale} missing: {missing[:10]}")
                if added:
                    diffs.append(f"i18n.{locale} added: {added[:10]}")
            continue
        if key == "routeTableHash":
            continue
        before_obj = baseline[key]
        after_obj = current[key]
        if key == "frontendRoutes":
            # Route definitions were split into domain modules; the source file path is an
            # internal implementation detail, while path/name/component/meta are the contract.
            before_routes = sorted(
                json.dumps({k: v for k, v in item.items() if k != "file"}, sort_keys=True, ensure_ascii=False)
                for item in before_obj
            )
            after_routes = sorted(
                json.dumps({k: v for k, v in item.items() if k != "file"}, sort_keys=True, ensure_ascii=False)
                for item in after_obj
            )
            if before_routes != after_routes:
                removed_routes = sorted(set(before_routes) - set(after_routes))
                added_routes = sorted(set(after_routes) - set(before_routes))
                diffs.append(f"frontendRoutes removed={removed_routes[:5]} added={added_routes[:5]}")
            continue
        if key == "dispatcherActions":
            # The extractor also catches internal helper switch literals; only disappearing
            # previously-known dispatcher actions/controllers can break the external contract.
            removed_actions = sorted(set(before_obj) - set(after_obj))
            if removed_actions:
                diffs.append(f"dispatcherActions removed={removed_actions[:10]}")
            continue
        if before_obj != after_obj:
            if isinstance(before_obj, list) and isinstance(after_obj, list):
                before_set = {json.dumps(item, sort_keys=True) for item in before_obj}
                after_set = {json.dumps(item, sort_keys=True) for item in after_obj}
                removed = sorted(before_set - after_set)
                added = sorted(after_set - before_set)
                diffs.append(f"{key} removed={removed[:5]} added={added[:5]}")
            else:
                diffs.append(f"{key} changed")
    if diffs:
        print(json.dumps({"passed": False, "diffs": diffs}, ensure_ascii=False, indent=2))
        return 1
    summary = {
        "frontendRoutes": len(current["frontendRoutes"]),
        "backendRoutes": len(current["backendRoutes"]),
        "dispatcherActions": len(current["dispatcherActions"]),
        "i18nZh": len(current["i18n"]["zh"]),
        "i18nEn": len(current["i18n"]["en"]),
        "storageKeys": len(current["storageKeys"]),
    }
    print(json.dumps({"passed": True, "contracts": summary}, ensure_ascii=False))
    return 0


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--verify", action="store_true")
    args = parser.parse_args()
    if args.verify:
        return verify_contracts()
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    contracts = capture_contracts()
    metrics = capture_metrics()
    CONTRACTS_FILE.write_text(json.dumps(contracts, ensure_ascii=False, indent=2), encoding="utf-8")
    METRICS_FILE.write_text(json.dumps(metrics, ensure_ascii=False, indent=2), encoding="utf-8")
    print(
        json.dumps(
            {
                "frontendRoutes": len(contracts["frontendRoutes"]),
                "backendRoutes": len(contracts["backendRoutes"]),
                "dispatcherActions": len(contracts["dispatcherActions"]),
                "i18nZh": len(contracts["i18n"]["zh"]),
                "i18nEn": len(contracts["i18n"]["en"]),
                "storageKeys": len(contracts["storageKeys"]),
                "source": {k: v for k, v in metrics["source"].items() if not isinstance(v, list)},
                "build": {k: v for k, v in metrics.get("build", {}).items() if not isinstance(v, list)},
            },
            ensure_ascii=False,
            indent=2,
        )
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
