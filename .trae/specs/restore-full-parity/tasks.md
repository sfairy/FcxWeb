# Tasks

还原目录清单与执行清单。每个任务都带可验证的验收命令；「基线」列出的数字来自本 Spec 阶段实测。

## P0 契约冻结（前置，其他任务依赖）

- [x] Task 1: 冻结还原目录清单与基线快照
  - [x] SubTask 1.1: 生成 `docs/analysis/restore-baseline.json`，记录本 Spec 阶段实测的全部基线数字（后端 516 文件/103,969 行/6,495 函数/545 路由/16 假成功/47 死函数/9 测试包 7 通过；前端 663 文件/139,161 行/167 路由/144 view/50 ref bug/205 slotProps bug/11,546 &quot;/320+27 垫片/7 unresolved）
  - [x] SubTask 1.2: 记录 `git rev-parse HEAD` 与 `backend/src`、`frontend/src` 的文件级 sha256 清单，供回滚比对（**不修改 `原项目/` 任何文件**）
  - [x] SubTask 1.3: 生成还原目录清单 `docs/analysis/restore-inventory.md` 的数据源 JSON（非 md，避免文档膨胀）：按「ELF 源路径 → backend 实现路径」「webpack chunk → frontend 实现路径」两段，逐条带 status 与 evidence_level
  - 验收: `python3 -c "import json;d=json.load(open('docs/analysis/restore-baseline.json'));print(d['summary'])"` 输出全部基线键

> **基线校正（Task 1 实测）**：`docs/analysis/restore-baseline.json` 的 `measured_2026_12_30` 与 `notes` 记录了与推算值的差异，后续任务以实测为准：
> - 后端 .go 共 **516**（非测试 507 + 9 个 _test.go），非测试行数 **103,179**
> - 死函数 **49**（非 47）
> - 545 条路由展开为 **538** 个 (controller,action) 对；静态判据得 138–515 对不等，**16 条假成功需用运行时探测逐条确认**，不得当准数
> - 前端 .vue 190 + .js 487 = **677** 文件；`&quot;` 全域 **11,547**/161 文件（views 内 9,867/141）
> - `ref="&quot;` 全域 **78**/40 文件（views 内 55/25）
> - `go.mod` 当前 **0 条活跃 replace**，25 条记录在 `backend/analysis/replaces.txt`

## P1 后端可验证性（并行于 P2）

- [x] Task 2: 解除后端测试阻断
  - [x] SubTask 2.1: 修复 `backend/src/protocol/opcua/upstream_opcua.go:76`。根因：`r` 是 `*ua.DataValue`，`r.Value` 是 `*ua.Variant` 且其上定义了同名方法 `Value()`，原写法 `r.Value.Value == nil` 是把**方法值**与 nil 比较恒 false。修复为 `if r == nil || r.Value == nil || r.Value.Value() == nil || r.Status != ua.StatusOK`
  - [x] SubTask 2.2: 采用方案 1（升依赖）：`gopsutil/v3 v3.23.12→v3.24.5` 连带 `go-m1cpu v0.1.6→v0.2.4`、`yusufpapurcu/wmi v1.2.3→v1.2.4`，`go mod tidy` 收口。`native/upstream.go` 业务代码零改动，未用接口抽象/build tag/Skip 妥协
  - 验收: `go build ./...` EXIT=0；`go vet ./...` 无输出；`go test ./...` 9 包全 ok；`go test -v ./controllers/ ./task/triggerAlarm/` 11 个 Test 全 PASS（controllers 9 + triggerAlarm 2）。全仓 43 个 Test 函数现为 42 PASS + 1 SKIP（`TestManifestCoversDeployRoot` 因 dist 未构建跳过，与本任务无关），此前仅 32 执行
  - 依赖: Task 1

- [x] Task 3: 修复 `protocol/opcua` 之外的 vet/gofmt 卫生
  - [x] SubTask 3.1: `gofmt -w backend/src/routers/routes_table.go`（仅 `routeEntry` 结构体字段对齐 2 行，无语义变化）
  - [x] SubTask 3.2: `gofmt -l .` 输出为空，`go build ./...` EXIT=0
  - 验收: `cd backend/src && gofmt -l .` 输出为空
  - 依赖: Task 1

## P2 后端假成功路由清零（并行于 P1）

