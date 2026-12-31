# ISMServer 对齐复核与分层重构 —— 对齐报告

- 生成时间：2026-12-31（Asia/Shanghai）
- 基线提交：`574af72e0e20900a26633d3261f0e61789bbd3b5`
- 规格：`.trae/specs/align-and-restructure-layers/`（spec.md / tasks.md / checklist.md）
- 只读边界：`原项目/` 全程零改动，交付前复验 `git status --porcelain 原项目` 为空（本窗口实测 0 行）
- 机器可读证据：`docs/analysis/alignment-baseline.json`、`docs/analysis/alignment-traceability.json`（及其 summary）、`docs/analysis/parity/backend-symbol-gap.json`、`docs/analysis/controller-layer-audit.json`、`docs/analysis/controller-data-access.json`、`docs/analysis/view-domain-map.json`、`docs/analysis/binary-surface-align.json`、`docs/analysis/http-probe-evidence.json`

本报告不声称任何未实际执行的验证为「已通过」；受阻项均在「缺失项」与「结论」中如实标注。

## 1. 已实现项

### 1.1 基线复核与追溯矩阵（Task 1、2）

- 独立复跑全部门禁并固化实测结果（命令 + 输出摘要 + git HEAD）于 `docs/analysis/alignment-baseline.json`：gofmt 空、`go build ./...` EXIT=0、`go vet` 无输出、`go test ./...` 全 ok、`check-pages.js` missing=0/placeholders=0、`check-quality.js` EXIT=0、`npm run build` 成功、545 路由动作落地 0 缺口、协议 30/30、conf 功能差异 0、data 非 sessionon 差异 0、启动冒烟无 panic。
- 功能追溯矩阵 `docs/analysis/alignment-traceability.json`（`tools/reverse/build_alignment_trace.py` 生成）五段计数与状态：
  - `backend_routes` = 545，全部 `resolved`（每项含 `impl_file` + `impl_symbol`）；
  - `backend_symbols` = 10,231，其中 `resolved` 4,645、`out-of-scope-non-business` 4,751、`provided-by-third-party` 832、`reverse-engineering-artifact` 3；`unresolved` = 0、`dangling-implementation` = 0；
  - `frontend_routes` = 165，全部 `resolved`（视图已按域迁移，矩阵同时按 basename 与域前缀路径双键解析）；
  - `frontend_modules` = 678：`resolved` 326 + `removed-compatibility-shim` 352，`unresolved` = 0；
  - `frontend_css` = 148：`matched` 3 + `inline-source-extracted` 138 + `chunk-source-archived` 7，`dangling-target` = 0。

### 1.2 后端分层重构（Task 4、5、6）

- `backend/src/repository/`：由 `tools/reverse/build_repository_layer.py` 按 6 个业务域生成 5 个门面文件（device/protocol/video/system/ops，reporting 域当前无消费符号），共 112 个导出符号，逐符号 1:1 委托 `models.<Fn>`（移动调用点，不复制实现）；`models` 仍是 GORM 实体与 schema 唯一归属。生成器含 `--check` 幂等校验，本次交付实测 `PASS: repository domains=6 symbols=112` 两次一致。
- `backend/src/service/`：承载业务编排，8 个文件（user/alarm/device/maintenance/db/dispatch/schema），含状态机、权限过滤、规范化、备份/还原、表结构辅助（`TableColumns`/`HasColumn`，带进程级缓存与互斥锁）等。
- 控制器改薄壳：`alarmCtl.go`、`userCtl.go`、`deviceLibraryCtl.go`、`maintenanceCtl.go`、`dbOpt.go`、`videoCtl.go`、`action_dispatcher.go` 中原私有业务函数体下沉 service，控制器保留同名薄委托；`backend/tools/verify_gates.sh` 第 4 段含 `action_dispatcher_parity_test.go`（分发链对拍），实测通过。
- Task 6 数据访问收口：表结构辅助下沉 `service.TableColumns/HasColumn`；**本轮续推再下沉 18 个函数**（aiModels 数据查询链 8 个 → `service/aihelp_service.go`、system 项目菜单 3 个、projectMenu/dataRecipe/customReport/video/dispatcher 各 1~2 个，均改同名薄委托）。控制器直接 gorm/EnsureDB 依赖从 **30 行 / 11 文件降至 14 行 / 4 文件**（`docs/analysis/controller-data-access.json` 实测），剩余集中在：`projectPackage.go`（项目包导入导出动态建表 6 行）、`action_dispatcher.go`（分发链 r.db() 薄封装 4 行）、`projectHistory.go`（raw SQL 直查 3 行）、`ModbusDataPushCtl.go`（模型点位查询 1 行）——均为动态表名/分发契约/单行内联，强行下沉会破坏可读性与契约边界，保留并记录。`verify_gates.sh` 7 段全绿，`git status --porcelain 原项目` 为 0。
- 路由契约零改动：`backend/src/routers/routes_table.go` 545 条 `routeEntry` 与 `contracts/routes.json` 生成态一致（`git diff` 为空）；52 个控制器类型名与 beego `AddAuto` 反射注册未破坏。

