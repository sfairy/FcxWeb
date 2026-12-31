#!/usr/bin/env python3
"""Generate contracts + coverage ledgers from ELF, DB, frontend deobf, runtime probes."""
import json, os, re, glob, sqlite3, hashlib, collections

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
os.chdir(ROOT)
C = 'contracts'
os.makedirs(C, exist_ok=True)
os.makedirs('docs/analysis', exist_ok=True)
os.makedirs('backend/src/migrations', exist_ok=True)

def dump(path, obj):
    with open(path, 'w') as f:
        json.dump(obj, f, ensure_ascii=False, indent=1)
    print('wrote', path, os.path.getsize(path))

# ---------------- 0. raw ELF source paths (462) ----------------
import current_baseline
elf = open(current_baseline.current_binary(), 'rb').read()
raw_paths = sorted(set(m.decode() for m in re.findall(rb'ISMServer/[A-Za-z0-9_./\-]+\.go', elf)))
files_contract = json.load(open(f'{C}/elf_files.json'))['files']
raw_entries = []
for p in raw_paths:
    anomaly = False; norm = p
    # compiler pclntab may embed pkg.Func.go composite paths (e.g. protocol/DataInterface.AllDataInterfaceServer.go)
    m = re.match(r'^(ISMServer/(?:[A-Za-z0-9_\-]+/)*[A-Za-z0-9_\-]+)\.[A-Za-z0-9_]+\.go$', p)
    if m and p not in files_contract:
        norm = m.group(1) + '.go'; anomaly = True
    if p in ('ISMServer/license..go', 'ISMServer/routers..go'):
        anomaly = True
    raw_entries.append({'raw_path': p, 'normalized_path': norm, 'anomaly': anomaly,
                        'in_pclntab_files': p in files_contract})
dump(f'{C}/elf_source_paths.json', {
    'source': 'ELF binary raw string scan + pclntab/DWARF',
    'raw_count': len(raw_paths),
    'pclntab_files': len(files_contract),
    'anomalies': [e for e in raw_entries if e['anomaly']],
    'paths': raw_entries,
})

# ---------------- 1. routes.json ----------------
routes_elf = json.load(open(f'{C}/routes_elf.json'))
probe = {}
if os.path.exists('docs/analysis/runtime-baseline/readonly_probe.json'):
    for x in json.load(open('docs/analysis/runtime-baseline/readonly_probe.json')):
        probe[x['pattern']] = x

# frontend API evidence from deobf files
fe_api_evidence = collections.defaultdict(set)
for f in glob.glob('docs/analysis/chunks/deobf/chunk-*.js'):
    s = open(f, errors='replace').read()
    chunk = os.path.basename(f).split('.')[0]
    for m in re.findall(r'["\'](/[A-Za-z][A-Za-z0-9_/\-:.]*)["\']', s):
        fe_api_evidence[m].add(chunk)

routes_out = []
for r in routes_elf['routes']:
    pat = r['pattern']
    maps = r.get('mappings', [])
    methods = set(); actions = []
    for mp in maps:
        if ':' in mp:
            meth, act = mp.split(':', 1)
            methods.add(meth)
            actions.append({'http': meth, 'action': act})
        else:
            methods.add('*'); actions.append({'http': '*', 'action': mp})
    if methods == {'*'} or '*' in methods:
        methods_list = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'OPTIONS']
    else:
        methods_list = sorted(m.upper() for m in methods)
    params = re.findall(r':([A-Za-z0-9_]+)', pat)
    if '*' in pat:
        params.append('*splat')
    # frontend evidence: exact or prefix
    fe = sorted(fe_api_evidence.get(pat, set()))
    if not fe:
        for k, v in fe_api_evidence.items():
            if k.lower() == pat.lower():
                fe = sorted(v); break
    rec = {
        'pattern': pat,
        'path': pat,
        'controller': r.get('controller'),
        'actions': actions,
        'methods': methods_list,
        'params': params,
        'source': {'elf': 'ISMServer/routers.init.0', 'line': r.get('line'), 'call_addr': r.get('call_addr')},
        'evidence_level': 'A',
        'frontend_chunks': fe,
    }
    if pat in probe:
        rec['runtime_probe'] = {k: probe[pat].get(k) for k in ('status', 'len', 'ctype', 'sample')}
    routes_out.append(rec)

