#!/usr/bin/env python3
"""GET response parity diff: compare new backend against original response baseline.

Usage:
  parity_diff.py --base http://127.0.0.1:18082 \\
      --orig .runtime/parity/orig_get_responses.json \\
      --token-file docs/analysis/runtime-baseline/token.txt \\
      --out .runtime/parity/route_diffs.json
"""
import argparse
import json
import os
import urllib.error
import urllib.request


def fetch(base, path, token):
    headers = {"authorization": token} if token else {}
    req = urllib.request.Request(base + path, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=8) as r:
            body = r.read()
            ctype = r.headers.get("Content-Type", "").split(";")[0].strip()
            try:
                parsed = json.loads(body.decode("utf-8", "ignore"))
            except Exception:
                parsed = None
            return {"status": r.status, "ctype": ctype, "json": parsed, "bytes": len(body)}
    except urllib.error.HTTPError as e:
        body = e.read()
        try:
            parsed = json.loads(body.decode("utf-8", "ignore"))
        except Exception:
            parsed = None
        return {"status": e.code, "ctype": e.headers.get("Content-Type", "").split(";")[0].strip(), "json": parsed, "bytes": len(body)}
    except Exception as e:
        return {"status": "ERR", "ctype": str(e)[:120], "json": None, "bytes": 0}


def summarize(rec):
    if rec["status"] == "ERR":
        return {"status": "ERR", "ctype": rec["ctype"], "code": None, "keys": []}
    j = rec.get("json")
    if isinstance(j, dict):
        return {"status": rec["status"], "ctype": rec["ctype"], "code": j.get("code"), "keys": sorted(j.keys())}
    if isinstance(j, list):
        return {"status": rec["status"], "ctype": rec["ctype"], "code": None, "keys": ["[]"], "list": True}
    return {"status": rec["status"], "ctype": rec["ctype"], "code": None, "keys": []}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default="http://127.0.0.1:18082")
    ap.add_argument("--orig", default=".runtime/parity/orig_get_responses.json")
    ap.add_argument("--token-file", default="docs/analysis/runtime-baseline/token.txt")
    ap.add_argument("--out", default=".runtime/parity/route_diffs.json")
    ap.add_argument("--new-out", default=".runtime/parity/new_get_responses.json")
    ap.add_argument("--report", default=".runtime/parity/route_diff_report.txt")
    ap.add_argument("--ignore-keys", action="store_true")
    args = ap.parse_args()

    token = ""
    if args.token_file and os.path.exists(args.token_file):
        token = open(args.token_file).read().strip()
    orig = json.load(open(args.orig))
    diffs = []
    new_all = {}
    same = 0
    for path in sorted(orig.keys()):
        o = orig[path]
        n = fetch(args.base, path, token)
        new_all[path] = n
        so, sn = summarize(o), summarize(n)
        ok = so["status"] == sn["status"]
        # 404/non-JSON static routes only require status parity
        if so["ctype"] == sn["ctype"] or so["status"] in (404,) or sn["status"] == "ERR":
            pass
        elif so["status"] != sn["status"]:
            ok = False
        else:
            ok = False
        if ok and so["ctype"] and sn["ctype"] and so["ctype"] != sn["ctype"]:
            ok = False
        if ok and so["ctype"] == "application/json" and sn["ctype"] == "application/json":
            if so["code"] != sn["code"]:
                ok = False
            if not args.ignore_keys and so["keys"] != sn["keys"]:
                ok = False
        if ok:
            same += 1
        else:
            diffs.append({"path": path, "orig": so, "new": sn})
    os.makedirs(os.path.dirname(args.out), exist_ok=True)
    json.dump(new_all, open(args.new_out, "w"), ensure_ascii=False, indent=1)
    json.dump(diffs, open(args.out, "w"), ensure_ascii=False, indent=1)
    lines = [f"tested={len(orig)} same={same} diff={len(diffs)}"]
    for d in diffs:
        lines.append(f"{d['path']:42} orig[{d['orig']['status']} {d['orig']['ctype']} code={d['orig']['code']} keys={','.join(d['orig']['keys'][:8])}] new[{d['new']['status']} {d['new']['ctype']} code={d['new']['code']} keys={','.join(d['new']['keys'][:8])}]")
    open(args.report, "w").write("\n".join(lines) + "\n")
    print("\n".join(lines[:80]))
    if len(lines) > 80:
        print(f"... {len(lines) - 80} more lines in {args.report}")


if __name__ == "__main__":
    main()
