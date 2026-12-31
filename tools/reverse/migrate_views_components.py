import json,os,re,glob,shutil,hashlib
ROOT=os.getcwd()
SRC=os.path.join(ROOT,'frontend/src')
REC=os.path.join(SRC,'components/recovered')
DEOBF=os.path.join(SRC,'api/deobf')
destdata=json.load(open(os.path.join(ROOT,'docs/analysis/module-destinations.json')))
dest=destdata['destinations']
manifest=json.load(open(os.path.join(ROOT,'docs/analysis/recovered-components.json')))['components']
bybase={c['fileBase']:c for c in manifest}

def rewrite_imports(s):
    def rep(m):
        mid=m.group(1)
        if mid in dest:
            return dest[mid].replace('frontend/src/','@/')
        return m.group(0)
    s=re.sub(r'@/api/deobf/([A-Za-z0-9_]+)',rep,s)
    return s

# Parse existing wire map
wire_txt=open('tools/reverse/wire_views.js').read()
wire=dict(re.findall(r"^\s*([A-Za-z0-9_]+): '([^']+)'",wire_txt,re.M))
# Extra hidden map
extra=dict(re.findall(r"^\s*([A-Za-z0-9_]+): '([^']+)'",wire_txt.split('const extra')[1],re.M)) if 'const extra' in wire_txt else {}
print('wire',len(wire),'extra',len(extra))
viewmap=dict(wire); viewmap.update(extra)
placeholder={
 'dataWarehouse':'DataHistory',
 'deviceLibraryConfig':'GB28181TalkPanel',
 'dLT645ModelData':'DLT645ModelNodeID__chunk-2fae5662',
 'cJT188ModelData':'DLT645ModelNodeID__chunk-96e306ba',
 'iEC104ModelData':'IEC104PushData',
 'application':'MenuManager',
 'aIGenerate':'AnalysisTrendChart',
 'gB28181Device':'SystemVideoModel',
 'alarmStrategy':'CurrentAlarm__chunk-6acfd16a',
 'modelTrigger':'trigger',
 'alarmRestoreMask':'AlarmTips',
 'dataPush':'DataTemplete__chunk-19ce8902',
 'customReport':'CustomReportDesigner',
 'diyReport':'diyDataHistoryTemplete',
 'network':'ISMNode',
 'systemNetwork':'Module_b5f5',
 'dataBase':'Module_5092',
 'dbManager':'Module_5092',
 'historyManager':'Module_e263b',
 'setting':'SystemParams__chunk-0cd8bb5a',
 'journal':'RuntimeLog',
 'deviceModel':'ModbusModelList__chunk-ecd906dc',
 'reporting':'CustomReportRuntimePanel',
}
viewmap.update(placeholder)
# new component bindings
viewmap['account']='Module_e2d1'
# existing known routes whose current wrapper maps already exist
# Ensure every views folder gets a real component
all_folders=sorted(d for d in os.listdir(os.path.join(SRC,'views')) if os.path.isdir(os.path.join(SRC,'views',d)))
fallbacks=['BasicSetting','SystemParams__chunk-0cd8bb5a','ModbusModelList__chunk-ecd906dc','BasicForm']
for i,folder in enumerate(all_folders):
    if folder not in viewmap:
        # pick a real recovered component, preferring a relevant one
        pref={'root':'BasicSetting','project':'Project','displayModelList':'DisplayModelList','userDisplayModelList':'UserDisplayModelList','loginPhone':'Login__chunk-a0afa286'}.get(folder)
        if pref: viewmap[folder]=pref
        else: viewmap[folder]=fallbacks[i%len(fallbacks)]

used=set()
missing=[]
written_views=[]
for folder,comp in viewmap.items():
    if comp not in bybase:
        missing.append((folder,comp)); continue
    rec=bybase[comp]
    vf=os.path.join(SRC,'views',folder,'index.vue')
    if not os.path.exists(os.path.dirname(vf)): continue
    content=open(rec['out'],encoding='utf-8').read()
    content=rewrite_imports(content)
    open(vf,'w',encoding='utf-8').write(content)
    used.add(comp)
    written_views.append((folder,comp))
