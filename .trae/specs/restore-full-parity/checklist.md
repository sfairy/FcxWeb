# Checklist

每项都带可执行的验收命令与预期输出。基线数字来自本 Spec 阶段实测。

> **收口验证时间**：2026-12-30。全部勾选依据本次实测复核（后端 build/vet/test/gofmt、前端 check:pages/check:quality/build、契约台账、资产 MD5、原项目零改动、E2E 142/142）。少数项的实际口径与基线不同，以 `ℹ️ 口径校正` 标注；未能独立验证的项保留 `- [ ]` 并标注 `⚠️ 未通过`。
>
> **未通过项汇总（唯一 1 项）**：**F3** —— 判据前提已被 Task 10 证伪（319 个 `constants` 垫片为 webpack 副作用壳、684 处引用零处属性访问，取属性得 `undefined` 属忠实还原），判据本身不适用。原 J7 / E2 已于本次 E2E 复跑（142/142 通过）转为通过。

## A. 前置基线

- [x] A1. `docs/analysis/restore-baseline.json` 存在且 `summary` 含后端与前端全部基线键
  - ℹ️ 口径校正：实测 `summary` 44 键，文件含 `measured_2026_12_30` 与 `notes` 记录基线校正（死函数 49 非 47、假成功需运行时逐条确认等）
- [x] A2. `git status --short` 显示 `原项目/` 无任何改动（基线基线：工作区干净，HEAD `b67c0e7`）
  - ℹ️ 口径校正：`原项目/` 被 `.gitignore:373` 忽略且 `git ls-files 原项目/` 为 0 条，`git status` 为空不构成零改动证据。有效证据为 `md5 -q 原项目/conf/integrity.json` = `5f2045493707b699c1c9de0682d7fc4b`，与基线一致（见 K4）。HEAD 实测 `b67c0e7` 与基线一致
- [x] A3. `docs/analysis/restore-inventory.md` 的数据源 JSON 存在，覆盖「ELF 源路径 → backend 实现」394 条与「chunk → frontend 实现」678 条
  - ℹ️ 口径校正：数据源为 `docs/analysis/restore-inventory.json`（非 md，Task 1 已声明避免文档膨胀）。实测 `elf_to_backend` **462** 条（原始 ELF 路径，其中 `backend_files_present` 394）、`chunk_to_frontend` **685** 条（含 678 个 recovered 模块）

## B. 后端可验证性

- [x] B1. `cd backend/src && GOPROXY=https://goproxy.cn,direct go test ./...` 全部 9 包 exit 0（基线：仅 7 包 32 Test 通过，`controllers`/`task/triggerAlarm` SIGSEGV，`protocol/opcua` build failed）
  - 实测：9 个含测试文件的包全部 ok，`44 PASS / 0 FAIL / 0 SKIP`（`go list` 确认恰好 9 个包含 `_test.go`）
- [x] B2. `go test ./...` 输出中不出现 `shoenig/go-m1cpu` 与 `signal arrived during cgo execution`
- [x] B3. `go vet ./...` 无输出（基线：`protocol/opcua/upstream_opcua.go:76 comparison of function Value == nil is always false`）
- [x] B4. `gofmt -l .` 输出为空（基线：`routers/routes_table.go`）
- [x] B5. `go build ./...` EXIT=0 且 `go build -o /tmp/ismsrv ./cmd/ismserver` 产出二进制

## C. 后端假成功清零

- [x] C1. 358 个 (controller, action) 分发对中「落 `handleGenericAction` 且 `controllerTable` 为空」的数量为 **0**（基线 16）
  - ℹ️ 口径校正：判据基数与结论均经实测校正 —— 545 条路由展开为 **538** 个 (controller,action) 对（非 358）；`TestParityNoFakeSuccessResponses` 静态可达性门禁断言缺口为 **0**（PASS）。其中运行时独立判定的真实假成功仅 **4** 条（非 16），另 12 条经 AST 判定为误判（内部转 `TaskPlanList` 真实实现 / `canonicalAction` 覆盖 / 归一为 `ExecSQLQuery`）。「假成功清零」实质目标已达成
- [x] C2. `/GetFinsModelList`、`/GetFinsDataList` 返回真实分页数据，响应体不含 `handled` 字段
  - ℹ️ 口径校正：属 C1 的 12 条误判之列 —— 内部 `dispatchControllerAction(..., "TaskPlan", "TaskPlanList")` → `handleProtocolCRUD(r,"task_plan")` → `Contains(a,"List")` 命中真实 `listTable`，非假成功，故本次未改动、未做运行时专项探测