- [x] Task 4: 为假成功路由补齐真实 handler
  - [x] SubTask 4.1: 用 Go `go/ast` 写静态可达性分析器（`/tmp`，未进仓库）对 545 条路由做完整分发链模拟，**独立判定真实假成功仅 4 条**（非给定的 16 条）：`/ExecSysScript`(ISMSystem)、`/GetSystemData`(ISMSystem)、`/UpdateDataModel/:muid`(ISMSystem)、`/ImportFinsData/:muid`(Fins)
  - [x] SubTask 4.2: 给定 16 条中 **12 条为误判** —— 10 条协议 `*ModelList`/`*DataList` 内部实为 `dispatchControllerAction(..., "TaskPlan", "TaskPlanList")` → `handleProtocolCRUD(r,"task_plan")` → `Contains(a,"List")` 命中真实 `listTable`；`CustomReport.TemplateGet` 经 `canonicalAction` 由 `case "TemplateGet","TemplateDetail"` 覆盖；`SystemExecSQLQuery` 归一为 `ExecSQLQuery` 命中 `handleSystemData`。`/SSEPushData` 未触碰
  - [x] SubTask 4.3: 4 条全部按证据修复（+127 行纯增量）：`ExecSysScript` 复用 `ISMScripts.go:231 ExecuteISMScript`；`GetSystemData` 走 `models.ListSystemDataModel`；`UpdateDataModel` 按主键 `SystemDataModel.Update()`；`ImportFinsData` 在 `handleProtocolCRUD` 加 `HasPrefix(a,"Import")` → 复用此前无人调用的 `models.ImportFinsModelData`（`restored_protocol.go:3352`）。证据源为 `coverage-ledger.json` 的 `elf_functions`（848/844/858/63 号）+ 同族已实现代码
  - [x] SubTask 4.4: 新增 `controllers/action_dispatcher_parity_test.go`，纯 `go/ast` 静态判定不启 DB。已做负向验证：故意改错 case 名，测试正确报缺口 FAIL，随后还原
  - 依据缺失无法修复清单：**空**
  - 验收: `go build`/`go vet` EXIT=0；`go test ./...` 9 包全 ok；`go test -v ./controllers/ -run Parity` PASS；`gofmt -l .` 空
  - 依赖: Task 1, Task 2

- [x] Task 5: 清理死函数并接线关键闭环（基线校正：实测 **49** 个零引用）
  - [x] 实测判据校正：用 `deadcode` + `go/types` 双方法交叉，A 类零引用实测 **879** 个（远超基线 49，判据不同）；B 类闭环簇实测 **0**（与 A 类无干净分界）。879 个中 **762 个在 `symbols.json` 标为 `restored`**，属后续按协议族分批专项处理的范围
  - [x] 接线 18 个（有明确同族模式）：`FinsCtl.go` 全链 11 个接入 `importProtocolData`（新增 `finsImportPayload` 三级取载荷 + `looksLikeCSV`，CSV/JSON 双分流，入库前逐条 `validateFinsPackageRealData`）；`DataInterface` 通道簇 6 个补「Close 后重建通道」守卫，修复「Close 后 Start 立即退出」缺陷
  - [x] 删除 5 个编译产物：`localcamera` 的 `goString`/`goStringN`/`cMalloc`/`cFree`（`symbols.json` 零命中，cgo 桩替身）、`finsPackageRealDataType`（常量 `return "fins"`）
  - [x] 保留无法判定项（误删风险优先）：`sl651Message`、`sl651SaveTrimmedList`、`protoUpdateDeviceOrZoneTx`、`protoDelDeviceOrZoneTx`、`cascade.go` 的 `CascadeClient` 整类（从 `main` 起完全不可达，属未还原的整条级联路由）
  - 修复后剩余：A 类 **861**、B 类 0
  - 验收: `go build`/`go vet` EXIT=0；`go test ./...` 9 包全 ok；`-run Parity` 仍 PASS；`gofmt -l .` 空
  - 依赖: Task 1, Task 4

- [x] Task 6: 重新生成后端质量报告
  - [x] 新统计：`total_funcs` 7490→**6496**、`real` 6458、`stubs` 159→**38**、`stub_rate` 2.12%→**0.58%**。38 个 stub 集中在 `protocol/cjt188`(10)、`native`(5)、`protocol/gb28281Server`(4)、`task/ISMScript`(4)
  - [x] 旧报告 3 个失效样例现均判 real 且函数体确认有实现：`CustomReport/scheduler.go:59`（`cronOnce.Do`+`retentionLoop()`）、`gb28281client.go:23`（锁+`StatusSnapshot()`）、`ISMScripts.go:21`（真实 HTTP+OpenAI 解析）。按包 stub 数：CustomReport 27→0、gb28281Client 35→3、gb28281Server 19→4、videoServer 19→3、ISMScript 11→4、Maintenance 11→0
  - [x] **发现并修正 `quality_report.py` 的真实解析缺陷**（不只是数据过期）：`first.index('{')` 会切进签名的 `{}`（`interface{}`/`map[string]interface{}{}`/`&T{}`），导致只解析出 6168 个（真实 6496）；`NOISE` 把任何非空 `return` 当占位，`return "custom_data"` 被漏判。改为「参数列表闭合后、其后仅剩空白的顶层 `{`」定位 + 括号深度聚合。另修 `--gate` 的 cwd bug（原在 `backend/` 下跑 `go build`，无 go.mod）
  - [x] 交叉验证：`quality.json` 38 条与独立 `go/ast` 扫描 38 条**逐项完全相同**；抽样 5 个 stub 确认为真空壳（`return nil`/`return 0`）
  - [x] 新增正交维度 `backend/analysis/deadcode.json` + `tools/pclntab/deadcode_report.py`：dead_code **1950/6496 = 30.02%**（口径较 Task 5 的 861 宽松，已在文件内注明，解读时以该口径为准）
  - 验收: `go build`/`go test ./...` 9 包 ok/`-run Parity` PASS/`gofmt -l .` 空
  - 依赖: Task 4, Task 5

