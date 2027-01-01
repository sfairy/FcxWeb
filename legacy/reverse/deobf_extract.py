#!/usr/bin/env python3
# -*- coding: utf-8 -*-
r"""
反混淆 + amis/UI 结构提取工具（分析用，非业务代码）。

原项目前端产物是 vue-antd-admin 壳 + amis 低代码，js/ 下的 chunk 被
javascript-obfuscator 处理过：字符串数组索引化 + \xNN / \uNNNN 转义。

关键结构（实测）：
  - `app.*.js` / `vendor.*.js` 入口产物缺失，只有 149 个 `chunk-*.js.gz`。
    因此 chunk 内不保留完整 i18n 语言包（全部 chunk 合计只有 ~220 个 $t key）。
  - 每个 chunk 的字符串数组首元素是自述的 `'chunk-<8hex>'`，
    与 `css/chunk-<8hex>.*.css` 一一配对 —— 这是唯一可靠的 chunk→CSS join。
  - 路由表（125 条 `/Xxx/Yyy` 路径）集中在 `chunk-4647540c`，
    页面 chunk 里出现的路由字符串是**面包屑/跳转目标**，不表示归属。
    所以「路由名出现在 chunk」只能作为弱信号，需配合唯一性求解。

本脚本对每个 chunk：
  1) gzip 解压
  2) 反转义（\xNN / \uNNNN / 常见转义，两轮）
  3) 提取：中文字符串、amis schema 线索（type/name/label/api/actionType）、
     API 路径、i18n key、路由名标记
  4) 按自述 chunk-id 关联 CSS，统计选择器数量与特征类名
产出：
  analysis/chunks/<chunk>.json   逐 chunk 明细（中间产物）
  analysis/page_baseline.json    页面级基准（汇总产物）
"""
import gzip
import json
import os
import re
import sys
from collections import Counter, OrderedDict, defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
REPO = os.path.dirname(ROOT)
STATIC = os.path.join(REPO, "原项目", "static")
JS_DIR = os.path.join(STATIC, "js")
CSS_DIR = os.path.join(STATIC, "css")
MENU = os.path.join(REPO, "原项目", "conf", "MenuConfig.json")
OUT_DIR = os.path.join(HERE, "chunks")
TMP = "/tmp/chunks"

# 路由表所在的「壳 chunk」（含全部菜单路径），不参与页面归属竞争
SHELL_CHUNK_HINT = "chunk-4647540c"

# ---------------------------------------------------------------- 反转义

_ESC_RE = re.compile(r"\\(?:x([0-9a-fA-F]{2})|u([0-9a-fA-F]{4})|.)", re.S)
_SIMPLE = {
    "n": "\n", "r": "\r", "t": "\t", "b": "\b", "f": "\f",
    "0": "\0", "\\": "\\", "'": "'", '"': '"', "`": "`",
}


def unescape(text):
    r"""把 JS 字符串字面量里的 \xNN / \uNNNN / 常见转义还原成明文。"""

    def repl(m):
        if m.group(1):
            return chr(int(m.group(1), 16))
        if m.group(2):
            cp = int(m.group(2), 16)
            return chr(cp) if 0x20 <= cp or cp in (0x0A, 0x09) else ""
        ch = m.group(0)[1:]
        return _SIMPLE.get(ch, ch)

    try:
        return _ESC_RE.sub(repl, text)
    except Exception:
        return text


def decode_chunk(raw):
    """解压后的源码整体反转义。数组元素存在双重转义，故做两轮。"""
    plain = unescape(raw)
    plain2 = unescape(plain)
    return plain2 if plain2.count("\\x") < plain.count("\\x") else plain


# ---------------------------------------------------------------- 提取

CJK_RE = re.compile(
    r"[\u4e00-\u9fff][\u4e00-\u9fff\u3000-\u303f\uff00-\uffef0-9A-Za-z\s、，。：/（）()\-—+%.]*"
)
# 纯中文短 token（无 ASCII 尾随），用于唯一性匹配 —— 中文文案是最强的页面对齐证据
CJK_PURE_RE = re.compile(r"[\u4e00-\u9fff]{2,12}")
API_RE = re.compile(r"['\"`](/(?:v[0-9]+|api)/[A-Za-z0-9_\-/{}.]+)['\"`]")
API_LOOSE_RE = re.compile(r"(/v[0-9]+/[A-Za-z0-9_\-/{}]+)")
I18N_RE = re.compile(r"\$?\$?t\(\s*['\"]([A-Za-z][A-Za-z0-9_]*(?:\.[A-Za-z0-9_]+)+)['\"]")
# chunk 内部出现的 i18n 命名空间前缀（$t('ns.key') 里的 ns）—— 页面身份的最强标记，
# 因为每个页面的文案 key 都集中在自己 chunk 的字符串数组里。
NS_RE = re.compile(r"'([a-zA-Z][A-Za-z0-9]*)\.([A-Za-z][A-Za-z0-9_.]{2,})'")
ROUTE_STR_RE = re.compile(r"['\"](/[A-Z][A-Za-z0-9_]*(?:/[A-Z][A-Za-z0-9_]*)*)['\"]")
NAME_RE = re.compile(r"['\"]name['\"]\s*:\s*['\"]([A-Za-z][A-Za-z0-9_\-]{2,})['\"]")
LABEL_RE = re.compile(r"['\"](?:label|title)['\"]\s*:\s*['\"]([^'\"]{1,60})['\"]")
TYPE_RE = re.compile(r"['\"]type['\"]\s*:\s*['\"]([a-zA-Z\-]+)['\"]")
ACTION_RE = re.compile(r"['\"]actionType['\"]\s*:\s*['\"]([a-zA-Z\-]+)['\"]")
CHUNK_ID_RE = re.compile(r"'(chunk-[0-9a-f]{8})'")
PASCAL_RE = re.compile(r"['\"]([A-Z][a-z0-9]+(?:[A-Z][a-z0-9]+){1,4})['\"]")