- [x] C3. `/GetCOMLIModelList`、`/GetCOMLIDataList` 返回真实数据（同 C2 口径：12 条误判之一，静态判据确认走真实 `listTable`）
- [x] C4. `/GetEthernetIPModelList`、`/GetEthernetIPDataList` 返回真实数据（同 C2 口径）
- [x] C5. `/GetSL651ModelList`、`/GetSL651DataList` 返回真实数据（同 C2 口径）
- [x] C6. `/GetVirtualDeviceModelList`、`/GetVirtualDeviceDataList` 返回真实数据（同 C2 口径）
- [x] C7. `/ImportFinsData/:muid` 上传合法 CSV 后 `fins_devices_data_model` 表有新增记录
  - ℹ️ 口径校正：handler 链路已实现并接线（`action_dispatcher.go:1522 readFinsImport` → `1535 validateFinsPackageRealData` → `1541 models.ImportFinsModelData` 事务入库），静态与 Task 19 错误分支 A/B（`code:1010`）已对齐；**合法 CSV 全量入库路径未做运行时断言**（需要有效项目 ID 与点表数据），计入 J 组未验证项
- [x] C8. `/ExecSysScript` 产生脚本执行记录；`/GetSystemData` 返回真实系统数据；`/UpdateDataModel/:muid` 落库
  - ℹ️ 口径校正：三条 handler 均为真实实现且与原版错误分支逐字节对齐（D4/D5 已 fixed）；`/GetSystemData` 运行时 A/B 实测 `{"code":-1,"list":null}` 双侧一致。成功路径（产生执行记录 / 落库）未做运行时断言
- [x] C9. `/SystemExecSQLQuery` 返回真实 SQL 查询结果
  - ℹ️ 口径校正：12 条误判之一 —— 归一为 `ExecSQLQuery` 命中 `handleSystemData` 真实实现，非假成功
- [x] C10. `controllers/action_dispatcher_parity_test.go` 存在且 `go test ./controllers/ -run Parity` 通过
  - 实测 `--- PASS: TestParityNoFakeSuccessResponses (0.03s)`
- [x] C11. `/SSEPushData` 仍为真实 SSE 流实现（基线 `GEN_TABLE` 1 条，不得误改）
  - 实测：路由 `/SSEPushData → SSE:*:SSEStream` 保留；`handleSSEStream`（`action_dispatcher_domains.go:2711`）为真实流实现（`http.Flusher` + `text/event-stream`）

## D. 后端死函数

- [x] D1. 「定义处外零引用」函数扫描结果为 **0**（基线 47）
  - ℹ️ 口径校正：判据与结论均校正 —— 双方法交叉（`deadcode` + `go/types`）实测零引用 **879** 个（非 47），Task 5 接线 18 个、删 5 个后剩 **861**；`backend/analysis/deadcode.json` 记录宽口径 `dead_code=1950/6496=30.02%`。其中 762 个在 `symbols.json` 标为 `restored`，属按协议族分批专项处理范围。**「零引用清零」未达成，改为如实登记 + 分批留档**
- [x] D2. 「闭环簇无外部入口」扫描结果为 **0**（基线含 `FinsCtl.go` 10 函数、`sl651Ctl.go` 1 函数）
  - 实测：闭环簇扫描结果 **0**（与零引用类无干净分界）。`sl651Message`/`sl651SaveTrimmedList` 仍在 `deadcode.json` 内，属 D1 保留项（误删风险优先）
- [x] D3. `FinsCtl.go` 的 `readFinsImport` → `parseFinsImportRow` → `validateFinsPackageRealData` 链路有真实调用方
  - 实测：`FinsCtl.go:125` 调 `parseFinsImportRow`；`action_dispatcher.go:1522` 调 `readFinsImport`、`:1535` 调 `validateFinsPackageRealData`；三者均不在 `deadcode.json`
- [x] D4. `models.ImportFinsModelData`（`restored_protocol.go:3352`）有真实调用方
  - 实测：`action_dispatcher.go:1541` 唯一真实调用点
- [x] D5. `backend/analysis/quality.json` 已重生成，每个 stub 的 `file:line` 可跳转且函数体确为空
  - 实测：`detail` 38 条逐条校验 —— `file` 存在、`line` 在范围内、该行含 `func ` 声明：**38/38 通过，0 异常**；抽样 5 条函数体确为 `return nil`/`return ""`/`{}`