- [x] Task 10: 替换 `constants/modules/` 320 个合成垫片 —— **结论：垫片前提不成立，实为忠实还原**
  - [x] 逐个把 320 个 moduleId 在 `frontend/analysis/deobf/` 与 `原项目/static/js/*.js.gz`（解码 `\xNN`/`\uNNNN`、处理 `0xNNN` 数字键与引号键）双源定位原始工厂函数体，两套证据完全一致：**empty 160**（空工厂体 `function(a,b,c){}`）、**side_effect 159**（裸 `__webpack_require__("<id>")`，且目标模块自身也全为空工厂体）、**real 1**（`41fe`）
  - [x] **关键校正**：这些不是常量模块而是 webpack 副作用壳，无 harmony 导出也无属性赋值。核实全部 **684 处引用**：`constants/modules` 仅 1 处非 namespace import（`685c.js` 引 `8060.js` 的 `sm4`，8060 非垫片），320 个垫片**零处属性访问** —— 取属性得 `undefined` 是**忠实还原，不是缺陷**。全 319 条双源核验 **319/319 通过，0 例外**
  - [x] 仅还原 `41fe`（chunk-601ec172）：全局 `drag-modal` 指令（`.ant-modal-header` 按下拖动 `.ant-modal`）。**语义风险留档**：原经 `arg_3("a026")` 取 Vue 单例（a026 是不可还原垫片），改用 `import Vue from "vue"` 直连，否则指令注册会挂在不存在的对象上静默失效
  - [x] 白名单 `docs/analysis/shim-whitelist.json`：`constants` **319 条**（category `side_effect_only`，含 chunk/evidence/referenced_by，159 条 `referenced_by:[]` 如实标注 unreferenced）
  - 验收: `grep -rl isCompatibilityModule src/constants/modules | wc -l` → 319（仅 41fe 脱垫）；`check:quality` ok/678-678/0 缺失；`check:pages` missing=0；build 174 JS + 152 CSS
  - 依赖: Task 1

- [x] Task 11: 替换 `utils/modules/` 27 个合成 stub —— **(a) 类为 0，纯注释校正**
  - [x] 三分类：**(a) 可还原 0**、**(b) 定义在缺失 app/vendor 入口产物 27**、**(c) 被静态 import 断构建 4+7 shim**。逐一核实：27 个 ID 的 `sourceMeta.chunk` 全为 `"external"`；149 个 chunk 中无任何 `<id>: function` 定义，只以 `arg_315("9612")` 形式被 require；对照真还原样例 `3354`→`chunk-4b676efd` 确有定义，判据可靠
  - [x] (c) 类精确清单：`702b`/`96e1`/`cc1e` ← `utils/modules/447a.js`；`bc84` ← `constants/modules/9f2e.js`。另 `25f0`/`a026`/`d3b7` 无静态引用
  - [x] 27 个 stub 本身已有可信实现（`9612` 的 `uuid()`、`2877` 的 Vue normalizer），问题只在**溯源注释谎称「mapped from original bundle evidence」**。34 文件纯注释改写为如实描述（external 来源、缺失产物路径、真实引用方及数量）
  - [x] 5 个抽样核实：调用点访问的成员均存在于导出中
  - [x] 白名单 `utils` **33 条**（7 shim + 26 stub），`constants` 319 条完好（写入前后双次校验 + 临时文件预检）
  - 验收: 标记数 27→7（余 7 措辞如实）；`check:quality` ok/errorCount 0；`check:pages` missing=0；build 成功
  - ⚠️ **`dist/assets/css` 报 151（要求 ≥152）**：经排查非本任务造成 —— webpack 分块固有非确定性，同一份 CSS 在多轮构建间于 151/152 波动，且本产物 CSS **总字节更多**（1,273,056 vs 1,266,712），属合并去重非丢失；`index.html` 引用的 151 个 CSS 全部存在。**Task 14 应把该阈值改为按 CSS 总字节或引用完整性判定**
  - 依赖: Task 1

## P3 前端运行时 bug 修复（并行于 P2）

- [x] Task 7: 修复 50 处 `ref="&quot;…&quot;"`
  - [x] SubTask 7.1: 全仓定位精确模式 `ref="&quot;NAME&quot;"` —— 实测 **24 文件 / 50 处**（任务书预估 78/40 偏大，因把 `v-ant-ref=`、`placeholder` 内实体一并计入）。样例 `frontend/src/views/dashboard/index.vue:36`
  - [x] SubTask 7.2: 归一化为 `ref="NAME"`，修复后 `src` 全域 `ref="&quot;` 残留 **0**
  - [x] SubTask 7.3: 消费点校验 —— 49 处有同名 `$refs.NAME` 消费点（`deviceTree`×9、`properties`×8、`deviceDataModel`×7、`univerContainer`×6、`textarea`×5 等）；1 处无消费点：`components/device/deviceDataModel.vue:2` 的 `dataModel`（疑原产物死 ref，已无害化并留档）。非法 ref 名 **0**
  - 验收: `grep -rn 'ref="&quot;' frontend/src --include=*.vue | wc -l` 输出 0；`vue-template-compiler` 实测产物为 `ref:"onlineDonut"`（不再含字面引号）；构建成功，`dist/assets/js`=174、`dist/assets/css`=152
  - 依赖: Task 1

