#!/usr/bin/env python3
"""Generate complete zh/en vue-i18n dictionaries from recovered frontend sources.

Keys are collected from:
  * literal $t("...") / $tc("...") calls (including HTML-escaped template literals)
  * namespace-qualified literal keys stored in config/data tables
  * a small list of dynamically composed keys (e.g. cronEditor.*)
Values are composed from domain-aware token dictionaries.  Technical protocol
names (Modbus, OPC UA, GB28181, ...) are preserved in both locales.
"""
from __future__ import annotations

import glob
import html
import json
import os
import re
from collections import defaultdict

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
SRC = os.path.join(ROOT, "frontend", "src")
OUT = os.path.join(SRC, "locales")

EXTRA_KEYS = [
    "common.confirm", "common.cancel", "common.save", "common.delete",
    "common.edit", "common.add", "common.search", "common.reset",
    "common.export", "common.import", "common.operation", "common.tip",
    "login.title", "login.username", "login.password", "login.submit",
    "login.remember", "login.success", "login.failed",
    "cronEditor.everyMinute", "cronEditor.everyHour", "cronEditor.daily",
    "cronEditor.weekly", "cronEditor.monthly", "cronEditor.sun",
    "cronEditor.mon", "cronEditor.tue", "cronEditor.wed",
    "cronEditor.thu", "cronEditor.fri", "cronEditor.sat",
]

# Namespace titles
NS_ZH = {
    "customReport": "自定义报表", "dataModel": "数据模型", "SystemParams": "系统参数",
    "account": "账户", "AlarmTips": "报警提示", "maintenance": "运维",
    "recipe": "配方", "redundancy": "冗余", "FlowManager": "流程管理",
    "FlowHelp": "流程帮助", "fins": "FINS", "comli": "COMLI",
    "ethernetip": "EtherNet/IP", "sl651": "SL651", "configComponent": "配置组件",
    "monitor": "监控", "runtimeLog": "运行日志", "VideoAI": "视频智能分析",
    "device": "设备", "TaskPlan": "任务计划", "project": "项目", "DbBack": "数据库备份",
    "ISMDataInterface": "数据接口", "reporting": "报表", "displayModel3D": "三维展示模型",
    "displayModel": "展示模型", "component": "组件", "NetWork": "网络",
    "ISMScripts": "脚本", "diyReportTemplete": "自定义报表模板", "dashBoard": "仪表盘",
    "diyReport": "自定义报表", "amisEditor": "AMIS 编辑器", "status": "状态",
    "ISMNode": "ISM 节点", "VideoAlarm": "视频报警", "loginPage": "登录页",
    "cronEditor": "定时表达式", "ISMDataTemplete": "数据模板", "VideoManager": "视频管理",
    "journal": "日志", "dataHistoryReport": "历史数据报表", "displayConfig": "展示配置",
    "exception": "异常", "readData": "读取数据", "previewWatermark": "预览水印",
    "tableCommon": "表格通用", "alarm": "报警", "recipe": "配方",
    "security": "安全", "system": "系统", "user": "用户", "auth": "认证",
    "reports": "报表", "report": "报表", "video": "视频", "gb": "国标",
    "db": "数据库", "data": "数据", "config": "配置", "message": "消息",
}
NS_EN = {
    "customReport": "Custom Report", "dataModel": "Data Model", "SystemParams": "System Parameters",
    "account": "Account", "AlarmTips": "Alarm Tips", "maintenance": "Maintenance",
    "recipe": "Recipe", "redundancy": "Redundancy", "FlowManager": "Flow Manager",
    "FlowHelp": "Flow Help", "fins": "FINS", "comli": "COMLI",
    "ethernetip": "EtherNet/IP", "sl651": "SL651", "configComponent": "Configuration",
    "monitor": "Monitor", "runtimeLog": "Runtime Log", "VideoAI": "Video AI",
    "device": "Device", "TaskPlan": "Task Plan", "project": "Project", "DbBack": "Database Backup",
    "ISMDataInterface": "Data Interface", "reporting": "Reporting", "displayModel3D": "3D Display Model",
    "displayModel": "Display Model", "component": "Component", "NetWork": "Network",
    "ISMScripts": "Scripts", "diyReportTemplete": "Report Template", "dashBoard": "Dashboard",
    "diyReport": "Custom Report", "amisEditor": "AMIS Editor", "status": "Status",
    "ISMNode": "ISM Node", "VideoAlarm": "Video Alarm", "loginPage": "Login",
    "cronEditor": "Cron Editor", "ISMDataTemplete": "Data Template", "VideoManager": "Video Manager",
    "journal": "Journal", "dataHistoryReport": "History Data Report", "displayConfig": "Display Configuration",
    "exception": "Exception", "readData": "Read Data", "previewWatermark": "Preview Watermark",
    "tableCommon": "Table Common", "alarm": "Alarm",
}

