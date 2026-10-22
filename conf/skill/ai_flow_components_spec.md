# ISM 流程编排 · RuleGo 节点完整属性参考手册

> 部署：本文件位于 conf/skill/ai_flow_components_spec.md，随 conf 目录整体部署；运行时由后端读取并注入到提示词中。
> 用途：为 LLM 提供 RuleGo 各类节点的完整 configuration schema、参数说明和典型配置示例。

---

## 一、节点分类总览

### 1.1 四大节点类型

| 类型 | type值 | 说明 | 数量 |
|------|--------|------|------|
| **规则节点（rule）** | rule | 数据处理、转换、过滤、聚合 | ~15种 |
| **动作节点（action）** | action | 执行外部操作（HTTP/MQTT/数据库等） | ~12种 |
| **链路节点（chain）** | chain | 子流程调用、条件分支、循环 | ~5种 |
| **端点节点（endpoint）** | endpoint | 流程起点/终点（触发器/输出） | ~8种 |

### 1.2 节点通用属性

每个节点必须包含的通用字段：

```json
{
  "id": "node_001",           // 唯一ID，格式：node_xxx 或 功能名_序号
  "name": "数据过滤",         // 中文显示名（必填）
  "type": "rule",             // 节点类型：rule/action/chain/endpoint
  "componentId": "filter",    // 组件标识符（决定具体功能）
  "configuration": { ... },   // 组件专属配置（详见各章节）
  "x": 200,                   // 画布X坐标（整数）
  "y": 100,                   // 画布Y坐标（整数）
  "source": ["node_prev"],    // 上游节点ID列表（数组）
  "target": ["node_next"]     // 下游节点ID列表（数组）
}
```

---

## 二、规则节点（type: rule）详细说明

### 2.1 filter - 数据过滤

**用途：** 根据条件过滤数据流，只有满足条件的数据才继续传递

**componentId:** `filter`

**configuration schema:**
```json
{
  "expression": "msg.temperature > 30",  // 过滤表达式（JavaScript语法）
  "description": "温度超过30度时放行"
}
```

**支持的运算符：**
- 比较运算：`>`, `<`, `>=`, `<=`, `==`, `!=`
- 逻辑运算：`&&` (与), `||` (或), `!` (非)
- 成员判断：`in`, `not in`
- 类型检查：`typeof`, `instanceof`
- 空值检查：`== null`, `!= null`, `=== undefined`

**expression 可用变量：**
- `msg`: 当前消息体（JSON对象）
- `metadata`: 消息元数据（包含topic、timestamp等）
- `msgType`: 消息类型字符串

**典型配置示例：**

```json
// 示例1：过滤高温告警
{
  "id": "filter_high_temp",
  "name": "高温过滤",
  "type": "rule",
  "componentId": "filter",
  "configuration": {
    "expression": "msg.temperature > 80 && msg.status == 'running'",
    "description": "只放行运行状态且温度超80度的数据"
  },
  "x": 300, "y": 150,
  "source": ["input_mqtt"],
  "target": ["action_alarm"]
}

// 示例2：过滤特定设备
{
  "id": "filter_device_type",
  "name": "设备类型过滤",
  "type": "rule",
  "componentId": "filter",
  "configuration": {
    "expression": "['pump', 'motor', 'fan'].indexOf(msg.deviceType) >= 0",
    "description": "只处理泵/电机/风机三类设备"
  },
  "x": 300, "y": 300,
  "source": ["input_http"],
  "target": ["transform_data"]
}
```

---

### 2.2 jsTransform - JavaScript脚本转换

**用途：** 使用JavaScript对消息进行任意转换、计算、字段增删改

**componentId:** `jsTransform`

**configuration schema:**
```json
{
  "scriptText": "// JavaScript代码\nlet result = msg;\nresult.calculatedValue = msg.a * msg.b + 100;\nreturn {msg: result, metadata: metadata, msgType: msgType};"
}
```

**脚本执行环境：**
- 输入变量：`msg`, `metadata`, `msgType`
- 返回值：必须是 `{msg: ..., metadata: ..., msgType: ...}` 格式
- 支持ES6语法（箭头函数、解构、模板字符串等）
- 不支持DOM操作、文件IO、网络请求（安全沙箱）

**内置工具函数：**
```javascript
// 时间格式化
formatDate(timestamp, pattern)  // pattern: 'yyyy-MM-dd HH:mm:ss'

// JSON操作
JSON.stringify(obj)
JSON.parse(str)

// 数学计算
Math.random()
Math.round()
Math.max/min/abs/sqrt/pow...

// 字符串操作
str.toUpperCase()/toLowerCase()
str.trim()
str.split/join/substring/indexOf...
```