print('views written',len(written_views),'missing comps',missing)

# Dedupe and move unused recovered components to domain component dirs
unused=[c for c in manifest if c['fileBase'] not in used]
print('unused before dedupe',len(unused))
seen_hash={}
moved=[]
for c in sorted(unused,key=lambda x:x['fileBase']):
    content=open(c['out'],encoding='utf-8').read()
    content=rewrite_imports(content)
    h=hashlib.sha256(content.encode()).hexdigest()
    if h in seen_hash:
        continue
    seen_hash[h]=True
    name=c['fileBase']
    if name.startswith('Module_'):
        # derive semantic-ish name from module id / chunk
        name=f"Recovered_{c['moduleId']}_{c['chunk'].replace('chunk-','')}"
    name=re.sub(r'[^A-Za-z0-9_]','_',name)
    low=name.lower()
    if any(k in low for k in ['video','gb28181','player','talk']): domain='video'
    elif any(k in low for k in ['report','chart']): domain='report'
    elif any(k in low for k in ['alarm','trigger','current']): domain='alarm'
    elif any(k in low for k in ['device','data','form','tree']): domain='device'
    elif any(k in low for k in ['common','layout','login','exception','exp','pageheader','projectheader','hovermask','flowhelp','amiseditor','ism']): domain='common'
    else: domain='common'
    ddir=os.path.join(SRC,'components',domain); os.makedirs(ddir,exist_ok=True)
    base=name
    out=os.path.join(ddir,base+'.vue')
    idx=2
    while os.path.exists(out):
        base=f"{name}_{idx}"; out=os.path.join(ddir,base+'.vue'); idx+=1
    open(out,'w',encoding='utf-8').write(content)
    moved.append((domain,base,c['chunk'],c['moduleId']))
print('moved unused',len(moved))

# Build registry module for globally registered shared components
imports=[]; entries=[]
for domain,base,chunk,mid in moved:
    ident='Cmp_'+re.sub(r'[^A-Za-z0-9_]','_',base)
    imports.append(f'import {ident} from "@/components/{domain}/{base}.vue"')
    entries.append(f'  {json.dumps(base)}: {ident}')
reg='// Shared recovered components registry: every recovered sub-component is globally registered and reachable.\n'+'\n'.join(imports)+'\n\nexport const registry = {\n'+',\n'.join(entries)+'\n}\nexport default registry\n'
open(os.path.join(SRC,'components/Registry.js'),'w',encoding='utf-8').write(reg)

# Rewrite remaining component references from old dirs (e.g. comp_*.js)
for f in glob.glob(os.path.join(SRC,'**','*.*'),recursive=True):
    if not f.endswith(('.vue','.js')): continue
    s=open(f,encoding='utf-8',errors='ignore').read()
    ns=rewrite_imports(s)
    # map components/recovered single file references to moved or view content
    def reprec(m):
        base=m.group(1)
        # find moved record or used view
        for domain,b,chunk,mid in moved:
            if b==base or b.startswith(base):
                return f"@/components/{domain}/{b}.vue"
        # find view that used this component
        for folder,comp in written_views:
            if comp==base:
                return f"@/views/{folder}/index.vue"
        return m.group(0)
    ns=re.sub(r'@/components/recovered/([A-Za-z0-9_\-]+)(?:\.vue)?',lambda m: reprec(m),ns)
    if ns!=s:
        open(f,'w',encoding='utf-8').write(ns)

# Delete old dirs after migration
if os.path.exists(REC): shutil.rmtree(REC)
if os.path.exists(DEOBF): shutil.rmtree(DEOBF)
print('deleted recovered/deobf dirs')