non_http = [
    {'service': 'HTTP/gRPC/web', 'port': 8081, 'config': 'conf/app.conf httpport=8081', 'evidence': 'runtime-baseline original-stdout.log graceful http server Running on http://:8081'},
    {'service': 'SL651 TCP server', 'port': 5012, 'config': 'protocol/sl651', 'evidence': 'runtime log: SL651 tcp server listening on 0.0.0.0:5012'},
    {'service': 'MQTT Broken broker', 'port': 1883, 'config': 'conf/mqtt_broken_config.json listeners[0].address=:1883 + enablemqttbreoken=true', 'evidence': 'runtime log: 启动MQTT Broken'},
    {'service': 'MQTT client broker target', 'port': 1883, 'config': 'conf/mqtt.conf [MQTT] BrokerPort=1883', 'evidence': 'conf/mqtt.conf'},
    {'service': 'OPC UA Publisher', 'port': 4841, 'config': 'conf/opcuaserver.conf opcua_publish_port=4841', 'evidence': 'conf/opcuaserver.conf'},
    {'service': 'GB28181 SIP server', 'port': 5060, 'config': 'conf/gb28181Server.json sipPort=5060', 'evidence': 'conf/gb28181Server.json'},
    {'service': 'GB28181 media UDP/TCP range', 'port': '58200-59200', 'config': 'conf/gb28181Server.json mediaPortStart/End', 'evidence': 'conf/gb28181Server.json'},
    {'service': 'GB28181 RTMP', 'port': 1935, 'config': 'conf/gb28181Server.json rtmpEnable=true rtmpListenAddr=:1935', 'evidence': 'conf/gb28181Server.json'},
    {'service': 'NTP client', 'port': 123, 'config': 'conf/systimeconfig.conf ntpport=123', 'evidence': 'conf/systimeconfig.conf'},
    {'service': 'TDengine history', 'port': 6030, 'config': 'conf/historyData.conf TDenginePort=6030', 'evidence': 'conf/historyData.conf'},
    {'service': 'InfluxDB history', 'port': 8086, 'config': 'conf/historyData.conf Url=...:8086', 'evidence': 'conf/historyData.conf'},
    {'service': 'Monibuca media server', 'port': None, 'config': 'conf/MonibucaServer.yaml + vendorBin/MonibucaServer.exe', 'evidence': 'ELF symbols / vendorBin'},
    {'service': 'WebSocket/SSE endpoints', 'port': 8081, 'config': 'routers + utils/SSE + protocol/websocket', 'evidence': 'ELF symbols'},
    {'service': 'Redundancy heartbeat', 'port': 8081, 'config': 'routes /redundancy/health /redundancy/status /redundancy/switchover', 'evidence': 'runtime log redundancy monitor started'},
]
dump(f'{C}/routes.json', {
    'source': {'elf_routes': routes_elf['source'], 'runtime_probe': 'docs/analysis/runtime-baseline/readonly_probe.json', 'frontend': 'docs/analysis/chunks/deobf'},
    'count': len(routes_out),
    'controller_count': len(set(x['controller'] for x in routes_out)),
    'routes': routes_out,
    'non_http_services': non_http,
})

# ---------------- 2. db.json + migrations ----------------
db_path = '原项目/data/db/ism.db'
conn = sqlite3.connect(f'file:{db_path}?mode=ro', uri=True)
tables = [r[0] for r in conn.execute("select name from sqlite_master where type='table' and name not like 'sqlite_%' order by name")]
schema_sql = []; seed_sql = []
db_tables = []
for t in tables:
    ddl = conn.execute("select sql from sqlite_master where type='table' and name=?", (t,)).fetchone()[0]
    schema_sql.append(ddl + ';')
    cols = []
    for cid, name, typ, notnull, dflt, pk in conn.execute(f'pragma table_info("{t}")'):
        cols.append({'name': name, 'type': typ, 'notnull': bool(notnull), 'default': dflt, 'pk': bool(pk)})
    idxs = []
    for seq, iname, unique, origin, partial in conn.execute(f'pragma index_list("{t}")'):
        if origin == 'pk': pass
        isql = conn.execute("select sql from sqlite_master where type='index' and name=?", (iname,)).fetchone()
        icols = [r[2] for r in conn.execute(f'pragma index_info("{iname}")')]
        idxs.append({'name': iname, 'unique': bool(unique), 'origin': origin, 'columns': icols, 'sql': isql[0] if isql else None})
        if isql and isql[0]:
            schema_sql.append(isql[0] + ';')
    rcount = conn.execute(f'select count(*) from "{t}"').fetchone()[0]
    cur = conn.execute(f'select * from "{t}"')
    cnames = [d[0] for d in cur.description]
    rows = cur.fetchall()
    # map table to backend model file(s)
    model_files = []
    for mf in sorted(glob.glob('backend/src/models/*.go')):
        try: s = open(mf, errors='replace').read()
        except: continue
        if re.search(r'["`\']' + re.escape(t) + r'["`\']', s) or re.search(r'TableName\(\).*?' + re.escape(t), s, re.S):
            model_files.append(mf)
    if not model_files:
        for mf in sorted(glob.glob('backend/src/**/*.go', recursive=True)):
            try: s = open(mf, errors='replace').read()
            except: continue
            if re.search(r'["`\']' + re.escape(t) + r'["`\']', s):
                model_files.append(mf); break
    db_tables.append({
        'name': t, 'columns': cols, 'column_count': len(cols), 'indexes': idxs,
        'index_count': len(idxs), 'row_count': rcount,
        'seed_rows_sample': [dict(zip(cnames, row)) for row in rows[:3]],
        'model_files': model_files[:5],
        'ddl': ddl,
    })
    if rcount and rcount <= 200:
        for row in rows:
            vals = []
            for v in row:
                if v is None: vals.append('NULL')
                elif isinstance(v, (int, float)): vals.append(str(v))
                else: vals.append("'" + str(v).replace("'", "''") + "'")
            seed_sql.append(f'INSERT INTO "{t}" (' + ','.join(f'"{c}"' for c in cnames) + ') VALUES (' + ','.join(vals) + ');')

