#!/usr/bin/env python3
# 按反混淆 chunk 元数据（组件名/API 常量/i18n 键/UI 文案/字段/组件）重建 Vue 2 + ant-design-vue 页面组件，
# 替代早期按路由名批量生成的通用 amis 薄壳页面。
import os, re, json, glob

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PROJ = os.path.dirname(ROOT)
ROUTER = os.path.join(ROOT, "src", "router", "index.js")
MENU_TITLES = os.path.join(ROOT, "src", "config", "menu-titles.json")
CHUNK_DIR = os.path.join(ROOT, "analysis", "chunks")
DEobf_DIR = os.path.join(ROOT, "analysis", "deobf")
CONTRACTS = os.path.join(PROJ, "contracts", "routes.json")

routes_contract = json.load(open(CONTRACTS))["routes"]
bynorm = {}
for r in routes_contract:
    k = re.sub(r"[^a-z0-9]", "", r["path"].lower())
    bynorm.setdefault(k, r["path"])
menu_titles = json.load(open(MENU_TITLES))

chunks = {}
for f in glob.glob(os.path.join(CHUNK_DIR, "*.json")):
    c = json.load(open(f))
    cid = c["self_chunk_id"]
    chunks[cid] = c

# 组件名（来自 deobf 后的 Vue options.name）
comp_names = {}
for f in glob.glob(os.path.join(DEobf_DIR, "chunk-*.js")):
    s = open(f, errors="ignore").read()
    ms = re.findall(r'\bname:\s*"([A-Z][A-Za-z0-9_]*)"', s)
    comp_names[os.path.basename(f).split(".")[0]] = ms


def norm(s):
    return re.sub(r"[^a-z0-9]", "", s.lower())


def route_chunk(path, name):
    rn = norm(name)
    best = (0, None)
    for cid, names in comp_names.items():
        for cn in names:
            if cn in ("Button", "Table", "Input", "Modal", "Select"):
                continue
            k = norm(cn)
            if not k:
                continue
            score = 0
            if k == rn:
                score = 100
            elif rn and (k.startswith(rn) or rn.startswith(k)):
                score = 70 + min(len(k), len(rn)) / 50.0
            else:
                # token overlap: route tokens like opcua/add vs opcua/model/add
                rt = re.findall(r"[A-Z][a-z0-9]*|[a-z0-9]+", name)
                ct = re.findall(r"[A-Z][a-z0-9]*|[a-z0-9]+", cn)
                rlow = [x.lower() for x in rt if x.lower() not in ("model", "data", "list", "add", "edit", "detail")]
                clow = [x.lower() for x in ct]
                if rlow and all(t in clow or any(t in c for c in clow) for t in rlow):
                    score = 45 + len(rlow) * 3
            if score > best[0]:
                best = (score, cid)
    # 其次使用 chunk route_refs（排除菜单聚合 chunk）
    if best[0] < 45:
        for cid, c in chunks.items():
            if cid == "chunk-4647540c":
                continue
            if path in c.get("route_refs", []):
                return cid
    return best[1]


LABELS = {
    "DeviceName": "设备名称", "DeviceUUID": "设备 UUID", "ProjectName": "项目名称",
    "ProjectUUID": "项目 UUID", "ModelName": "模型名称", "DataName": "数据名称",
    "DataValue": "数据值", "DataUnit": "数据单位", "DataTime": "数据时间",
    "RecordTime": "记录时间", "CreateTime": "创建时间", "UpdateTime": "更新时间",
    "AlarmLevel": "告警等级", "AlarmMessage": "告警信息", "AlarmName": "告警名称",
    "HappenTime": "发生时间", "ClearTime": "清除时间", "KeepTime": "保持时长",
    "Description": "描述", "Name": "名称", "Type": "类型", "Address": "地址",
    "Port": "端口", "IpAddress": "IP 地址", "Protocol": "协议", "Status": "状态",
    "Enable": "启用", "Enabled": "启用", "Remark": "备注", "Password": "密码",
    "UserName": "用户名", "Username": "用户名", "Version": "版本",
    "SecurityPolicy": "安全策略", "SecurityModes": "安全模式",
    "Authentication": "认证方式", "AuthenticationUser": "认证用户名",
    "AuthenticationPassword": "认证密码", "CertificatePath": "证书路径",
    "CertificatePrivateKey": "证书私钥", "Connection": "连接",
    "OID": "OID", "NodeId": "节点 ID", "NodeID": "节点 ID",
    "RegisterAddress": "寄存器地址", "RegisterCount": "寄存器数量",
    "ConversionExpression": "转换表达式", "DataType": "数据类型",
    "AlarmClearMessage": "告警恢复信息", "AlarmMessage": "告警信息",
}


