# Checklist

## 一、逆向工具与依据

- [ ] `ISMServer/tools/pclntab/` 存在可运行的 Go 程序，能从 `FcxServer.exe` 解析出 pclntab
- [ ] `ISMServer/analysis/symbols.json` 已生成，记录数 ≥ 2400，每条含 name/pkg/recv/file/line
- [ ] `symbols.json` 中 `ISMServer/controllers`、`ISMServer/models`、`ISMServer/protocol`、`ISMServer/task` 四包均有记录
- [ ] pclntab 工具对非 Go 二进制输入时以非零码退出并输出可诊断错误，不产出半成品 JSON
- [ ] `ISMServer/analysis/EVIDENCE.md` 已生成，含四类依据（pclntab / ism.db schema / conf 配置 / 前端 API 痕迹）的来源、提取命令、用途
- [ ] `EVIDENCE.md` 对每项结论标注置信度：二进制确证 / 配置确证 / 推断
- [ ] `EVIDENCE.md` 显式记录三项偏差：stripped 无指令级还原、26 个 third_party 改用上游公开版本的私有补丁差异、前端非逐行等价
- [ ] `EVIDENCE.md` 含未覆盖清单（哪些函数仅有签名、哪些逻辑为推断实现）

## 二、Go 模块骨架

- [ ] `ISMServer/go.mod` 存在，`module ISMServer`，`go 1.26`
- [ ] `go.mod` 中**不含任何 `replace` 指令**
- [ ] `go mod tidy` 执行成功，无 `unknown revision` 错误
- [ ] `analysis/deps.txt` 含 386 个 dep 的原始模块名与版本清单
- [ ] 26 个原 `replace` 项（`./third_party/*`、`./dmgorm2`）的替代方案已逐条记录在 `EVIDENCE.md`
- [ ] 根 `main.go` 存在且含 `func main()`

## 三、目录树与文件还原

- [ ] `ISMServer/` 下 `.go` 文件总数 ≥ 459
- [ ] `protocol/` 文件量级与勘察值 238 同阶（≥ 200）
- [ ] `controllers/` 文件量级与勘察值 72 同阶（≥ 65）
- [ ] `models/` 文件量级与勘察值 54 同阶（≥ 48）
- [ ] `task/` 文件量级与勘察值 46 同阶（≥ 40）
- [ ] 每个 `.go` 文件首行为 `package` 声明，且与 pclntab 记录的包路径一致
- [ ] 存在 `main.go`、`config/`、`global/`、`common/`、`utils/`、`models/`、`protocol/`、`task/`、`controllers/`、`routers/`、`middleware/`、`reporting/`、`flow/`、`recipe/`、`redundancy/`、`security/`、`runstate/`、`license/` 目录

## 四、基础层（config / global / utils / common）

- [ ] `config` 包读取 `conf/app.conf` 全部键：dbtype、copyrequestbody、mysqlport、mysqlpwd、mysqldbname、mysqlhost、mysqluser、customdatadealwithdelaytime、sessionon、sessionproviderconfig、graceful、sessiongcmaxlifetime、staticdatadealwithdelaytime、httpport、tokenexpirestime、servername、recoverpanic、jwtkey、staticextensionstogzip、StaticCacheFileSize、EnableGzip、gzipCompressLevel、EnableErrorsShow、gzipMinLength、includedMethods、CheckMachineCodeType、AutoOpenUrl、maxmemory、enablemqttbreoken、runmode、appname、sessionprovider、sessionsookielifetime、sessionname、directoryindex
- [ ] `config` 包解析 `historyData.conf`、`mqtt.conf`、`opcuaserver.conf`、`systimeconfig.conf`、`ISMNodeConfig.conf`、`ai.conf`、`videoConfig.json`、`gb28181Server.json`、`MonibucaServer.yaml`
- [ ] `global` 包含日志封装（Info/Warn/Error/GetLogger/GetErrorHandler）
- [ ] `global` 包含 Prometheus/OTel 指标封装（si/sf/ai/af 系列 Counter、Gauge、Histogram、UpDownCounter）
- [ ] `utils` 含 errmsg、ismtime、panicdump、runtimeevent、SSE/sseConnManager、frontendintegrity 六个子包
- [ ] `common` 包还原实时数据版本化 API：BeginRealDataEvent、BeginRealDataEventAt、BeginRealDataOffline、BeginRealDataRead、CommitVersionedRealData、CurrentRealDataVersion、commitRealDataObservation
- [ ] `common` 包还原历史数据 LevelDB 容量管理：checkHistoryLevelDBCapacity、configureHistoryLevelDBCapacity、closeSaveHistoryDataLevelDB
- [ ] `go build ./config/... ./global/... ./utils/... ./common/...` 通过

## 五、models 层（81 张表）