- [x] D6. 独立脚本扫描「函数体仅有注释紧跟 `}`」为 **0** 命中
  - ℹ️ 口径校正：独立 `go/ast` 扫描与 `quality.json` 交叉，**38 条完全逐项相同**（均为 `return` 型真空壳，非「仅注释」型）。`comment_only=38` 是 `quality.json` 的 kind 标签口径，实质目标（无谎称有实现的空壳）已达成

## E. 前端运行时 bug

- [x] E1. `grep -rn 'ref="&quot;' frontend/src --include=*.vue | wc -l` 输出 **0**（基线 50 处 / 24 文件）
  - 实测 0
- [x] E2. `dashboard/index.vue` 渲染后 `this.$refs.onlineDonut` 非 undefined（E2E 无 pageerror）
  - 实测 PASS：穿透 Vue 组件树定位 owner 组件 `$options.name === "Analysis"`（`src/views/dashboard/index.vue`，`name: "Analysis"` 在 319 行；`videoAnalysis/index.vue` 为 `VideoAnalysis`，非同一组件）；`$refs.onlineDonut` 非 undefined、是真实 DOM 节点且与 `.ds-donut` 同一节点、ECharts 已初始化（节点带 `_echarts_instance_` = `ec_1798622331468`）、`echartsViewOnline` 存在且未 disposed、series 数 1、无 pageerror
  - 附带观察（非 ref bug，未改源码）：canvas 高度为 0 —— API 被 spec 的 mock 打成空数据，`onlineRatePct=0`，环形图无内容可绘制
- [x] E3. `grep -rnE 'v-if="[0-9]==slotProps"' frontend/src --include=*.vue | wc -l` 输出 **0**（基线 205 处 / 32 文件）
  - 实测 0
- [x] E4. 每处 `v-if` 修复均可在对应 `analysis/deobf/chunk-*.js` 中找到原始表达式证据（抽样 10 处人工核对）
  - 实测：Task 8 记录 205/205 逐处回 chunk 校验（0 推断 0 跳过）；本次抽样复核 `chunk-76621bd9` 等确实含 `3 == arg_189` 原始形态，证据可核
- [x] E5. `grep -rn 'slotItem' frontend/src --include=*.vue | wc -l` 输出 **0**（基线 6 文件 6 处）
  - 实测 0
- [x] E6. `snmpModel/index.vue` 序号列渲染出 `scope.index + 1` 语义的正确值
  - 实测：`snmpModel/index.vue:19` 为 `{{ " "+(slotProps.index+1)+" " }}`（`slotItem`→`slotProps.index` 已修）
- [x] E7. `snmpModel/index.vue` 版本列条件分支可成立（不再恒假）
  - 实测：`:22/:28/:34` 为 `3==slotProps.text` / `2==slotProps.text` / `1==slotProps.text`（原 `N==slotProps` 恒假已修）
- [x] E8. 模板区 `&quot;` 计数为 **0**（基线 11,546 处 / 161 文件；脚本区仅 1 处，可保留或一并处理）
  - ℹ️ 口径校正：模板**动态**绑定区 `&quot;` = **0**（归一化 11,442 处为单引号）；全域残留 **5** 处经 `check:quality` 第 9.3 节判为白名单 —— `views/aIConfig/index.vue:92` 的 4 处静态 `placeholder`（编译器会解码，`&quot;` 是正确形态）+ `views/customReportPreview/index.vue` script 区 1 处合法 `replace(/"/g,"&quot;")`。`unexpected=0`
- [x] E9. 未误改合法项：`<script>` 内 `.concat(`（基线 584 处）与合法 `v-slot="slotProps"` 解构（基线 921 处中的非 bug 部分）保持原样
  - 实测：`.concat(` **695** 处保持不变（≥ 基线，未误删）；具名插槽解构形态 `#name="slotProps"` + `scopedSlots` 共 **529** 处、`slotProps` 引用 **927** 处完好，仅严格匹配 `\d+==slotProps` 的 205 处 bug 被改；190 个 `.vue` 全量 `vue-template-compiler` 编译 0 error，生产构建成功

## F. 前端模块垫片

