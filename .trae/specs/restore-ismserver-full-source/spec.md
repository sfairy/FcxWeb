# ISMServer 全量源码逆向还原 Spec

## Why

当前工作区 `FcxWeb` 只包含**运行时产物**（stripped 的 Windows Go 二进制 `FcxServer.exe`、Vue 打包产物 `static/`、配置文件、SQLite 数据库），**完全没有源码**：无 `go.mod`、无任何 `.go` 业务文件、无前端工程（无 `package.json` / `.vue`）。git 历史中也从未提交过源码（`git log --all --name-only` 仅出现 `sys_script/demo.go`）。

这意味着该工业物联网平台（ISM / ISMServer，含 30+ 工业协议采集、81 张表的业务域、AI 生成与报表引擎）的业务逻辑资产**只存在于一个不可读的 155MB 二进制中**，无法维护、无法排障、无法二次开发。

本次任务通过逆向工程，将其还原为一套**可通过 `go build` 编译的完整 Go 模块骨架 + 逐文件逐函数的业务实现**，使全部业务功能与逻辑以可读、可维护的源码形态重现。

## 已勘察事实（作为还原依据的基线）

| 维度 | 结论 |
|---|---|
| 二进制 | `FcxServer.exe`，PE32+ x86-64 Windows，Go 1.26.3，模块名 `ISMServer`，**已 stripped**（`go tool nm` 返回 `no symbols`，符号仅存在于 pclntab 与字符串常量区） |
| 自有代码规模 | 从 pclntab/字符串区提取到 **459 个 `ISMServer/...go` 文件路径**；自有包导出符号 **2413 个** |
| 包分布 | protocol 238 / controllers 72 / models 54 / task 46 / reporting 14 / flow 11 / utils 7 / recipe 7 / redundancy 3 / routers 2 / middleware 2 / security 1 / runstate 1 / license 1 |
| 第三方依赖 | `go version -m` 显示 **386 个 dep**，其中 26 个 `replace` 指向本地 `./third_party/*` 与 `./dmgorm2`（源码同样缺失） |
| 数据层 | `data/db/ism.db`（SQLite 3.42）**81 张表 + 438 个索引**，GORM 风格（`created_at`/`updated_at`/`deleted_at` 软删除 + `idx_<table>_<col>` 命名）；`app.conf` 中 `dbtype=1`、`mysqlport=3308`、`mysqldbname=ism` → 支持 SQLite/MySQL 双通路 |
| 多时序库 | 二进制含 ClickHouse / InfluxDB v2 / TDengine / PostgreSQL 写连接替换逻辑（`task/historydata.replace*WriteConnection.go`） |
| 前端 | Vue 2 webpack 产物：`static/js` 150 个 chunk **全部经 javascript-obfuscator 混淆**（`_0x` 标识符 + 字符串数组解密）；另有 amis 142M、luckysheet、jessibuca、three.js(ism3d) 等成品库；`conf/integrity.json` 记录 307 个文件的 md5 |
| 配置 | `conf/` 下 20+ 配置：`app.conf`、`MenuConfig.json`、`gb28181Server.json`、`opcuaserver.conf`、`historyData.conf`、`mqtt.conf`、`ai.conf`、`videoConfig.json`、`ISMNodeConfig.conf`、`MonibucaServer.yaml` |
| 环境 | 本机 Go 1.27.5 darwin/arm64 可用；无 ghidra/radare2；`/usr/local/go/src/runtime/symtab.go` 可用于编写 pclntab 解析器 |

## What Changes

- **新增** `ISMServer/` Go 模块（工作区根目录下独立目录，不改动现有运行时产物）：
  - `go.mod` / `go.sum`：模块名 `ISMServer`，Go 1.26，`require` 全部 386 个第三方依赖的**上游公开版本**
  - **不含** `replace` 指令：26 个 `./third_party/*` 与 `./dmgorm2` 依赖全部改为上游公开版本（见 Impact 的偏差说明）
  - 按 pclntab 提取的真实路径还原 459 个 `.go` 文件的目录树（`controllers/`、`models/`、`protocol/`、`task/`、`reporting/`、`flow/`、`recipe/`、`redundancy/`、`utils/`、`routers/`、`middleware/`、`security/`、`runstate/`、`license/`、根 `main.go`）
  - 每个文件的包声明、import、类型定义、函数签名**由 pclntab 真实符号还原**（函数名、参数个数与类型、receiver、行号）
  - 函数体按「配置驱动 → 数据模型 → 符号语义 → 前端 API 契约」四级依据逐函数实现完整业务逻辑