# Word-level translations used to compose labels. Keys are lower-case tokens.
TOKENS = {
    # UI actions
    "add": ("新增", "Add"), "edit": ("编辑", "Edit"), "delete": ("删除", "Delete"),
    "del": ("删除", "Delete"), "save": ("保存", "Save"), "cancel": ("取消", "Cancel"),
    "confirm": ("确认", "Confirm"), "submit": ("提交", "Submit"), "close": ("关闭", "Close"),
    "back": ("返回", "Back"), "reset": ("重置", "Reset"), "search": ("查询", "Search"),
    "query": ("查询", "Query"), "refresh": ("刷新", "Refresh"), "export": ("导出", "Export"),
    "import": ("导入", "Import"), "upload": ("上传", "Upload"), "download": ("下载", "Download"),
    "copy": ("复制", "Copy"), "clear": ("清空", "Clear"), "select": ("选择", "Select"),
    "create": ("创建", "Create"), "update": ("更新", "Update"), "apply": ("应用", "Apply"),
    "execute": ("执行", "Execute"), "run": ("运行", "Run"), "start": ("启动", "Start"),
    "stop": ("停止", "Stop"), "reboot": ("重启", "Reboot"), "connect": ("连接", "Connect"),
    "disconnect": ("断开", "Disconnect"), "open": ("打开", "Open"), "play": ("播放", "Play"),
    "view": ("查看", "View"), "preview": ("预览", "Preview"), "print": ("打印", "Print"),
    "copy": ("复制", "Copy"), "paste": ("粘贴", "Paste"), "test": ("测试", "Test"),
    "send": ("发送", "Send"), "publish": ("发布", "Publish"), "subscribe": ("订阅", "Subscribe"),
    "enable": ("启用", "Enable"), "enabled": ("已启用", "Enabled"), "disable": ("禁用", "Disable"),
    "disabled": ("已禁用", "Disabled"), "man": ("人工", "Manual"), "auto": ("自动", "Auto"),
    "automatic": ("自动", "Automatic"), "manual": ("手动", "Manual"), "retry": ("重试", "Retry"),
    "restore": ("恢复", "Restore"), "repair": ("修复", "Repair"), "toggle": ("切换", "Toggle"),
    "batch": ("批量", "Batch"), "uploading": ("上传中", "Uploading"), "loading": ("加载中", "Loading"),
    "saving": ("保存中", "Saving"), "downloading": ("下载中", "Downloading"), "querying": ("查询中", "Querying"),
    "verify": ("校验", "Verify"), "check": ("检查", "Check"), "compare": ("对比", "Compare"),
    "generate": ("生成", "Generate"), "convert": ("转换", "Convert"), "parse": ("解析", "Parse"),
    "format": ("格式化", "Format"), "imported": ("已导入", "Imported"), "saved": ("已保存", "Saved"),
    "completed": ("已完成", "Completed"), "running": ("运行中", "Running"), "started": ("已启动", "Started"),
    "published": ("已发布", "Published"), "loaded": ("已加载", "Loaded"), "expanded": ("已展开", "Expanded"),
    "collapse": ("折叠", "Collapse"), "expand": ("展开", "Expand"), "sign": ("签名", "Sign"),
    "login": ("登录", "Login"), "logon": ("登录", "Logon"), "logout": ("退出登录", "Logout"),
    "logout": ("退出登录", "Logout"), "approve": ("审批", "Approve"), "approved": ("已审批", "Approved"),
    "pending": ("待处理", "Pending"), "freeze": ("冻结", "Freeze"), "shield": ("屏蔽", "Shield"),
    # nouns
    "name": ("名称", "Name"), "names": ("名称", "Names"), "title": ("标题", "Title"),
    "type": ("类型", "Type"), "types": ("类型", "Types"), "value": ("值", "Value"),
    "values": ("值", "Values"), "status": ("状态", "Status"), "state": ("状态", "State"),
    "desc": ("描述", "Description"), "description": ("描述", "Description"), "des": ("描述", "Description"),
    "tip": ("提示", "Tip"), "tips": ("提示", "Tips"), "hint": ("提示", "Hint"),
    "help": ("帮助", "Help"), "windows": ("弹窗", "Windows"), "detail": ("详情", "Detail"), "details": ("详情", "Details"),
    "info": ("信息", "Info"), "message": ("消息", "Message"), "msg": ("消息", "Message"),
    "notice": ("通知", "Notice"), "notification": ("通知", "Notification"),
    "error": ("错误", "Error"), "err": ("错误", "Error"), "fail": ("失败", "Fail"),
    "failed": ("失败", "Failed"), "success": ("成功", "Success"), "warning": ("警告", "Warning"),
    "warn": ("警告", "Warn"), "ok": ("确定", "OK"), "yes": ("是", "Yes"), "no": ("否", "No"),
    "sure": ("确定", "Sure"), "please": ("请", "Please"), "input": ("输入", "Input"),
    "output": ("输出", "Output"), "placeholder": ("占位提示", "Placeholder"), "required": ("必填", "Required"),
    "invalid": ("无效", "Invalid"), "exist": ("已存在", "Exists"), "missing": ("缺失", "Missing"),
    "empty": ("空", "Empty"), "none": ("无", "None"), "other": ("其他", "Other"),
    "all": ("全部", "All"), "unlimited": ("无限制", "Unlimited"), "limit": ("限制", "Limit"),
    "count": ("数量", "Count"), "number": ("编号", "Number"), "numbers": ("编号", "Numbers"),
    "total": ("总数", "Total"), "summary": ("汇总", "Summary"), "result": ("结果", "Result"),
    "reason": ("原因", "Reason"), "method": ("方法", "Method"), "mode": ("模式", "Mode"),
    "modes": ("模式", "Modes"), "options": ("选项", "Options"), "option": ("选项", "Option"),
    "content": ("内容", "Content"), "context": ("上下文", "Context"), "data": ("数据", "Data"),
    "dataset": ("数据集", "Dataset"), "table": ("表格", "Table"), "column": ("列", "Column"),
    "columns": ("列", "Columns"), "row": ("行", "Row"), "rows": ("行", "Rows"),
    "field": ("字段", "Field"), "fields": ("字段", "Fields"), "formula": ("公式", "Formula"),
    "label": ("标签", "Label"), "labels": ("标签", "Labels"), "check": ("检查", "Check"),
    "condition": ("条件", "Condition"), "conditions": ("条件", "Conditions"),
    "rule": ("规则", "Rule"), "rules": ("规则", "Rules"), "filter": ("过滤", "Filter"),
    "group": ("分组", "Group"), "section": ("分区", "Section"), "tab": ("标签页", "Tab"),
    "page": ("页面", "Page"), "menu": ("菜单", "Menu"), "panel": ("面板", "Panel"),
    "screen": ("屏幕", "Screen"), "layout": ("布局", "Layout"), "design": ("设计", "Design"),
    "designer": ("设计器", "Designer"), "editor": ("编辑器", "Editor"), "browser": ("浏览器", "Browser"),
    "window": ("窗口", "Window"), "chart": ("图表", "Chart"), "image": ("图片", "Image"),
    "images": ("图片", "Images"), "icon": ("图标", "Icon"), "color": ("颜色", "Color"),
    "size": ("大小", "Size"), "width": ("宽度", "Width"), "height": ("高度", "Height"),
    "length": ("长度", "Length"), "unit": ("单位", "Unit"), "units": ("单位", "Units"),
    "position": ("位置", "Position"), "offset": ("偏移", "Offset"), "step": ("步长", "Step"),
    "index": ("索引", "Index"), "key": ("键", "Key"), "code": ("编码", "Code"),
    "id": ("编号", "ID"), "identifier": ("标识", "Identifier"), "uuid": ("UUID", "UUID"),
    "version": ("版本", "Version"), "versions": ("版本", "Versions"), "format": ("格式", "Format"),
    "path": ("路径", "Path"), "url": ("地址", "URL"), "addr": ("地址", "Address"),
    "address": ("地址", "Address"), "port": ("端口", "Port"), "ip": ("IP", "IP"),
    "mac": ("MAC", "MAC"), "host": ("主机", "Host"), "endpoint": ("端点", "Endpoint"),
    "prefix": ("前缀", "Prefix"), "suffix": ("后缀", "Suffix"), "keyword": ("关键字", "Keyword"),
    "text": ("文本", "Text"), "word": ("字", "Word"), "words": ("字数", "Words"),
    "digits": ("位数", "Digits"), "numeric": ("数值", "Numeric"), "string": ("字符串", "String"),
    "char": ("字符", "Character"), "character": ("字符", "Character"), "length": ("长度", "Length"),
    "range": ("范围", "Range"), "rate": ("倍率", "Rate"), "speed": ("速度", "Speed"),
    "interval": ("间隔", "Interval"), "period": ("周期", "Period"), "delay": ("延时", "Delay"),
    "time": ("时间", "Time"), "date": ("日期", "Date"), "day": ("天", "Day"),
    "days": ("天数", "Days"), "hour": ("时", "Hour"), "hours": ("小时", "Hours"),
    "minute": ("分", "Minute"), "minutes": ("分钟", "Minutes"), "second": ("秒", "Second"),
    "seconds": ("秒", "Seconds"), "ms": ("毫秒", "ms"), "year": ("年", "Year"),
    "month": ("月", "Month"), "weekly": ("每周", "Weekly"), "monthly": ("每月", "Monthly"),
    "daily": ("每天", "Daily"), "week": ("周", "Week"), "weekday": ("工作日", "Weekday"),
    "monday": ("星期一", "Monday"), "tuesday": ("星期二", "Tuesday"), "wednesday": ("星期三", "Wednesday"),
    "thursday": ("星期四", "Thursday"), "friday": ("星期五", "Friday"), "saturday": ("星期六", "Saturday"),
    "sunday": ("星期日", "Sunday"), "timezone": ("时区", "Timezone"), "timestamp": ("时间戳", "Timestamp"),
    "begin": ("开始", "Begin"), "end": ("结束", "End"), "start": ("开始", "Start"),
    "stop": ("停止", "Stop"), "last": ("最近", "Last"), "previous": ("上一次", "Previous"),
    "current": ("当前", "Current"), "new": ("新建", "New"), "old": ("旧", "Old"),
    "first": ("第一", "First"), "second": ("第二", "Second"), "third": ("第三", "Third"),
    "three": ("三", "Three"), "four": ("四", "Four"), "five": ("五", "Five"),
    "six": ("六", "Six"), "seven": ("七", "Seven"), "eight": ("八", "Eight"),
    "nine": ("九", "Nine"), "ten": ("十", "Ten"), "one": ("一", "One"),
    "single": ("单", "Single"), "double": ("双", "Double"), "multiple": ("多", "Multiple"),
    "full": ("全", "Full"), "half": ("半", "Half"), "high": ("高", "High"),
    "low": ("低", "Low"), "medium": ("中", "Medium"), "primary": ("主", "Primary"),
    "secondary": ("备", "Secondary"), "backup": ("备用", "Backup"), "backups": ("备份", "Backups"),
    "master": ("主站", "Master"), "slave": ("从站", "Slave"), "node": ("节点", "Node"),
    "nodes": ("节点", "Nodes"), "server": ("服务器", "Server"), "client": ("客户端", "Client"),
    "system": ("系统", "System"), "app": ("应用", "Application"), "program": ("程序", "Program"),
    "license": ("许可证", "License"), "auth": ("授权", "Authorization"), "authentication": ("认证", "Authentication"),
    "permission": ("权限", "Permission"), "role": ("角色", "Role"), "user": ("用户", "User"),
    "username": ("用户名", "Username"), "password": ("密码", "Password"), "account": ("账户", "Account"),
    "avatar": ("头像", "Avatar"), "phone": ("电话", "Phone"), "email": ("邮箱", "Email"),
    "mail": ("邮件", "Mail"), "token": ("令牌", "Token"), "secret": ("密钥", "Secret"),
    "cert": ("证书", "Certificate"), "certificate": ("证书", "Certificate"), "key": ("密钥", "Key"),
    "privacy": ("隐私", "Privacy"), "policy": ("策略", "Policy"), "policies": ("策略", "Policies"),
    "security": ("安全", "Security"), "manual": ("手动", "Manual"), "purpose": ("用途", "Purpose"),
    "scheme": ("方案", "Scheme"), "session": ("会话", "Session"), "sessions": ("会话", "Sessions"),
    "project": ("项目", "Project"), "projects": ("项目", "Projects"), "factory": ("工厂", "Factory"),
    "workspace": ("工作区", "Workspace"), "organization": ("组织", "Organization"),
    "device": ("设备", "Device"), "devices": ("设备", "Devices"), "model": ("模型", "Model"),
    "models": ("模型", "Models"), "band": ("绑定", "Bind"), "process": ("进程", "Process"),
    "task": ("任务", "Task"), "tasks": ("任务", "Tasks"), "plan": ("计划", "Plan"),
    "schedule": ("调度", "Schedule"), "cron": ("定时", "Cron"), "trigger": ("触发器", "Trigger"),
    "flow": ("流程", "Flow"), "component": ("组件", "Component"), "components": ("组件", "Components"),
    "interface": ("接口", "Interface"), "api": ("接口", "API"), "protocol": ("协议", "Protocol"),
    "channel": ("通道", "Channel"), "camera": ("摄像机", "Camera"), "video": ("视频", "Video"),
    "alarm": ("报警", "Alarm"), "monitor": ("监控", "Monitor"), "realtime": ("实时", "Realtime"),
    "history": ("历史", "History"), "record": ("记录", "Record"), "records": ("记录", "Records"),
    "runtime": ("运行时", "Runtime"), "log": ("日志", "Log"), "logs": ("日志", "Logs"),
    "journal": ("日志", "Journal"), "report": ("报表", "Report"), "reports": ("报表", "Reports"),
    "reporting": ("报表", "Reporting"), "reporter": ("报告人", "Reporter"), "designer": ("设计器", "Designer"),
    "data": ("数据", "Data"), "source": ("源", "Source"), "sources": ("数据源", "Sources"),
    "bucket": ("存储桶", "Bucket"), "point": ("点位", "Point"), "points": ("点位", "Points"),
    "variable": ("变量", "Variable"), "parameter": ("参数", "Parameter"), "params": ("参数", "Parameters"),
    "param": ("参数", "Parameter"), "parameters": ("参数", "Parameters"), "properties": ("属性", "Properties"),
    "property": ("属性", "Property"), "attribute": ("属性", "Attribute"), "flag": ("标志", "Flag"),
    "flags": ("标志", "Flags"), "level": ("级别", "Level"), "levels": ("级别", "Levels"),
    "priority": ("优先级", "Priority"), "category": ("分类", "Category"), "aggregate": ("聚合", "Aggregate"),
    "aggregation": ("聚合", "Aggregation"), "avg": ("平均", "Average"), "max": ("最大", "Max"),
    "min": ("最小", "Min"), "sum": ("总和", "Sum"), "count": ("计数", "Count"),
    "first": ("首值", "First"), "last": ("末值", "Last"), "delta": ("差值", "Delta"),
    "difference": ("差值", "Difference"), "change": ("变化", "Change"), "record": ("记录", "Record"),
    "timely": ("实时", "Timely"), "charge": ("计量", "Charge"), "now": ("当前", "Now"),
    "alarm": ("报警", "Alarm"), "mask": ("屏蔽", "Mask"), "restore": ("恢复", "Restore"),
    "speech": ("语音", "Speech"), "voice": ("语音", "Voice"), "sms": ("短信", "SMS"),
    "talk": ("对讲", "Talk"), "intercom": ("对讲", "Intercom"), "wechat": ("微信", "WeChat"),
    "ding": ("钉钉", "DingTalk"), "ku": ("酷", "Ku"), "email": ("邮件", "Email"),
    "notice": ("通知", "Notice"), "push": ("推送", "Push"), "recipient": ("接收人", "Recipient"),
    "recipients": ("接收人", "Recipients"), "subject": ("主题", "Subject"),
    "network": ("网络", "Network"), "net": ("网络", "Net"), "tcp": ("TCP", "TCP"),
    "udp": ("UDP", "UDP"), "http": ("HTTP", "HTTP"), "https": ("HTTPS", "HTTPS"),
    "ws": ("WebSocket", "WebSocket"), "mqtt": ("MQTT", "MQTT"), "rtmp": ("RTMP", "RTMP"),
    "sip": ("SIP", "SIP"), "ntp": ("NTP", "NTP"), "snmp": ("SNMP", "SNMP"),
    "modbus": ("Modbus", "Modbus"), "opcua": ("OPC UA", "OPC UA"), "iec": ("IEC", "IEC"),
    "bacnet": ("BACnet", "BACnet"), "ethernetip": ("EtherNet/IP", "EtherNet/IP"),
    "profinet": ("PROFINET", "PROFINET"), "fins": ("FINS", "FINS"), "comli": ("COMLI", "COMLI"),
    "dlt": ("DL/T", "DL/T"), "cjt": ("CJ/T", "CJ/T"), "gb": ("国标", "GB"),
    "gb28181": ("GB28181", "GB28181"), "hj": ("环保", "HJ"), "sl": ("SL", "SL"),
    "ba": ("BA", "BA"), "cnet": ("C-NET", "C-Net"), "am": ("AM", "AM"),
    "sql": ("SQL", "SQL"), "json": ("JSON", "JSON"), "xml": ("XML", "XML"),
    "csv": ("CSV", "CSV"), "excel": ("Excel", "Excel"), "media": ("媒体", "Media"),
    "stream": ("流", "Stream"), "playback": ("回放", "Playback"), "record": ("录像", "Record"),
    "ptz": ("云台", "PTZ"), "camera": ("摄像机", "Camera"), "chip": ("芯片", "Chip"),
    "confidence": ("置信度", "Confidence"), "class": ("类别", "Class"), "classes": ("类别", "Classes"),
    "ai": ("AI", "AI"), "rknn": ("RKNN", "RKNN"), "onnx": ("ONNX", "ONNX"),
    "algorithm": ("算法", "Algorithm"), "image": ("图片", "Image"), "frame": ("帧", "Frame"),
    "denoise": ("降噪", "Denoise"), "target": ("目标", "Target"), "analysis": ("分析", "Analysis"),
    "redundancy": ("冗余", "Redundancy"), "backup": ("备用", "Backup"), "switchover": ("切换", "Switchover"),
    "arbiter": ("仲裁器", "Arbiter"), "heartbeat": ("心跳", "Heartbeat"), "keepalive": ("保活", "Keepalive"),
    "offline": ("离线", "Offline"), "online": ("在线", "Online"), "timeout": ("超时", "Timeout"),
    "connected": ("已连接", "Connected"), "disconnected": ("已断开", "Disconnected"),
    "connection": ("连接", "Connection"), "unreachable": ("不可达", "Unreachable"),
    "local": ("本地", "Local"), "remote": ("远程", "Remote"), "static": ("静态", "Static"),
    "default": ("默认", "Default"), "custom": ("自定义", "Custom"), "external": ("外部", "External"),
    "internal": ("内部", "Internal"), "public": ("公共", "Public"), "private": ("私有", "Private"),
    "builtin": ("内置", "Built-in"), "template": ("模板", "Template"), "templete": ("模板", "Template"),
    "diy": ("自定义", "DIY"), "advanced": ("高级", "Advanced"), "adv": ("高级", "Advanced"),
    "basic": ("基础", "Basic"), "general": ("通用", "General"), "common": ("通用", "Common"),
    "special": ("特殊", "Special"), "normal": ("正常", "Normal"), "abnormal": ("异常", "Abnormal"),
    "active": ("活跃", "Active"), "inactive": ("未激活", "Inactive"), "blocked": ("已阻塞", "Blocked"),
    "expired": ("已过期", "Expired"), "expire": ("过期", "Expire"), "valid": ("有效", "Valid"),
    "ready": ("就绪", "Ready"), "bound": ("已绑定", "Bound"), "unbound": ("未绑定", "Unbound"),
    "registered": ("已注册", "Registered"), "resolved": ("已解析", "Resolved"),
    "merged": ("已合并", "Merged"), "deleted": ("已删除", "Deleted"), "updated": ("已更新", "Updated"),
    "changed": ("已变更", "Changed"), "running": ("运行中", "Running"), "stopped": ("已停止", "Stopped"),
    "enabled": ("已启用", "Enabled"), "disabled": ("已禁用", "Disabled"), "available": ("可用", "Available"),
    "unsupported": ("不支持", "Unsupported"), "supported": ("支持", "Supported"),
    "numeric": ("数值", "Numeric"), "string": ("字符串", "String"), "boolean": ("布尔", "Boolean"),
    "float": ("浮点", "Float"), "double": ("双精度", "Double"), "int": ("整数", "Integer"),
    "integer": ("整数", "Integer"), "short": ("短整型", "Short"), "long": ("长整型", "Long"),
    "byte": ("字节", "Byte"), "bytes": ("字节", "Bytes"), "bit": ("位", "Bit"),
    "bits": ("位", "Bits"), "word": ("字", "Word"), "words": ("双字", "Words"),
    "unsigned": ("无符号", "Unsigned"), "signed": ("有符号", "Signed"), "endian": ("字节序", "Endian"),
    "big": ("大", "Big"), "little": ("小", "Little"), "low": ("低", "Low"), "high": ("高", "High"),
    "bigendian": ("大端序", "Big Endian"), "littleendian": ("小端序", "Little Endian"),
    "register": ("寄存器", "Register"), "registers": ("寄存器", "Registers"),
    "area": ("区域", "Area"), "zone": ("区域", "Zone"), "nodeid": ("节点 ID", "Node ID"),
    "node_id": ("节点 ID", "Node ID"), "oid": ("OID", "OID"), "mib": ("MIB", "MIB"),
    "dataType": ("数据类型", "Data Type"), "datatype": ("数据类型", "Data Type"),
    "datacategory": ("数据类别", "Data Category"), "dataflag": ("数据标志", "Data Flag"),
    "baudRate": ("波特率", "Baud Rate"), "baud": ("波特率", "Baud"), "baudrate": ("波特率", "Baud Rate"),
    "serial": ("串口", "Serial"), "cascade": ("级联", "Cascade"), "conversion": ("转换", "Conversion"),
    "decimals": ("小数位", "Decimals"), "precision": ("精度", "Precision"), "coefficient": ("系数", "Coefficient"),
    "multi": ("倍率", "Multiplier"), "factor": ("系数", "Factor"), "scale": ("缩放", "Scale"),
    "format": ("格式", "Format"), "formatter": ("格式化器", "Formatter"),
    "display": ("展示", "Display"), "show": ("显示", "Show"), "hide": ("隐藏", "Hide"),
    "visible": ("可见", "Visible"), "hidden": ("隐藏", "Hidden"), "orientation": ("方向", "Orientation"),
    "shape": ("形状", "Shape"), "rotation": ("旋转", "Rotation"), "opacity": ("透明度", "Opacity"),
    "watermark": ("水印", "Watermark"), "trial": ("试用", "Trial"), "license": ("许可证", "License"),
    "machine": ("机器", "Machine"), "code": ("编码", "Code"), "upgrade": ("升级", "Upgrade"),
    "package": ("安装包", "Package"), "version": ("版本", "Version"), "file": ("文件", "File"),
    "files": ("文件", "Files"), "folder": ("文件夹", "Folder"), "dir": ("目录", "Directory"),
    "directory": ("目录", "Directory"), "backup": ("备份", "Backup"), "archive": ("归档", "Archive"),
    "restore": ("恢复", "Restore"), "snapshot": ("快照", "Snapshot"), "schema": ("模式", "Schema"),
    "database": ("数据库", "Database"), "db": ("数据库", "Database"), "mysql": ("MySQL", "MySQL"),
    "postgres": ("PostgreSQL", "PostgreSQL"), "sqlite": ("SQLite", "SQLite"),
    "influxdb": ("InfluxDB", "InfluxDB"), "redis": ("Redis", "Redis"), "driver": ("驱动", "Driver"),
    "drivers": ("驱动", "Drivers"), "table": ("表", "Table"), "query": ("查询", "Query"),
    "transaction": ("事务", "Transaction"), "session": ("会话", "Session"),
    "rows": ("行数", "Rows"), "columns": ("列", "Columns"), "bucket": ("存储桶", "Bucket"),
    "source": ("数据源", "Source"), "dataSource": ("数据源", "Data Source"),
    "username": ("用户名", "Username"), "password": ("密码", "Password"),
    "endpoint": ("连接地址", "Endpoint"), "host": ("主机", "Host"), "port": ("端口", "Port"),
    "database": ("数据库", "Database"), "schema": ("Schema", "Schema"), "filePath": ("文件路径", "File Path"),
    "status": ("状态", "Status"), "enabled": ("启用", "Enabled"), "actions": ("操作", "Actions"),
    "action": ("操作", "Action"), "operation": ("操作", "Operation"), "opt": ("操作", "Operation"),
    "success": ("成功", "Success"), "failed": ("失败", "Failed"), "confirm": ("确认", "Confirm"),
    "deleteConfirm": ("删除确认", "Delete Confirmation"), "deleteFailed": ("删除失败", "Delete Failed"),
    "deleteSuccess": ("删除成功", "Delete Success"), "saveFailed": ("保存失败", "Save Failed"),
    "saveSuccess": ("保存成功", "Save Success"), "addFailed": ("新增失败", "Add Failed"),
    "addSuccess": ("新增成功", "Add Success"), "editFailed": ("编辑失败", "Edit Failed"),
    "editSuccess": ("编辑成功", "Edit Success"), "loadFailed": ("加载失败", "Load Failed"),
    "operationFailed": ("操作失败", "Operation Failed"), "operationSuccess": ("操作成功", "Operation Success"),
    "save": ("保存", "Save"), "cancel": ("取消", "Cancel"), "back": ("返回", "Back"),
    "close": ("关闭", "Close"), "refresh": ("刷新", "Refresh"), "reset": ("重置", "Reset"),
    "search": ("查询", "Search"), "export": ("导出", "Export"), "import": ("导入", "Import"),
    "add": ("新增", "Add"), "edit": ("编辑", "Edit"), "delete": ("删除", "Delete"),
    "enable": ("启用", "Enable"), "disable": ("禁用", "Disable"), "submit": ("提交", "Submit"),
    "loading": ("加载中", "Loading"), "saving": ("保存中", "Saving"), "uploading": ("上传中", "Uploading"),
    "exporting": ("导出中", "Exporting"), "importing": ("导入中", "Importing"),
    "querying": ("查询中", "Querying"), "executing": ("执行中", "Executing"),
    "success": ("成功", "Success"), "error": ("错误", "Error"), "warning": ("警告", "Warning"),
    "info": ("提示", "Info"), "tips": ("提示", "Tips"), "tip": ("提示", "Tip"),
    "description": ("描述", "Description"), "remark": ("备注", "Remark"), "notes": ("备注", "Notes"),
    "comment": ("评论", "Comment"), "comments": ("评论", "Comments"), "feedback": ("反馈", "Feedback"),
    "script": ("脚本", "Script"), "scripts": ("脚本", "Scripts"), "expression": ("表达式", "Expression"),
    "dsl": ("DSL", "DSL"), "function": ("函数", "Function"), "functions": ("函数", "Functions"),
    "example": ("示例", "Example"), "examples": ("示例", "Examples"), "demo": ("演示", "Demo"),
    "debug": ("调试", "Debug"), "dry": ("试运行", "Dry Run"), "run": ("执行", "Run"),
    "output": ("输出", "Output"), "result": ("结果", "Result"), "context": ("上下文", "Context"),
    "args": ("参数", "Arguments"), "argument": ("参数", "Argument"), "arguments": ("参数", "Arguments"),
    "delay": ("延时", "Delay"), "timeout": ("超时", "Timeout"), "duration": ("时长", "Duration"),
    "retry": ("重试", "Retry"), "attempts": ("尝试次数", "Attempts"), "attempt": ("尝试", "Attempt"),
    "max": ("最大", "Max"), "min": ("最小", "Min"), "minimum": ("最小值", "Minimum"),
    "maximum": ("最大值", "Maximum"), "average": ("平均", "Average"), "difference": ("差值", "Difference"),
    "change": ("变化", "Change"), "band": ("死区", "Band"), "deadband": ("死区", "Deadband"),
    "hysteresis": ("回差", "Hysteresis"), "tolerance": ("容差", "Tolerance"),
    "threshold": ("阈值", "Threshold"), "disabled": ("禁用", "Disabled"),
    "compression": ("压缩", "Compression"), "retention": ("保留", "Retention"),
    "keep": ("保留", "Keep"), "keepDay": ("保留天数", "Keep Days"),
    "historyKeepDay": ("历史保留天数", "History Retention Days"),
    "page": ("页", "Page"), "pageSize": ("每页条数", "Page Size"),
    "total": ("总数", "Total"), "currentRowsText": ("当前行数", "Current Rows"),
    "noData": ("暂无数据", "No Data"), "emptyData": ("暂无数据", "No Data"),
    "selected": ("已选择", "Selected"), "selection": ("选择", "Selection"),
    "emptySelection": ("未选择", "Empty Selection"), "selectAll": ("全选", "Select All"),
    "checkAll": ("全选", "Check All"), "clearAll": ("清空", "Clear All"),
    "check": ("检查", "Check"), "checked": ("已检查", "Checked"),
    "confirmDelete": ("确认删除", "Confirm Delete"), "confirmCancel": ("取消", "Cancel"),
    "confirmOk": ("确定", "OK"), "deleteTips": ("删除提示", "Delete Tips"),
    "delConfirm": ("删除确认", "Delete Confirmation"), "delTips": ("删除提示", "Delete Tips"),
    "saveTip": ("保存提示", "Save Tip"), "addTip": ("新增提示", "Add Tip"),
    "editTip": ("编辑提示", "Edit Tip"), "successTip": ("成功提示", "Success Tip"),
    "errorTip": ("错误提示", "Error Tip"), "warningTip": ("警告提示", "Warning Tip"),
    "unsavedTips": ("未保存提示", "Unsaved Tips"), "confirmTips": ("确认提示", "Confirm Tips"),
    "form": ("表单", "Form"), "formItem": ("表单项", "Form Item"), "step": ("步骤", "Step"),
    "steps": ("步骤", "Steps"), "next": ("下一步", "Next"), "prev": ("上一步", "Previous"),
    "previous": ("上一步", "Previous"), "finish": ("完成", "Finish"), "done": ("完成", "Done"),
    "skip": ("跳过", "Skip"), "ok": ("确定", "OK"), "close": ("关闭", "Close"),
    "optional": ("可选", "Optional"), "required": ("必填", "Required"), "must": ("必须", "Must"),
    "need": ("需要", "Need"), "only": ("仅", "Only"), "noSpecialCharOrSpace": ("不能包含特殊字符或空格", "No Special Characters or Spaces"),
    "noSpecialChar": ("不能包含特殊字符", "No Special Characters"),
    "startTime": ("开始时间", "Start Time"), "endTime": ("结束时间", "End Time"),
    "createTime": ("创建时间", "Create Time"), "updateTime": ("更新时间", "Update Time"),
    "operateTime": ("操作时间", "Operation Time"), "happenTime": ("发生时间", "Happen Time"),
    "shotTime": ("抓拍时间", "Snapshot Time"), "clearTime": ("清除时间", "Clear Time"),
    "bootTime": ("启动时间", "Boot Time"), "runTime": ("运行时间", "Runtime"),
    "backupTime": ("备份时间", "Backup Time"), "expireTime": ("过期时间", "Expire Time"),
    "nextDate": ("下次日期", "Next Date"), "installDate": ("安装日期", "Install Date"),
    "expireDate": ("到期日期", "Expire Date"), "dateType": ("日期类型", "Date Type"),
    "startDate": ("开始日期", "Start Date"), "endDate": ("结束日期", "End Date"),
    "today": ("今天", "Today"), "yesterday": ("昨天", "Yesterday"), "tomorrow": ("明天", "Tomorrow"),
    "thisWeek": ("本周", "This Week"), "thisMonth": ("本月", "This Month"),
    "dayType": ("按日", "By Day"), "weekType": ("按周", "By Week"), "monthType": ("按月", "By Month"),
    "yearType": ("按年", "By Year"), "customType": ("自定义", "Custom"),
    "allLevels": ("全部级别", "All Levels"), "allModules": ("全部模块", "All Modules"),
    "allStatuses": ("全部状态", "All Statuses"), "allTypes": ("全部类型", "All Types"),
    "module": ("模块", "Module"), "operator": ("操作员", "Operator"), "operators": ("操作员", "Operators"),
    "clientInfo": ("客户端信息", "Client Info"), "ipAddress": ("IP 地址", "IP Address"),
    "macAddress": ("MAC 地址", "MAC Address"), "gateway": ("网关", "Gateway"),
    "netmask": ("子网掩码", "Subnet Mask"), "dns": ("DNS", "DNS"), "subnet": ("子网", "Subnet"),
    "name": ("名称", "Name"), "fullName": ("全称", "Full Name"), "alias": ("别名", "Alias"),
    "abbreviation": ("简称", "Abbreviation"), "abbrev": ("简称", "Abbreviation"),
    "serialNumber": ("序列号", "Serial Number"), "manufacturer": ("厂商", "Manufacturer"),
    "vendor": ("厂商", "Vendor"), "brand": ("品牌", "Brand"), "product": ("产品", "Product"),
    "model": ("型号", "Model"), "spec": ("规格", "Specification"), "specification": ("规格", "Specification"),
    "installDate": ("安装日期", "Install Date"), "expireDate": ("到期日期", "Expire Date"),
    "assignee": ("处理人", "Assignee"), "dispatcher": ("调度人", "Dispatcher"),
    "category": ("分类", "Category"), "categories": ("分类", "Categories"), "tag": ("标签", "Tag"),
    "tags": ("标签", "Tags"), "relation": ("关系", "Relation"), "relations": ("关系", "Relations"),
    "linkage": ("联动", "Linkage"), "linked": ("已关联", "Linked"), "link": ("关联", "Link"),
    "parent": ("父级", "Parent"), "child": ("子级", "Child"), "children": ("子级", "Children"),
    "sub": ("子", "Sub"), "main": ("主", "Main"), "extra": ("额外", "Extra"),
    "control": ("控制", "Control"), "read": ("读取", "Read"), "write": ("写入", "Write"),
    "rw": ("读写", "Read/Write"), "ro": ("只读", "Read-only"), "wo": ("只写", "Write-only"),
    "push": ("推送", "Push"), "pull": ("拉取", "Pull"), "poll": ("轮询", "Poll"),
    "collector": ("采集器", "Collector"), "collect": ("采集", "Collect"), "gather": ("采集", "Gather"),
    "drive": ("驱动", "Drive"), "sim": ("模拟器", "Simulator"), "deviceSim": ("设备模拟", "Device Simulation"),
    "media": ("媒体", "Media"), "stream": ("流", "Stream"), "webrtc": ("WebRTC", "WebRTC"),
    "flv": ("FLV", "FLV"), "hls": ("HLS", "HLS"), "rtsp": ("RTSP", "RTSP"),
    "channel": ("通道", "Channel"), "channels": ("通道", "Channels"), "codec": ("编码", "Codec"),
    "audio": ("音频", "Audio"), "intercom": ("对讲", "Intercom"), "ptz": ("云台", "PTZ"),
    "zoom": ("缩放", "Zoom"), "focus": ("对焦", "Focus"), "aperture": ("光圈", "Aperture"),
    "preset": ("预置位", "Preset"), "cruise": ("巡航", "Cruise"), "track": ("跟踪", "Track"),
    "snapshot": ("抓拍", "Snapshot"), "record": ("录像", "Record"), "alarmPush": ("报警推送", "Alarm Push"),
    "channelModels": ("通道模型", "Channel Models"), "classNames": ("类别名称", "Class Names"),
    "classCount": ("类别数量", "Class Count"), "confidence": ("置信度阈值", "Confidence"),
    "chip": ("推理芯片", "Chip"), "deviceList": ("设备列表", "Device List"),
    "alarmName": ("报警名称", "Alarm Name"), "alarmLevel": ("报警级别", "Alarm Level"),
    "alarmTime": ("报警时间", "Alarm Time"), "alarmMessage": ("报警消息", "Alarm Message"),
    "alarmClearMessage": ("报警恢复消息", "Alarm Clear Message"),
    "deviceName": ("设备名称", "Device Name"), "deviceType": ("设备类型", "Device Type"),
    "dataName": ("数据名称", "Data Name"), "dataValue": ("数据值", "Data Value"),
    "items": ("项", "Items"), "item": ("项", "Item"), "json": ("JSON", "JSON"),
    "jsonType": ("JSON 类型", "JSON Type"), "options": ("选项", "Options"),
    "runtimeJsonType": ("参数类型", "Parameter Type"), "runtimeJsonOptions": ("参数选项", "Parameter Options"),
    "runtimeJsonDefault": ("默认值", "Default Value"), "runtimeAdvJson": ("高级 JSON", "Advanced JSON"),
    "runtimeEventConfigJson": ("事件配置 JSON", "Event Config JSON"),
    "addParameterFirst": ("请先添加参数", "Please add parameters first"),
    "aboveMaximum": ("高于最大值", "Above Maximum"), "belowMinimum": ("低于最小值", "Below Minimum"),
    "actualValue": ("实际值", "Actual Value"), "batchNo": ("批次号", "Batch No"),
    "approvedBy": ("审批人", "Approved By"), "approvePending": ("待审批", "Approve Pending"),
    "approveSuccess": ("审批成功", "Approve Success"), "confirmCreateOrder": ("确认创建工单", "Confirm Create Order"),
    "createOrder": ("创建工单", "Create Order"), "createOrderFailed": ("创建工单失败", "Create Order Failed"),
    "workOrder": ("工单", "Work Order"), "myWorkOrder": ("我的工单", "My Work Orders"),
    "fields": ("字段", "Fields"), "actions": ("操作", "Actions"),
    "connectionWait": ("等待连接", "Waiting for Connection"), "backupServer": ("备用服务器", "Backup Server"),
    "backupConfig": ("备用配置", "Backup Configuration"), "currentNodeStatus": ("当前节点状态", "Current Node Status"),
    "configApplied": ("配置已应用", "Configuration Applied"), "configLoaded": ("配置已加载", "Configuration Loaded"),
    "addressPlaceholder": ("请输入地址", "Enter address"), "addressRequired": ("地址必填", "Address is required"),
    "rebootRequired": ("需要重启", "Reboot Required"), "configSaveSuccess": ("配置保存成功", "Configuration Saved Successfully"),
    "configSaveFailed": ("配置保存失败", "Configuration Save Failed"), "configLoadFailed": ("配置加载失败", "Configuration Load Failed"),
    "loadSuccess": ("加载成功", "Load Success"), "saveSuccess": ("保存成功", "Save Success"),
    "saveFailed": ("保存失败", "Save Failed"), "copySuccess": ("复制成功", "Copy Success"),
    "copyFailed": ("复制失败", "Copy Failed"), "addFailed": ("新增失败", "Add Failed"),
    "addSuccess": ("新增成功", "Add Success"), "editFailed": ("编辑失败", "Edit Failed"),
    "editSuccess": ("编辑成功", "Edit Success"), "delFailed": ("删除失败", "Delete Failed"),
    "delSuccess": ("删除成功", "Delete Success"), "deleteFailed": ("删除失败", "Delete Failed"),
    "deleteSuccess": ("删除成功", "Delete Success"), "uploadFailed": ("上传失败", "Upload Failed"),
    "uploadSuccess": ("上传成功", "Upload Success"), "importFailed": ("导入失败", "Import Failed"),
    "importSuccess": ("导入成功", "Import Success"), "exportFailed": ("导出失败", "Export Failed"),
    "exportSuccess": ("导出成功", "Export Success"), "queryFailed": ("查询失败", "Query Failed"),
    "querySuccess": ("查询成功", "Query Success"), "executeFailed": ("执行失败", "Execute Failed"),
    "executeSuccess": ("执行成功", "Execute Success"), "testFailed": ("测试失败", "Test Failed"),
    "testSuccess": ("测试成功", "Test Success"), "verifyFailed": ("校验失败", "Verify Failed"),
    "verifySuccess": ("校验成功", "Verify Success"), "connectSuccess": ("连接成功", "Connected"),
    "connectFailed": ("连接失败", "Connection Failed"), "disconnect": ("断开连接", "Disconnect"),
    "online": ("在线", "Online"), "offline": ("离线", "Offline"), "none": ("无", "None"),
    "unknown": ("未知", "Unknown"), "untitled": ("未命名", "Untitled"), "unsaved": ("未保存", "Unsaved"),
    "unbound": ("未绑定", "Unbound"), "unregistered": ("未注册", "Unregistered"),
    "total": ("总共", "Total"), "page": ("第几页", "Page"), "queue": ("队列", "Queue"),
    "priority": ("优先级", "Priority"), "first": ("首次", "First"), "last": ("末次", "Last"),
    "attempts": ("尝试次数", "Attempts"), "cycle": ("周期", "Cycle"), "period": ("周期", "Period"),
    "daily": ("每天", "Daily"), "hour": ("小时", "Hour"), "minute": ("分钟", "Minute"),
    "day": ("日", "Day"), "time": ("时间", "Time"), "date": ("日期", "Date"),
    "hours": ("小时", "Hours"), "minutes": ("分钟", "Minutes"), "seconds": ("秒", "Seconds"),
    "month": ("月", "Month"), "year": ("年", "Year"), "week": ("周", "Week"),
    "localTime": ("本地时间", "Local Time"), "utc": ("UTC", "UTC"), "timezone": ("时区", "Timezone"),
    "dayLight": ("夏令时", "Daylight Saving"), "dst": ("夏令时", "DST"),
    "goTo": ("跳转到", "Go to"), "jump": ("跳转", "Jump"), "link": ("链接", "Link"),
    "unknown": ("未知", "Unknown"), "deleted": ("已删除", "Deleted"), "saved": ("已保存", "Saved"),
    "edited": ("已编辑", "Edited"), "added": ("已新增", "Added"), "created": ("已创建", "Created"),
    "modified": ("已修改", "Modified"), "completed": ("已完成", "Completed"),
    "pending": ("待处理", "Pending"), "processing": ("处理中", "Processing"), "failed": ("失败", "Failed"),
    "finished": ("已完成", "Finished"), "stopped": ("已停止", "Stopped"), "paused": ("已暂停", "Paused"),
    "running": ("运行中", "Running"), "waiting": ("等待中", "Waiting"), "canceled": ("已取消", "Canceled"),
    "cancelled": ("已取消", "Cancelled"), "aborted": ("已中止", "Aborted"),
    "yes": ("是", "Yes"), "no": ("否", "No"), "true": ("是", "True"), "false": ("否", "False"),
    "on": ("开", "On"), "off": ("关", "Off"), "open": ("开启", "Open"), "close": ("关闭", "Close"),
    "left": ("左", "Left"), "right": ("右", "Right"), "up": ("上", "Up"), "down": ("下", "Down"),
    "top": ("顶部", "Top"), "bottom": ("底部", "Bottom"), "center": ("居中", "Center"),
    "horizontal": ("水平", "Horizontal"), "vertical": ("垂直", "Vertical"),
    "row": ("行", "Row"), "col": ("列", "Column"), "index": ("序号", "Index"),
    "order": ("顺序", "Order"), "sort": ("排序", "Sort"), "asc": ("升序", "Ascending"),
    "desc": ("降序", "Descending"), "filter": ("筛选", "Filter"), "groupBy": ("分组", "Group By"),
    "aggregate": ("聚合", "Aggregate"), "avg": ("平均", "Avg"), "sum": ("求和", "Sum"),
    "max": ("最大", "Max"), "min": ("最小", "Min"), "count": ("计数", "Count"),
    "first": ("首值", "First"), "last": ("末值", "Last"), "delta": ("差值", "Delta"),
    "values": ("值", "Values"), "keywords": ("关键字", "Keywords"), "title": ("标题", "Title"),
    "subTitle": ("副标题", "Subtitle"), "header": ("表头", "Header"), "footer": ("页脚", "Footer"),
    "body": ("内容", "Body"), "toolbar": ("工具栏", "Toolbar"), "status": ("状态", "Status"),
    "category": ("类别", "Category"), "type": ("类型", "Type"), "name": ("名称", "Name"),
    "description": ("描述", "Description"), "descriptionPlaceholder": ("请输入描述", "Please enter description"),
    "namePlaceholder": ("请输入名称", "Please enter name"), "titlePlaceholder": ("请输入标题", "Please enter title"),
    "remarkPlaceholder": ("请输入备注", "Please enter remark"), "contentPlaceholder": ("请输入内容", "Please enter content"),
    "address": ("地址", "Address"), "port": ("端口", "Port"), "host": ("主机", "Host"),
    "timeout": ("超时时间", "Timeout"), "interval": ("采集间隔", "Interval"),
    "keepalive": ("保活", "Keepalive"), "heartbeat": ("心跳", "Heartbeat"),
    "protocol": ("协议", "Protocol"), "interface": ("接口", "Interface"),
    "device": ("设备", "Device"), "camera": ("摄像头", "Camera"), "video": ("视频", "Video"),
    "audio": ("音频", "Audio"), "image": ("图像", "Image"), "file": ("文件", "File"),
    "path": ("路径", "Path"), "size": ("大小", "Size"), "length": ("长度", "Length"),
    "width": ("宽度", "Width"), "height": ("高度", "Height"), "top": ("距顶", "Top"),
    "left": ("距左", "Left"), "unit": ("单位", "Unit"), "point": ("小数点", "Decimal"),
    "decimals": ("小数位数", "Decimals"), "scale": ("缩放", "Scale"), "rate": ("频率", "Rate"),
    "frequency": ("频率", "Frequency"), "sensitivity": ("灵敏度", "Sensitivity"),
    "duration": ("持续时间", "Duration"), "delay": ("延迟时间", "Delay"),
    "range": ("范围", "Range"), "offset": ("偏移量", "Offset"), "gain": ("增益", "Gain"),
    "bias": ("偏置", "Bias"), "minValue": ("最小值", "Min Value"), "maxValue": ("最大值", "Max Value"),
    "defaultValue": ("默认值", "Default Value"), "currentValue": ("当前值", "Current Value"),
    "actualValue": ("实际值", "Actual Value"), "targetValue": ("目标值", "Target Value"),
    "setValue": ("设定值", "Set Value"), "setpoint": ("设定值", "Setpoint"),
    "upperLimit": ("上限", "Upper Limit"), "lowerLimit": ("下限", "Lower Limit"),
    "upper": ("上限", "Upper"), "lower": ("下限", "Lower"),
    "highLimit": ("高限", "High Limit"), "lowLimit": ("低限", "Low Limit"),
    "deadZone": ("死区", "Dead Zone"), "step": ("步长", "Step"), "cycle": ("周期", "Cycle"),
    "retention": ("保留策略", "Retention"), "keepDays": ("保留天数", "Keep Days"),
    "keepDay": ("保留天数", "Keep Days"), "keep": ("保留", "Keep"),
    "start": ("开始", "Start"), "stop": ("停止", "Stop"), "restart": ("重启", "Restart"),
    "reset": ("重置", "Reset"), "clear": ("清空", "Clear"), "copy": ("复制", "Copy"),
    "download": ("下载", "Download"), "upload": ("上传", "Upload"), "preview": ("预览", "Preview"),
    "print": ("打印", "Print"), "export": ("导出", "Export"), "import": ("导入", "Import"),
    "save": ("保存", "Save"), "submit": ("提交", "Submit"), "cancel": ("取消", "Cancel"),
    "confirm": ("确定", "Confirm"), "ok": ("确定", "OK"), "back": ("返回", "Back"),
    "close": ("关闭", "Close"), "next": ("下一步", "Next"), "prev": ("上一步", "Prev"),
    "search": ("搜索", "Search"), "refresh": ("刷新", "Refresh"), "delete": ("删除", "Delete"),
    "edit": ("编辑", "Edit"), "view": ("查看", "View"), "detail": ("详情", "Detail"),
    "operate": ("操作", "Operate"), "operation": ("操作", "Operation"), "setting": ("设置", "Setting"),
    "settings": ("设置", "Settings"), "config": ("配置", "Configuration"), "configure": ("配置", "Configure"),
    "configuration": ("配置", "Configuration"), "configured": ("已配置", "Configured"),
    "parameter": ("参数", "Parameter"), "parameters": ("参数", "Parameters"), "param": ("参数", "Param"),
    "params": ("参数", "Parameters"), "property": ("属性", "Property"), "properties": ("属性", "Properties"),
    "configItem": ("配置项", "Config Item"), "fieldName": ("字段名", "Field Name"),
    "fieldType": ("字段类型", "Field Type"), "fieldDescription": ("字段说明", "Field Description"),
    "fieldRequired": ("是否必填", "Field Required"), "fieldDefault": ("默认值", "Field Default"),
    "placeholder": ("占位符", "Placeholder"), "tooltip": ("提示", "Tooltip"),
    "verify": ("验证", "Verify"), "verifyCode": ("验证码", "Verify Code"),
    "code": ("代码", "Code"), "content": ("内容", "Content"), "format": ("格式", "Format"),
    "syntax": ("语法", "Syntax"), "language": ("语言", "Language"), "locale": ("语言环境", "Locale"),
    "languageZh": ("中文", "Chinese"), "languageEn": ("英文", "English"),
    "i18n": ("多语言", "i18n"), "translate": ("翻译", "Translate"),
    "yes": ("是", "Yes"), "no": ("否", "No"), "unknown": ("未知", "Unknown"),
    # Sentence fragments
    "serverError": ("服务器错误", "Server Error"), "loginFailed": ("登录失败", "Login Failed"),
    "logonFailed": ("登录失败", "Logon Failed"), "authFailed": ("认证失败", "Authentication Failed"),
    "passwordError": ("密码错误", "Password Error"), "passwordWrong": ("密码错误", "Wrong Password"),
    "userNotFound": ("用户不存在", "User Not Found"), "userExist": ("用户已存在", "User Already Exists"),
    "autoLogin": ("自动登录", "Auto Login"), "loginTab": ("登录", "Login"),
    "licenseCode": ("许可证码", "License Code"), "machineCode": ("机器码", "Machine Code"),
    "authTitle": ("授权", "Authorization"), "authButton": ("授权", "Authorize"),
    "authExpired": ("授权已过期", "Authorization Expired"), "writeAuthFileError": ("写入授权文件失败", "Write License File Failed"),
    "logonPasswordTips": ("请输入密码", "Please enter password"), "logonBtn": ("登录", "Login"),
    "licenseCodeError": ("许可证码错误", "Invalid License Code"),
    "pageDesc": ("页面不存在", "Page Not Found"), "event": ("事件", "Event"),
    "notFound": ("页面未找到", "Page Not Found"), "forbidden": ("无访问权限", "Forbidden"),
    "backHome": ("返回首页", "Back to Home"), "serverError": ("服务器错误", "Server Error"),
    "jump": ("跳转", "Jump"), "seconds": ("秒", "Seconds"), "minutes": ("分钟", "Minutes"),
    "hours": ("小时", "Hours"), "days": ("天", "Days"), "months": ("个月", "Months"),
    "years": ("年", "Years"), "hoursUnit": ("小时", "Hours"), "hourUnit": ("小时", "Hours"),
    "errorOccurred": ("发生错误", "Error Occurred"), "tryAgain": ("重试", "Try Again"),
    "clickToRetry": ("点击重试", "Click to Retry"), "copyAndClose": ("复制并关闭", "Copy and Close"),
    "operationRecord": ("操作记录", "Operation Record"), "executionResult": ("执行结果", "Execution Result"),
    "executionTime": ("执行时间", "Execution Time"), "executionDuration": ("执行时长", "Execution Duration"),
    "execTime": ("执行时间", "Execution Time"), "execPrvTime": ("上次执行时间", "Previous Execution Time"),
    "execTimes": ("执行次数", "Execution Count"), "addTaskTitle": ("新增任务", "Add Task"),
    "historyKeepDay": ("历史保留天数", "History Retention Days"), "keepVideoDays": ("录像保留天数", "Video Retention Days"),
    "checkVideoSize": ("检查视频大小", "Check Video Size"), "keepDayError": ("保留天数错误", "Invalid Retention Days"),
    "cronExplain": ("Cron 说明", "Cron Explanation"), "addExist": ("已存在", "Already Exists"),
    "addExFailed": ("新增失败", "Add Failed"), "addTaskFailed": ("新增任务失败", "Add Task Failed"),
    "backup": ("备份", "Backup"), "backups": ("备份列表", "Backups"),
    "backingUp": ("备份中", "Backing Up"), "backUpTime": ("备份时间", "Backup Time"),
    "backupUpload": ("上传备份", "Upload Backup"), "builtIn": ("内置", "Built-in"),
    "checkAll": ("全选", "Check All"), "connOutTime": ("连接超时", "Connection Timeout"),
    "configureFailed": ("配置失败", "Configuration Failed"), "configureSuccess": ("配置成功", "Configuration Success"),
    "backupsFailed": ("备份失败", "Backup Failed"), "backupsSuccess": ("备份成功", "Backup Success"),
    "backupsTips": ("备份提示", "Backup Tips"), "confirm": ("确认", "Confirm"),
    "confirmUpgrade": ("确认升级", "Confirm Upgrade"), "beginUpgrade": ("开始升级", "Begin Upgrade"),
    "beginUpgradeLoading": ("升级中", "Upgrading"), "haveNewVersion": ("发现新版本", "New Version Available"),
    "beteVersion": ("测试版本", "Beta Version"), "days": ("天", "Days"), "hours": ("小时", "Hours"),
    "authUpload": ("上传授权", "Upload Authorization"), "authUploadLoading": ("上传授权中", "Uploading Authorization"),
    "authExpiredTitle": ("授权过期提示", "Authorization Expired"), "authExpiredDesc": ("授权已过期，请重新上传授权文件", "Authorization expired, please upload a new license file"),
    "upgradeFileSaveError": ("升级文件保存失败", "Failed to Save Upgrade File"),
    "operation": ("操作", "Operation"), "operationLog": ("操作日志", "Operation Log"),
    "runtimeLog": ("运行日志", "Runtime Log"), "journalLevel": ("日志级别", "Log Level"),
    "journalLevelError": ("错误", "Error"), "journalLevelInfo": ("信息", "Info"), "journalLevelWarning": ("警告", "Warning"),
    "operator": ("操作人", "Operator"), "time": ("时间", "Time"),
    "alarmNotice": ("报警通知", "Alarm Notice"), "alarmWindows": ("报警弹窗", "AlarmWindows"),
    "autoClose": ("自动关闭", "Auto Close"), "autoCloseOpen": ("开启自动关闭", "Enable Auto Close"),
    "autoCloseTrue": ("自动关闭已开启", "Auto Close Enabled"), "openLevel": ("弹窗级别", "Popup Level"),
    "emailNotice": ("邮件通知", "Email Notification"), "mailPassword": ("邮箱密码", "Mail Password"),
    "mailSendSubject": ("邮件主题", "Mail Subject"), "mailSendUserName": ("发件人账号", "Sender Account"),
    "mailServer": ("邮件服务器", "Mail Server"), "mailServerPort": ("邮件服务器端口", "Mail Server Port"),
    "mailTo": ("收件人", "Mail To"), "mailFrom": ("发件人", "Mail From"),
    "recipients": ("收件人", "Recipients"), "voiceNotice": ("语音通知", "Voice Notification"),
    "smsNotice": ("短信通知", "SMS Notification"), "wechatNotice": ("微信通知", "WeChat Notification"),
    "speechTips": ("语音提示", "Voice Tips"), "currentAlarmReport": ("当前报警报表", "Current Alarm Report"),
    "shieldTime": ("屏蔽时间", "Shield Time"), "shieldFailed": ("屏蔽失败", "Shield Failed"),
    "shieldSuccess": ("屏蔽成功", "Shield Success"), "clearFailed": ("清除失败", "Clear Failed"),
    "clearSuccess": ("清除成功", "Clear Success"), "restoreTips": ("恢复提示", "Restore Tips"),
    "alarmMaskTips": ("报警屏蔽提示", "Alarm Mask Tips"), "clear": ("清除", "Clear"),
    "restore": ("恢复", "Restore"), "shield": ("屏蔽", "Shield"),
    "minor": ("次要", "Minor"), "importance": ("重要", "Important"), "urgency": ("紧急", "Urgency"),
    "deadly": ("致命", "Deadly"), "tips": ("提示", "Tips"), "alarmTips": ("报警提示", "Alarm Tips"),
    "alarmLevel": ("报警级别", "Alarm Level"), "alarmType": ("报警类型", "Alarm Type"),
    "alarmTime": ("报警时间", "Alarm Time"), "alarmContent": ("报警内容", "Alarm Content"),
    "alarmSource": ("报警源", "Alarm Source"), "alarmDevice": ("报警设备", "Alarm Device"),
    "alarmZone": ("报警区域", "Alarm Zone"), "alarmArea": ("报警区域", "Alarm Area"),
    "recoverTime": ("恢复时间", "Recover Time"), "ackTime": ("确认时间", "Acknowledge Time"),
    "ackUser": ("确认人", "Acknowledged By"), "ack": ("确认", "Acknowledge"),
    "unack": ("未确认", "Unacknowledged"), "acked": ("已确认", "Acknowledged"),
    "currentAlarm": ("当前报警", "Current Alarm"), "alarmHistory": ("历史报警", "Alarm History"),
    "alarmReport": ("报警报表", "Alarm Report"), "alarmStrategy": ("报警策略", "Alarm Strategy"),
    "modelTrigger": ("模型触发", "Model Trigger"), "restoreMask": ("恢复屏蔽", "Restore Mask"),
    "deviceModel": ("设备模型", "Device Model"), "dataModel": ("数据模型", "Data Model"),
    "newModel": ("新建模型", "New Model"), "refModel": ("关联模型", "Reference Model"),
    "modelDetail": ("模型详情", "Model Detail"), "modelTableOpt": ("模型表操作", "Model Table Actions"),
    "modelBand": ("模型绑定", "Model Binding"), "modelAddSuccess": ("模型新增成功", "Model Added Successfully"),
    "deleteConfirm": ("确认删除", "Delete Confirmation"), "editData": ("编辑数据", "Edit Data"),
    "dataAlarmYes": ("数据报警是", "Data Alarm Yes"), "dataAlarmNo": ("数据报警否", "Data Alarm No"),
    "dataAlarmTips": ("数据报警提示", "Data Alarm Tips"), "dataRecordTimely": ("实时记录", "Realtime Record"),
    "dataRecordCharge": ("计量记录", "Charge Record"), "dataRecordNow": ("当前记录", "Current Record"),
    "dataRecordChangeRate": ("变化率记录", "Change Rate Record"),
    "selectDeviceType": ("选择设备类型", "Select Device Type"), "systemData": ("系统数据", "System Data"),
    "systemVar": ("系统变量", "System Variable"), "deviceData": ("设备数据", "Device Data"),
    "dataFrom": ("数据来源", "Data From"), "dataList": ("数据列表", "Data List"),
    "dataModelList": ("数据模型列表", "Data Model List"), "selectError": ("选择错误", "Selection Error"),
    "new": ("新建", "New"), "manual": ("手动", "Manual"), "addBtn": ("新增", "Add"),
    "roleOperator": ("运维人员", "Operator"), "roleUser": ("普通用户", "User"),
    "editAvatar": ("编辑头像", "Edit Avatar"), "selectAvatar": ("选择头像", "Select Avatar"),
    "uploadAvatarFailed": ("上传头像失败", "Upload Avatar Failed"),
    "uploadAvatarSuccess": ("上传头像成功", "Upload Avatar Success"),
    "avatarSave": ("保存头像", "Save Avatar"), "addUserExist": ("用户已存在", "User Already Exists"),
    "addBtn": ("新增按钮", "Add Button"), "addUser": ("新增用户", "Add User"),
    "addFailed": ("新增失败", "Add Failed"), "addSuccess": ("新增成功", "Add Success"),
}

