#!/usr/bin/env python3
# 生成 src/views/<Component>/index.vue 页面骨架（一次性脚手架脚本，运行后可删除）
import os, re, json
from string import Template

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROUTER = os.path.join(ROOT, "src", "router", "index.js")

# 路由名关键字 -> (api 模块, 页面中文标题)。按顺序首次命中生效。
RULES = [
    # --- 布局/概览 ---
    ("root",                 None,           "系统主框架"),
    ("dashboard",            "project",      "监控总览"),
    # --- 数据仓库 / 设备模型库 ---
    ("DataWarehouse",        "project",      "数据仓库"),
    ("DeviceLibraryConfig",  "device",       "设备库配置"),
    ("DeviceModel",          "device",       "设备模型"),
    # --- 各协议设备模型 ---
    ("Snmp",                 "snmp",         "SNMP 设备"),
    ("Modbus",               "modbus",       "Modbus 设备"),
    ("DLT645",               "dlt645",       "DL/T645 设备"),
    ("CJT188",               "cjt188",       "CJ/T188 设备"),
    ("(?i)opcua",            "opcua",        "OPC UA 服务"),
    ("Mqtt",                 "mqtt",         "MQTT 服务"),
    ("Siemens|SimS7|S7Data", "s7",           "西门子 S7 设备"),
    ("Fins",                 "fins",         "欧姆龙 FINS 设备"),
    ("EthernetIP",           "ethernetip",   "Ethernet/IP 设备"),
    ("COMLI",                "comli",        "COMLI 设备"),
    ("IEC104",               "iec104",       "IEC 104 设备"),
    ("IEC61850",             "iec61850",     "IEC 61850 设备"),
    ("BACnet",               "bacnet",       "BACnet 设备"),
    ("RestFul",              None,           "RestFul 接口"),
    ("HJ212",                "hj212",        "HJ212 设备"),
    ("SL651",                "sl651",        "SL651 设备"),
    # --- 数据与展示 ---
    ("VirtualDevice",        "device",       "虚拟设备"),
    ("DeviceCustomData",     None,           "设备自定义数据"),
    ("SystemData",           "system",       "系统数据"),
    ("StaticData",           "system",       "静态数据"),
    ("Application",          "project",      "应用管理"),
    ("DigitalTwin",          None,           "数字孪生"),
    ("AIGenerate",           "ai",           "AI 生成"),
    # --- 视频 ---
    ("GB28181",              "video",        "GB28181 国标"),
    ("videoScreen",          "video",        "视频监控大屏"),
    ("videoList",            "video",        "视频列表"),
    ("videoAnalysis",        "video",        "视频分析"),
    ("videoAlarms",          "video",        "视频告警"),
    ("VideoManager",         "video",        "视频管理"),
    # --- 告警 ---
    ("RealTimeAlarm",        "alarm",        "实时告警"),
    ("AlarmStrategy",        "alarm",        "告警策略"),
    ("AlarmRestoreMask",     "alarm",        "告警屏蔽恢复"),
    ("AlarmHistory",         "alarm",        "告警历史"),
    ("AlarmTipsSetting",     "alarm",        "告警提示设置"),
    ("ModelTrigger",         "alarm",        "模型触发"),
    # --- 任务 / 流程 / 下发 ---
    ("TaskPlan",             None,           "任务计划"),
    ("DataRecipe",           "recipe",       "数据配方"),
    ("FlowManager",          "flow",         "流程管理"),
    ("ISMScripts",           None,           "ISM 脚本"),
    ("DataPush",             None,           "数据推送"),
    ("DataInterface",        None,           "数据接口"),
    # --- 模板 ---
    ("DataTemplete",         None,           "数据模板"),
    # --- 报表 ---
    ("SqlReportTemplate",    "report",       "SQL 报表模板"),
    ("DiyReportTemplete",    "report",       "自定义报表模板"),
    ("ReportTempleteContent","report",       "报表模板内容"),
    ("CustomReportDesigner", "report",       "自定义报表设计"),
    ("CustomReportPreview",  "report",       "自定义报表预览"),
    ("CustomReport",         "report",       "自定义报表"),
    ("DataHistoryReport",    "report",       "历史数据报表"),
    ("Reporting",            "report",       "报表中心"),
    # --- 历史数据 ---
    ("DataHistory",          None,           "历史数据查询"),
    # --- 运维 ---
    ("MaintenanceMyWorkOrder", "maintenance", "我的工单"),
    ("MaintenanceWorkOrder",   "maintenance", "运维工单"),
    ("MaintenancePlan",        "maintenance", "运维计划"),
    ("MaintenanceRepair",      "maintenance", "维修记录"),
    ("MaintenanceDeviceArchive","maintenance", "设备档案"),
    ("Maintenance",         "maintenance", "运维管理"),
    # --- 网络 / 冗余 / 数据库 ---
    ("ISMNetwork",          None,           "ISM 网络"),
    ("SystemNetwork",       None,           "系统网络"),
    ("Network",             None,           "网络管理"),
    ("Redundancy",          "redundancy",   "冗余配置"),
    ("DbManager",           "system",       "数据库管理"),
    ("DataBase",            "system",       "数据库"),
    ("HistoryManager",      None,           "历史库管理"),
    # --- 系统设置 ---
    ("UserAdd",             "user",         "新增用户"),
    ("UserManager",         "user",         "用户管理"),
    ("RoleManager",         "user",         "角色管理"),
    ("MenuManager",         "user",         "菜单管理"),
    ("Account",             "user",         "账号管理"),
    ("SystemParams",        "system",       "系统参数"),
    ("PluginManager",       None,           "插件管理"),
    ("AIConfig",            "ai",           "AI 配置"),
    ("AccessToken",         "ai",           "访问令牌"),
    ("RuntimeJournal",      "system",       "运行日志"),
    ("OperationJournal",    "system",       "操作日志"),
    ("Journal",             "system",       "日志管理"),
    ("Setting",             "system",       "系统设置"),
    # --- 关于 ---
    ("Help",                None,           "帮助"),
    ("AboutSystem",         None,           "关于系统"),
    ("SystemAuth",          None,           "系统授权"),
]