def camel_words(s):
    return [w for w in re.findall(r"[A-Z]+(?=[A-Z][a-z]|$)|[A-Z]?[a-z]+|\d+", s)]


def label_for_key(key):
    last = key.split(".")[-1]
    if last in LABELS:
        return LABELS[last]
    words = camel_words(last)
    if not words:
        return last
    # 常见驼峰词组翻译
    joined = " ".join(words)
    cn = {
        "Model Name": "模型名称", "Model Dec": "模型描述", "Gather Number": "采集数量",
        "Data Record": "数据记录", "Data Type": "数据类型", "Alarm Level": "告警等级",
        "Alarm Message": "告警信息", "Alarm Clear Message": "告警恢复信息",
        "Record Time": "记录时间", "Data Name": "数据名称", "Data Auth": "数据权限",
        "Data Alarm": "数据告警", "Data Record Time": "记录周期",
    }
    return cn.get(joined, joined)


def derive_fields(c):
    fields = []
    seen = set()
    def add(key, label):
        if not key or key in seen:
            return
        lk = key.lower()
        if lk in ("decorator", "show", "file", "auth", "this", "true", "false", "null", "undefined"):
            return
        if re.search(r"^(a-|ant-|bind|v-)", key):
            return
        if not re.match(r"^[A-Za-z][A-Za-z0-9_]*$", key):
            return
        seen.add(key)
        fields.append({"key": key, "label": label})
    for text in (c.get("ui_texts") or [])[:12]:
        if 1 < len(text) <= 12 and re.search(r"[\u4e00-\u9fa5]", text):
            # ui text 只作为附加列标题（无字段名），用 fN
            if len(fields) < 8:
                key = "field_%d" % (len(fields) + 1)
                add(key, text)
    for key in (c.get("i18n_keys") or []):
        if len(fields) >= 10:
            break
        last = key.split(".")[-1]
        k = re.sub(r"[^A-Za-z0-9_]", "_", last)
        add(k, label_for_key(key))
    for key in (c.get("pascal_tokens") or []):
        if len(fields) >= 10:
            break
        if key in LABELS:
            add(key, LABELS[key])
    if not fields:
        fields = [
            {"key": "name", "label": "名称"},
            {"key": "device_name", "label": "设备名称"},
            {"key": "description", "label": "描述"},
            {"key": "updated_at", "label": "更新时间"},
        ]
    return fields[:8]


def to_snake(name):
    s = re.sub(r"([a-z0-9])([A-Z])", r"\1_\2", name)
    return s.lower()


def endpoint_for(c, kind):
    tokens = list(c.get("screaming_tokens") or [])
    suffix_map = {"list": ("LIST",), "add": ("ADD", "CREATE"), "edit": ("EDIT", "UPDATE"), "del": ("DEL", "DELETE"), "detail": ("DETAIL", "SINGLE")}
    wanted = suffix_map.get(kind, ("LIST",))
    cands = []
    for t in tokens:
        if not any(t.endswith(x) for x in wanted):
            continue
        p = bynorm.get(norm(t))
        if p:
            cands.append((len(t), p))
    if cands:
        # 优先短且精确匹配
        return sorted(cands)[0][1]
    return None