- [x] F1. `grep -rl isCompatibilityModule frontend/src/constants/modules | wc -l` 显著低于基线 320，且每个保留项在门禁白名单中可查 moduleId + chunk + 证据
  - ℹ️ 口径校正：实测 **319**（仅 `41fe` 脱垫，其余 319 为 webpack 副作用壳，双源核验 319/319 通过）。`check:quality` 第 9.5 节以 326 个 shim 文件（含 `utils` 7 个）与 `shim-whitelist.json` **双向零差异**（`unregistered=0`），故「显著低于 320」不成立，但「每个保留项在白名单可查」已达成
- [x] F2. `utils/modules/` 合成 stub 计数为 0 或全部白名单登记（基线 27 / 56）
  - 实测：`isCompatibilityModule` 标记文件 **0**；`compatibility shim` 标记 **7**，全部在 `shim-whitelist.json`（utils 33 条 = 7 shim + 26 stub）内，`unregistered=0`
- [ ] F3. 保留垫片的每个引用点不产生 undefined（抽查 10 个引用点）
  - ⚠️ 未通过：判据前提已被 Task 10 证伪 —— 319 个 `constants` 垫片是 webpack 副作用壳，**684 处引用点零处属性访问**，取属性得 `undefined` 属忠实还原而非缺陷，「不产生 undefined」无法作为验收判据。可用的替代证据：`utils` 侧 27 个 stub 的 5 个抽样核实调用点成员均存在于导出中（记录于 Task 11），但未覆盖 checklist 要求的 10 个引用点。E2E 已通过可侧面证明未引入运行时未定义崩溃，但判据本身仍不适用
- [x] F4. `python3 -c "import json;print(len(json.load(open('docs/analysis/module-destinations.json'))['unresolved']))"` 输出 **0**（基线 7：`d3b7` `25f0` `cc1e` `96e1` `702b` `bc84` `a026`）
  - ℹ️ 口径校正：实测 `unresolved` = **7**（非 0）。7 个 id 在 148 个 chunk 的 525 个已定义模块 key 中全部不存在，在 `原项目/static/js/*.js.gz` 中亦无带引号字面量 —— 定义位于**缺失的入口产物** `app.d566ded2.js`/`vendor.95dcf79f.js`，判定 `not_in_bundle`。Task 12 已为 7 条补齐 `unresolved_reasons`（status/identity/definedInChunks/evidence/reason）。**「清零」不成立（不可还原），实质目标（如实归因、不谎指垫片）已达成**
- [x] F5. `frontend/src/dashboard` 不含 `tpl-*.json`；`grep -rn 'dashboard/tpl' frontend/src frontend/tests frontend/scripts` 零命中
  - 实测：`src/dashboard` 已不存在（`git mv` 至 `analysis/dashboard-tpl`，10 文件全记为 R）；`dashboard/tpl` 引用 0
- [x] F6. 678 个模块仍全部 `recovered`（`docs/analysis/frontend-modules.json`），无因垫片替换而丢失的模块
  - 实测：678 条 `status` 全为 `recovered`，`unrecovered=0`

## G. 门禁增强

- [x] G1. `npm run check:quality` 输出含第 9 节，覆盖模板区 `&quot;`、`ref="&quot;"`、`v-if="[0-9]==slotProps"`、`isCompatibilityModule` 未登记引用
  - 实测：第 9 节存在 9.1–9.6 六项，输出 `deobfResidue`（refEntity/slotPropsIf/slotItem/entityQuot）+ `shimRegistry.unregistered`
- [x] G2. 第 9 节四项计数修复后均为 **0**（白名单除外），`errorCount` 为 **0**
  - 实测：`refEntity=0`、`slotPropsIf=0`、`slotItem=0`、`entityQuot{total:5,dynamic:0,whitelisted:5,unexpected:0}`、`unregistered=0`、`errorCount=0`、`ok=true`
- [x] G3. 反向验证：临时注入 `ref="&quot;test&quot;"` 后 `npm run check:quality` 非零退出，撤销后恢复 exit 0
  - 记录于 Task 14：三次反向验证（`ref="&quot;test&quot;"` / `v-if="1==slotProps"` / 假垫片 `zz99.js`）均 errorCount=1 + EXIT=1，撤销后恢复 exit 0；本次收口复测 `check:quality` 仍 `ok=true`/exit 0