AMIS_TYPES = {
    "crud", "service", "form", "page", "dialog", "drawer", "table", "wizard",
    "tabs", "tab", "card", "grid", "flex", "field", "input-text", "input-number",
    "select", "input-date", "input-date-range", "input-rich-text", "input-tree",
    "picker", "switch", "radios", "checkboxes", "textarea", "input-city",
    "container", "buttongroup", "button-toolbar", "operation", "tpl", "raw",
    "property", "mapping", "each", "autoscroll", "spacer", "icon", "badge",
    "anchor", "nav", "chrono", "charts", "chart", "list", "cards", "searchbox",
    "combo", "condition-builder", "editor", "excel", "grid2d", "drop-down-btn",
    "audio", "video", "image", "button", "submit", "reset", "actions",
    "form-item", "control", "plaintext", "progress", "color", "input-range",
    "input-rating", "input-file", "input-box", "tag", "alert", "panel",
    "wrapper", "pagination", "crud2", "formule", "custom",
}

# vue-antd-admin 里 a-xxx / antd 组件与 amis 组件都是「布局复杂度」证据
UI_COMPONENT_RE = re.compile(r"['\"](a-[a-z\-]+|cxd-[A-Za-z]+)['\"]")

CSS_FEATURES = OrderedDict([
    ("表格/CRUD", r"am-|amis-|ant-table|\.table|table-|cxd-Table|crud"),
    ("表单", r"ant-form|\.form|form-item|form-|cxd-Form|has-feedback"),
    ("卡片/面板", r"ant-card|\.card|panel|cxd-Card|box-|\.box\b"),
    ("树/树形", r"ant-tree|\.tree|tree-|cxd-Tree"),
    ("弹窗/抽屉", r"ant-modal|ant-drawer|\.modal|\.dialog|\.drawer|cxd-Modal"),
    ("标签页", r"ant-tabs|\.tabs|tab-|cxd-Tabs"),
    ("图表", r"echarts|chart|\.graph|canvas"),
    ("网格/布局", r"ant-row|ant-col|\.row|\.col\b|flex|grid|layout"),
    ("描述列表", r"ant-descriptions|descriptions|\.detail|detail-"),
    ("搜索/筛选", r"ant-picker|\.search|\.filter|query|ant-select"),
])


def extract_js(plain, self_chunk_id=None):
    """从反转义后的源码里抽取 UI/amis/API 线索。"""
    res = {}

    seen = set()
    texts = []
    for m in CJK_RE.finditer(plain):
        t = m.group(0).strip()
        if len(t) < 2 or t in seen:
            continue
        seen.add(t)
        texts.append(t)
    # 纯中文 token 全集（含未跟 ASCII 的）
    pure = sorted({t for t in CJK_PURE_RE.findall(plain)})
    res["ui_texts"] = texts
    res["cjk_pure"] = pure
    res["cjk_token_set"] = sorted(seen | set(pure))

    tcount = Counter(TYPE_RE.findall(plain))
    res["amis_types"] = sorted({t.lower() for t in tcount if t.lower() in AMIS_TYPES})
    res["action_types"] = sorted(set(ACTION_RE.findall(plain)))

    fields, seenf = [], set()
    for m in NAME_RE.finditer(plain):
        if m.group(1) not in seenf:
            seenf.add(m.group(1))
            fields.append(m.group(1))
    res["field_names"] = fields[:200]

    labels, seenl = [], set()
    for m in LABEL_RE.finditer(plain):
        v = m.group(1).strip()
        if v and v not in seenl:
            seenl.add(v)
            labels.append(v)
    res["labels"] = labels[:200]

    res["i18n_keys"] = sorted(set(I18N_RE.findall(plain)))
    ns = Counter(n for n, _ in NS_RE.findall(plain))
    res["i18n_ns"] = sorted(ns.items(), key=lambda x: -x[1])[:40]
    res["pascal_tokens"] = sorted(set(PASCAL_RE.findall(plain)))
    res["screaming_tokens"] = sorted(set(re.findall(r"'([A-Z][A-Z0-9]{4,})'", plain)))

    apis = set(API_RE.findall(plain)) | set(API_LOOSE_RE.findall(plain))
    res["apis"] = sorted(a for a in apis if len(a) > 3)

    res["route_refs"] = sorted(set(ROUTE_STR_RE.findall(plain)))
    res["components"] = sorted(set(UI_COMPONENT_RE.findall(plain)))
    res["self_chunk_id"] = self_chunk_id
    res["plain_len"] = len(plain)
    return res


# ---------------------------------------------------------------- CSS

SEL_STRIP = re.compile(r"/\*.*?\*/", re.S)


