# ISMServer 逆向还原依据清单（EVIDENCE）

> 本文件记录每一项还原结论的**来源**与**置信度**，用于判断哪些是二进制事实、哪些是工程推断。
> 生成时间：2026-12-28。工具：`ISMServer/tools/pclntab/`。

## 一、四类权威依据

| # | 依据 | 来源 | 提取命令 | 用途 | 置信度 |
|---|---|---|---|---|---|
| 1 | **pclntab 符号** | `FcxServer.exe` 的 .rdata 符号名字符串区 | `tools/pclntab/extract_symbols.py` → `analysis/symbols.json` | 函数名、receiver、包路径、文件归属 | **二进制确证**（名称/包/方法绑定） |
| 2 | **ism.db schema** | `data/db/ism.db`（SQLite 3.42） | `sqlite3 data/db/ism.db .schema` → `analysis/schema.sql` | 81 表列定义、类型、索引、默认值 | **配置确证**（真实运行库） |
| 3 | **conf/ 配置** | `conf/*.conf`、`*.json`、`*.yaml` | 直接读取 | config 包字段、协议参数、菜单 | **配置确证** |
| 4 | **前端 API 痕迹** | `static/js/*.js`（150 个混淆 chunk） | 提取 axios 路径 | routers 路由表、控制器映射 | 推断（混淆产物，路径为明文常量） |

## 二、符号提取结果（依据 1）

- 自有符号总数：**10231**（`analysis/symbols.json`）
- 带 receiver 的方法：**6294**
- 自有包（按函数数）：controllers 4771、protocol 3427、models 562、task 402、reporting 325、flow 227、recipe 94、utils 78、redundancy 27、security 22、middleware 18、license 15、routers 15、main 10、runstate 9
- 自有 .go 文件路径：**459**（`analysis/paths.txt`，来自 pclntab filetab 的 `ISMServer/...go` 字符串）
  - protocol 238 / controllers 72 / models 54 / task 46 / reporting 14 / flow 11 / utils 7 / recipe 7 / redundancy 3 / routers 2 / middleware 2 / security 1 / runstate 1 / license 1

**置信度说明**：符号**名称、包路径、receiver 绑定**为二进制确证；符号到**具体 .go 文件**的归属由词干匹配推断（文件路径来自 filetab，函数→文件映射为启发式）。

## 三、已知偏差（必须显式记录）

1. **二进制已 stripped**：`go tool nm` 返回 `no symbols`，pclntab magic 不在常规位置（被重定位）。因此**无法做指令级/字节级 1:1 还原**，只能还原「函数签名 + 包结构 + 业务逻辑等价实现」。
2. **26 个 replace 本地模块**（`./third_party/*`、`./dmgorm2`）源码缺失，按用户决策改用**上游公开版本**。若原 third_party 含私有补丁，对应行为可能与原实现有差异。清单见 `analysis/replaces.txt`（25 条）。
3. **前端为结构还原**：不做逐行反混淆，组件模板与逻辑按路由/组件名 + MenuConfig 重建，不保证与原混淆产物逐行等价。
4. **函数体为等价实现**：骨架中所有函数体标注 `// TODO 逆向还原`，具体业务逻辑由 sub-agent 按「配置→模型→符号语义→前端契约」四级依据补齐，属于**推断实现**，非原始指令。

## 四、未覆盖清单

### 4.1 符号覆盖率现状（终版，缺口已清零）

统计工具：`tools/pclntab/gap_ledger.py`（分类台账）与 `tools/pclntab/gap_report.py`（快速报告）。
统计方式：源码中 `^func` 声明的函数名（含方法）与 `symbols.json` 的 `func` 字段按名匹配；
不可还原项按六类判据剔除（见 `analysis/gap_ledger.json` 与 4.2 节）。
因 stripped 无法还原参数/返回值类型，**覆盖率只度量「函数名是否已声明」，不度量签名等价性**。

| 分类 | 数量 | 说明 |
|---|---|---|
| **总符号** | **10231** | pclntab 提取的自有符号 |
| 已还原（restored） | 5447 | 源码已声明同名函数 |
| 编译器生成（compiler_artifact） | 1995 | `.funcN`/`.gowrapN`/`.deferwrapN`/`.init*`/`map.init`/`-fm`/`.gocc`/泛型实例化/`_Cfunc_`/点号子包 artifact |
| beego 框架继承（framework_inherited） | 2756 | `Get`/`Post`/`Render`/`BindJSON` 等由 `beego.Controller` 提供 |
| 类型名误判（type_misread） | 28 | GORM 结构体名/类型字段被当成函数（含大小写差异） |
| 截断名（truncated_name） | 4 | pclntab 字符串边界残缺（如 `Approval)`） |
| 常量误判（constant_misread） | 1 | `takeover_blocked_unconfirmedunsupported` 为字符串常量 |
| **可还原缺口（restorable）** | **0** | **全部真实业务符号已还原** |

