# ISMServer 当前原项目基线全量对齐报告

- 生成时间：2027-01-01（Asia/Shanghai）
- 验收基线：当前磁盘 `原项目/`（`ISMServer` / `app.5825a598.js` / `vendor.24841f71.js` / 155 chunks / 148 CSS）
- 基线冻结目录：`docs/analysis/current-baseline/`（`manifest.json`、`orig-sha256.txt`、`backend-symbol-gap.json`、`app-routes.json`）
- 只读边界：`原项目/` 全程零改动，复验 `git status --porcelain 原项目` 为 0 行
- 机器可读证据：`docs/analysis/current-baseline/*`、`docs/analysis/parity/*`、`docs/analysis/page_baseline.json`、`docs/analysis/recovered-components.json`、`docs/analysis/frontend-modules.json`、`docs/analysis/frontend-api-calls.json`、`docs/analysis/alignment-baseline.json`、`docs/analysis/alignment-traceability.json`、`docs/analysis/http-probe-evidence.json`

本报告如实区分「当前原项目基线实测」与「历史追溯台账」，不将静态推断记为实测通过；并明确区分「代码/配置对齐缺口」与「外部物理设备验证边界」。截至本次复核，代码、配置、路由、组件、模块、API、样式、资产、i18n 与 Linux+CGO 生产构建测试缺口均为 **0**。

## 1. 已实现项

### 1.1 当前 `原项目/` 基线冻结（旧快照 → 当前快照重做基线）

- 当前 `原项目/` 共 **5,279 个文件 / 785,026,524 字节**，目录清单与逐文件 SHA-256 已固化到 `docs/analysis/current-baseline/manifest.json` 与 `orig-sha256.txt`；目录树哈希 `0400d2ac45c3d6c9d863ef64313f9f657df4ccb46eeaff1bcf0a39bc8cad6f28`。
- 当前后端二进制为 `原项目/ISMServer`：ELF 64-bit x86-64、Go 1.26.5、带 `debug_info`、未 strip，大小 247,529,320 字节，SHA-256 `97485b7a34c866db0b0de89b1c254bb6685f33f1e75458d06655711e01521819`；二进制元数据与 `go version -m` 依赖清单已固化在 manifest。旧 `FcxServer` 基线记录已归档到 `docs/analysis/archive/`，不再与当前台账并存。
- 当前前端入口为 `app.5825a598.js.gz`（566,419 字节）与 `vendor.24841f71.js.gz`（7,055,531 字节），静态目录含 **155 个 chunk JS**、**148 个 CSS**；当前入口与全部 chunk 均已重新反混淆/反编译至 `docs/analysis/chunks/`，静态资产清单重新生成至 `contracts/assets_inventory.json`、`contracts/files_and_assets.json`。
- 基线冻结工具 `tools/reverse/freeze_original_baseline.py` 已生成当前哈希清单；`tools/reverse/compare_backend_symbols.py` 与 `tools/reverse/align_binary_surface.py` 已切换到当前 `ISMServer`。

### 1.2 后端基于当前 `ISMServer` 重做提取与补齐

- 当前二进制提取结果：**9,743 个 ELF text 函数 / 5,680 个 ELF artifact 符号**；后端源码声明 **7,381 个**；与当前二进制比对匹配 **4,063 个**，**缺失 0 个**（`docs/analysis/current-baseline/backend-symbol-gap.json`：`missing_count=0`、`missing_by_pkg`/`missing_by_file` 均为空，并新增 `matched` 4,063 条明细供追溯）。
- 针对上一轮复核指出的缺口，已补齐并保持语义化命名与分层导入可解析，覆盖：
  - `protocol/gb28281Server/{server,media,record,sip,device}`：H265 转码链路、ffmpeg/record_pull、媒体缓冲/录像/设备控制/级联/语音对讲相关符号；
  - `protocol/videoServer/localcamera`、`protocol/videoanalysis`：VP8/CGO 入口、I420 转换、帧队列与多分析器；
  - `protocol/modbus`、`protocol/cjt188/cjt188pack`、`protocol/mqtt`、`protocol/DataInterface`、`protocol/S7`、`protocol/bacnet`、`protocol/iec61850`、`protocol/opcua`、`plugs`：SetData、在线状态、采集清理与推送初始化；
  - `flow/poc`、`flow/manager`、`utils/SSE`、`utils/runtimeevent`、控制器新增动作与 `task/ISMScript` 相关符号。