# Exact key overrides where token composition is awkward.
EXACT_ZH = {
    "account.settings.basic.phone-message": "请输入正确的手机号",
    "account.settings.basic.email-message": "请输入正确的邮箱地址",
    "account.settings.basic.email-invalid": "邮箱格式不正确",
    "account.settings.basic.email-placeholder": "请输入邮箱地址",
    "account.settings.basic.name-message": "请输入名称",
    "account.settings.basic.UserName-message": "请输入用户名",
    "account.settings.basic.profile-message": "请输入个人简介",
    "account.settings.basic.position-message": "请输入职位",
    "account.settings.security.ConfirmNewPassword-description": "两次输入的密码不一致",
    "account.settings.UserList.RoleOperator": "运维人员",
    "account.settings.UserList.RoleUser": "普通用户",
    "reporting.AlarmHistory.DateDayType": "按日",
    "reporting.AlarmHistory.DateWeeklyType": "按周",
    "reporting.AlarmHistory.DateMonthType": "按月",
    "reporting.AlarmHistory.DateDiyType": "自定义",
    "SystemParams.GB28181.CodePrefix": "编码前缀",
    "SystemParams.GB28181.CodePrefixTip": "编码前缀提示",
    "loginPage.serverError": "服务器错误",
    "loginPage.loginTab": "登录",
    "loginPage.logonBtn": "登录",
    "loginPage.logonPasswordTips": "请输入登录密码",
    "loginPage.AutoLogin": "自动登录",
    "loginPage.AuthTitle": "系统授权",
    "loginPage.AuthButton": "上传授权",
    "loginPage.LicenseCode": "授权码",
    "loginPage.MachineCode": "机器码",
    "loginPage.LicenseCodePlaceholder": "请输入授权码",
    "loginPage.LicenseCodeError": "授权码错误",
    "loginPage.WriteAuthFileError": "写入授权文件失败",
    "loginPage.logonFailed": "登录失败",
    "exception.backHome": "返回首页",
    "exception.forbidden": "无访问权限",
    "exception.notFound": "页面未找到",
    "exception.serverError": "服务器错误",
    "dataModel.delete": "删除",
    "dataModel.editData.dataAlarmYes": "启用数据报警",
    "dataModel.editData.dataAlarmNo": "禁用数据报警",
    "customReport.operationFailed": "操作失败",
    "customReport.currentRowsText": "当前行数",
    "AlarmTips.Save": "保存",
    "maintenance.fields.actions": "操作",
    "redundancy.arbiter_unreachable": "仲裁器不可达",
    "redundancy.backup_master": "备用主站",
    "redundancy.backup_node_id": "备用节点 ID",
    "FlowManager.dataPointRequired": "请选择数据点位",
    "FlowManager.currentValue": "当前值",
    "FlowManager.conditionName": "条件名称",
    "FlowManager.demoConfirm": "确认演示",
    "FlowManager.demoAlarmEnd": "演示报警结束",
    "FlowManager.debugSuccess": "调试成功",
    "runtimeLog.autoRefresh": "自动刷新",
    "runtimeLog.activeCount": "活跃数量",
    "runtimeLog.configSaveSuccess": "配置保存成功",
    "runtimeLog.configSaveFailed": "配置保存失败",
    "runtimeLog.configLoadFailed": "配置加载失败",
    "dataModel.alarm.Tips": "提示",
    "dataModel.alarm.Minor": "次要",
    "dataModel.alarm.Importance": "重要",
    "dataModel.alarm.Urgency": "紧急",
    "dataModel.alarm.Deadly": "致命",
    "dataModel.opcuaModel.NodeIDName": "节点名称",
    "dataModel.opcuaModel.NodeIDDataType": "节点数据类型",
    "dataModel.opcuaModel.NodeIDAccessLevel": "节点访问级别",
    "dataModel.opcuaModel.ImportNodeIDLoading": "正在导入节点...",
    "dataModel.opcuaModel.EditNodeID": "编辑节点",
    "dataModel.opcuaModel.AddNodeID": "新增节点",
    "diyReportTemplete.PeriodList.oneDay": "一天",
    "diyReportTemplete.PeriodList.sevenDay": "七天",
    "diyReportTemplete.PeriodList.fivethDay": "五天",
    "diyReportTemplete.PeriodList.onemonth": "一个月",
    "diyReport.SelectData": "选择数据",
    "diyReport.SelectDataAverage": "平均值",
    "diyReport.SelectDataCount": "计数值",
    "diyReport.SelectDataDifference": "差值",
    "diyReport.SelectDataMax": "最大值",
    "diyReport.SelectDataMin": "最小值",
    "diyReport.SelectDataSum": "总和",
    "diyReport.SelectDate": "选择日期",
    "diyReport.SelectDevice": "选择设备",
    "diyReport.SelectRange": "选择范围",
    "diyReport.TimeGe": "时间大于",
    "VideoManager.single": "单画面",
    "VideoManager.four": "四画面",
    "VideoManager.sixth": "六画面",
    "VideoManager.nine": "九画面",
    "VideoManager.full": "全屏",
    "VideoManager.ExitFull": "退出全屏",
    "VideoManager.Intercom": "对讲",
    "VideoManager.SelectChannel": "选择通道",
    "VideoManager.BrowserFullScreenUnsupported": "浏览器不支持全屏",
    "VideoManager.Close": "关闭",
    "VideoManager.EditFailed": "编辑失败",
    "dashBoard.CPU": "CPU 使用率",
    "dashBoard.Goroutine": "协程数",
    "dashBoard.ProCount": "进程数",
    "dashBoard.MacID": "MAC 地址",
    "dashBoard.MemoryShort": "内存概况",
    "dashBoard.ProgramUsed": "程序占用",
    "dashBoard.RunTime": "运行时长",
    "dashBoard.RuntimeInfo": "运行时信息",
    "dashBoard.TimeZone": "时区",
    "dashBoard.HourUnit": "小时",
    "dashBoard.Disk": "磁盘",
    "dashBoard.BootTime": "启动时间",
    "dashBoard.RunTime": "运行时间",
    "status.noSpecialCharOrSpace": "不能包含特殊字符或空格",
    "status.inputCorrectIpAddress": "请输入正确的 IP 地址",
    "status.inputIpAddress": "请输入 IP 地址",
    "status.msgPleaseInputSchemeName": "请输入方案名称",
    "status.msgPleaseSelectData": "请选择数据",
    "status.msgSaveSuccess": "保存成功",
    "status.msgSaveFailed": "保存失败",
    "status.msgDeleteFailed": "删除失败",
    "status.exportDataName": "导出数据名称",
    "status.exportDataUnit": "导出数据单位",
    "status.exportDataValue": "导出数据值",
    "status.exportDevice": "导出设备",
    "status.exportRecordTime": "导出记录时间",
    "component.deviceDataModel.submit": "提交",
    "component.deviceDataModel.cancel": "取消",
    "component.deviceDataModel.Edit": "编辑",
    "component.deviceDataModel.SelectError": "选择错误",
    "component.deviceDataModel.selectDeviceType": "选择设备类型",
    "component.deviceDataModel.SystemData": "系统数据",
    "component.deviceDataModel.SystemVar": "系统变量",
    "component.deviceDataModel.deviceData": "设备数据",
    "component.deviceDataModel.deviceModel": "设备模型",
    "component.deviceDataModel.DataFrom": "数据来源",
    "component.deviceDataModel.DataList": "数据列表",
    "component.deviceDataModel.DataModelList": "数据模型列表",
    "maintenance.fields.status": "状态",
    "maintenance.fields.remark": "备注",
    "maintenance.fields.title": "标题",
    "maintenance.fields.device": "设备",
    "maintenance.fields.description": "描述",
    "maintenance.fields.priority": "优先级",
    "maintenance.fields.assignee": "处理人",
    "maintenance.fields.nextDate": "下次日期",
    "maintenance.fields.manufacturer": "厂商",
    "maintenance.fields.model": "型号",
    "maintenance.fields.serialNumber": "序列号",
    "maintenance.fields.installDate": "安装日期",
    "maintenance.fields.expireDate": "到期日期",
    "maintenance.fields.actions": "操作",
    "maintenance.fields.reporter": "报告人",
    "maintenance.fields.dispatcher": "调度人",
    "maintenance.fields.alarm": "报警",
    "maintenance.fields.createdAt": "创建时间",
    "maintenance.fields.updatedAt": "更新时间",
    "maintenance.fields.steps": "步骤",
    "maintenance.fields.progress": "进度",
    "maintenance.fields.dueDate": "到期日期",
    "maintenance.fields.completedAt": "完成时间",
    "maintenance.fields.operator": "操作人",
    "maintenance.fields.remarkPlaceholder": "请输入备注",
    "maintenance.fields.assigneePlaceholder": "请选择处理人",
    "maintenance.fields.titlePlaceholder": "请输入标题",
    "maintenance.fields.descriptionPlaceholder": "请输入描述",
    "maintenance.fields.priorityPlaceholder": "请选择优先级",
    "maintenance.fields.devicePlaceholder": "请选择设备",
    "maintenance.confirmCreateOrder": "确认创建工单",
    "maintenance.createOrder": "创建工单",
    "maintenance.createOrderFailed": "创建工单失败",
    "alarm.current.AlarmMaskTips": "报警屏蔽提示",
    "alarm.current.ClearFailed": "清除失败",
    "alarm.current.ClearSuccess": "清除成功",
    "alarm.current.CurrentAlarmReport": "当前报警报表",
    "alarm.current.Restore": "恢复",
    "alarm.current.RestoreTips": "恢复提示",
    "alarm.current.ShieldFailed": "屏蔽失败",
    "alarm.current.ShieldSuccess": "屏蔽成功",
    "alarm.current.ShieldTime": "屏蔽时间",
    "alarm.Speech.tips": "语音提示",
    "VideoAI.operationFailed": "操作失败",
    "VideoAI.emptySelection": "请选择通道",
    "recipe.action": "操作",
    "recipe.addParameterFirst": "请先添加参数",
    "recipe.approvePending": "待审批",
    "recipe.approveSuccess": "审批成功",
    "recipe.aboveMaximum": "高于最大值",
    "recipe.belowMinimum": "低于最小值",
    "recipe.actualValue": "实际值",
    "recipe.attempts": "尝试次数",
    "recipe.batchNo": "批次号",
    "recipe.approvedBy": "审批人",
    "recipe.comment": "评论",
    "readData.tableName": "表名",
    "readData.Search": "查询",
    "readData.Reset": "重置",
    "readData.SetFailed": "设置失败",
    "cronEditor.everyMinute": "每分钟",
    "cronEditor.everyHour": "每小时",
    "cronEditor.daily": "每天",
    "cronEditor.weekly": "每周",
    "cronEditor.monthly": "每月",
    "cronEditor.sun": "周日",
    "cronEditor.mon": "周一",
    "cronEditor.tue": "周二",
    "cronEditor.wed": "周三",
    "cronEditor.thu": "周四",
    "cronEditor.fri": "周五",
    "cronEditor.sat": "周六",
    "cronEditor.cronLabel": "Cron 表达式",
    "cronEditor.atTime": "在指定时间",
    "cronEditor.onDayOfMonth": "在每月指定日",
    "cronEditor.onWeekday": "在星期",
    "cronEditor.every": "每",
    "cronEditor.expression": "表达式",
    "cronEditor.formatHint": "格式提示",
    "cronEditor.daySuffix": "日",
    "cronEditor.minuteLabel": "分钟",
    "cronEditor.hours": "小时",
    "cronEditor.minutes": "分钟",
    "maintenance.cycle.": "周期",
    "maintenance.priority.": "优先级",
    "maintenance.units.": "单位",
    "maintenance.titles.": "标题",
    "FlowManager.": "流程管理",
    "FlowManager.categories.": "分类",
    "FlowManager.componentFields.": "组件字段",
    "FlowManager.components.": "组件",
    "runtimeLog.": "运行日志",
    "cronEditor.": "定时表达式",
    "pageDesc": "页面描述",
    "event": "事件",
}