# preserve unique schema statements order (tables then indexes unique)
seen = set(); ordered = []
for stmt in schema_sql:
    if stmt not in seen:
        seen.add(stmt); ordered.append(stmt)
open('backend/src/migrations/schema.sql', 'w').write('\n'.join(ordered) + '\n')
open('backend/src/migrations/seed.sql', 'w').write('\n'.join(seed_sql) + '\n')
dump(f'{C}/db.json', {
    'source': db_path,
    'table_count': len(db_tables),
    'index_count': sum(t['index_count'] for t in db_tables),
    'view_count': conn.execute("select count(*) from sqlite_master where type='view'").fetchone()[0],
    'nonempty_tables': [{'name': t['name'], 'rows': t['row_count']} for t in db_tables if t['row_count']],
    'schema_file': 'backend/src/migrations/schema.sql',
    'seed_file': 'backend/src/migrations/seed.sql',
    'tables': db_tables,
})

# ---------------- 3. ui_routes.json ----------------
menu_raw = json.load(open('原项目/conf/MenuConfig.json'))
menu_flat = []
def walk_menu(nodes, parent_path='', depth=0, parent_name=None):
    for n in nodes:
        name = n.get('router')
        if depth == 0 and name == 'root':
            # root is the layout container; its children are top-level URL routes (/dashboard, /DeviceModel, ...)
            menu_flat.append({'router': name, 'title': n.get('title'), 'path': '/root', 'depth': 0,
                              'parent': None, 'invisible': bool(n.get('invisible')), 'children_count': len(n.get('children') or [])})
            if n.get('children'):
                walk_menu(n['children'], '', 1, name)
            continue
        full = (parent_path.rstrip('/') + '/' + name) if parent_path else ('/' + name)
        invisible = bool(n.get('invisible'))
        rec = {'router': name, 'title': n.get('title'), 'path': full, 'depth': depth,
               'parent': parent_name, 'invisible': invisible, 'children_count': len(n.get('children') or [])}
        menu_flat.append(rec)
        if n.get('children'):
            walk_menu(n['children'], full, depth + 1, name)
walk_menu(menu_raw)
# root node itself maps to dashboard layout container
# Extract chunk metadata from deobf JS
chunks_dir = 'docs/analysis/chunks/deobf'
css_files = os.listdir('原项目/static/css')
chunk_meta = {}
path_to_chunks = collections.defaultdict(list)
api_to_chunks = collections.defaultdict(list)
for f in sorted(glob.glob(f'{chunks_dir}/chunk-*.js')):
    chunk_id = os.path.basename(f).split('.')[0]
    name = chunk_id
    s = open(f, errors='replace').read()
    strings = set()
    for m in re.findall(r'"((?:[^"\\]|\\.)*)"', s):
        try: strings.add(json.loads('"' + m + '"'))
        except Exception: strings.add(m)
    for m in re.findall(r"'((?:[^'\\]|\\.)*)'", s):
        strings.add(m)
    route_refs = sorted(x for x in strings if re.match(r'^/[A-Z][A-Za-z0-9_]*(?:/[A-Za-z0-9_:-]+)*$', x) and x not in ('/static',))
    apis = sorted(x for x in strings if re.match(r'^/[A-Za-z][A-Za-z0-9_/\-:.]*$', x) and not x.startswith(('/static/', '/img/', '/ISM')) and x.count('/') <= 4 and not re.search(r'\.(js|css|png|jpg|svg|ico|woff2?|ttf|wasm|mp4)$', x))
    cjk = sorted(set(x for x in strings if re.search(r'[\u4e00-\u9fff]', x) and len(x) < 200))
    i18n = sorted(set(x for x in strings if re.match(r'^[a-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+$', x)))
    comps = sorted(set(x for x in strings if re.match(r'^a-[a-z-]+$', x)))
    css = next((c for c in css_files if c.startswith(chunk_id + '.')), None)
    chunk_meta[name] = {'chunk': name, 'chunk_id': chunk_id, 'css': css,
                        'route_refs': route_refs, 'apis': apis[:200], 'cjk_texts': cjk[:80],
                        'i18n_keys': i18n[:200], 'components': comps}
    # chunk-4647540c embeds the role-manager menu label table (all route values);
    # do not treat it as the owning chunk for every route.
    is_menu_labels_chunk = (chunk_id == 'chunk-4647540c')
    if not is_menu_labels_chunk:
        for p in route_refs: path_to_chunks[p].append(name)
    for a in apis: api_to_chunks[a.lower()].append(name)