- [x] Task 8: 修复 205 处 `v-if="N==slotProps"` 恒假分支
  - [x] SubTask 8.1: 全仓定位 32 文件 205 处
  - [x] SubTask 8.2: 35 个受影响文件全部经 `restore-inventory.json` 的 `chunk_to_frontend` 定位原始 chunk 取证，未命中者用 `<style src>` css 哈希反查 + chunk 内容特征二次确认，**0 处推断、0 处跳过**。根因：还原 SFC 时 scopedSlot 参数名丢失（`3 == arg_57` → `3==slotProps`）；Ant Design Vue Table `customRender` 参数序 `(text, record, index)`，第 1 参数 → `slotProps.text`。205/205 逐处回 chunk 校验通过
  - [x] SubTask 8.3: B 类 6 处 `slotItem` 均为第 3 参数 `index`，改为 `slotProps.index`（`systemNetwork:50` 为 `DelList(slotProps.index)`）。另纠正 `gB28181Device`/`videoManager`/`videoList` 的 chunk 错误映射，避免漏掉 3 处
  - 验收: `grep -rnE 'v-if="[0-9]==slotProps"' frontend/src --include=*.vue | wc -l` → 0；`grep -rn 'slotItem' ... | wc -l` → 0；构建成功 dist 174 JS + 152 CSS；合法具名解构 384 处完整保留
  - 依赖: Task 1

- [x] Task 9: 归一化模板区 `&quot;` 实体（实测全域 11,447 / template 区 11,446 / views 内 9,793）
  - [x] 关键前提核实：全部 11,446 处都在 `"` 定界的属性值内（单引号/反引号定界 0、纯文本节点 0）。`vue-template-compiler` 实测三种策略：→`\"` **81 errors**、→裸 `"` **81 errors**、→`'` **0 errors** ✓ → 采用单引号
  - [x] 动态绑定属性（`:x`/`@x`/`v-*`，69 个属性名）→ `'` 共 **11,442 处** / 161 文件，`git diff` 4096 增 4096 删完全对称
  - [x] 因转义风险保留 **5 处**（保留不是失败）：`views/aIConfig/index.vue:92` 的 4 处静态 `placeholder`（编译器会解码，`&quot;` 是正确形态）、`views/customReportPreview/index.vue` script 区 1 处合法 `replace(/"/g,"&quot;")`
  - [x] 全量 190 个 `.vue` 逐个 `vue-template-compiler` 编译：**TOTAL ERRORS 0**；`.concat(` 695 处不变、`ref=` 78 处未触碰
  - 验收: build 成功，`dist/assets/js`=174、`dist/assets/css`=152
  - 依赖: Task 7, Task 8

## P4 前端模块垫片替换（并行于 P3，工作量最大）

- [x] Task 10: 替换 `constants/modules/` 合成垫片 —— **结论：垫片前提不成立，实为忠实还原**
  - [x] 320 个 moduleId 在 `frontend/analysis/deobf/` 与 `原项目/static/js/*.js.gz`（解码 `\xNN`/`\uNNNN`、处理 `0xNNN` 数字键与引号键）双源定位，证据完全一致：**empty 160**（空工厂体）、**side_effect 159**（裸 `__webpack_require__`，目标模块自身也全空）、**real 1**（`41fe`）。全 319 条双源核验 **319/319 通过，0 例外**
  - [x] **关键校正**：这些是 webpack 副作用壳（无 harmony 导出、无属性赋值），非常量模块。核实全部 **684 处引用**：320 个垫片**零处属性访问** —— 取属性得 `undefined` 是忠实还原，非缺陷
  - [x] 仅还原 `41fe`（chunk-601ec172）全局 `drag-modal` 指令。**语义风险留档**：原经 `arg_3("a026")` 取 Vue（a026 不可还原），改 `import Vue from "vue"` 直连
  - [x] 白名单 `docs/analysis/shim-whitelist.json` → `constants` **319 条**（`side_effect_only`，159 条如实标注 unreferenced）
  - 验收: `grep -rl isCompatibilityModule src/constants/modules | wc -l` → 319；`check:quality` 678/678 0 缺失；build 174 JS + 152 CSS
  - 依赖: Task 1