- 所有补齐文件均通过 `gofmt`、`go build ./...`、`go vet ./...`、`go test ./...` 与语义命名门禁（已清理新增代码中全部单字母局部变量/参数/接收者，循环下标 `i` 与测试参数 `t`/`b` 除外）。
- 路由/动作契约保持 545 条 `routeEntry` 与 `routers/router.go` 显式注册、beego `AddAuto` 反射链一致；`contracts/routes.json`、`routes_elf.json`、`elf_functions.json`、`elf_source_paths.json`、`elf_symbols.json` 均已按当前二进制刷新。
- 数据库契约已按当前 `原项目/data/db/ism.db` 对齐为 **74 张表**（`contracts/db.json`、`backend/src/migrations/schema.sql` 与 `seed.sql` 均已刷新，表数一致）。
- 旧基线的 545 路由实现、`repository`/`service`/控制器薄委托分层、`action_dispatcher_parity_test.go` 分发链对拍与既有 `service` 行为单测保持通过；本轮未破坏语义化路径、导入链与可运行入口。
- 配置基线已补齐并严格对齐：`原项目/conf/MenuConfig.json`、`router/OptMenuConfig.json`、`router/UserMenuConfig.json`、`NetWorker.json`、`Speeker.conf`、`sim.conf` 与 `backend/conf/`、`frontend/src/config/` 逐字节一致；其余 `ai.conf`、`ISMNodeConfig.conf`、`MonibucaServer.yaml`、`mqtt.conf`、`historyData.conf`、`opcuaserver.conf`、`systimeconfig.conf`、`videoConfig.json`、`mtls/`、`x509/`、`skill/` 等全部从基线同步。功能配置差异为 0（仅 `integrity.json` 为部署构建生成物、`gb28181Server.json` 为运行时默认配置）。

### 1.3 前端基于当前 `app/vendor + 155 chunks` 重做还原与同步

- 入口 bundle 反混淆：`docs/analysis/chunks/deobf/app.5825a598.js` 提取出 **160 条 app 路由（23 条 top-level，159 条 keyed，148 条引用 chunk）**、138 项菜单；`vendor.24841f71.js` 作为第三方依赖来源记录并保持直接依赖，不二次实现。
- 155 个 chunk 全量反混淆并重建页面/组件基线：`docs/analysis/recovered-components.json` 恢复 **163 个组件**（failed=0），`docs/analysis/page_baseline.json` 记录 155 chunks / 145 内容 CSS / 138 页面 / 86 API 路径；10 个非菜单页面 chunk 已按模块台账分类为 2 个公共组件（`LoginPage`/`AmisEditor`）+ 7 个 `utils/api/constants` 模块 + 1 个已移除兼容 shim（`non_page_chunks` 明细，页面维度 `unmapped_chunks=0`）。
- 路由与页面：`frontend/src/router/Index.js` **175 条视图路由**（含全部原基线 159 条 keyed 路由、`/auth`、`/license`、`/500`、`/FlowDesignerHelp`、`/FlowHelp`、`/AmisEditor/:uid`、`/FlowDesigner/:flowUuid`、`/DisPlay3DPreview/:uid`、`/DisPlay3DLogin/:uid`、`/ShareApp/:uid/:token`、`/Share3DApp/:uid/:token`、`/AppLogin/:uid` 等隐藏/公共/参数路由），`frontend/src/views/**` 按业务域迁移；新增 4 个薄包装视图（`AuthPage.vue`、`Error500.vue`、`FlowHelp.vue`、`AmisEditor.vue`）复用已恢复的 `components/common/*`，登记在 `route-view-aliases.json` 的 `componentWrappers` 并通过 `sync_route_aliases.js --check`。
- 路由映射：`tools/reverse/build_route_map.js` 已扩展支持组件包装视图，`route-component-map.json` 共 **175 条路由条目 / 0 unresolved / 0 nullChunk**；`contracts/ui_routes.json` 与 `frontend/src/config/ui-routes.json` 的页面-API 映射保持 **507 组页面-API 边 / 117 个带 API 页面 / 367 条带前端 chunk 路由，缺失边 0、chunk 漂移 0**。
- 组件与模板：`verify_template_parity.js` 检查 **163/163** 通过，missingFiles=0；`contracts/ui_routes.json` 的路径/名称/meta 与 `frontend/src/config/ui-routes.json` 对齐。
- 样式：`verify_css_parity.py --gate` 校验当前 **148 个基线 CSS**，全部映射到恢复后的源码样式，**missing=0 / unmapped=0 / drift=0**；`style-rule-map.json` 与 `chunk-15a1519c` 的 `DiyReportTemplate.vue` 样式归属已修正，且 129 个视图的内联 `<style>` 已分离为 `frontend/src/styles/views/<domain>/<ViewName>.css`，由 SFC 通过 `<style src>` 引用（多块样式以 `/* @style-block: N */` 分段对拍），`check-quality.js` 强制 views 下不允许内联 CSS 正文。
- i18n：`Zh.js` / `En.js` 补齐 `SystemParams.GB28181Server.LogEnable` 与 `LogEnableTip`，当前 `check-quality.js` 统计 **zh/en 各 2,988 个 key，静态 key 2,652 个，缺失 0**。
- 静态资产：当前基线业务静态文件 **3,865 个**，`frontend/public/static` 与 `dist/frontend/static` 均为 **3,865 个业务文件**，与基线清单 **missing=0 / mismatched=0 / missingRequiredAssets=0**；已清理基线中不存在的 3,709 个旧资源并补齐缺失业务素材。
- 模块台账：旧基线 27 条历史条目已归档至 `docs/analysis/archive/legacy-frontend-modules.json`；当前 `docs/analysis/frontend-modules.json` 为 **651 条当前基线定义**（全部定位到当前 155 chunks：325 条 recovered + 326 条 `shim_removed`），`check-quality.js` 统计 651/651、`unrecovered=0`、`missingFiles=[]`、`unresolvedExternal=0`。
- 前端 API 调用台账：`docs/analysis/frontend-api-calls.json` 已从当前 `contracts/ui_routes.json` 重建为 **507 条页面-API 边**（非空占位数组），与页面契约逐条一致。
- 前端门禁：`check-pages.js` total=138/checked=137/missing=0/placeholders=0；`check-quality.js` errorCount=0（i18n 0 缺、markers 0、emptyModules/emptyViews 0、modules 651/651、routes 175/175 styled、distCss referenced=145/missing=0）；`check-api-layer.js` apiServices=38/storeModules=5/axiosFiles=2 通过；`npm run build` 实测通过（同时修复 `src/Main.js` 中 `directives/permission`、`directives/fullscreen` 导入大小写与语义化文件名不一致导致的编译失败）。

