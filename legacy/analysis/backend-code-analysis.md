# Backend 全量代码级分析报告

> 自动生成：`go run backend/tools/analyze_backend/Main.go --markdown docs/analysis/backend-code-analysis.md`

## 概览

- 扫描文件：**634**（Go 627 / 测试 23 / C-H 5 / SQL 2），总行数 **121244**，包目录 **109**
- 解析错误：0

## 架构数据流

```mermaid
flowchart LR
  Main[Main.go / cmd/ismserver] --> App[internal/app]
  App --> Routers[routers 路由表 + AddAuto 反射]
  Routers --> Middleware[middleware JWT/XSRF/queue]
  Routers --> Controllers[controllers 分发层]
  Controllers --> Service[service 业务服务]
  Service --> Repository[repository 数据访问]
  Repository --> Models[models GORM 模型]
  Controllers --> Protocol[protocol 协议族]
  Controllers --> Reporting[reporting 报表]
  Controllers --> Flow[flow 流程引擎]
  App --> Tasks[task 定时/后台任务]
  App --> Native[native CGO/C 原生能力]
```

## 分域统计

| 业务域 | 文件数 | 行数 | 导出符号 | 非 PascalCase | 恢复期/合成文件名 | 单字母 | 通名 | 编号合成 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| controllers | 86 | 18522 | 658 | 0 | 0 | 0 | 0 | 0 |
| models | 82 | 16234 | 1023 | 0 | 0 | 0 | 0 | 0 |
| protocol/gb28281Server | 60 | 12698 | 445 | 0 | 0 | 0 | 0 | 0 |
| task | 47 | 7555 | 142 | 0 | 0 | 0 | 0 | 0 |
| protocol/gb28281Client | 33 | 5272 | 149 | 0 | 0 | 0 | 0 | 0 |
| protocol/cjt188 | 22 | 2934 | 198 | 0 | 0 | 0 | 0 | 0 |
| native | 19 | 1743 | 99 | 0 | 0 | 0 | 0 | 0 |
| protocol/DataInterface | 18 | 3990 | 92 | 0 | 0 | 0 | 0 | 0 |
| reporting | 18 | 5581 | 103 | 0 | 0 | 0 | 0 | 0 |
| protocol/videoServer | 17 | 3542 | 110 | 0 | 0 | 0 | 0 | 0 |
| protocol/videoanalysis | 15 | 3087 | 77 | 0 | 0 | 0 | 0 | 0 |
| flow | 15 | 2933 | 86 | 0 | 0 | 0 | 0 | 0 |
| protocol/HJ212 | 14 | 1282 | 78 | 0 | 0 | 0 | 0 | 0 |
| protocol/common | 13 | 2483 | 104 | 0 | 0 | 0 | 0 | 0 |
| recipe | 10 | 2130 | 79 | 0 | 0 | 0 | 0 | 0 |
| protocol/comli | 9 | 1497 | 24 | 0 | 0 | 0 | 0 | 0 |
| protocol/modbus | 9 | 2034 | 55 | 0 | 0 | 0 | 0 | 0 |
| utils | 9 | 1196 | 57 | 0 | 0 | 0 | 0 | 0 |
| service | 9 | 1658 | 102 | 0 | 0 | 0 | 0 | 0 |
| protocol/fins | 9 | 1953 | 22 | 0 | 0 | 0 | 0 | 0 |
| protocol/iec104 | 8 | 1937 | 65 | 0 | 0 | 0 | 0 | 0 |
| protocol/dlt645 | 7 | 1365 | 38 | 0 | 0 | 0 | 0 | 0 |
| protocol/opcua | 7 | 1221 | 18 | 0 | 0 | 0 | 0 | 0 |
| protocol/websocket | 6 | 1019 | 22 | 0 | 0 | 0 | 0 | 0 |
| protocol/iec61850 | 6 | 687 | 13 | 0 | 0 | 0 | 0 | 0 |
| protocol/sl651 | 6 | 690 | 14 | 0 | 0 | 0 | 0 | 0 |
| protocol/plugs | 6 | 885 | 15 | 0 | 0 | 0 | 0 | 0 |
| protocol/S7 | 6 | 1364 | 24 | 0 | 0 | 0 | 0 | 0 |
| protocol/bacnet | 5 | 612 | 16 | 0 | 0 | 0 | 0 | 0 |
| protocol/netnode | 5 | 902 | 31 | 0 | 0 | 0 | 0 | 0 |
| repository | 5 | 611 | 111 | 0 | 0 | 0 | 0 | 0 |
| routers | 4 | 1453 | 0 | 0 | 0 | 0 | 0 | 0 |
| redundancy | 4 | 571 | 19 | 0 | 0 | 0 | 0 | 0 |
| protocol/ethernetip | 4 | 922 | 10 | 0 | 0 | 0 | 0 | 0 |
| protocol/snmp | 4 | 1143 | 12 | 0 | 0 | 0 | 0 | 0 |
| protocol/mqtt | 4 | 788 | 13 | 0 | 0 | 0 | 0 | 0 |
| middleware | 3 | 398 | 19 | 0 | 0 | 0 | 0 | 0 |
| protocol/dnp3 | 3 | 220 | 4 | 0 | 0 | 0 | 0 | 0 |
| protocol/commFunc | 2 | 417 | 10 | 0 | 0 | 0 | 0 | 0 |
| protocol/opcuapub | 2 | 1099 | 3 | 0 | 0 | 0 | 0 | 0 |
| config | 2 | 773 | 33 | 0 | 0 | 0 | 0 | 0 |
| protocol/MqttBroken | 2 | 756 | 45 | 0 | 0 | 0 | 0 | 0 |
| protocol | 2 | 145 | 2 | 0 | 0 | 0 | 0 | 0 |
| protocol/systemData | 2 | 81 | 2 | 0 | 0 | 0 | 0 | 0 |
| gates | 2 | 531 | 9 | 0 | 0 | 0 | 0 | 0 |
| security | 2 | 397 | 3 | 0 | 0 | 0 | 0 | 0 |
| migrations | 2 | 539 | 0 | 0 | 0 | 0 | 0 | 0 |
| internal | 1 | 472 | 3 | 0 | 0 | 0 | 0 | 0 |
| (root) | 1 | 11 | 1 | 0 | 0 | 0 | 0 | 0 |
| cmd | 1 | 7 | 0 | 0 | 0 | 0 | 0 | 0 |
| protocol/transcode | 1 | 115 | 4 | 0 | 0 | 0 | 0 | 0 |
| protocol/lifecycle | 1 | 105 | 10 | 0 | 0 | 0 | 0 | 0 |
| tools | 1 | 98 | 0 | 0 | 0 | 0 | 0 | 0 |
| runstate | 1 | 107 | 10 | 0 | 0 | 0 | 0 | 0 |
| global | 1 | 198 | 20 | 0 | 0 | 0 | 0 | 0 |
| license | 1 | 281 | 10 | 0 | 0 | 0 | 0 | 0 |
## 分域职责与数据流分析

- **入口与装配**：Main.go / cmd/ismserver 启动进程，internal/app 负责配置加载、数据库初始化、路由注册、后台任务与优雅退出；license/security 提供许可校验与设备证书能力；global 保存全局运行态。
- **路由与中间件**：routers 通过显式路由表（RoutesTable.go）与 Beego AddAuto 反射注册控制器；Router.go 绑定 JWT/XSRF/队列等中间件，维护 545 条路由/动作契约。
- **controllers 分发链**：控制器接收请求后，经 ActionDispatcher*.go 自动分发到各业务处理器；薄控制器委托 service/repository；ActionFallbacks.go 承载反射 fallback；响应/错误结构保持外部契约。
- **models 与持久化**：GORM 模型与数据库迁移/表结构对应（migrations/schema.sql、seed.sql），JSON/gorm/form tag 为外部字段契约不改名；models 含设备、协议、历史、报表、权限、任务等领域实体。
- **service / repository 分层**：service 封装业务规则与配置读写，repository 封装 GORM 数据访问；controllers 仅做参数解析与响应组装。
- **protocol 协议族**：DataInterface 统一协议抽象；HJ212、S7、bacnet、cjt188、comli、dlt645、ethernetip、fins、gb28281Client、gb28281Server、iec104、iec61850、modbus、mqtt、opcua/opcuapub、sl651、snmp、netnode、plugs、videoServer/videoanalysis、websocket、common/commFunc/dnp3/transcode 分别实现各工业/视频协议的编解码、连接管理、采集与推送；包目录与 package 名保持原样以维持 ELF 符号与 import path 兼容。
- **flow / task / recipe**：flow/manager 编排流程节点与设备写入；task 下含自定义报表、数据处理、脚本、维保、实时数据、配方调度、同步、告警、历史数据、生命周期与触发任务；recipe 负责配方文件导入/导出与调度模板。
- **reporting**：reporting/application 提供报表模板与发布逻辑；reporting/data 提供数据集查询；reporting/external 提供外部数据源连接；reporting/runtime 提供报表运行时与导出；reporting/store/partition 提供存储与分区。
- **redundancy / native / utils**：redundancy 提供双机冗余状态；native 封装 CGO/C 原生能力（VP8、视频编码/设备驱动等），保持 C 符号与 cgo 注释不变；utils 提供 SSE、错误消息、前端完整性校验、时间、panic dump 与运行时事件。
- **gates 与测试**：gates 与各包 _test.go 覆盖协议/数据接口/历史/脚本/语义命名与路由分发对拍，作为构建与重构门禁。

## 重点复杂文件人工复核

| 文件 | 职责 | 关键依赖/契约 | 命名与重构影响 |
| --- | --- | --- | --- |
| `controllers/ActionDispatcher.go` 及同族文件 | 自动动作分发、参数/响应桥接与 fallback | beego AddAuto 反射、routes_table、550+ action | 仅重命名局部变量/参数/未导出 helper；导出动作名与路由字符串保持契约 |
| `controllers/AiConfig.go` | AI 模型配置、模板加载与调用参数组装 | models、config、JSON 接口 | 1,230 行，85 个函数；保留模型/配置 JSON 字段，内部变量语义化 |
| `models/HistoryModels.go` | 历史数据模型与查询结构 | GORM、JSON tag、ClickHouse/时序存储 | 保留表/列与 JSON 契约，重命名内部局部与未导出字段 |
| `protocol/videoServer/Config.go` | 视频服务配置与流媒体参数 | 配置 JSON、native、videoanalysis | 保留配置外部键；内部字段/变量语义化 |
| `task/historydata/DealWithHistoryData.go` | 历史数据归档/查询与多存储适配 | ClickHouse/Taos/SQLite | 保留 SQL 与驱动字段名，改名内部绑定 |
| `reporting/runtime/Query.go` | 报表运行时查询与导出 | reporting/data、external、store | 保留模板 JSON/数据集字段，重构查询辅助变量 |
| `flow/manager/Manager.go` | 流程执行管理、节点调度与设备写入 | flow/poc、protocol、devicewriter | 保留流程定义 DTO 字段，统一调度/上下文变量命名 |
| `controllers/ModbusDataPushCtl.go` | Modbus 数据推送控制接口 | protocol/modbus、routes action | 保留路由与响应结构，内部变量语义化 |
| `models/EntityCrud*.go` 及拆分的 EntityCrud 模型文件 | 通用实体 CRUD 模型与字段契约 | GORM/JSON/beego CRUD | 不改变序列化字段与表映射；内部命名遵循 Go MixedCaps |
| `protocol/videoanalysis/Analyzer.go` | 视频分析帧处理与回调 | native、帧队列、报告 | 保留 CGO/算法参数，内部绑定语义化 |

## 逐文件清单（100% 覆盖）

