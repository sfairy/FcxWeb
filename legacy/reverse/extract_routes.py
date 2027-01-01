#!/usr/bin/env python3
"""Extract exact beego route registrations from ISMServer/routers.init.0.

Resolves IP-relative string constants and register state around every
call to github.com/beego/beego/v2/server/web.Router.
Outputs contracts/routes_elf.json (ground-truth route table from ELF).
"""
import json
import os
import re
import struct
import subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import current_baseline
ELF = current_baseline.current_binary()
_CACHE = current_baseline.cache_dir(ELF)
OBJDUMP = os.path.join(_CACHE, "ISMServer__routers.txt")
OUT = os.path.join(ROOT, "contracts", "routes_elf.json")

INSN_RE = re.compile(
    r"^\s+(\S+):(\d+)\s+(0x[0-9a-f]+)\s+([0-9a-f]+)\s+(\S+)\s*(.*)$")
LEA_RE = re.compile(r"(-?0x[0-9a-f]+)\(IP\)")
SPOFF_RE = re.compile(r"(-?0x[0-9a-f]+)?\(SP\)")


def load_segments():
    elf = open(ELF, "rb").read()
    e_phoff = struct.unpack_from("<Q", elf, 0x20)[0]
    e_phentsize = struct.unpack_from("<H", elf, 0x36)[0]
    e_phnum = struct.unpack_from("<H", elf, 0x38)[0]
    segs = []
    for i in range(e_phnum):
        b = e_phoff + i * e_phentsize
        (pt,) = struct.unpack_from("<I", elf, b)
        po, pv, _pp, pf, _pm = struct.unpack_from("<QQQQQ", elf, b + 8)
        if pt == 1:
            segs.append((pv, pv + pf, po))
    return elf, segs


def s32(x):
    return x - (1 << 32) if x >= (1 << 31) else x


def isa_reg(name):
    return re.fullmatch(r"(A|B|C|D|S|DI|SI|R8|R9|R10|R11|R12|R13|R14|R15|AX|BX|CX|DX|BP)[XL]?", name)


def norm_reg(r):
    r = r.strip()
    mapping = {
        "EAX": "AX", "EBX": "BX", "ECX": "CX", "EDX": "DX",
        "AL": "AX", "BL": "BX", "CL": "CX", "DL": "DX",
        "R8L": "R8", "R9L": "R9", "R10L": "R10", "R11L": "R11",
    }
    return mapping.get(r, r)