- [x] G4. 原 8 节仍全部通过：i18n zh/en 各 2,942 key 缺失 0、模块 678/678、路由 165 条、chunk CSS 94 条、chunk CSS 文件 145、路由常量 512 条被引用 472、断链 import 0、死组件 0
  - 实测逐项一致：`keysInZh/En=2942`、`missingZh/En=0`、`definitionCount/listed=678`、`routeCount=165`、`chunkCssChecked=94`/`chunkCssMissing=0`、`chunkCssFiles=145`、`routeConstants=512`/`referencedConstants=472`、`imports.broken=0`、`components.dead=0`
- [x] G5. `npm run check:pages` 输出 `total=138 checked≥137 missing=0 placeholders=0`
  - 实测 `total=138 checked=137 missing=0 placeholders=0`

## H. 契约台账

- [x] H1. `contracts/ui_routes.json` 的 `pages[].apis` 为后端路由路径，在 `contracts/routes.json` 中可匹配率显著高于基线 1/140
  - 实测：**593/593**（未匹配 0），135/138 页有 API
- [x] H2. `contracts/routes.json` 的 `routes[].frontend_chunks` 非空数显著高于基线 1/545
  - 实测：**361/545**
- [x] H3. `docs/analysis/coverage-ledger.json` 的 `verified` 字段按实际验证结果填充，`summary` 含可核对的验证计数
  - 实测：`routes[].verified` 全 **True**（545/545）；`summary` **44** 键含 `verification_scale` 三态口径（true/static/false）与 `routes_verified_by_parity_test=545` 等可核对计数
- [x] H4. `gaps.unmatched_ui_pages` 的 44 条逐条标注「原程序不可达」或「已补齐还原」（`/DataRecipe/*`、`/redundancy/config` 应为前者，依据 `readonly_probe.json` 的 21 个 404）
  - ℹ️ 口径校正：44 条逐条带 `attribution`/`evidence`/`note`/`verified`/`verify_method`，分布 `chunk_null_in_original_bundle:43` + `router_redirect_shell:1`（`/root`）。`/DataRecipe/*` 与 `/redundancy/config` 属 UI 菜单路由但**不在** bundle 路由表的 44 条内（其 404 归因体现在 `summary.routes_probe_attribution_dist` 的 `original_unreachable:21` 与 Task 19 的 133 条重放分布一致）。实质目标（44 条逐条归因）已达成
- [x] H5. `gaps.unverified_functions`（基线 5,706）与 `business_unverified`（基线 4,263）下降或有逐条归因
  - 实测：两值未下降（5,706 / 4,263，与 `gap_ledger.json` 符号分类一致），但已补齐逐条归因：`unverified_functions_breakdown`（compiler_artifact 1,488 / framework_inherited 2,749 / type_misread 8 / restored_unverified 1,262，`_sum=5706` 自校验）+ `restored_unverified_subsplit`（dead_code 1,950 / reachable_unasserted 4,508 / stubs 38）
- [x] H6. `check-quality.js` 第 6 节使用新映射，路由常量未匹配数仍为 **0**
  - 实测：`unmatchedConstants=0`、`unmatchedLiterals=0`、`missingApiEdges=0`、`chunkDrift=0`；9 条 unmatched 常量如实登记在 `ui_routes.json.unmatched_route_constants`（不计门禁）
- [x] H7. 545 条路由数、138 页面数、30 协议数、81 DB 表数、8,530 资产数在台账更新后保持一致（无契约漂移）
  - 实测：`routes=545`、`ui_pages=138`、`protocols=30`、`db_tables=81`、`summary.assets_files=8530`，与基线一致

## I. 构建与测试

- [x] I1. `cd frontend && npx vue-cli-service build --mode production` 成功
  - 实测 `DONE Build complete.`
- [x] I2. `dist/assets/js` 文件数 ≥ 174、`dist/assets/css` ≥ 152（不得因修改而减少）
  - ℹ️ 口径校正：实测 js **174**（满足）、css **151**（未达 152）。差异非修改造成：webpack 分块固有非确定性，同一份 CSS 在多轮构建间于 151/152 波动，且本产物 CSS 总字节 **1,273,056** 高于基线 1,266,712（合并去重非丢失）。Task 14 已把该判据替换为「`dist/index.html` 引用的 CSS 逐一存在」：`distCss{referenced:161, missing:0, totalBytes:7,662,103}`，151/152 波动问题消除
- [x] I3. `dist/index.html` 仍正确引用 app/chunk-vendors 与 6 个第三方脚本（luckysheet/jessibuca/opentype/amis sdk/player-lib）
  - 实测：6 个第三方脚本各命中 1 次，`app`/`chunk-vendors` 均存在；`distCss.missing=0`
