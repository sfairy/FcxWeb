#!/usr/bin/env python3
"""Task 15: rebuild UI<->API contract mapping.

Builds the three-way map  frontend page -> API route constant -> backend route
from the restored frontend sources, then writes it back into
contracts/ui_routes.json (pages[].apis / matched_elf_routes / match_method,
old values preserved in apis_legacy) and contracts/routes.json
(routes[].frontend_chunks).
"""
import re, os, glob, json, collections, sys

ROOT = '/Users/sfairy/项目/FcxWeb'
FE = os.path.join(ROOT, 'frontend/src')
C = os.path.join(ROOT, 'contracts')

ROUTE_CONSTS = {m[0]: m[1] for m in re.findall(
    r'export const (\w+)\s*=\s*["\'`]([^"\'`]+)["\'`]',
    open(os.path.join(FE, 'constants/Routes.js'), errors='replace').read())}

# const names are not uniformly UPPER_CASE (RESTFulMODELADD, SimS7MODELADD, ...),
# so reference matching is constrained to the declared name set, longest-first.
CONST_NAME_RE = re.compile(r'\b(' + '|'.join(sorted(map(re.escape, ROUTE_CONSTS), key=len, reverse=True)) + r')\b')


# ---------------------------------------------------------------- helpers
def normalize_target(tg):
    return tg[:-3] if tg.endswith('.js') else tg


def prefixes(text):
    """local identifier -> import target specifier (normalized, .js stripped)."""
    d = {}
    for a, tg in re.findall(r'import\s*\*\s*as\s+(\w+)\s+from\s*"([^"]+)"', text):
        d[a] = normalize_target(tg)
    for names, tg in re.findall(r'import\s*\{\s*([^}]+)\s*\}\s*from\s*"([^"]+)"', text):
        tg = normalize_target(tg)
        for part in names.split(','):
            p = [x.strip() for x in part.split(' as ')]
            if len(p) == 2:
                d[p[1]] = tg
            elif p[0]:
                d[p[0]] = tg
    return d


BIND_RE = re.compile(
    r'^(?:var|let|const)\s+([A-Za-z0-9_$]+)\s*=\s*(?:async\s+)?function|'
    r'^([ \t]+)([A-Za-z0-9_$]+)\s*=\s*(?:async\s+)?function|'
    r'^(?:export\s+)?(?:async\s+)?function\s+([A-Za-z0-9_$]+)', re.M)


def top_level_regions(text):
    """name -> (start, next-binding-start); a var-comma chain naturally splits."""
    marks = [(m.start(), m.group(1) or m.group(3) or m.group(4)) for m in BIND_RE.finditer(text)]
    return {name: (pos, marks[i + 1][0] if i + 1 < len(marks) else len(text))
            for i, (pos, name) in enumerate(marks)}


def module_apis(path):
    """export alias / internal function name -> route-const names it uses."""
    text = open(path, errors='replace').read()
    const_locals = [l for l, tg in prefixes(text).items() if tg == '@/constants/routes']
    if not const_locals:
        return {}
    rxs = [re.compile(r'\b' + re.escape(l) + r'\.(\w+)\b') for l in const_locals]
    res = collections.defaultdict(set)
    regions = top_level_regions(text)
    for name, (s, e) in regions.items():
        for rx in rxs:
            res[name] |= {c for c in rx.findall(text[s:e]) if c in ROUTE_CONSTS}
    # resolve thin delegation chains, e.g. `function fn8(a){return fn9.apply(...)}`
    # or `function fn9(){ return (fn9 = wrap(...)) }` forwarding to a sibling binding.
    for _ in range(4):
        changed = False
        for name, (s, e) in regions.items():
            if res.get(name):
                continue
            seg = text[s:e]
            for callee in set(re.findall(r'\b([A-Za-z0-9_$]+)\.apply\s*\(', seg)) | \
                        set(re.findall(r'\breturn\s+([A-Za-z0-9_$]+)\s*\(', seg)):
                if callee != name and callee in res and res[callee]:
                    res[name] |= res[callee]
                    changed = True
        if not changed:
            break
    for src, alias in re.findall(r'export\s*\{\s*([A-Za-z0-9_$]+)\s+as\s+([A-Za-z0-9_$]+)\s*\}', text):
        if res.get(src):
            res[alias] |= res[src]
    # object-literal exports (`var record12 = { planList: fn(){...} }`)
    for objname, members in re.findall(r'^\s*(?:var|let|const)\s+([A-Za-z0-9_$]+)\s*=\s*\{(.*?)^\s*\}\s*;', text, re.M | re.S):
        if objname not in res or not res[objname]:
            continue
        for key, body in re.findall(r'([A-Za-z0-9_$]+)\s*:\s*(?:async\s*)?function[^\{]*\{(.*?)\n  \}', body, re.S):
            for rx in rxs:
                found = {c for c in rx.findall(body) if c in ROUTE_CONSTS}
                if found:
                    res.setdefault(objname, set()).update(found)
    return {k: sorted(v) for k, v in res.items() if v}