**典型配置示例：**

```json
// 示例1：计算功率因数
{
  "id": "calc_power_factor",
  "name": "计算功率因数",
  "type": "rule",
  "componentId": "jsTransform",
  "configuration": {
    "scriptText": "let result = msg;\nif (msg.activePower > 0 && msg.apparentPower > 0) {\n  result.powerFactor = parseFloat((msg.activePower / msg.apparentPower).toFixed(3));\n} else {\n  result.powerFactor = 0;\n}\nreturn {msg: result, metadata: metadata, msgType: msgType};"
  },
  "x": 400, "y": 200,
  "source": ["input_data"],
  "target": ["output_result"]
}

// 示例2：数据标准化（单位换算+阈值标记）
{
  "id": "normalize_data",
  "name": "数据标准化",
  "type": "rule",
  "componentId": "jsTransform",
  "configuration": {
    "scriptText": "let result = {...msg};\nresult.tempCelsius = (msg.tempFahrenheit - 32) * 5 / 9;\nresult.isAbnormal = result.tempCelsius > 60 || result.pressure > 10;\nresult.timestamp = new Date().toISOString();\nreturn {msg: result, metadata: metadata, msgType: msgType};"
  },
  "x": 500, "y": 250,
  "source": ["filter_valid"],
  "target": ["action_save"]
}
```

---

### 2.3 changeType - 消息类型转换

**用途：** 将消息从一种类型转换为另一种类型（如 POST_REQUEST → POST_RESPONSE）

**componentId:** `changeType`

**configuration schema:**
```json
{
  "expectedMsgTypes": ["POST_REQUEST"],  // 输入消息类型（数组）
  "newMsgType": "POST_RESPONSE"          // 输出消息类型
}
```

**常用消息类型映射：**
| 场景 | 输入类型 | 输出类型 |
|------|---------|---------|
| HTTP请求→响应 | POST_REQUEST / GET_REQUEST | POST_RESPONSE / GET_RESPONSE |
| MQTT发布→订阅 | MQTT_PUBLISH | - |
| 规则引擎触发 | RULE_TRIGGER | - |
| 定时器触发 | TIMER_TICK | - |

---

### 2.4 log - 日志记录

**用途：** 在控制台或日志文件中记录消息内容（调试用）

**componentId:** `log`

**configuration schema:**
```json
{
  "level": "INFO",              // 日志级别: DEBUG/INFO/WARN/ERROR
  "messagePattern": "收到数据: ${msg}"  // 日志模板（支持${}变量替换）
}
```

**支持的日志级别：**
- `DEBUG`: 详细调试信息（开发阶段使用）
- `INFO`: 一般信息（生产环境推荐）
- `WARN`: 警告信息（潜在问题）
- `ERROR`: 错误信息（需要关注）

**messagePattern 支持的变量：**
- `${msg}`: 完整消息体
- `${msg.fieldName}`: 消息体的某个字段
- `${metadata}`: 元数据
- `${metadata.topic}`: MQTT主题
- `${msgType}`: 消息类型

**典型配置：**
```json
{
  "id": "log_debug",
  "name": "调试日志",
  "type": "rule",
  "componentId": "log",
  "configuration": {
    "level": "DEBUG",
    "messagePattern": "[DEBUG] 收到设备数据: ${msg.deviceId}, 温度=${msg.temperature}"
  },
  "x": 350, "y": 180,
  "source": ["input_mqtt"],
  "target": ["next_node"]
}
```

---

### 2.5 aggregation - 数据聚合

**用途：** 对一段时间内的多条数据进行统计聚合（求和/平均/最大/最小/计数）

**componentId:** `aggregation`

**configuration schema:**
```json
{
  "intervalMs": 60000,                    // 聚合时间窗口（毫秒）
  "aggregationFunction": "AVERAGE",       // 聚合函数: SUM/AVERAGE/MAX/MIN/COUNT/FIRST/LAST
  "aggregationField": "value",            // 要聚合的字段名
  "groupField": "deviceId",               // 分组字段（可选，不填则全局聚合）
  "maxBufferedMessages": 1000             // 最大缓存消息数（防止内存溢出）
}
```