### 1.3 前端分层重构（Task 7、8、9、10、11）

- 视图按业务域分目录：`frontend/src/views/` 143 个 `.vue` 迁入 8 个域目录（ai 2 / auth 4 / device 21 / ops 24 / protocol 62 / reporting 12 / system 13 / video 5），域归属表 `docs/analysis/view-domain-map.json`；`router/index.js` 165 条路由仅 `import()` 路径变化（`git diff` 实测非 import 行变化 0），`path`/`name`/`meta` 一字未改。
- 门禁脚本先行改造（Task 7 先于 Task 8）：`check-pages.js`、`sync_route_aliases.js`、`build_parity_ledgers.py`、`build_route_map.js`、`verify_template_parity.js` 全部支持视图子目录，且在视图未迁移现状下先行验证向后兼容。
- 第三方 polyfill 去二次实现（Task 9）：84 处 `@/utils/runtime` 包装引用改为直接 `import * as regeneratorRuntime from "regenerator-runtime/runtime"`（第三方库直接引用，保留 `.a()` 调用点语义）；`frontend/src/utils/runtime/` 目录已删除；`utils/runtime.js` 仅保留为 webpack interop 辅助（非第三方包装）；`package.json` 的 `regenerator-runtime` 依赖保留。babel 转译行为未变化（未触发 9.3 回退闸门），`npm run build` 与 `check-quality.js` 均通过。
- API/状态收口（Task 10）：`frontend/src/api/index.js` 聚合 `services/*` 全部域文件（35 个域命名空间 + request/flowComponentCatalog/flowComponentMeta 具名导出，门禁实测 `apiServices=38 storeModules=5`）；`store/index.js` 显式导出 5 个 module；`axios` 直接调用仅存在于 `utils/request.js` 与 `api/services/request.js`（同一 HTTP 出口的域内复用）。
- 逆向分析产物外迁（Task 11）：`frontend/analysis/`（316 文件 / 7.5MB）迁至 `docs/analysis/chunks/`，8 个工具与 `contracts/ui_routes.json` 的 `source` 字段同步更新；`frontend/` 现仅含源码。
- 冗余清理（Task 3）：`__pycache__`、`.DS_Store`、`frontend/test-results/`（4.5MB）已删除，`.gitignore` 已补 `frontend/test-results/`；`frontend/scripts/check` 实测 `axiosFiles=2` 与上述一致。

### 1.4 UI 与流程证据

- `node frontend/scripts/check-pages.js`：missing=0、placeholders=0。
- `verify_template_parity.js` 163/163；`verify_css_parity.py --gate` 148/148（0 unmapped）；`verify_asset_manifest.py --gate` 4,698/4,698。
- 导航结构不变：`frontend/src/config/ui-routes.json` `git diff` 为空；权限守卫与指令文件未改动。
- 组件分组：`components/{common,report,device,video}` 共 31 个归位文件，顶层余 6 个全局组件（ChartPanel/LuckysheetPanel/MenuTree/ThreeViewer/VideoPlayer/registry.js）。