### 4.2 剩余未覆盖的原因（全部为不可还原项）

1. **编译器生成符号**（非源码声明，有意不还原）：`.func1`/`.funcN`、`.init`/`.init.0`、`.Wrap`、`-fm`、`-gocc`、`deferwrap`、`map.init`、泛型实例化（`[go.shape...]`）、cgo 生成物（`_Cfunc_*`）。
2. **类型符号被当作函数**：pclntab 提取时部分 GORM 结构体名（如 `COMLIDevicesDataModel`、`EthernetIPDevicesDataModel`、`MaintenanceWorkOrderAlarm`）与类型字段（`SDPInfo.Audio`、`Config.normalized`）被误判为函数名，Go 不允许函数与类型同名，已按规则跳过。
3. **截断名与常量**：`Approval)`/`Result)`/`Schedule)` 等为 pclntab 字符串边界残缺；`takeover_blocked_unconfirmedunsupported` 为冗余切换拦截原因的字符串常量。
4. **低层协议编解码**：iec61850、bacnet 的底层编解码库调用无法从符号还原，仅还原了报文结构与状态机骨架。
5. **签名不可知**：所有函数体为等价实现，参数/返回值由还原者按语义设计，与原实现**签名可能不同**。

### 4.3 工程校验结论

- `go build ./...` **通过**（518 个 .go 文件，0 错误）
- `go vet ./...` **零告警**
- `gofmt -l` **无输出**
- **models 层与 ism.db 逐列核对**：81 张表 / 81 个模型 / **列差异 0**（脚本比对 `PRAGMA table_info` 与 GORM tag，含 `CreatedAt`/`UpdatedAt`/`DeletedAt` 的 snake_case 默认映射）
- `models/crud_gen.go` 覆盖全部 81 模型 × 5 方法（Create/Update/Delete/FindByID/List）
- 全仓 `TODO 逆向还原` 标记已清零
- **可还原符号缺口 = 0**（`tools/pclntab/gap_ledger.py` 终版台账）

## 五、go.mod 决策

- `module ISMServer`，`go 1.26`，**无 replace**。
- require 清单来自 `go version -m FcxServer.exe`（386 dep，剔除 26 replace 与 ISMServer 自身），见 `analysis/deps.txt`。
- 25 条原 replace 见 `analysis/replaces.txt`。

## 六、运行期装配层（P8，2026-12-29）

- **main.go 重写为 beego 装配**：按 conf/app.conf 全部键装配 `web.BConfig`（AppName/RunMode/HTTPPort/Graceful/EnableGzip/RecoverPanic/CopyRequestBody/MaxMemory/Session 全族）；静态目录 `web.SetStaticPath("/static", "static")`；`/metrics` 经 `web.Get` 挂 promhttp（Go+进程指标）；主监听改 `web.Run()`（beego 自管 graceful）。
- **路由装配**：routers.init 以 `web.AutoPrefix("/v1", c)` 挂载 57 个控制器；XSRF（middleware.XSRFCheck）+ apiPermission 过滤链在 routers.init 注册，main 经 `_ "ISMServer/routers"` import 触发。
- **任务总线**：main 调 `task.StartAllInterface()`（protocol/common 总线初始化 → SyncData 内存同步 → TaskPlan 调度 → alarm.DealWithAlarm → historydata 落库 → RealData 落库 → DataInterface.StartAllInterface → lifecycle.Enter），每任务 safeGo recover 隔离。
- **软授权双轨**：SoftAuthIsExpired = data/auth/active.dat（license.CheckLicense SM4 校验）∨ conf/license.json expire 字段；双轨无效才过期（仅告警不阻断）。
- **ORM 双注册**：models.InitDB（GORM）+ beego orm RegisterDataBase（RBAC 直查）。
- **冒烟验证**：`/health` 200、`/metrics` 200、`/v1/login` 403（XSRF 拦截，非 404）、`/static/favicon.ico` 200；SIGTERM graceful 停机正常。
- **质量门禁**：`tools/pclntab/quality_report.py --gate` PASS（build/vet/gofmt 绿 + 空壳只降不升）。
- beego 版本 v2.1.0：EnableGzip/RecoverPanic 在 `BConfig` 根（非 WebConfig/Listen）；session 用 `session.NewManager(name, *ManagerConfig)`。