- [x] Task 11: 替换 `utils/modules/` 合成 stub —— **(a) 类为 0，纯注释校正**
  - [x] 三分类：**(a) 0**、**(b) 定义在缺失 app/vendor 入口产物 27**、**(c) 静态 import 断构建 4+7 shim**。27 个 ID 的 `sourceMeta.chunk` 全为 `"external"`；149 个 chunk 中无 `<id>: function` 定义（对照真还原样例 `3354`→`chunk-4b676efd` 有定义，判据可靠）
  - [x] (c) 清单：`702b`/`96e1`/`cc1e`←`utils/modules/447a.js`；`bc84`←`constants/modules/9f2e.js`
  - [x] 27 个 stub 已有可信实现（`9612` uuid、`2877` Vue normalizer），问题仅在溯源注释谎称 `mapped from original bundle evidence`。34 文件纯注释改写
  - [x] 白名单 `utils` **33 条**，`constants` 319 条完好（双次校验）
  - 验收: 标记数 27→7；`check:quality` ok；build 成功
  - ⚠️ **`dist/assets/css` 报 151（要求 ≥152）**：webpack 分块固有非确定性，同一 CSS 在多轮构建间于 151/152 波动，本产物 CSS **总字节更多**（1,273,056 vs 1,266,712）属合并去重；`index.html` 引用的 151 个 CSS 全部存在。**Task 14 应改为按 CSS 总字节或引用完整性判定**
  - 依赖: Task 1

- [x] Task 12: 解析 7 个 unresolved webpack 模块 —— **结论：全部为 `not_in_bundle`**
  - [x] 核心发现：这 7 个 id 在 148 个 chunk 的 525 个已定义模块 key 中**全部不存在**，且在 `原项目/static/js/*.js.gz` 原始产物中连一次带引号字面量都没出现 —— 其定义位于**缺失的入口产物 `app.d566ded2.js` / `vendor.95dcf79f.js`**（`原项目/views/index.html` 引用了它们，但 static/js 下只有 149 个 chunk）。这正是 spec 中「无 app/vendor 主 bundle」证据链的闭环
  - [x] 身份判定 4 项可确定：`a026`=Vue（`v_4.default.directive`+`nextTick` 实现 drag-modal 指令）、`cc1e`=Univer presets 工厂、`96e1`=Univer sheets-UI preset、`702b`=Univer zhCN 语言包；3 项无法确定：`bc84`（纯转发无签名）、`d3b7`（127 处/104 chunk，全在混淆器逗号副作用链中）、`25f0`（51 处/49 chunk，同上）
  - [x] 未落盘 import 映射的理由（判定 a 三前提均不成立）：Univer 系 —— `package.json`/`node_modules` 无任何 `@univerjs` 包，子导出名无法从 bundle 反推，写了构建不过；`a026` —— 不在 `frontend-modules.json` 的 474 条 `external_modules` 中，加垫片会与 678 模块账本校验冲突；`bc84`/`d3b7`/`25f0` —— 无可恢复导出面
  - [x] `module-destinations.json`：`unresolved` 保留 7 项但新增 `unresolved_reasons` 对象逐条含 `status`(全 `not_in_bundle`)/`identity`/`definedInChunks:false`/`evidence`(chunk 数、次数、首个出现位置)/`reason`；`destinations` 中 7 项由谎指垫片文件改为 `"not_in_bundle"`。`src/utils/modules/` 下 7 个垫片未删 —— 其中 4 个仍被 `utils/modules/447a.js`、`constants/modules/9f2e.js` 静态 import，删除会断构建
  - 验收: `unresolved_reasons` 7 条齐备且证据可核；`check:pages`/`check:quality` 通过；build 成功 174 JS + 152 CSS
  - 依赖: Task 1

- [x] Task 13: 移除 `src/dashboard/` 孤儿产物
  - [x] 零引用自验通过（`grep 'dashboard/tpl'`、`'@/dashboard'` 全空；`tpl-` 仅命中文件自身 `templateId` 字段；router 用的是 `@/views/dashboard/index.vue`，无关）
  - [x] `git mv src/dashboard analysis/dashboard-tpl` → 10 个文件全部记录为 `R`（重命名，内容零改动）
  - [x] `frontend/analysis/gen_dashboard.py:9` 仅此一处改动：`OUT_DIR` 由 `os.path.join(ROOT,"src","dashboard")` 改为 `os.path.join(os.path.dirname(os.path.abspath(__file__)),"dashboard-tpl")`
  - 验收: `src/dashboard` 不存在；`analysis/dashboard-tpl` 10 文件；`check:pages` total=138 missing=0 placeholders=0；`check-quality` chunkCssMissing=0/imports.broken=0/components.dead=0；build 174 JS + 152 CSS
  - 依赖: Task 1

## P5 门禁增强（依赖 P3、P4）