# Special tokenizer exceptions (already lower-case lookup key -> display tokens)
PHRASE_OVERRIDES_ZH = {
    "deleteConfirm": "确认删除", "deleteFailed": "删除失败", "deleteSuccess": "删除成功",
    "saveFailed": "保存失败", "saveSuccess": "保存成功", "operationFailed": "操作失败",
    "operationSuccess": "操作成功", "loadFailed": "加载失败", "loadSuccess": "加载成功",
    "addFailed": "新增失败", "addSuccess": "新增成功", "editFailed": "编辑失败",
    "editSuccess": "编辑成功", "uploadFailed": "上传失败", "uploadSuccess": "上传成功",
    "importFailed": "导入失败", "importSuccess": "导入成功", "exportFailed": "导出失败",
    "exportSuccess": "导出成功", "queryFailed": "查询失败", "querySuccess": "查询成功",
    "connectFailed": "连接失败", "connectSuccess": "连接成功", "testFailed": "测试失败",
    "testSuccess": "测试成功", "verifyFailed": "校验失败", "verifySuccess": "校验成功",
    "serverError": "服务器错误", "loginFailed": "登录失败", "logonFailed": "登录失败",
    "passwordError": "密码错误", "passwordWrong": "密码错误", "userNotFound": "用户不存在",
    "userExist": "用户已存在", "alreadyExists": "已存在", "addUserExist": "用户已存在",
    "noData": "暂无数据", "noSpecialCharOrSpace": "不能包含特殊字符或空格",
    "invalidPoint": "无效点位", "invalidAddress": "无效地址", "invalidIp": "无效 IP 地址",
    "pleaseSelect": "请选择", "pleaseInput": "请输入", "mustBeNumber": "必须为数字",
    "formatError": "格式错误", "parseError": "解析错误", "notFound": "未找到",
    "notSupported": "不支持", "notAllowed": "不允许", "notExist": "不存在",
    "alreadyExist": "已存在", "notChanged": "未变更", "noChange": "无变更",
    "notMatch": "不匹配", "isRequired": "必填", "cannotBeEmpty": "不能为空",
    "onlyRead": "只读", "readOnly": "只读", "readWrite": "读写",
    "maxLength": "最大长度", "minLength": "最小长度", "maxCount": "最大数量",
    "minCount": "最小数量", "maxValue": "最大值", "minValue": "最小值",
    "startTime": "开始时间", "endTime": "结束时间", "createTime": "创建时间",
    "updateTime": "更新时间", "operateTime": "操作时间", "happenTime": "发生时间",
    "clearTime": "清除时间", "bootTime": "启动时间", "runTime": "运行时间",
    "backUpTime": "备份时间", "expireTime": "过期时间", "nextDate": "下次日期",
    "installDate": "安装日期", "expireDate": "到期日期", "dateType": "日期类型",
    "startDate": "开始日期", "endDate": "结束日期",
    "firstRun": "首次运行", "lastRun": "上次运行", "runCount": "运行次数",
    "runDuration": "运行时长", "runStatus": "运行状态",
    "nodeStart": "启动节点", "nodeStop": "停止节点", "nonActivated": "未激活",
    "editData": "编辑数据", "deleteData": "删除数据", "addData": "新增数据",
    "addModel": "新增模型", "addPoint": "新增点位", "deleteModel": "删除模型",
    "deletePoint": "删除点位", "confirmModelDelete": "确认删除模型", "confirmPointDelete": "确认删除点位",
    "importPoint": "导入点位", "exportPoint": "导出点位", "batchDelete": "批量删除",
    "batchEdit": "批量编辑", "batchModify": "批量修改",
    "noSpecialChar": "不能包含特殊字符", "invalidPoint": "无效点位",
    "checkSuccess": "校验成功", "checkFailed": "校验失败",
    "readData": "读取数据", "writeData": "写入数据",
    "enableTip": "启用提示", "enableTipDesc": "启用提示说明",
    "codePrefixTip": "编码前缀提示", "keepaliveInterval": "保活间隔",
    "localSipPort": "本地 SIP 端口", "maxKeepaliveRetry": "最大保活重试次数",
    "serverDomain": "服务器域", "serverId": "服务器编号", "serverPort": "服务器端口",
    "serverIp": "服务器 IP", "sipServer": "SIP 服务器", "sipPort": "SIP 端口",
    "sipId": "SIP 编号", "sipPassword": "SIP 密码", "sipDomain": "SIP 域",
    "civilCode": "行政区划码", "codePrefix": "编码前缀", "gbId": "国标编号",
    "gbCode": "国标编码", "gbCodeRequired": "国标编码必填",
}