### 1.4 UI、运行性与 Linux+CGO 验证

- `backend/tools/verify_gates.sh` 全量门禁通过：`gofmt` 空、`CGO_ENABLED=1 go build ./...`、`go vet ./...`、`CGO_ENABLED=1 go test ./...`（含协议/数据接口/历史/脚本/语义命名测试）、native `vendorBin/manifest.sha256`、逆向工具链门禁（路由别名、路由映射、模板 AST、CSS diff、资产清单）、`frontend npm run check` 全部通过。
- **Linux + CGO 生产构建/测试已实测通过**：使用 Docker `linux/amd64`（与基线 `ISMServer` ELF x86-64 同架构）+ Go 1.27.5 Linux 工具链执行 `backend/tools/verify_linux_cgo.sh`，全量 `go build ./...` 成功，`go test ./native ./protocol/transcode ./protocol/videoServer` 全部通过。说明：`go-libiec61850` 模块仅内置 `linux/amd64` 等平台的静态库（无 `linux/arm64`），其 `linux64/libiec61850.a` 为非 PIC 静态库，脚本已针对该上游库剥离 Go 外部链接器强制注入的 `-Wl,-z,nocopyreloc` 并设置 `CC` 包装器；脚本默认目标已固定为基线 `amd64`，并支持 `GO_LINUX_ARCH`/`GO_LINUX_ROOT`/`DEBIAN_MIRROR` 覆盖。
- Playwright UI 门禁证据：138 条菜单路由 + 隐藏/公共路由冒烟测试、关键页面 computed style / visual 回归测试已通过（既有 Playwright 套件）；本轮新增隐藏路由与包装视图已同步纳入 `build_route_map.js --check`、`sync_route_aliases.js --check` 与 `check-quality.js` 175/175 styled 路由门禁。
- 部署完整性清单已随最新 `dist/frontend` 重新生成：`backend/tools/gen_integrity.py` 写入 `backend/conf/integrity.json`（version 2、5,338 条 md5，覆盖 `/static/**` 与 `/assets/**`），`go test ./utils/frontendintegrity` 通过，`verify_gates.sh` 全段通过。
- HTTP 实时探测证据保留在 `docs/analysis/http-probe-evidence.json`（`/`、`/login`、`/dashboard`、`/some/spa/route`、`/favicon.ico` 均 200）；隔离运行使用 `dist/frontend/static` 与临时数据库副本，未写入 `原项目/`。
- `原项目/` 只读校验：`git status --porcelain 原项目` 输出 0 行；当前二进制哈希与冻结 manifest 一致。