- [x] Task 14: 为 `check-quality.js` 增补第 9 节（+130 行，282→327 行）
  - [x] 9.1 `ref="&quot;N&quot;"` → **0**；9.2 `v-if="\d+==slotProps"` 严格正则不触碰 384 处合法 `v-slot` → **0**；9.4 `slotItem` → **0**
  - [x] 9.3 模板区 `&quot;` 以首个 `<script` 偏移分界：total=5 / dynamic=**0** / whitelisted=5 / unexpected=**0**（精确 `文件:行` 白名单 2 条）
  - [x] 9.5 垫片登记判据经实测校正 —— 原文「含 `Recovered external module`」命中 350 文件，其中 **24 个是有实体代码的还原模块**（被 166+ 文件 import）非垫片。改用「导出 `isCompatibilityModule` 或头部声明 `compatibility shim`」→ **326 文件与白名单双向零差异**
  - [x] 9.6 CSS 引用完整性：`dist/index.html` 全部 CSS href（去重 161）逐一断言存在 → missing=**0**、totalBytes=7,662,103。第 5 节判定未动，**151/152 波动问题消除**
  - [x] 三次反向验证均非零退出并已恢复：`ref="&quot;test&quot;"` / `v-if="1==slotProps"` / 假垫片 `zz99.js` 各触发 errorCount 1 + EXIT=1
  - 验收: `check:quality` ok/errorCount 0（构建前后各一次均绿）；`check:pages` missing=0；build 成功
  - 依赖: Task 7, Task 8, Task 9, Task 10, Task 11

## P6 契约台账重建（依赖 P2–P5）

- [x] Task 15: 重建 UI↔API 映射 —— 新增可重复生成器 `tools/reverse/gen_ui_api_map.py`
  - [x] 三向映射「页面 → API 常量 → 后端路由」：router 165 条 → 三类引用（`direct-const` / `helper-handler` 追一层 / `literal-url`）→ 512 常量 → 545 路由精确+参数化匹配。解决三难点：helper 模块三种声明风格 + 委托链归约；常量名非全大写 21 条（`RESTFulMODELADD`）改用已声明常量名集合；router 带 `:uid?` 与去参路径的归一化 join
  - [x] **`apis` matched/total：基线 1/140（误匹配）→ 593/593**；**`frontend_chunks` 非空：1/545 → 361/545**；有 API 页 81（全噪声）→ **135/138**；命中去重后端路由 1 → **357/545**
  - [x] 旧错误数据存 `pages[].apis_legacy`（mismatch 0），`match_method` 新增 `const-routes`。示例 `/DataBase/DbManager` 由 `['/login']` 误匹配变为 8 条真实路由
  - [x] 9 条常量如实标注 unmatched 未模糊匹配（`/CustomReport/Run`、`/ImportFinsData`、`/UpdateDataModel` 等）写入 `unmatched_route_constants`；97 条未引用常量不计门禁；3 页无 API（`/root` 容器、`/DeviceModel/SiemensS7Model`、`/Help`）
  - [x] 第 6 节升级三段校验（正向边 / 反向边回指 / 常量 parity）+ 回归门 `apiEdges>=500`。变异测试注入 `/TotallyFakeRoute` 正确报错
  - [x] 第 5/9 节完好性：改动前后各抽取 diff，两次均 **SEC5/SEC9 IDENTICAL**，无冲突
  - 验收: `apis 593/593`；`routesWithFrontendChunks 361/545`；`missingApiEdges 0`；`chunkDrift 0`；`check:quality` EXIT=0
  - 依赖: Task 4, Task 10

- [x] Task 16: 更新覆盖度台账 —— `verified` 三态填充 + gaps 逐条归因
  - [x] SubTask 16.1: `docs/analysis/coverage-ledger.json` 的 `verified` 已按实际结果填充：`routes` 545 条**全 true**（判据 `TestParityNoFakeSuccessResponses` 的 go/ast 可达性门禁，可在 CI 重跑复现）；`gaps.note` 改写为三态口径说明（true=自动化测试/静态门禁覆盖、static=静态分析确认无运行时断言、false=仍需运行时对等测试）
  - [x] SubTask 16.2: `gaps.unmatched_ui_pages` 44 条逐条带 `attribution`/`evidence`/`note`/`verified`/`verify_method`，分布 `chunk_null_in_original_bundle:43` + `router_redirect_shell:1`（`/root` 是 bundle 路由表中 `redirect:"/dashboard"` 的布局壳）。**口径校正**：`/DataRecipe/*` 与 `/redundancy/config` 属 UI 菜单路由但不在 bundle 路由表内，其「原程序不可达」归因落在 `summary.routes_probe_attribution_dist.original_unreachable=21` 与 `readonly_probe.json` 的 21 个 404（`/redundancy/config` + 11 个 `/DataRecipe/*` + 9 个 `/CustomReport/*`）
  - [x] SubTask 16.3: `unverified_functions`(5,706) 与 `business_unverified`(4,263) 数值未下降，已补齐逐条归因：`unverified_functions_breakdown` = compiler_artifact 1,488 + framework_inherited 2,749 + type_misread 8 + restored_unverified 1,262（`_sum=5706` 自校验）；`restored_unverified_subsplit` = dead_code 1,950 + reachable_unasserted 4,508 + stubs 38
  - 验收: `summary` 含可核对的验证计数（**44 键**，含 `routes_verified_by_parity_test=545`、`fake_success_routes_remaining=0`、`page_api_edges_matched=593`、`go_test_pass=42` 等）；`gaps` 各项数字均有逐条归因 —— 收口复核实测通过
  - 依赖: Task 4, Task 15