EXACT_EN = {
    "account.settings.basic.phone-message": "Please enter a valid phone number",
    "account.settings.basic.email-message": "Please enter a valid email address",
    "account.settings.basic.email-invalid": "Invalid email address",
    "account.settings.basic.email-placeholder": "Please enter email address",
    "account.settings.basic.name-message": "Please enter name",
    "account.settings.basic.UserName-message": "Please enter username",
    "account.settings.basic.profile-message": "Please enter profile",
    "account.settings.basic.position-message": "Please enter position",
    "account.settings.security.ConfirmNewPassword-description": "The two passwords do not match",
    "account.settings.UserList.RoleOperator": "Operator",
    "account.settings.UserList.RoleUser": "User",
    "reporting.AlarmHistory.DateDayType": "By day",
    "reporting.AlarmHistory.DateWeeklyType": "By week",
    "reporting.AlarmHistory.DateMonthType": "By month",
    "reporting.AlarmHistory.DateDiyType": "Custom",
    "SystemParams.GB28181.CodePrefix": "Code prefix",
    "SystemParams.GB28181.CodePrefixTip": "Code prefix tip",
    "loginPage.serverError": "Server error",
    "loginPage.AutoLogin": "Auto login",
    "loginPage.logonPasswordTips": "Please enter password",
    "loginPage.WriteAuthFileError": "Failed to write authorization file",
    "exception.backHome": "Back to home",
    "diyReportTemplete.PeriodList.oneDay": "One day",
    "diyReportTemplete.PeriodList.sevenDay": "Seven days",
    "diyReportTemplete.PeriodList.fivethDay": "Five days",
    "diyReportTemplete.PeriodList.onemonth": "One month",
    "VideoManager.single": "Single view",
    "VideoManager.four": "Four views",
    "VideoManager.sixth": "Six views",
    "VideoManager.nine": "Nine views",
    "cronEditor.everyMinute": "Every minute",
    "cronEditor.everyHour": "Every hour",
    "cronEditor.daily": "Daily",
    "cronEditor.weekly": "Weekly",
    "cronEditor.monthly": "Monthly",
    "cronEditor.sun": "Sunday",
    "cronEditor.mon": "Monday",
    "cronEditor.tue": "Tuesday",
    "cronEditor.wed": "Wednesday",
    "cronEditor.thu": "Thursday",
    "cronEditor.fri": "Friday",
    "cronEditor.sat": "Saturday",
    "dashBoard.MemoryShort": "Memory",
    "dashBoard.MacID": "MAC address",
    "dashBoard.RuntimeInfo": "Runtime info",
    "dashBoard.ProCount": "Process count",
    "dashBoard.ProgramUsed": "Program usage",
    "dashBoard.RunTime": "Uptime",
    "pageDesc": "Page description",
    "event": "Event",
}

