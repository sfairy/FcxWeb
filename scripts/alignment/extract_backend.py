#!/usr/bin/env python3
"""Build the backend baseline inventory from frozen 原项目 artifacts and current backend."""
import hashlib
import json
import re
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "docs" / "alignment" / "baseline"
LEGACY = ROOT / "legacy" / "contracts"
LEGACY_ANALYSIS = ROOT / "legacy" / "analysis"


def load_json(path: Path, default):
    try:
        return json.loads(path.read_text())
    except Exception:
        return default


def sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def main():
    routes = load_json(LEGACY / "routes.json", [])
    db = load_json(LEGACY / "db.json", {})
    elf_functions = load_json(LEGACY / "elf_functions.json", {})
    elf_symbols = load_json(LEGACY / "elf_symbols.json", {})
    binary_surface = load_json(LEGACY_ANALYSIS / "binary-surface-align.json", {})
    current_baseline = load_json(LEGACY_ANALYSIS / "current-baseline" / "backend-symbol-gap.json", {})

    route_count = len(routes) if isinstance(routes, list) else int(routes.get("count", 0) if isinstance(routes, dict) else 0)
    tables = db.get("tables", db if isinstance(db, dict) else [])
    table_count = len(tables) if hasattr(tables, "__len__") else 0
    binary = ROOT / "原项目" / "ISMServer"
    inventory = {
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "binary": {
            "path": "原项目/ISMServer",
            "exists": binary.exists(),
            "size": binary.stat().st_size if binary.exists() else 0,
            "sha256": sha256(binary) if binary.exists() else None,
        },
        "routes": {"contractCount": route_count, "source": "legacy/contracts/routes.json"},
        "database": {"tableCount": table_count, "source": "legacy/contracts/db.json", "tables": list(tables.keys()) if isinstance(tables, dict) else [t.get("name") for t in tables[:0]]},
        "elf": {
            "functions": len(elf_functions.get("functions", elf_functions)) if isinstance(elf_functions, dict) else len(elf_functions),
            "symbols": len(elf_symbols.get("symbols", elf_symbols)) if isinstance(elf_symbols, dict) else len(elf_symbols),
            "missingSymbols": current_baseline.get("missing_count", current_baseline.get("missingCount", 0)),
            "source": "legacy/analysis/current-baseline/backend-symbol-gap.json",
        },
        "binarySurface": {"summary": {k: v for k, v in binary_surface.items() if isinstance(v, (str, int, float, bool))}},
        "configs": sorted(str(p.relative_to(ROOT / "原项目")) for p in (ROOT / "原项目" / "conf").rglob("*") if p.is_file()),
    }
    # current backend source metrics for the layering ledger
    controllers = list((ROOT / "backend/internal/controllers").glob("*.go"))
    controller_non_test = [p for p in controllers if not p.name.endswith("_test.go")]
    service_files = [p for p in (ROOT / "backend/internal/service").glob("*.go") if not p.name.endswith("_test.go")]
    repo_files = [p for p in (ROOT / "backend/internal/repository").glob("*.go") if not p.name.endswith("_test.go")]
    models_files = [p for p in (ROOT / "backend/internal/models").glob("*.go") if not p.name.endswith("_test.go")]
    ctl_text = "\n".join(p.read_text(errors="ignore") for p in controller_non_test)
    inventory["currentBackend"] = {
        "controllerFiles": len(controller_non_test),
        "serviceFiles": len(service_files),
        "repositoryFiles": len(repo_files),
        "modelFiles": len(models_files),
        "controllersWithModelsRef": sum(1 for p in controller_non_test if "models." in p.read_text(errors="ignore")),
        "controllerModelsRefs": len(re.findall(r"models\.", ctl_text)),
        "controllersWithServiceImport": sum(1 for p in controller_non_test if "internal/service" in p.read_text(errors="ignore")),
        "controllersWithDirectDB": sum(1 for p in controller_non_test if re.search(r"EnsureDB\(|gorm\.|\.Where\(|\.Find\(|\.Create\(|\.Save\(|\.Delete\(", p.read_text(errors="ignore"))),
    }
    (OUT / "backend-inventory.json").write_text(json.dumps(inventory, ensure_ascii=False, indent=2))
    print(json.dumps({"routes": route_count, "tables": table_count, "elf": inventory["elf"], "current": inventory["currentBackend"]}, ensure_ascii=False))


if __name__ == "__main__":
    main()