- **新增** `pclntab/` 逆向工具（一次性还原辅助，位于 `ISMServer/tools/`，不参与 `go build ./...` 主目标）：
  - 解析 PE → ELF section → Go pclntab（go1.20+ 格式），导出 `函数名 / 文件 / 起止 PC / 行号 / 参数与返回值签名` 清单
- **新增** `frontend-restored/` 前端工程骨架（Vue 2）：
  - 从 150 个混淆 chunk 提取 Vue Router 路由表、页面组件树、Vuex store 结构、axios API 调用清单
  - 还原 `src/router/`、`src/views/`、`src/store/`、`src/api/` 目录与文件；组件模板与逻辑按路由/组件名 + `conf/MenuConfig.json` + `conf/router/*.json` 重建
  - **不做**逐行反混淆；amis / luckysheet / jessibuca / three.js 等成品库保持现有产物不动
- **不改动**任何现有文件：`FcxServer.exe`、`static/`、`conf/`、`data/`、`vendorBin/`、`.gitignore` 等全部保持原状（工作区当前有大量用户未提交改动，禁止回滚）

## Impact

- **Affected specs**: 无既有 spec（`.trae/specs/` 此前为空）
- **Affected code**:
  - 新增 `ISMServer/`（后端还原产物，约 459 个 `.go` 文件）
  - 新增 `ISMServer/tools/pclntab/`（逆向解析工具）
  - 新增 `frontend-restored/`（前端骨架）
  - **零改动**现有运行时文件
- **已知偏差（必须显式记录，不可假装 1:1）**：
  1. 二进制已 stripped，**字节级/指令级 1:1 还原不可能**；交付物为「签名真实 + 逻辑完整 + 可编译」的等价实现
  2. 26 个 `replace` 本地模块改用上游公开版本后，若原 `third_party` 曾打私有补丁（如 `xorm`、`rulego-components-iot`、`gopsutil`），对应行为可能与原实现有差异
  3. 前端组件为结构还原，不保证与原混淆产物逐行等价
- **验收基准**：`cd ISMServer && go build ./...` 通过；`go vet ./...` 无致命错误

## ADDED Requirements

### Requirement: pclntab 符号提取工具

系统 SHALL 提供一个 Go 程序，从 `FcxServer.exe` 中解析出 pclntab，导出全部自有函数签名清单，作为源码骨架的权威来源。

#### Scenario: 成功提取符号清单

- **WHEN** 运行 `go run ./tools/pclntab -bin ../FcxServer.exe -out ../analysis/symbols.json`
- **THEN** 生成 `symbols.json`，每条记录含 `name`、`pkg`、`recv`、`file`、`line`、`args`、`results`
- **AND** 记录总数 ≥ 2400（与已勘察的 2413 个自有符号量级一致）
- **AND** `ISMServer/controllers`、`ISMServer/models`、`ISMServer/protocol`、`ISMServer/task` 四个包各有记录

#### Scenario: 无法解析时明确报错

- **WHEN** 输入文件不是含 pclntab 的 Go 二进制
- **THEN** 程序以非零码退出并输出可诊断的错误信息，不产出半成品 JSON

### Requirement: 逆向依据文档

系统 SHALL 为每个还原产物记录其推断依据与置信度，使读者能判断哪些是二进制事实、哪些是工程推断。

#### Scenario: 依据清单可查

- **WHEN** 查看 `ISMServer/analysis/EVIDENCE.md`
- **THEN** 文档列出四类依据的来源与用途：pclntab 符号、`ism.db` schema、`conf/` 配置、前端 API 调用痕迹
- **AND** 标注每项结论属于「二进制确证」「配置确证」还是「推断」

### Requirement: Go 模块骨架与依赖

系统 SHALL 生成可通过 `go build ./...` 编译的 Go 模块。

