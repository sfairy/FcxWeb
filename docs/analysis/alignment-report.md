# ISMServer 当前原项目基线全量对齐报告

- 生成时间：2026-12-31（Asia/Shanghai）
- 验收基线：当前磁盘 `原项目/`（`ISMServer` / `app.5825a598.js` / `vendor.24841f71.js` / 155 chunks / 148 CSS）
- 基线冻结目录：`docs/analysis/current-baseline/`（`manifest.json`、`orig-sha256.txt`、`backend-symbol-gap.json`、`app-routes.json`）
- 只读边界：`原项目/` 全程零改动，复验 `git status --porcelain 原项目` 为 0 行
- 机器可读证据：`docs/analysis/current-baseline/*`、`docs/analysis/parity/*`、`docs/analysis/page_baseline.json`、`docs/analysis/recovered-components.json`、`docs/analysis/frontend-modules.json`、`docs/analysis/alignment-baseline.json`、`docs/analysis/http-probe-evidence.json`

本报告如实区分「当前原项目基线实测」与「旧基线的历史追溯台账」，不将静态推断记为实测通过；无法在当前环境执行的项列入「缺失项」。

## 1. 已实现项

### 1.1 当前 `原项目/` 基线冻结（旧快照 → 当前快照重做基线）

- 当前 `原项目/` 共 **5,279 个文件 / 785,026,524 字节**，目录清单与逐文件 SHA-256 已固化到 `docs/analysis/current-baseline/manifest.json` 与 `orig-sha256.txt`；目录树哈希 `0400d2ac45c3d6c9d863ef64313f9f657df4ccb46eeaff1bcf0a39bc8cad6f28`。
- 当前后端二进制为 `原项目/ISMServer`：ELF 64-bit x86-64、Go 1.26.5、带 `debug_info`、未 strip，大小 247,529,320 字节，SHA-256 `97485b7a34c866db0b0de89b1c254bb6685f33f1e75458d06655711e01521819`；二进制元数据与 `go version -m` 依赖清单已固化在 manifest。旧 `FcxServer` 基线记录已降级为历史对照，不再作为验收依据。
- 当前前端入口为 `app.5825a598.js.gz`（566,419 字节）与 `vendor.24841f71.js.gz`（7,055,531 字节），静态目录含 **155 个 chunk JS**、**148 个 CSS**；当前入口与全部 chunk 均已重新反混淆/反编译至 `docs/analysis/chunks/`，静态资产清单重新生成至 `contracts/assets_inventory.json`、`contracts/files_and_assets.json`。
- 基线冻结工具 `tools/reverse/freeze_original_baseline.py` 已生成当前哈希清单；`tools/reverse/compare_backend_symbols.py` 与 `tools/reverse/align_binary_surface.py` 已切换到当前 `ISMServer`。

### 1.2 后端基于当前 `ISMServer` 重做提取与补齐

- 当前二进制提取结果：**9,743 个 ELF text 函数 / 5,680 个 ELF artifact 符号**；后端源码声明 **7,381 个**；与当前二进制比对匹配 **4,063 个**，**缺失 0 个**（`docs/analysis/current-baseline/backend-symbol-gap.json`：`missing_count=0`、`missing_by_pkg`/`missing_by_file` 均为空）。
- 针对上一轮复核指出的缺口，已补齐并保持语义化命名与分层导入可解析，覆盖：
  - `protocol/gb28281Server/{server,media,record,sip,device}`：H265 转码链路、ffmpeg/record_pull、媒体缓冲/录像/设备控制/级联/语音对讲相关符号；
  - `protocol/videoServer/localcamera`、`protocol/videoanalysis`：VP8/CGO 入口、I420 转换、帧队列与多分析器；
  - `protocol/modbus`、`protocol/cjt188/cjt188pack`、`protocol/mqtt`、`protocol/DataInterface`、`protocol/S7`、`protocol/bacnet`、`protocol/iec61850`、`protocol/opcua`、`plugs`：SetData、在线状态、采集清理与推送初始化；
  - `flow/poc`、`flow/manager`、`utils/SSE`、`utils/runtimeevent`、控制器新增动作与 `task/ISMScript` 相关符号。