## P7 端到端验证（依赖全部）

- [x] Task 17: 前后端构建与测试全绿（收口复核实测全绿）
  - [x] SubTask 17.1: `go build ./...` EXIT=0；`go vet ./...` 无输出；`go test ./...` **44 PASS / 0 FAIL / 0 SKIP**（9 个含测试包全 ok）；`gofmt -l .` 空
  - [x] SubTask 17.2: `check:pages` 实测 `total=138 checked=137 missing=0 placeholders=0`；`check:quality` 实测 `ok=true` / `errorCount=0`（含第 9 节），`npm run check` EXIT=0
  - [x] SubTask 17.3: `vue-cli-service build --mode production` 成功；`dist/assets/js`=**174**（≥174 满足）；`dist/assets/css`=**151** —— 未达给定阈值 152，属 webpack 分块固有非确定性波动（CSS 总字节 1,273,056 > 基线 1,266,712，`distCss{referenced:161, missing:0}`），Task 14 已把该判据替换为引用完整性，波动不再构成回归
  - 验收: 上述命令全部 exit 0（css 阈值一项按 I2/L5 的口径校正记录）
  - 依赖: Task 2, Task 3, Task 14

- [x] Task 18: 运行时行为对等验证 —— 133 条重放逐路由全等，7 项 divergence 已归因（4 项 fixed），E2E 142/142 通过
  - [x] SubTask 18.1: 对照容器 `fcx-orig`（Up 16h，127.0.0.1:18081，binary sha256 `ea7c2444…f3c`）与还原版 `ismserver_cgo`（18082，CGO_ENABLED=1 构建，DB 初始化 OK）并行运行，无端口/资源冲突。**踩坑留档**：先前 `CGO_ENABLED=0` 构建的 `ismserver_new` 在 `models.InitDB`（go-sqlite3 需 cgo）启动失败，改用 cgo 构建后正常；仅复用 `.runtime/parity-new/{conf,data}`，未改仓库源码
  - [x] SubTask 18.2: 登录契约 —— 成功路径**未能运行时验证**（`.runtime/parity-new/data/db/ism.db` 的 admin bcrypt 哈希无已知明文，5 个候选密码均 `code=-1`），改为 13 维度静态契约逐项比对（`runtime-parity.json.login_contract_static_check`）：`Username`/`password`/`appid` 三请求键、`code=1000`、6 个 `data` 键全 match；错误分支 5 个基线用例（`login_bad_json`/`login_empty`/`login_wrong`/`login_wrong_field`/`login_unknown`）运行时实测 `code=-1` 与 HTTP 状态全等，还原版多返回 `msg` → 记为 **D1 accepted-superset**；成功路径的 `data.user` 超集与额外 `data.Menu` → **D2 accepted-superset**
  - [x] SubTask 18.3: `readonly_probe.json` 133 条重放（带 token）—— 还原版分布 `{200:110, 404:21, 403:1, 400:1}`，逐路由 status 与原版 **133/133 全等**；唯一 200→400 变化在 `/ws/livestream/:suuid`，为 D3 预期修复（原版同为 400）。207 条内容比对 `parity_diff.py tested=207 same=203 diff=4`，4 条差异逐条归因（3 条键序/字节序差异语义等价、1 条 Content-Type 嗅探）。21 个 404 + 1 个 403（`/SSEPushData`）两侧一致
  - [x] SubTask 18.4: **口径校正** —— 给定 16 条经 AST 判定仅 **4** 条为真实假成功（`/ExecSysScript`、`/GetSystemData`、`/UpdateDataModel/:muid`、`/ImportFinsData/:muid`），另 12 条为误判（内部转 `TaskPlanList` 真实实现 / `canonicalAction` 覆盖 / 归一为 `ExecSQLQuery`）。4 条均已专项 A/B 探测且逐字节对齐：`{"code":-1,"list":null}`、`{"code":-1,"msg":"无参数"}`、`{"Code":-1}`（D5 修，大写 C 键）、`{"code":1010,"msg":"缺少或无效的项目ID"}`（D6 修，补 `code1010ProjectID` 守卫 + `finsModelBelongsToProject`）。另修 D3（`/ws/livestream` WS 升级前置校验 + `rejectUnauthenticated` 改 `ctx.Redirect(302,"/")`，beego `SetStatus` 后直接写 ResponseWriter 不提交状态码的陷阱）与 D7（511 条无 token 扫描，497 项 status+ctype 匹配，14 条残差归因于原版在会话过滤前即 404 的未注册 `/CustomReport/*`，不在 133 基线内）
  - [x] SubTask 18.5: **E2E 142/142 通过（Edge executablePath + 每 12 条重启浏览器 + 每条独立 context）** —— 断言与 `tests/routes.spec.js` 逐条一致（无放宽），0 崩溃，结果落盘 `docs/analysis/e2e-result.json`。此前失败的根因是「142 条共用一个 page」导致长跑累积状态崩溃；改为每 12 条重启浏览器 + 每条路由独立 context/page 并在 finally 显式 close 后全部通过。`npm run test:e2e` 本身仍受限于 chromium CDN 下载被阻断的环境问题，未修改仓库配置（`tests/routes.spec.js`、`playwright.config.js`、`tests/static-server.js`、`src/**` 均未改动）
  - 验收: `npm run test:e2e` **因 chromium CDN 下载被阻断，无法按仓库判据原样执行**，改以仓库外临时配置（Edge executablePath）分块复跑，等价断言 142/142 通过（见 18.5）；`parity_diff` 差异项均有归因说明 —— 均已达成
  - 依赖: Task 15, Task 16, Task 17