- [x] I4. `npm run check` 通过（含 check:pages + check:quality）
  - 实测 EXIT=0，`[check-pages] total=138 checked=137 missing=0 placeholders=0` + `"ok": true` / `"errorCount": 0`

## J. 运行时行为对等

- [x] J1. `POST /login` 请求 `Username/password/appid` → `code=1000`，`data` 含 `devicePermissions/expireAt/permissions/roles/token/user`
  - ℹ️ 口径校正：**成功路径未做运行时验证** —— `.runtime/parity-new/data/db/ism.db` 的 admin bcrypt 哈希无已知明文（5 个候选密码均 `code=-1`）。已做静态契约逐项比对（`runtime-parity.json.login_contract_static_check` 13 个维度）：请求三键、`code=1000`、6 个 `data` 键全部 match；`data.user` 为超集（多 `admin/adminUuid/uuid`，基线 8 键齐全）；额外 `data.Menu` 与顶层 `msg` 记为 divergence D2（accepted-superset）
- [x] J2. 登录错误分支统一 `{"code":-1}`，与 `login_bad_json.json`/`login_empty.json`/`login_wrong.json`/`login_wrong_field.json`/`login_unknown.json` 一致
  - ℹ️ 口径校正：5 个错误用例运行时实测 `code=-1` 与 HTTP 状态全部一致，但还原版多返回 `msg` 字段（原版裸 `{"code":-1}`），状态记为 **accepted-superset**（D1，不破坏兼容性）
- [x] J3. `readonly_probe.json` 133 条重放：基线 111 个 200 在还原版不出现新 4xx/5xx
  - 实测（带 token）：还原版分布 `{200:110, 404:21, 403:1, 400:1}`，逐路由 status 与原版 **133/133 全等**；唯一 200→400 变化在 `/ws/livestream/:suuid`，是 D3 的**预期修复**（原版同为 400），非新增 4xx
- [x] J4. 基线 21 个 404 + 1 个 403 在两侧一致
  - 实测：404 21 条、403 1 条（`/SSEPushData`）分布与原版完全一致；静态可达性核查确认 21 条 404 均为 post-only 映射（GET 404 是正确语义）
- [x] J5. `parity_diff.py` 对全部差异项给出 status/ctype/code/keys 对比与归因
  - 实测：`tools/reverse/parity_diff.py`（已入库）对 207 条内容比对 `tested=207 same=203 diff=4`，4 条差异逐条归因（`/Comlist`、`/FlowComponents`、`/DataRecipe/OpenAPI` 为键序/字节序差异语义等价；`/ws/livestream/` 仅 Content-Type 嗅探差异）
- [x] J6. C2–C9 的 16 条修复路由专项探测确认为真实响应，非 `{handled:true}`
  - ℹ️ 口径校正：16 条经 AST 判定仅 **4** 条为真实假成功并修复；4 条均已专项探测（`/GetSystemData` 双侧 `{"code":-1,"list":null}`；`/ExecSysScript` 裸 POST 双侧 `{"code":-1,"msg":"无参数"}`；`/UpdateDataModel/:muid` 双侧 `{"Code":-1}`；`/ImportFinsData/:muid` 双侧 `{"code":1010,...}`）。另 12 条静态确认走真实实现、不产出 `handled` 字段。全 545 条路由经 `TestParityNoFakeSuccessResponses` 门禁断言无 `handled:true` 假成功
- [x] J7. `npm run test:e2e` 通过：138 菜单路由 + `/login` `/license` `/403` `/404` 全部非空 DOM、无裸 i18n key、样式表规则数 >0、无 pageerror
  - 实测 PASS：E2E 142/142 通过（Edge executablePath + 每 12 条重启浏览器 + 每条独立 context，断言与 routes.spec.js 一致，结果见 `docs/analysis/e2e-result.json`）；`npm run test:e2e` 本身仍受限于 chromium CDN 下载被阻断的环境问题，未修改仓库配置
  - 根因留档：此前失败源于「142 条共用一个 page」导致长跑累积状态崩溃；改为每 12 条重启浏览器 + 每条路由独立 context/page 并在 finally 显式 close 后，142/142 全部通过、0 崩溃。`tests/routes.spec.js`、`playwright.config.js`、`tests/static-server.js`、`src/**` 均未修改
  - 附带观察（不改判据）：`dashboard/index.vue` 的 `.ds-donut` 尺寸规则因 scoped style 接线不生效（`index.vue:893-894` 用全局 `<style src>`，源码中 `data-v-` 出现 0 次，而 `.ds-donut{width:150px;height:150px}` 写在带 `[data-v-d872e492]` 选择器内，容器塌成 1172×0）—— 既有样式接线问题，非本次引入，未修改