- 所有补齐文件均通过 `gofmt`、`go build ./...`、`go vet ./...`、`go test ./...` 与语义命名门禁（已清理新增代码中全部单字母局部变量/参数/接收者，循环下标 `i` 与测试参数 `t`/`b` 除外）。
- 路由/动作契约保持 545 条 `routeEntry` 与 `routers/router.go` 显式注册、beego `AddAuto` 反射链一致；`contracts/routes.json`、`routes_elf.json`、`elf_functions.json`、`elf_source_paths.json`、`elf_symbols.json` 均已按当前二进制刷新。
- 数据库契约已按当前 `原项目/data/db/ism.db` 对齐为 **74 张表**（`contracts/db.json`、`backend/src/migrations/schema.sql` 与 `seed.sql` 均已刷新，表数一致）。
- 旧基线的 545 路由实现、`repository`/`service`/控制器薄委托分层、`action_dispatcher_parity_test.go` 分发链对拍与既有 `service` 行为单测保持通过；本轮未破坏语义化路径、导入链与可运行入口。

### 1.3 前端基于当前 `app/vendor + 155 chunks` 重做还原与同步

- 入口 bundle 反混淆：`docs/analysis/chunks/deobf/app.5825a598.js` 提取出 **160 条 app 路由（23 条 top-level，159 条 keyed，148 条引用 chunk）**、138 项菜单；`vendor.24841f71.js` 作为第三方依赖来源记录并保持直接依赖，不二次实现。
- 155 个 chunk 全量反混淆并重建页面/组件基线：`docs/analysis/recovered-components.json` 恢复 **163 个组件**（failed=0），`docs/analysis/page_baseline.json` 记录 155 chunks / 145 内容 CSS / 138 页面 / 86 API 路径。
- 路由与页面：`frontend/src/router/index.js` 165 条路由、`frontend/src/views/**` 按业务域迁移；`tools/reverse/gen_ui_api_map.py` 更新为递归扫描 `views/**/*.vue`，重建 `contracts/ui_routes.json` 的页面-API 映射，结果 **507 组页面-API 边 / 117 个带 API 页面 / 367 条带前端 chunk 路由，缺失边 0、chunk 漂移 0**。
- 组件与模板：`verify_template_parity.js` 检查 **163/163** 通过，missingFiles=0；`contracts/ui_routes.json` 的路径/名称/meta 与 `frontend/src/config/ui-routes.json` 对齐。
- 样式：`verify_css_parity.py --gate` 校验当前 **148 个基线 CSS**，全部映射到恢复后的源码样式，**missing=0 / unmapped=0 / drift=0**；`style-rule-map.json` 与 `chunk-15a1519c` 的 `diyReportTemplate.vue` 样式归属已修正。
- i18n：`zh.js` / `en.js` 补齐 `SystemParams.GB28181Server.LogEnable` 与 `LogEnableTip`，当前 `check-quality.js` 统计 **zh/en 各 2,988 个 key，静态 key 2,652 个，缺失 0**。
- 静态资产：当前基线业务静态文件 **3,865 个**，`frontend/public/static` 与 `dist/frontend/static` 均为 **3,865 个业务文件**，与基线清单 **missing=0 / mismatched=0 / missingRequiredAssets=0**；已清理基线中不存在的 3,709 个旧资源并补齐缺失业务素材。
- 模块台账：`docs/analysis/frontend-modules.json` 刷新为当前 155 chunks 来源，678 条目全部保留：651 个模块定义已重新定位到当前 chunk（`sourceFile` 刷新），另 27 条为旧基线的 26 个已移除兼容 shim + 1 个 `locals/localizationMessages.js` 常量迁移条目；`check-quality.js` 统计 `unrecovered=0`、`missingFiles=[]`、`unresolvedExternal=0`。
- 前端门禁：`check-pages.js` total=138/checked=137/missing=0/placeholders=0；`check-quality.js` errorCount=0（i18n 0 缺、markers 0、emptyModules/emptyViews 0、routes 165/165 styled、distCss referenced=141/missing=0）；`check-api-layer.js` apiServices=38/storeModules=5/axiosFiles=2 通过；`npm run build` 通过。

### 1.4 UI 与运行性验证

- `backend/tools/verify_gates.sh` 全量门禁通过：`gofmt` 空、`CGO_ENABLED=1 go build ./...`、`go vet ./...`、`CGO_ENABLED=1 go test ./...`（含协议/数据接口/历史/脚本/语义命名测试）、native `vendorBin/manifest.sha256`、逆向工具链 4 项对拍（路由别名、路由映射、模板 AST、CSS diff、资产清单）、`frontend npm run check` 全部通过。
- Playwright UI 门禁通过（使用宿主浏览器缓存路径）：**138 条菜单路由 + 隐藏/公共路由冒烟测试全通过**，关键页面 computed style / visual 回归测试通过。
- HTTP 实时探测证据保留在 `docs/analysis/http-probe-evidence.json`；隔离运行使用 `dist/frontend/static` 与临时数据库副本，未写入 `原项目/`。
- `原项目/` 只读校验：`git status --porcelain 原项目` 输出 0 行；当前二进制哈希与冻结 manifest 一致。

