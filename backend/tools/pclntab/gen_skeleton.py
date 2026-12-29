#!/usr/bin/env python3
"""从符号清单生成 ISMServer 源码骨架。

绑定策略（文件名约定驱动）:
  - 方法：按 receiver 类型名词干匹配文件；无匹配落到「类型名后缀对应的文件」。
  - 包级函数：按函数名词干匹配文件；无匹配按语义关键词（Alarm/Modbus/Report...）
    映射到领域文件；仍无匹配则落到包内 index.go（自动生成）。
  - 每个文件只写属于它自己的声明。

函数体标注 TODO 与符号出处，不伪造实现。
"""
import json
import os
import re
import sys
from collections import defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
MODROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
ANALYSIS = os.path.join(MODROOT, "analysis")

RESERVED = {
    "break", "case", "chan", "const", "continue", "default", "else", "defer",
    "fallthrough", "for", "func", "go", "goto", "if", "import", "interface",
    "map", "package", "range", "return", "select", "struct", "switch", "type",
    "var", "string", "int", "int8", "int16", "int32", "int64", "uint", "uint8",
    "uint16", "uint32", "uint64", "byte", "rune", "float32", "float64",
    "complex64", "complex128", "bool", "error", "any", "true", "false", "nil",
    "append", "cap", "close", "copy", "delete", "len", "make", "new", "panic",
    "print", "println", "recover", "min", "max", "clear",
}

# 语义关键词 -> 文件名词干（小写）。用于把包级函数归到领域文件。
DOMAIN_HINTS = [
    ("alarm", "alarm"), ("notice", "alarmNotice"), ("trigger", "trigger"),
    ("modbus", "modbus"), ("snmp", "snmp"), ("opcua", "opcua"),
    ("iec104", "iec104"), ("iec61850", "iec61850"), ("bacnet", "bacnet"),
    ("dlt645", "dlt645"), ("cjt188", "cjt188"), ("hj212", "hj212"),
    ("sl651", "sl651"), ("fins", "fins"), ("ethernetip", "ethernetip"),
    ("s7", "simS7"), ("dnp3", "dnp3"), ("mqtt", "mqtt"), ("comli", "comli"),
    ("report", "report"), ("recipe", "dataRecipe"), ("maintenance", "maintenance"),
    ("video", "video"), ("gb28181", "gb28181"), ("user", "user"),
    ("role", "role"), ("project", "project"), ("menu", "projectMenu"),
    ("system", "system"), ("task", "taskPlan"), ("script", "ismScript"),
    ("static", "staticData"), ("flow", "flow"), ("plugin", "plugin"),
    ("redundancy", "redundancy"), ("journal", "journal"), ("custom", "customData"),
    ("ai", "aiModels"), ("license", "authLicense"), ("device", "deviceLibrary"),
    ("monitor", "monitor"), ("display", "display"), ("virtual", "virtualDevice"),
    ("rest", "deviceRESTFul"), ("image", "systemImage"), ("sse", "SSE"),
    ("web", "webComponent"), ("memdb", "memdb"), ("sql", "sqlReportTemplete"),
    ("apipermission", "api_permission"), ("roleapi", "api_permission"),
    ("operation", "api_permission"), ("permission", "api_permission"),
    ("router", "router"), ("init", "router"),
]


def stems(name: str):
    """生成词干候选：原样小写、去下划线、驼峰拆分。"""
    s = re.sub(r"([^A-Z])([A-Z])", r"\1_\2", name).lower()
    return {name.lower(), s, s.replace("_", "")}


def match_file(pkg_idx, cand_stems, bases):
    """在 pkg_idx（文件词干索引）中匹配；支持前缀/后缀包含，兜底返回 None。"""
    for st in cand_stems:
        if st in pkg_idx:
            return pkg_idx[st]
    # 包含匹配：文件词干是候选的子串，或候选是文件词干的子串
    for st in cand_stems:
        for fk, fb in pkg_idx.items():
            if len(fk) >= 4 and (fk in st or st in fk):
                return fb
    return None


def norm_file(bases):
    """文件名 -> {小写原样, 去下划线}"""
    idx = {}
    for b in bases:
        lo = b.lower()
        idx.setdefault(lo, b)
        idx.setdefault(lo.replace("_", ""), b)
    return idx


