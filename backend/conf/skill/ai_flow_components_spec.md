# FcxWeb 流程编排 · 当前 RuleGo 组件目录使用规范

## 目录来源与覆盖边界

本文件提供组件选型和 DSL 规则；**组件全集由请求中的 `flowContext.components` 动态提供**，不要在此文件维护一份会过期的组件名称白名单。

前端从 FcxWeb `/FlowComponents` 读取当前服务注册的组件。服务端合并 FcxWeb 平台表与 RuleGo 注册表，跳过已禁用组件。前端再用本地官方组件快照补充已返回组件的标签、字段说明、选项和路由表单。因而本次请求目录代表“当前服务实际可用组件”，不代表所有上游 RuleGo 版本、未安装插件或已禁用组件。

目录每项可能包含：

- `type`：真实组件类型，是 DSL 唯一合法类型标识。
- `label`、`description`、`category`：名称、用途和组件分类。
- `componentKind`：节点种类。`ec` 为外部入口端点；其他种类由当前设计器作为普通节点保存。
- `unsafe`：危险标记。`true` 的组件在设计器中不可添加，AI 必须排除。
- `relationTypes`：组件可能输出的关系名，连线类型必须从这里选。
- `fields`：配置 schema，含字段名、类型、必填、默认值、说明、校验、嵌套字段和枚举选项。
- `routerForm`：端点 `routers` 的输入、输出、路由参数和校验 schema。

## 组件选型步骤

1. 先阅读 `flowContext.components` 中所有条目，再看用户触发、处理和动作需求。不得只查下方示例类型。
2. 搜索语义最匹配的已注册组件：比较 `type`、`label`、`description`、`category`、字段说明和关系名。
3. 只选 `unsafe` 不为 `true` 的组件。不要使用命令执行、任意脚本、远程 shell、危险代理等被标记组件，即使其字段出现在目录中。
4. 选用最少组件完整表达业务。可优先选 FcxWeb 组件处理设备数据和告警；也可在需求需要时选用目录中的 RuleGo 内置节点、端点及已注册扩展组件。
5. 对每个节点逐字段配置。字段名、类型、必填、嵌套结构和枚举值必须与本次目录完全一致。未知字段不得自行补写。
6. 若没有组件能满足需求，不得虚构 `type`。只用安全、真实存在的能力作最接近表达，并用明确占位值保留用户未提供的资源信息。

## 按类别理解组件

类别由当前目录决定，以下是选型语义，不是固定组件清单：

- `endpoint`：外部事件入口，如 HTTP、MQTT、消息队列、定时器。只有 `componentKind: "ec"` 才放入 `metadata.endpoints`。
- `fcxweb`：FcxWeb 设备实时值、状态、告警、历史查询、质量检查、聚合、设备写入和告警动作。
- `filter`：条件判断、变化判断、消息类型筛选。必须使用该组件 schema 指定的字段和关系。
- `transform`：消息字段映射、格式转换、类型转换或脚本转换。若组件标记不安全，禁止使用。
- `flow`：消息分发、迭代、子流程或流程控制。按 schema 配置分支目标和输出关系。
- `action`：延迟、日志和执行动作。命令、脚本或有外部副作用的动作按 unsafe 标记处理。
- `external`：已注册的数据库、文件、协议、消息、AI、HTTP 等扩展能力。只按用户要求选择，并保留凭证、连接和目标资源占位。
- `common`、`other` 及服务端新增类别：按目录描述和 schema 选型，不因分类陌生而丢弃。

FcxWeb 目录常见类型包括 `fcxweb/deviceInput`、`fcxweb/realtimeAlarm`、`fcxweb/historyData`、`fcxweb/historyAlarm`、`fcxweb/deviceStatusInput`、`fcxweb/staleDetector`、`fcxweb/dataAggregate`、`fcxweb/windowAggregate`、`fcxweb/historyStats`、`fcxweb/dataQuality`、`fcxweb/changeFilter`、`fcxweb/deviceOutput`、`fcxweb/deviceBatchOutput`、`fcxweb/derivedDataOutput`、`fcxweb/writeAndConfirm` 和 `fcxweb/alarmAction`。这只是常见 FcxWeb 类型示例，不是 RuleGo 组件全集；本次动态目录才是完整可用清单。

## 按业务逻辑设计

### 触发

- 设备实时值：目录有 `fcxweb/deviceInput` 时使用它。
- 实时告警：目录有 `fcxweb/realtimeAlarm` 时使用它。
- 设备上线/离线：目录有 `fcxweb/deviceStatusInput` 时使用它。
- 历史查询：使用 `fcxweb/historyData`、`fcxweb/historyAlarm` 或 `fcxweb/historyStats`，按用户需求和 schema 区分。
- 定时任务、HTTP 回调、MQTT 消息或其他外部输入：搜索对应 `endpoint/*`，例如 `endpoint/schedule`、`endpoint/http`、`endpoint/mqtt`。不得用历史查询节点假装定时触发。
- 多个独立入口若无法在一个可执行流程中保持语义，分别输出独立流程只在接口明确支持时；当前生成接口要求单个 DSL 时，选择用户主要触发条件，不虚构多个 RuleChain。

### 处理与分支

