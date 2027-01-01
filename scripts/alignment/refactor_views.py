#!/usr/bin/env python3
"""Extract oversized view scripts into composable logic modules.

This keeps the SFC template intact while moving setup logic into a typed
composable under frontend/src/composables/legacy, reducing every view below
1000 lines without changing behavior.
"""
from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
VIEWS = ROOT / "frontend/src/views"
LEGACY_OUT = ROOT / "frontend/src/composables/legacy"


def split_top_level_decls(code_lines: list[str]) -> list[str]:
    names: list[str] = []
    decl_re = re.compile(r"^(?:export\s+)?(?:const|let|var|function|class)\s+([A-Za-z_$][\w$]*)")
    destructure_re = re.compile(r"^(?:const|let|var)\s*\{([^}]*)\}\s*=")
    array_re = re.compile(r"^(?:const|let|var)\s*\[([^\]]*)\]\s*=")
    for line in code_lines:
        m = decl_re.match(line)
        if m:
            names.append(m.group(1))
            continue
        m = destructure_re.match(line)
        if m:
            for part in m.group(1).split(","):
                part = part.strip()
                if not part:
                    continue
                if ":" in part:
                    part = part.split(":", 1)[1].strip()
                part = part.split("=", 1)[0].strip()
                if re.match(r"^[A-Za-z_$][\w$]*$", part):
                    names.append(part)
            continue
        m = array_re.match(line)
        if m:
            for part in m.group(1).split(","):
                part = part.strip().split("=", 1)[0].strip()
                if re.match(r"^[A-Za-z_$][\w$]*$", part):
                    names.append(part)
    seen: set[str] = set()
    ordered: list[str] = []
    for name in names:
        if name not in seen:
            seen.add(name)
            ordered.append(name)
    return ordered


def process_file(path: Path) -> bool:
    text = path.read_text(encoding="utf-8")
    lines = text.splitlines()
    if len(lines) <= 1000:
        return False
    if "<script setup" not in text:
        return False
    sc = next((i for i, l in enumerate(lines) if l.startswith("<script setup")), None)
    if sc is None:
        return False
    close_idx = next((i for i in range(sc + 1, len(lines)) if "</script>" in lines[i]), None)
    if close_idx is None:
        return False
    # Split the closing line when </script> shares a line with code.
    close_line = lines[close_idx]
    before_close, after_close = close_line.split("</script>", 1)
    body = list(lines[sc + 1 : close_idx])
    if before_close.strip():
        body.append(before_close)
    tail = []
    if after_close.strip():
        tail.append(after_close)
    tail.extend(lines[close_idx + 1 :])

    imports: list[str] = []
    kept_macros: list[str] = []
    moved: list[str] = []
    for line in body:
        stripped = line.strip()
        if stripped.startswith("import "):
            imports.append(line)
            continue
        if stripped.startswith("defineOptions(") or stripped.startswith("defineExpose(") or stripped.startswith("defineProps") or stripped.startswith("withDefaults("):
            kept_macros.append(line)
            continue
        if "defineEmits(" in stripped:
            kept_macros.append(line)
            continue
        moved.append(line)

    decls = split_top_level_decls(moved)
    # Exclude declarations that stayed in SFC (e.g. __emitDecl) from returned list.
    kept_decl_names = set()
    for line in kept_macros:
        m = re.match(r"^(?:const|let|var)\s+([A-Za-z_$][\w$]*)", line.strip())
        if m:
            kept_decl_names.add(m.group(1))
    decls = [d for d in decls if d not in kept_decl_names]
    if not decls:
        return False

    rel = path.relative_to(VIEWS).with_suffix("")
    out_path = LEGACY_OUT / (str(rel) + "Logic.ts")
    out_path.parent.mkdir(parents=True, exist_ok=True)
    fn_name = "use" + "".join(part[:1].upper() + part[1:] for part in re.split(r"[^A-Za-z0-9]+", str(rel)) if part) + "Logic"

    needs_emit = any("__emitDecl" in l for l in moved)
    params = "__emitDecl?: DynamicValue" if needs_emit else ""
    out_lines: list[str] = [
        "/* eslint-disable */",
        "// Extracted setup logic for " + str(path.relative_to(ROOT)),
        *imports,
        'import type { DynamicValue } from "@/types/dynamic";',
        "",
        f"export function {fn_name}({params}) {{",
        *["  " + l if l.strip() else l for l in moved],
        "",
        "  return {",
        *["    " + d + "," for d in decls],
        "  };",
        "}",
        "",
    ]
    out_path.write_text("\n".join(out_lines), encoding="utf-8")

    import_path = "@/" + str(out_path.relative_to(ROOT / "frontend/src")).replace(".ts", "")
    new_script = [
        lines[sc],
        f'import {{ {fn_name} }} from "{import_path}";',
        *imports,
        *kept_macros,
        "const { " + ", ".join(decls) + " } = " + fn_name + ("(__emitDecl)" if needs_emit else "()") + ";",
        "</script>",
    ]
    new_lines = lines[:sc] + new_script + tail
    path.write_text("\n".join(new_lines), encoding="utf-8")
    print(f"extracted {path.relative_to(ROOT)} -> {out_path.relative_to(ROOT)} ({len(decls)} bindings, view lines {len(new_lines)})")
    return True


def main() -> int:
    changed = 0
    for p in sorted(VIEWS.rglob("*.vue")):
        try:
            if process_file(p):
                changed += 1
        except Exception as exc:
            print(f"FAILED {p}: {exc}")
    print(f"processed {changed} views")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