| 文件 | 包 | 行数 | 声明(fn/method/type) | 导出符号数 | 受保护符号 | 命名问题 | 职责摘要 |
| --- | --- | ---: | --- | ---: | ---: | --- | --- |
| `Main.go` | main | 11 | 2/0/0 | 1 | 0 | 无 | Go 包 main |
| `cmd/ismserver/Main.go` | main | 7 | 1/0/0 | 0 | 0 | 无 | Go 包 main |
| `config/Config.go` | config | 658 | 20/0/13 | 30 | 1 | 无 | Go 包 config |
| `config/Reload.go` | config | 115 | 3/0/1 | 3 | 0 | 无 | Go 包 config |
| `controllers/ActionDispatcher.go` | controllers | 1526 | 39/7/1 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/ActionDispatcherAutomation.go` | controllers | 753 | 19/0/0 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/ActionDispatcherDisplayMedia.go` | controllers | 834 | 11/0/0 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/ActionDispatcherDomains.go` | controllers | 3 | 0/0/0 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/ActionDispatcherParity_test.go` | controllers | 610 | 17/0/2 | 1 | 0 | 无 | 单元测试 |
| `controllers/ActionDispatcherRuntimeMenu.go` | controllers | 374 | 8/0/0 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/ActionDispatcherSystem.go` | controllers | 856 | 18/0/0 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/ActionFallbacks.go` | controllers | 650 | 2/42/0 | 42 | 42 | 无 | Go 包 controllers |
| `controllers/AiConfig.go` | controllers | 1230 | 85/2/3 | 12 | 11 | 无 | Go 包 controllers |
| `controllers/AiGenCtl.go` | controllers | 91 | 3/0/0 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/AiHelpCtl.go` | controllers | 106 | 4/0/1 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/AiModels.go` | controllers | 640 | 47/0/0 | 2 | 2 | 无 | Go 包 controllers |
| `controllers/AiQualityScorer.go` | controllers | 488 | 22/0/2 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/AiReportCtl.go` | controllers | 139 | 11/0/1 | 1 | 1 | 无 | Go 包 controllers |
| `controllers/AiTemplateLoader.go` | controllers | 319 | 14/0/1 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/AiTemplateMatcher.go` | controllers | 166 | 7/0/1 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/AiTemplate_test.go` | controllers | 108 | 9/0/0 | 9 | 0 | 无 | 单元测试 |
| `controllers/AlarmCtl.go` | controllers | 28 | 3/0/0 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/AlarmNoticeCtl.go` | controllers | 58 | 5/3/1 | 9 | 8 | 无 | Go 包 controllers |
| `controllers/AuthLicense.go` | controllers | 76 | 0/2/1 | 3 | 2 | 无 | Go 包 controllers |
| `controllers/BacnetCtl.go` | controllers | 105 | 0/4/1 | 5 | 4 | 无 | Go 包 controllers |
| `controllers/Cjt188DeviceCtl.go` | controllers | 105 | 0/4/1 | 5 | 4 | 无 | Go 包 controllers |
| `controllers/ComliCtl.go` | controllers | 46 | 2/0/0 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/ControllerRequestHelpers.go` | controllers | 181 | 4/24/0 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/CustomData.go` | controllers | 89 | 0/4/1 | 5 | 4 | 无 | Go 包 controllers |
| `controllers/CustomReportCtl.go` | controllers | 199 | 9/21/1 | 22 | 21 | 无 | Go 包 controllers |
| `controllers/CustomReportRuntimeCtl.go` | controllers | 289 | 13/19/0 | 17 | 17 | 无 | Go 包 controllers |
| `controllers/DataRecipeCtl.go` | controllers | 57 | 4/0/0 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/DbOpt.go` | controllers | 405 | 6/7/1 | 9 | 7 | 无 | Go 包 controllers |
| `controllers/Default.go` | controllers | 55 | 3/0/1 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/DeviceLibraryCtl.go` | controllers | 75 | 9/0/1 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/DevicePermission.go` | controllers | 24 | 1/0/0 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/DeviceRestFul.go` | controllers | 30 | 1/0/0 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/DisplayModelCtl.go` | controllers | 27 | 1/0/0 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/Dlt645DeviceCtl.go` | controllers | 105 | 0/4/1 | 5 | 4 | 无 | Go 包 controllers |
| `controllers/EthernetIpCtl.go` | controllers | 40 | 2/0/0 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/FinsCtl.go` | controllers | 197 | 11/0/0 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/FlowCtl.go` | controllers | 96 | 4/0/0 | 1 | 1 | 无 | Go 包 controllers |
| `controllers/Gb28181ChannelAnalysisCtl.go` | controllers | 24 | 2/0/0 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/Gb28181ServerCtl.go` | controllers | 149 | 2/26/0 | 25 | 25 | 无 | Go 包 controllers |
| `controllers/Hj212Ctl.go` | controllers | 119 | 0/5/1 | 6 | 5 | 无 | Go 包 controllers |
| `controllers/Iec104Ctl.go` | controllers | 113 | 0/4/2 | 6 | 4 | 无 | Go 包 controllers |
| `controllers/Iec104DataPushCtl.go` | controllers | 115 | 0/5/0 | 5 | 5 | 无 | Go 包 controllers |
| `controllers/Iec61850Ctl.go` | controllers | 124 | 0/5/1 | 6 | 5 | 无 | Go 包 controllers |
| `controllers/IsmNetwork.go` | controllers | 192 | 0/8/1 | 9 | 8 | 无 | Go 包 controllers |
| `controllers/IsmScripts.go` | controllers | 111 | 3/0/0 | 2 | 2 | 无 | Go 包 controllers |
| `controllers/JournalCtl.go` | controllers | 24 | 1/0/0 | 1 | 1 | 无 | Go 包 controllers |
| `controllers/MainCtl.go` | controllers | 8 | 0/1/0 | 1 | 0 | 无 | Go 包 controllers |
| `controllers/MaintenanceCtl.go` | controllers | 142 | 20/1/0 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/MemdbCtl.go` | controllers | 74 | 0/2/1 | 3 | 2 | 无 | Go 包 controllers |
| `controllers/ModbusDataPushCtl.go` | controllers | 1085 | 1/197/23 | 220 | 197 | 无 | Go 包 controllers |
| `controllers/ModbusDeviceModelCtl.go` | controllers | 246 | 0/13/0 | 13 | 13 | 无 | Go 包 controllers |
| `controllers/MqttCtl.go` | controllers | 105 | 0/4/1 | 5 | 4 | 无 | Go 包 controllers |
| `controllers/OpcuaCtl.go` | controllers | 186 | 0/7/1 | 8 | 7 | 无 | Go 包 controllers |
| `controllers/PluginCtl.go` | controllers | 13 | 1/0/0 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/ProjectCtl.go` | controllers | 114 | 7/0/0 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/ProjectHistory.go` | controllers | 124 | 7/0/0 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/ProjectMenuCtl.go` | controllers | 68 | 4/0/0 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/ProjectPackage.go` | controllers | 386 | 20/0/2 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/ProjectRuntime.go` | controllers | 34 | 1/0/1 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/RedundancyCtl.go` | controllers | 156 | 1/6/1 | 6 | 5 | 无 | Go 包 controllers |
| `controllers/ReportTemplateCtl.go` | controllers | 32 | 0/6/1 | 7 | 6 | 无 | Go 包 controllers |
| `controllers/ReportingAlarm.go` | controllers | 213 | 2/28/3 | 32 | 29 | 无 | Go 包 controllers |
| `controllers/ResponseFilter.go` | controllers | 83 | 1/0/1 | 1 | 0 | 无 | Go 包 controllers |
| `controllers/ResponseTemplates.go` | controllers | 183 | 0/0/0 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/RoleMenuPermission.go` | controllers | 126 | 8/0/1 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/SimS7Ctl.go` | controllers | 167 | 0/8/1 | 9 | 8 | 无 | Go 包 controllers |
| `controllers/Sl651Ctl.go` | controllers | 17 | 1/0/0 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/SnmpDeviceModelCtl.go` | controllers | 182 | 0/7/3 | 8 | 7 | 无 | Go 包 controllers |
| `controllers/SqlReportTemplateCtl.go` | controllers | 173 | 8/3/1 | 7 | 7 | 无 | Go 包 controllers |
| `controllers/SseControl.go` | controllers | 113 | 6/1/0 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/StaticDataCtl.go` | controllers | 90 | 0/4/1 | 5 | 4 | 无 | Go 包 controllers |
| `controllers/System.go` | controllers | 360 | 7/47/1 | 49 | 48 | 无 | Go 包 controllers |
| `controllers/SystemDataInterface.go` | controllers | 28 | 0/5/1 | 6 | 5 | 无 | Go 包 controllers |
| `controllers/SystemDataTemplate.go` | controllers | 24 | 0/4/1 | 5 | 4 | 无 | Go 包 controllers |
| `controllers/SystemImageCtl.go` | controllers | 43 | 1/3/1 | 5 | 4 | 无 | Go 包 controllers |
| `controllers/SystemParamsCtl.go` | controllers | 153 | 6/13/1 | 14 | 13 | 无 | Go 包 controllers |
| `controllers/TaskPlanCtl.go` | controllers | 76 | 4/0/0 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/UserCtl.go` | controllers | 35 | 3/0/0 | 1 | 1 | 无 | Go 包 controllers |
| `controllers/VideoAnalysisCtl.go` | controllers | 272 | 1/14/0 | 6 | 6 | 无 | Go 包 controllers |
| `controllers/VideoAnalysisRknn.go` | controllers | 173 | 5/1/0 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/VideoCtl.go` | controllers | 462 | 2/23/1 | 24 | 23 | 无 | Go 包 controllers |
| `controllers/VirtualDeviceCtl.go` | controllers | 40 | 0/8/1 | 9 | 8 | 无 | Go 包 controllers |
| `controllers/WebComponentCtl.go` | controllers | 89 | 6/0/0 | 0 | 0 | 无 | Go 包 controllers |
| `controllers/aihelpprompt/Index.go` | aihelpprompt | 250 | 12/1/0 | 3 | 3 | 无 | Go 包 aihelpprompt |
| `controllers/aihelpprompt/IndexMethod.go` | aihelpprompt | 246 | 1/9/2 | 3 | 2 | 无 | Go 包 aihelpprompt |
| `flow/devicewriter/Set.go` | devicewriter | 558 | 16/10/9 | 11 | 3 | 无 | Go 包 devicewriter |
| `flow/devicewriter/Writer.go` | devicewriter | 201 | 4/4/5 | 9 | 3 | 无 | Go 包 devicewriter |
| `flow/manager/Manager.go` | manager | 853 | 20/28/9 | 24 | 17 | 无 | Go 包 manager |
| `flow/manager/ManagerRealtimeSupport.go` | manager | 159 | 3/6/1 | 6 | 6 | 无 | Go 包 manager |
| `flow/manager/RulegoBridge.go` | manager | 83 | 3/0/0 | 0 | 0 | 无 | Go 包 manager |
| `flow/poc/AdvancedData.go` | poc | 345 | 24/0/0 | 3 | 2 | 无 | Go 包 poc |
| `flow/poc/AdvancedForms.go` | poc | 10 | 1/0/0 | 0 | 0 | 无 | Go 包 poc |
| `flow/poc/AdvancedOutput.go` | poc | 93 | 2/2/1 | 3 | 3 | 无 | Go 包 poc |
| `flow/poc/AdvancedTransform.go` | poc | 129 | 2/2/2 | 3 | 1 | 无 | Go 包 poc |
| `flow/poc/DataAggregate.go` | poc | 6 | 0/0/1 | 0 | 0 | 无 | Go 包 poc |
| `flow/poc/DataNodes.go` | poc | 74 | 3/5/1 | 5 | 4 | 无 | Go 包 poc |
| `flow/poc/DeviceInput.go` | poc | 6 | 0/0/1 | 0 | 0 | 无 | Go 包 poc |
| `flow/poc/DeviceOutput.go` | poc | 53 | 2/1/1 | 1 | 0 | 无 | Go 包 poc |
| `flow/poc/Engine.go` | poc | 290 | 7/7/6 | 17 | 3 | 无 | Go 包 poc |
| `flow/poc/PocLifecycleSupport.go` | poc | 73 | 1/4/0 | 4 | 4 | 无 | Go 包 poc |
| `gates/RuntimeGates_test.go` | gates | 211 | 10/0/0 | 8 | 0 | 无 | 单元测试 |
| `gates/SemanticGates_test.go` | gates | 320 | 1/0/0 | 1 | 0 | 无 | 单元测试 |
| `global/Global.go` | global | 198 | 13/0/0 | 20 | 3 | 无 | Go 包 global |
| `internal/app/App.go` | app | 472 | 14/0/0 | 3 | 1 | 无 | Go 包 app |
| `license/LicenseAuth.go` | license | 281 | 17/0/1 | 10 | 8 | 无 | Go 包 license |
| `middleware/Jwt.go` | middleware | 204 | 7/6/2 | 12 | 3 | 无 | Go 包 middleware |
| `middleware/Queue.go` | middleware | 64 | 1/3/1 | 5 | 3 | 无 | Go 包 middleware |
| `middleware/Xsrf.go` | middleware | 130 | 7/0/0 | 2 | 0 | 无 | Go 包 middleware |
| `migrations/schema.sql` | sql | 467 | 0/0/0 | 0 | 0 | 无 | 数据库迁移/种子 SQL |
| `migrations/seed.sql` | sql | 72 | 0/0/0 | 0 | 0 | 无 | 数据库迁移/种子 SQL |
| `models/AlarmModel.go` | models | 70 | 0/2/2 | 4 | 2 | 无 | Go 包 models |
| `models/AlarmNoticeDefaultModel.go` | models | 83 | 3/0/0 | 1 | 1 | 无 | Go 包 models |
| `models/AlarmNoticeModel.go` | models | 27 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/AuthPassword.go` | models | 231 | 10/0/0 | 3 | 2 | 无 | Go 包 models |
| `models/BacnetDeviceModel.go` | models | 43 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/Cjt188DeviceModel.go` | models | 41 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/ComliModel.go` | models | 47 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/CrudExtra.go` | models | 1000 | 143/0/0 | 143 | 141 | 无 | Go 包 models |
| `models/CustomDataModel.go` | models | 45 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/DataRecipeModel.go` | models | 152 | 0/6/6 | 12 | 6 | 无 | Go 包 models |
| `models/DataRecipeRuntimeModel.go` | models | 28 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/Db.go` | models | 63 | 4/0/0 | 6 | 0 | 无 | Go 包 models |
| `models/DeviceLibraryModel.go` | models | 102 | 0/2/2 | 4 | 2 | 无 | Go 包 models |
| `models/DeviceRestFulModel.go` | models | 41 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/DisplayModel.go` | models | 70 | 0/3/3 | 6 | 3 | 无 | Go 包 models |
| `models/DisplayPageModel.go` | models | 207 | 8/0/1 | 7 | 5 | 无 | Go 包 models |
| `models/Dlt645DeviceModel.go` | models | 42 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/Dnp3DeviceModel.go` | models | 45 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/EntityCrud.go` | models | 6 | 0/0/0 | 0 | 0 | 无 | Go 包 models |
| `models/EntityCrudBase.go` | models | 809 | 46/69/0 | 113 | 69 | 无 | Go 包 models |
| `models/EntityCrudDeviceModels.go` | models | 798 | 47/69/0 | 116 | 69 | 无 | Go 包 models |
| `models/EntityCrudModelsSystem.go` | models | 406 | 24/36/0 | 60 | 36 | 无 | Go 包 models |
| `models/EntityCrudProtocolModels.go` | models | 804 | 47/69/0 | 116 | 69 | 无 | Go 包 models |
| `models/EthernetipModel.go` | models | 41 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/FinsModel.go` | models | 49 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/FlowModel.go` | models | 59 | 0/2/2 | 4 | 2 | 无 | Go 包 models |
| `models/Gb28181ChannelAnalysisModel.go` | models | 26 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/HistoryModels.go` | models | 1562 | 100/17/19 | 67 | 47 | 无 | Go 包 models |
| `models/HistoryModelsGate_test.go` | models | 38 | 1/0/0 | 1 | 0 | 无 | 单元测试 |
| `models/HistoryRemote.go` | models | 577 | 12/9/3 | 6 | 2 | 无 | Go 包 models |
| `models/HistoryRemote_test.go` | models | 102 | 4/0/0 | 4 | 0 | 无 | 单元测试 |
| `models/Hj212DeviceModel.go` | models | 42 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/Iec104DataPushModel.go` | models | 34 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/Iec104DeviceModel.go` | models | 45 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/Iec61850DeviceModel.go` | models | 43 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/IsmNetworkModel.go` | models | 35 | 5/0/0 | 5 | 5 | 无 | Go 包 models |
| `models/IsmScriptModel.go` | models | 31 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/JournalModel.go` | models | 31 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/MaintenanceModel.go` | models | 175 | 0/6/6 | 12 | 6 | 无 | Go 包 models |
| `models/MibModels.go` | models | 402 | 19/0/1 | 3 | 1 | 无 | Go 包 models |
| `models/ModbusDeviceModel.go` | models | 63 | 0/2/2 | 4 | 2 | 无 | Go 包 models |
| `models/ModbusTcpDataPushModel.go` | models | 32 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/ModelUtilitySupport.go` | models | 155 | 4/1/1 | 6 | 5 | 无 | Go 包 models |
| `models/MqttDeviceModel.go` | models | 42 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/OpcuaDeviceModel.go` | models | 42 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/ProjectMenuModel.go` | models | 27 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/ProjectModel.go` | models | 30 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/ProtocolModels.go` | models | 14 | 0/0/0 | 0 | 0 | 无 | Go 包 models |
| `models/ProtocolModelsPoint.go` | models | 958 | 49/0/1 | 14 | 13 | 无 | Go 包 models |
| `models/ProtocolModelsProject.go` | models | 641 | 20/0/0 | 12 | 7 | 无 | Go 包 models |
| `models/ProtocolModelsProtocols.go` | models | 953 | 81/0/2 | 72 | 68 | 无 | Go 包 models |
| `models/ProtocolModelsRealtime.go` | models | 965 | 85/0/0 | 71 | 70 | 无 | Go 包 models |
| `models/ProtocolModelsTypes.go` | models | 946 | 53/0/1 | 4 | 1 | 无 | Go 包 models |
| `models/ProtocolTypeAliases.go` | models | 23 | 0/0/7 | 7 | 0 | 无 | Go 包 models |
| `models/Report.go` | models | 199 | 0/8/8 | 16 | 8 | 无 | Go 包 models |
| `models/ReportQueryScheme.go` | models | 31 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/ReportTemplateModel.go` | models | 31 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/ReportYearly.go` | models | 90 | 4/2/1 | 1 | 1 | 无 | Go 包 models |
| `models/ReportYearlyInflux.go` | models | 80 | 7/0/0 | 0 | 0 | 无 | Go 包 models |
| `models/ReportYearlySql.go` | models | 91 | 5/0/0 | 0 | 0 | 无 | Go 包 models |
| `models/RolePermission.go` | models | 389 | 18/0/1 | 11 | 7 | 无 | Go 包 models |
| `models/RuntimeLogEventModel.go` | models | 275 | 10/0/2 | 5 | 3 | 无 | Go 包 models |
| `models/RuntimeLogModel.go` | models | 39 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/SchemaModels.go` | models | 336 | 13/0/3 | 1 | 1 | 无 | Go 包 models |
| `models/ScriptHistory.go` | models | 59 | 3/0/0 | 2 | 0 | 无 | Go 包 models |
| `models/SimS7Model.go` | models | 46 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/Sl651DeviceModel.go` | models | 43 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/SnmpDeviceModel.go` | models | 40 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/SqlReportTemplateModel.go` | models | 29 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/StaticDataModel.go` | models | 39 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/StructuredModels.go` | models | 184 | 9/0/0 | 0 | 0 | 无 | Go 包 models |
| `models/SystemDataInterfaceModel.go` | models | 30 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/SystemDataModel.go` | models | 75 | 0/2/2 | 4 | 2 | 无 | Go 包 models |
| `models/SystemDataTemplateModel.go` | models | 29 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/SystemImageModel.go` | models | 26 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/SystemModel.go` | models | 102 | 0/4/4 | 8 | 5 | 无 | Go 包 models |
| `models/TaskPlanModel.go` | models | 41 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `models/User.go` | models | 82 | 0/3/3 | 6 | 3 | 无 | Go 包 models |
| `models/VideoAlarmModel.go` | models | 57 | 0/2/2 | 4 | 2 | 无 | Go 包 models |
| `models/VideoModel.go` | models | 89 | 0/3/3 | 6 | 3 | 无 | Go 包 models |
| `models/VideoModels.go` | models | 318 | 13/0/2 | 4 | 4 | 无 | Go 包 models |
| `models/VirtualDeviceModel.go` | models | 41 | 0/1/1 | 2 | 1 | 无 | Go 包 models |
| `native/Assets.go` | native | 79 | 4/0/0 | 4 | 0 | 无 | Go 包 native |
| `native/Assets_test.go` | native | 78 | 3/0/0 | 3 | 0 | 无 | 单元测试 |
| `native/CgoVpx.go` | native | 10 | 0/0/0 | 0 | 0 | 无 | Go 包 native |
| `native/CgoX264.go` | native | 10 | 0/0/0 | 0 | 0 | 无 | Go 包 native |
| `native/Ffmpeg.go` | native | 136 | 3/4/1 | 5 | 2 | 无 | Go 包 native |
| `native/Monibuca.go` | native | 92 | 1/4/1 | 5 | 2 | 无 | Go 包 native |
| `native/Native_linux.go` | native | 228 | 3/10/3 | 17 | 9 | 无 | Go 包 native |
| `native/Native_stub.go` | native | 67 | 3/10/3 | 17 | 9 | 无 | Go 包 native |
| `native/OnnxDefault.go` | native | 90 | 6/0/1 | 6 | 0 | 无 | Go 包 native |
| `native/OnnxRuntime.go` | native | 154 | 3/4/1 | 9 | 2 | 无 | Go 包 native |
| `native/OnnxRuntime_stub.go` | native | 31 | 3/4/1 | 9 | 2 | 无 | Go 包 native |
| `native/Upstream.go` | native | 161 | 7/6/3 | 16 | 5 | 无 | Go 包 native |
| `native/V4l2_linux.go` | native | 55 | 1/2/1 | 4 | 1 | 无 | Go 包 native |
| `native/V4l2_stub.go` | native | 27 | 1/2/1 | 4 | 1 | 无 | Go 包 native |
| `native/csrc/h264_transcoder.c` | native-c | 147 | 0/0/0 | 0 | 0 | 无 | 原生 C/C++ 源码 |
| `native/csrc/plugin_bridge.c` | native-c | 96 | 0/0/0 | 0 | 0 | 无 | 原生 C/C++ 源码 |
| `native/csrc/plugin_bridge.h` | native-c | 33 | 0/0/0 | 0 | 0 | 无 | 原生 C/C++ 源码 |
| `native/csrc/v4l2_source.c` | native-c | 111 | 0/0/0 | 0 | 0 | 无 | 原生 C/C++ 源码 |
| `native/csrc/vp8_encoder.c` | native-c | 138 | 0/0/0 | 0 | 0 | 无 | 原生 C/C++ 源码 |
| `protocol/DataInterface/Config.go` | DataInterface | 410 | 12/6/10 | 7 | 4 | 无 | Go 包 DataInterface |
| `protocol/DataInterface/Config_test.go` | DataInterface | 76 | 5/0/0 | 5 | 0 | 无 | 单元测试 |
| `protocol/DataInterface/DataInterfacePushSupport.go` | DataInterface | 69 | 0/4/0 | 3 | 3 | 无 | Go 包 DataInterface |
| `protocol/DataInterface/Iec104Ctl.go` | DataInterface | 435 | 4/15/2 | 11 | 9 | 无 | Go 包 DataInterface |
| `protocol/DataInterface/Iec104Debug.go` | DataInterface | 170 | 14/0/1 | 3 | 1 | 无 | Go 包 DataInterface |
| `protocol/DataInterface/Iec104Interface.go` | DataInterface | 77 | 3/0/0 | 3 | 1 | 无 | Go 包 DataInterface |
| `protocol/DataInterface/Iec104InterfaceSupport.go` | DataInterface | 127 | 2/9/0 | 5 | 3 | 无 | Go 包 DataInterface |
| `protocol/DataInterface/Iec104Wire.go` | DataInterface | 273 | 10/0/4 | 0 | 0 | 无 | Go 包 DataInterface |
| `protocol/DataInterface/ModbusMapping.go` | DataInterface | 201 | 10/0/1 | 0 | 0 | 无 | Go 包 DataInterface |
| `protocol/DataInterface/ModbusPoints.go` | DataInterface | 288 | 15/0/0 | 0 | 0 | 无 | Go 包 DataInterface |
| `protocol/DataInterface/ModbusRtuInterface.go` | DataInterface | 403 | 9/13/4 | 15 | 7 | 无 | Go 包 DataInterface |
| `protocol/DataInterface/ModbusTcpInterface.go` | DataInterface | 91 | 3/0/0 | 2 | 2 | 无 | Go 包 DataInterface |
| `protocol/DataInterface/ModbusTcpPush.go` | DataInterface | 610 | 11/24/2 | 24 | 21 | 无 | Go 包 DataInterface |
| `protocol/DataInterface/MqttPushCtl.go` | DataInterface | 230 | 1/7/2 | 5 | 3 | 无 | Go 包 DataInterface |
| `protocol/DataInterface/MqttPushInterface.go` | DataInterface | 126 | 5/0/0 | 3 | 2 | 无 | Go 包 DataInterface |
| `protocol/DataInterface/StartAllInterface.go` | DataInterface | 27 | 1/0/0 | 1 | 0 | 无 | Go 包 DataInterface |
| `protocol/DataInterface/UrlInterface.go` | DataInterface | 189 | 5/0/0 | 2 | 2 | 无 | Go 包 DataInterface |
| `protocol/DataInterface/UrlPushInterface.go` | DataInterface | 188 | 4/0/1 | 3 | 2 | 无 | Go 包 DataInterface |
| `protocol/HJ212/Hj212Protocol.go` | HJ212 | 164 | 11/0/0 | 2 | 2 | 无 | Go 包 HJ212 |
| `protocol/HJ212/Hj212Pthread.go` | HJ212 | 278 | 2/13/2 | 15 | 12 | 无 | Go 包 HJ212 |
| `protocol/HJ212/Hj212TcpServer.go` | HJ212 | 163 | 9/0/0 | 4 | 2 | 无 | Go 包 HJ212 |
| `protocol/HJ212/protocol/Checkout.go` | protocol | 12 | 1/0/0 | 1 | 1 | 无 | Go 包 protocol |
| `protocol/HJ212/protocol/Consts.go` | protocol | 64 | 0/0/0 | 16 | 0 | 无 | Go 包 protocol |
| `protocol/HJ212/protocol/EntityFactory.go` | protocol | 21 | 1/0/0 | 0 | 0 | 无 | Go 包 protocol |
| `protocol/HJ212/protocol/Header.go` | protocol | 109 | 0/12/0 | 11 | 11 | 无 | Go 包 protocol |
| `protocol/HJ212/protocol/Hj2122011.go` | protocol | 25 | 0/2/0 | 2 | 2 | 无 | Go 包 protocol |
| `protocol/HJ212/protocol/Hj2122031.go` | protocol | 25 | 0/2/0 | 2 | 2 | 无 | Go 包 protocol |
| `protocol/HJ212/protocol/Hj2122051.go` | protocol | 28 | 0/2/0 | 2 | 2 | 无 | Go 包 protocol |
| `protocol/HJ212/protocol/Hj2122061.go` | protocol | 28 | 0/2/0 | 2 | 2 | 无 | Go 包 protocol |
| `protocol/HJ212/protocol/Hj2129014.go` | protocol | 28 | 0/2/0 | 2 | 2 | 无 | Go 包 protocol |
| `protocol/HJ212/protocol/Message.go` | protocol | 262 | 4/4/10 | 17 | 3 | 无 | Go 包 protocol |
| `protocol/HJ212/protocol/Register.go` | protocol | 75 | 4/0/0 | 2 | 0 | 无 | Go 包 protocol |
| `protocol/MqttBroken/Hook.go` | MqttBroken | 557 | 4/42/8 | 43 | 6 | 无 | Go 包 MqttBroken |
| `protocol/MqttBroken/Mqttbroken.go` | MqttBroken | 199 | 10/0/0 | 2 | 1 | 无 | Go 包 MqttBroken |
| `protocol/S7/S7Batch.go` | S7 | 446 | 24/1/5 | 1 | 1 | 无 | Go 包 S7 |
| `protocol/S7/S7DeviceDataSupport.go` | S7 | 12 | 0/2/0 | 2 | 2 | 无 | Go 包 S7 |
| `protocol/S7/S7Protocol.go` | S7 | 65 | 4/0/0 | 2 | 2 | 无 | Go 包 S7 |
| `protocol/S7/S7Pthread.go` | S7 | 281 | 2/16/6 | 18 | 11 | 无 | Go 包 S7 |
| `protocol/S7/S7Wire.go` | S7 | 548 | 18/3/4 | 1 | 0 | 无 | Go 包 S7 |
| `protocol/S7/WriteGuard.go` | S7 | 12 | 1/0/0 | 0 | 0 | 无 | Go 包 S7 |
| `protocol/StartServices.go` | protocol | 136 | 6/0/0 | 1 | 0 | 无 | Go 包 protocol |
| `protocol/WebsocketEntry.go` | protocol | 9 | 1/0/0 | 1 | 1 | 无 | Go 包 protocol |
| `protocol/bacnet/BacnetDataSupport.go` | bacnet | 7 | 0/1/0 | 1 | 1 | 无 | Go 包 bacnet |
| `protocol/bacnet/BacnetProtocol.go` | bacnet | 191 | 11/0/0 | 2 | 2 | 无 | Go 包 bacnet |
| `protocol/bacnet/BacnetPthread.go` | bacnet | 182 | 0/9/3 | 13 | 9 | 无 | Go 包 bacnet |
| `protocol/bacnet/PresentValue.go` | bacnet | 83 | 5/0/0 | 0 | 0 | 无 | Go 包 bacnet |
| `protocol/bacnet/UpstreamBacnet.go` | bacnet | 149 | 5/0/0 | 0 | 0 | 无 | Go 包 bacnet |
| `protocol/cjt188/Cjt188GatherSupport.go` | cjt188 | 49 | 3/0/0 | 0 | 0 | 无 | Go 包 cjt188 |
| `protocol/cjt188/Cjt188Protocol.go` | cjt188 | 287 | 22/0/0 | 4 | 3 | 无 | Go 包 cjt188 |
| `protocol/cjt188/Cjt188Pthread.go` | cjt188 | 115 | 0/7/2 | 10 | 7 | 无 | Go 包 cjt188 |
| `protocol/cjt188/Cjt188TcpServer.go` | cjt188 | 146 | 8/0/0 | 3 | 2 | 无 | Go 包 cjt188 |
| `protocol/cjt188/cjt188pack/Client.go` | cjt188pack | 259 | 2/19/2 | 17 | 17 | 无 | Go 包 cjt188pack |
| `protocol/cjt188/cjt188pack/ClientOption.go` | cjt188pack | 157 | 9/3/1 | 11 | 7 | 无 | Go 包 cjt188pack |
| `protocol/cjt188/cjt188pack/Control.go` | cjt188pack | 65 | 1/6/1 | 8 | 6 | 无 | Go 包 cjt188pack |
| `protocol/cjt188/cjt188pack/Decode.go` | cjt188pack | 70 | 5/0/0 | 6 | 5 | 无 | Go 包 cjt188pack |
| `protocol/cjt188/cjt188pack/Decode_test.go` | cjt188pack | 90 | 5/0/0 | 5 | 0 | 无 | 单元测试 |
| `protocol/cjt188/cjt188pack/Exception.go` | cjt188pack | 26 | 1/3/1 | 4 | 3 | 无 | Go 包 cjt188pack |
| `protocol/cjt188/cjt188pack/FrameLengthSupport.go` | cjt188pack | 7 | 0/1/0 | 0 | 0 | 无 | Go 包 cjt188pack |
| `protocol/cjt188/cjt188pack/Log.go` | cjt188pack | 93 | 1/5/3 | 6 | 5 | 无 | Go 包 cjt188pack |
| `protocol/cjt188/cjt188pack/PacketStream.go` | cjt188pack | 126 | 6/0/0 | 0 | 0 | 无 | Go 包 cjt188pack |
| `protocol/cjt188/cjt188pack/Prefix.go` | cjt188pack | 28 | 0/2/2 | 4 | 2 | 无 | Go 包 cjt188pack |
| `protocol/cjt188/cjt188pack/Protocol.go` | cjt188pack | 85 | 0/4/2 | 6 | 5 | 无 | Go 包 cjt188pack |
| `protocol/cjt188/cjt188pack/Read.go` | cjt188pack | 239 | 6/20/4 | 25 | 18 | 无 | Go 包 cjt188pack |
| `protocol/cjt188/cjt188pack/RegisterTransportSupport.go` | cjt188pack | 105 | 0/7/0 | 0 | 0 | 无 | Go 包 cjt188pack |
| `protocol/cjt188/cjt188pack/Request.go` | cjt188pack | 163 | 8/0/0 | 8 | 4 | 无 | Go 包 cjt188pack |
| `protocol/cjt188/cjt188pack/RtuClient.go` | cjt188pack | 255 | 1/25/1 | 21 | 20 | 无 | Go 包 cjt188pack |
| `protocol/cjt188/cjt188pack/Serial.go` | cjt188pack | 209 | 1/21/4 | 18 | 10 | 无 | Go 包 cjt188pack |
| `protocol/cjt188/cjt188pack/Tcpclient.go` | cjt188pack | 189 | 1/24/1 | 21 | 20 | 无 | Go 包 cjt188pack |
| `protocol/cjt188/cjt188pack/Tcpserver.go` | cjt188pack | 171 | 1/23/1 | 21 | 20 | 无 | Go 包 cjt188pack |
| `protocol/comli/Client.go` | comli | 742 | 38/19/4 | 17 | 15 | 无 | Go 包 comli |
| `protocol/comli/Config.go` | comli | 33 | 2/0/0 | 1 | 0 | 无 | Go 包 comli |
| `protocol/comli/Conversion.go` | comli | 30 | 1/0/0 | 0 | 0 | 无 | Go 包 comli |
| `protocol/comli/Frame.go` | comli | 104 | 6/0/0 | 0 | 0 | 无 | Go 包 comli |
| `protocol/comli/Gather.go` | comli | 84 | 4/0/0 | 1 | 1 | 无 | Go 包 comli |
| `protocol/comli/TransportSerial.go` | comli | 130 | 2/4/1 | 0 | 0 | 无 | Go 包 comli |
| `protocol/comli/TransportTcp.go` | comli | 112 | 2/4/1 | 0 | 0 | 无 | Go 包 comli |
| `protocol/comli/Value.go` | comli | 57 | 2/0/0 | 2 | 2 | 无 | Go 包 comli |
| `protocol/comli/WriteValue.go` | comli | 205 | 2/7/2 | 3 | 0 | 无 | Go 包 comli |
| `protocol/commFunc/CommFunc.go` | commFunc | 265 | 11/0/2 | 9 | 2 | 无 | Go 包 commFunc |
| `protocol/commFunc/CommFuncScript.go` | commFunc | 152 | 11/0/1 | 1 | 0 | 无 | Go 包 commFunc |
| `protocol/common/Common.go` | common | 116 | 4/5/2 | 0 | 0 | 无 | Go 包 common |
| `protocol/common/Controlnotice.go` | common | 96 | 5/0/1 | 5 | 2 | 无 | Go 包 common |
| `protocol/common/EngineeringValue.go` | common | 154 | 3/4/1 | 2 | 1 | 无 | Go 包 common |
| `protocol/common/HistoryBufferSupport.go` | common | 13 | 2/0/0 | 1 | 1 | 无 | Go 包 common |
| `protocol/common/Historybuffer.go` | common | 213 | 14/1/1 | 8 | 2 | 无 | Go 包 common |
| `protocol/common/Historyleveldb.go` | common | 301 | 20/0/0 | 3 | 3 | 无 | Go 包 common |
| `protocol/common/Historysink.go` | common | 202 | 10/0/0 | 0 | 0 | 无 | Go 包 common |
| `protocol/common/InfluxHistory.go` | common | 276 | 2/8/2 | 11 | 9 | 无 | Go 包 common |
| `protocol/common/Realtime.go` | common | 713 | 53/0/4 | 48 | 22 | 无 | Go 包 common |
| `protocol/common/RealtimeDataSupport.go` | common | 82 | 3/1/1 | 4 | 3 | 无 | Go 包 common |
| `protocol/common/RealtimeVersion.go` | common | 39 | 1/2/1 | 3 | 1 | 无 | Go 包 common |
| `protocol/common/Realtime_test.go` | common | 198 | 12/0/0 | 12 | 0 | 无 | 单元测试 |
| `protocol/common/TimedHistoryEncoding.go` | common | 80 | 7/0/0 | 7 | 0 | 无 | Go 包 common |
| `protocol/dlt645/Dlt645GatherRuntime.go` | dlt645 | 189 | 8/0/0 | 0 | 0 | 无 | Go 包 dlt645 |
| `protocol/dlt645/Dlt645GatherSupport.go` | dlt645 | 31 | 1/1/0 | 0 | 0 | 无 | Go 包 dlt645 |
| `protocol/dlt645/Dlt645Protocol.go` | dlt645 | 308 | 0/11/5 | 12 | 9 | 无 | Go 包 dlt645 |
| `protocol/dlt645/Dlt645Pthread.go` | dlt645 | 184 | 2/18/1 | 18 | 4 | 无 | Go 包 dlt645 |
| `protocol/dlt645/Dlt645TcpServer.go` | dlt645 | 137 | 7/0/0 | 2 | 2 | 无 | Go 包 dlt645 |
| `protocol/dlt645/Dlt645pack.go` | dlt645 | 289 | 13/0/0 | 3 | 0 | 无 | Go 包 dlt645 |
| `protocol/dlt645/Dlt645runtime.go` | dlt645 | 227 | 19/0/0 | 3 | 3 | 无 | Go 包 dlt645 |
| `protocol/dnp3/Dnp3Gather.go` | dnp3 | 113 | 2/0/0 | 1 | 0 | 无 | Go 包 dnp3 |
| `protocol/dnp3/Dnp3Protocol.go` | dnp3 | 46 | 2/0/1 | 2 | 1 | 无 | Go 包 dnp3 |
| `protocol/dnp3/Dnp3Pthread.go` | dnp3 | 61 | 2/1/0 | 1 | 1 | 无 | Go 包 dnp3 |
| `protocol/ethernetip/Client.go` | ethernetip | 623 | 40/5/2 | 6 | 4 | 无 | Go 包 ethernetip |
| `protocol/ethernetip/Conversion.go` | ethernetip | 60 | 4/0/0 | 0 | 0 | 无 | Go 包 ethernetip |
| `protocol/ethernetip/Gather.go` | ethernetip | 31 | 2/0/0 | 1 | 1 | 无 | Go 包 ethernetip |
| `protocol/ethernetip/WriteValue.go` | ethernetip | 208 | 5/7/2 | 3 | 0 | 无 | Go 包 ethernetip |
| `protocol/fins/Client.go` | fins | 984 | 64/17/5 | 17 | 14 | 无 | Go 包 fins |
| `protocol/fins/Codec.go` | fins | 292 | 15/0/1 | 0 | 0 | 无 | Go 包 fins |
| `protocol/fins/Config.go` | fins | 37 | 2/0/0 | 1 | 0 | 无 | Go 包 fins |
| `protocol/fins/Conversion.go` | fins | 62 | 4/0/0 | 0 | 0 | 无 | Go 包 fins |
| `protocol/fins/Gather.go` | fins | 80 | 4/0/0 | 1 | 1 | 无 | Go 包 fins |
| `protocol/fins/TransportTcp.go` | fins | 116 | 2/4/1 | 0 | 0 | 无 | Go 包 fins |
| `protocol/fins/TransportUdp.go` | fins | 99 | 2/3/1 | 0 | 0 | 无 | Go 包 fins |
| `protocol/fins/Value.go` | fins | 60 | 2/0/0 | 0 | 0 | 无 | Go 包 fins |
| `protocol/fins/WriteValue.go` | fins | 223 | 5/7/2 | 3 | 0 | 无 | Go 包 fins |
| `protocol/gb28281Client/ClientSessionSupport.go` | gb28281Client | 47 | 0/4/0 | 4 | 4 | 无 | Go 包 gb28281Client |
| `protocol/gb28281Client/Client_test.go` | gb28281Client | 37 | 1/0/0 | 1 | 0 | 无 | 单元测试 |
| `protocol/gb28281Client/Gb28281client.go` | gb28281Client | 144 | 12/0/0 | 6 | 5 | 无 | Go 包 gb28281Client |
| `protocol/gb28281Client/Manager.go` | gb28281Client | 113 | 1/6/2 | 7 | 3 | 无 | Go 包 gb28281Client |
| `protocol/gb28281Client/internal/alarm/Alarm.go` | alarm | 84 | 2/0/1 | 3 | 2 | 无 | Go 包 alarm |
| `protocol/gb28281Client/internal/alarm/AlarmNotificationSupport.go` | alarm | 59 | 0/2/1 | 2 | 2 | 无 | Go 包 alarm |
| `protocol/gb28281Client/internal/alarm/Alarm_test.go` | alarm | 30 | 1/0/0 | 1 | 0 | 无 | 单元测试 |
| `protocol/gb28281Client/internal/catalog/Catalog.go` | catalog | 410 | 3/22/5 | 12 | 9 | 无 | Go 包 catalog |
| `protocol/gb28281Client/internal/config/Config.go` | config | 137 | 4/1/2 | 7 | 4 | 无 | Go 包 config |
| `protocol/gb28281Client/internal/diag/Diag.go` | diag | 82 | 6/0/1 | 4 | 4 | 无 | Go 包 diag |
| `protocol/gb28281Client/internal/diag/File.go` | diag | 66 | 1/3/0 | 3 | 3 | 无 | Go 包 diag |
| `protocol/gb28281Client/internal/invite/DiagHelper.go` | invite | 297 | 22/0/2 | 1 | 0 | 无 | Go 包 invite |
| `protocol/gb28281Client/internal/invite/Invite.go` | invite | 486 | 1/23/2 | 12 | 10 | 无 | Go 包 invite |
| `protocol/gb28281Client/internal/invite/Sdp.go` | invite | 308 | 16/0/4 | 2 | 0 | 无 | Go 包 invite |
| `protocol/gb28281Client/internal/invite/Track.go` | invite | 43 | 0/1/1 | 0 | 0 | 无 | Go 包 invite |
| `protocol/gb28281Client/internal/manscdp/Xml.go` | manscdp | 78 | 3/0/2 | 5 | 4 | 无 | Go 包 manscdp |
| `protocol/gb28281Client/internal/manscdp/Xml_test.go` | manscdp | 34 | 1/0/0 | 1 | 0 | 无 | 单元测试 |
| `protocol/gb28281Client/internal/record/Record.go` | record | 272 | 8/7/3 | 10 | 8 | 无 | Go 包 record |
| `protocol/gb28281Client/internal/reg/Auth.go` | reg | 239 | 6/8/3 | 2 | 2 | 无 | Go 包 reg |
| `protocol/gb28281Client/internal/reg/Reg.go` | reg | 438 | 2/25/1 | 9 | 5 | 无 | Go 包 reg |
| `protocol/gb28281Client/internal/streams/packet/PsDataSupport.go` | packet | 7 | 0/1/0 | 1 | 1 | 无 | Go 包 packet |
| `protocol/gb28281Client/internal/streams/packet/PsEnc.go` | packet | 245 | 6/6/2 | 0 | 0 | 无 | Go 包 packet |
| `protocol/gb28281Client/internal/streams/packet/Rtcp.go` | packet | 73 | 0/2/0 | 0 | 0 | 无 | Go 包 packet |
| `protocol/gb28281Client/internal/streams/packet/Rtpenc.go` | packet | 358 | 1/20/1 | 10 | 8 | 无 | Go 包 packet |
| `protocol/gb28281Client/internal/streams/packet/Rtprecv.go` | packet | 185 | 4/4/1 | 6 | 3 | 无 | Go 包 packet |
| `protocol/gb28281Client/internal/subscribe/Notify.go` | subscribe | 76 | 2/3/1 | 5 | 0 | 无 | Go 包 subscribe |
| `protocol/gb28281Client/internal/subscribe/Subscribe.go` | subscribe | 240 | 6/8/8 | 15 | 12 | 无 | Go 包 subscribe |
| `protocol/gb28281Client/internal/transport/Transport.go` | transport | 152 | 4/2/1 | 4 | 3 | 无 | Go 包 transport |
| `protocol/gb28281Client/internal/useragent/MobilePositionSupport.go` | useragent | 29 | 0/1/0 | 1 | 1 | 无 | Go 包 useragent |
| `protocol/gb28281Client/internal/useragent/Sigusr1_unix.go` | useragent | 11 | 0/0/0 | 0 | 0 | 无 | Go 包 useragent |
| `protocol/gb28281Client/internal/useragent/Sigusr1_windows.go` | useragent | 13 | 0/2/1 | 2 | 0 | 无 | Go 包 useragent |
| `protocol/gb28281Client/internal/useragent/Ua.go` | useragent | 465 | 4/25/3 | 13 | 9 | 无 | Go 包 useragent |
| `protocol/gb28281Client/internal/useragent/UserAgentTimeoutSupport.go` | useragent | 14 | 2/0/0 | 0 | 0 | 无 | Go 包 useragent |
| `protocol/gb28281Server/AnalysisBridge.go` | gb28281Server | 415 | 34/0/0 | 1 | 1 | 无 | Go 包 gb28281Server |
| `protocol/gb28281Server/AnalysisPositionSupport.go` | gb28281Server | 63 | 6/0/0 | 6 | 6 | 无 | Go 包 gb28281Server |
| `protocol/gb28281Server/BridgeApi.go` | gb28281Server | 193 | 25/0/0 | 25 | 0 | 无 | Go 包 gb28281Server |
| `protocol/gb28281Server/Events.go` | gb28281Server | 30 | 2/0/0 | 2 | 1 | 无 | Go 包 gb28281Server |
| `protocol/gb28281Server/Gb28281Hooks.go` | gb28281Server | 266 | 6/1/2 | 1 | 0 | 无 | Go 包 gb28281Server |
| `protocol/gb28281Server/Gb28281server.go` | gb28281Server | 340 | 31/0/0 | 24 | 24 | 无 | Go 包 gb28281Server |
| `protocol/gb28281Server/PtzControlSupport.go` | gb28281Server | 74 | 3/0/1 | 2 | 2 | 无 | Go 包 gb28281Server |
| `protocol/gb28281Server/analysis/Bridge.go` | analysis | 49 | 2/2/1 | 4 | 0 | 无 | Go 包 analysis |
| `protocol/gb28281Server/analysis/Convert.go` | analysis | 350 | 18/2/1 | 7 | 6 | 无 | Go 包 analysis |
| `protocol/gb28281Server/analysis/Manager.go` | analysis | 282 | 3/12/4 | 9 | 6 | 无 | Go 包 analysis |
| `protocol/gb28281Server/analysis/Runner.go` | analysis | 301 | 7/1/2 | 2 | 1 | 无 | Go 包 analysis |
| `protocol/gb28281Server/analysis/Session.go` | analysis | 194 | 4/7/2 | 0 | 0 | 无 | Go 包 analysis |
| `protocol/gb28281Server/config/Config.go` | config | 299 | 5/5/2 | 10 | 8 | 无 | Go 包 config |
| `protocol/gb28281Server/device/DeviceChannelSupport.go` | device | 60 | 0/3/0 | 3 | 3 | 无 | Go 包 device |
| `protocol/gb28281Server/device/Registry.go` | device | 562 | 3/23/7 | 27 | 19 | 无 | Go 包 device |
| `protocol/gb28281Server/manscdp/Xml.go` | manscdp | 205 | 11/0/0 | 8 | 8 | 无 | Go 包 manscdp |
| `protocol/gb28281Server/media/Flv.go` | media | 307 | 8/8/1 | 5 | 3 | 无 | Go 包 media |
| `protocol/gb28281Server/media/Hls.go` | media | 222 | 3/10/1 | 8 | 7 | 无 | Go 包 media |
| `protocol/gb28281Server/media/Hub.go` | media | 278 | 2/16/3 | 20 | 14 | 无 | Go 包 media |
| `protocol/gb28281Server/media/Jitter.go` | media | 78 | 1/4/2 | 3 | 3 | 无 | Go 包 media |
| `protocol/gb28281Server/media/MediaBufferSupport.go` | media | 392 | 4/20/2 | 10 | 9 | 无 | Go 包 media |
| `protocol/gb28281Server/media/Outputs.go` | media | 238 | 2/13/3 | 7 | 5 | 无 | Go 包 media |
| `protocol/gb28281Server/media/PsDemux.go` | media | 183 | 2/6/3 | 6 | 2 | 无 | Go 包 media |
| `protocol/gb28281Server/media/PsEnc.go` | media | 157 | 9/1/2 | 0 | 0 | 无 | Go 包 media |
| `protocol/gb28281Server/media/Receiver.go` | media | 367 | 2/15/2 | 7 | 6 | 无 | Go 包 media |
| `protocol/gb28281Server/media/Relay.go` | media | 168 | 4/6/2 | 12 | 9 | 无 | Go 包 media |
| `protocol/gb28281Server/media/Rtmp.go` | media | 402 | 15/9/5 | 4 | 2 | 无 | Go 包 media |
| `protocol/gb28281Server/media/Token.go` | media | 70 | 4/0/0 | 4 | 4 | 无 | Go 包 media |
| `protocol/gb28281Server/media/Webrtc.go` | media | 248 | 4/11/4 | 14 | 8 | 无 | Go 包 media |
| `protocol/gb28281Server/media/Ws.go` | media | 97 | 3/1/1 | 2 | 1 | 无 | Go 包 media |
| `protocol/gb28281Server/record/RecordingIndexSupport.go` | record | 372 | 7/13/2 | 5 | 5 | 无 | Go 包 record |
| `protocol/gb28281Server/record/Store.go` | record | 374 | 4/12/4 | 12 | 9 | 无 | Go 包 record |
| `protocol/gb28281Server/server/Audio.go` | server | 63 | 1/2/1 | 4 | 3 | 无 | Go 包 server |
| `protocol/gb28281Server/server/BridgeExport.go` | server | 41 | 0/3/0 | 3 | 1 | 无 | Go 包 server |
| `protocol/gb28281Server/server/Cascade.go` | server | 517 | 3/45/2 | 13 | 11 | 无 | Go 包 server |
| `protocol/gb28281Server/server/CascadePush.go` | server | 93 | 0/6/0 | 6 | 0 | 无 | Go 包 server |
| `protocol/gb28281Server/server/Dispatch.go` | server | 440 | 2/37/0 | 4 | 4 | 无 | Go 包 server |
| `protocol/gb28281Server/server/Health.go` | server | 15 | 0/1/0 | 1 | 1 | 无 | Go 包 server |
| `protocol/gb28281Server/server/Manscdp.go` | server | 25 | 1/0/0 | 0 | 0 | 无 | Go 包 server |
| `protocol/gb28281Server/server/Persist.go` | server | 73 | 0/3/2 | 1 | 1 | 无 | Go 包 server |
| `protocol/gb28281Server/server/Playback.go` | server | 46 | 1/4/0 | 3 | 3 | 无 | Go 包 server |
| `protocol/gb28281Server/server/Ptz.go` | server | 126 | 1/10/0 | 9 | 9 | 无 | Go 包 server |
| `protocol/gb28281Server/server/RecordPullSupport.go` | server | 71 | 0/6/0 | 0 | 0 | 无 | Go 包 server |
| `protocol/gb28281Server/server/Register.go` | server | 173 | 2/6/0 | 0 | 0 | 无 | Go 包 server |
| `protocol/gb28281Server/server/SdpInfoSupport.go` | server | 38 | 1/1/1 | 2 | 1 | 无 | Go 包 server |
| `protocol/gb28281Server/server/Server.go` | server | 242 | 1/14/1 | 8 | 8 | 无 | Go 包 server |
| `protocol/gb28281Server/server/ServerSessionSupport.go` | server | 436 | 13/27/0 | 15 | 15 | 无 | Go 包 server |
| `protocol/gb28281Server/server/Sip.go` | server | 356 | 14/5/1 | 3 | 2 | 无 | Go 包 server |
| `protocol/gb28281Server/server/Streams.go` | server | 329 | 0/29/0 | 13 | 12 | 无 | Go 包 server |
| `protocol/gb28281Server/server/StreamsApi.go` | server | 113 | 1/9/1 | 10 | 8 | 无 | Go 包 server |
| `protocol/gb28281Server/server/Trace.go` | server | 85 | 1/4/1 | 5 | 3 | 无 | Go 包 server |
| `protocol/gb28281Server/server/Types.go` | server | 184 | 2/6/12 | 18 | 4 | 无 | Go 包 server |
| `protocol/gb28281Server/server/Utils.go` | server | 100 | 10/0/0 | 0 | 0 | 无 | Go 包 server |
| `protocol/gb28281Server/server/Xml.go` | server | 186 | 10/0/1 | 2 | 0 | 无 | Go 包 server |
| `protocol/gb28281Server/sip/Digest.go` | sip | 234 | 13/4/2 | 14 | 10 | 无 | Go 包 sip |
| `protocol/gb28281Server/sip/Msg.go` | sip | 277 | 17/8/1 | 22 | 13 | 无 | Go 包 sip |
| `protocol/gb28281Server/sip/Probe.go` | sip | 23 | 2/0/0 | 0 | 0 | 无 | Go 包 sip |
| `protocol/gb28281Server/sip/SipTransportSupport.go` | sip | 65 | 1/4/0 | 3 | 3 | 无 | Go 包 sip |
| `protocol/gb28281Server/sip/Transaction.go` | sip | 259 | 1/14/3 | 20 | 8 | 无 | Go 包 sip |
| `protocol/gb28281Server/sip/Transport.go` | sip | 452 | 8/19/3 | 16 | 13 | 无 | Go 包 sip |
| `protocol/iec104/Iec104Gather.go` | iec104 | 169 | 1/4/1 | 5 | 3 | 无 | Go 包 iec104 |
| `protocol/iec104/Iec104Helper.go` | iec104 | 98 | 7/0/0 | 0 | 0 | 无 | Go 包 iec104 |
| `protocol/iec104/Iec104Protocol.go` | iec104 | 206 | 12/0/0 | 2 | 2 | 无 | Go 包 iec104 |
| `protocol/iec104/Iec104Pthread.go` | iec104 | 283 | 2/7/1 | 9 | 5 | 无 | Go 包 iec104 |
| `protocol/iec104/Iec104Server.go` | iec104 | 127 | 5/0/0 | 0 | 0 | 无 | Go 包 iec104 |
| `protocol/iec104/Iec104Wire.go` | iec104 | 560 | 28/0/5 | 36 | 0 | 无 | Go 包 iec104 |
| `protocol/iec104/UpstreamIec104.go` | iec104 | 30 | 2/0/0 | 0 | 0 | 无 | Go 包 iec104 |
| `protocol/iec104/WriteCommand.go` | iec104 | 464 | 0/22/0 | 13 | 11 | 无 | Go 包 iec104 |
| `protocol/iec61850/Iec61850DataSupport.go` | iec61850 | 50 | 0/5/0 | 4 | 4 | 无 | Go 包 iec61850 |
| `protocol/iec61850/Iec61850Protocol.go` | iec61850 | 257 | 14/0/1 | 3 | 2 | 无 | Go 包 iec61850 |
| `protocol/iec61850/Iec61850Pthread.go` | iec61850 | 194 | 2/5/1 | 5 | 3 | 无 | Go 包 iec61850 |
| `protocol/iec61850/UpstreamIec61850_linux.go` | iec61850 | 38 | 1/1/1 | 1 | 1 | 无 | Go 包 iec61850 |
| `protocol/iec61850/UpstreamIec61850_other.go` | iec61850 | 14 | 1/0/0 | 0 | 0 | 无 | Go 包 iec61850 |
| `protocol/iec61850/WriteFeedback.go` | iec61850 | 134 | 4/2/0 | 0 | 0 | 无 | Go 包 iec61850 |
| `protocol/lifecycle/Lifecycle.go` | lifecycle | 105 | 8/0/1 | 10 | 8 | 无 | Go 包 lifecycle |
| `protocol/modbus/ConnectionGuard.go` | modbus | 394 | 27/7/1 | 10 | 7 | 无 | Go 包 modbus |
| `protocol/modbus/DefaultLogger.go` | modbus | 110 | 1/18/1 | 18 | 4 | 无 | Go 包 modbus |
| `protocol/modbus/ModbusDeviceSupport.go` | modbus | 157 | 7/7/1 | 5 | 5 | 无 | Go 包 modbus |
| `protocol/modbus/ModbusProtocol.go` | modbus | 203 | 14/0/0 | 3 | 3 | 无 | Go 包 modbus |
| `protocol/modbus/ModbusPthread.go` | modbus | 138 | 12/0/0 | 5 | 5 | 无 | Go 包 modbus |
| `protocol/modbus/ModbusTcpServer.go` | modbus | 163 | 8/0/1 | 3 | 2 | 无 | Go 包 modbus |
| `protocol/modbus/Readback.go` | modbus | 38 | 4/0/0 | 0 | 0 | 无 | Go 包 modbus |
| `protocol/modbus/UpstreamGomodbus.go` | modbus | 122 | 3/0/0 | 0 | 0 | 无 | Go 包 modbus |
| `protocol/modbus/WriteValue.go` | modbus | 709 | 3/24/15 | 11 | 10 | 无 | Go 包 modbus |
| `protocol/mqtt/MqttClient.go` | mqtt | 619 | 37/0/2 | 9 | 7 | 无 | Go 包 mqtt |
| `protocol/mqtt/MqttDataSupport.go` | mqtt | 59 | 2/3/0 | 3 | 3 | 无 | Go 包 mqtt |
| `protocol/mqtt/MqttNumberFormatSupport.go` | mqtt | 8 | 1/0/0 | 0 | 0 | 无 | Go 包 mqtt |
| `protocol/mqtt/WriteValue.go` | mqtt | 102 | 1/2/1 | 1 | 1 | 无 | Go 包 mqtt |
| `protocol/netnode/NetNodeSyncSupport.go` | netnode | 20 | 0/1/0 | 1 | 1 | 无 | Go 包 netnode |
| `protocol/netnode/NetnodeClientPthread.go` | netnode | 340 | 15/13/1 | 13 | 12 | 无 | Go 包 netnode |
| `protocol/netnode/NetnodeServerPthread.go` | netnode | 247 | 4/13/0 | 10 | 10 | 无 | Go 包 netnode |
| `protocol/netnode/Netnodeserver.go` | netnode | 29 | 0/0/2 | 2 | 0 | 无 | Go 包 netnode |
| `protocol/netnode/NetnodeserverImpl.go` | netnode | 266 | 6/7/5 | 5 | 3 | 无 | Go 包 netnode |
| `protocol/opcua/OpcuaDataSupport.go` | opcua | 7 | 0/1/0 | 1 | 1 | 无 | Go 包 opcua |
| `protocol/opcua/OpcuaProtocol.go` | opcua | 301 | 26/0/0 | 3 | 3 | 无 | Go 包 opcua |
| `protocol/opcua/OpcuaPthread.go` | opcua | 357 | 1/10/5 | 12 | 9 | 无 | Go 包 opcua |
| `protocol/opcua/OpcuaUtil.go` | opcua | 89 | 4/1/1 | 1 | 1 | 无 | Go 包 opcua |
| `protocol/opcua/OpcuaWire.go` | opcua | 287 | 10/0/1 | 1 | 0 | 无 | Go 包 opcua |
| `protocol/opcua/UpstreamOpcua.go` | opcua | 161 | 5/0/0 | 0 | 0 | 无 | Go 包 opcua |
| `protocol/opcua/WriteAck.go` | opcua | 19 | 1/0/0 | 0 | 0 | 无 | Go 包 opcua |
| `protocol/opcuapub/Pubserver.go` | opcuapub | 455 | 10/0/1 | 1 | 0 | 无 | Go 包 opcuapub |
| `protocol/opcuapub/Server.go` | opcuapub | 644 | 67/2/2 | 2 | 2 | 无 | Go 包 opcuapub |
| `protocol/plugs/Bridge.go` | plugs | 257 | 28/0/0 | 1 | 1 | 无 | Go 包 plugs |
| `protocol/plugs/Callbacks.go` | plugs | 29 | 5/0/0 | 0 | 0 | 无 | Go 包 plugs |
| `protocol/plugs/Gather.go` | plugs | 43 | 5/0/0 | 1 | 1 | 无 | Go 包 plugs |
| `protocol/plugs/Host.go` | plugs | 147 | 1/5/4 | 1 | 0 | 无 | Go 包 plugs |
| `protocol/plugs/Manager.go` | plugs | 385 | 3/17/3 | 12 | 10 | 无 | Go 包 plugs |
| `protocol/plugs/PluginHostSupport.go` | plugs | 24 | 0/1/0 | 0 | 0 | 无 | Go 包 plugs |
| `protocol/sl651/Codec.go` | sl651 | 503 | 28/2/2 | 10 | 6 | 无 | Go 包 sl651 |
| `protocol/sl651/Elements.go` | sl651 | 44 | 2/0/0 | 0 | 0 | 无 | Go 包 sl651 |
| `protocol/sl651/Gather.go` | sl651 | 17 | 1/0/0 | 1 | 1 | 无 | Go 包 sl651 |
| `protocol/sl651/Parser.go` | sl651 | 88 | 6/0/0 | 1 | 1 | 无 | Go 包 sl651 |
| `protocol/sl651/Server.go` | sl651 | 23 | 1/0/0 | 1 | 1 | 无 | Go 包 sl651 |
| `protocol/sl651/Sl651SerialSupport.go` | sl651 | 15 | 1/0/0 | 1 | 0 | 无 | Go 包 sl651 |
| `protocol/snmp/GatherAux.go` | snmp | 175 | 6/1/0 | 0 | 0 | 无 | Go 包 snmp |
| `protocol/snmp/SnmpCtl.go` | snmp | 851 | 30/7/2 | 8 | 5 | 无 | Go 包 snmp |
| `protocol/snmp/SnmpSetSupport.go` | snmp | 34 | 1/2/0 | 2 | 2 | 无 | Go 包 snmp |
| `protocol/snmp/Snmpserver.go` | snmp | 83 | 3/0/0 | 2 | 2 | 无 | Go 包 snmp |
| `protocol/systemData/AlarmStatistics.go` | systemData | 45 | 3/0/0 | 1 | 1 | 无 | Go 包 systemData |
| `protocol/systemData/SystemSelfData.go` | systemData | 36 | 2/0/0 | 1 | 1 | 无 | Go 包 systemData |
| `protocol/transcode/Transcoder.go` | transcode | 115 | 4/2/2 | 4 | 3 | 无 | Go 包 transcode |
| `protocol/videoServer/Config.go` | videoServer | 1240 | 48/30/6 | 47 | 31 | 无 | Go 包 videoServer |
| `protocol/videoServer/Lifecycle_test.go` | videoServer | 44 | 2/0/0 | 2 | 0 | 无 | 单元测试 |
| `protocol/videoServer/LocalCamera.go` | videoServer | 73 | 3/0/0 | 2 | 1 | 无 | Go 包 videoServer |
| `protocol/videoServer/MediaOps.go` | videoServer | 259 | 8/3/0 | 6 | 0 | 无 | Go 包 videoServer |
| `protocol/videoServer/MediaSnapshot_test.go` | videoServer | 50 | 2/0/0 | 2 | 0 | 无 | 单元测试 |
| `protocol/videoServer/RtspSource.go` | videoServer | 92 | 1/1/0 | 0 | 0 | 无 | Go 包 videoServer |
| `protocol/videoServer/VideoServer.go` | videoServer | 814 | 16/26/5 | 25 | 12 | 无 | Go 包 videoServer |
| `protocol/videoServer/VideoServerCtl.go` | videoServer | 46 | 6/0/0 | 3 | 0 | 无 | Go 包 videoServer |
| `protocol/videoServer/VideoServerStatusSupport.go` | videoServer | 53 | 0/3/0 | 1 | 1 | 无 | Go 包 videoServer |
| `protocol/videoServer/localcamera/LocalCameraCaptureSupport_other.go` | localcamera | 198 | 5/36/0 | 0 | 0 | 无 | Go 包 localcamera |
| `protocol/videoServer/localcamera/Platform.go` | localcamera | 7 | 1/0/0 | 0 | 0 | 无 | Go 包 localcamera |
| `protocol/videoServer/localcamera/Selector.go` | localcamera | 125 | 6/4/2 | 10 | 8 | 无 | Go 包 localcamera |
| `protocol/videoServer/localcamera/Source.go` | localcamera | 50 | 0/2/1 | 2 | 2 | 无 | Go 包 localcamera |
| `protocol/videoServer/localcamera/Source_linux.go` | localcamera | 239 | 3/7/1 | 2 | 1 | 无 | Go 包 localcamera |
| `protocol/videoServer/localcamera/Source_other.go` | localcamera | 36 | 2/2/1 | 3 | 1 | 无 | Go 包 localcamera |
| `protocol/videoServer/localcamera/V4l2Format64.go` | localcamera | 152 | 6/1/5 | 1 | 0 | 无 | Go 包 localcamera |
| `protocol/videoServer/localcamera/Vp8Encoder.go` | localcamera | 64 | 4/2/1 | 4 | 3 | 无 | Go 包 localcamera |
| `protocol/videoanalysis/Analyzer.go` | videoanalysis | 879 | 24/32/3 | 8 | 5 | 无 | Go 包 videoanalysis |
| `protocol/videoanalysis/Factory.go` | videoanalysis | 478 | 32/0/0 | 14 | 8 | 无 | Go 包 videoanalysis |
| `protocol/videoanalysis/Ffmpeg.go` | videoanalysis | 18 | 0/0/1 | 0 | 0 | 无 | Go 包 videoanalysis |
| `protocol/videoanalysis/Framequeue.go` | videoanalysis | 17 | 0/0/1 | 0 | 0 | 无 | Go 包 videoanalysis |
| `protocol/videoanalysis/Onnxruntime.go` | videoanalysis | 182 | 1/9/3 | 9 | 4 | 无 | Go 包 videoanalysis |
| `protocol/videoanalysis/ParityConfig.go` | videoanalysis | 79 | 0/2/2 | 2 | 1 | 无 | Go 包 videoanalysis |
| `protocol/videoanalysis/Preprocess.go` | videoanalysis | 254 | 11/0/0 | 0 | 0 | 无 | Go 包 videoanalysis |
| `protocol/videoanalysis/RknnOffline.go` | videoanalysis | 65 | 6/0/0 | 0 | 0 | 无 | Go 包 videoanalysis |
| `protocol/videoanalysis/Rknn_stub.go` | videoanalysis | 24 | 3/0/0 | 0 | 0 | 无 | Go 包 videoanalysis |
| `protocol/videoanalysis/Snapshot.go` | videoanalysis | 90 | 5/0/0 | 1 | 1 | 无 | Go 包 videoanalysis |
| `protocol/videoanalysis/State.go` | videoanalysis | 135 | 1/4/2 | 7 | 4 | 无 | Go 包 videoanalysis |
| `protocol/videoanalysis/Types.go` | videoanalysis | 166 | 1/2/8 | 19 | 0 | 无 | Go 包 videoanalysis |
| `protocol/videoanalysis/VideoAnalysisPipelineSupport.go` | videoanalysis | 208 | 4/11/0 | 4 | 4 | 无 | Go 包 videoanalysis |
| `protocol/videoanalysis/report/Reporter.go` | report | 154 | 1/7/3 | 7 | 3 | 无 | Go 包 report |
| `protocol/videoanalysis/rknnupload/Rknnupload.go` | rknnupload | 338 | 14/0/0 | 6 | 6 | 无 | Go 包 rknnupload |
| `protocol/websocket/Entry.go` | websocket | 117 | 8/0/0 | 6 | 6 | 无 | Go 包 websocket |
| `protocol/websocket/Pthread.go` | websocket | 124 | 11/2/1 | 6 | 6 | 无 | Go 包 websocket |
| `protocol/websocket/Queue.go` | websocket | 189 | 16/0/0 | 2 | 2 | 无 | Go 包 websocket |
| `protocol/websocket/Server.go` | websocket | 104 | 7/0/0 | 1 | 0 | 无 | Go 包 websocket |
| `protocol/websocket/Websocket.go` | websocket | 444 | 5/16/6 | 6 | 4 | 无 | Go 包 websocket |
| `protocol/websocket/WebsocketConsumerSupport.go` | websocket | 41 | 3/0/0 | 1 | 1 | 无 | Go 包 websocket |
| `recipe/Audit.go` | recipe | 40 | 1/0/0 | 1 | 1 | 无 | Go 包 recipe |
| `recipe/AuditVerify.go` | recipe | 495 | 32/0/1 | 6 | 6 | 无 | Go 包 recipe |
| `recipe/Domain.go` | recipe | 372 | 6/5/7 | 27 | 5 | 无 | Go 包 recipe |
| `recipe/Excel.go` | recipe | 233 | 14/0/0 | 4 | 3 | 无 | Go 包 recipe |
| `recipe/Executor.go` | recipe | 146 | 2/2/3 | 5 | 1 | 无 | Go 包 recipe |
| `recipe/ExecutorPoint.go` | recipe | 130 | 0/9/0 | 0 | 0 | 无 | Go 包 recipe |
| `recipe/GormRepository.go` | recipe | 599 | 2/30/1 | 32 | 29 | 无 | Go 包 recipe |
| `recipe/Openapi.go` | recipe | 14 | 1/0/0 | 1 | 1 | 无 | Go 包 recipe |
| `recipe/RecipeExecutionTypes.go` | recipe | 10 | 0/0/1 | 1 | 0 | 无 | Go 包 recipe |
| `recipe/Service.go` | recipe | 91 | 1/3/1 | 2 | 2 | 无 | Go 包 recipe |
| `redundancy/Config.go` | redundancy | 182 | 8/3/1 | 6 | 4 | 无 | Go 包 redundancy |
| `redundancy/Manager.go` | redundancy | 357 | 2/16/3 | 10 | 9 | 无 | Go 包 redundancy |
| `redundancy/Provider.go` | redundancy | 25 | 2/0/1 | 3 | 2 | 无 | Go 包 redundancy |
| `redundancy/RedundancyTakeoverSupport.go` | redundancy | 7 | 1/0/0 | 0 | 0 | 无 | Go 包 redundancy |
| `reporting/DatasetProviderSupport.go` | reporting | 55 | 3/2/0 | 2 | 2 | 无 | Go 包 reporting |
| `reporting/Provider.go` | reporting | 353 | 14/12/1 | 27 | 11 | 无 | Go 包 reporting |
| `reporting/Registry.go` | reporting | 75 | 3/3/3 | 3 | 1 | 无 | Go 包 reporting |
| `reporting/Schema.go` | reporting | 57 | 2/0/0 | 1 | 1 | 无 | Go 包 reporting |
| `reporting/application/Publication.go` | application | 162 | 4/5/3 | 8 | 4 | 无 | Go 包 application |
| `reporting/application/Template.go` | application | 210 | 3/8/2 | 10 | 5 | 无 | Go 包 application |
| `reporting/data/Dataset.go` | data | 433 | 16/12/6 | 14 | 13 | 无 | Go 包 data |
| `reporting/data/Fill.go` | data | 105 | 5/0/0 | 2 | 1 | 无 | Go 包 data |
| `reporting/external/Datasource.go` | external | 364 | 25/1/1 | 11 | 6 | 无 | Go 包 external |
| `reporting/external/ExternalQuerySupport.go` | external | 132 | 6/0/0 | 5 | 4 | 无 | Go 包 external |
| `reporting/external/Influx.go` | external | 431 | 20/3/1 | 1 | 1 | 无 | Go 包 external |
| `reporting/external/Sqlquery.go` | external | 67 | 4/0/0 | 2 | 2 | 无 | Go 包 external |
| `reporting/partition/Partition.go` | partition | 15 | 1/0/0 | 1 | 1 | 无 | Go 包 partition |
| `reporting/runtime/Query.go` | runtime | 1045 | 38/8/4 | 2 | 2 | 无 | Go 包 runtime |
| `reporting/runtime/Runtime.go` | runtime | 777 | 47/0/2 | 3 | 1 | 无 | Go 包 runtime |
| `reporting/runtime/RuntimeExportSupport.go` | runtime | 671 | 26/0/0 | 0 | 0 | 无 | Go 包 runtime |
| `reporting/runtime/Workbook.go` | runtime | 369 | 24/0/7 | 0 | 0 | 无 | Go 包 runtime |
| `reporting/store/GormTemplate.go` | store | 260 | 3/10/1 | 11 | 9 | 无 | Go 包 store |
| `repository/DeviceRepository.go` | repository | 61 | 10/0/0 | 10 | 9 | 无 | Go 包 repository |
| `repository/OpsRepository.go` | repository | 31 | 4/0/0 | 4 | 4 | 无 | Go 包 repository |
| `repository/ProtocolRepository.go` | repository | 431 | 84/0/0 | 84 | 59 | 无 | Go 包 repository |
| `repository/SystemRepository.go` | repository | 52 | 8/0/0 | 8 | 5 | 无 | Go 包 repository |
| `repository/VideoRepository.go` | repository | 36 | 5/0/0 | 5 | 5 | 无 | Go 包 repository |
| `routers/ApiPermission.go` | routers | 636 | 29/0/2 | 0 | 0 | 无 | Go 包 routers |
| `routers/RouteMatch.go` | routers | 130 | 5/0/0 | 0 | 0 | 无 | Go 包 routers |
| `routers/Router.go` | routers | 130 | 1/0/0 | 0 | 0 | 无 | Go 包 routers |
| `routers/RoutesTable.go` | routers | 557 | 0/0/1 | 0 | 0 | 无 | Go 包 routers |
| `runstate/State.go` | runstate | 107 | 9/0/1 | 10 | 8 | 无 | Go 包 runstate |
| `security/devicecert/Devicecert.go` | devicecert | 358 | 18/0/0 | 3 | 3 | 无 | Go 包 devicecert |
| `security/devicecert/Keys.go` | devicecert | 39 | 3/0/0 | 0 | 0 | 无 | Go 包 devicecert |
| `service/AihelpService.go` | service | 205 | 11/0/1 | 12 | 0 | 无 | Go 包 service |
| `service/AlarmService.go` | service | 83 | 5/0/1 | 6 | 0 | 无 | Go 包 service |
| `service/DbService.go` | service | 130 | 8/0/0 | 9 | 1 | 无 | Go 包 service |
| `service/DeviceService.go` | service | 103 | 5/1/2 | 10 | 2 | 无 | Go 包 service |
| `service/DispatchService.go` | service | 109 | 5/0/0 | 5 | 0 | 无 | Go 包 service |
| `service/MaintenanceService.go` | service | 417 | 26/0/0 | 27 | 1 | 无 | Go 包 service |
| `service/SchemaService.go` | service | 55 | 2/0/0 | 2 | 0 | 无 | Go 包 service |
| `service/ServiceBehavior_test.go` | service | 494 | 28/0/0 | 28 | 0 | 无 | 单元测试 |
| `service/UserService.go` | service | 62 | 2/0/0 | 3 | 1 | 无 | Go 包 service |
| `task/CustomReport/Scheduler.go` | CustomReport | 725 | 34/3/2 | 7 | 7 | 无 | Go 包 CustomReport |
| `task/DealWithCustomData/CustomDataDealTithPthread.go` | DealWithCustomData | 155 | 9/0/1 | 3 | 2 | 无 | Go 包 DealWithCustomData |
| `task/DealWithCustomData/CustomDataManPthread.go` | DealWithCustomData | 375 | 10/8/2 | 3 | 3 | 无 | Go 包 DealWithCustomData |
| `task/Enter.go` | task | 149 | 3/0/0 | 1 | 0 | 无 | Go 包 task |
| `task/ISMScript/ExecScript.go` | ISMScript | 129 | 3/0/1 | 2 | 0 | 无 | Go 包 ISMScript |
| `task/ISMScript/IsmScript.go` | ISMScript | 77 | 5/0/1 | 4 | 3 | 无 | Go 包 ISMScript |
| `task/ISMScript/ScriptExecSupport.go` | ISMScript | 7 | 1/0/0 | 1 | 1 | 无 | Go 包 ISMScript |
| `task/ISMScript/ScriptRunSupport.go` | ISMScript | 7 | 0/1/0 | 1 | 1 | 无 | Go 包 ISMScript |
| `task/ISMScript/func/DeviceData.go` | ismfunc | 486 | 37/0/0 | 22 | 17 | 无 | Go 包 ismfunc |
| `task/ISMScript/func/DeviceData_test.go` | ismfunc | 104 | 4/0/0 | 4 | 0 | 无 | 单元测试 |
| `task/ISMScript/func/DeviceStatusValueSupport.go` | ismfunc | 22 | 1/0/0 | 0 | 0 | 无 | Go 包 ismfunc |
| `task/Maintenance/Maintenance.go` | Maintenance | 279 | 13/0/0 | 2 | 1 | 无 | Go 包 Maintenance |
| `task/RealData/DealWithRealData.go` | RealData | 124 | 8/0/0 | 1 | 1 | 无 | Go 包 RealData |
| `task/RealData/RealDataBatchSupport.go` | RealData | 33 | 3/0/0 | 0 | 0 | 无 | Go 包 RealData |
| `task/RecipeSchedule/Scheduler.go` | RecipeSchedule | 268 | 12/1/3 | 4 | 4 | 无 | Go 包 RecipeSchedule |
| `task/RecipeSchedule/Scheduler_test.go` | RecipeSchedule | 36 | 2/0/0 | 2 | 0 | 无 | 单元测试 |
| `task/SyncData/SyncDataToMem.go` | SyncData | 94 | 3/0/1 | 3 | 1 | 无 | Go 包 SyncData |
| `task/SystemConfigFile/CheckAllConfigfiles.go` | SystemConfigFile | 118 | 4/0/0 | 1 | 0 | 无 | Go 包 SystemConfigFile |
| `task/TaskBootstrapSupport.go` | task | 37 | 4/0/0 | 1 | 1 | 无 | Go 包 task |
| `task/TaskPlan/SetDeviceData.go` | TaskPlan | 63 | 4/0/0 | 2 | 1 | 无 | Go 包 TaskPlan |
| `task/TaskPlan/TaskJobPthread.go` | TaskPlan | 333 | 18/1/1 | 7 | 6 | 无 | Go 包 TaskPlan |
| `task/TaskPlan/Taskplan.go` | TaskPlan | 301 | 11/2/1 | 4 | 4 | 无 | Go 包 TaskPlan |
| `task/TaskPlan/Taskplan_test.go` | TaskPlan | 90 | 5/0/0 | 3 | 0 | 无 | 单元测试 |
| `task/alarm/AlarmLoop.go` | alarm | 51 | 2/0/0 | 0 | 0 | 无 | Go 包 alarm |
| `task/alarm/AliyunSms.go` | alarm | 134 | 10/0/2 | 9 | 7 | 无 | Go 包 alarm |
| `task/alarm/AliyunSmsSend.go` | alarm | 153 | 4/3/1 | 2 | 2 | 无 | Go 包 alarm |
| `task/alarm/DealWithAlarm.go` | alarm | 358 | 15/1/1 | 5 | 5 | 无 | Go 包 alarm |
| `task/alarm/DealWithAlarmLink.go` | alarm | 93 | 3/0/0 | 1 | 0 | 无 | Go 包 alarm |
| `task/alarm/DealWithVideoAlarm.go` | alarm | 52 | 2/0/0 | 1 | 1 | 无 | Go 包 alarm |
| `task/alarm/Ding.go` | alarm | 31 | 2/0/1 | 3 | 2 | 无 | Go 包 alarm |
| `task/alarm/DingSend.go` | alarm | 92 | 0/3/0 | 1 | 1 | 无 | Go 包 alarm |
| `task/alarm/GbVideoAlarm.go` | alarm | 111 | 6/0/0 | 0 | 0 | 无 | Go 包 alarm |
| `task/alarm/IhuyiVioc.go` | alarm | 54 | 0/3/0 | 2 | 2 | 无 | Go 包 alarm |
| `task/alarm/NotifyHelpers.go` | alarm | 110 | 4/0/0 | 0 | 0 | 无 | Go 包 alarm |
| `task/alarm/NotifySend.go` | alarm | 119 | 2/1/1 | 1 | 1 | 无 | Go 包 alarm |
| `task/alarm/Notify_test.go` | alarm | 74 | 5/0/0 | 5 | 0 | 无 | 单元测试 |
| `task/alarm/WeChat.go` | alarm | 122 | 4/0/1 | 3 | 1 | 无 | Go 包 alarm |
| `task/historydata/DealWithHistoryData.go` | historydata | 1135 | 87/1/4 | 5 | 4 | 无 | Go 包 historydata |
| `task/historydata/HistoryScanCursor.go` | historydata | 112 | 1/3/1 | 1 | 1 | 无 | Go 包 historydata |
| `task/historydata/HistoryTableSupport.go` | historydata | 21 | 1/0/0 | 0 | 0 | 无 | Go 包 historydata |
| `task/historydata/Historydata_test.go` | historydata | 100 | 5/0/0 | 4 | 0 | 无 | 单元测试 |
| `task/lifecycle/Lifecycle.go` | lifecycle | 104 | 8/0/1 | 10 | 8 | 无 | Go 包 lifecycle |
| `task/staticData/PushStaticData.go` | staticData | 122 | 7/1/1 | 4 | 2 | 无 | Go 包 staticData |
| `task/staticData/StaticModelPushSupport.go` | staticData | 22 | 1/0/0 | 1 | 1 | 无 | Go 包 staticData |
| `task/triggerAlarm/Trigger.go` | triggerAlarm | 120 | 8/0/1 | 3 | 2 | 无 | Go 包 triggerAlarm |
| `task/triggerAlarm/TriggerAlarmClass.go` | triggerAlarm | 204 | 5/3/1 | 1 | 1 | 无 | Go 包 triggerAlarm |
| `task/triggerAlarm/Trigger_test.go` | triggerAlarm | 49 | 2/0/0 | 2 | 0 | 无 | 单元测试 |
| `tools/auditscan/Main.go` | main | 98 | 3/0/0 | 0 | 0 | 无 | Go 包 main |
| `utils/SSE/SseBroadcastSupport.go` | SSE | 108 | 0/5/0 | 5 | 5 | 无 | Go 包 SSE |
| `utils/SSE/SseConnManager.go` | SSE | 210 | 3/7/2 | 9 | 6 | 无 | Go 包 SSE |
| `utils/errmsg/Errmsg.go` | errmsg | 50 | 2/0/0 | 1 | 0 | 无 | Go 包 errmsg |
| `utils/frontendintegrity/Frontendintegrity.go` | frontendintegrity | 200 | 4/9/2 | 9 | 4 | 无 | Go 包 frontendintegrity |
| `utils/frontendintegrity/Frontendintegrity_test.go` | frontendintegrity | 97 | 2/0/0 | 1 | 0 | 无 | 单元测试 |
| `utils/ismtime/Timezone.go` | ismtime | 68 | 5/0/0 | 4 | 1 | 无 | Go 包 ismtime |
| `utils/panicdump/Panicdump.go` | panicdump | 43 | 2/0/0 | 2 | 1 | 无 | Go 包 panicdump |
| `utils/runtimeevent/ModuleConfig.go` | runtimeevent | 42 | 2/0/0 | 2 | 2 | 无 | Go 包 runtimeevent |
| `utils/runtimeevent/Runtimeevent.go` | runtimeevent | 378 | 30/0/1 | 24 | 17 | 无 | Go 包 runtimeevent |