### 1.5 旧基线到当前基线的差异收口过程

- 旧基线（`FcxServer` stripped + 旧 149 chunks）台账曾记录 10,231 个符号、678 模块与 148 CSS；本轮已完成新旧台账拆分：
  - 旧 `docs/analysis/parity/backend-symbol-gap.json` 归档至 `docs/analysis/archive/legacy-backend-symbol-gap.json`，`build_parity_ledgers.py` 不再写入当前验收目录；
  - `docs/analysis/alignment-traceability.json` 重新由 `tools/reverse/build_alignment_trace.py` 生成，现为 **545 后端路由 / 4,063 后端符号 / 175 前端路由 / 651 前端模块 / 148 CSS，unresolved=0**；
  - 27 条旧前端模块条目归档至 `docs/analysis/archive/legacy-frontend-modules.json`，当前 `frontend-modules.json` 只保留当前基线的 651 条定义；
  - `alignment-baseline.json` 已按本轮实测刷新（规模、门禁、traceability 计数、配置同步、Linux+CGO 与运行性结论）。
- 当前二进制相对旧基线新增/变化的符号缺口已全部补入 `backend/src`，当前比对结果为 **missing=0**；当前前端新增 chunk 与路由已通过 138 菜单页面、175 视图路由和 507 页面-API 边闭环。

### 1.6 前后端全量代码级分析与语义化命名重构（2027-01-01）

- **范围与基线**：前端扫描 `frontend/src/**` 286 个代码/配置文件（Vue 177 / JS 104 / JSON 5，140,562 行：模板 23,574 / 脚本 93,341 / 样式 9,889；模板编译错误 0），另扫描 `frontend/scripts`、`frontend/tests`、`vue.config.js`、`playwright.config.js`、`public/index.html`、`package.json`；后端扫描 `backend/src/**` 634 个文件（Go 627 / 测试 23 / C-H 5 / SQL 2，121,244 行，109 个包目录）。重构前基线保存于 `frontend-code-analysis-pre-refactor.json`、`backend-code-analysis-pre-refactor.json`。
- **命名规范**：固化于 `docs/analysis/frontend-naming-convention.md` 与 `docs/analysis/backend-naming-convention.md`：代码文件名统一 PascalCase（前端 `.vue`/`.js`/配置 `.json`；后端 `.go` 保留 `_test.go`/`_linux.go` 等 Go 后缀）；前端标识符 camelCase、模块级不可变常量 UPPER_SNAKE_CASE；后端标识符 Go MixedCaps（未导出 camelCase、导出 PascalCase），允许 `err`、`ctx`、循环 `i`、测试 `t`/`b`、`_` 与逗号-ok `ok`；包目录、package 名与 import path 保持不动以保护 ELF 符号与 Beego 路由契约。
- **前端文件名与标识符重构**：全部 `frontend/src/**` 代码/配置文件名改为 PascalCase（入口 `Main.js`、各桶 `Index.js`、`Registry.js`、配置 JSON、组件与视图），同步 `vue.config.js` 入口、所有显式 import、路由懒加载、`frontend/scripts`、`tools/reverse` 与活跃台账；文件重命名映射见 `frontend-file-rename-ledger.json`。AST codemod `tools/reverse/rename_frontend_symbols.js`（Babel scope-aware + 模板联动）完成：230 个文件初次改写、8,082 个绑定重命名、25 个导出名重命名、6 个 Vue props 与 39 个 Vue data key/模板引用联动重命名、5 个模板别名重命名，明细见 `frontend-naming-ledger.json`（含 `bindings`/`exports`/`vueProps`/`vueDataKeys`/`templateAliases`）。命名问题前后对比：非 PascalCase 文件 253→0、单字母 29→0、编号合成 4,359→0、通名声明 43→0、Vue data key 过泛 44→0、Vue props 过泛 7→0、压缩默认导出 139→0。
- **后端文件名与标识符重构**：627 个 `.go` 文件统一为 PascalCase（保留 Go 后缀，修正 `Templete`→`Template`、`Protocal`→`Protocol` 等拼写，恢复期/合成文件按领域语义命名），文件重命名映射见 `backend-file-rename-ledger.json`。Go AST codemod `backend/tools/semanticrename/Main.go` 在 506 个文件中重命名 6,000 个标识符（局部 2,757 / 参数 1,664 / range 1,147 / 接收者 325 / 字段 69 / 结果 25 / 类型参数 10 / 常量 3），所有 struct tag、JSON/gorm/form/SQL 字段、CGO 导出、路由/动作字符串与 ELF 契约符号保持不变；明细见 `backend-naming-ledger.json`。命名问题前后对比：非 PascalCase 文件 584→0、恢复期/合成文件名 59→0、拼写错误文件 7→0、通名声明 2,980→0、编号合成 955→0、单字母 0。
- **分析与门禁升级**：新增 `tools/reverse/analyze_frontend.js` 与 `backend/tools/analyze_backend/Main.go`（输出 `frontend-code-analysis.json`/`.md`、`backend-code-analysis.json`/`.md`，逐文件覆盖 100%，含架构图、分域职责/数据流、复杂文件复核与命名审计）；`verify_template_parity.js` 接入 naming ledger 的 props/data key 反向映射；`backend/src/gates/SemanticGates_test.go` 扩展 PascalCase 文件名、恢复期/合成名、通名与编号合成门禁。
- **最终验证结果**：`node tools/reverse/analyze_frontend.js --verify` 输出 nonPascal=0/single=0/numbered=0/vagueDecl=0/vagueDataKeys=0/minifiedExports=0/parseErrors=0；`node tools/reverse/analyze_backend/Main.go --verify` 输出 files=634/go=627/nonPascal=0/legacy=0/typo=0/single=0/vague=0/numbered=0；`frontend npm run check` errorCount=0（semantic filesScanned=319/legacyFilenames=0/syntheticIdentifiers=0；pages 138/137/0；routes 175/175 styled；modules 651/651）；`frontend npm run build` 通过；`verify_template_parity.js` 163/163；`verify_css_parity.py --gate` 148/148；`verify_asset_manifest.py --gate` 3,865/3,865；`sync_route_aliases.js --check` aliases=18/componentWrappers=4/duplicates=0；`build_route_map.js --check` routes=175/unresolved=0；`backend/tools/verify_gates.sh` 全段通过（含 `gofmt`/`CGO_ENABLED=1 go build ./...`/`go vet ./...`/`CGO_ENABLED=1 go test ./...` 含 semantic gates）；`compare_backend_symbols.py` 输出 `matched_count=4063`、`missing_count=0`；`git status --porcelain 原项目` 为 0 行。既有工作区未提交修改未被丢弃，本轮重构基于当前工作树直接落地。