MOD_FILES = sorted(glob.glob(os.path.join(FE, 'api/services/*.js'))) + \
            sorted(glob.glob(os.path.join(FE, 'constants/modules/*.js')))
MODULES = {os.path.relpath(f, FE): module_apis(f) for f in MOD_FILES}


def resolve_module(tg):
    base = tg.split('@/', 1)[1]
    if base.endswith('.js'):
        base = base[:-3]
    for cand in (base, base + '.js'):
        if cand in MODULES:
            return MODULES[cand]
    return None


def is_routes_target(tg):
    return tg == '@/constants/routes'


def view_apis_for(path):
    """Route consts a view/component references, plus how they were reached."""
    text = open(path, errors='replace').read()
    consts, methods = set(), set()
    for local, tg in prefixes(text).items():
        rx = re.compile(r'\b' + re.escape(local) + r'\.([A-Za-z0-9_$]+)\b')
        if is_routes_target(tg):
            consts |= {c for c in re.findall(r'\b' + re.escape(local) + r'\.(\w+)\b', text) if c in ROUTE_CONSTS}
            methods.add('direct-const')
        elif tg.startswith(('@/constants/modules/', '@/api/services/')):
            mod = resolve_module(tg)
            if not mod:
                continue
            if local in mod:
                consts |= set(mod[local])
                methods.add('helper-handler')
            for hn in set(rx.findall(text)):
                if hn in mod:
                    consts |= set(mod[hn])
                    methods.add('helper-handler')
    lits = set(re.findall(r'url:\s*["\'](/[^"\'\s]*)["\']', text))
    if lits:
        methods.add('literal-url')
    return {'consts': sorted(consts), 'literals': sorted(lits), 'methods': sorted(methods)}


VIEW_FILES = sorted(glob.glob(os.path.join(FE, 'views/**/*.vue'), recursive=True)) + \
             sorted(glob.glob(os.path.join(FE, 'components/**/*.vue'), recursive=True))
VIEW_APIS = {os.path.relpath(f, FE): view_apis_for(f) for f in VIEW_FILES}

# ---------------------------------------------------------------- route consts + backend contract
ROUTE_CONSTS = {m[0]: m[1] for m in re.findall(
    r'export const (\w+)\s*=\s*["\'`]([^"\'`]+)["\'`]',
    open(os.path.join(FE, 'constants/Routes.js'), errors='replace').read())}

# const names are not uniformly UPPER_CASE (RESTFulMODELADD, SimS7MODELADD, ...),
# so reference matching is constrained to the declared name set instead of a case pattern.
CONST_NAME_RE = re.compile(r'\b(' + '|'.join(sorted(map(re.escape, ROUTE_CONSTS), key=len, reverse=True)) + r')\b')

routes_doc = json.load(open(os.path.join(C, 'routes.json')))
BE_PATTERNS = [r['pattern'] for r in routes_doc['routes']]


def norm(u):
    u = re.sub(r'/+$', '', str(u).split('?')[0].split('#')[0])
    return u or '/'


BE_RE = [(norm(p), re.compile('^' + re.sub(r':[A-Za-z0-9_]+', '[^/]+', re.escape(p.split('?')[0])) + '$'))
         for p in BE_PATTERNS]