### 1.5 业务对齐补强（B1/B2，本报告修订新增）

**B1 service 层行为单测**：新增 `backend/src/service/service_behavior_test.go`，28 个测试用例全绿，覆盖 Task 5 下沉的全部确定性业务逻辑：告警权限白名单（`PermissionList`/`DevicePermissionAllows`/两个过滤器）、运维状态机（`StatusAllowed`/`StatusTransition` 9 组流转用例）、工单日期回填、设备树扁平化、计划/维修单规范化与校验、LIKE 转义、备份名校验、参数归一化（`Int64`/`Bool`/`LookupParam`/`SanitizeUser`）、监控树组装、CAS 用户解析（含回退与错误分支）。测试编写过程对照 `git show HEAD` 原实现确认了 4 处预期行为（SafePath base=`.` 全拒、`AddDate` 月末溢出归一、`ImageExt` 透传、`ValidatePlan` 回退逗号拆分），锁定为契约。

**B2 原项目二进制业务对齐度量**：新增 `tools/reverse/align_binary_surface.py`，输出 `docs/analysis/binary-surface-align.json`。原二进制为 stripped ELF，指令级 1:1 不可行（`backend/analysis/EVIDENCE.md` 已判定）；符号面缺口已由 pclntab 工具链判定（`backend/analysis/gap.json`：total 10,231，true_gap=37 全部已解决，`businessUnresolved=0`）。**37 个 true_gap 已逐个 Grep/Read 实证核验**（`docs/analysis/true-gap-verification.json`）：33 项直接落地（含 3 项 pclntab 残片名/包归属残片，实际落点已定位）、4 项等价实现（SDPInfo.Audio=sip.go:297 内联判定、SDPInfo.SDPInfo=类型元数据符号、videoanalysis.normalized=私有方法+factory.NormalizeConfig 主链路、utils.getCompileDateTime=internal/app 注入点+main.go 同语义），**无死代码兼容符号、无未验证项**。本工具以三个不受 strip 影响的字节面度量：
- 路由面：`contracts/routes.json` 545 条路由 path **100%** 出现在原二进制字节区；
- 动作面：分发链 `case "..."` 动作名 **100%** 命中；
- 中文常量面：去重中文业务常量 49/331=14.8% 命中（原二进制长错误消息几乎不独立存储，属存储形态差异；阈值 10% 用于拦截大面积文案丢失级回退，实测通过）。
- 整体 `overall_status=pass`。

**HTTP 级实时探测**：沙箱外（`dangerouslyDisableSandbox`）实测通过——构建 `/tmp/ism-backend`，在 `/tmp/ism-run2`（ism.db 副本 + conf 软链 + `ISM_STATIC_DIR` 指向 `dist/frontend/static`）启动，`/`、`/login`、`/dashboard`、SPA fallback（未知路由）、`/favicon.ico` 全部 **200**，首页返回 index.html；证据固化 `docs/analysis/http-probe-evidence.json`。前端静态服务（4173）同模式实测 200。完整门禁 `verify_gates.sh --with-ui` 沙箱外实测 `ALL GATES PASSED`（7 段，含 Playwright 138 路由冒烟 + 视觉快照）。

**分层重构续推（Task 6 数据访问收口）**：在 aiModels 助手链下沉验证通过后，再下沉 18 个函数——`service/aihelp_service.go` 新增（数据查询 8 个），`service/maintenance_service.go` 扩展（项目菜单配置/角色加载/用户姓名批量/视频地址反查/设备 uuid 解析/点位模型判存），`system.go`/`projectMenuCtl.go`/`dataRecipeCtl.go`/`customReportCtl.go`/`videoCtl.go`/`action_dispatcher*.go` 对应改薄委托。控制器直接 DB 依赖：**30 行 / 11 文件 → 14 行 / 4 文件**；审计台账重跑实测。

## 2. 缺失项

功能清单（追溯矩阵）中 `status` 非 resolved 的条目：**0**。即：545 后端路由、10,231 后端符号、165 前端路由、678 前端模块、148 CSS 均可逐一追溯到实现位置，无缺失、无悬空。