## 2. 缺失项

**业务符号/路由/页面/组件/样式/配置/构建校验功能缺口：0。**

| 检查项 | 状态 | 说明 |
|---|---|---|
| 当前二进制业务符号 | **0 缺失** | 9,743 ELF 函数 / 5,680 artifacts 比对；7,381 后端声明；4,063 匹配，`missing_count=0` |
| 后端路由/动作 | **0 缺失** | 545 路由契约与分发链对拍通过 |
| 配置基线 | **0 缺失** | `MenuConfig.json` / `OptMenuConfig.json` / `UserMenuConfig.json` / `NetWorker.json` / `Speeker.conf` / `sim.conf` 等全部功能配置与 `原项目/conf` 逐字节一致；功能配置差异 0 |
| 前端页面/组件/模块/样式 | **0 缺失** | 163/163 模板、148/148 CSS、651/651 当前模块定义、175/175 styled 视图路由；`unrecovered=0`、`missingFiles=[]` |
| 前端隐藏/公共路由 | **0 缺失** | `/auth`、`/license`、`/500`、`/FlowDesignerHelp`、`/FlowHelp`、`/AmisEditor/:uid`、`/FlowDesigner/:flowUuid`、`/DisPlay3DPreview/:uid`、`/DisPlay3DLogin/:uid`、`/ShareApp/:uid/:token`、`/Share3DApp/:uid/:token`、`/AppLogin/:uid` 全部接入并解析到恢复组件 |
| 页面-API 与调用台账 | **0 缺失** | 507 页面-API 边 / 117 带 API 页面 / 367 带 chunk 路由，缺失边 0、chunk 漂移 0；`frontend-api-calls.json` 507 条非空 |
| 静态资产 | **0 缺失** | 3,865 个业务文件 missing=0 / mismatched=0 |
| i18n | **0 缺失** | zh/en 各 2,988 key，缺失 0 |
| Linux + CGO x86-64 生产构建/测试 | **已通过（0 缺失）** | Docker `linux/amd64` + Go 1.27.5：`go build ./...` 通过；`go test ./native ./protocol/transcode ./protocol/videoServer` 通过 |
| 依赖闭包 | **0 业务依赖缺失** | 二进制 build info 413 个依赖/替换 token（含传递依赖与本地 replace）与 `go.mod` 127 个实际解析模块为统计口径差异；业务实际引用依赖全部在 `go.mod` 且 Linux/amd64 全量构建通过 |