BE_EXACT = {norm(p): p for p in BE_PATTERNS}


def match_backend(url):
    u = norm(url)
    if u in BE_EXACT:
        return BE_EXACT[u]
    for raw, rx in BE_RE:
        if rx.match(u):
            return raw
    return None


const2be = {c: match_backend(v) for c, v in ROUTE_CONSTS.items()}

# ---------------------------------------------------------------- page list from router
router_src = open(os.path.join(FE, 'router/Index.js'), errors='replace').read()
router_pages = []
for line in router_src.split('\n'):
    mp = re.search(r'path:\s*"([^"]+)"', line)
    mv = re.search(r'import\("@/views/([^"]+)\.vue"\)', line)
    if mp and mv:
        view = mv.group(1)
        router_pages.append({'path': mp.group(1), 'view': view, 'rel': 'views/' + view + '.vue'})

router_by_path = {p['path']: p for p in router_pages}

# ---------------------------------------------------------------- assemble page -> backend apis
page_apis = {}
for rp in router_pages:
    rel = rp['rel']
    info = VIEW_APIS.get(rel, {'consts': [], 'literals': [], 'methods': []})
    be, unmatched = set(), []
    for cname in info['consts']:
        m = const2be.get(cname)
        if m:
            be.add(m)
        else:
            unmatched.append({'const': cname, 'value': ROUTE_CONSTS.get(cname),
                              'reason': 'const-not-in-backend-routes'})
    for lit in info['literals']:
        m = match_backend(lit)
        (be.add(m) if m else unmatched.append({'literal': lit, 'reason': 'literal-not-in-backend-routes'}))
    page_apis[rp['path']] = {'path': rp['path'], 'view': rp['view'], 'rel': rel,
                             'apis': sorted(be), 'unmatched': unmatched, 'methods': info['methods']}

# a page may be reached through several router aliases (hidden duplicates); union them
by_view = collections.defaultdict(list)
for rp in router_pages:
    by_view[rp['view']].append(rp['path'])


def strip_params(path):
    """'/DeviceModel/SnmpDetail/:uid?/:tab?' -> '/DeviceModel/SnmpDetail'"""
    return '/'.join(seg for seg in path.split('/') if not seg.startswith(':')) or '/'


router_by_stripped = collections.defaultdict(list)
for rp in router_pages:
    router_by_stripped[strip_params(rp['path'])].append(rp['path'])

# ---------------------------------------------------------------- write ui_routes.json
ui_doc = json.load(open(os.path.join(C, 'ui_routes.json')))
stats = collections.Counter()
for page in ui_doc['pages']:
    path = page['path']
    entry = page_apis.get(path)
    if entry is None or not entry['apis']:
        for alias in router_by_stripped.get(strip_params(path), []):
            cand = page_apis.get(alias)
            if cand and cand['apis']:
                entry = cand
                break
    page['apis_legacy'] = page.get('apis_legacy', page.get('apis', [])) if 'apis_legacy' in page else page.get('apis', [])
    if 'match_method_legacy' not in page and page.get('match_method'):
        page['match_method_legacy'] = page['match_method']
    if 'matched_elf_routes_legacy' not in page:
        page['matched_elf_routes_legacy'] = page.get('matched_elf_routes', [])
    if not entry or not entry['apis']:
        page['apis'] = []
        page['matched_elf_routes'] = []
        page['match_method'] = None
        page['api_match'] = {'method': None,
                             'router_path': (entry or {}).get('path'),
                             'view': (entry or {}).get('view'),
                             'unmatched': (entry or {}).get('unmatched', [])}
        stats['no-api'] += 1
        continue
    page['apis'] = entry['apis']
    page['matched_elf_routes'] = entry['apis']
    page['match_method'] = 'const-routes'
    page['api_match'] = {'method': 'const-routes',
                         'router_path': entry['path'],
                         'view': entry['view'],
                         'via': entry['methods'],
                         'route_constants': sorted({c for c in VIEW_APIS.get(entry['rel'], {}).get('consts', [])
                                                    if const2be.get(c)}),
                         'unmatched': entry['unmatched']}
    stats['matched'] += 1