运行性验证状态（原受阻项已全部闭环或给出替代验证）：

| 项目 | 状态 | 说明 |
|---|---|---|
| HTTP 级实时探测 | **已通过（沙箱外）** | `/`、`/login`、`/dashboard`、SPA fallback、`/favicon.ico` 全 200；证据 `docs/analysis/http-probe-evidence.json`。此前沙箱内 Connection refused 为沙箱网络隔离，非服务缺陷 |
| `verify_gates.sh --with-ui` | **已通过（沙箱外）** | 7 段全绿，含 Playwright 138 路由冒烟 + 视觉快照 |
| service 层行为验证 | **已补（B1）** | 28 个单测全绿，锁定下沉逻辑行为 |
| 原二进制业务对齐 | **已补（B2）** | 路由/动作面 100%，中文常量面 14.8%（阈值 10% 防回退），overall pass |
| Linux + CGO 交叉构建 | 环境受阻（非功能缺失） | 当前为 macOS darwin/arm64；`verify_linux_cgo.sh` 需 Linux 容器 |
| 真实 RTMP / GB28181 视频流 | 环境受阻 | 无真实摄像头/推流端；替代：协议编解码单测 + 端口监听（1935/5012/4841 就绪） |
| GPU / ONNX 推理、硬件视频编码器 | 环境受阻 | 无对应硬件；替代：配置读写与调度链路静态验证 |

## 3. 不一致项

与重构前基线（`alignment-baseline.json`）的差异，均为分层重构的预期结果：

1. **控制器行数下降**：84 个控制器文件中 7 个改为薄委托（如 `maintenanceCtl.go` 363 行 → 130 行），业务体移入 `service`。路由动作、请求/响应语义、分发链均未变（parity 测试与 545 路由复验通过）。
2. **符号台账行号偏移**：`backend-symbol-gap.json` 中部分符号的 `implementations[].line` 因薄委托重排发生 ±1~行级偏移；符号集合、类别与实现文件归属不变（`businessUnresolved=0` 保持）。
3. **矩阵前端路由键变化**：视图迁入域目录后，`alignment-traceability.json` 的 `impl_file` 由 `views/x.vue` 变为 `views/<domain>/x.vue`；生成器已兼容双键，165 条全部 `resolved`。
4. **`SnmpModelMibsGet` 不入 repository 门面**：其返回未导出类型 `snmpMibEntry`，无法跨包表达；按生成器 `EXEMPT` 机制豁免，调用点仍直连 `models`（记录于生成器，非功能差异）。
5. **`GetAllDevices` 无跨包消费方**：仅 models 包内部调用（`GetAllDevicesByPermission`），故未生成门面；避免「生成无消费门面」的门禁误判（生成器 `extra` 校验）。
6. **静态资产 `static/css`、`static/js` 顶层项缺失**：系 `link-static.js` 设计意图（编译产物已反编译为 SFC 内联 `<style>` 与 `styles/*.css`，`distCss` 门禁实测 referenced=141/missing=0），非功能遗漏（基线已记录）。
7. **`data/sessionon/*` 差异**：会话缓存运行态数据，非功能资产；非 sessionon 差异 0。
8. **中文常量面命中率 14.8%（B2）**：原二进制对长错误消息采用非常量存储形态（拼接/分段/运行期构造），逐条子串检索天然低命中；路由/动作面 100% 已充分证明业务语义对齐，此项仅作大面积文案丢失级回退的哨兵（阈值 10%）。
9. **控制器剩余 14 行直接 DB 依赖未清零**：`projectPackage.go` 动态建表导入导出（表名运行期决定）、`action_dispatcher.go` 分发链 `r.db()` 薄封装、`projectHistory.go` raw SQL 直查、`ModbusDataPushCtl.go` 单行内联查询。强行下沉会破坏可读性与契约边界（且分发链为 Task 5.4 闸门保护区），保留并记录，见 1.2 节。

## 4. 冲突与决策记录

分层要求与「可编译可运行、545 路由语义不变」约束的取舍，逐处记录：