ACRONYMS = {
    "gb": "GB", "gb28181": "GB28181", "gbid": "GB ID", "dlt": "DL/T", "cjt": "CJ/T",
    "hj": "HJ", "sl": "SL", "opcua": "OPC UA", "modbus": "Modbus", "iec": "IEC",
    "bacnet": "BACnet", "fins": "FINS", "comli": "COMLI", "ethernetip": "EtherNet/IP",
    "mqtt": "MQTT", "http": "HTTP", "https": "HTTPS", "tcp": "TCP", "udp": "UDP",
    "ip": "IP", "mac": "MAC", "url": "URL", "api": "API", "json": "JSON", "xml": "XML",
    "sql": "SQL", "csv": "CSV", "uuid": "UUID", "id": "ID", "cid": "CID", "uid": "UID",
    "vod": "VOD", "rtmp": "RTMP", "rtsp": "RTSP", "flv": "FLV", "hls": "HLS",
    "webrtc": "WebRTC", "sip": "SIP", "ntp": "NTP", "snmp": "SNMP", "smtp": "SMTP",
    "tls": "TLS", "aes": "AES", "rsa": "RSA", "sha": "SHA", "md5": "MD5",
    "cron": "Cron", "cronEditor": "Cron Editor", "csv": "CSV", "xlsx": "XLSX",
    "cpu": "CPU", "db": "Database", "ntp": "NTP", "ptz": "PTZ", "ai": "AI",
    "rknn": "RKNN", "onnx": "ONNX", "amis": "AMIS", "ism": "ISM", "cnet": "C-Net",
    "ys": "YS", "gb28181": "GB28181", "gb28181": "GB28181", "gb28181": "GB28181",
    "dp": "DP", "tcp": "TCP", "udp": "UDP", "http": "HTTP", "ws": "WebSocket",
    "dlt645": "DL/T 645", "cjt188": "CJ/T 188", "iec104": "IEC 104",
    "cistern": "Cistern", "mib": "MIB", "oid": "OID", "vb": "VB",
}


