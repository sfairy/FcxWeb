# FcxWeb 2D 大屏模板库 · 结构规范（_schema）

> 本文件是 `conf/skill/templates/` 下所有模板 JSON 的结构契约。
> 模板由人工按美学规范精修，质量分天然 ≥ 90，命中模板时**不调用 LLM**。

---

## 一、文件约定

| 项 | 约定 |
|----|------|
| 存放路径 | `conf/skill/templates/{模板ID}.json` |
| 文件名 | 必须与 `templateId` 一致，如 `tpl-factory-overview.json` |
| 编码 | UTF-8 无 BOM |
| 换行 | LF |
| 忽略文件 | 以下划线开头的文件（如 `_schema.md`）不参与加载 |
| 画布基准 | 1920×1080；实际画布不同时由加载器等比换算 |

---

## 二、顶层字段

```json
{
  "templateId": "tpl-factory-overview",
  "templateName": "工厂设备监控总览",
  "description": "面向制造业车间的设备状态、能耗与告警综合监控",
  "canvas": {"width": 1920, "height": 1080},
  "keywords": ["工厂", "车间", "设备", "产线", "监控", "制造"],
  "weight": 1.0,
  "layoutType": "three-column",
  "defaults": {"页面标题": "工厂设备监控总览", "指标1名称": "总功率"},
  "layer": {"width": 1920, "height": 1080, "backColor": "#07111d", "backgroundImage": ""},
  "components": {"cells": []}
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `templateId` | string | ✅ | 唯一标识，与文件名一致 |
| `templateName` | string | ✅ | 中文名称，也作为默认页面标题 |
| `description` | string | ⭕ | 一句话说明，供匹配打分参考 |
| `canvas` | object | ✅ | 模板设计基准尺寸 |
| `keywords` | []string | ✅ | 场景关键词，用于关键词硬匹配（建议 6-12 个） |
| `weight` | float | ⭕ | 模板权重，默认 1.0；通用模板可调低（0.8） |
| `layoutType` | string | ⭕ | 布局类型标签：`three-column` / `top-bottom` / `quadrant` / `center-focus` |
| `defaults` | map | ✅ | 占位符默认值，未从需求中解析到时使用 |
| `layer` | object | ✅ | 画布层配置，与 2D 输出契约一致 |
| `components.cells` | []object | ✅ | 组件数组，结构与 LLM 输出完全一致 |

---

## 三、cell 结构

与 2D 输出契约完全一致，每个 cell 必含：

```json
{
  "slot": "kpiGauge1",
  "shape": "fcxweb-view-chart-gauge-1",
  "name": "总功率仪表盘",
  "x": 44, "y": 160, "width": 140, "height": 140, "zIndex": 8,
  "data": {
    "detail": {
      "style": {
        "visible": 1,
        "backColor": "transparent",
        "foreColor": "#d7ecff",
        "fontSize": 14,
        "fontFamily": "Microsoft YaHei, PingFang SC, sans-serif",
        "fontWeight": 400,
        "textAlign": "left",
        "borderWidth": 0,
        "borderStyle": "solid",
        "borderColor": "transparent",
        "BorderEdges": 0,
        "opacity": 1,
        "zIndex": 8,
        "transform": 0,
        "animate": "",
        "text": "总功率",
        "diy": []
      },
      "animate": {"selected": [], "animateElement": [], "condition": {"deviceSN": "", "selectVideoType": 0, "isBandDevice": false, "bandType": 1, "dataID": "", "dataName": "", "operator": "", "OperatorValue": "", "OperatorMaxValue": ""}, "isExpression": false},
      "action": [],
      "dataBind": [],
      "active": []
    }
  }
}
```

**字段说明：**

| 字段 | 说明 |
|------|------|
| `slot` | 槽位名，仅模板内部使用，加载时会被移除，不进入最终输出 |
| `shape` | 必须来自 `shapeDescriptions` 的合法组件名 |
| `name` | 中文显示名，用于图层列表 |
| `x/y/width/height` | 基准画布（1920×1080）下的绝对像素 |
| `zIndex` | 层级：容器 1-2 / 装饰 2-3 / 内容 5-12 / 标题栏 30-35 / 交互 35-40 |
| `style.visible` | 固定 `1` |
| `style.text` | 文本组件必填；`view-svg-time`、图表类、边框类、装饰类可省略 |

---

## 四、占位符规范

模板中用 `{{名称}}` 占位，加载时按 `defaults` 或需求解析结果替换。

| 占位符 | 含义 | 默认值来源 |
|--------|------|-----------|
| `{{页面标题}}` | 大屏主标题 | 需求解析 → `defaults` → `templateName` |
| `{{指标N名称}}` | 第 N 个 KPI 的名称 | `defaults` |
| `{{指标N数值}}` | 第 N 个 KPI 的数值 | `defaults` |
| `{{指标N单位}}` | 第 N 个 KPI 的单位 | `defaults` |
| `{{设备N名称}}` | 列表/图表第 N 项名称 | `defaults` |
| `{{系列N名称}}` | 图表第 N 个系列名 | `defaults` |

**硬性要求：**

- 所有占位符必须在 `defaults` 中有对应键，否则加载时会被替换为空字符串并记录告警
- 占位符只能出现在 `style.text`、`style.title`、`style.unit` 等字符串字段中，不能出现在数字字段
- 加载器会做一次全量扫描，残留 `{{` 视为模板错误（降级为不命中）

---

## 五、布局基准（three-column，1920×1080）

```
外边距 24 / 栏间距 16 / 内容区 y=112~1000

页头
  dv-decoration3    x=0    y=88   w=1920 h=32  z=2
  view-svg-text     x=560  y=18   w=800  h=48  z=30   ← 主标题 34px
  view-svg-time     x=1672 y=26   w=200  h=36  z=31
  dv-decoration1    x=536  y=24   w=24   h=36  z=3

左栏 x=24  w=332
  L1  y=112 h=436    L2  y=564 h=436

中栏 x=372 w=1176
  M1  y=112 h=560    M2  y=688 h=312

右栏 x=1564 w=332
  R1  y=112 h=436    R2  y=564 h=436

页脚
  dv-decoration5    x=0 y=1024 w=1920 h=32 z=2
```

**栏内约定：**

- 面板标题：`x = 面板x + 16`，`y = 面板y + 12`，`w = 240`，`h = 28`，`fontSize=16`，`foreColor=#1ec8ff`
- 内容起点：`y = 面板y + 48`，`x = 面板x + 20`
- 内容右边界：`面板x + 面板w - 20`
- 内容下边界：`面板y + 面板h - 20`
- 同栏内相邻组件间距 ≥ 12px

---

## 六、配色与字体

| 用途 | 值 |
|------|-----|
| 画布背景 | `#07111d` |
| 面板底色 | `rgba(9,31,48,0.62)` |
| 标题色 | `#1ec8ff` |
| 正文色 | `#d7ecff` |
| 高亮数字 | `#ffd666` |
| 正常状态 | `#73f5c4` |
| 异常状态 | `#e05252` |
| 边框色 | `rgba(66,211,224,0.34)` |
| 字体族 | `Microsoft YaHei, PingFang SC, sans-serif` |

| 层级 | fontSize | fontWeight |
|------|----------|------------|
| 页面主标题 | 34 | 700 |
| 面板标题 | 16 | 700 |
| KPI 数值 | 28-32 | 700 |
| KPI 标签 | 14 | 400 |
| 正文 | 14 | 400 |

---

## 七、质量自检（新增模板时必须通过）

- [ ] JSON 可被 `encoding/json` 解析，无注释、尾逗号
- [ ] 所有 `shape` 存在于 `shapeDescriptions`
- [ ] 所有坐标满足 `x>=0 && y>=0 && x+width<=1920 && y+height<=1080`
- [ ] 同一面板内组件无重叠
- [ ] 至少 4 个 S 级组件（仪表盘/水球/环形饼图/渐变面积线）
- [ ] `view-svg-text` 数量 ≤ 4（含主标题与面板标题）
- [ ] 装饰元素 ≥ 4
- [ ] 所有 `{{占位符}}` 在 `defaults` 中有对应键
- [ ] 使用 `Score2DPage` 自评 ≥ 90 分