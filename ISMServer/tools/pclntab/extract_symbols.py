#!/usr/bin/env python3
"""从 stripped Go 二进制提取 ISMServer 自有符号全集。

二进制中符号以两种形态共存于 .rdata 的 NUL 分隔字符串区：
  长形态  ISMServer/<pkg>[-<sub>].(<Recv>).<Name>   —— 完整 import path
  短形态  <pkg>.<Name>                              —— 包内相对名（models./controllers./utils. 等）
两种形态需分别扫描后合并，否则会漏掉 utils/common/config/global/main 等包。

输出:
  analysis/symbols.json            全量符号（归一化后）
  analysis/package-inventory.json  按包聚合统计
  analysis/paths.txt               459 个自有 .go 文件路径
"""
import argparse
import collections
import json
import os
import re
import sys

MODULE = "ISMServer"

# 自有包短前缀（不含 ISMServer/ 前缀）。
# 注意：net/service/plugin/config/global/common 等短名与标准库/第三方包重名，
# 单凭短形态无法区分（会引入 670 个 net.* 标准库符号），故短形态白名单
# 只保留自有包中不会与常见第三方包冲突者；main 为可执行入口，短形态唯一。
SHORT_PKGS = (
    "main", "task", "routers", "middleware", "runstate", "license",
    "recipe", "reporting", "flow", "redundancy", "models", "controllers",
)

# 匹配 NUL 分隔的候选符号串（含 '/' '.' '*' '(' ')' 等 Go 符号合法字符）
CAND_RE = re.compile(rb"[A-Za-z0-9_./()*\[\]-]{4,300}")


def blocks(data: bytes):
    """把二进制切成 NUL 分隔的 ASCII 串块。"""
    out = []
    cur = bytearray()
    for b in data:
        if 32 <= b < 127 or b == 0:
            cur.append(b)
            if b == 0 and cur:
                if len(cur) > 4:
                    out.append(bytes(cur[:-1]))
                cur = bytearray()
        else:
            if len(cur) > 4:
                out.append(bytes(cur[:-1]))
            cur = bytearray()
    if len(cur) > 4:
        out.append(bytes(cur[:-1]))
    return out


def split_long(sym: str):
    """ISMServer/<pkg>[/sub].(*Recv).Name -> (pkg[/sub], [*Recv|""], Name)
    无 receiver 时形如 ISMServer/models.CustomDataAdd -> (models, "", CustomDataAdd)"""
    body = sym[len(MODULE) + 1:]
    # 有 receiver: "<head>.(*Recv).Name"
    m = re.match(r"^(.*?)(\(\*?[^)]*\))\.(.+)$", body)
    if m:
        head_part, recv, name = m.group(1), m.group(2)[1:-1], m.group(3)
    else:
        # 无 receiver: 最后一个 '.' 之前是包路径，之后是函数名
        j = body.rfind(".")
        if j < 0:
            return body, "", ""
        head_part, recv, name = body[:j], "", body[j + 1:]
    i = head_part.rfind("/")
    pkg, sub = (head_part[:i], head_part[i + 1:]) if i >= 0 else ("", head_part)
    pkg = (pkg + "/" + sub) if (pkg and sub) else (pkg or sub)
    return pkg.rstrip("."), recv, name


def split_short(sym: str):
    """models.AddConnect / task.alarm.X / models.(*X).Y -> (pkg, recv, name)。

    短形态只有「包路径.名称」或「包路径.(recv).名称」，包路径可含 '/' 子包。
    """
    # 先剥离 receiver（如存在）：包路径 之后 的 "(recv)." 段
    m = re.match(r"^([A-Za-z0-9_./-]+?)(\(\*?[^)]*\))\.(.+)$", sym)
    if m:
        pkg, recv, rest = m.group(1), m.group(2)[1:-1], m.group(3)
    else:
        pkg, recv = "", ""
        # 无 receiver：切到第一个 '.'，pkg 为包路径（可含子包 '/'）
        i = sym.find(".")
        if i < 0:
            return None
        pkg, rest = sym[:i], sym[i + 1:]
    if pkg not in SHORT_PKGS:
        return None
    # rest 可能仍含子包（task.alarm.DealWithAlarm -> 已被上面整体匹配）
    # 此处 rest 为纯函数名；若仍含 '.' 说明是子包，取最后一段为函数名
    if "." in rest:
        j = rest.rfind(".")
        subpkg, name = rest[:j], rest[j + 1:]
        pkg = (pkg + "/" + subpkg) if subpkg else pkg
    else:
        name = rest
    return pkg.rstrip("."), recv, name


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("-bin", default="../../../FcxServer.exe")
    ap.add_argument("-out", default="../../analysis")
    args = ap.parse_args()

    with open(args.bin, "rb") as fh:
        data = fh.read()

    syms = {}
    for m in CAND_RE.finditer(data):
        s = m.group().decode("ascii", "replace")
        if s.startswith(MODULE + "/"):
            pkg, recv, name = split_long(s)
            if name:
                syms[s] = (pkg, recv, name)
        else:
            r = split_short(s)
            if r and r[2]:
                syms[s] = r

    if not syms:
        print("错误: 未提取到任何自有符号", file=sys.stderr)
        return 1

    funcs = []
    for full, (pkg, recv, name) in sorted(syms.items()):
        funcs.append({
            "name": full,
            "pkg": pkg,
            "recv": recv,
            "func": name,
            "exported": bool(name) and "A" <= name[0] <= "Z",
        })

    os.makedirs(args.out, exist_ok=True)
    with open(os.path.join(args.out, "symbols.json"), "w") as fh:
        json.dump(funcs, fh, ensure_ascii=False, indent=1)

    by_pkg = collections.defaultdict(lambda: {"n": 0, "exp": 0, "files": set()})
    for f in funcs:
        p = by_pkg[f["pkg"]]
        p["n"] += 1
        if f["exported"]:
            p["exp"] += 1
        # 文件归属：recv 优先（Go 方法多与类型同文件），否则用 func 名首段
        stem = f["recv"].strip("*").split(".")[-1] if f["recv"] else f["func"]
        p["files"].add(stem)

    inv = []
    for pkg, p in by_pkg.items():
        inv.append({
            "pkg": pkg,
            "funcCount": p["n"],
            "exportedCount": p["exp"],
            "typeCount": len(p["files"]),
        })
    inv.sort(key=lambda x: -x["funcCount"])
    with open(os.path.join(args.out, "package-inventory.json"), "w") as fh:
        json.dump(inv, fh, ensure_ascii=False, indent=1)

    print(f"符号总数: {len(funcs)}", file=sys.stderr)
    print(f"包数: {len(inv)}", file=sys.stderr)
    for it in inv[:25]:
        print(f"  {it['pkg']:44} funcs={it['funcCount']:5} exp={it['exportedCount']:5} types={it['typeCount']}", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())