def extract_css(text):
    text = SEL_STRIP.sub("", text)
    sels = [p.strip().replace("\n", " ") for p in re.split(r"\{", text)[:-1]]
    sels = [s for s in sels if re.search(r"[.#a-zA-Z]", s)]
    classes = set(re.findall(r"\.([A-Za-z_][\w\-]*)", text))
    ids = set(re.findall(r"#([A-Za-z_][\w\-]*)", text))

    feats = {}
    for name, pat in CSS_FEATURES.items():
        rx = re.compile(pat)
        n = sum(1 for c in classes if rx.search(c))
        if n:
            feats[name] = n
    return {
        "selector_count": len(sels),
        "class_count": len(classes),
        "id_count": len(ids),
        "bytes": len(text),
        "feature_hits": feats,
        "top_classes": sorted(classes)[:120],
    }


# ---------------------------------------------------------------- 映射

def flatten_menu(node, out, depth=0, parent=None):
    r = node.get("router")
    if r:
        out.append({"router": r, "depth": depth, "parent": parent})
    for c in node.get("children", []) or []:
        flatten_menu(c, out, depth + 1, r)


def match_score(page_router, chunk):
    """页面路由名 vs chunk 的匹配打分。

    证据强度递减：
      1. 路由名（叶子）出现在 chunk 的 route_refs（面包屑/跳转）  强
      2. 页面驼峰名以整段 PascalCase token 出现在 chunk          中
      3. i18n key 前缀等于页面名（驼峰/小写）                     中
      4. 页面名的分词出现在 i18n key 里                            弱
    唯一性由调用方用「全局最优一对一指派」保证。
    """
    leaf = page_router.rsplit("/", 1)[-1]
    low = leaf.lower()
    ev, score = [], 0.0

    refs = chunk.get("route_refs") or []
    for r in refs:
        if r.rsplit("/", 1)[-1] == leaf:
            score += 40
            ev.append("route_ref:%s" % r)
            break

    # 页面名的驼峰/下划线变体是否作为整段 token 出现
    variants = {leaf, low, low[0].upper() + low[1:]}
    if variants & set(chunk.get("pascal_tokens") or []):
        score += 25
        ev.append("pascal:%s" % sorted(variants & set(chunk["pascal_tokens"]))[0])

    keys = chunk.get("i18n_keys") or []
    hit = 0
    for k in keys:
        first = k.split(".")[0]
        if first.lower() == low or first in variants:
            hit += 1
    if hit:
        score += min(20.0, hit * 4.0)
        ev.append("i18n_ns x%d" % hit)

    # 分词弱证据：把 CamelCase 拆词，要求全部命中 i18n key
    words = re.findall(r"[A-Z]?[a-z0-9]+|[A-Z]+", leaf)
    if len(words) >= 2:
        kblob = "\n".join(keys).lower()
        if all(w.lower() in kblob for w in words):
            score += 8
            ev.append("i18n_words")

    return round(score, 2), ev[:6]


def build_unique_cjk_owner(chunks):
    """统计每个纯中文 token 出现在哪些 chunk。

    只有 1 个 chunk 含某中文 token 时，该 token 就是那个 chunk 的「专属文案」，
    是页面归属的强证据（页面文案不会跨 chunk 复制）。
    """
    occ = defaultdict(list)
    for f, c in chunks.items():
        if c["is_shell"]:
            continue
        for t in set(c.get("cjk_pure") or []):
            occ[t].append(f)
    owner = {t: v[0] for t, v in occ.items() if len(v) == 1}
    return occ, owner


def cjk_affinity(page_router, owner, chunks):
    """用页面名反查其专属中文文案所在的 chunk。

    MenuConfig 只有路由名（无中文标题），app.js 语言包缺失，因此无法直接
    拿到页面中文名。改用「协议/领域关键字」把路由名映射到一组中文词，
    再在专属 token 里找 owner chunk。
    """
    words = DOMAIN_KEYWORDS.get(page_router)
    if not words:
        return None
    tally = Counter()
    for f, t in owner.items():
        if any(w in t for w in words):
            tally[f] += 1
    if not tally:
        return None
    f, n = tally.most_common(1)[0]
    return f, n