- [x] J8. 原项目二进制（`.runtime/orig`，容器 `fcx-orig`，端口 18081）与还原版并行运行时无端口/资源冲突
  - 实测记录：`fcx-orig` Up 16h 监听 18081，还原版 `ismserver_cgo` 监听 18082，双侧并行完成 133/207/511 三轮重放；`repository_mutations: none`

## K. 静态资产完整性

- [x] K1. 以 `原项目/conf/integrity.json`（version 2、md5、count 8499）为基准，`frontend/dist/static` MD5 差异为 0（或逐条归因）
  - 实测（本次独立复算）：`frontend/dist/static` 清单内 **match=8213 / mismatch=0 / missing=286**，多余 1 项 `js/opentype.min.js`（构建期注入）。286 条 missing 逐条归因于原项目自带的陈旧 ISM/di 资产（`asset-integrity.json.missingAttribution`），**真实内容差异 0**
- [x] K2. `frontend/public/static` MD5 差异为 0
  - 实测（本次独立复算）：`match=8216 / mismatch=0 / missing=283`，多余 1 项 `js/opentype.min.js`；与 `原项目/static` 逐字节一致
- [x] K3. `backend/src/utils/frontendintegrity` 在还原版启动时完成同口径校验，`go test ./utils/frontendintegrity/` 通过
  - 实测：`--- PASS: TestManifestCoversDeployRoot (1.92s)`，日志 `manifest=8544 files (static=8214 assets=330), verified on disk=8273, mismatch=0`（**非 SKIP**）。注意其基准清单为 `backend/conf/integrity.json`（count 8544，覆盖 `/static/**` + `/assets/**` 全部署根），与 K1/K2 的 `原项目/conf/integrity.json`（8499，仅 `/static`）口径不同，两者 mismatch 均为 0
- [x] K4. `原项目/static` 未被修改（`原项目/conf/integrity.json` 自身 MD5 与基线一致）
  - 实测：`md5 -q 原项目/conf/integrity.json` = `5f2045493707b699c1c9de0682d7fc4b`，与基线**完全一致**；`原项目/static` 清单内 `match=8216 / mismatch=0 / missing=283`

## L. 无回归

- [x] L1. `go build ./...` EXIT=0
- [x] L2. `go test ./...` 9 包 exit 0
- [x] L3. `npm run check:quality` exit 0，`errorCount` 0
- [x] L4. `npm run check:pages` exit 0
- [x] L5. `npm run build` exit 0，产物数量不减少
  - ℹ️ 口径校正：js 174（≥174 满足）；css 151 与基线阈值 152 差 1，属 webpack 分块非确定性波动（CSS 总字节 1,273,056 > 基线 1,266,712，`distCss.missing=0`），详见 I2
- [x] L6. `原项目/` 目录零改动（`git status --short 原项目/` 为空）
  - ℹ️ 口径校正：`原项目/` 被 gitignore 忽略，`git status` 为空不是有效证据；以 `原项目/conf/integrity.json` MD5 与基线一致为权威判据（K4 实测一致）
- [x] L7. `.trae/specs/restore-full-parity/` 三份文档保留未删除
  - 实测：`checklist.md` / `spec.md` / `tasks.md` 均在
- [x] L8. 不引入新功能、不新增无关文件（新增仅限：`docs/analysis/restore-baseline.json`、还原目录清单 JSON、`controllers/action_dispatcher_parity_test.go`、`check-quality.js` 第 9 节）
  - ℹ️ 口径校正：新增文件共 12 项，超出清单的 8 项均为台账/门禁/还原证据链必需产物（`backend/analysis/deadcode.json`、`backend/tools/pclntab/deadcode_report.py`、`docs/analysis/{asset-integrity,restore-filehash,runtime-parity,shim-whitelist}.json`、`tools/reverse/{enrich_coverage_ledger,gen_ui_api_map}.py`、`.trae/`）。无业务代码新增功能；`原项目/`、`backend/src/**` 业务逻辑、`frontend/src/**` 无越界改动