- 直接比较数值或状态时，选目录中实际存在的条件组件；表达式字段以其 schema 为准。
- 变化死区、频率、数据新鲜度、质量分类、时间窗口和多点汇总使用语义对应的组件，读取其真实 relationTypes。
- 复杂转换优先使用安全的映射/转换组件；不要默认用任意脚本代替已有安全组件。
- AND/OR 条件要确认输入消息是否包含全部目标字段。若上下文不足，不得假定多个独立数据源已经聚合到同一条消息。
- 分支连线只能使用来源节点的真实关系名。True/False、Success/Failure、Ready/Pending、Changed/Unchanged 等名称只有在当前组件 `relationTypes` 中存在时才可用。

### 动作与副作用

- 写设备、批量写入、写后确认、派生数据和告警动作使用各自目录 schema。
- 用户未指定的设备写值、告警操作、命令执行、数据库写入或外部请求不得添加。
- 设备及点位优先从 `flowContext.dataSources` 精确匹配。不能唯一匹配时用 `<待替换-设备UUID>`、`<待替换-点位UUID>`，不得编造 UUID。
- API 地址、主题、文件路径、数据库表、凭证等未给信息用明确待配置占位值。绝不伪造密钥或生产环境凭证。
- 用户要求重试或恢复逻辑时，明确次数、等待时间、确认点和失败出口。组件不支持时不得虚构重试字段。

## 当前前端 DSL 契约

顶层必须是 `ruleChain` 和 `metadata`。当前设计器保存结构如下：

```json
{
  "ruleChain": {"id": "temp-fan-linkage", "name": "温度联动排风", "root": true},
  "metadata": {
    "nodes": [
      {
        "id": "filter-temp-high",
        "type": "exprFilter",
        "name": "判断温度超限",
        "debugMode": true,
        "configuration": {"expr": "msg.value > 80"},
        "additionalInfo": {"layoutX": 320, "layoutY": 180}
      }
    ],
    "connections": [],
    "endpoints": []
  }
}
```

- 普通节点（包括 `fcxweb/*` 数据入口）放 `metadata.nodes`。端点节点不能放入此数组。
- `metadata.connections` 描述普通节点之间的连接，每项为 `fromId`、`toId`、`type`。两端 id 必须存在于 `metadata.nodes`。
- `componentKind: "ec"` 的节点放 `metadata.endpoints`，保留 `routers`、`routerForm` 对应的完整配置。端点到普通节点的路由写入 `routers[*].to.path`，可用 `node:<node-id>`。不能把该端点路由误写为普通 `connections`。
- 每个节点使用目录中的真实 `type`、唯一 `id`、`name`、`debugMode`、`configuration` 和 `additionalInfo.layoutX/layoutY`。布局坐标使用非负数并避免重叠。
- 普通连接关系遵循 DAG。仅组件语义明确要求的聚合等待回路可回到上游输入；禁止无条件循环。
- 终点普通节点可以没有出边。不得为满足“每个节点都连接”而加无意义节点或边。
- `componentId`、`source`、`target`、顶层 `x/y` 属于旧版格式，不得输出。

## 端点和关系规则

- 每个端点的 `routers` 必须符合其 `routerForm`，包含 schema 要求的 `id`、`params`、`from` 和 `to` 成员。
- 端点路由目标 id 必须存在。路径、HTTP 方法、Cron、MQTT topic 等均使用端点 schema 和用户需求，不从其他组件复制字段。
- `endpoint/schedule` 若出现在目录中，`from.path` 使用六段 Cron：秒、分、时、日、月、周。`params` 按 schema 提供消息体和类型，例如 `["{}", "JSON"]`；不得使用缺字段 Cron 或单个 `*`。
- 每个普通节点的连接 `type` 必须属于该来源节点目录 `relationTypes`。关系名大小写必须匹配。
- 条件节点若输出 True/False，用户要求的正常、异常、恢复路径都要分别连接到正确动作或明确终点。
- Failure、Timeout、Empty、Pending 等仅在来源节点真实提供时连接。不要将同名关系当作全局通用值。

## 设备资源绑定

- 优先用 `flowContext.dataSources` 中精确匹配的设备和数据点名称及 UUID。
- 设备名或点位名有多个匹配时，不猜测；使用明确待替换 UUID，并在相关节点名称或 `additionalInfo` 的普通描述字段标明待确认项。
- 不把展示名称放入 UUID 字段，不把 UUID 填入名称或表达式字段。
- 表达式所需消息字段必须来自来源组件描述、数据上下文或上游节点配置。未知字段不能凭空假定。

## 输出前自检

1. 需求的触发、处理、动作、阈值、单位、恢复和失败逻辑均已提取；未擅自增加副作用。
2. 每个 `type` 都精确存在于 `flowContext.components`，且没有 `unsafe: true`。
3. 每个配置键和值都符合对应 `fields` 或 `routerForm`。枚举值、必填、默认值、嵌套字段和 relationTypes 均已核对。
4. endpoint 只在 `metadata.endpoints`；普通节点在 `metadata.nodes`；端点路由和普通连线没有混用。
5. 所有 id 唯一；普通连接和端点路由的目标存在；图没有无条件循环。
6. 设备 UUID 只来自真实数据上下文或待替换占位符；没有虚构凭证或 URL。
7. JSON 可解析，无注释、尾随逗号、Markdown 围栏和 JSON 外文字。