# 路由名 -> 领域中文关键字（用于反查专属文案所在 chunk）。仅用于强特征协议/模块词。
DOMAIN_KEYWORDS = {
    "SnmpModel": ["SNMP", "团体字", "OID"],
    "SnmpAdd": ["团体字", "OID", "轮询"],
    "SnmpDetail": ["SNMP", "OID"],
    "ModbusModel": ["Modbus", "寄存器", "从站"],
    "ModbusAdd": ["寄存器", "从站", "波特率"],
    "ModbusRegister": ["寄存器", "地址", "功能码"],
    "ModbusDetail": ["寄存器", "从站"],
    "DLT645Model": ["645", "波特率", "地址"],
    "DLT645ModelAdd": ["645", "波特率"],
    "DLT645ModelData": ["645"],
    "DLT645ModelDetail": ["645"],
    "CJT188Model": ["188", "水表", "波特率"],
    "CJT188ModelAdd": ["188", "水表"],
    "CJT188ModelData": ["188"],
    "CJT188ModelDetail": ["188"],
    "OPCUAModel": ["OPC", "安全策略", "端点"],
    "OpcuaAdd": ["OPC", "安全策略", "证书"],
    "OpcuaNodeid": ["OPC", "节点"],
    "OpcuaDetail": ["OPC"],
    "MqttModel": ["MQTT", "主题", "订阅", "发布"],
    "MqttAdd": ["MQTT", "主题", "订阅", "发布"],
    "MqttNodeid": ["MQTT", "主题"],
    "MqttDetail": ["MQTT"],
    "SiemensS7Model": ["S7", "西门子", "机架"],
    "SimS7Add": ["S7", "机架", "插槽"],
    "S7DataList": ["S7", "西门子"],
    "SimS7Detail": ["S7"],
    "FinsModel": ["FINS", "欧姆龙"],
    "FinsModelAdd": ["FINS", "欧姆龙"],
    "FinsModelData": ["FINS"],
    "FinsModelDetail": ["FINS"],
    "EthernetIPModel": ["EtherNet", "以太网"],
    "EthernetIPModelAdd": ["EtherNet"],
    "EthernetIPModelData": ["EtherNet"],
    "EthernetIPModelDetail": ["EtherNet"],
    "COMLIModel": ["串口", "校验位", "数据位"],
    "COMLIModelAdd": ["串口", "校验位", "数据位"],
    "COMLIModelData": ["串口"],
    "COMLIModelDetail": ["串口"],
    "IEC104Model": ["104", "公共地址", "品质"],
    "IEC104ModelAdd": ["104", "公共地址"],
    "IEC104ModelData": ["104"],
    "IEC104ModelDetail": ["104"],
    "IEC104TempleteData": ["104", "模板"],
    "IEC61850Model": ["61850", "逻辑设备"],
    "IEC61850Add": ["61850", "逻辑设备"],
    "IEC61850Nodeid": ["61850"],
    "IEC61850Detail": ["61850"],
    "BACnetModel": ["BACnet", "实例"],
    "BACnetAdd": ["BACnet", "实例"],
    "BACnetNodeid": ["BACnet"],
    "BACnetDetail": ["BACnet"],
    "RestFulModel": ["RestFul", "请求", "响应"],
    "RestFulData": ["RestFul"],
    "HJ212Model": ["HJ212", "污染物", "因子"],
    "HJ212Add": ["HJ212", "污染物"],
    "HJ212Nodeid": ["HJ212"],
    "HJ212Detail": ["HJ212"],
    "SL651Model": ["651", "水文", "遥测站"],
    "SL651ModelAdd": ["651", "遥测站"],
    "SL651ModelData": ["651"],
    "SL651ModelDetail": ["651"],
    "VirtualDevice": ["虚拟设备", "虚拟"],
    "VirtualDeviceData": ["虚拟设备"],
    "DeviceCustomData": ["自定义", "自定义数据"],
    "StaticDataAdd": ["静态数据", "静态"],
    "StaticDataDetail": ["静态数据"],
    "Application": ["应用"],
    "DigitalTwin": ["数字孪生", "孪生", "组态", "图元"],
    "DataWarehouse": ["数据仓库", "仓库"],
    "DataPush": ["推送", "寻址"],
    "DataTemplete": ["数据模板", "模板"],
    "ModbusTempleteData": ["模板", "寄存器"],
    "DataInterface": ["接口"],
    "RealTimeAlarm": ["实时告警", "告警"],
    "AlarmStrategy": ["告警策略", "策略"],
    "ModelTrigger": ["触发"],
    "AlarmRestoreMask": ["屏蔽", "恢复"],
    "TaskPlan": ["任务", "定时", "执行计划"],
    "DataRecipe": ["配方"],
    "DataHistory": ["历史数据", "历史"],
    "DataHistoryReport": ["历史", "报表"],
    "SqlReportTemplate": ["SQL", "报表", "模板"],
    "AlarmHistory": ["告警历史", "历史告警"],
    "DiyReport": ["自定义报表", "报表"],
    "DiyReportTemplete": ["报表", "模板"],
    "ReportTempleteContent": ["报表", "内容"],
    "CustomReportDesigner": ["报表", "设计"],
    "CustomReportPreview": ["报表", "预览"],
    "Maintenance": ["维护", "工单"],
    "MaintenanceWorkOrder": ["工单"],
    "MaintenanceMyWorkOrder": ["工单", "我的"],
    "MaintenanceDeviceArchive": ["设备", "档案", "台账"],
    "SystemNetwork": ["网关", "子网掩码", "网口"],
    "ISMNetwork": ["网络", "节点"],
    "Redundancy": ["冗余"],
    "DataBase": ["数据库"],
    "DbManager": ["数据库", "库"],
    "HistoryManager": ["历史库", "历史"],
    "Setting": ["设置"],
    "RoleManager": ["角色", "权限"],
    "AlarmTipsSetting": ["告警", "提示", "通知"],
    "AIConfig": ["模型", "AI", "智能"],
    "Journal": ["日志"],
    "RuntimeJournal": ["运行日志", "日志"],
    "OperationJournal": ["操作日志", "日志"],
    "Help": ["帮助"],
    "AboutSystem": ["关于", "版本", "授权"],
    "SystemAuth": ["授权", "许可"],
    "AIGenerate": ["生成", "AI", "智能"],
    "videoScreen": ["大屏", "视频"],
    "videoList": ["视频", "通道"],
    "videoAnalysis": ["视频", "分析"],
    "videoAlarms": ["视频", "告警"],
    "GB28181Server": ["28181", "国标", "服务器"],
    "GB28181Device": ["28181", "国标", "设备"],
    "ISMScripts": ["脚本"],
    "ISMNetwork": ["网络", "节点"],
    "PluginManager": ["插件"],
    "DeviceLibraryConfig": ["设备库", "库配置"],
}