# Build page records (path refs > page-name route refs > i18n page-name segment > baseline fallback)
elf_route_paths = {r['pattern'].lower() for r in routes_elf['routes']}
baseline_pages = {}
try:
    for bp in json.load(open('docs/analysis/page_baseline.json'))['pages']:
        if bp.get('matched') and bp.get('chunk'):
            _bchunk = os.path.basename(bp['chunk']).split('.')[0]
            if _bchunk in chunk_meta:
                baseline_pages[bp['page']] = _bchunk
except Exception:
    pass
ui_pages = []
used_chunks = collections.Counter()
for m in menu_flat:
    p = m['path']
    name = m['router']
    cands = list(path_to_chunks.get(p, []))
    method = 'path-ref' if cands else None
    if not cands:
        cands = [n for n, meta in chunk_meta.items() if n != 'chunk-4647540c' and ('/' + name) in meta['route_refs'] and name.lower() != 'root']
        if cands: method = 'name-ref'
    if not cands and len(name) > 3:
        low = name.lower()
        cands = [n for n, meta in chunk_meta.items() if any(seg == low or seg.startswith(low + '.') or seg.endswith('.' + low) for k in meta['i18n_keys'] for seg in k.lower().split('.'))]
        if cands: method = 'i18n-segment'
    if not cands and name in baseline_pages:
        cands = [baseline_pages[name]]; method = 'baseline-i18n'
    if not cands and len(name) > 4:
        # last-resort: literal page name token inside decoded strings
        low = name.lower()
        cands = [n for n, meta in chunk_meta.items() if n != 'chunk-4647540c' and any(tok.lower() == low for tok in meta['i18n_keys'] + meta['route_refs'])]
        if cands: method = 'token'
    primary = None
    if cands:
        # prefer chunks not already used, then most APIs
        cands.sort(key=lambda n: (used_chunks[n], -len(chunk_meta[n]['apis'])))
        primary = cands[0]
        used_chunks[primary] += 1
    meta = chunk_meta.get(primary) if primary else None
    apis = meta['apis'] if meta else []
    matched_apis = [a for a in apis if a.lower() in elf_route_paths]
    ui_pages.append({
        'router': name, 'title': m['title'], 'path': p, 'depth': m['depth'], 'parent': m['parent'],
        'invisible': m['invisible'],
        'menu_variants': ['MenuConfig'],
        'chunk': primary + '.js' if primary else None,
        'css': meta['css'] if meta else None,
        'chunk_candidates': cands[:5],
        'route_refs': meta['route_refs'] if meta else [],
        'apis': apis[:60],
        'matched_elf_routes': matched_apis,
        'components': meta['components'] if meta else [],
        'i18n_keys': meta['i18n_keys'][:40] if meta else [],
        'cjk_texts': meta['cjk_texts'][:20] if meta else [],
        'match_method': method if primary else None,
        'evidence_level': 'A/B' if primary else 'C',
        'verification': 'chunk-mapped' if primary else 'needs-runtime-dom',
    })

# hidden/non-menu routes discovered from deobf but not in MenuConfig
menu_paths = {x['path'] for x in ui_pages}
hidden_paths = sorted(p for p in path_to_chunks if p not in menu_paths)
# shell / login / license pages
extra_pages = [
    {'router': 'login', 'path': '/login', 'chunk': None, 'note': 'login page; shell bundle app/vendor missing, rendered from views/index.html + runtime'},
    {'router': 'license', 'path': '/license', 'chunk': None, 'note': 'static/license standalone jQuery/Bootstrap page'},
    {'router': '403', 'path': '/403', 'chunk': None, 'note': 'forbidden page'},
    {'router': '404', 'path': '/404', 'chunk': None, 'note': 'not found page'},
]
chunks_index = []
for name, meta in sorted(chunk_meta.items()):
    chunks_index.append({
        'chunk': name + '.js', 'chunk_id': meta['chunk_id'], 'css': meta['css'],
        'route_refs': meta['route_refs'], 'api_count': len(meta['apis']),
        'apis': meta['apis'][:40], 'component_count': len(meta['components']),
        'pages': [p['path'] for p in ui_pages if p['chunk'] == name + '.js'],
    })