**聚合函数说明：**
| 函数 | 说明 | 适用场景 |
|------|------|---------|
| SUM | 求和 | 能耗累计、产量统计 |
| AVERAGE | 平均值 | 温度均值、压力均值 |
| MAX | 最大值 | 峰值记录、极值检测 |
| MIN | 最小值 | 低谷记录、最小值检测 |
| COUNT | 计数 | 事件次数、报文数量 |
| FIRST | 取第一条 | 初始值快照 |
| LAST | 取最后一条 | 最新状态快照 |

**典型配置：**
```json
// 每5分钟计算一次平均温度
{
  "id": "agg_avg_temp",
  "name": "5分钟平均温度",
  "type": "rule",
  "componentId": "aggregation",
  "configuration": {
    "intervalMs": 300000,
    "aggregationFunction": "AVERAGE",
    "aggregationField": "temperature",
    "groupField": "sensorId"
  },
  "x": 450, "y": 220,
  "source": ["input_sensors"],
  "target": ["save_to_db"]
}
```

---

### 2.6 throttle - 限流节流

**用途：** 控制消息通过频率，防止下游被高频数据淹没

**componentId:** `throttle`

**configuration schema:**
```json
{
  "throttleLimit": 10,        // 时间窗口内最多通过的消息数
  "periodInTimeUnit": 1,      // 时间窗口数量
  "timeUnit": "SECONDS"       // 时间单位: SECONDS/MINUTES/HOURS/DAYS
}
```

**工作原理：**
- 在指定时间窗口内，只允许前 N 条消息通过
- 超出限制的消息将被丢弃（不会阻塞等待）
- 窗口结束后重新计数

**典型配置：**
```json
// 每秒最多处理10条消息
{
  "id": "throttle_input",
  "name": "限流10条/秒",
  "type": "rule",
  "componentId": "throttle",
  "configuration": {
    "throttleLimit": 10,
    "periodInTimeUnit": 1,
    "timeUnit": "SECONDS"
  },
  "x": 250, "y": 120,
  "source": ["high_freq_source"],
  "target": ["process_node"]
}
```

---

### 2.7 delay - 延迟传递

**用途：** 将消息延迟指定时间后再传递给下游

**componentId:** `delay`

**configuration schema:**
```json
{
  "delayPeriod": 5,           // 延迟时长
  "delayTimeUnit": "SECONDS", // 时间单位: SECONDS/MINUTES/HILLISECONDS
  "maxPendingMsgs": 1000      // 最大待处理消息数
}
```

**应用场景：**
- 设备启动后延迟X秒再采集数据
- 批量操作间隔执行
- 重试机制中的延迟重发
- 模拟真实时序场景

**典型配置：**
```json
// 延迟3秒后发送
{
  "id": "delay_send",
  "name": "延迟3秒",
  "type": "rule",
  "componentId": "delay",
  "configuration": {
    "delayPeriod": 3,
    "delayTimeUnit": "SECONDS",
    "maxPendingMsgs": 500
  },
  "x": 380, "y": 190,
  "source": ["trigger_event"],
  "target": ["action_execute"]
}
```

---

### 2.8 enricher - 数据富化

**用途：** 从外部数据源（静态配置/数据库/API）获取额外数据并合并到消息中

**componentId:** `enricher`

**configuration schema:**
```json
{
  "enrichmentMode": "STATIC",      // 富化模式: STATIC/DYNAMIC
  "staticData": {                  // STATIC模式的静态数据
    "location": "车间A",
    "department": "生产部"
  },
  "dynamicConfig": {               // DYNAMIC模式的动态查询配置
    "dataSource": "database",      // 数据源类型: database/http/mqtt
    "query": "SELECT name, unit FROM devices WHERE id = ${msg.deviceId}",
    "timeoutMs": 5000
  }
}
```

**应用场景：**
- 为传感器数据补充设备名称、位置、部门等元信息
- 将设备ID转换为可读名称
- 合并配置表中的阈值参数

**典型配置：**
```json
// 静态富化：添加固定属性
{
  "id": "enrich_static",
  "name": "添加项目信息",
  "type": "rule",
  "componentId": "enricher",
  "configuration": {
    "enrichmentMode": "STATIC",
    "staticData": {
      "projectName": "智慧工厂",
      "region": "华东区",
      "version": "V2.0"
    }
  },
  "x": 320, "y": 160,
  "source": ["input_raw"],
  "target": ["transform"]
}
```

---

## 三、动作节点（type: action）详细说明

### 3.1 httpAction - HTTP请求

**用途：** 向外部HTTP服务发送POST/GET/PUT/DELETE请求

**componentId:** `httpAction`