def build_ns_index(chunks):
    """命名空间 -> 拥有该 ns 的 chunk（按 ns 出现次数排序）。"""
    idx = defaultdict(list)
    for f, c in chunks.items():
        if c["is_shell"]:
            continue
        for ns, n in c.get("i18n_ns") or []:
            idx[ns.lower()].append((n, f))
    for v in idx.values():
        v.sort(reverse=True)
    return idx


# 路由名 -> i18n 命名空间候选（实测从 chunk 里观察到的 ns）
ROUTE_NS = {
    "TaskPlan": ["taskplan", "croneditor", "scheduleDraft", "record"],
    "DataRecipe": ["recipe"],
    "FlowManager": ["flowmanager", "flownode", "endpointRouterForm", "nodeForm"],
    "DataHistory": ["datahistory", "datahistoryreport"],
    "DataHistoryReport": ["datahistoryreport"],
    "Maintenance": ["maintenance"],
    "MaintenanceWorkOrder": ["maintenance", "workorder"],
    "MaintenanceMyWorkOrder": ["maintenance"],
    "MaintenanceDeviceArchive": ["maintenance"],
    "MaintenancePlan": ["maintenance"],
    "MaintenanceRepair": ["maintenance"],
    "RealTimeAlarm": ["alarm", "alarmtips"],
    "AlarmStrategy": ["alarm", "alarmstrategy"],
    "AlarmRestoreMask": ["alarm"],
    "AlarmHistory": ["alarm", "datahistory"],
    "AlarmTipsSetting": ["alarmtips", "alarmnoticeparams"],
    "ModelTrigger": ["alarm"],
    "DbManager": ["dbback", "chickhouse", "influxdb", "pg", "td"],
    "DataBase": ["dbback", "chickhouse", "influxdb"],
    "HistoryManager": ["dbback", "historydatabase"],
    "GB28181Server": ["gb28181", "gb28181server"],
    "GB28181Device": ["gb28181", "gb28181server"],
    "videoAlarms": ["videoalarm"],
    "videoAnalysis": ["videoai", "rknnform"],
    "videoList": ["networkvideo", "videoai"],
    "videoScreen": ["networkvideo", "dashBoard"],
    "Redundancy": ["redundancy"],
    "RuntimeJournal": ["runtimelog", "journal"],
    "OperationJournal": ["journal"],
    "Journal": ["journal"],
    "ISMNetwork": ["ismnode"],
    "ISMScripts": ["ismscripts"],
    "DataInterface": ["ismdatainterface"],
    "DataTemplete": ["ismdatatemplete"],
    "AIConfig": ["configComponent", "llm", "aiconfig"],
    "AIGenerate": ["aiconfig", "aidraft"],
    "Application": ["project"],
    "DataWarehouse": ["project"],
    "dashboard": ["dashboard"],
    "DiyReport": ["diyreporttemplete", "report"],
    "DiyReportTemplete": ["diyreporttemplete"],
    "ReportTempleteContent": ["report", "draft"],
    "CustomReportDesigner": ["amiseditor", "draft"],
    "CustomReportPreview": ["amiseditor"],
    "DisplayModel3D": ["displaymodel3d"],
}


def ns_affinity(page_router, ns_index):
    cands = ROUTE_NS.get(page_router)
    if not cands:
        return None
    tally = Counter()
    detail = []
    for ns in cands:
        for n, f in ns_index.get(ns, []):
            tally[f] += n
            detail.append("%s:%s" % (ns, n))
    if not tally:
        return None
    f, n = tally.most_common(1)[0]
    return f, n, detail[:6]


def build_screaming_index(chunks):
    """SCREAMING_CASE 动作名索引：token -> 拥有它的 chunk（仅统计唯一归属的）。

    原项目每个页面的 Vuex action / 事件常量以「页面名大写 + 动作」命名
    （如 TASKPLANLIST / TASKPLANAADD / REDUNDANCYCONFIG / SYSTEMIMAGEUPLOAD），
    这些 token 只出现在自己页面的 chunk 里 —— 是页面归属的**决定性**证据。
    """
    occ = defaultdict(set)
    for f, c in chunks.items():
        if c["is_shell"]:
            continue
        for t in c.get("screaming_tokens") or []:
            occ[t].add(f)
    return {t: next(iter(v)) for t, v in occ.items() if len(v) == 1}


def screaming_affinity(page_router, idx):
    """页面名大写前缀命中唯一归属的 SCREAMING token。"""
    leaf = page_router.rsplit("/", 1)[-1]
    up = leaf.upper()
    if len(up) < 4:
        return None
    tally = Counter()
    hits = []
    for t, f in idx.items():
        if t.startswith(up) or (len(up) >= 6 and t.startswith(up[:len(up) - 1])):
            tally[f] += 1
            hits.append(t)
    if not tally:
        return None
    f, n = tally.most_common(1)[0]
    return f, n, sorted(hits)[:6]