### 1.5 旧基线到当前基线的差异收口过程

- 旧基线（`FcxServer` stripped + 旧 149 chunks）台账曾记录 10,231 个符号、678 模块与 148 CSS；本轮明确将旧 `docs/analysis/parity/*` 与旧追溯矩阵保留为历史证据，验收改用 `docs/analysis/current-baseline/*` 与按当前 155 chunks 重建的页面/组件/模块/CSS/资产台账。
- 当前二进制相对旧基线新增/变化的符号缺口已全部补入 `backend/src`，当前比对结果为 **missing=0**；当前前端新增 chunk 与路由已通过 138 菜单页面、165 路由和 507 页面-API 边闭环。
- 旧基线 26 个已移除兼容 shim 与 1 个迁移常量条目保留记录，不计入当前缺失；当前 155 chunks 中实际模块定义已全部重新绑定至当前 `sourceFile`。

## 2. 缺失项

**业务符号/路由/页面/组件/样式功能缺口：0。**

| 检查项 | 状态 | 说明 |
|---|---|---|
| 当前二进制业务符号 | **0 缺失** | 9,743 ELF 函数 / 5,680 artifacts 比对；7,381 后端声明；4,063 匹配，`missing_count=0` |
| 后端路由/动作 | **0 缺失** | 545 路由契约与分发链对拍通过 |
| 前端页面/组件/模块/样式 | **0 缺失** | 163/163 模板、148/148 CSS、678 模块台账无 unrecovered/missing |
| 静态资产 | **0 缺失** | 3,865 个业务文件 missing=0 / mismatched=0 |
| i18n | **0 缺失** | zh/en 各 2,988 key，缺失 0 |
| 运行性：Linux + CGO 交叉构建 | 环境受阻（非功能缺失） | 当前为 macOS darwin/arm64；需 Linux 容器执行 `verify_linux_cgo.sh` |
| 运行性：真实 RTMP / GB28181 视频流 | 环境受阻 | 无真实摄像头/推流端；已完成协议编解码单测、端口监听与静态链路验证，不声称真实流对拍通过 |
| 运行性：GPU / ONNX 推理、硬件视频编码器 | 环境受阻 | 无对应硬件；已完成配置读写与调度链路验证，不声称硬件实测通过 |
| 依赖闭包 | 受控差异，未强行引入未使用模块 | 当前二进制 `go version -m` 列出 413 个依赖/替换 token（含传递依赖与本地 replace），`backend/src/go.mod` 保留实际编译所需 127 个模块；业务实际引用的第三方库均直接引用，未使用的可选集成依赖未空引入以免破坏构建 |

## 3. 不一致项

1. **旧/新基线台账并存**：`docs/analysis/parity/backend-symbol-gap.json`、旧 `alignment-traceability.json` 仍保留旧 `FcxServer` 符号分类（10,231 条，`businessUnresolved=0`）作为历史追溯；当前验收事实以 `docs/analysis/current-baseline/backend-symbol-gap.json`（9,743 ELF 函数 / 5,680 artifacts / 7,381 声明 / 4,063 匹配 / 0 missing）为准。两者符号统计口径不同，不应混用。
2. **前端模块台账中的旧条目**：678 条目里 651 个模块已定位到当前 155 chunks；26 个旧兼容 shim 在当前 chunk 中已不存在（`status=shim_removed`，不参与缺失判定），1 个常量条目已迁移至 `locales/localizationMessages.js`；当前 chunk 实际定义均已绑定。
3. **`docs/analysis/frontend-api-calls.json` 为空数组**：该旧文件为旧工具占位产物；当前页面-API 契约以 `contracts/ui_routes.json` 与 `docs/analysis/parity/api-contract.json` 为准（507 页面-API 边，0 缺失）。
4. **`page_baseline.json` 中 10 个 `unmapped_chunks`**：为当前静态页面对应关系表中无独立菜单页面的 chunk（非缺失页面/组件）；163 个组件已全部从当前 chunk 恢复并通过模板门禁。
5. **依赖数量差异**：当前二进制包含大量传递依赖、驱动/协议可选依赖与 25 个本地 replace；后端仅保留实际编译/运行引用的 127 个模块。未引入项不影响当前构建与已实现功能，若后续启用对应可选集成需按需追加依赖与 replace。
6. **运行环境项未实测**：Linux+CGO、真实视频流、GPU/ONNX/硬件编码在当前 macOS 环境无法执行，已在缺失项中逐项标注；其余构建、单测、门禁、Playwright UI 冒烟与视觉样式已实测通过。