**configuration schema:**
```json
{
  "url": "http://api.example.com/data",    // 请求URL（支持${}变量）
  "method": "POST",                        // HTTP方法: POST/GET/PUT/DELETE/PATCH
  "headers": {                             // 请求头（可选）
    "Content-Type": "application/json",
    "Authorization": "Bearer ${token}"
  },
  "body": "${msg}",                        // 请求体（POST/PUT/PATCH时使用）
  "requestTimeoutMs": 5000,                // 请求超时时间（毫秒）
  "maxParallelRequests": 10,               // 最大并行请求数
  "responseType": "JSON",                  // 响应解析方式: JSON/TEXT
  "successStatusCode": [200, 201],         // 视为成功的HTTP状态码
  "retryCount": 3,                         // 失败重试次数
  "retryIntervalMs": 1000                  // 重试间隔（毫秒）
}
```

**URL 支持的变量替换：**
- `${msg.fieldName}`: 消息体字段
- `${metadata.fieldName}`: 元数据字段
- `${env.VAR_NAME}`: 环境变量

**典型配置示例：**

```json
// 示例1：POST数据到第三方平台
{
  "id": "push_to_platform",
  "name": "推送数据到平台",
  "type": "action",
  "componentId": "httpAction",
  "configuration": {
    "url": "https://platform.example.com/api/v1/telemetry",
    "method": "POST",
    "headers": {
      "Content-Type": "application/json",
      "X-API-Key": "your-api-key-here"
    },
    "body": "{\"device\":\"${msg.deviceId}\",\"temperature\":${msg.temperature},\"timestamp\":\"${msg.time}\"}",
    "requestTimeoutMs": 3000,
    "retryCount": 2,
    "retryIntervalMs": 1000
  },
  "x": 550, "y": 280,
  "source": ["transform_data"],
  "target": []
}

// 示例2：GET查询设备信息
{
  "id": "query_device_info",
  "name": "查询设备信息",
  "type": "action",
  "componentId": "httpAction",
  "configuration": {
    "url": "http://internal-api/devices/${msg.deviceId}",
    "method": "GET",
    "headers": {
      "Authorization": "Bearer ${metadata.token}"
    },
    "requestTimeoutMs": 2000,
    "responseType": "JSON"
  },
  "x": 420, "y": 180,
  "source": ["input_trigger"],
  "target": ["process_response"]
}
```

---

### 3.2 mqttAction - MQTT发布

**用途：** 向MQTT Broker发布消息到指定主题

**componentId:** `mqttAction`

**configuration schema:**
```json
{
  "topic": "v1/devices/telemetry",    // 发布主题（支持${}变量）
  "qos": 1,                           // 服务质量等级: 0/1/2
  "retain": false,                    // 是否保留消息
  "messageBodyExpression": "${msg}"   // 消息体（支持表达式）
}
```

**QoS 等级说明：**
| QoS | 含义 | 适用场景 |
|-----|------|---------|
| 0 | 最多投递一次（可能丢失） | 实时性要求高、允许丢包的场景 |
| 1 | 至少投递一次（可能重复） | 一般业务数据（推荐） |
| 2 | 只投递一次（保证不丢不重） | 关键业务、计费系统 |

**典型配置：**
```json
{
  "id": "publish_telemetry",
  "name": "发布遥测数据",
  "type": "action",
  "componentId": "mqttAction",
  "configuration": {
    "topic": "devices/${msg.deviceId}/telemetry",
    "qos": 1,
    "retain": false,
    "messageBodyExpression": "{\"temp\":${msg.temperature},\"pressure\":${msg.pressure}}"
  },
  "x": 480, "y": 240,
  "source": ["aggregate_data"],
  "target": []
}
```

---

### 3.3 saveToDbAction - 保存到数据库

**用途：** 将消息数据持久化存储到关系型数据库

**componentId:** `saveToDbAction`

**configuration schema:**
```json
{
  "dataSourceName": "postgres_db",    // 数据源名称（在系统中预配置）
  "tableName": "device_telemetry",    // 目标表名
  "columnMappings": [                 // 字段映射关系
    {"columnName": "device_id", "expression": "${msg.deviceId}"},
    {"columnName": "temperature", "expression": "${msg.temperature}"},
    {"columnName": "pressure", "expression": "${msg.pressure}"},
    {"columnName": "created_at", "expression": "NOW()"}
  ],
  "batchSize": 100,                   // 批量写入大小
  "batchIntervalMs": 5000            // 批量写入间隔
}
```

**columnMappings 说明：**
- `columnName`: 数据库列名
- `expression`: 值表达式（支持SQL函数如NOW(), CURRENT_TIMESTAMP）