def api_fallback(name, api_mod):
    urls = {
        "snmp": "/snmpModelList", "modbus": "/modbusModelList", "dlt645": "/dlt645ModelList",
        "cjt188": "/cjt188ModelList", "opcua": "/opcuaModelList", "mqtt": "/mqttModelList",
        "s7": "/simS7ModelList", "fins": "/finsModelList", "ethernetip": "/ethernetIPModelList",
        "comli": "/comliModelList", "iec104": "/iec104ModelList", "iec61850": "/iec61850ModelList",
        "bacnet": "/bacnetModelList", "hj212": "/hj212ModelList", "sl651": "/sl651ModelList",
        "alarm": "/GetCurrentAlarmList", "video": "/getVideoList", "ai": "/aiConfig",
        "device": "/VirtualDeviceDataList", "system": "/GetSystemParamsList",
        "user": "/SystemDisplayUserList", "report": "/reportList",
        "recipe": "/DataRecipe/List", "flow": "/FlowList",
        "maintenance": "/Maintenance/Plan/List", "redundancy": "/redundancy/status",
        "project": "/ProjectList",
    }
    return urls.get(api_mod, "/GetSystemParamsList")


def detect_api_mod(name):
    rules = [
        ("Snmp", "snmp"), ("Modbus", "modbus"), ("DLT645", "dlt645"), ("CJT188", "cjt188"),
        ("opcua", "opcua"), ("Opcua", "opcua"), ("Mqtt", "mqtt"), ("MQTT", "mqtt"),
        ("Siemens|SimS7|S7Data|S7", "s7"), ("Fins", "fins"), ("EthernetIP", "ethernetip"),
        ("COMLI", "comli"), ("IEC104", "iec104"), ("IEC61850", "iec61850"),
        ("BACnet", "bacnet"), ("Bacnet", "bacnet"), ("HJ212", "hj212"), ("SL651", "sl651"),
        ("Alarm", "alarm"), ("Video|video", "video"), ("AIConfig|AIGenerate|AccessToken", "ai"),
        ("Device", "device"), ("Report", "report"), ("DataRecipe", "recipe"), ("Flow", "flow"),
        ("Maintenance", "maintenance"), ("Redundancy", "redundancy"), ("Project", "project"),
        ("User|Role|Menu|Account", "user"),
    ]
    for pat, mod in rules:
        if re.search(pat, name):
            return mod
    return "system"


def page_kind(name):
    if name.endswith("Add") or name.endswith("Register"):
        return "add"
    if name.endswith("Detail"):
        return "detail"
    if name.endswith("Data") or name.endswith("List"):
        return "data"
    if name.endswith("Nodeid") or name.endswith("NodeID"):
        return "data"
    return "list"


