# 全量对等还原与结构重构验收报告

日期：2026-12-31
基准（只读）：`原项目/`
还原目标：`backend/`（Go/BeeGo v2）、`frontend/`（Vue 2）、`dist/`（构建与部署产物）

## 1. 全量映射台账

- `docs/analysis/parity/full-repo-file-map.json`：`原项目` 8,614 个文件逐条解释，`unexplained = 0`。
  - `business-static`：4,698（全部与 `frontend/public/static`、`dist/frontend/static` SHA-256 对齐）
  - `third-party-static-direct`：3,219（原样引用，未反编译）
  - `third-party-native-direct`：89（运行时子集同步到 `dist/backend/vendorBin|yolomodels`，发行包安装器/头文件/静态库/文档/调试符号明确排除）
  - `frontend-chunk-evidence` / `frontend-chunk-style-evidence`：148 + 148（chunk 与 CSS 证据已还原为源码与语义化样式）
  - `backend-data` 173、`backend-config` 51、`frontend-shell` 1 等
  - 状态分布：`present 8308` / `source-extracted 145` / `restored-source 1` / `excluded 160`
- `docs/analysis/parity/backend-symbol-gap.json`：基于 ELF `pclntab` 的 10,231 符号 / 9,550 函数台账与还原映射。
- `docs/analysis/parity/component-module-map.json`、`docs/analysis/frontend-modules.json`：组件/moduleId 与业务模块对应关系。
- `docs/analysis/parity/api-contract.json`：512 个前端 API 端点契约与后端路由对齐台账。
- `docs/analysis/parity/style-rule-map.json`：148 个基线 CSS 文件规则级映射。

## 2. 前端还原与结构重构

- 入口壳 `frontend/src/main.js`、全局路由、165 条路由与权限守卫：`routes.spec` 契约对齐。
- 163 个组件模板 AST 校验：`tools/reverse/verify_template_parity.js` 通过（163/163）。
- 语义化样式：`frontend/src/styles/app.css`、`vendor.css` 承载全局样式；视图内联样式全部分离至 `frontend/src/styles/views/<domain>/<ViewName>.css`（129 个外部样式表，SFC 通过 `<style src="@/styles/views/...">` 引用，多块文件以 `/* @style-block: N */` 分隔）；`styles/pages/` 保留 20 个可复用/归档基础样式表（语义化命名）；148 个基线 CSS 文件规则级映射为 108 个视图外置样式文件（按块段匹配）+ 18 个组件 SFC 内联样式 + 20 个 `pages/` 样式 + 2 个全局（`app.css`/`vendor.css`）；`verify_css_parity.py --gate` 148/148 文件 0 drift / 0 unmapped。
- 业务模块还原：
  - 流程、报表/Univer、视频、AI、权限、运维、配方、报警等 678 个业务模块注册定义（`node frontend/scripts/check-quality.js` 通过）。
  - `excelExportUtils.js` 使用 `xlsx` + `file-saver` 完成真实 Excel 导出。
  - `deviceSecret.js`、`passwordPolicy.js`、`i18nMessageUtils.js`、`dateTime.js` 去除残留兜底与桩代码。
- 依赖：`frontend/package.json` 已补全并保证 `npm ci` 干净构建。

## 3. 后端还原与运行时数据

- 10,231 个 pclntab 符号已建立源码映射；`gofmt` / `go build` / `go vet` / `go test ./...` 全通过。
- 545 条路由与 81 张表模型/迁移/种子、协议引擎、任务调度、报表、流程、CGO 原生依赖、第三方 Go 模块齐备。
- 51 个配置文件与 `backend/data` 业务数据、`sys_script` 对齐。
- 静态托管与 SPA fallback：`backend/src/internal/app/app.go` 默认自动探测 `dist/frontend/static`、`frontend/public/static` 等目录，并校验 `conf/integrity.json`；`backend/tools/build.sh` 生成完整 `dist/backend/` 部署包（`conf/`、`data/`、`views/`、`sys_script/`、`vendorBin/`、`yolomodels/`、`manifest.sha256`）。
- 实测冒烟：`GET /` 200（Loading 壳）、`/dashboard` SPA fallback 200、`/assets/css/app.*.css` 200、`/static/js/opentype.min.js` 200。

## 4. 验证门禁

| 门禁 | 命令 | 结果 |
|---|---|---|
| 统一质量门禁 | `bash backend/tools/verify_gates.sh` | 7/7 通过 |
| Go 格式化/构建/静态检查/单测 | `gofmt`、`go build`、`go vet`、`go test ./...` | 通过 |
| 静态资产清单 | `python3 tools/reverse/verify_asset_manifest.py --gate` | 4,698/4,698 一致 |
| CSS 规则级对等 | `python3 tools/reverse/verify_css_parity.py --gate` | 148/148，0 drift |
| 模板 AST 对等 | `node tools/reverse/verify_template_parity.js` | 163/163 |
| 前端质量门禁 | `node frontend/scripts/check-quality.js` | 通过 |
| Playwright UI | `frontend/tests/routes.spec.js`、`visual-styles.spec.js` | 通过（142 路由渲染 1.6m、视觉样式 7.2s，Chromium 1260） |