dump(f'{C}/ui_routes.json', {
    'source': ['原项目/conf/MenuConfig.json', 'docs/analysis/chunks/deobf/*.js', '原项目/static/css', 'docs/analysis/page_baseline.json'],
    'menu_variants': {
        'MenuConfig': {'source': 'conf/MenuConfig.json + login response', 'route_count': len(menu_flat), 'captured_login_response': 'docs/analysis/runtime-baseline/login_ok.json'},
        'OptMenuConfig': {'source': 'embedded ELF login menu option variant; runtime login with feature toggles required', 'route_count': None},
        'UserMenuConfig': {'source': 'embedded ELF login user menu variant (project user)', 'route_count': None},
    },
    'page_count': len(ui_pages),
    'pages_with_chunk': sum(1 for p in ui_pages if p['chunk']),
    'chunk_count': len(chunks_index) + 1,
    'css_count': len(css_files),
    'chunks': chunks_index,
    'pages': ui_pages,
    'hidden_non_menu_paths': [{'path': p, 'chunks': path_to_chunks[p], 'evidence_level': 'B'} for p in hidden_paths],
    'extra_pages': extra_pages,
})

# ---------------- 4. protocols.json ----------------
elf_syms = json.load(open(f'{C}/elf_symbols.json'))['symbols']
pkg_counts = collections.Counter()
for s in elf_syms:
    if s.get('type') in ('T','t'):
        pkg_counts[s.get('pkg','')] += 1
proto_cfgs = {
    'modbus': ('client + ModbusTCP server', ['conf/app.conf', 'conf/modbus'], 502, 'modbus RTU/TCP register read/write, float/int/bit'),
    'opcua': ('client', ['conf/opcuaserver.conf'], None, 'OPC UA subscription/browse/read/write'),
    'opcuapub': ('OPC UA Publisher server', ['conf/opcuaserver.conf'], 4841, 'OPC UA publisher endpoint'),
    'S7': ('Siemens S7 client/simulator', [], 102, 'S7comm rack/slot, DB areas'),
    'iec104': ('IEC104 client/server', [], 2404, 'IEC 60870-5-104 ASDU'),
    'iec61850': ('IEC61850 client', [], 102, 'MMS/GOOSE/SCL model'),
    'bacnet': ('BACnet client', [], 47808, 'BACnet/IP object properties'),
    'dlt645': ('DLT645 client/server', [], 0, 'DL/T 645 frame codec'),
    'cjt188': ('CJT188 client/server', [], 0, 'CJ/T 188 water/gas/heat meter frames'),
    'HJ212': ('HJ212 TCP server', [], 0, 'HJ 212-2017 pollution monitoring protocol'),
    'sl651': ('SL651 TCP server', [], 5012, 'SL 651 hydrology protocol'),
    'fins': ('Omron FINS client', [], 9600, 'FINS memory area read/write'),
    'ethernetip': ('EtherNet/IP client', [], 44818, 'CIP read/write'),
    'comli': ('COMLI client', [], 0, 'COMLI serial protocol'),
    'snmp': ('SNMP client + MIB loader', ['data/mibs'], 161, 'SNMP v1/v2c/v3 OID get/walk'),
    'mqtt': ('MQTT client', ['conf/mqtt.conf'], 1883, 'MQTT publish/subscribe + TLS'),
    'MqttBroken': ('MQTT broker server', ['conf/mqtt_broken_config.json'], 1883, 'MQTT broker listeners/auth/acl'),
    'dnp3': ('DNP3 client/server', [], 20000, 'DNP3 link/transport/application'),
    'netnode': ('NetNode client', [], 0, 'proprietary netnode protocol'),
    'DataInterface': ('data interface adapters (Modbus TCP/RTU, IEC104, MQTT push, URL push/server, all)', [], None, 'outbound/inbound data push interfaces'),
    'plugs': ('C ABI plugin host', ['plugs'], None, 'C plugin bridge plugin_bridge.c/plugin_bridge.h/sdk/plug_sdk.h'),
    'transcode': ('H.264/VP8 transcoder C bridge', ['vendorBin/ffmpeg.exe'], None, 'x264 + libvpx cgo h264_transcoder.c / vp8_encoder.c'),
    'systemData': ('system data interface', [], None, 'system data and templates'),
    'lifecycle': ('task lifecycle manager', [], None, 'protocol/task lifecycle state machine'),
    'commFunc': ('common communication helpers', [], None, 'shared protocol encode/decode/checksums'),
    'websocket': ('WebSocket server/data push', [], 8081, 'real-time WebSocket data push'),
    'gb28281Client': ('GB28181 SIP client/cascade', ['conf/gb28181Server.json cascade'], 5060, 'SIP registration/catalog/PTZ/invite/media'),
    'gb28281Server': ('GB28181 SIP server/media', ['conf/gb28181Server.json'], 5060, 'SIP server, RTMP/HLS/FLV/WebRTC media'),
    'videoServer': ('video server/localcamera', ['conf/videoConfig.json'], None, 'V4L2 local camera, video stream management'),
    'videoanalysis': ('RKNN/ONNX video analysis', ['yolomodels/yolov8n-face.onnx', 'vendorBin'], None, 'RKNN upload/inference, ONNX runtime'),
}
proto_files = collections.defaultdict(list)
for p in glob.glob('backend/src/protocol/**/*.go', recursive=True):
    rel = p[len('backend/src/'):]
    parts = rel.split('/')
    key = parts[1] if len(parts) > 1 else parts[0]
    proto_files[key].append(rel)