def ism_summary():
    """汇总 static/ISM/asset-manifest.json（数字孪生图元清单）与 static/amis。"""
    out = {}
    man = os.path.join(STATIC, "ISM", "asset-manifest.json")
    if os.path.isfile(man):
        d = json.load(open(man, encoding="utf-8"))
        cats = {}
        for k, v in d.items():
            cats[k] = len(v) if isinstance(v, list) else 0
        out["ism_manifest"] = {
            "categories": len(cats),
            "assets_total": sum(cats.values()),
            "by_category": cats,
        }
    pkg = os.path.join(STATIC, "amis", "package.json")
    if os.path.isfile(pkg):
        d = json.load(open(pkg, encoding="utf-8"))
        out["amis"] = {"name": d.get("name"), "version": d.get("version"),
                       "sdk_files": len(os.listdir(os.path.join(STATIC, "amis", "sdk")))
                       if os.path.isdir(os.path.join(STATIC, "amis", "sdk")) else 0}
    return out


# 经人工核验的「重点页面」归属结论（chunk 依据：唯一 action token / 专属中文文案 / i18n ns）。
# 仅记录证据充分者；无证据者留空，由 notes 说明「混淆产物中无实现痕迹」。
FOCUS_EVIDENCE = {
    "TaskPlan": ("chunk-ecf3f2d0.782d4d63.js.gz",
                 "唯一 action token TASKPLANLIST/TASKPLANAADD/TASKPLANEDIT/TASKPLANDEL 全量落在该 chunk"),
    "DataRecipe": ("chunk-1ce8e6ca.9f800329.js.gz",
                   "22 个 DATARECIPE* action + 288 个专属中文 token（下发/配方/定时），cronEditor ns"),
    "DataPush": ("chunk-10f08b93.730e4076.js.gz",
                 "IEC104DATAPUSH* / LOCALUPGATEDATAIEC104DATA action 唯一归属"),
    "DataTemplete": ("chunk-4b4cd997.651d6f21.js.gz",
                     "MODBUSTCPDATAPUSH* / LOCALUPGATEDATAMODBUSTCPDATA action 唯一归属（Modbus 数据模板侧）"),
    "DbManager": ("chunk-7ba2c7b0.156df4b6.js.gz",
                  "DBBACKUP/DBDOWN/DBRESTORE/GETDBCONFIG/SQLUPLOAD action + DbBack i18n ns"),
    "HistoryManager": ("chunk-265e6bd4.8237599a.js.gz",
                       "DbBack/ChickHouse/Influxdb/pg/td i18n ns 集中于此 chunk（历史库配置侧）；"
                       "「历史库」中文 token 在 chunk-21f27fea，与该 chunk 共享，证据强度中等"),
    "DigitalTwin": ("chunk-21f27fea.25a30cc9.js.gz",
                    "唯一含「数字孪生」中文 token 的 chunk（3 个孪生 token + 9 个「场景」token，"
                    "共 210 个专属中文 token）；注意该 chunk 同时承载组态/AI 生成相关文案"),
    "Redundancy": ("chunk-5a871558.f9e529fb.js.gz",
                   "REDUNDANCYCONFIG/REDUNDANCYSTATUS/REDUNDANCYSWITCHOVER action 唯一归属 + redundancy ns"),
    "ISMNetwork": ("chunk-20d25c45.d9edd638.js.gz",
                   "ISMNode ns(41) + GETNODECONFIG/SETNODECONFIG/ADDOUTCONNECT 等 action 唯一归属"),
    "ISMScripts": ("chunk-7a570b72.d5acda05.js.gz",
                   "ISMScripts i18n ns(20) 唯一归属"),
    "DataInterface": ("chunk-bb19547e.1969bbf7.js.gz",
                      "ISMDataInterface ns(40) + INTERFACEDATALIST/ADDINTERFACEDATA action 唯一归属"),
    "PluginManager": ("chunk-2d946314.91de2fa4.js.gz",
                      "56 个插件专属中文 token（上传插件/动态库/热加载/启用版本）+ uploadForm ns"),
    "CustomReportDesigner": ("chunk-f30b4c2c.eb3c383f.js.gz",
                            "31 个 CUSTOMREPORT* action（DATASOURCE/DATASETS/SQLPREVIEW）唯一归属"),
    "FlowManager": ("chunk-2efa0fff.12b79627.js.gz",
                    "FlowManager ns(134) + FLOWLIST/FLOWPUBLISH/FLOWCOMPONENTS action"),
    "RestFulModel": ("chunk-5ec96e96.78c0312d.js.gz",
                     "唯一含 /DeviceModel/RestFulModel 路由字符串的 chunk"),
}

FOCUS_NOTES = {
    "AboutSystem": "无 chunk 含「关于系统」类文案；仅有相邻的设备证书/授权 chunk(chunk-5f0fdb1b)，不可确证归属",
    "Help": "无独立 chunk；「帮助文档」token 在 chunk-2d2073e8（视频/rtuConfig 页），「帮助提示词」在 chunk-0c748950（AI 配置页），均非独立帮助页",
    "SystemNetwork": "无 chunk 含「子网掩码/DNS」；「网关」token 集中在 chunk-6a3298eb（runtimeLog 语言块），无法确证",
    "Network": "父级路由，仅命中弱 i18n ns 信号；实际表单在 chunk-6a3298eb 所在语言块中",
    "DeviceCustomData": "「自定义数据」token 分布于 chunk-413b5da0 / chunk-6a3298eb，无唯一归属 chunk",
    "RestFulData": "无唯一 action token；同族 RestFul 页仅 chunk-5df0c647 含该字符串，证据不足",
}