#### Scenario: 编译通过

- **WHEN** 在 `ISMServer/` 下执行 `go build ./...`
- **THEN** 命令退出码为 0，无编译错误
- **AND** `go.mod` 模块名为 `ISMServer`，且不含任何 `replace` 指令

#### Scenario: 依赖版本可用

- **WHEN** 执行 `go mod tidy`
- **THEN** 所有 `require` 条目均能从上公共模块代理解析，无 `unknown revision` 错误

### Requirement: 目录树还原

系统 SHALL 按 pclntab 中的真实文件路径还原完整目录结构。

#### Scenario: 文件数与包分布对齐

- **WHEN** 统计 `ISMServer/` 下 `.go` 文件数
- **THEN** 数量 ≥ 459，且 `protocol/`、`controllers/`、`models/`、`task/` 四个目录的文件量级与勘察结果（238 / 72 / 54 / 46）同阶
- **AND** 每个文件的第一行为其所属包的 `package` 声明，与 pclntab 记录的包路径一致

#### Scenario: 根包与入口存在

- **WHEN** 查看 `ISMServer/` 根目录
- **THEN** 存在 `main.go`，含 `func main()`，并调用 beego 初始化与协议启动入口

### Requirement: 数据模型层还原

系统 SHALL 从 `ism.db` 的 81 张表 schema 还原 `models/` 层结构体。

#### Scenario: 结构体与表一一对应

- **WHEN** 检查 `models/` 下与 81 张表对应的模型文件
- **THEN** 每个结构体字段名与表列名一一对应，GORM tag 反映真实类型、`NOT NULL`、`DEFAULT` 值
- **AND** 含 `deleted_at` 的表对应结构体内嵌 GORM 软删除字段
- **AND** 表索引（438 个 `idx_*`）在结构体 tag 中体现为 `index`

#### Scenario: 表名映射正确

- **WHEN** 检查任一模型
- **THEN** 其 `TableName()` 返回值等于 `ism.db` 中的真实表名（如 `DevicesModel` → `devices_model`）

### Requirement: 协议采集层还原

系统 SHALL 还原 30+ 工业协议的采集、编解码与转发逻辑。

#### Scenario: 协议包齐备

- **WHEN** 列出 `protocol/` 子目录
- **THEN** 至少包含勘察确认的：modbus、opcua、iec104、iec61850、bacnet、dlt645、cjt188、hj212、sl651、fins、ethernetip、S7、snmp、dnp3、mqtt、comli、gb28281Server、gb28281Client、videoServer、videoanalysis、DataInterface、netnode、websocket、transcode、plugs
- **AND** 每个协议包内含采集启动函数、协议编解码、点位轮询线程三类实现

#### Scenario: 数据接口层贯通

- **WHEN** 检查 `protocol/DataInterface/`
- **THEN** 存在 IEC104 / ModbusRTU / ModbusTcp / MqttPush / Url / UrlPush 六类对外数据接口，与二进制中 `DataInterface.*Start.go` 清单一致

### Requirement: 控制器与路由还原

系统 SHALL 还原 72 个控制器与完整路由表。

#### Scenario: 路由覆盖控制器

- **WHEN** 检查 `routers/router.go`
- **THEN** 其中注册的路由数量与 `controllers/` 中导出的 handler 数量同阶
- **AND** 路由前缀风格与 `conf/MenuConfig.json`、`conf/router/UserMenuConfig.json` 中的资源命名一致

#### Scenario: 前端 API 契约可核对

- **WHEN** 对比 `frontend-restored/src/api/` 中的调用路径与 `routers/router.go` 的注册路径
- **THEN** 前端调用的路径在后端路由表中均有对应注册项

#### Scenario: 权限中间件生效

- **WHEN** 检查路由注册流程
- **THEN** `middleware/jwt.go` 的 JWT 鉴权与 `routers/api_permission.go` 的 `checkRoleAPIPermission` / `checkUserProjectAccess` 被挂载到业务路由上

### Requirement: 后台任务与调度还原

系统 SHALL 还原 46 个后台任务模块。

#### Scenario: 任务模块齐备