# 路由名 -> api 导出函数（用于调用占位）
API_FN = {
    "snmp": "snmpList", "modbus": "modbusList", "dlt645": "dlt645List",
    "cjt188": "cjt188List", "opcua": "opcuaList", "mqtt": "mqttList",
    "s7": "simS7List", "fins": "finsList", "ethernetip": "ethernetipList",
    "comli": "comliList", "iec104": "iec104List", "iec61850": "iec61850List",
    "bacnet": "bacnetList", "hj212": "hj212List", "sl651": "sl651List",
    "alarm": "alarmList", "video": "videoList", "ai": "aiList",
    "device": "deviceLibraryList", "system": "systemList", "user": "userList",
    "report": "reportList", "recipe": "dataRecipeList", "flow": "flowList",
    "maintenance": "maintenanceList", "redundancy": "redundancyList",
    "project": "projectList",
}


def match(name):
    for key, api, title in RULES:
        if re.search(key, name):
            return api, title, key
    return None, name, None


def pascal_kebab(name):
    """DLT645ModelAdd -> dlt645-model-add"""
    s = re.sub(r"([^0-9A-Z])([0-9A-Z])", r"\1 \2", name)
    s = re.sub(r"([0-9])([A-Z])", r"\1 \2", s)
    return re.sub(r"[\s]+", "-", s).lower()


TEMPLATE = Template('''<template>
  <!-- $title —— 路由 $name（$path） -->
  <div class="page">
    <div class="page-header">
      <h2 class="page-title">$title</h2>
    </div>
    <div class="page-body">
$body    </div>
  </div>
</template>

<script>
$imports
export default {
  name: "$component",
  data() {
    return {
      // 列表/详情数据占位
      loading: false,
      list: [],
      query: { page: 1, pageSize: 20 }
    }
  },
  created() {
    this.loadData()
  },
  methods: {
    // 占位：拉取当前页数据
    loadData() {
      this.loading = true
$fetch    }
  }
}
</script>

<style scoped>
.page {
  padding: 16px;
}
.page-title {
  margin: 0 0 16px;
  font-size: 18px;
}
</style>
''')

def main():
    src = open(ROUTER, encoding="utf-8").read()
    rows = re.findall(r'path:\s*"([^"]+)",\s*name:\s*"([^"]+)",\s*component:\s*\(\)\s*=>\s*import\("@/views/([^/"]+)/index\.vue"\)', src)
    print("parsed routes:", len(rows))

    used_dirs = {}
    missing_api = []
    for path, name, comp in rows:
        api, title, key = match(name)
        comp_dir = comp
        if comp_dir in used_dirs:
            raise SystemExit("重复的 views 目录: %s (%s, %s)" % (comp_dir, used_dirs[comp_dir], name))
        used_dirs[comp_dir] = name

        imports, fetch, body = "", "", ""
        if api:
            fn = API_FN[api]
            imports = 'import { %s } from "@/api/%s"\n' % (fn, api)
            fetch = ("      %s(this.query).then((res) => {\n"
                     "        this.list = (res && res.data) || []\n"
                     "      }).finally(() => {\n"
                     "        this.loading = false\n"
                     "      })\n") % fn
            body = '      <!-- TODO: 补充 %s 的表格与操作区 -->\n' % title
        else:
            body = '      <!-- TODO: %s 暂无对应后端控制器，待补充实现 -->\n' % title
            missing_api.append(name)

        content = TEMPLATE.substitute(
            title=title,
            name=name,
            path=path,
            component=comp_dir,
            imports=imports,
            body=body,
            fetch=fetch)

        d = os.path.join(ROOT, "src", "views", comp_dir)
        os.makedirs(d, exist_ok=True)
        with open(os.path.join(d, "index.vue"), "w", encoding="utf-8") as f:
            f.write(content)

    print("views written:", len(used_dirs))
    print("no-api pages (%d): %s" % (len(missing_api), ", ".join(missing_api)))

main()