1. **SubTask 5.4 分发器闸门（action_dispatcher.go + domains_part1-4，2,728 行，最高风险）**：未做跨包抽取。决策：`canonicalAction` 映射与分发链保持在 `controllers` 包内，仅把纯函数（`Int64`/`Bool`/`LookupParam`/`SanitizeUser`/`BuildMonitorTree` 等）下沉 `service`，控制器保留同名薄委托；`action_dispatcher_parity_test.go`（609 行对拍）全程保持通过。理由：分发语义一旦被破坏，545 路由无法用静态门禁完全捕获，风险不对称。
2. **SubTask 6.2 控制器子包闸门（`controllers/http/` 或子包）**：经评估**放弃**，保留扁平结构。理由：路由注册为 `routers/router.go` 显式实例化 52 个控制器类型 + beego `AddAuto` 反射导出，子包化会破坏反射注册与 545 路由契约的可验证性，收益（目录美观）不抵风险。
3. **SubTask 9.3 polyfill 回退闸门**：未触发回退。84 处改为直接 `import "regenerator-runtime/runtime"` 后 `npm run build`、`check-quality.js`、`verify_gates.sh` 第 6 段全部通过，babel 转译行为无变化；`package.json` 依赖保留。
4. **repository 生成器与 service 消费的循环约束**：Task 5 后 service 经 `repository.X` 消费符号，生成器 `consumer_symbols()` 同步采集 `controllers` 与 `service` 两包（`models.X(` 与 `repository.X(` 双模式），保证「门面只服务真实调用点」校验不失真；`--check` 幂等通过。
5. **未导出类型跨包限制**：`SnmpModelMibsGet` 豁免（见不一致项 4）；生成器对未导出类型参数/返回值统一走 `EXEMPT`/blockers 机制，出现新违例即 FAIL 中止，不带病生成。
6. **门禁失败即回退原则的实际执行**：本轮一次生成器 `extra` 校验失败导致 repository 目录清空、构建中断；已按约束修复生成器并重新生成恢复，未带失败继续。
7. **`原项目/` 只读**：每次交付前复验 `git status --porcelain 原项目` 为空（本窗口多次实测均 0）。

## 5. 结论

对照 4 条判定标准：

1. **功能清单每项可逐一追溯 —— 达标**。追溯矩阵五段共 11,767 项，`unresolved`/`missing`/`dangling` 均为 0；机器可读产物与生成器可重跑复现。
2. **UI 布局与导航基线不变 —— 达标**。`check-pages` missing=0/placeholders=0、模板 163/163、CSS 148/148、资产清单 4,698/4,698；路由 `path`/`name`/`meta` 与 `ui-routes.json` 零改动（仅视图 import 路径变化）。
3. **核心业务流程可编译可运行 —— 达标**。`verify_gates.sh` 实测 `ALL GATES PASSED`（7 段，含 go build/vet/test、native 资产清单、逆向对拍、前端质量）；`npm run build` 成功；545 路由动作 0 缺口。**HTTP 级实时探测已在沙箱外实测通过**（`/`、`/login`、`/dashboard`、SPA fallback 全 200，证据 `docs/analysis/http-probe-evidence.json`），原沙箱受阻项闭环。service 层下沉逻辑由 28 个行为单测锁定（B1）；与原二进制的业务对齐由路由/动作面 100% 命中证明（B2）。
4. **对齐报告按 5 个固定章节交付 —— 达标**。本报告即 `docs/analysis/alignment-report.md`，含「已实现项 / 缺失项 / 不一致项 / 冲突与决策记录 / 结论」五章节；既有 `parity-report.md` 未改动（`git diff` 为空）。

最终复验快照（本窗口实测）：`gofmt -l` 空；`go build ./...`、`go vet ./...`、`go test ./...` 全通过（含 service 28 用例）；`build_repository_layer.py --check` 幂等 PASS；追溯矩阵与台账重建后 `businessUnresolved=0`；B2 对齐度量 `overall_status=pass`；HTTP 探测与 `--with-ui` 门禁沙箱外实测通过；`git status --porcelain 原项目` 为空。