- **WHEN** 列出 `task/` 子目录
- **THEN** 至少包含勘察确认的：alarm、CustomReport、DealWithCustomData、historydata、ISMScript、RealData、Maintenance、RecipeSchedule、staticData、SyncData、SystemConfigFile、TaskPlan、triggerAlarm、lifecycle、enter
- **AND** 每个任务模块提供可被 `task/enter.go` 统一注册的启动函数

#### Scenario: 告警链路完整

- **WHEN** 检查 `task/alarm/`
- **THEN** 包含告警处理、通知分发（短信/语音/邮件/微信/钉钉/脚本）、屏蔽、联动、视频告警六类实现，与 `alarm_notice` / `alarm_trigger` / `alarm_shield` 表结构呼应

### Requirement: 报表与 AI 能力还原

系统 SHALL 还原自定义报表引擎、数据配方与 AI 生成能力。

#### Scenario: 报表引擎分层

- **WHEN** 检查 `reporting/`
- **THEN** 存在 application / data / external / partition / runtime / store 六个子包，与二进制路径一致
- **AND** `custom_report_template`、`custom_report_template_version`、`custom_report_run` 等表有对应模型与运行时实现

#### Scenario: AI 控制器齐备

- **WHEN** 检查 `controllers/` 中 AI 相关文件
- **THEN** 至少包含 aiConfig、aiGenCtl、aiHelpCtl、aiModels、aiReportCtl、aiQualityScorer、aiTemplateLoader、aiTemplateMatcher、aihelpprompt
- **AND** 其读取 `conf/ai.conf` 与 `conf/skill/*.md` 的逻辑与配置字段名一致

### Requirement: 配置与运行时一致性

系统 SHALL 使还原代码与实际 `conf/` 配置字段完全对齐。

#### Scenario: 配置字段无遗漏

- **WHEN** 对比 `conf/app.conf` 的键与 `config` 包中的读取代码
- **THEN** `dbtype`、`httpport`、`mysql*`、`session*`、`gzip*`、`jwtkey`、`tokenexpirestime`、`servername`、`appname`、`runmode`、`graceful`、`recoverpanic`、`maxmemory`、`enablemqttbreoken` 等全部键均被读取

#### Scenario: 协议配置对齐

- **WHEN** 对比 `conf/gb28181Server.json` 的字段与 GB28181 配置解析代码
- **THEN** `sipIp`、`sipPort`、`serverId`、`realm`、`mediaPortStart`、`mediaPortEnd`、`inviteMode`、`registerExpire`、`keepaliveFactor`、`cascade.*` 全部字段均被解析

### Requirement: 前端工程骨架还原

系统 SHALL 从混淆 bundle 中提取并还原前端路由与页面结构。

#### Scenario: 路由表还原

- **WHEN** 检查 `frontend-restored/src/router/`
- **THEN** 路由条目覆盖 `conf/MenuConfig.json` 中列出的全部 `router` 名（dashboard、DataWarehouse、DeviceLibraryConfig、DeviceModel 及其子项等）
- **AND** 组件懒加载路径与 `static/js/chunk-*.js` 的 chunk 划分同阶

#### Scenario: API 层齐备

- **WHEN** 检查 `frontend-restored/src/api/`
- **THEN** 按业务域拆分的 API 模块与 72 个控制器对应
- **AND** 每个 API 函数含请求方法、路径、参数结构

#### Scenario: 成品库不被改动

- **WHEN** 检查 `static/amis`、`static/luckysheet`、`static/jessibuca`、`static/ism3d`
- **THEN** 目录内容与任务开始前一致，未被修改或删除

### Requirement: 现有产物零改动

系统 SHALL 保证现有运行时文件不被修改、删除或回滚。

#### Scenario: 运行时文件完好

- **WHEN** 任务结束后执行 `git status --short`
- **THEN** 除新增的 `ISMServer/`、`frontend-restored/`、`.trae/specs/` 外，不存在因本任务产生的对 `FcxServer.exe`、`static/`、`conf/`、`data/`、`vendorBin/`、`views/`、`logs/`、`record/` 的改动

## MODIFIED Requirements

无。本任务为纯新增还原，不修改任何既有行为。

## REMOVED Requirements

无。不删除任何既有文件。