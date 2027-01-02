# 演示外壳与样式实测记录

采集时间：2026-01-02（演示 `http://demo.ismctl.cn:8081/`，admin 登录并选择项目 `zjwTest` 后）。
视口：Cursor 内置浏览器默认窗口（约 1284×667，页面高度 667）。

## DOM 结构

```
#popContainer.beauty-scroll[style="height: 100vh"]
  section.ant-layout.ant-layout-has-sider.admin-layout.beauty-scroll
    aside.ant-layout-sider.ant-layout-sider-light.side-menu.beauty-scroll.shadow.fixed-side
      div.ant-layout-sider-children
        div.logo.light  (img width=32 + h1)
        ul.menu.ant-menu.ant-menu-inline.ant-menu-root.ant-menu-light
    div.virtual-side
    section.admin-layout-main.beauty-scroll.ant-layout
      header.ant-layout-header.light.admin-header.multi-page
        div.admin-header-wide.side.fixed
          div.admin-header-right.light (div.header-avatar.header-item, div.lang.header-item, ...)
      header.ant-layout-header.virtual-header.multi-page
      div.page-header
        .page-header-wide .breadcrumb
      main.admin-layout-content.ant-layout-content
      footer.ant-layout-footer > div.footer
        div.links
        div.copyright
        div.copyright
```

## 计算样式（关键值）

| 元素 | 关键样式 |
|---|---|
| `.admin-layout` | background `#f5f7fa`，color `#1f2933`，font `14px` |
| `.side-menu.fixed-side` | width 256px，position fixed，height 100vh，z-index 10，background `#fff`，border-right `1px solid #e5eaf0`，box-shadow `rgba(20,35,50,.06) 1px 0 10px 0` |
| `.side-menu .logo` | height 50px，padding `0 5px`，background `#fff`，border-bottom `1px solid #e2e8f0`，hover background `#e6fffa`；img 高 30px 宽自适应；h1 字体 18px / 700 / 黑体，左边距 10px，颜色 `#0d0d0d` |
| `.menu.ant-menu` | padding `1px 0`，color `#5f6b7a` |
| `.ant-menu-item` | height 40px，margin `2px 8px 8px`，padding `0 16px 0 24px`；二级 `0 16px 0 46px` |
| `.ant-menu-item-selected` | background `linear-gradient(90deg, #0ea6a6, #13c2c2)`，color `#fff`，font-weight 600，box-shadow `rgba(14,166,166,.25) 0 4px 16px` |
| `.ant-menu-item:hover` | background `linear-gradient(90deg,#b5f5ec,#e6fffa)`，color `#13c2c2` |
| `.admin-layout-main` | background `#f5f7fa`，min-height 100vh，overflow-y auto |
| `.admin-header` | height 50px，line-height 50px，background `rgba(255,255,255,.98)`，box-shadow `rgba(20,35,50,.05) 0 1px 8px 0`，z-index 2 |
| `.admin-header-wide.side.fixed` | padding `0 12px 0 5px` |
| `.header-item` | padding `0 12px`，hover background `rgba(0,0,0,.024)` |
| `.page-header` | height 47px，padding `12px 24px`，background `#fff`，box-shadow `rgba(20,35,50,.035) 0 2px 10px 0`，z-index 1 |
| `.page-header .breadcrumb` | color `#606266`，font-weight 400，margin-bottom 0 |
| `.admin-layout-content` | padding `14px 12px 0`，background `#f5f7fa` |
| `.footer` | padding `22px 40px 18px`，background `#fff`，border-top `1px solid #eee`，box-shadow `rgba(0,0,0,.02) 0 -1px 3px`，text-align center |
| `.footer .links` | margin-bottom 15px |
| `.footer .copyright` | color `#718096`，font-size 14px，line-height 1.6，margin 6px 0，letter-spacing .4px；最后一个 copyright 为 12px `#a0aec0` |
| 滚动条 `.beauty-scroll::-webkit-scrollbar` | width 3px，height 1px；thumb `#13c2c2`，track `#87e8de` |

## 菜单/页面结构（演示实测）

- 菜单变体：`MenuConfig`/`OptMenuConfig`/`UserMenuConfig` 各 130 节点。
- 侧栏一级菜单文字与顺序（演示）：资源统计、数据仓库、设备管理、数据模型、应用管理、数字孪生、智创中心、视频管理、实时告警、告警策略、任务计划、流程编排、系统脚本、数据接口、数据报表、报表设计器、维保管理、网络中心、数据库、设置中心、系统日志、帮助。
- 右侧设置抽屉文案：整体风格设置 / 其他设置 / 色弱模式 / 页面切换动画 / 禁用动画 / 动画效果 / 光速 / 动画方向 / left / 保存配置 / 重置配置。
- 顶栏右侧：头像下拉（超级管理员）+ 语言下拉（简体）；顶栏高度 50。
- 页脚：`版本:V3.01.RC08 Operated by 一埖一丗堺` + `Copyright© 2021 All rights reserved`。
- 演示路由行为：
  - `/` 重定向 `#/project`，无项目上下文时进入项目页；点击项目卡片进入 `#/dashboard`，此后业务页带项目数据。
  - 演示中存在 404 的路由包括：`/FcxWebScripts`、`/Network/FcxWebNetwork`、`/ScriptCompare`、`/DeviceModel/SL651Model`、`/DeviceModel/SL651ModelAdd`、`/DeviceModel/SL651ModelData`、`/VideoManager/GB28181Server`、`/VideoManager/GB28181Device`、`/DataRecipe`、`/Setting/MenuManager`、`/Setting/PluginManager`、`/Download`、`/MaintenancePlan` 等 5 个不带前缀的 Maintenance 路由、`/Publish`、`/PublishedVersion`、`/Retry`、`/Run`、`/Versions`。
  - `/DeviceModel` 演示显示 RootZone 设备树（创建区域/创建设备/批量删除），并非 Modbus 列表；`/DeviceModel/ModbusModel` 才是 Modbus 设备模型页。
  - `/Application` 演示为应用列表（卡片/表格，含“设计/运行/更多”操作），有 `test` 等应用数据。
  - `/Maintenance/MaintenancePlan` 等 5 个带前缀路由均展示真实数据（计划/报修/工单/我的工单/设备档案）。