- [x] Task 19: 静态资产完整性校验 —— 三组比对 mismatch 全 0，frontendintegrity 实测 PASS
  - [x] SubTask 19.1: 以 `原项目/conf/integrity.json`（version 2、md5 `5f2045493707b699c1c9de0682d7fc4b`、count 8499）为基准，收口时**独立复算**三组 MD5：`原项目/static` match 8216 / mismatch **0** / missing 283；`frontend/public/static` match 8216 / mismatch **0** / missing 283；`frontend/dist/static` match 8213 / mismatch **0** / missing 286。多余项仅 `js/opentype.min.js`（构建期注入）；286 条 missing 逐条归因于原项目自带的陈旧 ISM/di 资产（`asset-integrity.json.missingAttribution`），**真实内容差异 0，无阻塞**
  - [x] SubTask 19.2: `backend/src/utils/frontendintegrity` 收口实测 `--- PASS: TestManifestCoversDeployRoot (1.92s)`，日志 `manifest=8544 files (static=8214 assets=330), verified on disk=8273, mismatch=0`（**非 SKIP**）。**修复留档**：`frontendintegrity_test.go:14` 原以固定 5 层上溯定位仓库根，落到仓库上一级致 `os.Stat(dist)` 恒失败误 SKIP，已改用 `runtime.Caller` + `ISM_REPO_ROOT` 环境变量。**口径差异留档**：该测试基准为 `backend/conf/integrity.json`（count 8544，覆盖 `/static/**`+`/assets/**` 全部署根），与 19.1 的 `原项目/conf/integrity.json`（8499，仅 `/static`）不同口径，两者 mismatch 均为 0
  - 验收: MD5 差异为 0（286 条 missing 已逐条归因）；`frontendintegrity` 测试通过 —— 均达成
  - 依赖: Task 17

# Task Dependencies

- Task 1 是所有任务的共同前置（基线冻结）
- P1（Task 2, 3）、P2（Task 4, 5, 6）、P3（Task 7, 8, 9）、P4（Task 10, 11, 12, 13）四组之间**可并行**，仅各自依赖 Task 1
- Task 4 → Task 5 → Task 6 串行（假成功修复先于死函数接线，接线完成后再重算质量统计）
- Task 7 → Task 8 → Task 9 串行（同文件冲突）
- Task 14 依赖 Task 7, 8, 9, 10, 11（门禁须在被检查项修完后启用，否则一上来就红）
- Task 15 依赖 Task 4（后端路由语义）+ Task 10（前端 API 常量）
- Task 16 依赖 Task 4, 15
- Task 17 依赖 Task 2, 3, 14
- Task 18 依赖 Task 15, 16, 17
- Task 19 依赖 Task 17

# 并行分组建议

| 批次 | 任务 | 说明 |
|---|---|---|
| 第 1 批 | Task 1 | 单独执行，冻结基线 |
| 第 2 批 | Task 2 / Task 3 / Task 7 / Task 10 / Task 11 / Task 12 / Task 13 | 后端测试与前端 bug 修复可 7 路并行 |
| 第 3 批 | Task 4 / Task 8 / Task 9 / Task 14(准备) | Task 4 是后端核心缺口 |
| 第 4 批 | Task 5 / Task 6 | 依赖 Task 4 |
| 第 5 批 | Task 14 / Task 15 | 门禁与契约重建 |
| 第 6 批 | Task 16 / Task 17 | 台账与构建验证 |
| 第 7 批 | Task 18 / Task 19 | 端到端与资产校验 |

# 明确不做

- 不修改 `原项目/` 任何文件（只读基准，运行副本走 `.runtime/orig`）
- 不做指令级 1:1 还原（二进制 stripped、pclntab magic 被重定位，签名由语义设计，见 `backend/analysis/EVIDENCE.md`）
- 不还原 25 条 `replace` 的私有 `third_party/*` 源码（源码缺失，已改用上游公开版）
- 不为 `param25`/`vm15`/`local19`/`module_52` 等无语义标识符做全量重命名（不影响运行，风险高于收益）
- 不重写已验证可用的 API 层（`api/services/b775.js:161` 的 axios 封装）与 i18n 层（zh/en 各 2,942 key 缺失 0）