**典型配置：**
```json
{
  "id": "save_telemetry",
  "name": "保存遥测数据",
  "type": "action",
  "componentId": "saveToDbAction",
  "configuration": {
    "dataSourceName": "ism_main_db",
    "tableName": "telemetry_data",
    "columnMappings": [
      {"columnName": "device_id", "expression": "${msg.deviceId}"},
      {"columnName": "metric_name", "expression": "${msg.metric}"},
      {"columnName": "metric_value", "expression": "${msg.value}"},
      {"columnName": "unit", "expression": "${msg.unit}"},
      {"columnName": "record_time", "expression": "${msg.timestamp}"},
      {"columnName": "created_at", "expression": "NOW()"}
    ],
    "batchSize": 50,
    "batchIntervalMs": 3000
  },
  "x": 520, "y": 260,
  "source": ["validate_data"],
  "target": []
}
```

---

### 3.4 sendEmailAction - 发送邮件

**用途：** 通过SMTP服务器发送邮件通知

**componentId:** `sendEmailAction`

**configuration schema:**
```json
{
  "from": "system@company.com",       // 发件人地址
  "to": "${msg.recipient}",           // 收件人地址（支持多个，逗号分隔）
  "cc": "",                           // 抄送（可选）
  "bcc": "",                          // 密抄（可选）
  "subject": "【告警】${msg.alarmType}",  // 邮件主题
  "body": "设备${msg.deviceName}发生${msg.alarmType}告警\\n当前值：${msg.currentValue}\\n阈值：${msg.threshold}\\n时间：${msg.time}",  // 邮件正文
  "contentType": "text/plain",        // 内容类型: text/plain/text/html
  "attachments": []                   // 附件路径列表（可选）
}
```

**典型配置：**
```json
{
  "id": "send_alarm_email",
  "name": "发送告警邮件",
  "type": "action",
  "componentId": "sendEmailAction",
  "configuration": {
    "from": "ism-alert@factory.com",
    "to": "ops-team@factory.com,manager@factory.com",
    "subject": "【紧急告警】${msg.deviceName}-${msg.alarmType}",
    "body": "<h2 style='color:red'>设备告警通知</h2><p>设备：<strong>${msg.deviceName}</strong></p><p>告警类型：<strong>${msg.alarmType}</strong></p><p>当前值：<strong>${msg.currentValue}</strong></p><p>阈值：<strong>${msg.threshold}</strong></p><p>发生时间：${msg.time}</p>",
    "contentType": "text/html"
  },
  "x": 600, "y": 320,
  "source": ["check_alarm_level"],
  "target": []
}
```

---

### 3.5 sendSmsAction - 发送短信

**用途：** 通过短信网关发送短信通知

**componentId:** `sendSmsAction`

**configuration schema:**
```json
{
  "phoneNumber": "${msg.phone}",     // 手机号码
  "messageTemplate": "【ISM】${msg.deviceName}发生${msg.alarmType}，当前值${msg.currentValue}",  // 短信模板
  "signName": "ISM智能工厂"          // 短信签名
}
```

**注意事项：**
- 短信内容通常限制70个汉字（含签名）
- 必须在短信服务商处预先审核通过签名和模板
- 手机号码格式：+86或纯11位数字

**典型配置：**
```json
{
  "id": "send_alarm_sms",
  "name": "发送告警短信",
  "type": "action",
  "componentId": "sendSmsAction",
  "configuration": {
    "phoneNumber": "${msg.onDutyPhone}",
    "messageTemplate": "【ISM】${msg.deviceName}${msg.alarmType}，值:${msg.currentValue}，请及时处理",
    "signName": "ISM智能工厂"
  },
  "x": 580, "y": 300,
  "source": ["critical_alarm_filter"],
  "target": []
}
```

---

### 3.6 logToDbAction - 记录操作日志

**用途：** 将关键操作记录到系统日志表中（审计追踪）

**componentId:** `logToDbAction`

**configuration schema:**
```json
{
  "logLevel": "INFO",                // 日志级别: INFO/WARN/ERROR
  "category": "DATA_PROCESSING",     // 日志分类
  "message": "处理设备${msg.deviceId}的数据，温度=${msg.temperature}",  // 日志内容
  "additionalInfo": {}               // 附加信息（JSON对象）
}
```