- [ ] `analysis/schema.sql` 含 `ism.db` 全部 81 表的完整 DDL 与 438 个索引
- [ ] `models/` 中每个结构体字段与对应表的列名一一对应
- [ ] GORM tag 正确反映列类型、`NOT NULL`、`DEFAULT` 值
- [ ] 含 `deleted_at` 列的表，其模型使用 GORM 软删除字段
- [ ] 438 个 `idx_*` 索引在模型 tag 中体现为 `index`
- [ ] 每个模型的 `TableName()` 返回值等于 `ism.db` 真实表名
- [ ] 脚本核对：`ism.db` 表名集合 == `models/` 中 `TableName()` 集合，差集为空
- [ ] `models/db.go` 支持 SQLite/MySQL 双通路，按 `dbtype` 分支，含连接池与 AutoMigrate
- [ ] 81 张表全覆盖：alarm_notice、alarm_trigger、bacnet/cjt188/comli/dlt645/dnp3/ethernetip/fins/hj212/iec104/iec104_data_push/iec61850/modbus/mqtt/opcua/sl651/snmp/sim_s7/virtual_device 系列 *_devices_data_model、custom_data、custom_report_*（8 表）、data_recipe_*（6 表）、devices_alarm_list、devices_history_data_list、devices_model、devices_support_list、display_model_layer、display_models、display_models_user_list、flow_definition、gb28181_*（4 表）、ism_script、maintenance_*（6 表）、modbus_devices_register_group、modbus_tcp_data_push_model、monitor_list、out_connect_list、project_lists、project_menu_config、project_user、project_video_list、redundancy_heartbeat、report_query_scheme、report_templete、rest_ful_data_model、roles_list、runtime_log_event、sql_report_templete、static_data、system_data_interface、system_data_model、system_data_templete、system_imge、system_journal、task_plan_list、user、user_api_access_token、video_alarm_records、device_real_data
- [ ] `go build ./models/...` 通过

## 六、protocol 层（30+ 协议）

- [ ] `protocol/` 子目录含：modbus、opcua、opcua 的 opcuapub、iec104、iec61850、bacnet、dlt645、cjt188（含 cjt188pack 子包）、hj212、sl651、fins、ethernetip、S7、snmp、dnp3、mqtt（含 MqttBroken）、comli、gb28281Server、gb28281Client、videoServer、videoanalysis、DataInterface、netnode、websocket、transcode、plugs、systemData、common、commFunc
- [ ] 每个协议包含采集启动函数（`*GatherStart`）、协议编解码、点位轮询线程（`*Pthread`）三类实现
- [ ] `protocol/DataInterface` 含 IEC104Interface、ModbusRTUInterface、ModbusTcpInterface、MqttPushInterface、urlInterface、urlPushInterface、AllDataInterfaceServer、IEC104Debug
- [ ] `protocol/common` 含 common、controlnotice、engineering_value、influx_history、realtime_version、timed_history_encoding
- [ ] `gb28281Server` 解析 `conf/gb28181Server.json` 全字段：enable、sipIp、sipPort、serverId、realm、username、password、mediaIp、mediaPortStart、mediaPortEnd、inviteMode、registerExpire、keepaliveFactor、recordEnable、recordPath、httpFlvPrefix、cascade.{enable,name,manufacturer,parentId,parentIp,parentPort,serverId,realm,username,password,catalogCycle}
- [ ] `videoanalysis` 含 ffmpeg 解码与 onnxruntime 推理路径（对齐 `vendorBin/libonnxruntime*.so`、`onnxruntime.dll`、`yolomodels/yolov8n-face.onnx`）
- [ ] `go build ./protocol/...` 通过

## 七、task 层（46 后台任务）

- [ ] `task/enter.go` 提供统一注册入口
- [ ] `task/` 子目录含：alarm、CustomReport、DealWithCustomData、historydata、ISMScript、RealData、Maintenance、RecipeSchedule、staticData、SyncData、SystemConfigFile、TaskPlan、triggerAlarm、lifecycle
- [ ] `task/alarm` 含 dealWithAlarm、dealWithAlarmLink、dealWithVideoAlarm、SendAlarmNotice、SendSms、SendVoice、SendWeChatMessage、aliyunSms、ihuyiVioc、ding、weChat、gbVideoAlarm
- [ ] `task/historydata` 含 dealWithHistoryData、history_scan_cursor、replaceClickHouseWriteConnection、replacePostgresWriteConnection、replaceTDengineWriteConnection
- [ ] `task/ISMScript` 含 execScript、ISMScript、ISMScriptMailPthread、StartSysScript、func.setDeviceData、func.deviceData、func.ISMGoAppPage、func.ISMSpeeker
- [ ] 告警链路与 `alarm_notice` / `alarm_trigger` 表结构呼应
- [ ] `go build ./task/...` 通过

## 八、业务扩展层

- [ ] `reporting` 含 application/{publication,template}、data/{dataset,fill}、external/{datasource,influx,sqlquery}、partition、provider、runtime/{query,runtime,workbook}、schema、store/gorm_template 共 14 文件
- [ ] `flow` 含 manager/manager、devicewriter/writer、poc/{engine,data_nodes,data_aggregate,device_input,device_output,advanced_data,advanced_forms,advanced_output,advanced_transform} 共 11 文件
- [ ] `recipe` 含 domain、executor、audit、audit_verify、excel、gorm_repository、openapi 共 7 文件
- [ ] `redundancy` 含 config、manager、provider，并对接 `redundancy_heartbeat` 表
- [ ] `middleware/jwt.go` 与 `middleware/queue.go` 存在
- [ ] `security/devicecert`、`runstate`、`license` 存在
- [ ] `go build ./reporting/... ./flow/... ./recipe/... ./redundancy/... ./middleware/... ./security/... ./runstate/... ./license/...` 通过

