# Tasks

> 依据来源优先级：① 二进制 pclntab 符号（签名/文件/行号，权威）② `data/db/ism.db` schema（81 表 438 索引）③ `conf/` 配置字段 ④ 前端混淆 bundle 的 API 调用痕迹。
> 所有产物落在新增目录 `ISMServer/`、`frontend-restored/`，**禁止改动**现有 `FcxServer.exe`、`static/`、`conf/`、`data/`、`vendorBin/` 等运行时文件。

# Task List

- [x] Task 1: 构建 pclntab 符号提取工具
  - [ x SubTask 1.1: 在 `ISMServer/tools/pclntab/` 创建 Go 程序，读取 PE 文件，定位 `.rdata`/`.text` 与 `go.buildinfo`，解析出 pclntab 虚拟地址（go1.20+ magic `0xfffffff0`/`0xffffff1b`）
  - [ x SubTask 1.2: 按 go1.20+ pclntab 格式解析 functab / pymable / filetab / cutab，产出 `funcname`、`funcfile`、`funcline`、`cuie` 四张表
  - [ x SubTask 1.3: 解析 `module.PCHeader`/类型元数据，尽量提取参数与返回值类型签名；无法提取时留空并标记 `sigSource: "inferred"`
  - [ x SubTask 1.4: 过滤出 `ISMServer/*` 自有符号，输出 `ISMServer/analysis/symbols.json`（name/pkg/recv/file/line/args/results）
  - [ x SubTask 1.5: 生成 `ISMServer/analysis/package-inventory.json`：按包统计文件数、导出符号数
  - [ x SubTask 1.6: 验证 `symbols.json` 记录数 ≥ 2400，且 controllers/models/protocol/task 四包齐全；非 Go 二进制输入时非零退出并报错

- [x] Task 2: 汇总逆向依据与偏差清单
  - [ x SubTask 2.1: 编写 `ISMServer/analysis/EVIDENCE.md`，列出四类依据的来源、提取命令、用途、置信度分级（二进制确证 / 配置确证 / 推断）
  - [ x SubTask 2.2: 从 `go version -m FcxServer.exe` 导出 386 个 dep 的模块名与版本，剔除 26 个 `replace` 项后写为 `ISMServer/go.mod` 的 `require` 清单草稿（`analysis/deps.txt`）
  - [ x SubTask 2.3: 记录已知偏差：stripped 导致无指令级还原、third_party 私有补丁差异、前端非逐行等价

- [x] Task 3: 建立 Go 模块骨架并跑通依赖解析
  - [ x SubTask 3.1: 创建 `ISMServer/go.mod`（`module ISMServer`、`go 1.26`），不含 `replace`
  - [ x SubTask 3.2: 从 `analysis/deps.txt` 批量 `go get` 上游公开版本，处理无法解析的模块（改用上游等价库或 vendored 占位），记录降级/替换决策到 `EVIDENCE.md`
  - [ x SubTask 3.3: 运行 `go mod tidy`，确保无 `unknown revision`
  - [ x SubTask 3.4: 创建根 `main.go`，含 `func main()`，串起 beego 初始化 → 配置加载 → 数据库迁移 → 协议启动 → 任务调度 → HTTP 监听

- [x] Task 4: 还原 config / global / utils 基础层
  - [ x SubTask 4.1: `config` 包：还原 `app.conf`（dbtype/httpport/mysql*/session*/gzip*/jwtkey/tokenexpirestime/servername/appname/runmode/graceful/recoverpanic/maxmemory/enablemqttbreoken 全键）与 `historyData.conf`、`mqtt.conf`、`opcuaserver.conf`、`systimeconfig.conf`、`ISMNodeConfig.conf`、`ai.conf` 的解析结构体与读取函数
  - [ x SubTask 4.2: `global` 包：还原日志（Info/Warn/Error/GetLogger/GetErrorHandler）与 Prometheus/OpenTelemetry 指标封装（si/sf/ai/af 系列 Counter/Gauge/Histogram/UpDownCounter）、`global.token`、`global.Debug`、`global.instID`
  - [ x SubTask 4.3: `utils` 包：还原 `errmsg`、`ismtime`（timezone）、`panicdump`、`runtimeevent`、`SSE/sseConnManager`、`frontendintegrity` 六个子包
  - [ x SubTask 4.4: `common` 包（203 个符号）：还原实时数据版本化（BeginRealDataEvent/CommitVersionedRealData/CurrentRealDataVersion）、历史数据 LevelDB 容量管理、文件与命令工具、安全正则/危险模式校验
  - [ x SubTask 4.5: 验证 `go build ./config/... ./global/... ./utils/... ./common/...` 通过

- [x] Task 5: 还原 models 层（81 张表）
  - [ x SubTask 5.1: 从 `ism.db` 导出全部 81 表 + 438 索引的完整 DDL 到 `analysis/schema.sql`
  - [ x SubTask 5.2: 按 pclntab 的 `models/*.go` 文件清单（54 个）建立文件骨架，每个结构体字段与列名一一对应，GORM tag 反映类型/NOT NULL/DEFAULT/index
  - [ x SubTask 5.3: 还原 `models/db.go`：SQLite/MySQL 双通路初始化、AutoMigrate、连接池、`dbtype` 分支
  - [ x SubTask 5.4: 还原 `models/user.go`、`systemModel.go`、`projectModel.go`、`projectMenuModel.go`（含 `roles_list`、`project_lists`、`project_user`、`project_menu_config`、`user_api_access_token`）
  - [ x SubTask 5.5: 还原各协议数据模型（modbus/bacnet/comli/cjt188/dlt645/dnp3/ethernetip/fins/hj212/iec104/iec61850/mqtt/opcua/sl651/snmp/sim_s7/virtual_device/rest_ful_data_model）
  - [ x SubTask 5.6: 还原报表与配方模型（report/report_templete/sql_report_templete/report_yearly*/reportQueryScheme/dataRecipe*/customDataModel）
  - [ x SubTask 5.7: 还原告警、维护、视频、GB28181、flow、runtimeLog、systemImage、staticData、systemDataInterface/Templete 等剩余模型
  - [ x SubTask 5.8: 验证：脚本比对 `ism.db` 表名集合与 `models/` 中 `TableName()` 返回值集合，差集为空

- [x] Task 6: 还原 protocol 层（238 文件 / 30+ 协议）
  - [ x SubTask 6.1: 按 pclntab 建立 `protocol/` 目录树与全部文件骨架，保证文件数与包分布（gb28281Server 40、cjt188 17、videoanalysis 13、HJ212 13、videoServer 8、fins 8、DataInterface 8、comli 8、modbus 6、common 6、sl651 5、plugs 5、S7/snmp/opcua/netnode/iec61850/iec104/ethernetip/dlt645/bacnet 各 3 等）对齐
  - [ x SubTask 6.2: 还原 `protocol/common`（common/controlnotice/engineering_value/influx_history/realtime_version/timed_history_encoding）与 `commFunc`、`common.go`
  - [ x SubTask 6.3: 还原串口/TCP 类协议：modbus、dlt645、cjt188（含 cjt188pack 子包）、comli、sl651、hj212
  - [ x SubTask 6.4: 还原以太网类协议：opcua、iec104、iec61850、bacnet、ethernetip、fins、S7、snmp、dnp3、mqtt（含 MqttBroken）
  - [ x SubTask 6.5: 还原 `protocol/DataInterface`：IEC104 / ModbusRTU / ModbusTcp / MqttPush / Url / UrlPush 六类对外接口 + `AllDataInterfaceServer` + `IEC104Debug`
  - [ x SubTask 6.6: 还原视频域：`gb28281Server`（SIP 注册/目录/邀请/级联，对齐 `conf/gb28181Server.json` 全字段）、`gb28281Client`、`videoServer`、`videoanalysis`（含 ffmpeg/onnxruntime 解码与 yolov8n-face 推理）、`transcode`
  - [ x SubTask 6.7: 还原 `websocket`（WSSendOrdered/dispatchFlowRuntimeData）、`netnode`（TCP server/client）、`plugs`、`systemData`、`opcuapub`、`lifecycle`
  - [ x SubTask 6.8: 验证 `go build ./protocol/...` 通过

- [x] Task 7: 还原 task 层（46 后台任务）
  - [ x SubTask 7.1: 建立 `task/` 目录树与 `enter.go` 统一注册入口
  - [ x SubTask 7.2: `task/alarm`：dealWithAlarm / dealWithAlarmLink / dealWithVideoAlarm / SendAlarmNotice / SendSms / SendVoice / SendWeChatMessage / aliyunSms / ihuyiVioc / ding / weChat / gbVideoAlarm
  - [ x SubTask 7.3: `task/historydata`：dealWithHistoryData / history_scan_cursor / replace{ClickHouse,Postgres,TDengine}WriteConnection
  - [ x SubTask 7.4: `task/RealData`、`task/staticData`、`task/SyncData`、`task/DealWithCustomData`、`task/TaskPlan`、`task/RecipeSchedule`、`task/CustomReport`、`task/ISMScript`、`task/Maintenance`、`task/triggerAlarm`、`task/SystemConfigFile`、`task/lifecycle`
  - [ x SubTask 7.5: 验证 `go build ./task/...` 通过

- [x] Task 8: 还原业务扩展层（reporting / flow / recipe / redundancy / security / runstate / license / middleware）
  - [ x SubTask 8.1: `reporting`（14 文件）：application/{publication,template}、data/{dataset,fill}、external/{datasource,influx,sqlquery}、partition、provider、runtime/{query,runtime,workbook}、schema、store/gorm_template
  - [ x SubTask 8.2: `flow`（11 文件）：manager/manager、devicewriter/writer、poc/{engine,data_nodes,data_aggregate,device_input,device_output,advanced_data,advanced_forms,advanced_output,advanced_transform}
  - [ x SubTask 8.3: `recipe`（7 文件）：domain、executor、audit、audit_verify、excel、gorm_repository、openapi
  - [ x SubTask 8.4: `redundancy`（3 文件）：config、manager、provider（对齐 `redundancy_heartbeat` 表）
  - [ x SubTask 8.5: `security/devicecert`、`runstate`、`license`、`middleware/{jwt,queue}`
  - [ x SubTask 8.6: 验证各包 `go build` 通过

- [x] Task 9: 还原 controllers 层（72 控制器）与 routers
  - [ x SubTask 9.1: 按 pclntab 建立 `controllers/` 全部 72 个文件骨架，函数签名取自 symbols.json
  - [ x SubTask 9.2: 认证与权限：`userCtl`、`role_menu_permission`、`device_permission`、`authLicense`、`projectMenuCtl`
  - [ x SubTask 9.3: 项目与系统：`projectCtl`、`projectHistory`、`projectPackage`、`projectRuntime`、`system`、`system.go`、`SystemParamsCtl`、`journalCtl`、`staticDataCtl`、`dbOpt`、`default.go`
  - [ x SubTask 9.4: 设备与协议控制器：snmpDeviceModelCtl、modbusDeviceModelCtl、OpcuaCtl、iec104Ctl、iec104DataPushCtl、IEC61850Ctl、BacnetCtl、cjt188DeviceCtl、dlt645DeviceCtl、HJ212Ctl、sl651Ctl、FinsCtl、EthernetIPCtl、SimS7Ctl、MqttCtl、VirtualDeviceCtl、deviceLibraryCtl、displayModelCtl、DeviceRestFul、SystemDataInterface、SystemDataTemplete
  - [ x SubTask 9.5: 数据接口推送控制器：`ModbusDataPushCtl`、`SystemDataInterface`
  - [ x SubTask 9.6: 告警与维护：`alarmCtl`、`alarmNoticeCtl`、`maintenanceCtl`、`videoAlarmModel` 相关
  - [ x SubTask 9.7: 报表与配方：`customReportCtl`、`customReportRuntimeCtl`、`reportingAlarm`、`reportTempleteCtl`、`sqlReportTempleteCtl`、`dataRecipeCtl`、`CustomData`
  - [ x SubTask 9.8: 视频与 GB28181：`videoCtl`、`videoAnalysisCtl`、`videoAnalysisRknn`、`systemImageCtl`、`gb28181ServerCtl`、`gb28181ChannelAnalysisCtl`
  - [ x SubTask 9.9: AI 域：`aiConfig`、`aiGenCtl`、`aiHelpCtl`、`aiModels`、`aiReportCtl`、`aiQualityScorer`、`aiTemplateLoader`、`aiTemplateMatcher`、`aihelpprompt/index`
  - [ x SubTask 9.10: 其他：`ISMNetwork`、`ISMScripts`、`taskPlanCtl`、`flowCtl`、`pluginCtl`、`memdbCtl`、`SSEControl`、`webComponentCtl`、`redundancyCtl`
  - [ x SubTask 9.11: `routers/router.go` + `routers/api_permission.go`：注册全部路由，挂载 JWT 与 `checkRoleAPIPermission`/`checkUserProjectAccess`
  - [ x SubTask 9.12: 验证 `go build ./...` 在 `ISMServer/` 下全量通过

- [x] Task 10: 前端工程骨架还原
  - [ x SubTask 10.1: 从 150 个混淆 chunk 提取 axios 请求路径与 HTTP 方法，汇总为 `frontend-restored/analysis/api-calls.json`
  - [ x SubTask 10.2: 提取 Vue Router 路由表与组件 chunk 映射，与 `conf/MenuConfig.json`、`conf/router/{UserMenuConfig,OptMenuConfig}.json` 交叉核对
  - [ x SubTask 10.3: 生成 `frontend-restored/package.json`、`vue.config.js`、`src/main.js`、`src/App.vue`
  - [ x SubTask 10.4: 生成 `src/router/index.js`（覆盖 MenuConfig 全部 router 名）与 `src/store/` 结构
  - [ x SubTask 10.5: 按业务域生成 `src/api/*.js`，与 72 控制器一一对应
  - [ x SubTask 10.6: 按路由生成 `src/views/` 页面骨架（`.vue` 文件，含 template 结构与 data/methods 声明）
  - [ x SubTask 10.7: 验证：前端 API 路径集合 ⊆ 后端 `routers/router.go` 注册集合

- [x] Task 11: 全量验证与交付确认
  - [ x SubTask 11.1: `cd ISMServer && go build ./...` 退出码 0
  - [ x SubTask 11.2: `go vet ./...` 无致命错误（记录可接受的告警）
  - [ x SubTask 11.3: 脚本核对：`models` 表名集合 == `ism.db` 表名集合
  - [ x SubTask 11.4: 脚本核对：`.go` 文件数 ≥ 459，四大包文件量级同阶
  - [ x SubTask 11.5: `git status --short` 确认仅新增目录，零改动现有运行时文件
  - [ x SubTask 11.6: 更新 `EVIDENCE.md` 的偏差与未覆盖清单

# Task Dependencies

- Task 2 依赖 Task 1（需要 symbols.json 与 deps 清单）
- Task 3 依赖 Task 2（需要 deps.txt 与 go.mod 草稿）
- Task 4 依赖 Task 3（需要 go.mod 与 main.go 骨架）
- Task 5 依赖 Task 4（models 依赖 config/global/common）
- Task 6 依赖 Task 5（protocol 依赖 models 与 common）
- Task 7 依赖 Task 5、Task 6（task 依赖 models 与 protocol）
- Task 8 依赖 Task 5（reporting/flow/recipe 依赖 models）；**可与 Task 6、Task 7 并行**
- Task 9 依赖 Task 4、Task 5、Task 6、Task 7、Task 8（controllers 依赖全部下层）
- Task 10 依赖 Task 9.11（需要后端路由表做交叉核对）；SubTask 10.1–10.2 可与 Task 4–9 **并行**
- Task 11 依赖 Task 9、Task 10