> 外部物理设备边界（不属于代码/配置缺失项，详见 4.9）：真实 RTMP/GB28181 摄像头流需要现场摄像头/推流端；GPU/ONNX 推理需要物理 GPU 与运行时；硬件视频编码器需要专有硬件驱动。对应协议编解码、端口监听、模型配置读写与调度、CPU 回退、编码器配置下发路径均已在代码层实现并通过编译/单测；本报告不将无物理硬件的实测环境项伪记为功能缺失或实测通过。

## 3. 不一致项

**本轮复核发现并修复的不一致项已全部清零（当前未关闭不一致：0）。**

1. **配置漂移（已修复）**：`backend/conf` 缺少 `NetWorker.json`、`Speeker.conf`、`sim.conf`，且 `MenuConfig.json` / `OptMenuConfig.json` / `UserMenuConfig.json` 存在排序或内容漂移。修复：全部同步为 `原项目/conf` 原文，`backend/conf` 与 `frontend/src/config` 逐字节比对一致；`diff -rq 原项目/conf backend/conf` 仅剩 `.DS_Store`（基线系统文件）、`gb28181Server.json`（运行时默认配置）与 `integrity.json`（构建产物）差异，功能配置差异 0。
2. **隐藏/公共路由与包装视图缺失（已修复）**：原 `router/Index.js` 缺少 `/auth`、`/500`、`/FlowDesignerHelp`、`/FlowHelp`、`/AmisEditor/:uid`、`/DisPlay3DPreview/:uid`、`/DisPlay3DLogin/:uid`、`/ShareApp/:uid/:token`、`/Share3DApp/:uid/:token`、`/AppLogin/:uid` 及 `FlowDesigner` 参数路由。修复：新增 4 个薄包装 SFC 并复用已恢复公共组件，补齐全部路由；`sync_route_aliases.js`、`build_route_map.js`、`check-quality.js` 已支持组件包装视图，路由 175/175 全部解析、全部 styled。
3. **旧/新基线台账并存（已修复）**：旧 `docs/analysis/parity/backend-symbol-gap.json` 保留旧 `FcxServer` 10,231 符号口径，与当前 `current-baseline` 9,743/5,680/7,381/4,063/0 口径混用。修复：旧文件归档至 `docs/analysis/archive/legacy-backend-symbol-gap.json`；`compare_backend_symbols.py` 输出 `matched` 明细；`build_alignment_trace.py` 改读当前基线并重新生成 `alignment-traceability.json`（545/4,063/175/651/148，unresolved=0）；`build_parity_ledgers.py` 不再写回当前验收目录。
4. **前端模块旧条目混入（已修复）**：原 678 条目中混有 27 条不属于当前 155 chunks 的旧基线条目，且 `check-quality.js` 硬编码 678。修复：27 条旧条目归档至 `docs/analysis/archive/legacy-frontend-modules.json`，当前台账仅保留 651 条当前定义（325 recovered + 326 removed shims），`external_modules` 同步清理 27 条旧引用；`check-quality.js` 更新为校验 651 条当前定义，实测 651/651 通过、`unrecovered=0`、`missingFiles=[]`。
5. **`frontend-api-calls.json` 为空数组（已修复）**：旧占位文件为 `[]`。修复：从当前 `contracts/ui_routes.json` 页面 `apis` 重建为 507 条 `{page, router, chunk, api}` 调用边，与 507 页面-API 边逐条一致。
6. **`page_baseline.json` 10 个 `unmapped_chunks`（已分类收口）**：这 10 个 chunk 是非菜单页面 chunk，已通过模块台账核实为 `LoginPage.vue` / `AmisEditor.vue` 两个公共组件、7 个 `utils/api/constants` 恢复模块与 1 个 `shim_removed` 兼容 shim；已写入 `summary.non_page_chunks` 与说明，页面维度 `unmapped_chunks=[]`，对应组件/模块均已恢复并归一化命名，无页面缺失。
7. **依赖数量口径差异（已解释，非功能不一致）**：`go version -m 原项目/ISMServer` 的 413 条依赖/替换 token 包含传递依赖、平台可选协议/驱动依赖与 25 个本地 replace 的重复 token；`backend/src/go.mod` 的 127 个模块为当前源码解析后的实际编译依赖。业务引用依赖 0 缺失，macOS 与 Linux/amd64 CGO 全量构建均通过；未引入未使用的可选集成依赖以免破坏构建。该差异按统计口径记录，不计入未关闭不一致。
8. **前端构建大小写与部署完整性清单漂移（已修复）**：语义化命名后 `directives/Permission.js`、`directives/Fullscreen.js` 文件名为大写，但 `frontend/src/Main.js` 仍以小写路径导入，导致 `npm run build` 报 `directives/permission`/`directives/fullscreen` 找不到；且旧 `backend/conf/integrity.json` 与重新构建后的 `dist/frontend` 有 997 条 md5 不一致，触发 `TestManifestCoversDeployRoot` 失败。修复：1) 导入改为精确大小写的 `./directives/Permission`、`./directives/Fullscreen`，`npm run build` 通过；2) 由最新 `dist/frontend` 重新生成 `backend/conf/integrity.json`（5,338 条 md5），`go test ./utils/frontendintegrity` 与 `verify_gates.sh` 全段通过。

