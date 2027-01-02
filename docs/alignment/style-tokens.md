# 演示与原项目样式 Token 基线

来源：
- 演示 `http://demo.ismctl.cn:8081/` 计算样式实测（见 `docs/alignment/demo-shell-notes.md`）
- `原项目/static/css/app.091222de.css`
- `原项目/static/css/theme-colors-d425859e.css`
- `原项目/static/css/chunk-*.css`（145 个页面 chunk，去重后 96 份；由 `scripts/alignment/port-legacy-styles.mjs` 按源码引用补齐至 `src/styles/legacy-port.css`）

## 1. 主色与状态色

| Token | 值 | 来源 / 说明 |
|---|---|---|
| `colorPrimary` / `colorInfo` | `#13c2c2` | `theme-colors-*.css`、`#nprogress .bar`、菜单选中渐变终点 |
| 选中渐变 | `linear-gradient(90deg, #0ea6a6, #13c2c2)` | `.menu.ant-menu .ant-menu-item-selected` 演示实测 |
| 悬停渐变 | `linear-gradient(90deg, #b5f5ec, #e6fffa)` | 菜单项 hover 演示实测 |
| 菜单选中阴影 | `0 4px 16px rgba(14,166,166,.25)` | 演示实测 |
| `colorSuccess` | `#52c41a` | AntD 默认 + `app.091222de.css` |
| `colorWarning` | `#faad14` | AntD 默认 + `.has-warning` |
| `colorError` | `#ff4d4f` / 旧 `#f5222d` | `.has-error` 旧值 `#f5222f` |
| 链接色 | `#13c2c2` | 演示主题色 |
| 滚动条 thumb / track | `#13c2c2` / `#87e8de` | `.beauty-scroll::-webkit-scrollbar-*` |
| 滚动条宽度 | `3px`（高 `1px`） | 演示实测 |

## 2. 文本与背景

| Token | 值 | 说明 |
|---|---|---|
| 文本主色 | `#1f2933` | `.admin-layout` 实测 |
| 次级文本 | `#606266` / `rgba(0,0,0,.45)` | `.page-header .breadcrumb`、表单 label |
| 菜单文字 | `#5f6b7a`，图标 `#64748b` | `.menu.ant-menu` 实测 |
| 页面背景 | `#f5f7fa` | `.admin-layout` / `.admin-layout-content` / `#app` |
| 卡片/面板背景 | `#ffffff` | 侧栏、顶栏、页头、页脚 |
| 顶栏背景 | `rgba(255,255,255,.98)` | `.admin-header` |
| 边框色 | `#e5eaf0` / `#e2e8f0` | 外壳分割线；表格边框 `#e5eaf0` |
| 页脚文字 | `#718096`，末行 `#a0aec0` | `.footer .copyright` |
| 页脚链接 | `#2d3748`，hover `#165dff` | `.footer .links a` |

## 3. 布局尺寸

| Token | 值 | 说明 |
|---|---|---|
| 侧栏宽度 / 折叠宽度 | `256px` / `80px` | `.side-menu.fixed-side` |
| 顶栏高度 | `50px` | `.admin-header`（line-height 50px） |
| 侧栏 Logo 高度 | `50px`，padding `0 5px`，下边框 `1px solid #e2e8f0`，hover `#e6fffa` | 演示实测；img 高 `30px`，h1 `18px/700` `#0d0d0d`，左距 `10px` |
| 菜单项高度 | `40px`，margin `2px 8px 8px`，padding `0 16px 0 24px`（二级 `0 16px 0 46px`） | 演示实测 |
| 页头 | padding `12px 24px`，背景 `#fff`，阴影 `0 2px 10px rgba(20,35,50,.035)`，高度约 `47px` | `.page-header` |
| 内容区 | padding `14px 12px 0`，背景 `#f5f7fa` | `.admin-layout-content` |
| 页脚 | padding `22px 40px 18px`，背景 `#fff`，边框 `1px solid #eee` | `.footer` |
| 头部阴影 | `0 1px 8px rgba(20,35,50,.05)` | `.admin-header` |
| 侧栏阴影 | `1px 0 10px rgba(20,35,50,.06)` | `.side-menu.shadow` |
| 圆角 | 按钮/输入 `4px`（输入框 `0`），卡片/弹窗 `2px` | 演示与历史 CSS |
| 字体 | 14px，无衬线栈；侧栏标题黑体 `微软雅黑/黑体` | 演示实测 |
| 表格表头 | 背景 `#f4f7fa`，文字 `#344450`，行高约 `42px`，padding `10px 16px` | 演示实测 |
| 表格单元格 | padding `12px 16px` | 演示实测 |

## 4. Ant Design Vue 4 Token 映射

`src/App.vue` 中 `<a-config-provider :theme="themeConfig">` 读取 `settingStore.theme`：

- `token.colorPrimary` / `colorInfo` = `settingStore.theme.color`（默认 `#13c2c2`）
- `algorithm` = `theme.darkAlgorithm` / `theme.defaultAlgorithm`（由 `theme.mode` 决定）
- `components.Layout`：bodyBg `#f5f7fa`，headerBg `rgba(255,255,255,.98)`，siderBg `#fff`，headerHeight `50`，headerPadding `0 12px 0 5px`
- `components.Menu`：itemHeight `40`，选中/悬停渐变，选中色 `#fff`，activeBar 宽度 `0`
- `components.Table`：headerBg `#f4f7fa`，headerColor `#344450`，borderColor `#e5eaf0`，cellPaddingBlock `12`，cellPaddingInline `16`
- `components.Button`：controlHeight `32`，borderRadius `4`，primaryShadow `none`
- `components.Input/InputNumber/Select/DatePicker`：controlHeight `32`，borderRadius `0`
- `components.Card/Modal/Drawer`：圆角 `2px`
- 动态主题切换时 `BasicLayout` 将 `--fcxweb-primary` 与 `--antd-wave-shadow-color` 同步到 `document.documentElement`。

## 5. 页面样式归属

- 全局：`src/styles/index.scss` + `src/styles/app/{base,antd-overrides,animation,scrollbar,utilities}.css` + `src/styles/legacy-port.css`
- 页面：`src/styles/views/<domain>/<ViewName>.css`，全部 157 个视图中若有样式均通过 `<style src="@/styles/views/...">` 引用；12 个内联 scoped 样式已抽取为独立 CSS（`AppLogin/SystemAuth/DeviceLibraryConfig/Display2DCellView/Display2DPreview/Display2DScene/Display3DEditor/Display3DPreview/DisplayEditor/ShareApp/CustomReport/DataWarehouse`）。
- 原项目 145 个页面 chunk 中，当前源码仍引用的缺失选择器已由 `port-legacy-styles.mjs` 生成补齐规则（约 647 条规则，82KB）；未被引用的残留选择器不引入以避免污染全局。