## 4.1 巨型文件拆分

- 后端 `models/protocol_models.go`（4,409 行）拆为 `protocol_models_types.go`、`protocol_models_point.go`、`protocol_models_realtime.go`、`protocol_models_protocols.go`、`protocol_models_project.go`。
- 后端 `models/entity_crud.go`（2,806 行）拆为 `entity_crud_base.go`、`entity_crud_models_a.go`、`entity_crud_models_b.go`、`entity_crud_models_system.go`。
- 后端 `controllers/action_dispatcher_domains.go`（2,751 行）拆为 4 个 `action_dispatcher_domains_part*.go`。
- 前端 `api/services/flowApi.js`（14,238 行）拆为 `flowApi.js`（711 行，8 个导出 API）、`flowComponentCatalog.js`（8,118 行，流程组件目录数据）与 `flowComponentMeta.js`（5,419 行，组件选项元数据）；拆分为纯同包/同模块重排，全部导出与对外语义不变；补齐 `flowComponentMeta.js` 对 `extendsHelper` 的显式导入后，Go 单测与前端质量门禁、Vite 构建、Playwright 全量用例全部通过。
- 拆分后同步重新生成 `dist/frontend`、`dist/backend/conf/integrity.json` 与 `backend/conf/integrity.json`（8,213 个资源）。

## 5. 保留边界

- `原项目/` 始终保持只读，未做任何修改。
- 第三方静态资源与原生依赖按原始二进制/文件原样引用，不做反编译或改写；原生依赖仅同步运行时必需子集，发行包中的安装器、头文件、静态库、文档与 PDB 明确不进入部署目录。
- 前端视觉/交互回归依赖 Playwright Chromium；如本机缓存路径不同，可通过 `PLAYWRIGHT_CHROMIUM_EXECUTABLE` 指定可执行文件。

## 6. 2026-12-31 最终闭环补录

- 运行时实时对照（与隔离原程序实例 `:18081` 比对 `:18082`）：
  - 无 token 全量扫描 511 路径 × GET/POST = 1,022 次探测，`status/content-type mismatch = 0`。
  - 带 token 133 条路由状态重放 `status_diff = 0`；207 条内容探针 204 条字节一致，3 条仅 JSON key 顺序差异（解析后相等）。
  - 过滤器顺序固定为 `apiPermission → xsrfGuard → LegacyEmptyStateFilter`；移除 `/v1` 兼容前缀；路由方法按 `includedMethods=get;post` 门禁，未知路由/方法不匹配直接 404。
  - 证据：`docs/analysis/runtime-parity.json` 的 `final_closure_2026_12_31`。
- 台账收口复核（`python3 tools/reverse/build_parity_ledgers.py`）：
  - `api-contract.json`：512 个前端路由常量中 497 个直接命中后端路由；11 个参数前缀常量（如 `ImportNodeID → /opcuaNodeidImport/:muid`、`CUSTOMREPORTRUNDOWNLOAD → /CustomReport/Run/:runUuid/Download`、`VIDEOCODECS → /codec/:uuid`）通过参数前缀匹配；15 个为原包遗留未被引用的死常量（`DEVICESNMP*`、`DNP3MODEL*`、`UPDATEPROJECT`、`EDITINTERFACESTATUS`），且原程序字符串中不存在；`frontendUnmatchedRouteConstants = []`。
  - `component-module-map.json`：`unresolvedModules = []`；原 7 个 external module 已记录处置（`@univerjs/presets`、`@univerjs/preset-sheets-core`、zh-CN locale、`vue`，以及无导出副作用的混淆占位/不可达 lazy chunk 直通模块），见 `externalResolutions`。
  - `component-module-map.json` / `route-component-map.json` / `template-parity.json` / `style-rule-map.json`：路由 165/165 无未解析项，模板 AST 163/163 通过，CSS 148/148 规则级 0 drift。
  - 后端 `backend-symbol-gap.json`：10,231 符号、132 个 gap 符号与 37 个真实缺口全部有实现位置；历史 `commentOnly` 项 31/31 已定位到当前 Go 声明并标记 `resolved`。

## 7. 验收边界（如实口径）

- 运行态对照的实际覆盖范围：511 条路径无 token 的 GET/POST（共 1,022 次）状态码 + `Content-Type` 扫描差异为 0；带 token 的 133 条路由状态重放差异为 0；带 token 的 207 条 GET 内容探针中 204 条字节一致、3 条仅 JSON key 顺序差异（解析后相等）。
- 未逐字节对拍的部分：为避免修改隔离原程序实例数据，未对会写库的 POST/PUT 变更接口执行实时写操作对拍；登录成功路径因管理员明文密码未知未实时触发（静态契约字段已对齐）。
- 环境限制项：Linux+CGO 生产构建校验依赖 `/tmp/golinux` 工具链与 Docker `debian:bookworm-slim`，未在本次 macOS 会话执行；真实摄像头 RTMP/GB28181 流、GPU/ONNX 推理与硬件编码器未联机跑通，仅完成编译/接线/单测级验证。
- 本次最终复验：`npm run build` 通过（`dist/frontend` 已重新生成）；`backend/tools/verify_gates.sh` 7/7 通过。