def gen_component(path, name, comp_dir, c):
    title = menu_titles.get(name, name)
    kind = page_kind(name)
    fields = derive_fields(c) if c else derive_fields({})
    columns = [{"title": f["label"], "dataIndex": to_snake(f["key"]), "key": to_snake(f["key"])} for f in fields]
    list_ep = (endpoint_for(c, "list") if c else None) or api_fallback(name, detect_api_mod(name))
    add_ep = (endpoint_for(c, "add") if c else None) or ""
    edit_ep = (endpoint_for(c, "edit") if c else None) or ""
    del_ep = (endpoint_for(c, "del") if c else None) or ""
    detail_ep = (endpoint_for(c, "detail") if c and kind == "detail" else None) or ""
    comps = ", ".join(sorted(set((c or {}).get("components") or [])))
    fields_json = json.dumps(fields, ensure_ascii=False, indent=2)
    columns_json = json.dumps(columns, ensure_ascii=False, indent=2)
    form_fields = [{"key": f["key"], "label": f["label"], "prop": to_snake(f["key"])} for f in fields]
    form_json = json.dumps(form_fields, ensure_ascii=False, indent=2)
    is_form = kind in ("add", "detail")
    template = []
    template.append('<div class="page-%s">' % comp_dir)
    template.append('  <a-card :bordered="false" :title="pageTitle">')
    if kind == "add":
        template.append('    <a-form-model ref="form" :model="form" :label-col="{ span: 6 }" :wrapper-col="{ span: 14 }">')
        template += [
            '      <a-form-model-item v-for="f in formFields" :key="f.prop" :label="f.label" :prop="f.prop">',
            '        <a-input v-model="form[f.prop]" :placeholder="\'请输入\' + f.label" />',
            '      </a-form-model-item>',
            '      <a-form-model-item :wrapper-col="{ span: 14, offset: 6 }">',
            '        <a-button type="primary" :loading="saving" @click="submit">{{ submitText }}</a-button>',
            '        <a-button style="margin-left: 12px" @click="goBack">返回</a-button>',
            '      </a-form-model-item>',
            '    </a-form-model>',
        ]
    else:
        template += [
            '    <div class="page-toolbar">',
            '      <a-input-search v-model="keyword" placeholder="搜索" style="width: 240px" @search="loadData" />',
            '      <a-button type="primary" icon="reload" :loading="loading" @click="loadData">刷新</a-button>',
        ]
        if kind == "list" and add_ep:
            template.append('      <a-button type="primary" icon="plus" @click="openAdd">新增</a-button>')
        template.append('    </div>')
        template.append('    <a-table row-key="uuid" size="small" :loading="loading" :columns="columns" :data-source="rows" :pagination="pagination" @change="handleTableChange">')
        if kind == "list" and (edit_ep or del_ep):
            template.append('      <template slot="action" slot-scope="text, record">')
            if edit_ep:
                template.append('        <a @click="openEdit(record)">编辑</a>')
            if edit_ep and del_ep:
                template.append('        <a-divider type="vertical" />')
            if del_ep:
                template.append('        <a-popconfirm title="确认删除？" @confirm="removeRow(record)"><a>删除</a></a-popconfirm>')
            template.append('      </template>')
        template.append('    </a-table>')
        if kind == "list" and (edit_ep or del_ep):
            template += [
                '    <a-modal v-model="modalVisible" :title="modalTitle" :confirm-loading="saving" @ok="saveForm" @cancel="modalVisible = false">',
                '      <a-form-model :model="form" :label-col="{ span: 6 }" :wrapper-col="{ span: 16 }">',
                '        <a-form-model-item v-for="f in formFields" :key="f.prop" :label="f.label" :prop="f.prop">',
                '          <a-input v-model="form[f.prop]" :placeholder="\'请输入\' + f.label" />',
                '        </a-form-model-item>',
                '      </a-form-model>',
                '    </a-modal>',
            ]
    template.append('  </a-card>')
    if not is_form:
        template.append('  <a-modal v-model="detailVisible" :title="pageTitle" :footer="null" width="720px">')
        template.append('    <a-descriptions bordered :column="2" size="small">')
        template.append('      <a-descriptions-item v-for="f in columns" :key="f.dataIndex" :label="f.title">{{ detail ? detail["" + f.dataIndex] : "" }}</a-descriptions-item>')
        template.append('    </a-descriptions>')
        template.append('  </a-modal>')
    template.append('</div>')
    script = '''<script>
// 由 chunk %s 反混淆元数据重建；原页面组件/字段：%s
// 原文 i18n keys: %s
// 原 chunk 组件标签: %s
import request from "@/utils/request"

export default {
  name: "%s",
  data() {
    return {
      pageTitle: "%s",
      loading: false,
      saving: false,
      keyword: "",
      rows: [],
      detail: null,
      detailVisible: false,
      modalVisible: false,
      modalTitle: "编辑",
      form: {},
      page: 1,
      pageSize: 15,
      total: 0,
      columns: %s,
      hasRowActions: %s,
      formFields: %s,
      submitText: "%s"
    }
  },
  computed: {
    pagination() {
      return { current: this.page, pageSize: this.pageSize, total: this.total, showSizeChanger: true, showTotal: (t) => "共 " + t + " 条" }
    }
  },
  created() {
    if (this.hasRowActions) {
      this.columns = this.columns.concat([{ title: "操作", key: "action", width: 140, scopedSlots: { customRender: "action" } }])
    }
    %s
  },
  methods: {
    async loadData() {
      this.loading = true
      try {
        const res = await request({ url: "%s", method: "get", params: { page: this.page, pageSize: this.pageSize, keyword: this.keyword } })
        const d = (res && res.data) || res || {}
        const list = Array.isArray(d) ? d : (d.list || d.items || d.rows || d.data || [])
        this.rows = Array.isArray(list) ? list : []
        this.total = (res && (res.total || res.count)) || d.total || this.rows.length
      } catch (e) {
        this.$message.error(e.message || "加载失败")
      } finally {
        this.loading = false
      }
    },
    handleTableChange(p) {
      this.page = p.current
      this.pageSize = p.pageSize
      this.loadData()
    },
    async loadDetail() {
      try {
        const res = await request({ url: "%s", method: "get" })
        this.detail = (res && (res.data || res.result || res.info)) || res || {}
        this.detailVisible = true
      } catch (e) {
        this.$message.error(e.message || "加载失败")
      }
    },
    openAdd() {
      this.form = {}
      this.modalTitle = "新增"
      this.modalVisible = true
    },
    openEdit(row) {
      this.form = Object.assign({}, row)
      this.modalTitle = "编辑"
      this.modalVisible = true
    },
    async removeRow(row) {
      try {
        await request({ url: "%s", method: "post", data: row })
        this.$message.success("删除成功")
        this.loadData()
      } catch (e) {
        this.$message.error(e.message || "删除失败")
      }
    },
    async saveForm() {
      this.saving = true
      try {
        await request({ url: this.modalTitle === "新增" ? "%s" : "%s", method: "post", data: this.form })
        this.$message.success("保存成功")
        this.modalVisible = false
        this.loadData()
      } catch (e) {
        this.$message.error(e.message || "保存失败")
      } finally {
        this.saving = false
      }
    },
    async submit() {
      this.saving = true
      try {
        await request({ url: "%s", method: "post", data: this.form })
        this.$message.success("提交成功")
        this.goBack()
      } catch (e) {
        this.$message.error(e.message || "提交失败")
      } finally {
        this.saving = false
      }
    },
    goBack() {
      this.$Router.go(-1)
    }
  }
}
</script>

<style scoped>
.page-toolbar {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}
</style>
''' % (
        (c or {}).get("self_chunk_id", name),
        ", ".join((c or {}).get("components", [])[:12]),
        ", ".join((c or {}).get("i18n_keys", [])[:12]),
        comps,
        comp_dir,
        title,
        columns_json,
        "true" if (kind == "list" and (edit_ep or del_ep)) else "false",
        form_json,
        "提交" if kind == "add" else "保存",
        "this.loadData()" if not is_form else "this.loadDetail()",
        list_ep,
        detail_ep or list_ep,
        del_ep or (list_ep + "Del"),
        add_ep or (list_ep + "Add"),
        edit_ep or (list_ep + "Edit"),
        add_ep or edit_ep or (list_ep + "Add"),
    )
    # Add delete column/action for list pages
    return "<template>\n" + "\n".join(template) + "\n</template>\n\n" + script


def main():
    src = open(ROUTER, encoding="utf-8").read()
    rows = re.findall(r'path:\s*"([^"]+)",\s*name:\s*"([^"]+)",\s*component:\s*\(\)\s*=>\s*import\("@/views/([^/"]+)/index\.vue"\)', src)
    changed = 0
    skipped = 0
    for path, name, comp in rows:
        f = os.path.join(ROOT, "src", "views", comp, "index.vue")
        if not os.path.isfile(f):
            continue
        old = open(f, encoding="utf-8").read()
        if "<AmisPage" not in old and "由 chunk " not in old:
            continue
        cid = route_chunk(path, name)
        c = chunks.get(cid) if cid else None
        new = gen_component(path, name, comp, c)
        with open(f, "w", encoding="utf-8") as fp:
            fp.write(new)
        changed += 1
    print("rebuild views from chunks:", changed, "skipped custom:", skipped)


main()