def collect_keys() -> list[str]:
    keys: set[str] = set(EXTRA_KEYS)
    for path in glob.glob(os.path.join(SRC, "**", "*"), recursive=True):
        if not (path.endswith(".vue") or path.endswith(".js")):
            continue
        try:
            text = html.unescape(open(path, encoding="utf-8", errors="ignore").read())
        except OSError:
            continue
        for m in re.finditer(r'\$t[ce]?\(\s*["\']([^"\']+)["\']', text):
            keys.add(m.group(1))
    namespaces = {k.split(".")[0] for k in keys if "." in k}
    for path in glob.glob(os.path.join(SRC, "**", "*"), recursive=True):
        if not (path.endswith(".vue") or path.endswith(".js")):
            continue
        try:
            text = html.unescape(open(path, encoding="utf-8", errors="ignore").read())
        except OSError:
            continue
        for m in re.finditer(r'["\']([A-Za-z_][\w]*\.[\w.\-]+)["\']', text):
            k = m.group(1)
            if k.split(".")[0] in namespaces:
                keys.add(k)
    return sorted(k for k in keys if k and not k.startswith(".") and not k.endswith("."))


TOKEN_RE = re.compile(r"[A-Z]+(?=[A-Z][a-z]|\d|\b)|[A-Z]?[a-z]+|[A-Z]+|\d+")
TECH_RE = re.compile(
    r"BACnet|OPCUA|Modbus|GB28181|EtherNetIP|DLT645|CJT188|IEC104|IEC61850|"
    r"Profinet|COMLI|RTSP|WebRTC|WebSocket|OpenType|OnnxRuntime|rknn|ONNX|MQTT|"
    r"SNMP|NTP|HTTP|HTTPS|TCP|UDP|RTSP|RTMP|FLV|HLS|SIP|Amis|AMIS|ISM|JSON|XML|CSV|SQL",
    re.IGNORECASE,
)
TECH_ZH = {
    "bacnet": "BACnet", "opcua": "OPC UA", "modbus": "Modbus", "gb28181": "GB28181",
    "ethernetip": "EtherNet/IP", "dlt645": "DL/T 645", "cjt188": "CJ/T 188",
    "iec104": "IEC 104", "iec61850": "IEC 61850", "profinet": "PROFINET",
    "comli": "COMLI", "rtsp": "RTSP", "webrtc": "WebRTC", "websocket": "WebSocket",
    "mqtt": "MQTT", "snmp": "SNMP", "ntp": "NTP", "http": "HTTP", "https": "HTTPS",
    "tcp": "TCP", "udp": "UDP", "rtmp": "RTMP", "flv": "FLV", "hls": "HLS",
    "sip": "SIP", "amis": "AMIS", "ism": "ISM", "json": "JSON", "xml": "XML",
    "csv": "CSV", "sql": "SQL", "rknn": "RKNN", "onnx": "ONNX", "opentype": "opentype.js",
}
GENERIC_LEAF = {
    "title", "name", "address", "port", "status", "enable", "desc", "description",
    "value", "type", "id", "action", "time", "count", "date", "tip", "tips", "operation",
    "key", "url", "path", "host", "mode", "interval", "timeout", "length", "size",
    "level", "priority", "reason", "comment", "content", "format", "code", "flag", "mask",
    "error", "success", "failed", "loading", "saving", "required", "invalid", "list",
    "options", "option", "result", "details", "demo", "placeholder", "state", "version",
    "speed", "rate", "period", "timezone", "username", "password", "email", "phone",
    "message", "msg", "titlePlaceholder", "namePlaceholder", "addressPlaceholder",
    "descriptionPlaceholder", "remark", "remarkPlaceholder", "steps", "progress",
}
CONTAINER_SEGMENTS = {
    "fields", "settings", "basic", "config", "params", "properties", "data", "list",
    "detail", "info", "form", "table", "management", "manage", "edit", "add", "create",
    "options", "tips", "labels", "columns", "values", "items", "records", "model",
}

