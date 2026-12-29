# FcxWeb 全量反编译还原 —— 实施计划（v2，含遗漏盘点）

## Context

用户要求「全后端全量反编译和反混淆还原源码，所有业务功能和逻辑都要实现，不能有遗漏」。

现状：ISMServer/ 518 个 .go 文件 build/vet/gofmt 全绿，但**实现质量仅 ~24%**——全仓实测 7486 个 func 中 2629 个空壳（35.1%），controllers 假 handler 2071+ 个，数据链路核心（实时总线/历史落库/报表运行时）几乎全空。前端 frontend-restored/ 仅 5%（138 个占位页）。

遗漏盘点（本轮新增）发现 18 项此前计划未覆盖的功能面，其中 3 项致命：
1. **无启动装配层**：main.go 用裸 net/http 且不启动 beego，全仓无 `go xxxPthread()` 调用，`StartAllInterface()` 零调用——即使 P1-P6 全完成，服务也只是 404 监听器。
2. **P5 漏 10 个协议包**：websocket、snmp、opcua、netnode、MqttBroken、commFunc、dlg3、transcode、systemData、lifecycle；且**所有协议包零引用**（无控制器/任务 import），采集代码是孤立岛。
3. **AI 能力面整体缺失**：conf/skill/ 16 提示词 + 9 看板模板、conf/ai.conf、aihelpprompt 索引器、8 个空 AI 控制器。

用户已确认：① 验收口径 = 业务功能完整可运行；② 协议 I/O = 标准库真实实现；③ 前端 = amis SDK 渲染器 + 自建 schema（static/amis/ 实为 SDK 发行包，无现成业务 schema）。

## 阶段计划（P0–P9，按依赖排序）

### P0 前置：空壳度量门禁 `quality_report.py`
- 新增 `ISMServer/tools/pclntab/quality_report.py`：三类空壳判定（仅注释/纯 return/≤3 行固定 `{"code":0,...}` 假 handler）；交叉 symbols.json 输出 `missing/declared-shell/implemented`；按包空壳率 + `analysis/quality.json` 基线；`--gate` 模式空壳只降不升 + build/vet/gofmt 绿。
- 过滤口径与 gap_report.py 对齐。

### P1 高价值核心：实时数据总线
- `protocol/common/`（80 空壳）、`task/RealData/`、`task/lifecycle/` + `protocol/lifecycle/`。
- 围绕 common.go 已有骨架（pointOrder、timedHistoryWriteSession、版本化 Begin/Commit）建内存实时点表 + 版本化提交；HistoryDataWrite 只入队（P3 消费）。
- 复用 modbus pthread 生命周期模式、config 加载器、runstate。
- 验收：common 空壳率 87%→<15%；总线单测全绿。

### P2 高价值核心：采集任务框架 + 报警链路 + 通知渠道
- `task/TaskPlan/`、`task/triggerAlarm/`、`task/alarm/`（含 **aliyunSms/ihuyiVioc 短信、ding 钉钉、weChat 微信、SendVoice 语音** 与 `data/tpl/*.tpl` 模板消费）、`task/DealWithCustomData/`、`task/SyncData/`、`task/staticData/`、`task/RecipeSchedule/`。
- 依据：schema.sql 任务表列、conf/ISMNodeConfig.conf、models/alarmModel.go、data/tpl/。
- 验收：空壳率 <30%；冒烟：虚拟点 → 总线 → 报警入库 → 通知模板渲染。

### P3 高价值核心：历史数据落库
- `task/historydata/`（77 空：ClickHouse/PG/TDengine 三写连接）、`protocol/common/influx_history.go` 写入侧、`reporting/data/`。
- 依据：conf/historyData.conf（DbType 1 sqlite/2 TDengine/3 Influxdb）；`data/historyData.db` 为 LDB 格式（TDengine 本地时序库线索）。
- 设计：内置 sqlite 默认可运行路径，其余后端惰性连接、失败降级。
- 验收：空壳率 93%→<25%；总线写入 → 历史表落记录。