def infer_layout(rec):
    """按组件 + CSS 特征推断页面 UI 结构（CRUD 表格页 / 表单页 / 树+详情 / 大屏…）。"""
    if not rec.get("matched"):
        return "unknown"
    comps = set(rec.get("components") or [])
    feats = (rec.get("css_stats") or {}).get("feature_hits") or {}
    has = lambda n: feats.get(n, 0)

    table = bool(comps & {"a-table"}) or has("表格/CRUD") >= 3
    form = bool(comps & {"a-form", "a-form-item"}) or has("表单") >= 2
    tree = "a-tree" in comps or "ant-tree" in " ".join((rec["css_stats"] or {}).get("top_classes") or [])
    modal = "a-modal" in comps or has("弹窗/抽屉") >= 3
    tabs = "a-tabs" in comps or "a-tab-pane" in comps or has("标签页") >= 2
    chart = has("图表") >= 2
    drawer = "a-drawer" in comps

    kinds = []
    if tree:
        kinds.append("树")
    if table:
        kinds.append("表格CRUD")
    if form:
        kinds.append("表单")
    if modal or drawer:
        kinds.append("弹窗/抽屉编辑")
    if tabs:
        kinds.append("多标签")
    if chart:
        kinds.append("图表")
    if not kinds:
        return "plain"
    # 主结构：树+详情 / CRUD / 表单 / 其它
    if tree and (table or form):
        return "tree+detail"
    if table and form:
        return "crud(table+form)"
    if table:
        return "crud(table)"
    if form:
        return "form"
    return "+".join(kinds)