def main():
    elf, segs = load_segments()

    def rd(va, n):
        for a, b, o in segs:
            if a <= va < b:
                return elf[o + va - a: o + va - a + n]
        return None

    # Parse objdump of full routers package; select the init.0 TEXT block
    if not os.path.exists(OBJDUMP) or os.path.getsize(OBJDUMP) == 0:
        r = subprocess.run(["go", "tool", "objdump", "-s", "ISMServer/routers", ELF], capture_output=True, text=True)
        if r.returncode != 0:
            raise SystemExit(r.stderr[:2000])
        open(OBJDUMP, "w").write(r.stdout)
    nm_path = os.path.join(_CACHE, "nm.txt")
    if not os.path.exists(nm_path) or os.path.getsize(nm_path) == 0:
        r = subprocess.run(["go", "tool", "nm", ELF], capture_output=True, text=True)
        if r.returncode != 0:
            raise SystemExit(r.stderr[:2000])
        open(nm_path, "w").write(r.stdout)
    lines = open(OBJDUMP, errors="replace").read().splitlines()
    insns = []
    in_init0 = False
    for ln in lines:
        if ln.startswith("TEXT "):
            in_init0 = ln.startswith("TEXT ISMServer/routers.init.0(SB)")
            continue
        if not in_init0:
            continue
        m = INSN_RE.match(ln)
        if not m:
            continue
        file, lineno, addr, code, mnem, args = m.groups()
        insns.append({
            "addr": int(addr, 16),
            "len": len(code) // 2,
            "mnem": mnem,
            "args": args.strip(),
            "file": file,
            "line": int(lineno),
        })
    print("init.0 instructions:", len(insns))

    # Address -> exact symbol name (for itab/controller type pointers).
    nm_map = {}
    nm_path = os.path.join(_CACHE, "nm.txt")
    if os.path.exists(nm_path):
        for line in open(nm_path, errors="replace"):
            parts = line.split()
            if len(parts) >= 3:
                try:
                    nm_map[int(parts[0], 16)] = parts[2]
                except ValueError:
                    pass

    regs = {}
    stack = {}
    routes = []

    def getval(k, default=0):
        return regs.get(k, default)

    for idx, ins in enumerate(insns):
        mn, args = ins["mnem"], ins["args"]
        addr, length = ins["addr"], ins["len"]
        if mn == "LEAQ":
            m = LEA_RE.search(args)
            sp = SPOFF_RE.search(args)
            dst = args.split(",")[-1].strip()
            if m:
                raw = int(m.group(1), 16)
                if m.group(1).startswith("-"):
                    raw = -raw
                target = addr + length + s32(raw)
                regs[norm_reg(dst)] = ("ro", target)
            elif sp and "(SP)" in args:
                offs = sp.group(1)
                off = int(offs, 16) if offs else 0
                regs[norm_reg(dst)] = ("sp", off)
        elif mn in ("MOVL", "MOVQ") and "$" in args:
            parts = args.split(",")
            if len(parts) == 2:
                src, dst = parts[0].strip(), parts[1].strip()
                val = int(src[1:], 16) if src.startswith("$0x") else int(src[1:])
                if "(" in dst:
                    mm = re.match(r"(-?0x[0-9a-f]+)?\((\w+)\)", dst)
                    if mm:
                        base = norm_reg(mm.group(2))
                        off = int(mm.group(1), 16) if mm.group(1) else 0
                        if base == "SP":
                            stack[off] = ("imm", val)
                else:
                    regs[norm_reg(dst)] = ("imm", val)
        elif mn in ("MOVQ", "MOVL") and "(" not in args:
            parts = args.split(",")
            if len(parts) == 2:
                src, dst = parts[0].strip(), parts[1].strip()
                if isa_reg(src) and isa_reg(dst):
                    regs[norm_reg(dst)] = getval(norm_reg(src), ("imm", 0))
        elif mn == "MOVQ" and "(" in args:
            parts = args.split(",")
            if len(parts) == 2:
                src, dst = parts[0].strip(), parts[1].strip()
                mm = re.match(r"(-?0x[0-9a-f]+)?\((\w+)\)", dst)
                if mm and src in ("AX", "BX", "CX", "DX", "DI", "SI", "R8", "R9"):
                    base = norm_reg(mm.group(2))
                    off = int(mm.group(1), 16) if mm.group(1) else 0
                    if base == "SP":
                        stack[off] = getval(norm_reg(src), ("imm", 0))
        elif mn == "XORL" or mn == "XORQ":
            parts = [x.strip() for x in args.split(",")]
            if len(parts) == 2 and norm_reg(parts[0]) == norm_reg(parts[1]):
                regs[norm_reg(parts[0])] = ("imm", 0)
        elif mn in ("INCQ", "INCL", "DECQ", "DECL", "ADDQ", "SUBQ"):
            # invalidate arithmetic-written regs
            parts = [x.strip() for x in args.split(",")]
            regs.pop(norm_reg(parts[-1]), None)
        elif mn == "CALL":
            if "server/web.Router" in args:
                # AX/BX = rootpath string ptr/len; SI = slice base, R8 = len
                p = getval("AX", None)
                ln = getval("BX", None)
                ctrl = None
                cx = getval("CX", None)
                if cx and cx[0] == "ro":
                    sym = nm_map.get(cx[1], "")
                    if "controllers." in sym:
                        ctrl = sym.split("controllers.")[-1].split(",")[0].lstrip("*")
                        ctrl = ctrl.replace("Controller", "") or ctrl
                pattern = None
                if p and p[0] == "ro" and ln and ln[0] == "imm":
                    data = rd(p[1], ln[1])
                    if data is not None:
                        pattern = data.decode("utf8", "replace")
                si = getval("SI", None)
                r8 = getval("R8", None)
                mappings = []
                if si and si[0] == "sp" and r8 and r8[0] == "imm":
                    for k in range(r8[1]):
                        off = si[1] + k * 16
                        mp = stack.get(off)
                        ml = stack.get(off + 8)
                        if mp and mp[0] == "ro" and ml and ml[0] == "imm":
                            d = rd(mp[1], ml[1])
                            if d is not None:
                                mappings.append(d.decode("utf8", "replace"))
                if pattern is not None:
                    routes.append({
                        "pattern": pattern,
                        "mappings": mappings,
                        "controller": ctrl,
                        "line": ins["line"],
                        "call_addr": hex(addr),
                    })
            # clobber volatile registers after any call
            for r in ("AX", "BX", "CX", "DX", "DI", "SI", "R8", "R9", "R10", "R11"):
                regs.pop(r, None)

    with open(OUT, "w") as f:
        json.dump({
            "source": "ELF ISMServer/routers.init.0 web.Router call sites",
            "count": len(routes),
            "routes": routes,
        }, f, ensure_ascii=False, indent=1)
    print("extracted routes:", len(routes))
    for r in routes[:15]:
        print(" ", r["pattern"], r["mappings"])


if __name__ == "__main__":
    main()
