# FcxWeb 升级重构迁移记录

## 基线（重构前，分支 refactor/vue3-ts7-go127）

- 分支起点：`main` @ `f14baf5`
- 工具链：Go 1.27.5（darwin/arm64）、Node 26.15.1、npm 11.21.3、Bun 1.5.0
- 前端基线：
  - `npm run check`：通过（check-pages 138 路由；check-quality errorCount=0；check-api-layer ok apiServices=36 storeModules=5 axiosFiles=2）
  - `npm run type-check`（tsc 4.9）：通过
  - 规模：169 个 SFC / 61,666 行，129 个 TS / 46,147 行，131 个 CSS / 30,524 行
  - 旧技术栈：Vue 2.7.16 + Vue CLI 4.5.19 + TypeScript 4.9.5 + Vuex 3.6.2 + Vue Router 3.5.4 + vue-i18n 8.28.2 + ant-design-vue 1.7.8
- 后端基线：
  - `go test ./gates`：ok（0.870s）
  - 规模：627 个 Go 文件 / 119,553 行，109 个包目录；module `ISMServer`，go 1.26.0
  - 直接依赖含 beego v2.1.0、gorm v1.25.12、sonic v1.15.2 等 41 项

## 迁移决策

- 解除逆向对等约束（function_only）：归档 `tools/reverse`、`contracts`、`docs/analysis` 等至 `legacy/`，以新架构 + 新测试为准。
- 前端：Bun 1.5.0 + Vite 8.4.6 + Vue 3.5.49 + Vue Router 4.6.5 + Pinia 4.1.1 + vue-i18n 11.7.3 + ant-design-vue 4.2.6 + @ant-design/icons-vue 7.0.1 + dayjs + TypeScript 7.1.2。
- TS 7.1.2 为原生 Go 编译器，无旧 Compiler API；`@volar/typescript` peer 为 `<7`，不使用 vue-tsc；`tsc --noEmit` 检查全部 `.ts/.d.ts`，`.vue` 由 Vite + Vitest/Playwright 保障。
- 169 个 SFC 全量迁 `<script setup lang="ts">`（Composition API）。
- 后端：Go 1.27.5 + 全部直接依赖升到最新兼容版；标准布局 `cmd/` + `internal/`，module 改 `fcxweb/backend`，包/目录/Go 文件名小写蛇形，修 `gb28281`→`gb28181` 等拼写，拆分巨型文件。
- 对外契约保持：138 条前端路由 path/name/meta、545 条后端路由、`/static` 与 `/login` `/routes` 代理、`conf/integrity.json` 校验语义、`dist/backend` 部署布局与工作目录相对路径（`conf/`、`data/`）。

## 阶段进展

- 阶段 0：基线已记录。