def main():
    if not os.path.isdir(JS_DIR):
        print("缺少 %s" % JS_DIR, file=sys.stderr)
        return 1
    os.makedirs(OUT_DIR, exist_ok=True)

    js_files = sorted(f for f in os.listdir(JS_DIR) if f.endswith(".gz"))
    css_by_id = {}
    for f in sorted(os.listdir(CSS_DIR)):
        if f.startswith("chunk-") and f.endswith(".css"):
            m = re.match(r"(chunk-[0-9a-f]{8})\.", f)
            if m:
                css_by_id[m.group(1)] = f

    pages = []
    if os.path.isfile(MENU):
        for top in json.load(open(MENU, encoding="utf-8")):
            flatten_menu(top, pages)

    chunks = OrderedDict()
    plain_by_chunk = {}
    total_cjk = set()
    for f in js_files:
        try:
            with gzip.open(os.path.join(JS_DIR, f), "rt", encoding="utf-8", errors="ignore") as fh:
                raw = fh.read()
        except Exception as e:
            print("skip %s: %s" % (f, e), file=sys.stderr)
            continue
        plain = decode_chunk(raw)
        plain_by_chunk[f] = plain
        m = CHUNK_ID_RE.search(plain)
        info = extract_js(plain, m.group(1) if m else None)
        info["file"] = f
        info["is_shell"] = SHELL_CHUNK_HINT in f
        info["css"] = css_by_id.get(info["self_chunk_id"])
        if info["css"]:
            try:
                with open(os.path.join(CSS_DIR, info["css"]), encoding="utf-8", errors="ignore") as fh:
                    info["css_stats"] = extract_css(fh.read())
            except Exception as e:
                info["css_stats"] = {"error": str(e)}
        chunks[f] = info
        total_cjk.update(info["ui_texts"])
        if TMP:
            try:
                os.makedirs(TMP, exist_ok=True)
                with open(os.path.join(TMP, f + ".txt"), "w", encoding="utf-8", errors="ignore") as fh:
                    fh.write(plain)
            except Exception:
                pass

    # ---- 一对一指派：全局按分数降序，每个 chunk 只配一个页面
    page_chunks = {p["router"]: p for p in pages}
    pairs = []
    for p in pages:
        for f, c in chunks.items():
            if c["is_shell"]:
                continue
            s, ev = match_score(p["router"], c)
            if s > 0:
                pairs.append((s, p["router"], f, ev))
    pairs.sort(key=lambda x: -x[0])
    taken = set()
    mapping = OrderedDict()
    for s, router, f, ev in pairs:
        if f in taken:
            continue
        mapping[router] = {"chunk": f, "score": s, "evidence": ev, "method": "struct"}
        taken.add(f)

    # ---- 二轮：SCREAMING_CASE 动作名（决定性证据，优先于结构信号）
    sc_idx = build_screaming_index(chunks)
    sc_pairs = []
    for p in pages:
        aff = screaming_affinity(p["router"], sc_idx)
        if aff:
            f, n, hits = aff
            sc_pairs.append((n, p["router"], f, hits))
    sc_pairs.sort(key=lambda x: -x[0])
    for n, router, f, hits in sc_pairs:
        if router in mapping or f in taken:
            continue
        mapping[router] = {"chunk": f, "score": 60.0 + min(40.0, n),
                           "evidence": ["action:%s" % h for h in hits],
                           "method": "action_name"}
        taken.add(f)

    # ---- 三轮：用 i18n 命名空间归属补齐（页面文案 key 集中在自己 chunk）
    ns_index = build_ns_index(chunks)
    for p in pages:
        r = p["router"]
        if r in mapping:
            continue
        aff = ns_affinity(r, ns_index)
        if not aff:
            continue
        f, n, detail = aff
        if f in taken:
            continue
        mapping[r] = {"chunk": f, "score": 30.0 + min(40.0, n), "evidence": detail,
                      "method": "i18n_ns"}
        taken.add(f)

    # ---- 三轮：用「页面专属中文文案」兜底
    occ, cjk_owner = build_unique_cjk_owner(chunks)
    for p in pages:
        r = p["router"]
        if r in mapping:
            continue
        aff = cjk_affinity(r, cjk_owner, chunks)
        if not aff:
            continue
        f, n = aff
        if f in taken:
            continue
        mapping[r] = {"chunk": f, "score": 10.0 + n, "evidence": ["cjk_owner x%d" % n],
                      "method": "cjk"}
        taken.add(f)

    def complexity(c):
        css = c.get("css_stats") or {}
        sc = css.get("selector_count", 0)
        feats = css.get("feature_hits") or {}
        if sc >= 120 or len(feats) >= 4:
            return "high"
        if sc >= 40 or len(feats) >= 2:
            return "medium"
        return "low"

    baseline = []
    for p in pages:
        r = p["router"]
        m = mapping.get(r)
        if m:
            c = chunks[m["chunk"]]
            rec = {
                "page": r,
                "matched": True,
                "chunk": m["chunk"],
                "css": c.get("css"),
                "match_score": m["score"],
                "match_evidence": m["evidence"],
                "match_method": m["method"],
                "ui_texts": c["ui_texts"][:120],
                "ui_text_count": len(c["ui_texts"]),
                "apis": c["apis"][:60],
                "amis_types": c["amis_types"],
                "action_types": c["action_types"],
                "components": c["components"],
                "labels": c["labels"][:60],
                "field_names": c["field_names"][:60],
                "i18n_keys": c["i18n_keys"][:60],
                "css_stats": c.get("css_stats"),
                "complexity": complexity(c),
                "notes": "",
            }
        else:
            rec = {
                "page": r, "matched": False, "chunk": None, "css": None,
                "match_score": 0, "match_evidence": [], "match_method": None,
                "ui_texts": [],
                "ui_text_count": 0, "apis": [], "amis_types": [],
                "action_types": [], "components": [], "labels": [],
                "field_names": [], "i18n_keys": [], "css_stats": None,
                "complexity": "unknown",
                "notes": "混淆产物中无 chunk 匹配该路由名（app/vendor 入口缺失，无法从语言包/路由表反查）",
            }
        baseline.append(rec)

    # ---- 四轮：写入人工核验的重点页面结论（覆盖自动匹配，并记录缺失原因）
    for rec in baseline:
        r = rec["page"]
        if r in FOCUS_EVIDENCE:
            f, why = FOCUS_EVIDENCE[r]
            c = chunks.get(f)
            if not c:
                continue
            rec.update({
                "matched": True, "chunk": f, "css": c.get("css"),
                "match_score": 100.0, "match_method": "manual_verified",
                "match_evidence": [why],
                "ui_texts": c["ui_texts"][:120], "ui_text_count": len(c["ui_texts"]),
                "apis": c["apis"][:60], "amis_types": c["amis_types"],
                "action_types": c["action_types"], "components": c["components"],
                "labels": c["labels"][:60], "field_names": c["field_names"][:60],
                "i18n_keys": c["i18n_keys"][:60], "css_stats": c.get("css_stats"),
                "complexity": complexity(c), "notes": why,
            })
            taken.add(f)
        elif r in FOCUS_NOTES and not rec["matched"]:
            rec["notes"] = FOCUS_NOTES[r]
        rec["layout"] = infer_layout(rec)

    summary = {
        "chunk_total": len(chunks),
        "css_chunk_total": len(css_by_id),
        "pages_total": len(pages),
        "pages_matched": sum(1 for r in baseline if r["matched"]),
        "coverage": round(sum(1 for r in baseline if r["matched"]) / max(1, len(pages)), 4),
        "cjk_tokens_total": len(total_cjk),
        "cjk_unique_tokens": len({t for c in chunks.values() for t in c["cjk_token_set"]}),
        "chunks_with_css": sum(1 for c in chunks.values() if c.get("css")),
        "unmapped_chunks": sorted(f for f in chunks if f not in taken),
        "api_paths_total": len({a for c in chunks.values() for a in c["apis"]}),
    }

    out = {"summary": summary, "pages": baseline, "menu": pages,
           "chunk_index": list(chunks.keys()), "ism": ism_summary()}
    with open(os.path.join(HERE, "page_baseline.json"), "w", encoding="utf-8") as fh:
        json.dump(out, fh, ensure_ascii=False, indent=1)
    for f, c in chunks.items():
        rec = {k: v for k, v in c.items() if k != "cjk_token_set"}
        with open(os.path.join(OUT_DIR, f.replace(".gz", "") + ".json"), "w", encoding="utf-8") as fh:
            json.dump(rec, fh, ensure_ascii=False, indent=1)

    print(json.dumps({k: v for k, v in summary.items() if k != "unmapped_chunks"},
                     ensure_ascii=False, indent=1))
    return 0


if __name__ == "__main__":
    sys.exit(main())