### P4 中等：controllers 假 handler 批量转真实（~2400 符号，分 8 批）
- ① 认证/用户/角色/菜单 ② 设备模型 CRUD ③ 报警/工单 ④ 数据查询 ⑤ 报表 ⑥ 视频/GB28281 ⑦ 系统（含 **dbOpt 已真实、BeginUpgrade/BackupUpload 升级链**）⑧ **AI 全能力面**（aiConfig/aiModels/aiReportCtl/aiGenCtl/aiHelpCtl/aiQualityScorer/aiTemplateLoader/aiTemplateMatcher + aihelprompt 索引器 + conf/skill 提示词加载 + conf/ai.conf siliconflow 调用 + conf/skill/templates 9 看板模板）。
- 方法：改造 fill_controllers.py 半自动 CRUD 接线；样板 = ModbusDataPushCtl 已有真实方法。
- 验收：controllers 空壳率 94%→<40%（②③④<15%）；每批 curl 冒烟。

### P5 协议 I/O 标准库真实实现（**含全部 31 子包，无遗漏**）
- 高价值：S7、fins、dlt645、iec104、modbus 残余、mqtt、**websocket、snmp（含 data/mibs 157 文件加载）、opcua**。
- 中等：comli、opcuapub、ethernetip、cjt188、sl651、plugs、DataInterface、**netnode、MqttBroken、commFunc、dnp3、transcode、systemData、lifecycle**。
- 长尾：gb28281Server/Client、videoServer、videoanalysis（onnx/rknn/ffmpeg 桩 → vendorBin 真实接线）、HJ212、iec61850、bacnet（cgo 缺失，到报文结构层）。
- **关键**：协议包当前零引用——P5 必须与 P8 装配层联动，把采集 goroutine 真正接入调用链。
- 设计：net.Dial + 编解码 + 重连退避；下发复用 modbus write_value 队列；无真机 loopback 模拟模式接 P1 总线。
- 验收：高价值子集空壳率 <25%；modbus 模拟器读写冒烟。

### P6 中等：报表运行时 + 脚本引擎 + flow/recipe 收尾
- `reporting/runtime/query.go`（111 空：公式求值/聚合/采样）、`reporting/external/`（53）、`reporting/` 根、`task/CustomReport/`（27）、**`task/ISMScript/`（39）+ sys_script 自研 Go 子集脚本虚拟机**（demo.go 的 `var fmt = import("fmt")` 语法；deps 有 goja/anko 线索，当前 go.mod 无脚本引擎——需引入 goja 或实现解释器）、**conf/skill/templates 看板模板消费**、flow（poc/manager/devicewriter 接线）、recipe 收尾（RecipeSchedule）。
- 依据：schema.sql custom_report_* 7 表、report_templete、static/luckysheet 渲染器。
- 验收：runtime 空壳率 100%→<40%；脚本引擎能执行 sys_script/demo.go 语义。

### P7 长尾+收尾：前端 amis 重建 + integrity 同步
1. amis SDK 经 static/amis/sdk/sdk.js 挂载，不动本体。
2. schema 生成器：扩展 gen_views.py，按 MenuConfig.json 138 路由生成 amis schema（设备模型页 crud、监控页 service+CRUService、告警页 crud）；**conf/skill/templates 9 个现成看板模板直接作为 amis schema 源**。
3. 138 个 view 改薄壳 amis render；路由名对齐 MenuConfig.router；菜单树 amis nav。
4. **static/license/ 独立授权页**纳入（bootstrap+jquery+toastr+front.js）。
5. **static/ISM/ 2D/3D 组态素材 + ism3d HDR + asset-manifest.json**：组态渲染服务（DisplayModelController/systemImageController 假 handler → 真实），素材索引服务。
6. 构建验证 npm install && npm run build（vue-cli 4.5 需 Node ≤16，风险项）；逐路由冒烟。
7. **integrity 硬约束顺序**：产物落 static/ → 重生成 conf/integrity.json（version+1、全量 md5 含 .gz/.br）→ 替换 views/index.html → 最后校验冒烟。P1–P6 不触碰 static/。