**典型配置：**
```json
{
  "id": "log_operation",
  "name": "记录操作日志",
  "type": "action",
  "componentId": "logToDbAction",
  "configuration": {
    "logLevel": "INFO",
    "category": "ALARM_HANDLING",
    "message": "触发告警处理流程，设备=${msg.deviceId}，告警类型=${msg.alarmType}",
    "additionalInfo": {
      "operator": "SYSTEM",
      "flowId": "alarm_handling_flow"
    }
  },
  "x": 480, "y": 260,
  "source": ["handle_alarm"],
  "target": []
}
```

---

## 四、链路节点（type: chain）详细说明

### 4.1 switchNode - 条件分支

**用途：** 根据条件将消息路由到不同的分支（类似if-else if-else）

**componentId:** `switchNode`

**configuration schema:**
```json
{
  "cases": [                         // 条件分支列表（按顺序匹配）
    {
      "condition": "msg.temperature > 80",  // 分支条件（JavaScript表达式）
      "name": "高温分支",                     // 分支名称
      "relationIds": ["node_high_temp"]      // 该分支的目标节点ID列表
    },
    {
      "condition": "msg.temperature > 50",
      "name": "中温分支",
      "relationIds": ["node_medium_temp"]
    }
  ],
  "defaultRelationIds": ["node_normal"]  // 默认分支（所有条件都不满足时）
}
```

**匹配规则：**
- 按cases数组顺序依次判断
- 第一个满足条件的分支会被执行（短路逻辑）
- 所有条件都不满足则走default分支
- 每个分支可以有多个目标节点

**典型配置：**
```json
{
  "id": "switch_by_level",
  "name": "按温度等级分流",
  "type": "chain",
  "componentId": "switchNode",
  "configuration": {
    "cases": [
      {
        "condition": "msg.temperature >= 90",
        "name": "严重高温",
        "relationIds": ["action_critical_alarm", "log_critical"]
      },
      {
        "condition": "msg.temperature >= 70",
        "name": "一般高温",
        "relationIds": ["action_warning_alarm"]
      },
      {
        "condition": "msg.temperature >= 50",
        "name": "轻微异常",
        "relationIds": ["log_warning"]
      }
    ],
    "defaultRelationIds": ["save_to_db"]
  },
  "x": 360, "y": 180,
  "source": ["input_sensor"],
  "target": ["action_critical_alarm", "action_warning_alarm", "log_warning", "save_to_db"]
}
```

---

### 4.2 chainInput - 子流程输入

**用途：** 定义子流程的入口点（接收来自父流程的数据）

**componentId:** `chainInput`

**configuration schema:**
```json
{}  // 无需额外配置
```

**使用场景：**
- 将复杂流程拆分为多个子流程（模块化设计）
- 相同逻辑在不同主流程中复用
- 降低单个流程图的复杂度

**典型配置：**
```json
{
  "id": "sub_process_input",
  "name": "子流程入口",
  "type": "chain",
  "componentId": "chainInput",
  "configuration": {},
  "x": 100, "y": 200,
  "source": [],
  "target": ["process_step1"]
}
```

---

### 4.3 chainOutput - 子流程输出

**用途：** 定义子流程的出口点（将结果返回父流程）

**componentId:** `chainOutput`

**configuration schema:**
```json
{}  // 无需额外配置
```

**典型配置：**
```json
{
  "id": "sub_process_output",
  "name": "子流程出口",
  "type": "chain",
  "componentId": "chainOutput",
  "configuration": {},
  "x": 700, "y": 200,
  "source": ["final_transform"],
  "target": []
}
```

---

## 五、端点节点（type: endpoint）详细说明

### 5.1 mqttEndpoint - MQTT消息端点

**用途：** 作为流程的起点，监听MQTT Broker上的特定主题

**componentId:** `mqttEndpoint`

**configuration schema:**
```json
{
  "topicFilter": "v1/devices/+/telemetry",  // 主题过滤器（支持+和#通配符）
  "qos": 1                                  // 订阅的服务质量等级
}
```

**通配符说明：**
- `+`: 匹配单层主题（如 `v1/devices/+/telemetry` 匹配 `v1/devices/device1/telemetry`）
- `#`: 匹配多层主题（如 `v1/#` 匹配 `v1/a/b/c`）

**典型配置：**
```json
{
  "id": "mqtt_input",
  "name": "MQTT遥测数据接入",
  "type": "endpoint",
  "componentId": "mqttEndpoint",
  "configuration": {
    "topicFilter": "devices/${projectId}/telemetry/#",
    "qos": 1
  },
  "x": 80, "y": 150,
  "source": [],
  "target": ["parse_data"]
}
```

---

### 5.2 restApiEndpoint - REST API端点

**用途：** 作为流程的起点，接收外部HTTP请求（Webhook回调）