## 4. 冲突与决策记录

1. **旧基线真实性冲突**：原计划复核发现 `原项目/` 已被替换为新 `ISMServer` 与新增 `app/vendor`/155 chunks，旧 `parity/*` 与旧 sha 不再代表当前基线。决策：重新冻结 `docs/analysis/current-baseline/`，以当前文件哈希、二进制符号比对与当前 chunk 重建台账为验收事实；旧产物保留用于差异对照但不再作为绿灯依据。
2. **补齐符号与语义命名门禁冲突**：为快速补齐缺口新增的 `current_symbols.go` 曾使用单字母接收者/变量，违反 `semantic_gates_test.go`。决策：统一重命名为语义化名称（如 `symbol`、`buffer`、`transcoder`、`readBytes`、`writtenBytes`、`frameWidth/frameHeight`），未放宽门禁规则。
3. **补齐符号与 Go 编译/导入链冲突**：新增符号必须保持包路径、反射注册、545 路由与 `action_dispatcher` 分发链可解析。决策：按现有分层落位，不创建不可达兼容文件；`go build`/`go vet`/`go test` 全通过后保留。
4. **前端视图域目录与旧工具路径假设冲突**：视图迁入 `views/<domain>/` 后，旧 API 扫描与路由映射工具只匹配扁平路径，导致页面-API 边缺失。决策：更新 `gen_ui_api_map.py`、`build_route_map.js`、`sync_route_aliases.js` 递归扫描域目录，重建映射后 0 缺失。
5. **CSS webpack 解析与 parity 归一化冲突**：`app.css` 中相对字体路径在构建时解析失败，改为 `/static/fonts/iconfont.*` 公共路径；同时为 `diyReportTemplate.vue` 补齐 `chunk-15a1519c` 规范 `<style>` 归属，使 `npm run build` 与 `verify_css_parity.py --gate` 同时通过。
6. **i18n 新页面键缺失**：当前 `GB28181Server` 页面新增 `LogEnable/LogEnableTip` 文案，`zh.js/en.js` 同步补齐，保持静态门禁 0 缺。
7. **第三方依赖取舍**：`vendor` 中第三方库与原始 SDK 直接引用/识别，不二次实现；未实际引用的可选 Go 依赖未强行写入构建链，避免引入无法编译的无关模块，差异记录在「不一致项」与「缺失项」。
8. **`原项目/` 只读**：全程仅读取/哈希/复制到临时隔离目录；最终复验 `git status --porcelain 原项目` 为 0 行。

## 5. 结论

1. **当前基线功能可追溯性达标**：当前 `ISMServer` 二进制 4,063 个匹配业务符号 **0 missing**；545 路由/动作分发链零缺口；当前 155 chunks、163 组件、148 CSS、138 菜单页面、507 页面-API 边与 3,865 业务静态资产均 0 缺失/mismatch。
2. **UI 与静态基线达标**：`check-pages`、`check-quality`（i18n 0 缺、0 marker、0 empty fallback、165/165 styled route）、模板 163/163、CSS 148/148、资产清单 3,865/3,865 全部通过；`npm run build` 通过。
3. **可运行性与门禁达标**：`backend/tools/verify_gates.sh` 全段通过，含 Go 构建/测试/语义命名门禁、native 资产、逆向对拍与前端质量门禁；Playwright 138 菜单路由冒烟与视觉 styles 回归通过；HTTP 隔离探测证据保留。Linux+CGO、真实视频流、GPU/硬件编码因当前环境不可用已如实列入缺失项，未虚假声明通过。
4. **报告与只读边界达标**：本报告严格保留「已实现项 / 缺失项 / 不一致项 / 冲突与决策记录 / 结论」五章节；`原项目/` 无任何改动，当前基线哈希与冻结清单一致。

最终复验快照：`原项目/ISMServer` SHA-256 `97485b7a34c866db0b0de89b1c254bb6685f33f1e75458d06655711e01521819`；`git status --porcelain 原项目` 0 行；当前 baseline manifest 5,279 文件；backend gap `missing_count=0`；frontend check `errorCount=0`；template parity 163/163；CSS parity 148/148；asset parity 3,865/3,865；Playwright 已通过。