### P8 横切（新增，致命遗漏修复）：运行期装配层
- **main.go 重写**：beego 配置装配（runmode/EnableGzip/session/recoverpanic/graceful/includedMethods/StaticExtensionstoGzip）、`web.SetStaticPath` + frontendintegrity serveCompressedJS 接线、`/metrics` promhttp.Handler 注册、web.Include 路由挂载、httpport=8081。
- **启动总线**：task/enter.go 补全——按 conf 与 DB 配置启动各协议采集 goroutine、TaskPlan 调度、历史落库消费、报警链路、redundancy 心跳；`StartAllInterface()` 接入。
- **软授权双轨统一**：SoftAuthIsExpired 与 license.CheckLicense 打通；data/auth/active.dat 设备激活码读写。
- **XSRF 防护**：171 个符号 → 真实 CheckXSRFCookie/XSRFFormHTML 实现（beego 内建或自研）。
- **global 包**：当前为臆造（pclntab 无 global 符号）——按实际消费点（prometheus 指标）收敛或删除。
- 验收：`go run main.go` 启动后 /v1/* 路由非 404、/metrics 有输出、静态页可访问、integrity 校验通过。

### P9 横切：升级/备份/冗余收尾
- 系统升级链（data/upgrade/、BeginUpgrade/BackupUpload/AuthUpload/DiyUpload 假 handler → 真实）。
- 备份恢复（dbOpt 已真实，补 data/dbbackup 消费与 data/upgrade 迁移）。
- 冗余（redundancy 已较实，补 ISMNodeConfig.conf 消费、runstate 联动、conf/app.conf graceful）。
- conf/x509/root.pem 读取接线、conf/router/OptMenuConfig+UserMenuConfig 消费（运营端/用户端菜单）。
- 验收：升级/备份/冗余冒烟。

## 推断级别与验收降级

| 级别 | 判据 | 典型区 |
|---|---|---|
| A 确证 | schema 列 + conf + 符号名一致 | 设备模型 CRUD、historyData 路由、dbOpt |
| B 符号语义 | 函数名/receiver + 行业惯例 | reporting 公式、S7 报文、AI 调用 |
| C 惯例推测 | 无直接依据 | iec61850/bacnet 编解码、videoanalysis 算法、sys_script 虚拟机内部、组态渲染 |

C 级区（~400–500 符号）验收降级为「接口存在 + build 绿 + 不崩溃」，EVIDENCE.md 追加台账。

## 工作量分级

| 级别 | 阶段 | 符号量级 |
|---|---|---|
| 高价值核心 | P0、P1、P2、P3、P5 高价值、P8 | ~1200–1500 |
| 中等 | P4（8 批）、P5 中等、P6、P9 | ~3000–3500 |
| 长尾 | P5 长尾、P7 非 CRUD 页 | ~900–1100 |

## 风险与回滚

1. 每阶段独立提交 + quality_report `--gate`；空壳上升或 build 红即回滚；P4 最小回滚单元为单个 Ctl 文件。
2. 26 个 replace 上游版本差异：锁定依赖版本，EVIDENCE.md 记录。
3. 无真机/外部实例：外部 I/O 走「配置路由 + 失败降级 + 模拟模式」，保证单机 `go run main.go` + ism.db 全链路可演示。
4. 脚本引擎引入 goja 需新增依赖（go.mod 变更，EVIDENCE.md 记录）。

## 验证（端到端）

1. 每阶段：build/vet/gofmt 绿 + `quality_report.py --gate` 通过。
2. P8 后：`go run main.go` → /v1/* 非 404、/metrics 输出、静态页访问、integrity 校验。
3. P1–P3 后：虚拟点 → 总线 → 报警入库 → sqlite 历史表，全链路冒烟。
4. P4 后：抽样 curl 各域路由返回真实数据。
5. P5 后：modbus 模拟器读写冒烟；协议采集数据进入总线。
6. P6 后：custom_report 模板定时运行落库；sys_script 脚本执行。
7. P7 后：前端构建 + integrity 重生成 + 浏览器逐路由冒烟。

## 关键文件

- `ISMServer/tools/pclntab/gap_report.py`（quality_report.py 模板）
- `ISMServer/protocol/common/common.go`（P1 核心）
- `ISMServer/task/historydata/dealWithHistoryData.go`（P3 核心）
- `ISMServer/protocol/modbus/write_value.go`（I/O 参考模式）
- `ISMServer/main.go` + `ISMServer/routers/router.go`（P8 装配核心）
- `ISMServer/task/enter.go`（P8 启动总线）
- `conf/MenuConfig.json` + `conf/integrity.json` + `conf/skill/`（P7 约束与素材）