def main() -> int:
    paths = [l.strip() for l in open(os.path.join(ANALYSIS, "paths.txt")) if l.strip()]
    syms = json.load(open(os.path.join(ANALYSIS, "symbols.json")))

    by_pkg = defaultdict(list)
    for s in syms:
        base = re.sub(r"\(\*[^)]*\)", "", s["pkg"]).rstrip(".")
        if base:
            by_pkg[base].append(s)

    pkg_files = defaultdict(list)
    file_pkg = {}
    for p in paths:
        rel = p[len("ISMServer/"):]
        d = os.path.dirname(rel)
        # 路径中的 "X.go" 形式（如 "func.ISMGoAppPage.go"）来自 filetab 的
        # "包.符号.go" 拼接，"X" 不是目录而是包名的一部分，需规范化。
        d = re.sub(r"(^|/)([A-Za-z0-9_]+)\.go(/|$)", r"\1\2\3", d)
        d = d.strip("/")
        pkgpath = d if d else "main"
        filebase = os.path.splitext(os.path.basename(rel))[0]
        pkg_files[pkgpath].append(filebase)
        file_pkg[p] = pkgpath

    file_idx = {k: norm_file(v) for k, v in pkg_files.items()}

    def resolve(pkgpath, cand_stems):
        return match_file(file_idx.get(pkgpath, {}), cand_stems, pkg_files.get(pkgpath, []))

    def domain_file(pkgpath, name):
        low = name.lower()
        for kw, hint in DOMAIN_HINTS:
            if kw in low:
                f = resolve(pkgpath, stems(hint))
                if f:
                    return f
        return None

    file_decls = defaultdict(lambda: {"types": set(), "funcs": [], "methods": defaultdict(list)})
    seen = set()

    for s in syms:
        pkgpath = re.sub(r"\(\*[^)]*\)", "", s["pkg"]).rstrip(".")
        if not pkgpath:
            continue
        nm = s["func"]
        if not nm:
            continue
        # 过滤编译器生成符号：method value 包装（-fm）、闭包包装（-gocc）、
        # 反射包装（-fm*）、init 包装等，这些不是真实源码声明。
        if nm.endswith("-fm") or nm.endswith("-gocc") or "-fm." in nm:
            continue
        if nm.startswith("deferwrap") or nm.startswith("func") and nm[4:5].isdigit():
            continue
        # 标识符合法性：只允许字母数字下划线（Go 标识符），过滤解析残留（如 "Approval)"）
        if not re.fullmatch(r"[A-Za-z_][A-Za-z0-9_]*", nm):
            continue
        key = (pkgpath, nm, s["recv"])
        if key in seen:
            continue
        seen.add(key)

        bases = pkg_files.get(pkgpath)
        if not bases:
            continue

        if s["recv"]:
            rt = s["recv"].strip("*")
            target = resolve(pkgpath, stems(rt)) or domain_file(pkgpath, rt)
            if target is None:
                # 无文件可归属：方法并入包内「同名控制器文件」或 index.go
                target = bases[0]
            fd = file_decls[(pkgpath, target)]
            fd["types"].add(rt)
            fd["methods"][rt].append(nm)
        else:
            target = resolve(pkgpath, stems(nm)) or domain_file(pkgpath, nm)
            if target is None:
                target = bases[0]
            file_decls[(pkgpath, target)]["funcs"].append(nm)

    written = 0
    for p in paths:
        rel = p[len("ISMServer/"):]
        pkgpath = file_pkg[p]
        pkgname = pkgpath.split("/")[-1] or "main"
        filebase = os.path.splitext(os.path.basename(rel))[0]
        d = file_decls.get((pkgpath, filebase), {"types": set(), "funcs": [], "methods": defaultdict(list)})

        out = os.path.join(MODROOT, rel)
        os.makedirs(os.path.dirname(out), exist_ok=True)
        with open(out, "w") as fh:
            fh.write("// Package %s —— ISMServer 逆向还原。\n" % pkgname)
            fh.write("// 依据: analysis/symbols.json（pclntab 符号）、analysis/schema.sql（ism.db）\n")
            fh.write("package %s\n\n" % pkgname)

            types = sorted({t for t in d["types"] if t and t not in RESERVED})
            for t in types:
                fh.write("type %s struct{}\n\n" % t)

            for nm in sorted(set(d["funcs"])):
                if nm in RESERVED:
                    continue
                fh.write("func %s() {\n\t// TODO 逆向还原\n}\n\n" % nm)

            for rt in types:
                for nm in sorted(set(d["methods"].get(rt, []))):
                    if nm in RESERVED:
                        continue
                    fh.write("func (%s *%s) %s() {\n\t// TODO 逆向还原\n}\n\n" % (rt, rt, nm))

        written += 1

    print("生成 %d 个 .go 文件" % written)
    return 0


if __name__ == "__main__":
    sys.exit(main())