def split_segment(seg: str) -> list[str]:
    seg = seg.replace("-", "_")
    parts = []
    for chunk in seg.split("_"):
        if not chunk:
            continue
        pos = 0
        while pos < len(chunk):
            m = TECH_RE.match(chunk, pos)
            if m:
                parts.append(m.group(0))
                pos = m.end()
                continue
            m = TOKEN_RE.match(chunk, pos)
            if not m:
                pos += 1
                continue
            parts.append(m.group(0))
            pos = m.end()
    return parts or [seg]

def token_zh(tok: str) -> str:
    low = tok.lower()
    if tok.isdigit():
        return tok
    if low in TECH_ZH:
        return TECH_ZH[low]
    if low in TOKENS:
        return TOKENS[low][0]
    if low in NS_ZH:
        return NS_ZH[low]
    if low == "windows":
        return "弹窗"
    return ACRONYMS.get(low, tok)

def token_en(tok: str) -> str:
    low = tok.lower()
    if tok.isdigit():
        return tok
    if low in TECH_ZH:
        return TECH_ZH[low] if low not in ("opcua", "ethernetip", "dlt645", "cjt188", "iec104", "iec61850") else ACRONYMS.get(low, TOKENS.get(low, (None, tok))[1])
    if low in ACRONYMS:
        return ACRONYMS[low]
    if low in TOKENS:
        return TOKENS[low][1]
    if low in NS_EN:
        return NS_EN[low]
    if low == "windows":
        return "Windows"
    return tok[:1].upper() + tok[1:] if tok else tok

def parts_of(key: str) -> list[str]:
    parts = [p for p in key.split(".") if p]
    if parts and parts[0] in NS_ZH and len(parts) > 1:
        parts = parts[1:]
    return parts

def segment_zh(seg: str) -> str:
    if seg in PHRASE_OVERRIDES_ZH:
        return PHRASE_OVERRIDES_ZH[seg]
    low = seg.lower()
    if low in TOKENS and seg[:1].isupper() and seg[1:].islower():
        return TOKENS[low][0]
    out = []
    for tok in split_segment(seg):
        tl = tok.lower()
        if tl in ("of", "to", "the", "and", "for", "by", "in", "on", "with", "is", "as"):
            continue
        t = token_zh(tok)
        if out and out[-1] == t:
            continue
        # collapse repeated leading word e.g. 邮件 + 邮件通知
        if out and t.startswith(out[-1]):
            out[-1] = t
            continue
        if out and out[-1].endswith(t):
            continue
        out.append(t)
    return "".join(out)

def segment_en(seg: str) -> str:
    words = []
    for tok in split_segment(seg):
        tl = tok.lower()
        if tl in ("of", "to", "the", "and", "for", "by", "in", "on", "with", "is", "as"):
            words.append(tok.capitalize())
            continue
        t = token_en(tok)
        if words and words[-1].lower() == t.lower():
            continue
        if words and t.lower().startswith((words[-1] + " ").lower()):
            words[-1] = t
            continue
        words.append(t)
    return " ".join(words)

def translate_zh(key: str) -> str:
    if key in EXACT_ZH:
        return EXACT_ZH[key]
    parts = parts_of(key)
    if not parts:
        return NS_ZH.get(key.split(".")[0], key)
    leaf = parts[-1]
    zh = segment_zh(leaf)
    if len(parts) >= 2 and (leaf.lower() in GENERIC_LEAF or len(split_segment(leaf)) == 1 and leaf[:1].islower() and leaf.lower() in TOKENS):
        parent = parts[-2]
        if parent.lower() not in CONTAINER_SEGMENTS:
            pz = segment_zh(parent)
            if pz and pz not in zh and zh not in pz:
                zh = pz + (" " if pz[-1:].isascii() and pz[-1:].isalnum() else "") + zh
    return zh or key

def translate_en(key: str) -> str:
    if key in EXACT_EN:
        return EXACT_EN[key]
    parts = parts_of(key)
    if not parts:
        return NS_EN.get(key.split(".")[0], key)
    leaf = parts[-1]
    en = segment_en(leaf)
    if len(parts) >= 2 and (leaf.lower() in GENERIC_LEAF or len(split_segment(leaf)) == 1 and leaf[:1].islower() and leaf.lower() in TOKENS):
        parent = parts[-2]
        if parent.lower() not in CONTAINER_SEGMENTS:
            pe = segment_en(parent)
            if pe and pe.lower() not in en.lower() and en.lower() not in pe.lower():
                en = pe + " " + en
    return en or key

def nest(flat: dict[str, str]) -> dict:
    root: dict = {}
    for key, val in flat.items():
        parts = key.split(".")
        cur = root
        ok = True
        for p in parts[:-1]:
            if p not in cur:
                cur[p] = {}
            elif not isinstance(cur[p], dict):
                ok = False
                break
            cur = cur[p]
        if ok:
            cur[parts[-1]] = val
    return root


def js_dump(obj: dict, indent: int = 2) -> str:
    return json.dumps(obj, ensure_ascii=False, indent=indent)


def main() -> None:
    keys = collect_keys()
    zh = {k: translate_zh(k) for k in keys}
    en = {k: translate_en(k) for k in keys}
    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, "zh.js"), "w", encoding="utf-8") as f:
        f.write("// Auto-generated by tools/reverse/gen_locales.py\n")
        f.write("export default " + js_dump(nest(zh)) + "\n")
    with open(os.path.join(OUT, "en.js"), "w", encoding="utf-8") as f:
        f.write("// Auto-generated by tools/reverse/gen_locales.py\n")
        f.write("export default " + js_dump(nest(en)) + "\n")
    print(f"generated {len(keys)} keys -> locales/zh.js, locales/en.js")


if __name__ == "__main__":
    main()