**componentId:** `restApiEndpoint`

**configuration schema:**
```json
{
  "httpMethod": "POST",              // 监听的HTTP方法: POST/GET/PUT/DELETE
  "requestPath": "/api/v1/webhook/alarm"  // 请求路径
}
```

**典型配置：**
```json
{
  "id": "webhook_alarm",
  "name": "告警Webhook接收",
  "type": "endpoint",
  "componentId": "restApiEndpoint",
  "configuration": {
    "httpMethod": "POST",
    "requestPath": "/api/v1/webhook/alarm"
  },
  "x": 80, "y": 280,
  "source": [],
  "target": ["parse_webhook"]
}
```

---

### 5.3 timerEndpoint - 定时器端点

**用途：** 作为流程的起点，按固定周期定时触发

**componentId:** `timerEndpoint`

**configuration schema:**
```json
{
  "period": 60,                      // 触发周期数值
  "timeUnit": "SECONDS"             // 时间单位: SECONDS/MINUTES/HOURS/DAYS
}
```

**典型配置：**
```json
// 每5分钟触发一次
{
  "id": "timer_5min",
  "name": "5分钟定时任务",
  "type": "endpoint",
  "componentId": "timerEndpoint",
  "configuration": {
    "period": 5,
    "timeUnit": "MINUTES"
  },
  "x": 80, "y": 100,
  "source": [],
  "target": ["query_devices"]
}

// 每天凌晨2点执行（使用cron表达式更灵活）
{
  "id": "timer_daily",
  "name": "每日报表生成",
  "type": "endpoint",
  "componentId": "timerEndpoint",
  "configuration": {
    "period": 24,
    "timeUnit": "HOURS"
  },
  "x": 80, "y": 400,
  "source": [],
  "target": ["generate_report"]
}
```

---

## 六、完整流程模板示例

### 6.1 设备数据采集与存储流程

**场景描述：** 从MQTT接收设备遥测数据 → 解析验证 → 聚合统计 → 存储数据库

**流程图示意：**
```
[mqttEndpoint] → [jsTransform] → [filter] → [aggregation] → [saveToDb]
                                                                    ↓
                                                              [log]（完成日志）
```

**完整JSON：**
```json
{
  "nodes": [
    {
      "id": "mqtt_input",
      "name": "MQTT数据接入",
      "type": "endpoint",
      "componentId": "mqttEndpoint",
      "configuration": {
        "topicFilter": "devices/+/telemetry",
        "qos": 1
      },
      "x": 80, "y": 150,
      "source": [],
      "target": ["parse_payload"]
    },
    {
      "id": "parse_payload",
      "name": "解析载荷",
      "type": "rule",
      "componentId": "jsTransform",
      "configuration": {
        "scriptText": "let data = typeof msg.payload === 'string' ? JSON.parse(msg.payload) : msg.payload;\ndata.receivedAt = new Date().toISOString();\nreturn {msg: data, metadata: metadata, msgType: msgType};"
      },
      "x": 230, "y": 150,
      "source": ["mqtt_input"],
      "target": ["validate_data"]
    },
    {
      "id": "validate_data",
      "name": "数据校验",
      "type": "rule",
      "componentId": "filter",
      "configuration": {
        "expression": "msg.deviceId != null && msg.temperature != null && !isNaN(msg.temperature)",
        "description": "过滤无效数据"
      },
      "x": 380, "y": 150,
      "source": ["parse_payload"],
      "target": ["agg_1min"]
    },
    {
      "id": "agg_1min",
      "name": "1分钟聚合",
      "type": "rule",
      "componentId": "aggregation",
      "configuration": {
        "intervalMs": 60000,
        "aggregationFunction": "AVERAGE",
        "aggregationField": "temperature",
        "groupField": "deviceId"
      },
      "x": 530, "y": 150,
      "source": ["validate_data"],
      "target": ["save_db"]
    },
    {
      "id": "save_db",
      "name": "保存到数据库",
      "type": "action",
      "componentId": "saveToDbAction",
      "configuration": {
        "dataSourceName": "ism_db",
        "tableName": "telemetry_aggregated",
        "columnMappings": [
          {"columnName": "device_id", "expression": "${msg.deviceId}"},
          {"columnName": "avg_temperature", "expression": "${msg.temperature}"},
          {"columnName": "window_start", "expression": "${msg.windowStart}"},
          {"columnName": "created_at", "expression": "NOW()"}
        ]
      },
      "x": 680, "y": 150,
      "source": ["agg_1min"],
      "target": ["log_complete"]
    },
    {
      "id": "log_complete",
      "name": "完成日志",
      "type": "rule",
      "componentId": "log",
      "configuration": {
        "level": "INFO",
        "messagePattern": "[COMPLETE] 设备${msg.deviceId}的1分钟平均温度(${msg.temperature})已保存"
      },
      "x": 830, "y": 150,
      "source": ["save_db"],
      "target": []
    }
  ]
}
```