## 九、controllers 与 routers

- [ ] `controllers/` 文件数 ≥ 65，含 pclntab 清单中的全部文件名
- [ ] 认证与权限控制器齐备：userCtl、role_menu_permission、device_permission、authLicense、projectMenuCtl
- [ ] 项目与系统控制器齐备：projectCtl、projectHistory、projectPackage、projectRuntime、system、SystemParamsCtl、journalCtl、staticDataCtl、dbOpt、default
- [ ] 协议控制器齐备：snmpDeviceModelCtl、modbusDeviceModelCtl、OpcuaCtl、iec104Ctl、iec104DataPushCtl、IEC61850Ctl、BacnetCtl、cjt188DeviceCtl、dlt645DeviceCtl、HJ212Ctl、sl651Ctl、FinsCtl、EthernetIPCtl、SimS7Ctl、MqttCtl、VirtualDeviceCtl、deviceLibraryCtl、displayModelCtl、DeviceRestFul、SystemDataInterface、SystemDataTemplete
- [ ] 告警与维护控制器齐备：alarmCtl、alarmNoticeCtl、maintenanceCtl
- [ ] 报表与配方控制器齐备：customReportCtl、customReportRuntimeCtl、reportingAlarm、reportTempleteCtl、sqlReportTempleteCtl、dataRecipeCtl、CustomData
- [ ] 视频控制器齐备：videoCtl、videoAnalysisCtl、videoAnalysisRknn、systemImageCtl、gb28181ServerCtl、gb28181ChannelAnalysisCtl
- [ ] AI 控制器齐备：aiConfig、aiGenCtl、aiHelpCtl、aiModels、aiReportCtl、aiQualityScorer、aiTemplateLoader、aiTemplateMatcher、aihelpprompt/index
- [ ] 其他控制器齐备：ISMNetwork、ISMScripts、taskPlanCtl、flowCtl、pluginCtl、memdbCtl、SSEControl、webComponentCtl、redundancyCtl、ModbusDataPushCtl
- [ ] AI 控制器读取 `conf/ai.conf` 字段（enabled、baseurl、apikey、model、models、timeoutseconds、helppromptbudget、mcpenabled、mcpurl、mcptoolname、mcptoolargs、mcpapikey）与 `conf/skill/*.md`
- [ ] `routers/router.go` 注册全部控制器路由
- [ ] `routers/api_permission.go` 含 checkRoleAPIPermission、checkUserProjectAccess、getAPIPermission、inferOperationFromPath
- [ ] JWT 鉴权中间件与权限检查挂载到业务路由
- [ ] `go build ./...` 在 `ISMServer/` 下退出码 0

## 十、前端工程骨架

- [ ] `frontend-restored/analysis/api-calls.json` 已生成，含从混淆 chunk 提取的请求路径与 HTTP 方法
- [ ] `frontend-restored/src/router/index.js` 覆盖 `conf/MenuConfig.json` 全部 router 名（dashboard、DataWarehouse、DeviceLibraryConfig、DeviceModel 及其 Snmp/Modbus/DLT645/CJT188 等子项）
- [ ] 路由组件 chunk 映射与 `static/js/chunk-*.js` 划分同阶
- [ ] `frontend-restored/package.json`、`vue.config.js`、`src/main.js`、`src/App.vue` 存在
- [ ] `frontend-restored/src/store/` 结构存在
- [ ] `frontend-restored/src/api/*.js` 按业务域拆分，与 72 控制器对应，含请求方法、路径、参数结构
- [ ] `frontend-restored/src/views/` 含按路由生成的 `.vue` 骨架
- [ ] 脚本核对：前端 API 路径集合 ⊆ 后端 `routers/router.go` 注册集合

## 十一、零改动与整体验收

- [ ] `cd ISMServer && go build ./...` 退出码 0
- [ ] `go vet ./...` 无致命错误，可接受告警已记录在 `EVIDENCE.md`
- [ ] `git status --short` 显示仅新增 `ISMServer/`、`frontend-restored/`、`.trae/specs/`
- [ ] `FcxServer.exe`、`static/`、`conf/`、`data/`、`vendorBin/`、`views/`、`logs/`、`record/`、`fatal/`、`yolomodels/`、`sys_script/` 均无本任务产生的改动
- [ ] 现有 150 个混淆 chunk、`static/amis`、`static/luckysheet`、`static/jessibuca`、`static/ism3d` 内容未被修改或删除
- [ ] 工作区原有未提交改动未被回滚或覆盖
- [ ] `EVIDENCE.md` 的偏差清单与未覆盖清单为最新状态
- [ ] `tasks.md` 全部条目已勾选