protocols = []
for key, (role, cfgs, port, note) in proto_cfgs.items():
    pref = f'ISMServer/protocol/{key}'
    symcount = sum(v for k, v in pkg_counts.items() if k == pref or k.startswith(pref + '/'))
    elf_srcs = [p for p in files_contract if p.startswith(pref + '/') or p == pref]
    protocols.append({
        'name': key, 'role': role, 'default_port': port, 'config_files': cfgs, 'note': note,
        'elf_function_symbols': symcount, 'elf_source_files': elf_srcs,
        'implementation_files': sorted(proto_files.get(key, [])),
        'evidence_level': 'A', 'verification': 'compiled' if proto_files.get(key) else 'missing',
    })
dump(f'{C}/protocols.json', {'source': ['ELF ISMServer/protocol/** symbols', 'conf/**', 'backend/src/protocol'], 'count': len(protocols), 'protocols': protocols})

# ---------------- 5. assets inventory + files_and_assets.json ----------------
sha_map = {}
for line in open('docs/analysis/orig-sha256.txt', errors='replace'):
    parts = line.rstrip('\n').split('  ')
    if len(parts) >= 3:
        sha_map[parts[2]] = {'sha256': parts[0], 'size': int(parts[1])}
# all files under 原项目
orig_files = []
for dp, dn, fn in os.walk('原项目'):
    for f in fn:
        p = os.path.join(dp, f)
        rec = sha_map.get(p, {})
        orig_files.append({'path': p, 'size': rec.get('size', os.path.getsize(p)), 'sha256': rec.get('sha256'), 'kind': os.path.splitext(f)[1].lower() or 'noext'})
by_dir = collections.Counter(); bytes_dir = collections.Counter()
for r in orig_files:
    top = '/'.join(r['path'].split('/')[:3]) if r['path'].count('/') >= 3 else '/'.join(r['path'].split('/')[:2])
    by_dir[top] += 1; bytes_dir[top] += r['size']
dump(f'{C}/assets_inventory.json', {
    'source': 'docs/analysis/orig-sha256.txt + filesystem walk of 原项目/',
    'file_count': len(orig_files), 'total_bytes': sum(r['size'] for r in orig_files),
    'by_directory': [{'dir': d, 'files': by_dir[d], 'bytes': bytes_dir[d]} for d in sorted(by_dir)],
    'files': orig_files,
})
integrity = {}
try:
    ij = json.load(open('原项目/conf/integrity.json'))
    integrity = {'type': type(ij).__name__, 'top_keys': list(ij)[:10] if isinstance(ij, dict) else None}
    if isinstance(ij, dict):
        for k, v in ij.items():
            if isinstance(v, (list, dict)): integrity[f'{k}_count'] = len(v)
except Exception as e:
    integrity = {'error': str(e)}
dump(f'{C}/files_and_assets.json', {
    'source': ['原项目/** file inventory', 'conf/integrity.json', 'data/'],
    'static_sdk': {
        'amis': 'static/amis (low-code renderer/designer)', 'luckysheet': 'static/luckysheet (spreadsheet)',
        'jessibuca': 'static/jessibuca (wasm player)', 'player': 'static/player (FLV/HLS)',
        'ism3d': 'static/ism3d (3D HDR/scenes)', 'ISM': 'static/ISM (display model assets)',
        'img': 'static/img', 'fonts': 'static/fonts', 'license': 'static/license standalone page',
    },
    'config_files': sorted(os.path.relpath(p, '原项目') for p in glob.glob('原项目/conf/**/*', recursive=True) if os.path.isfile(p)),
    'data_files': sorted(os.path.relpath(p, '原项目') for p in glob.glob('原项目/data/**/*', recursive=True) if os.path.isfile(p)),
    'native_binaries': sorted(os.path.relpath(p, '原项目') for p in glob.glob('原项目/vendorBin/**/*', recursive=True) if os.path.isfile(p)) + sorted(os.path.relpath(p, '原项目') for p in glob.glob('原项目/yolomodels/**/*', recursive=True) if os.path.isfile(p)),
    'runtime_dirs': ['HistoryData/', 'RecordVideo/', 'reportTemplete/', 'upload/', 'record/', 'plugs/', 'data/sessionon', 'data/auth/active.dat', 'data/tpl', 'data/mibs', 'sys_script/demo.go'],
    'integrity_json': integrity,
    'inventory_file': 'contracts/assets_inventory.json',
})