ui_doc['source'] = list(dict.fromkeys(list(ui_doc.get('source', [])) + [
    'frontend/src/router/Index.js',
    'frontend/src/constants/Routes.js',
    'frontend/src/constants/modules/*.js',
    'frontend/src/api/services/*.js',
    'frontend/src/views/**/*.vue',
]))

# referenced route constants whose value has no counterpart in the 545-route backend table.
# Kept as an explicit allow-list so the check:quality gate can assert parity on the rest.
used_consts = {c for v in VIEW_APIS.values() for c in v['consts']}
ui_doc['unmatched_route_constants'] = sorted(
    f'{c}={ROUTE_CONSTS[c]}' for c in sorted(used_consts) if not const2be.get(c))
ui_doc['api_mapping'] = {
    'method': 'const-routes',
    'description': 'page -> constants/Routes.js API constant -> contracts/routes.json pattern; '
                   'resolved through constants/modules/*.js and api/services/*.js handler indirection',
    'route_constants': len(ROUTE_CONSTS),
    'consts_matched_to_backend': sum(1 for v in const2be.values() if v),
    'pages_with_api': stats['matched'],
    'page_api_edges': sum(len(p['apis']) for p in ui_doc['pages']),
    'legacy_note': 'apis_legacy / match_method_legacy / matched_elf_routes_legacy keep the previous '
                   'chunk-string-scrape values, which were frontend page paths, not backend API paths',
}

# ---------------------------------------------------------------- write routes.json frontend_chunks
be2pages = collections.defaultdict(list)
for path, e in page_apis.items():
    for api in e['apis']:
        be2pages[api].append(path)

fc_stats = collections.Counter()
for r in routes_doc['routes']:
    pat = r['pattern']
    pages = sorted(set(be2pages.get(pat, [])))
    r['frontend_chunks'] = pages
    if pages:
        fc_stats['filled'] += 1
    else:
        fc_stats['empty'] += 1

routes_doc['source'] = list(dict.fromkeys(list(routes_doc.get('source', [])) + [
    'frontend/src/router/Index.js + views/**/index.vue via constants/Routes.js + constants/modules/*.js',
]))

if '--write' in sys.argv:
    # indent=1 matches tools/reverse/gen_contracts.py, the writer of these two contract files.
    json.dump(ui_doc, open(os.path.join(C, 'ui_routes.json'), 'w'), ensure_ascii=False, indent=1)
    json.dump(routes_doc, open(os.path.join(C, 'routes.json'), 'w'), ensure_ascii=False, indent=1)

# ---------------------------------------------------------------- report
print('route consts                 :', len(ROUTE_CONSTS), 'matched to backend:', sum(1 for v in const2be.values() if v))
print('helper modules w/ api binding:', sum(1 for v in MODULES.values() if v), '/', len(MODULES))
print('view/component files w/ refs :', sum(1 for v in VIEW_APIS.values() if v['consts'] or v['literals']), '/', len(VIEW_APIS))
print('router page entries          :', len(router_pages), 'distinct views:', len(by_view))
print('pages matched / total        :', stats['matched'], '/', len(ui_doc['pages']), '(no-api:', stats['no-api'], ')')
tot = sum(len(p['apis']) for p in ui_doc['pages'])
print('page->backend api pairs      :', tot)
print('distinct backend routes used :', len({a for p in ui_doc['pages'] for a in p['apis']}), '/', len(BE_PATTERNS))
print('frontend_chunks filled       :', fc_stats['filled'], '/', len(routes_doc['routes']))
print('unmatched api refs           :', sum(len(p['api_match'].get('unmatched', [])) for p in ui_doc['pages']))
um = collections.Counter()
for p in ui_doc['pages']:
    for u in p['api_match'].get('unmatched', []):
        um[u.get('value') or u.get('literal')] += 1
print('unmatched distinct values    :', sorted(um))
unused_consts = sorted(set(ROUTE_CONSTS) - {c for v in VIEW_APIS.values() for c in v['consts']})
print('consts never referenced      :', len(unused_consts), '/', len(ROUTE_CONSTS))