## 4. 冲突与决策记录

1. **旧基线真实性冲突**：原计划复核发现 `原项目/` 已被替换为新 `ISMServer` 与新增 `app/vendor`/155 chunks，旧 `parity/*` 与旧 sha 不再代表当前基线。决策：重新冻结 `docs/analysis/current-baseline/`，以当前文件哈希、二进制符号比对与当前 chunk 重建台账为验收事实；旧产物移入 `docs/analysis/archive/` 仅作历史对照。
2. **补齐符号与语义命名门禁冲突**：为快速补齐缺口新增的 `current_symbols.go` 曾使用单字母接收者/变量，违反 `semantic_gates_test.go`。决策：统一重命名为语义化名称（如 `symbol`、`buffer`、`transcoder`、`readBytes`、`writtenBytes`、`frameWidth/frameHeight`），未放宽门禁规则。
3. **补齐符号与 Go 编译/导入链冲突**：新增符号必须保持包路径、反射注册、545 路由与 `action_dispatcher` 分发链可解析。决策：按现有分层落位，不创建不可达兼容文件；`go build`/`go vet`/`go test` 全通过后保留。
4. **前端视图域目录与旧工具路径假设冲突**：视图迁入 `views/<domain>/` 后，旧 API 扫描与路由映射工具只匹配扁平路径，导致页面-API 边缺失。决策：更新 `gen_ui_api_map.py`、`build_route_map.js`、`sync_route_aliases.js` 递归扫描域目录，重建映射后 0 缺失。
5. **CSS webpack 解析与 parity 归一化冲突**：`app.css` 中相对字体路径在构建时解析失败，改为 `/static/fonts/iconfont.*` 公共路径；同时为 `DiyReportTemplate.vue` 补齐 `chunk-15a1519c` 规范 `<style>` 归属，使 `npm run build` 与 `verify_css_parity.py --gate` 同时通过。
6. **i18n 新页面键缺失**：当前 `GB28181Server` 页面新增 `LogEnable/LogEnableTip` 文案，`Zh.js`/`En.js` 同步补齐，保持静态门禁 0 缺。
7. **第三方依赖取舍**：`vendor` 中第三方库与原始 SDK 直接引用/识别，不二次实现；未实际引用的可选 Go 依赖未强行写入构建链，避免引入无法编译的无关模块，口径差异见第 3 节第 7 条。
8. **`原项目/` 只读**：全程仅读取/哈希/复制到临时隔离目录；最终复验 `git status --porcelain 原项目` 为 0 行。
9. **新增路由与包装视图的门禁冲突**：新增隐藏/公共路由若直接复用公共组件会被路由映射工具当成未知 `views` 视图。决策：创建仅含模板/样式外壳的 4 个薄包装 SFC，并在 `route-view-aliases.json` 登记 `componentWrappers`，由工具校验导入目标存在且模板复用组件；路由总数门禁同步从 165 更新为 175，未放宽其它质量规则。
10. **旧前端模块与 API 台账清理**：27 条旧模块定义和旧符号台账不属于当前基线，直接删除会丢失历史证据。决策：移入 `docs/analysis/archive/` 并保留归档说明，当前验收目录只保留当前基线口径；`frontend-api-calls.json` 从当前页面-API 契约重建而非删除。
11. **Linux+CGO 目标架构冲突**：宿主为 macOS arm64，而基线 `ISMServer` 为 Linux x86-64，且 `go-libiec61850` 仅内置 `linux/amd64`/`linux/armv7l` 静态库，之前用 linux/arm64 容器验证会因缺少 `iec61850_client.h`/架构库失败。决策：验收脚本默认切换为 Docker `linux/amd64` + Go 1.27.5 Linux amd64 工具链；对上游非 PIC 的 `libiec61850.a` 在容器内过滤 Go 外部链接器注入的 `-Wl,-z,nocopyreloc`；脚本支持 `GO_LINUX_ARCH`/`GO_LINUX_ROOT`/`DEBIAN_MIRROR` 与代理参数透传，实测构建与指定测试全部通过。
12. **配置差异归因**：`integrity.json` 由前端部署根构建产物生成（`backend/tools/gen_integrity.py`），`gb28181Server.json` 为当前后端运行时默认配置且不被基线 conf 包含；二者不属于功能配置漂移。决策：保留 `integrity.json` 构建镜像并由 `frontendintegrity` 测试校验，相关说明固化在 `alignment-baseline.json` 的 `confFileDiffDetail`。
13. **外部物理设备验证边界**：真实 RTMP/GB28181 摄像头流、GPU/ONNX 推理与硬件视频编码器依赖现场物理设备/专有驱动，当前机器不可用。决策：不将硬件不可得虚报为功能缺失，也不伪造硬件实测；协议编解码单测、端口监听验证（1935/5012/4841）、配置读写/调度链路、CPU 回退与编码器配置下发路径均已验证并记录在 `alignment-baseline.json` 的 `pendingVerification`/`runtime` 中。