# ---------------- 6. symbol/file maps + coverage ledger ----------------
elf_funcs = json.load(open(f'{C}/elf_functions.json'))['functions']
# Build backend function index by file and declared names
backend_files = sorted(glob.glob('backend/src/**/*.go', recursive=True))
backend_text = {p: open(p, errors='replace').read() for p in backend_files}
backend_basenames = collections.defaultdict(list)
for p in backend_files: backend_basenames[os.path.basename(p)].append(p)

file_map = []; missing_files = []
for orig, info in files_contract.items():
    rel = orig[len('ISMServer/'):] if orig.startswith('ISMServer/') else orig
    target = 'backend/src/' + rel
    exists = os.path.exists(target)
    alt = [] if exists else backend_basenames.get(os.path.basename(orig), [])
    rec = {'original': orig, 'implementation': target if exists else (alt[0] if alt else None),
           'function_count': info.get('function_count', 0), 'line_range': [info.get('min_line'), info.get('max_line')],
           'status': 'present' if exists else ('relocated' if alt else 'missing'), 'verified': False}
    file_map.append(rec)
    if not exists and not alt: missing_files.append(orig)
dump('docs/analysis/file-map.json', {'source': 'contracts/elf_files.json', 'count': len(file_map),
                                      'present': sum(1 for x in file_map if x['status']=='present'),
                                      'missing': missing_files, 'files': file_map})

# function name extraction
def sym_method(sym):
    base = sym.split('/')[-1]
    wrapper = base.endswith('-fm')
    if wrapper:
        base = base[:-3]
    m = re.search(r'\(\*?([A-Za-z0-9_]+)\)\.([A-Za-z0-9_]+)$', base)
    if m:
        return m.group(1), m.group(2), wrapper
    rest = base.rsplit('.', 1)[-1] if '.' in base else base
    return None, rest, wrapper

def is_closure(name):
    return bool(re.match(r'^(func|globfunc|deferwrap|gowrap|itabfunc)\d+', name or ''))

# Global symbol implementation index (receiver-aware) across backend/*.go
global_impl = {}
for p in backend_files:
    if p.endswith('_test.go'):
        continue
    txt = backend_text.get(p, '')
    for m in re.finditer(r'func\s*\(\s*[^)]*?\b\*?([A-Za-z0-9_]+)\s*\)\s*([A-Za-z0-9_]+)\s*\(', txt):
        global_impl.setdefault((m.group(1), m.group(2)), p)
    for m in re.finditer(r'func\s+([A-Za-z0-9_]+)\s*\(', txt):
        global_impl.setdefault((None, m.group(1)), p)

symbol_map = []
found_funcs = 0
business_unverified = 0
for fn in elf_funcs:
    sym = fn['symbol']
    files = fn.get('files') or {}
    orig_file = fn.get('file')
    if not orig_file or orig_file == '<autogenerated>' or not orig_file.startswith('ISMServer/'):
        cand = [k for k in files if k.startswith('ISMServer/')]
        orig_file = cand[0] if cand else (orig_file or '<unknown>')
    recv, name, wrapper = sym_method(sym)
    rel = orig_file[len('ISMServer/'):] if orig_file.startswith('ISMServer/') else orig_file
    target = 'backend/src/' + rel
    found = False
    status = 'missing'
    if is_closure(name):
        status = 'compiler-generated'
    elif os.path.exists(target):
        txt = backend_text.get(target, '')
        if recv:
            pat = r'func\s*\([^)]*\b\*?' + re.escape(recv) + r'\s*\)\s*' + re.escape(name) + r'\b'
        else:
            pat = r'func\s+' + re.escape(name) + r'\b'
        if re.search(pat, txt) or (not recv and re.search(r'\b' + re.escape(name) + r'\s*:=|var\s+' + re.escape(name) + r'\b', txt)):
            found = True
            status = ('wrapper-matched' if wrapper else 'symbol-name-match')
        else:
            status = 'file-present-symbol-unverified'
    elif backend_basenames.get(os.path.basename(orig_file)):
        target = backend_basenames[os.path.basename(orig_file)][0]
        status = 'relocated-file'
    if not found and status != 'compiler-generated':
        impl = global_impl.get((recv, name)) if recv else global_impl.get((None, name))
        if impl:
            target = impl
            status = 'relocated-symbol'
            found = True
        elif not recv:
            # package-level func referenced as value/bound var in file (e.g. init helpers) still may appear in another parsed form
            for p2 in backend_files:
                if target.endswith(os.path.basename(p2)) or p2 == target:
                    continue
    if wrapper and found:
        pass
    if found:
        found_funcs += 1
    elif status not in ('compiler-generated',):
        business_unverified += 1
    symbol_map.append({'symbol': sym, 'receiver': recv, 'name': name,
                       'original_file': orig_file, 'implementation_file': target if os.path.exists(target) or status in ('relocated-file','relocated-symbol') else None,
                       'pkg': fn.get('pkg'), 'line_range': [fn.get('start_line'), fn.get('end_line')],
                       'status': status, 'verified': False})