## 包依赖

- `.` (package main, 1 files, 11 lines): imports ISMServer/internal/app
- `cmd/ismserver` (package main, 1 files, 7 lines): imports ISMServer/internal/app
- `config` (package config, 2 files, 773 lines): imports context, encoding/json, errors, fmt, github.com/fsnotify/fsnotify, gopkg.in/ini.v1, os, path/filepath, strconv, strings, sync, time
- `controllers` (package controllers, 84 files, 18026 lines): imports ISMServer/config, ISMServer/controllers/aihelpprompt, ISMServer/license, ISMServer/middleware, ISMServer/models, ISMServer/native, ISMServer/protocol/common, ISMServer/protocol/gb28281Server, ISMServer/protocol/gb28281Server/config, ISMServer/protocol/videoServer, ISMServer/protocol/videoanalysis, ISMServer/recipe, ISMServer/redundancy, ISMServer/runstate, ISMServer/service, ISMServer/task/ISMScript, ISMServer/task/alarm, ISMServer/utils/ismtime, archive/tar, archive/zip, bytes, compress/gzip, crypto/md5, crypto/rand, encoding/base64, encoding/csv, encoding/hex, encoding/json, encoding/xml, errors, fmt, github.com/beego/beego/v2/server/web, github.com/beego/beego/v2/server/web/context, github.com/tjfoc/gmsm/sm4, go/ast, go/parser, go/token, gopkg.in/ini.v1, gorm.io/gorm, image, image/gif, image/jpeg, io, io/fs, math, net, net/http, net/url, os, os/exec, path, path/filepath, regexp, runtime, sort, strconv, strings, sync, testing, time, unicode
- `controllers/aihelpprompt` (package aihelpprompt, 2 files, 496 lines): imports os, path/filepath, sort, strings, unicode, unicode/utf8
- `flow/devicewriter` (package devicewriter, 2 files, 759 lines): imports context, encoding/json, errors, strconv, strings, sync, time
- `flow/manager` (package manager, 3 files, 1095 lines): imports ISMServer/flow/devicewriter, ISMServer/flow/poc, ISMServer/models, context, encoding/json, errors, github.com/rulego/rulego, github.com/rulego/rulego/api/types, gorm.io/gorm, sort, strconv, strings, sync, time
- `flow/poc` (package poc, 10 files, 1079 lines): imports context, encoding/json, errors, fmt, strconv, strings, sync, time
- `gates` (package gates, 2 files, 531 lines): imports ISMServer/protocol/DataInterface, ISMServer/protocol/HJ212, ISMServer/protocol/cjt188, ISMServer/protocol/common, ISMServer/protocol/dlt645, ISMServer/protocol/dnp3, ISMServer/protocol/iec104, ISMServer/protocol/mqtt, ISMServer/task/ISMScript/func, context, encoding/json, fmt, go/ast, go/parser, go/token, io, net, net/http, net/http/httptest, os, path/filepath, regexp, strings, testing, time
- `global` (package global, 1 files, 198 lines): imports context, github.com/prometheus/client_golang/prometheus, github.com/prometheus/client_golang/prometheus/collectors, github.com/sirupsen/logrus, go.opentelemetry.io/otel, go.opentelemetry.io/otel/metric, os, path/filepath, sync
- `internal/app` (package app, 1 files, 472 lines): imports ISMServer/config, ISMServer/license, ISMServer/models, ISMServer/native, ISMServer/routers, ISMServer/runstate, ISMServer/security/devicecert, ISMServer/task, ISMServer/utils/frontendintegrity, context, crypto/tls, fmt, github.com/beego/beego/v2/client/orm, github.com/beego/beego/v2/server/web, github.com/beego/beego/v2/server/web/context, github.com/beego/beego/v2/server/web/session, github.com/prometheus/client_golang/prometheus, github.com/prometheus/client_golang/prometheus/collectors, github.com/prometheus/client_golang/prometheus/promhttp, log, net/http, os, path/filepath, strings, time
- `license` (package license, 1 files, 281 lines): imports ISMServer/config, crypto/aes, crypto/cipher, crypto/md5, crypto/sha256, encoding/hex, errors, github.com/tjfoc/gmsm/sm4, net, os/exec, runtime, sort, strings, time
- `middleware` (package middleware, 3 files, 398 lines): imports ISMServer/config, context, crypto/rand, encoding/hex, errors, github.com/beego/beego/v2/server/web/context, github.com/golang-jwt/jwt/v5, net/http, os, strings, sync, time
- `models` (package models, 82 files, 16234 lines): imports ISMServer/config, archive/zip, bufio, bytes, context, crypto/md5, crypto/rand, crypto/sha256, crypto/subtle, database/sql, encoding/csv, encoding/hex, encoding/json, errors, fmt, github.com/ClickHouse/clickhouse-go/v2, github.com/beego/beego/v2/core/logs, github.com/go-sql-driver/mysql, github.com/xormplus/xorm, golang.org/x/crypto/bcrypt, gorm.io/driver/sqlite, gorm.io/gorm, io, math/big, net/http, net/http/httptest, net/url, os, path/filepath, reflect, sort, strconv, strings, sync, testing, time
- `native` (package native, 14 files, 1218 lines): imports C, bytes, context, encoding/binary, errors, fmt, github.com/Knetic/govaluate, github.com/bytedance/sonic, github.com/fsnotify/fsnotify, github.com/jakecoffman/cron, github.com/shirou/gopsutil/v3/cpu, github.com/shirou/gopsutil/v3/host, github.com/shirou/gopsutil/v3/mem, github.com/yalue/onnxruntime_go, go.bug.st/serial, math, os, os/exec, path/filepath, runtime, sync, syscall, testing, time, unsafe
- `protocol` (package protocol, 2 files, 145 lines): imports ISMServer/protocol/HJ212, ISMServer/protocol/MqttBroken, ISMServer/protocol/bacnet, ISMServer/protocol/cjt188, ISMServer/protocol/comli, ISMServer/protocol/dlt645, ISMServer/protocol/dnp3, ISMServer/protocol/ethernetip, ISMServer/protocol/fins, ISMServer/protocol/gb28281Server, ISMServer/protocol/iec104, ISMServer/protocol/iec61850, ISMServer/protocol/modbus, ISMServer/protocol/mqtt, ISMServer/protocol/netnode, ISMServer/protocol/opcua, ISMServer/protocol/opcuapub, ISMServer/protocol/plugs, ISMServer/protocol/sl651, ISMServer/protocol/snmp, ISMServer/protocol/websocket, ISMServer/runstate, log, sync, time
- `protocol/DataInterface` (package DataInterface, 18 files, 3990 lines): imports ISMServer/models, ISMServer/protocol/common, ISMServer/task/ISMScript/func, bytes, context, crypto/rand, encoding/binary, encoding/hex, encoding/json, encoding/xml, errors, fmt, github.com/eclipse/paho.mqtt.golang, github.com/tarm/serial, github.com/wendy512/go-iecp5/asdu, github.com/wendy512/iec104/server, io, log, math, net, net/http, net/url, os, regexp, strconv, strings, sync, testing, time
- `protocol/HJ212` (package HJ212, 3 files, 605 lines): imports ISMServer/models, ISMServer/protocol/HJ212/protocol, ISMServer/protocol/common, bytes, context, errors, fmt, io, net, os, strings, sync, time
- `protocol/HJ212/protocol` (package protocol, 11 files, 677 lines): imports bytes, encoding/binary, errors, fmt, os, strconv, strings, sync
- `protocol/MqttBroken` (package MqttBroken, 2 files, 756 lines): imports context, encoding/binary, io, log, net, sync, time
- `protocol/S7` (package S7, 6 files, 1364 lines): imports context, encoding/binary, errors, fmt, github.com/robinson/gos7, math, net, strconv, strings, sync, time
- `protocol/bacnet` (package bacnet, 5 files, 612 lines): imports ISMServer/protocol/common, context, errors, fmt, github.com/chen-Leo/bacnet, github.com/chen-Leo/bacnet/bacip, log, math, net, strconv, sync, time
- `protocol/cjt188` (package cjt188, 4 files, 597 lines): imports ISMServer/models, ISMServer/protocol/cjt188/cjt188pack, ISMServer/protocol/common, bytes, context, errors, fmt, net, strings, sync, time
- `protocol/cjt188/cjt188pack` (package cjt188pack, 18 files, 2337 lines): imports bytes, encoding/binary, errors, fmt, github.com/goburrow/serial, github.com/tarm/serial, go.bug.st/serial, io, math, net, os, strconv, sync, testing, time
- `protocol/comli` (package comli, 9 files, 1497 lines): imports ISMServer/models, ISMServer/protocol/common, context, encoding/binary, errors, fmt, github.com/goburrow/serial, github.com/tarm/serial, go.bug.st/serial, io, net, strconv, strings, sync, time
- `protocol/commFunc` (package commFunc, 2 files, 417 lines): imports fmt, go/ast, go/parser, go/token, io, os, path/filepath, strconv, strings, sync, time
- `protocol/common` (package common, 13 files, 2483 lines): imports ISMServer/config, ISMServer/models, bytes, context, crypto/rand, encoding/binary, encoding/csv, encoding/hex, encoding/json, errors, fmt, github.com/influxdata/influxdb-client-go/v2, github.com/influxdata/influxdb-client-go/v2/api, gorm.io/driver/sqlite, gorm.io/gorm, io, log, net/http, net/url, os, path/filepath, sort, strconv, strings, sync, sync/atomic, testing, time
- `protocol/dlt645` (package dlt645, 7 files, 1365 lines): imports ISMServer/models, ISMServer/protocol/common, bytes, errors, fmt, github.com/zcx1218029121/go645, io, net, os, strconv, strings, sync, time
- `protocol/dnp3` (package dnp3, 3 files, 220 lines): imports ISMServer/models, bytes, context, encoding/json, fmt, log, net, net/http, os, strings, sync, time
- `protocol/ethernetip` (package ethernetip, 4 files, 922 lines): imports ISMServer/models, ISMServer/protocol/common, context, encoding/binary, errors, fmt, net, strconv, strings, sync, time
- `protocol/fins` (package fins, 9 files, 1953 lines): imports ISMServer/models, ISMServer/protocol/common, context, encoding/binary, errors, fmt, io, math, net, strconv, strings, sync, time
- `protocol/gb28281Client` (package gb28281Client, 4 files, 341 lines): imports ISMServer/protocol/gb28281Client/internal/alarm, errors, log, os, sort, strconv, strings, sync, testing, time
- `protocol/gb28281Client/internal/alarm` (package alarm, 3 files, 173 lines): imports encoding/xml, errors, fmt, strconv, strings, sync/atomic, testing, time
- `protocol/gb28281Client/internal/catalog` (package catalog, 1 files, 410 lines): imports ISMServer/protocol/gb28281Client/internal/subscribe, ISMServer/protocol/gb28281Server/sip, context, encoding/xml, strconv, strings, sync
- `protocol/gb28281Client/internal/config` (package config, 1 files, 137 lines): imports encoding/json, errors, os, strings, sync
- `protocol/gb28281Client/internal/diag` (package diag, 2 files, 148 lines): imports encoding/hex, fmt, net, os, path/filepath, strconv, strings, sync
- `protocol/gb28281Client/internal/invite` (package invite, 4 files, 1134 lines): imports errors, fmt, math/rand, strconv, strings, sync, time
- `protocol/gb28281Client/internal/manscdp` (package manscdp, 2 files, 112 lines): imports encoding/xml, errors, strings, testing
- `protocol/gb28281Client/internal/record` (package record, 1 files, 272 lines): imports os, path/filepath, sort, strconv, strings, sync, time
- `protocol/gb28281Client/internal/reg` (package reg, 2 files, 677 lines): imports ISMServer/protocol/gb28281Server/sip, context, crypto/md5, encoding/hex, net, strconv, strings, sync, time
- `protocol/gb28281Client/internal/streams/packet` (package packet, 5 files, 868 lines): imports encoding/binary, errors, math/rand, net, sync, time
- `protocol/gb28281Client/internal/subscribe` (package subscribe, 2 files, 316 lines): imports encoding/xml, strconv, strings, time
- `protocol/gb28281Client/internal/transport` (package transport, 1 files, 152 lines): imports context, errors, fmt, net, os, strings, sync, time
- `protocol/gb28281Client/internal/useragent` (package useragent, 5 files, 532 lines): imports ISMServer/protocol/gb28281Client/internal/subscribe, ISMServer/protocol/gb28281Server/sip, context, encoding/xml, fmt, os, os/signal, strconv, strings, sync, syscall, time
- `protocol/gb28281Server` (package gb28281Server, 7 files, 1381 lines): imports ISMServer/models, ISMServer/protocol/gb28281Server/analysis, ISMServer/protocol/gb28281Server/config, ISMServer/protocol/gb28281Server/media, ISMServer/protocol/gb28281Server/server, ISMServer/protocol/videoanalysis, context, crypto/hmac, crypto/sha256, encoding/hex, encoding/json, encoding/xml, errors, fmt, log, net, net/http, sort, strconv, strings, sync, time
- `protocol/gb28281Server/analysis` (package analysis, 5 files, 1176 lines): imports ISMServer/models, ISMServer/protocol/videoanalysis, context, encoding/json, fmt, os, os/exec, sort, strings, sync, time
- `protocol/gb28281Server/config` (package config, 1 files, 299 lines): imports crypto/md5, encoding/hex, encoding/json, fmt, net, os, path/filepath, strings, sync
- `protocol/gb28281Server/device` (package device, 2 files, 622 lines): imports context, errors, sort, strings, sync, time
- `protocol/gb28281Server/manscdp` (package manscdp, 1 files, 205 lines): imports encoding/xml, errors, strconv, strings
- `protocol/gb28281Server/media` (package media, 14 files, 3207 lines): imports bufio, bytes, crypto/hmac, crypto/sha1, crypto/sha256, encoding/base64, encoding/binary, encoding/hex, errors, fmt, io, math, net, net/http, net/url, os, path/filepath, sort, strconv, strings, sync, time
- `protocol/gb28281Server/record` (package record, 2 files, 746 lines): imports bufio, bytes, encoding/binary, encoding/json, errors, fmt, io, os, path/filepath, sort, strings, sync, time
- `protocol/gb28281Server/server` (package server, 22 files, 3752 lines): imports ISMServer/protocol/gb28281Server/media, ISMServer/protocol/gb28281Server/record, context, crypto/md5, crypto/rand, encoding/binary, encoding/hex, encoding/json, encoding/xml, errors, fmt, io, net, net/http, os, os/exec, path/filepath, sort, strconv, strings, sync, sync/atomic, time
- `protocol/gb28281Server/sip` (package sip, 6 files, 1310 lines): imports bufio, context, crypto/md5, crypto/rand, encoding/hex, errors, fmt, io, log, net, strconv, strings, sync, time
- `protocol/iec104` (package iec104, 8 files, 1937 lines): imports ISMServer/global, ISMServer/models, context, encoding/binary, errors, fmt, github.com/wendy512/iec104/client, github.com/yobol/go-iec104, log, math, net, os, strconv, strings, sync, time
- `protocol/iec61850` (package iec61850, 6 files, 687 lines): imports ISMServer/models, ISMServer/protocol/common, context, errors, fmt, github.com/jifanchn/go-libiec61850/iec61850, io, log, net, strconv, strings, sync, time
- `protocol/lifecycle` (package lifecycle, 1 files, 105 lines): imports sync, time
- `protocol/modbus` (package modbus, 9 files, 2034 lines): imports context, encoding/binary, errors, fmt, github.com/goburrow/serial, github.com/thinkgos/gomodbus/v2, io, log, math, net, os, sort, strconv, sync, time
- `protocol/mqtt` (package mqtt, 4 files, 788 lines): imports ISMServer/models, ISMServer/protocol/common, crypto/tls, encoding/binary, encoding/json, errors, fmt, net, strconv, strings, sync, time
- `protocol/netnode` (package netnode, 5 files, 902 lines): imports context, errors, log, net, net/http, sort, strings, sync, time
- `protocol/opcua` (package opcua, 7 files, 1221 lines): imports context, crypto/rand, crypto/rsa, crypto/x509, crypto/x509/pkix, encoding/binary, encoding/pem, errors, fmt, github.com/awcullen/opcua/ua, github.com/gopcua/opcua, github.com/gopcua/opcua/ua, math, math/big, os, path/filepath, strconv, strings, sync, time
- `protocol/opcuapub` (package opcuapub, 2 files, 1099 lines): imports ISMServer/config, ISMServer/models, ISMServer/protocol/common, crypto/rand, crypto/rsa, crypto/x509, crypto/x509/pkix, encoding/pem, fmt, github.com/awcullen/opcua/server, github.com/awcullen/opcua/ua, gopkg.in/ini.v1, log, math, math/big, net, os, path/filepath, strconv, strings, sync, time
- `protocol/plugs` (package plugs, 6 files, 885 lines): imports ISMServer/protocol/common, archive/zip, bytes, encoding/json, errors, fmt, hash/fnv, io, os, path/filepath, sort, strconv, strings, sync, time
- `protocol/sl651` (package sl651, 6 files, 690 lines): imports ISMServer/models, ISMServer/protocol/common, bytes, crypto/tls, encoding/binary, fmt, net, strconv, strings, sync, time
- `protocol/snmp` (package snmp, 4 files, 1143 lines): imports ISMServer/global, ISMServer/models, context, errors, fmt, net, strconv, strings, sync, time
- `protocol/systemData` (package systemData, 2 files, 81 lines): imports ISMServer/models, ISMServer/protocol/common, strconv, time
- `protocol/transcode` (package transcode, 1 files, 115 lines): imports ISMServer/native, errors, sync
- `protocol/videoServer` (package videoServer, 9 files, 2671 lines): imports ISMServer/models, ISMServer/native, ISMServer/protocol/videoServer/localcamera, ISMServer/protocol/videoanalysis, context, crypto/rand, encoding/binary, encoding/hex, encoding/json, errors, fmt, github.com/deepch/vdk/av, github.com/deepch/vdk/format/rtsp, os, os/exec, path/filepath, runtime, strconv, strings, sync, sync/atomic, testing, time
- `protocol/videoServer/localcamera` (package localcamera, 8 files, 871 lines): imports errors, fmt, log, os, path/filepath, sort, strings, sync, syscall, unsafe
- `protocol/videoanalysis` (package videoanalysis, 13 files, 2595 lines): imports ISMServer/models, ISMServer/native, bytes, errors, image, image/color, image/jpeg, image/png, math, os, path/filepath, runtime, sort, strconv, strings, sync, time
- `protocol/videoanalysis/report` (package report, 1 files, 154 lines): imports encoding/json, os, path/filepath, time
- `protocol/videoanalysis/rknnupload` (package rknnupload, 1 files, 338 lines): imports archive/zip, errors, fmt, gopkg.in/yaml.v3, io, os, path/filepath, strconv, strings
- `protocol/websocket` (package websocket, 6 files, 1019 lines): imports bufio, crypto/sha1, encoding/base64, encoding/binary, errors, io, net, net/http, strings, sync, sync/atomic, time
- `recipe` (package recipe, 10 files, 2130 lines): imports ISMServer/models, bytes, context, crypto/sha256, embed, encoding/hex, encoding/json, errors, fmt, github.com/ivahaev/go-xlsx-templater, github.com/tealeg/xlsx, gorm.io/gorm, hash/crc32, sort, strconv, strings, time
- `redundancy` (package redundancy, 4 files, 571 lines): imports ISMServer/models, ISMServer/runstate, context, fmt, gopkg.in/ini.v1, strings, sync, time
- `reporting` (package reporting, 4 files, 540 lines): imports context, encoding/json, errors, fmt, strings, sync, time
- `reporting/application` (package application, 2 files, 372 lines): imports ISMServer/models, ISMServer/reporting/store, context, encoding/json, errors, fmt, sort, strings, time
- `reporting/data` (package data, 2 files, 538 lines): imports ISMServer/models, ISMServer/protocol/common, context, errors, fmt, gorm.io/gorm, strings, time
- `reporting/external` (package external, 4 files, 994 lines): imports ISMServer/models, bufio, bytes, context, encoding/json, errors, fmt, io, net, net/http, net/url, os, strings, time
- `reporting/partition` (package partition, 1 files, 15 lines): imports 
- `reporting/runtime` (package runtime, 4 files, 2862 lines): imports ISMServer/native, bytes, encoding/csv, fmt, github.com/tealeg/xlsx, html, io, math, regexp, sort, strconv, strings, time
- `reporting/store` (package store, 1 files, 260 lines): imports ISMServer/models, context, errors, fmt, gorm.io/gorm, strings, time
- `repository` (package repository, 5 files, 611 lines): imports ISMServer/models, gorm.io/gorm
- `routers` (package routers, 4 files, 1453 lines): imports ISMServer/controllers, ISMServer/middleware, database/sql, encoding/json, github.com/beego/beego/v2/server/web, github.com/beego/beego/v2/server/web/context, net/http, os, reflect, strings, sync, time
- `runstate` (package runstate, 1 files, 107 lines): imports sync, time
- `security/devicecert` (package devicecert, 2 files, 397 lines): imports crypto/rand, crypto/rsa, crypto/sha256, crypto/x509, crypto/x509/pkix, encoding/hex, encoding/pem, errors, fmt, math/big, math/rand, net, os, path/filepath, runtime, strings, sync, time
- `service` (package service, 9 files, 1658 lines): imports ISMServer/models, ISMServer/protocol/common, ISMServer/repository, encoding/json, errors, fmt, io, net/http, os, path/filepath, reflect, sort, strconv, strings, sync, testing, time
- `task` (package task, 2 files, 186 lines): imports ISMServer/config, ISMServer/flow/manager, ISMServer/protocol, ISMServer/protocol/DataInterface, ISMServer/protocol/common, ISMServer/task/CustomReport, ISMServer/task/DealWithCustomData, ISMServer/task/ISMScript, ISMServer/task/Maintenance, ISMServer/task/RealData, ISMServer/task/RecipeSchedule, ISMServer/task/SyncData, ISMServer/task/SystemConfigFile, ISMServer/task/TaskPlan, ISMServer/task/alarm, ISMServer/task/historydata, ISMServer/task/lifecycle, ISMServer/task/staticData, ISMServer/task/triggerAlarm, context, log, time
- `task/CustomReport` (package CustomReport, 1 files, 725 lines): imports ISMServer/models, ISMServer/task/alarm, encoding/csv, encoding/json, fmt, github.com/jakecoffman/cron, log, os, path/filepath, strings, sync, time
- `task/DealWithCustomData` (package DealWithCustomData, 2 files, 530 lines): imports ISMServer/config, ISMServer/models, ISMServer/native, ISMServer/protocol/common, context, gorm.io/gorm, log, strconv, strings, sync, time
- `task/ISMScript` (package ISMScript, 4 files, 220 lines): imports ISMServer/models, ISMServer/task/ISMScript/func, context, errors, fmt, github.com/mattn/anko/env, github.com/mattn/anko/vm, log, strings, sync, time
- `task/ISMScript/func` (package ismfunc, 3 files, 612 lines): imports ISMServer/models, ISMServer/protocol/common, ISMServer/protocol/videoServer, context, encoding/json, errors, fmt, io, net/http, net/http/httptest, net/url, os, os/exec, path/filepath, reflect, strconv, strings, testing, time
- `task/Maintenance` (package Maintenance, 1 files, 279 lines): imports ISMServer/models, encoding/json, fmt, log, strings, sync, time
- `task/RealData` (package RealData, 2 files, 157 lines): imports ISMServer/config, ISMServer/models, ISMServer/protocol/common, log, strings, time
- `task/RecipeSchedule` (package RecipeSchedule, 2 files, 304 lines): imports ISMServer/models, context, encoding/json, log, strings, sync, testing, time
- `task/SyncData` (package SyncData, 1 files, 94 lines): imports ISMServer/models, log, sync
- `task/SystemConfigFile` (package SystemConfigFile, 1 files, 118 lines): imports ISMServer/config, encoding/json, fmt, log, os, path/filepath, strings
- `task/TaskPlan` (package TaskPlan, 4 files, 787 lines): imports ISMServer/config, ISMServer/models, ISMServer/protocol/common, ISMServer/runstate, ISMServer/task/ISMScript, context, encoding/json, fmt, log, os, os/exec, path/filepath, strconv, strings, sync, testing, time
- `task/alarm` (package alarm, 14 files, 1554 lines): imports ISMServer/config, ISMServer/flow/manager, ISMServer/models, ISMServer/protocol/common, ISMServer/task/ISMScript/func, bytes, context, crypto/hmac, crypto/sha1, crypto/sha256, encoding/base64, encoding/json, errors, fmt, io, log, net, net/http, net/smtp, net/url, os, os/exec, path/filepath, regexp, sort, strconv, strings, sync, testing, time
- `task/historydata` (package historydata, 4 files, 1368 lines): imports ISMServer/config, ISMServer/models, ISMServer/protocol/common, ISMServer/task/lifecycle, context, crypto/md5, database/sql, encoding/hex, errors, fmt, github.com/ClickHouse/clickhouse-go/v2, github.com/taosdata/driver-go/v3/taosRestful, gorm.io/driver/sqlite, gorm.io/gorm, log, net, os, path/filepath, strconv, strings, sync, testing, time
- `task/lifecycle` (package lifecycle, 1 files, 104 lines): imports sync, time
- `task/staticData` (package staticData, 2 files, 144 lines): imports ISMServer/config, ISMServer/models, log, sync, time
- `task/triggerAlarm` (package triggerAlarm, 3 files, 373 lines): imports ISMServer/models, ISMServer/native, context, errors, strconv, strings, sync, testing, time
- `tools/auditscan` (package main, 1 files, 98 lines): imports fmt, go/ast, go/parser, go/token, os, path/filepath, sort, strings
- `utils/SSE` (package SSE, 2 files, 318 lines): imports encoding/json, fmt, net/http, sync, time
- `utils/errmsg` (package errmsg, 1 files, 50 lines): imports 
- `utils/frontendintegrity` (package frontendintegrity, 2 files, 297 lines): imports crypto/md5, encoding/hex, encoding/json, hash, io, net/http, net/http/httptest, os, path, path/filepath, runtime, strings, sync, testing
- `utils/ismtime` (package ismtime, 1 files, 68 lines): imports os, strings, sync, time
- `utils/panicdump` (package panicdump, 1 files, 43 lines): imports fmt, os, path/filepath, runtime, time
- `utils/runtimeevent` (package runtimeevent, 2 files, 420 lines): imports crypto/sha256, database/sql, encoding/hex, encoding/json, fmt, os, strings, sync, time

## 命名审计结论

- nonPascalFile: 0
- legacyFilename: 0
- typoFilename: 0
- singleLetter: 0
- vagueDeclarations: 0
- numberedSynthetic: 0

受保护契约符号来自 ELF 符号基线、beego AddAuto 反射动作、路由表、JSON/gorm 标签与 CGO 导出；相关标识符保留不改名并在 JSON 明细中标注。
完整明细见 `docs/analysis/backend-code-analysis.json`，重命名旧名→新名映射见 `docs/analysis/backend-naming-ledger.json`。