---

### 6.2 多级告警处理流程

**场景描述：** 接收设备数据 → 判断告警等级 → 不同等级走不同处理路径

**流程图示意：**
```
[timerEndpoint] → [queryDevices] → [switchByLevel]
                                      ├─[≥90°C]→[sendSMS]+[sendEmail]+[createTicket]
                                      ├─[≥70°C]→[sendEmail]
                                      └─[默认]→[logOnly]
```

**核心节点配置（switchNode部分）：**
```json
{
  "id": "switch_alarm_level",
  "name": "告警等级分流",
  "type": "chain",
  "componentId": "switchNode",
  "configuration": {
    "cases": [
      {
        "condition": "msg.temperature >= 90 || msg.pressure >= 15",
        "name": "严重告警",
        "relationIds": ["sms_alert", "email_alert", "ticket_create"]
      },
      {
        "condition": "msg.temperature >= 70 || msg.pressure >= 10",
        "name": "一般告警",
        "relationIds": ["email_alert"]
      }
    ],
    "defaultRelationIds": ["log_only"]
  },
  "x": 400, "y": 200,
  "source": ["check_threshold"],
  "target": ["sms_alert", "email_alert", "ticket_create", "log_only"]
}
```

---

## 七、最佳实践与常见错误

### 7.1 设计原则

1. **单一职责**：每个节点只做一件事（不要在一个jsTransform里同时做转换+验证+路由）
2. **可测试性**：复杂逻辑拆分为多个简单节点，便于单独调试
3. **容错设计**：关键路径添加log节点记录中间状态
4. **幂等性**：动作节点考虑重复执行的后果（如数据库插入需去重）
5. **性能考量**：
   - 高频数据先过滤再聚合
   - HTTP请求设置合理超时和重试
   - 数据库操作使用批量写入

### 7.2 常见错误

❌ **错误1：filter表达式语法错误**
```json
{"expression": "msg.temperature > 80 and msg.status == 'running'"}  // ❌ 用了and
```
✅ **修正：**
```json
{"expression": "msg.temperature > 80 && msg.status == 'running'"}  // ✅ 用&&
```

❌ **错误2：jsTransform忘记返回值**
```json
{"scriptText": "msg.result = msg.a + msg.b;"}  // ❌ 缺少return
```
✅ **修正：**
```json
{"scriptText": "let result = msg; result.result = msg.a + msg.b; return {msg: result, metadata: metadata, msgType: msgType};"}
```

❌ **错误3：switchNode的target未列出所有可能的下游节点**
```json
{"target": ["node_a"]}  // ❌ 只列了一个，但cases里有多个分支
```
✅ **修正：**
```json
{"target": ["node_a", "node_b", "node_default"]}  // ✅ 列出所有可能的目标
```

❌ **错误4：HTTP请求body未转义引号**
```json
{"body": "{"device":"${msg.id}"}"}  // ❌ JSON嵌套引号冲突
```
✅ **修正：**
```json
{"body": "{\"device\":\"${msg.id}\"}"}  // ✅ 转义内层引号
```

### 7.3 性能优化建议

1. **减少不必要的jsTransform**：能用filter/enricher解决的就不要写JS
2. **合理设置聚合窗口**：窗口太小导致频繁输出，太大导致延迟过高
3. **批量操作**：数据库写入、HTTP请求尽量使用批量模式
4. **异步处理**：耗时操作（如发邮件、调外部API）放在流程末尾
5. **监控瓶颈**：在关键节点前后加log，观察处理耗时

---

## 八、输出约束

1. **严格JSON格式**：不要Markdown围栏，不要注释文字
2. **唯一ID**：每个节点的id必须全局唯一（建议命名规范：功能_序号）
3. **完整的source/target**：明确声明上下游关系
4. **合理的坐标**：x/y为正整数，建议间距≥120px避免重叠
5. **合法的componentId**：只能使用本章定义过的组件标识符
6. **configuration完整性**：必填字段不能缺失
7. **节点数量控制**：单流程建议≤30个节点（超出考虑拆分子流程）
8. **无循环依赖**：不允许形成A→B→C→A的环路