dump('docs/analysis/symbol-map.json', {
    'source': 'contracts/elf_functions.json (pclntab/DWARF)',
    'total_functions': len(symbol_map), 'name_matched': found_funcs, 'business_unverified': business_unverified,
    'status_counts': dict(collections.Counter(x['status'] for x in symbol_map)),
    'functions': symbol_map,
})

# db table coverage
db = json.load(open(f'{C}/db.json'))
table_cov = [{'table': t['name'], 'implementation_files': t['model_files'], 'columns': t['column_count'],
              'indexes': t['index_count'], 'seed_rows': t['row_count'],
              'status': 'mapped' if t['model_files'] else 'unmapped', 'verified': False} for t in db['tables']]
route_cov = [{'pattern': r['pattern'], 'controller': r['controller'],
              'actions': [a['action'] for a in r['actions']],
              'runtime_status': (r.get('runtime_probe') or {}).get('status'),
              'status': 'contract-extracted', 'verified': bool(r.get('runtime_probe'))} for r in routes_out]
page_cov = [{'router': p['router'], 'path': p['path'], 'chunk': p['chunk'], 'css': p['css'],
             'status': p['verification'], 'evidence_level': p['evidence_level']} for p in ui_pages]
protocol_cov = [{'name': p['name'], 'role': p['role'], 'implementation_files': len(p['implementation_files']),
                 'elf_symbols': p['elf_function_symbols'], 'status': p['verification'], 'verified': False} for p in protocols]
assets = json.load(open(f'{C}/assets_inventory.json'))
dump('docs/analysis/coverage-ledger.json', {
    'source': 'generated by tools/reverse/gen_contracts.py',
    'summary': {
        'elf_own_type_T_symbols': 9557,
        'elf_functions_analyzed': len(symbol_map),
        'elf_pclntab_files': len(file_map),
        'elf_raw_source_paths': len(raw_paths),
        'backend_files_present': sum(1 for x in file_map if x['status']=='present'),
        'backend_files_missing': missing_files,
        'route_count': len(route_cov),
        'routes_with_runtime_probe': sum(1 for x in route_cov if x['runtime_status'] is not None),
        'db_tables': len(table_cov),
        'db_unmapped_tables': [x['table'] for x in table_cov if x['status']=='unmapped'],
        'ui_pages': len(page_cov),
        'ui_pages_with_chunk': sum(1 for x in page_cov if x['chunk']),
        'protocols': len(protocol_cov),
        'assets_files': assets['file_count'],
    },
    'elf_files': file_map,
    'elf_functions': symbol_map,
    'routes': route_cov,
    'db_tables': table_cov,
    'ui_pages': page_cov,
    'protocols': protocol_cov,
    'assets': {'inventory': 'contracts/assets_inventory.json', 'file_count': assets['file_count']},
    'gaps': {
        'missing_source_files': missing_files,
        'unverified_functions': len(symbol_map) - found_funcs, 'business_unverified': business_unverified,
        'unmatched_ui_pages': [x['path'] for x in page_cov if not x['chunk']],
        'note': 'verified=false means symbol/route/page contract exists but full behavioral parity tests are pending (P4-P6).',
    },
})
# verified 三态分级 / gaps 分解 / unmatched_ui_pages 归因：由 enrich 脚本按可核对证据覆写，
# 使 gen_contracts.py 重跑幂等（enrich 是纯函数式覆写，不依赖 ledger 已有状态）。
import subprocess, sys
subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)),
                                             'enrich_coverage_ledger.py')], check=True)
# routes_table.go：由 contracts/routes.json 生成（545 条，包含 / Main）
def go_quote(s):
    return json.dumps(s, ensure_ascii=False)

rt_lines = [
    '// Code generated from contracts/routes.json (ELF ISMServer/routers.init.0). DO NOT EDIT.',
    'package routers',
    '',
    'type routeEntry struct {',
    '\tPath string',
    '\tController string',
    '\tMapping string',
    '}',
    '',
    'var originalRoutes = []routeEntry{',
]
for r in routes_out:
    acts = r.get('actions') or []
    if acts:
        mapping = ';'.join((a.get('http') or '*') + ':' + (a.get('action') or '') for a in acts)
    else:
        mapping = '*:Index'
    rt_lines.append('\t{Path: %s, Controller: %s, Mapping: %s},' % (go_quote(r['path']), go_quote(r['controller']), go_quote(mapping)))
rt_lines.append('}')
rt_lines.append('')
with open('backend/src/routers/routes_table.go', 'w') as f:
    f.write('\n'.join(rt_lines))
print('wrote backend/src/routers/routes_table.go', len(routes_out))
print('DONE contracts')