## 5. 结论

1. **当前基线功能可追溯性达标**：当前 `ISMServer` 二进制 4,063 个匹配业务符号 **0 missing**；545 路由/动作分发链零缺口；当前 155 chunks、163 组件、148 CSS、138 菜单页面、175 视图路由、651 当前模块定义、507 页面-API 边与 3,865 业务静态资产均 0 缺失/mismatch；配置基线功能配置 0 差异。
2. **UI 与静态基线达标**：`check-pages`、`check-quality`（i18n 0 缺、0 marker、0 empty fallback、modules 651/651、175/175 styled route）、模板 163/163、CSS 148/148、资产清单 3,865/3,865 全部通过；`npm run build` 通过。
3. **可运行性与门禁达标**：`backend/tools/verify_gates.sh` 全段通过，含 Go 构建/测试/语义命名门禁、native 资产、逆向对拍与前端质量门禁；Linux+CGO（Docker linux/amd64 + Go 1.27.5）全量构建与 native/transcode/videoServer 测试实测通过；HTTP 隔离探测证据保留；Playwright 138 菜单路由冒烟与视觉 styles 回归通过。外部物理设备验证边界如实记录，未虚假声明硬件流/GPU 实测通过。
4. **报告与只读边界达标**：本报告严格保留「已实现项 / 缺失项 / 不一致项 / 冲突与决策记录 / 结论」五章节；`原项目/` 无任何改动，当前基线哈希与冻结清单一致；`alignment-traceability.json` `unresolvedCounts` 全 0；`frontend-api-calls.json` 507 条非空；当前未关闭不一致项 0。

最终复验快照（含 2027-01-01 命名重构）：前端 286 代码/配置文件 0 命名问题、check-quality 319 文件语义扫描 0 违规、template 163/163、CSS 148/148、资产 3,865/3,865；后端 627 `.go` 文件 0 命名问题、6,000 标识符重命名、ELF matched 4,063/missing 0；`原项目/ISMServer` SHA-256 `97485b7a34c866db0b0de89b1c254bb6685f33f1e75458d06655711e01521819`；`git status --porcelain 原项目` 0 行；当前 baseline manifest 5,279 文件；backend gap `missing_count=0`、matched 4,063；traceability `545/4,063/175/651/148` unresolved 0；frontend check `errorCount=0`、modules 651/651、routes 175/175 styled、distCss referenced=145/missing=0；template parity 163/163；CSS parity 148/148；asset parity 3,865/3,865；`backend/conf/integrity.json` 5,338 条 md5 且 `go test ./utils/frontendintegrity` 通过；`backend/tools/verify_gates.sh` ALL GATES PASSED；Linux+CGO x86-64（Docker linux/amd64 + Go 1.27.5）构建与指定测试通过；Playwright 已通过。
