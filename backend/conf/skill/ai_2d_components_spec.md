# FcxWeb 2D 工业组态 · 组件完整属性参考手册

> 本文档作为系统提示词的一部分注入给 LLM，确保 LLM 精确了解每个 FcxWeb 2D 组件的数据结构、可用属性及其含义。

---

## 一、通用 cell 外层结构（所有组件共享）

每个组件在 `components.cells[]` 中的外层结构完全一致：

```json
{
  "shape": "组件类型名（从可用清单逐字选取）",
  "name": "组件显示名称",
  "x": 100, "y": 100,
  "width": 300, "height": 200,
  "zIndex": 5,
  "data": { "detail": { "style": { ... }, "animate": { ... }, "action": [], "dataBind": [], "active": [] } }
}
```

**外层字段说明：**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| shape | string | 是 | 组件类型名，必须从可用清单逐字选取 |
| name | string | 是 | 显示在编辑器中的名称 |
| x / y | number | 是 | 左上角坐标（像素），原点在左上角 |
| width / height | number | 是 | 组件宽高（像素） |
| zIndex | number | 是 | 层级。负数用于背景(-100~-1)，1用于边框容器，标题栏区域用30-40，面板标题用7-8，内容区用8-12 |
| data.detail.style | object | 是 | 组件样式属性，详见下文各组件的 style 字段 |
| data.detail.animate | object | 否 | 动画配置（所有组件统一结构，一般留空对象即可） |
| data.detail.action | array | 否 | 交互动作（AI生成时留空数组 []） |
| data.detail.dataBind | array | 否 | 数据绑定（AI生成时留空数组 []） |
| data.detail.active | array | 否 | 激活条件（AI生成时留空数组 []） |

---

## 二、数据绑定通用规范（dataBind + active）

### 2.0.1 数据绑定机制概述

FcxWeb 2D 组件通过两套配置实现实时数据驱动：**dataBind**（数据订阅）和 **active**（条件触发与值注入）。两者配合完成"MQTT 数据到达 → 条件判断 → 组件更新"的完整链路。

```
实时数据到达
    ↓
ViewPagerContainer 收到 readDataPush
    ↓
遍历所有 cell：
  1. 匹配 active[].condition.dataID（或 dataBind[].dataID）
  2. 判断 isBandDevice → 是否匹配 DeviceUuid
  3. 表达式求值（或直接透传 Value）
  4. emit('{identifier}activeEvent', { ID, result, dataID, ... })
    ↓
组件监听 '{identifier}activeEvent'
    ↓
根据 ID 分支更新内部变量（text / value / option 等）
```

### 2.0.2 dataBind 结构（订阅声明）

```json
"dataBind": [
  {
    "property": "text",           // 目标属性名（见各组件速查表）
    "dataName": "温度传感器#1",    // 数据点显示名称（仅UI展示用）
    "dataID": "550e8400-e29b-...", // 数据点模型 UUID
    "isBandDevice": false,         // 是否绑定具体设备
    "deviceSN": "",               // 设备 UUID（isBandDevice=true 时必填）
    "DeviceName": ""              // 设备显示名称（仅UI展示用）
  }
]
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| property | string | 是 | 组件接收数据的属性名，见各组件速查表。常用值：`text`、`value`、`option`、`realData`、`url`、`imgUrl`、`DeviceSN` |
| dataName | string | 否 | 数据点中文名称，仅编辑器属性面板展示 |
| dataID | string | 是 | 数据点模型 UUID，用于 MQTT 订阅和值匹配 |
| isBandDevice | boolean | 是 | `true`=只收该设备的这条数据；`false`=全局设备通用 |
| deviceSN | string | 条件 | isBandDevice=true 时必填，填写设备 UUID |
| DeviceName | string | 否 | 设备名称，仅编辑器展示 |

### 2.0.3 active 结构（条件触发 + 值计算）

```json
"active": [
  {
    "id": "ShowVariable",                      // 触发ID（用于组件内事件路由）
    "name": "显示变量值",                       // 条件名称（仅UI展示）
    "result": "",                              // 运行时计算结果（AI生成时留空）
    "isExpression": true,                      // true=开启表达式求值, false=直接透传原始值
    "condition": {
      "deviceSN": "dev-001",                   // 设备UUID（非绑定设备时可空）
      "dataID": "data-uuid-xxx",              // 数据点模型UUID
      "operator": ">=",                       // 比较运算符：== != > >= < <= <> <!>
      "operatorValue": "60",                  // 阈值（当 isExpression=true 时生效）
      "operatorMaxValue": "80",               // 上界（仅 <>（区间内）和 <!>（区间外）使用）
      "dataType": "number",                   // 数据类型：number / text / bool
      "logic": "",                            // 多条件逻辑："" / "&&" / "||"
      "group": 0,                             // 条件分组编号（0基），同组内按logic组合
      "compareData": "",                      // 比较基准数据ID（用于两个数据点比较）
      "isBandDevice": false,                  // 是否绑定到具体设备
      "isManual": false,                      // 是否手动指定值
      "ManualValue": "",                      // 手动值（当 isManual=true 时生效）
      "AlarmModelUuid": "",                   // 告警模型UUID（告警绑定专用）
      "AlarmModelId": "",                     // 告警模型ID
      "AlarmLevel": 0                         // 告警等级筛选
    }
  }
]
```

| 字段 | 说明 |
|------|------|
| id | 组件内事件路由ID。组件在 mounted 中监听 `{identifier}activeEvent`，根据 `data.ID` 分支处理。常用值见各组件速查表 |
| isExpression | `true`=表达式模式(用 operator/operatorValue 比较)；`false`=透传模式(直接使用原始 Value) |
| operator | `==` / `!=` / `>` / `>=` / `<` / `<=` / `<>`（区间内）/ `<!>`（区间外） |
| logic | 多条件逻辑。同组内用 `&&`(同时满足) 或 `||`(任一满足) |

### 2.0.4 AI 生成数据绑定的规则

1. **dataBind 和 active 必须配合使用**：dataBind 声明订阅，active 定义触发条件和值计算方式
2. **dataBind[].property 必须与 active[].id 对应**：比如 `property="value"` 对应 `id="ShowVariable"`
3. **isBandDevice 一致性**：同一个组件的 dataBind 和 active 的 isBandDevice 应一致
4. **dataID 一致性**：dataBind 和 active 中引用同一数据点时，dataID 必须相同
5. **AI 生成的初始值**：dataBind 留空 `[]`，active 留空 `[]`。数据绑定通常由用户在编辑器中手动配置
6. **当用户明确要求数据绑定时**：必须同时填写 dataBind 和 active，并告知用户 dataID/deviceSN 需要替换为实际值

### 2.0.5 组件数据绑定速查表

| 组件 shape | dataBind.property | active.id | 说明 |
|-----------|-------------------|-----------|------|
| view-svg-text | text | ShowText | 直接显示数据值到文本 |
| view-svg-variable | value | ShowVariable | 数值变量显示（支持进制/精度） |
| view-svg-textStatus | text | ShowText | 文本状态显示（可配合 showRule 配色） |
| view-svg-voiceStatus | text | ShowText | 语音状态显示 |
| view-svg-userStatus | text | ShowText | 用户状态显示 |
| view-svg-time | （不支持） | （不支持） | 时间组件，数据源来自系统时间或 NTP |
| view-svg-weather | （不支持） | （不支持） | 天气组件，数据源来自天气API |
| view-svg-image | imgUrl | ShowImg | 动态切换图片URL |
| view-svg-url / view-url | url | ShowUrl | 动态切换URL |
| view-svg-slide | option | ShowSlide | 滑动选择器联动数据 |
| view-svg-gauge / view-gauge / view-real-data-gauge | realData | ShowRealData | 仪表盘实时数值 |
| view-svg-thermometer / view-real-data-thermometer | realData | ShowRealData | 温度计实时数值 |
| view-real-data-tank | realData | ShowRealData | 罐体液位实时数值 |
| view-real-data-semicircle | realData | ShowRealData | 半圆环实时数值 |
| view-real-data-turbine | realData | ShowRealData | 水轮/涡轮实时数值 |
| view-svg-pie | option | ShowPieData | 饼图数据 |
| view-svg-bar / view-bar | option | ShowBarData | 柱状图数据 |
| view-svg-line / view-line | option | ShowLineData | 折线图数据 |
| view-svg-chart / view-chart | option | ShowChartData | 通用图表数据 |
| view-real-data-smooth-chart | option | ShowSmoothChartData | 平滑折线图数据 |
| view-real-data-chart / view-real-data-chart-by-device | option | ShowRealDataChart | 实时图表数据 |
| view-real-data-measuring | option | ShowMeasuringData | 测点图表数据 |
| view-real-data-video | DeviceSN | ShowDeviceVideo | 视频组件绑定设备 |
| view-real-table | option | ShowRealTableData | 实时表格数据 |
| view-table / view-table-animate | option | ShowTableData | 静态/滚动表格数据 |
| view-barrage | text | ShowBarrage | 弹幕数据 |
| view-button / view-svg-button | text | ShowButtonText | 按钮文本更新 |
| view-progress | value | ShowProgress | 进度条数值 |
| view-svg-html | （不支持） | （不支持） | HTML自由组件不走数据绑定 |
| view-svg-3d | （不支持） | （不支持） | 3D模型组件通过gltf/diy配置 |
| view-xls | （不支持） | （不支持） | Excel数据通过报表配置轮询 |
| view-svg-word-doc | （不支持） | （不支持） | Word文档自行加载 |
| view-pager-container | option | ShowContainerData | 翻页容器数据联动 |
| view-svg-calendar | （不支持） | （不支持） | 日历组件，数据源来自日程API |
| view-svg-fan / view-svg-motor / view-svg-pump / view-svg-pipe / ... | （不支持） | 通过 animate.condition | SVG图元通过动画条件控制，不走dataBind/active |

---

## 三、各组件详细属性说明

### 2.1 view-svg-text（万能文本组件）
**用途**：FcxWebPage2D 最基础积木。显示多行文本，可做标题、KPI指标卡、设备状态行、面板标题、简单表格等一切纯文本展示。
**zIndex 建议**：页面标题用30-35，面板标题用7-8，内容区文本用8-12。
**数据绑定**：`property="text"`, `active.id="ShowText"`。实时数据直接覆盖 `style.text` 显示。典型场景：温度值显示、设备名称动态更新、状态文字切换。支持 isExpression=true 做阈值判断（如>60显示告警色），isExpression=false 直接透传原始值。

**style 字段完整属性：**
| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| visible | number | 1 | 1=显示, 0=隐藏 |
| text | string | "" | 显示文本，多行用 `\n` 换行。支持中文、英文、数字、特殊符号 |
| backColor | string | "transparent" | 背景色，支持 `#RRGGBB` 和 `rgba(r,g,b,a)` |
| foreColor | string | "#d7ecff" | 文字颜色，十六进制 |
| fontSize | number | 18 | 字号（px） |
| fontFamily | string | "Microsoft YaHei, PingFang SC, sans-serif" | 字体 |
| fontWeight | number | 400 | 字重（100-900），400=正常, 700=加粗, 900=特粗 |
| textAlign | string | "center" | 对齐：`"left"` \| `"center"` \| `"right"` |
| letterSpacing | number | 0 | 字间距（px） |
| italic | number | 0 | 0=正常, 1=斜体 |
| borderWidth | number | 0 | 边框宽度（px） |
| borderStyle | string | "solid" | 边框样式：`"solid"` \| `"dashed"` \| `"dotted"` |
| borderColor | string | "transparent" | 边框颜色 |
| BorderEdges | number | 0 | 圆角弧度（px），0=直角，2-6=圆角 |
| opacity | number | 1 | 透明度（0-1），1=不透明 |
| zIndex | number | - | 已在上层 cell 设置，style 内可不写 |
| transform | number | 0 | 变换：0=正常，-1099=水平翻转，-1098=垂直翻转 |
| animate | string | "" | 动画类型名，一般留空 |
| diy | array | [] | 自定义属性数组，view-svg-text 一般留空 [] |

**典型示例：**
- **页面大标题**：fontSize: 34, fontWeight: 700, textAlign: "center", foreColor: "#f4fdff", backColor: "transparent"
- **面板小标题**：fontSize: 16, fontWeight: 700, textAlign: "left", foreColor: "#1ec8ff", backColor: "transparent"
- **KPI 指标卡**：fontSize: 18-24, fontWeight: 700, textAlign: "center", foreColor: "#ffd666", backColor: "rgba(5,18,31,0.74)", borderWidth: 1, borderColor: "rgba(66,211,224,0.34)", BorderEdges: 3
- **设备状态行**：fontSize: 14, fontWeight: 400, textAlign: "left", foreColor: "#7ad7a5", backColor: "transparent"
- **告警文本**：foreColor: "#e05252" 或 "#ffd666"

---

### 2.2 view-svg-image（图片组件）
**用途**：显示内置素材图片（SVG/PNG）。必须通过 diy 字段传图片路径。
**zIndex 建议**：背景图片用 -10 到 -1，设备插图用 5-10。
**数据绑定**：`property="imgUrl"`, `active.id="ShowImg"`。实时数据驱动图片URL切换。典型场景：设备状态切换不同图标（运行/停机/故障三色图），根据数值区间显示不同等级图标。图片URL需预先上传至素材库。

**style 字段属性（与 view-svg-text 基本相同，额外注意）：**
| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| visible | number | 1 | 1=显示, 0=隐藏 |
| backColor | string | "transparent" | 背景色 |
| foreColor | string | "#d7ecff" | 前景色（对图片可能无意义但仍保留） |
| borderWidth | number | 0 | 边框宽度 |
| borderStyle | string | "solid" | 边框样式 |
| borderColor | string | "transparent" | 边框颜色 |
| BorderEdges | number | 0 | 圆角 |  |
| opacity | number | 1 | 透明度 |
| transform | number | 0 | 0正常/-1099水平翻转/-1098垂直翻转 |
| animate | string | "" | 动画类型，一般留空 |
| zIndex | number | - | 同 cell.zIndex |
| **diy** | array | **必填！** | 必须包含 imageURL 条目，见下文 |

**diy 字段（图片路径，必填）：**
```json
"diy": [
  {
    "name": "displayConfig.Properties.ImageUrl",
    "type": 5,
    "value": "/static/images/ui/illustrations/illustration-01.png",
    "key": "imageURL"
  }
]
```
- `name`：固定为 `"displayConfig.Properties.ImageUrl"`
- `type`：固定为 `5`
- `value`：图片路径，**只能用内置素材路径**
- `key`：固定为 `"imageURL"`

**内置素材路径清单**（禁止臆造）：
```
整页背景：  /static/images/ui/backgrounds/full/bg-full-01.png ~ bg-full-07.png
设备插图：  /static/images/ui/illustrations/
电气设备：  /static/images/components/electric-machinery/
风机：     /static/images/components/fan/
水泵：     /static/images/components/pump/
搅拌器：   /static/images/components/blender/
暖通设备：  /static/images/components/hvac/
管道：     /static/images/components/conduit/
```

---

### 2.3 view-svg-time（系统时间组件）
**用途**：显示当前系统日期/时间。**自动更新，不需要 text 属性**。
**推荐尺寸**：宽度 180-260px，高度 40-60px。
**推荐位置**：画布右上角，与页面标题在同一行。
**zIndex 建议**：30-35（标题栏层级）。
**数据绑定**：不支持。此组件数据源为系统时钟/NTP 校时，不走 dataBind/active 机制。时间格式通过 style.diy 配置，AI 生成时 diy 留空 `[]`。

**style 字段属性：**
| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| visible | number | 1 | 显示/隐藏 |
| fontSize | number | 16 | 字号 |
| fontFamily | string | "Microsoft YaHei, PingFang SC, sans-serif" | 字体 |
| fontWeight | number | 400 | 字重 |
| foreColor | string | "#d7ecff" | 文字颜色 |
| backColor | string | "transparent" | 背景色 |
| textAlign | string | "left" | 对齐 |
| letterSpacing | number | 0 | 字间距 |
| borderWidth | number | 0 | 边框宽度 |
| borderStyle | string | "solid" | 边框样式 |
| borderColor | string | "transparent" | 边框颜色 |
| BorderEdges | number | 0 | 圆角 |
| opacity | number | 1 | 透明度 |
| transform | number | 0 | 变换 |
| animate | string | "" | 动画 |
| diy | array | [] | 留空 |

**注意**：view-svg-time 的 `TimeFormat` 和 `IsShowWeek` 等配置通过 style.diy 设置（一般不设，使用默认格式 YY-MM-DD HH:mm:ss）。AI 生成时 diy 留空即可。

---

### 2.4 view-svg-text-status（状态文本组件）
**用途**：根据绑定的数据值显示不同颜色/内容的文本，支持状态判断。
**zIndex 建议**：8-12。
**数据绑定**：`property="text"`, `active.id="ShowText"`。核心能力是通过 showRule 规则表实现"不同数值→不同显示效果"。典型场景：设备运行/停机/故障三态文字切换、告警级别着色（红/橙/黄/绿）、数值区间分段颜色。

**style 字段属性**：与 view-svg-text 相同，但 text 字段一般由数据绑定驱动。AI 生成时用静态示意文本。

---

### 2.5 view-svg-image-status（状态图片组件）
**用途**：根据绑定的数据值显示不同的图片。类似 view-svg-text-status 的图片版。
**zIndex 建议**：8-12。
**数据绑定**：`property="imgUrl"`, `active.id="ShowImg"`。根据数值切换不同状态图片（如绿灯/黄灯/红灯）。配合 showRule 可实现与 text-status 相同的状态判断逻辑，区别是输出为图片切换。

**style 字段属性**：与 view-svg-image 相同，图片路径通过 diy 设置。

---

### 2.6 dv-border-box1（科技风边框容器1）
**用途**：深蓝色科技风装饰边框，用于包裹一个面板区域作为外框。边框带四角装饰、光效。
**推荐尺寸**：至少 200×150。
**zIndex 建议**：1（让内容层叠在上面）。
**数据绑定**：不支持。边框容器为纯装饰组件，其子内容（叠加在上面的文本/图表）各自独立绑定数据。
**重要**：边框容器自身不显示文字，面板标题需要叠加 view-svg-text 组件实现。

**style 字段属性：**
| 属性 | 类型 | 说明 |
|------|------|------|
| visible | number | 1=可见 |
| backColor | string | 建议 "rgba(5,18,31,0.45)" 半透明 |
| borderWidth | number | 0（边框由组件自身渲染） |
| BorderEdges | number | 0 |
| opacity | number | 1 |
| diy | array | [] |
| animate | string | "" |

**使用模式**（面板 = 边框容器 + 标题文本 + 内容组件）：
```
dv-border-box1 (zIndex:1, 面板区域)
  └── view-svg-text (zIndex:7, 面板标题，放在面板区域顶部偏左)
  └── view-svg-text (zIndex:8, 面板内容文字）
  └── 图表/表格等 (zIndex:8-12, 面板数据展示）
```

---

### 2.7 dv-border-box8（科技风边框容器8）
**用途**：与 dv-border-box1 类似的科技风装饰边框，视觉风格略有差异（更多光点装饰）。
**属性与使用方法**：同 dv-border-box1。

---

### 2.8 dv-border-box2 ~ dv-border-box7, dv-border-box9 ~ dv-border-box13
**说明**：DV 边框系列（box1 到 box13）均用于面板外框装饰，风格各有不同。如果清单中有这些组件，用法同 dv-border-box1，只需放到面板外层作为容器即可。

---

### 2.9 dv-decoration1 ~ dv-decoration8
**用途**：纯装饰性组件，用于在大屏上添加科技感装饰线条、光效、角落装饰。
**推荐尺寸**：小尺寸（如 80×80 到 200×200）。
**zIndex 建议**：25-30（较高层级，在内容之上做装饰）。
**style 属性**：同 dv-border-box1 的 style 结构。

---

### 2.10 ViewCanvasMoveLineArrow（流动箭头管线）
**用途**：在设备之间绘制带流动动画的方向箭头管线。表达能量流、水流、气流方向。
**特殊属性**：通过 diy 配置管线的起点、终点、控制点、方向等。
**zIndex 建议**：3-5（底层，设备图标在上面）。

**style 字段属性**：
| 属性 | 类型 | 说明 |
|------|------|------|
| visible | number | 1=可见 |
| backColor | string | "transparent" 或半透明 |
| borderWidth | number | 0 |
| diy | array | 管线配置（起点终点等，AI生成时可用默认） |

**注意**：ViewCanvasMoveLineArrow 需要 diy 配置起点和终点坐标，AI 生成时如果用户没有指定设备间连接关系，可以先用默认配置。

---

### 2.11 view-svg-electric1 ~ view-svg-electric5（电气元件）
**用途**：电力系统专用图形元件。用于配电/变电/电气一次接线图。每个编号对应不同的电气符号。
**推荐尺寸**：120-300px 宽，120-300px 高。
**zIndex 建议**：5-8。

**style 字段属性**：与 view-svg-image 相同结构。
- 电气元件的图形由组件自身渲染（不需要 diy 传图），所以 style 中 diy 留空即可。
- 可通过 foreColor 调整线条颜色。

---

### 2.12 fcxweb-view-device-status（设备在线统计）
**用途**：展示设备总数、在线数、离线数、告警数的统计面板。适合放在页面顶部或侧边栏的汇总区域。
**推荐尺寸**：至少 200×150。
**zIndex 建议**：8-10。
**数据绑定**：组件内置统计逻辑自动聚合设备状态数据，不需要手动配置 dataBind。AI 生成时 dataBind 留空 `[]`。

**style 字段属性**：通用 style 属性 + 设备绑定通过 dataBind 配置（AI 生成时留空，用示意文本即可）。
**注意**：该组件依赖数据绑定来展示真实统计，AI 生成时绑定数组留空。

---

### 2.13 fcxweb-view-real-data-smooth-chart-by-device（实时平滑曲线）
**用途**：按设备展示实时数据的平滑折线图。支持多设备多测点的实时曲线。
**推荐尺寸**：至少 300×200，建议 600×300 或更大。
**zIndex 建议**：8-10。
**数据绑定**：`property="option"`, `active.id="ShowSmoothChartData"`。需要绑定设备+测点才能展示真实数据。AI 生成时 binding 留空，组件将显示空图表。
**注意**：需要 dataBind 绑定设备+测点才能展示真实数据。AI 生成时绑定留空，组件将显示空图表或占位状态。

**style 字段属性**：通用 style 属性。

---

### 2.14 fcxweb-view-history-trend-chart（历史趋势图）
**用途**：展示设备历史数据的趋势曲线。与实时曲线互斥，二选一。
**推荐尺寸**：至少 300×200。
**zIndex 建议**：8-10。
**数据绑定**：`property="option"`, `active.id` 按图表类型区分（`ShowHistoryTrend` 等）。历史图表通过时间范围查询数据，不走实时 push，由组件自行查询。

---

### 2.15 fcxweb-view-history-difference（历史同环比）
**用途**：展示数据的历史同期对比/环比分析图表。
**推荐尺寸**：至少 300×250。
**zIndex 建议**：8-10。
**数据绑定**：`property="option"`, `active.id="ShowDifferenceData"`。同环比比较需要两组时间范围的数据，由组件按配置自行查询。

---

### 2.16 fcxweb-view-real-table（实时表格 / ViewRealTable）
**用途**：展示多设备多数据点的实时数据表格。
**推荐尺寸**：至少 250×150。
**zIndex 建议**：8-10。
**数据绑定**：`property="option"`, `active.id="ShowRealTableData"`。实时数据推送到表格行中，支持多行多列的动态刷新。

**style 字段属性**：通用 style 属性。表格需要 dataBind 绑定数据源。

---

### 2.17 view-device-alarm-list（实时告警列表）
**用途**：展示当前活跃告警的列表，含告警级别、时间、描述。通常放右侧面板或底部区域。
**推荐尺寸**：至少 200×200。
**zIndex 建议**：8-10。
**数据绑定**：不支持常规 dataBind。告警数据通过 active.condition 中的 `AlarmModelUuid`/`AlarmLevel` 告警条件筛选，由系统告警引擎推送。

**style 字段属性**：通用 style 属性。

---

### 2.18 view-device-real-data-table（设备实时数据表）
**用途**：以表格形式展示设备实时数据。与 fcxweb-view-real-table 功能相似，二选一即可。
**推荐尺寸**：至少 250×150。
**zIndex 建议**：8-10。
**数据绑定**：`property="option"`, `active.id="ShowTableData"`。与 fcxweb-view-real-table 相同的数据绑定语义。

---

### 2.19 view-progress-bars（进度条/进度条组）
**用途**：以条形图展示多个进度/占比指标。适合展示设备负载率、能耗占比、完成率等。
**推荐尺寸**：至少 200×100。
**zIndex 建议**：8-10。
**数据绑定**：`property="value"`, `active.id="ShowProgress"`。数值范围 0-100，实时驱动进度条填充比例。支持单条和多条进度条组。

**style 字段属性**：通用 style 属性。进度数据通过 dataBind 绑定。

---

### 2.20 view-svg-button（按钮组件）
**用途**：交互按钮，可触发动作（跳转、切换页面等）。
**推荐尺寸**：120×36 至 200×48。
**zIndex 建议**：35-40（顶层交互）。
**数据绑定**：`property="text"`, `active.id="ShowButtonText"`。实时数据驱动按钮文字动态更新（如"启动中"/"已运行"）。按钮点击动作通过 action 数组配置。

**style 字段属性**：
| 属性 | 类型 | 说明 |
|------|------|------|
| text | string | 按钮文字 |
| fontSize | number | 字号（建议 14-18） |
| foreColor | string | 文字颜色 |
| backColor | string | 按钮背景色 |
| borderWidth | number | 边框宽度 |
| borderColor | string | 边框颜色 |
| BorderEdges | number | 圆角 |
| opacity | number | 透明度 |
| animate | string | 动画 |

---

### 2.21 view-svg-switch（开关组件）
**用途**：开关切换控件，用于启停设备、切换模式等交互。
**推荐尺寸**：60×30 到 100×40。
**zIndex 建议**：35-40。
**数据绑定**：不支持直接 dataBind。开关状态通过 action 配置控制设备指令下发，回显状态通过附带的状态文本组件间接实现。

**style 字段属性**：通用 style。开关状态通过 action 配置控制。

---

### 2.22 view-svg-line / ViewSvgLine（装饰线条）
**用途**：在画布上绘制水平或垂直装饰线/分隔线。
**推荐尺寸**：宽度可变（如 4×100 等），用于分隔区域。
**zIndex 建议**：2-3。

**style 字段属性**：
| 属性 | 类型 | 说明 |
|------|------|------|
| backColor | string | 线条颜色（用 backColor 替代） |
| foreColor | string | 可用作线条颜色 |
| borderWidth | number | 线条粗细 |
| borderColor | string | 线条颜色 |
| opacity | number | 透明度（可做半透明分隔） |

---

### 2.23 ViewCanvasMove / ViewMoveLineArrow（流动连接线）
**用途**：同 ViewCanvasMoveLineArrow，在节点间绘制带流动动画的连线。
**zIndex 建议**：3-5。

---

### 2.24 view-svg-variable（变量文本组件）
**用途**：显示系统变量/设备数据的文本，有数据变化时会动态更新。
**数据绑定**：`property="value"`, `active.id="ShowVariable"`。这是核心数据展示组件，支持进制转换（十进制/十六进制/八进制/二进制）和浮点精度控制（ShowFloatNumber）。典型场景：温度/压力/流量/转速等模拟量实时显示。isExpression=false 时直接透传原始值并格式化为文本。
**style 字段属性**：同 view-svg-text。

---

### 2.25 view-svg-map（地图系列：ViewSvgMap1 / ViewSvgMapGIS / ViewSvgMap3D / ViewSvgMapIndoor）
**用途**：GIS地图、室内地图、3D地图展示。适合城市级监控大屏。
**推荐尺寸**：至少 400×300。
**zIndex 建议**：5-8。
**数据绑定**：不支持常规 dataBind。地图点位/标记通过专用 GIS 数据接口加载，由地图引擎内部处理。

---

### 2.26 view-svg-slider / ViewSlide（滑块组件）
**用途**：滑动条控件，用于调节参数。
**推荐尺寸**：200×30 到 300×40。
**zIndex 建议**：35-40。
**数据绑定**：`property="option"`, `active.id="ShowSlide"`。滑块当前值和范围通过数据绑定同步。

---

### 2.27 view-svg-voice-status（语音状态组件）
**用途**：显示语音/音频状态指示器。
**推荐尺寸**：80×80 到 120×120。
**zIndex 建议**：30-35。
**数据绑定**：`property="text"`, `active.id="ShowText"`。实时数据驱动语音播报状态文本更新（如"正在播报"/"已停止"）。

---

### 2.28 view-svg-user-status（用户状态组件）
**用途**：显示当前登录用户信息、在线状态。
**推荐尺寸**：120×40 到 200×50。
**zIndex 建议**：30-35（顶部标题栏区域）。
**数据绑定**：`property="text"`, `active.id="ShowText"`。实时显示用户在线状态、用户名等信息。数据源来自系统会话，通常不需要配置 dataBind。

---

### 2.29 ViewWeather（天气组件）
**用途**：显示天气信息。
**推荐尺寸**：160×60 到 260×80。
**zIndex 建议**：30-35（顶部标题栏区域）。
**数据绑定**：不支持。天气数据来自天气 API（如和风天气），不走 dataBind/active 机制。

---

### 2.30 view-svg-html（HTML自由组件）

**渲染机制**：利用 SVG `<foreignObject>` 嵌入完整 HTML 文档。组件自身有一个带 `backColor`/`borderColor`/`BorderEdges` 样式的外层 div 容器，HTML 内容通过 `v-html` 渲染在容器内部。HTML 源码写在 `style.diy` 的 `HtmlData` 字段中（纯字符串），不是写在 `style.text` 中。

**支持的动画**：`blink`（闪烁）、`Zoom`（缩放）、`animateSpin`（旋转）、`millcolorGrad`（颜色渐变）。动画作用于组件整体容器，不影响内部 HTML 独立元素的动画。

**推荐尺寸**：整页（1920×1080）或面板区域；也支持小尺寸（如标题装饰条 440×44、顶部导航 1920×84）。

**zIndex 建议**：-100（全页背景在底层）、6-7（面板装饰）、30（顶部导航/标题栏）。
**数据绑定**：不支持。HTML 自由组件内容完全由 style.diy.HtmlData 静态控制，不走 dataBind/active 机制。如需动态数据，须在 HTML 内嵌入 JS 自行处理 WebSocket/轮询。

---

#### 六大典型应用场景

| 场景 | 尺寸建议 | zIndex | 说明 |
|------|---------|--------|------|
| **全页背景** | 1920×1080 | -100 | 深色渐变背景 + 网格线 + 四角装饰 + 暗角压暗 |
| **顶部标题栏** | 1920×84~100 | 30 | 左侧Logo + 居中标题文字 + 右侧日期，渐变底色 |
| **面板标题装饰条** | 440×44 等 | 6~7 | 带左侧色条/图标的面板标题，替代纯文本标题 |
| **自定义图表/ECharts** | 400×300 等 | 8~10 | 嵌入 ECharts 实例或任意第三方可视化库 |
| **数字时钟/翻牌器** | 300×80 等 | 30~35 | CSS 实现的翻牌数字、LED 时钟等特效 |
| **数据面板自由排版** | 按需 | 8~12 | 自定义行列布局、卡片式数据展示 |

---

#### style 字段说明

| 字段 | 作用 | 说明 |
|------|------|------|
| `backColor` | 外层容器背景色 | 支持 `transparent`（让 HTML 内容完全控制背景） |
| `borderWidth` / `borderColor` | 容器边框 | HTML 组件自带边框，空格子时设 0 / transparent |
| `BorderEdges` | 容器圆角 | 单位 px，0 为直角 |
| `opacity` | 整体透明度 | 0~1，HTML 内容也随容器一起半透明 |
| `text` | **不用于显示内容** | HTML 内容通过 `style.diy.HtmlData` 渲染，`style.text` 值会被忽略或仅作占位 |
| `animate` | 动画 | 触发后整个容器执行 blink/Zoom/animateSpin/millcolorGrad |

---

#### style.diy 特殊配置（必填）

```json
"diy": [
  {
    "name": "configComponent.html.HtmlData",
    "type": 11,
    "rows": 30,
    "value": "<style>...</style><div>...</div>",
    "key": "HtmlData"
  }
]
```

| 字段 | 值 | 说明 |
|------|-----|------|
| `name` | 固定 `"configComponent.html.HtmlData"` | 不能改 |
| `type` | 固定 `11` | 表示多行文本编辑器类型 |
| `rows` | 固定 `30` | 编辑器行数，不影响渲染 |
| `key` | 固定 `"HtmlData"` | 不能改 |
| `value` | HTML/CSS 源码字符串 | 换行用 `\n`，双引号用 `\"` 转义 |

---

#### CSS 作用域警告（重要）

`v-html` 渲染的内容中 `<style>` 标签**会污染整个页面全局样式**。AI 生成 HTML 时必须遵守以下规则：

1. **所有 CSS 选择器必须加唯一前缀**（如 `.my-bg` 而非 `body` 或 `.container`），防止覆盖页面其他元素
2. **不要定义全局选择器**：禁止 `body{}`、`*{}`、`html{}`、`div{}`、`svg{}` 等裸标签选择器
3. **推荐使用 BEM 命名**：如 `.fcxweb-header`、`.fcxweb-header__title`、`.fcxweb-header--active`
4. **移除默认 margin/padding 只在自己的容器上做**：`.my-panel { margin:0; padding:0 }`
5. **不要引入外部字体/图标库的 @import**：只使用系统字体栈（`Microsoft YaHei, PingFang SC, sans-serif`）

---

#### 完整样式示例（全页背景）

AI 生成的典型全页 1920×1080 背景示例：

```json
{
  "shape": "view-svg-html",
  "name": "大屏整体背景",
  "x": 0, "y": 0,
  "width": 1920, "height": 1080,
  "zIndex": -100,
  "data": {
    "detail": {
      "style": {
        "visible": 1,
        "backColor": "transparent",
        "foreColor": "#d7ecff",
        "fontSize": 16,
        "fontWeight": 400,
        "textAlign": "center",
        "letterSpacing": 0,
        "italic": 0,
        "borderWidth": 0,
        "borderStyle": "solid",
        "borderColor": "transparent",
        "BorderEdges": 0,
        "opacity": 1,
        "zIndex": -100,
        "transform": 0,
        "animate": "",
        "text": "大屏整体背景",
        "diy": [{
          "name": "configComponent.html.HtmlData",
          "type": 11,
          "rows": 30,
          "value": "\n<style>.pA-bg{width:100%;height:100%;overflow:hidden;position:relative;background:radial-gradient(1200px 700px at 50% 46%,#0b2a49 0%,#07203a 45%,#04101f 78%,#02060f 100%)}\n.pA-bg .grid{position:absolute;inset:0;background-image:linear-gradient(rgba(48,150,220,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(48,150,220,.05) 1px,transparent 1px);background-size:64px 64px}\n.pA-bg .vig{position:absolute;inset:0;background:radial-gradient(1400px 900px at 50% 50%,transparent 55%,rgba(1,5,12,.72) 100%)}\n.pA-bg .cor{position:absolute;width:220px;height:220px}\n.pA-bg .c1{left:0;bottom:0;border-left:2px solid #1ec8ff88;border-bottom:2px solid #1ec8ff88}\n.pA-bg .c2{right:0;bottom:0;border-right:2px solid #1ec8ff88;border-bottom:2px solid #1ec8ff88}\n.pA-bg .c3{left:0;top:0;border-left:2px solid #1ec8ff55;border-top:2px solid #1ec8ff55}\n.pA-bg .c4{right:0;top:0;border-right:2px solid #1ec8ff55;border-top:2px solid #1ec8ff55}</style>\n<div class=\"pA-bg\"><div class=\"grid\"></div><i class=\"cor c1\"></i><i class=\"cor c2\"></i><i class=\"cor c3\"></i><i class=\"cor c4\"></i><div class=\"vig\"></div></div>",
          "key": "HtmlData"
        }]
      },
      "animate": { "selected": [], "animateElement": [], "condition": {}, "isExpression": false },
      "action": [],
      "dataBind": [],
      "active": []
    }
  }
}
```

**HTML 源码展开（实际是压缩在 value 字符串中）：**

```html
<style>
.pA-bg {
  width: 100%; height: 100%; overflow: hidden; position: relative;
  background: radial-gradient(1200px 700px at 50% 46%, #0b2a49 0%, #07203a 45%, #04101f 78%, #02060f 100%);
}
.pA-bg .grid {
  position: absolute; inset: 0;
  background-image:
    linear-gradient(rgba(48,150,220,.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(48,150,220,.05) 1px, transparent 1px);
  background-size: 64px 64px;
}
.pA-bg .vig {
  position: absolute; inset: 0;
  background: radial-gradient(1400px 900px at 50% 50%, transparent 55%, rgba(1,5,12,.72) 100%);
}
.pA-bg .cor { position: absolute; width: 220px; height: 220px; }
.pA-bg .c1 { left:0; bottom:0; border-left:2px solid #1ec8ff88; border-bottom:2px solid #1ec8ff88; }
.pA-bg .c2 { right:0; bottom:0; border-right:2px solid #1ec8ff88; border-bottom:2px solid #1ec8ff88; }
.pA-bg .c3 { left:0; top:0; border-left:2px solid #1ec8ff55; border-top:2px solid #1ec8ff55; }
.pA-bg .c4 { right:0; top:0; border-right:2px solid #1ec8ff55; border-top:2px solid #1ec8ff55; }
</style>
<div class="pA-bg">
  <div class="grid"></div>
  <i class="cor c1"></i><i class="cor c2"></i>
  <i class="cor c3"></i><i class="cor c4"></i>
  <div class="vig"></div>
</div>
```

这个背景效果：深色径向渐变底色 + 64px 网格线 + 四角 L 形装饰边框 + 径向暗角压暗。

---

#### 顶部标题栏示例

```html
<style>
.fcxweb-topbar { position:relative; width:100%; height:100%;
  background:linear-gradient(180deg,rgba(8,49,102,.9) 0%,rgba(8,49,102,.4) 70%,transparent 100%);
  display:flex; align-items:center; justify-content:center; }
.fcxweb-topbar .title { color:#d7ecff; font-size:36px; font-weight:700;
  letter-spacing:12px; text-shadow:0 0 20px rgba(30,200,255,.5); }
.fcxweb-topbar .deco-l,.fcxweb-topbar .deco-r { position:absolute; top:50%; transform:translateY(-50%);
  width:120px; height:3px; background:linear-gradient(90deg,transparent,#1ec8ff,#1ec8ff,transparent); }
.fcxweb-topbar .deco-l { left:200px; }
.fcxweb-topbar .deco-r { right:200px; }
</style>
<div class="fcxweb-topbar"><i class="deco-l"></i><span class="title">工业物联网监控平台</span><i class="deco-r"></i></div>
```

---

#### 面板标题装饰条示例（替代纯文本标题）

```html
<style>
.fcxweb-panel-title { display:flex; align-items:center; height:100%; padding-left:16px; }
.fcxweb-panel-title .bar { width:4px; height:20px; background:#1ec8ff; border-radius:2px; margin-right:10px; }
.fcxweb-panel-title .txt { color:#c8e6ff; font-size:16px; font-weight:700; letter-spacing:2px; }
</style>
<div class="fcxweb-panel-title"><i class="bar"></i><span class="txt">设备运行状态</span></div>
```

---

#### 嵌入 ECharts 示例（需确保 echart/three 等库已加载）

```html
<div id="echart-container" style="width:100%;height:100%;"></div>
<script>
(function(){
  var dom = document.getElementById('echart-container');
  if(typeof echarts !== 'undefined' && dom){
    var chart = echarts.init(dom);
    chart.setOption({ /* ECharts 配置 */ });
    window.addEventListener('resize',function(){chart.resize();});
  }
})();
</script>
```

---

### 2.31 view-svg-sql-query（SQL查询组件）
**用途**：执行 SQL 查询并展示结果。
**推荐尺寸**：至少 200×150。
**zIndex 建议**：8-10。
**数据绑定**：不支持。数据源来自 SQL 查询配置，由组件自行执行查询并刷新。

---

### 2.32 view-svg-input-text（文本输入框）
**用途**：可输入文本的控件。
**推荐尺寸**：200×36。
**zIndex 建议**：35-40。
**数据绑定**：不支持。输入组件通过用户交互获取值，而非数据绑定驱动。

---

### 2.33 view-svg-combox / ViewComBox（下拉选择框）
**用途**：下拉选择控件。
**推荐尺寸**：120×32 到 200×36。
**zIndex 建议**：35-40。
**数据绑定**：不支持。下拉选项数据通过组件配置静态定义，选择值通过交互事件传递。

---

### 2.34 view-svg-menu / ViewMenu（菜单组件）
**用途**：导航菜单，用于页面间切换或功能导航。
**推荐尺寸**：根据菜单项数量，建议 150-300 宽。
**zIndex 建议**：35-40。
**数据绑定**：不支持。菜单项通过组件配置静态定义，点击事件通过 action 触发页面跳转。

---

### 2.35 view-svg-barrage / ViewBarrage（弹幕组件）
**用途**：滚动弹幕效果，适合展示实时消息、日志流。
**推荐尺寸**：至少 400×60。
**zIndex 建议**：30-35。
**数据绑定**：`property="text"`, `active.id="ShowBarrage"`。实时数据推送以弹幕滚动形式展示，适合告警消息流、操作日志流。

---

### 2.36 ViewPagerContainer（轮播容器）
**用途**：可轮播切换的多页容器，放入多个子页面。
**推荐尺寸**：与面板相同。
**zIndex 建议**：6-8。
**数据绑定**：`property="option"`, `active.id="ShowContainerData"`。轮播间隔、当前页索引通过数据绑定动态控制。

---

### 2.37 ViewXls / ViewWordDoc / ViewPdf / ViewUrl（文档/网页组件）
**用途**：嵌入 Excel、Word、PDF 文档或外部网页。
**推荐尺寸**：至少 400×300。
**zIndex 建议**：8-10。
**数据绑定**：ViewUrl 支持 `property="url"`, `active.id="ShowUrl"`（动态切换 URL）。ViewXls/ViewWordDoc/ViewPdf 不支持 dataBind，数据源来自文档路径配置或报表配置。
**注意**：需要 style.url 字段指定文档路径或网页URL。

---

### 2.38 View3DModel（3D模型组件）
**用途**：在 2D 页面上嵌入 3D 模型。
**推荐尺寸**：至少 300×300。
**zIndex 建议**：5-8。
**数据绑定**：不支持 dataBind。模型路径通过 style.diy 配置，3D 场景内部交互由 Three.js 引擎独立处理。

---

### 2.39 ViewSvgImage（SVG图片加载组件）
**用途**：加载 FcxWeb 内置 SVG 图形文件。与 view-svg-image 功能相似。
**数据绑定**：`property="imgUrl"`, `active.id="ShowImg"`。与 view-svg-image 相同的数据绑定语义。
**style 字段属性**：同 view-svg-image。

---

### 2.40 ViewRealDataSmoothChart / ViewRealDataChart（实时数据图表）
**用途**：实时平滑曲线 / 实时数据图表（非按设备版本）。
**推荐尺寸**：至少 300×200。
**zIndex 建议**：8-10。
**数据绑定**：`property="option"`, `active.id` 按图表类型区分：平滑图用 `ShowSmoothChartData`，实时图用 `ShowRealDataChart`。实时数据推送到 ECharts option 中，驱动图表动态更新。

---

### 2.41 仪表盘系列（ViewChartGauge, ViewChartGauge1~15, ViewChartCategory1~3, ViewDiyChartGauge, fcxweb-view-measuring）

**用途**：各类仪表盘/刻度盘组件，展示单一数值指标（温度、压力、转速等）。仪表盘是大屏上视觉冲击力最强的组件，必须优先使用。

**推荐尺寸**：130×130 到 180×180（正方形），两个仪表盘紧挨放置形成仪表矩阵。
**zIndex 建议**：8-12。

**数据绑定**：`property="realData"`, `active.id="ShowRealData"`。实时数据驱动指针位置。AI 生成时 dataBind 留空，组件显示静态示意。

**style 字段属性**：通用 style。仪表盘通过 foreColor 设置指针/文字颜色，backColor 设置底盘颜色。

**各型号视觉特征（必须按场景选型）：**

| 型号 | 视觉外观 | 最佳场景 | 推荐尺寸 |
|------|---------|---------|---------|
| `fcxweb-view-chart-gauge-0` | 经典弧形仪表盘，深蓝底盘+白色刻度+红色指针，类似汽车仪表盘 | 通用、温度、压力 | 140×140 |
| `fcxweb-view-chart-gauge-1` | 科技蓝环形仪表，外层发光刻度环，中心大数字显示，视觉效果最酷炫 | **核心KPI首选**、功率、总能耗 | 150×150 |
| `fcxweb-view-chart-gauge-2` | 半圆环仪表，底部半圆弧形刻度，中心数值大字 | 电流、电压、转速 | 140×140 |
| `fcxweb-view-chart-gauge-3` | 压力表风格，白色底盘+黑色刻度+红色指针，经典工业风 | 压力、液压、气压 | 140×140 |
| `fcxweb-view-chart-gauge-4` | 多色段环形仪表，绿/黄/红三色区间，指针清晰 | 需要阈值展示的指标 | 140×140 |
| `fcxweb-view-chart-gauge-5` | 极简线性仪表，细刻度线+纤细指针 | 辅助指标、空间有限时 | 120×120 |
| `fcxweb-view-chart-gauge-7` | 温度计风格仪表，垂直温度计+液柱填充 | 温度专用 | 100×160 |
| `fcxweb-view-chart-gauge-8` | 双层3D环形，外层刻度环+内层发光环，三维立体感 | 关键设备核心参数 | 160×160 |
| `fcxweb-view-chart-gauge-9` | 极简3D环形，薄环+悬浮数字，高品位设计 | 现代风大屏 | 150×150 |
| `fcxweb-view-chart-gauge-10` | 多层同心圆环仪表，三环分别表示不同量程 | 复合指标展示 | 160×160 |
| `fcxweb-view-chart-gauge-12` | 渐变环形仪表，色彩从绿到红渐进 | 负载率、利用率 | 150×150 |
| `fcxweb-view-chart-gauge-14` | 横向条形仪表，水平刻度条+指针 | 横向空间充裕时 | 180×100 |
| `fcxweb-view-chart-gauge-15` | 3D半球仪表，球面刻度+光影效果 | 高视觉要求场景 | 150×150 |
| `fcxweb-view-measuring` | 测量型刻度盘，多条刻线+精确读数 | 需要精确值的场景 | 150×150 |
| `fcxweb-view-chart-gauge-diy` | 完全可自定义的仪表盘，配置灵活 | 特殊需求 | 140×140 |
| `fcxweb-view-chart-category-1` | 分类主题仪表盘风格1 | 按分类展示的仪表组 | 140×140 |
| `fcxweb-view-chart-category-2` | 分类主题仪表盘风格2 | 按分类展示的仪表组 | 140×140 |
| `fcxweb-view-chart-category-3` | 分类主题仪表盘风格3 | 按分类展示的仪表组 | 140×140 |

**仪表盘布局规范：**
- 至少 4 个仪表盘形成矩阵感（2列×2行或4列×1行）
- 同一行的仪表盘 y 坐标对齐，间距 12-16px
- 仪表盘上方加小标签文本（view-svg-text, fontSize:14, foreColor:#d7ecff）说明指标名称
- 仪表盘中心数值由组件自身渲染，不需要叠加文字组件

---

### 2.42 历史图表系列

**包含**：fcxweb-view-history-trend-chart, fcxweb-view-history-data-chart, fcxweb-view-history-data-smooth-chart, fcxweb-view-history-chart-single, fcxweb-view-history-trend-chart-by-date, fcxweb-view-history-stacked-trend-chart, fcxweb-view-history-smooth-stacked-trend-chart, fcxweb-view-history-raw-data-chart, fcxweb-view-history-difference, fcxweb-view-history-diy-difference, fcxweb-view-history-hour

**用途**：各类历史数据图表（趋势、堆叠、同环比等）。
**推荐尺寸**：至少 300×200（建议 600×300 以上以展示足够数据点）。
**zIndex 建议**：8-10。

**各型号视觉特征：**
| 型号 | 视觉外观 | 最佳场景 |
|------|---------|---------|
| `fcxweb-view-history-trend-chart` | 标准折线趋势图，X轴时间+Y轴数值，单/多系列线 | **历史曲线首选**、设备长期运行趋势 |
| `fcxweb-view-history-trend-chart-by-date` | 按日维度聚合的趋势图，柱状+折线结合 | 日报/周报趋势 |
| `fcxweb-view-history-data-smooth-chart` | 平滑曲线版历史趋势，贝塞尔曲线渲染 | 需要视觉柔和的趋势展示 |
| `fcxweb-view-history-stacked-trend-chart` | 堆叠面积趋势图，多系列从上到下堆叠 | 多指标总和构成分析 |
| `fcxweb-view-history-smooth-stacked-trend-chart` | 平滑版堆叠趋势图 | 同上但更柔和 |
| `fcxweb-view-history-difference` | 同环比对比图，双柱对比+折线 | 本月vs上月、今年vs去年 |
| `fcxweb-view-history-diy-difference` | 自定义同环比，更灵活的对比配置 | 特殊对比需求 |
| `fcxweb-view-history-hour` | 按小时维度聚合的柱状图 | 当日运行时段分析 |
| `fcxweb-view-history-chart-single` | 单设备单测点专用图表，简洁 | 聚焦单个指标 |
| `fcxweb-view-history-data-chart` | 通用历史数据图表 | 多设备多测点 |
| `fcxweb-view-history-raw-data-chart` | 原始数据点散点图 | 数据质量检查 |

**数据绑定**：`property="option"`, `active.id` 按图表类型区分。历史图表通过时间范围查询数据，初次加载由组件自行查询，不走实时 push。

---

### 2.43 ViewDeviceMap（设备地图组件）
**用途**：在地图上标注设备位置。
**推荐尺寸**：至少 400×300。
**zIndex 建议**：5-8。
**数据绑定**：不支持常规 dataBind。设备位置标注通过地图引擎的专用 API 加载，由组件内部处理。

---

### 2.44 alarmList / AlarmView / dataHistoryReport / systemLogger / SQLReportView / dataHistoryQueryReport
**用途**：设备管理类组件（告警列表、历史报告、系统日志、SQL报表等）。
**推荐尺寸**：至少 250×200。
**zIndex 建议**：8-10。
**数据绑定**：alarmList 可通过告警条件绑定（`AlarmModelUuid`/`AlarmLevel`）。SQLReportView/dataHistoryQueryReport 通过 SQL/报表配置查询，不走 dataBind。其余组件数据源由后端定时轮询或页面级初始化。

---

### 2.45 ViewSvgFlowCharting_1 ~ ViewSvgFlowCharting_10（流程图元件）
**用途**：流程图中使用的各种形状元件。
**推荐尺寸**：100-200px。
**zIndex 建议**：5-8。
**数据绑定**：不支持。SVG 图元为静态装饰元件，如需动态效果，通过 animate.condition 配置动画触发条件。

---

### 2.46 ViewSvgArrows 系列（箭头元件1~54）
**用途**：各种风格的箭头指示器。用于连接设备、指示流向。
**推荐尺寸**：60-120px。
**zIndex 建议**：5-8。
**数据绑定**：不支持。SVG 图元为静态装饰元件，如需动态效果，通过 animate.condition 配置动画触发条件。

---

### 2.47 ViewSvgCircle / ViewSvgRect / ViewSvgTriangle / ViewSvgEllipse / ViewSvgDiamond 等 Canvas 图形
**用途**：基础几何图形（圆、矩形、三角、椭圆、菱形、六边形、八边形、平行四边形、漏斗、圆柱、立方体等）。
**推荐尺寸**：80-200px。
**zIndex 建议**：5-8。
**数据绑定**：不支持。几何图形为静态装饰元件，如需动态效果，通过 animate.condition 配置。

**style 字段**：通用 style，通过 backColor 设置填充色，borderColor 设置边框色。

---

### 2.48 electric_1 ~ electric_8（电气元件库）
**用途**：ComponentClassification 分类下的电气元件，用于电气接线图。
**推荐尺寸**：120-300px。
**zIndex 建议**：5-8。
**数据绑定**：不支持。电气元件为静态 SVG 图元，如需动态效果，通过 animate.condition 配置。

---

### 2.49 ViewPngImage（PNG图片组件）
**用途**：加载 PNG 格式的素材图片。通过 diy 传图。
**数据绑定**：`property="imgUrl"`, `active.id="ShowImg"`。与 view-svg-image 相同的数据绑定语义。
**style 字段属性**：同 view-svg-image。

---

### 2.50 ViewBigScreen 系列（大屏专用图表）

**包含**：fcxweb-view-big-screen-radar, fcxweb-view-big-screen-ring-pie, fcxweb-view-big-screen-sankey, fcxweb-view-big-screen-ranking-bar, fcxweb-view-big-screen-liquid-fill, fcxweb-view-big-screen-progress, fcxweb-view-big-screen-logarithmic-regression-scatter, fcxweb-view-big-screen-linear-gradient-line, fcxweb-view-big-screen-horizontal-bar, fcxweb-view-big-screen-heatmap, fcxweb-view-big-screen-graph, fcxweb-view-big-screen-gradient-bar, fcxweb-view-big-screen-gradient-area-line, fcxweb-view-big-screen-gauge, fcxweb-view-big-screen-funnel, fcxweb-view-big-screen-basic-bar, fcxweb-view-big-screen-basic-line, fcxweb-view-big-screen-basic-pie, fcxweb-view-big-screen-basic-scatter, fcxweb-view-big-screen-capsule-bar, fcxweb-view-big-screen-bar-line, fcxweb-view-big-screen-dual-gradient-area-line, fcxweb-view-big-screen-treemap

**用途**：大屏专用高级图表，视觉效果远超普通图表。**这些是大屏"好看"的核心组件，必须大量使用！**

**推荐尺寸**：至少 200×200，建议 300×250 或更大。
**zIndex 建议**：8-12。

**数据绑定**：`property="option"`, `active.id="ShowChartData"`。数据推送到 ECharts option 中驱动图表更新。AI 生成时 dataBind 留空，组件显示空图表占位状态。

**通用 style 结构一致**，数据通过 dataBind 绑定。

**各型号视觉特征（必须按场景选型，禁止用文本替代图）：**

| 型号（shape） | 视觉外观 | 最佳场景 | 推荐尺寸 |
|-------------|---------|---------|---------|
| `fcxweb-view-big-screen-gradient-area-line` | 渐变填充面积折线图，底部发光的蓝色渐变填充+亮色折线，科技感极强 | **主趋势图首选**、总功率/总能耗曲线 | 900×400 |
| `fcxweb-view-big-screen-liquid-fill` | 水球填充图，圆形球体内部液体随百分比升降，波浪动画 | 在线率、完成率、液位 | 130×130 |
| `fcxweb-view-big-screen-ring-pie` | 环形饼图，中间空心+外围环形色块，带图例 | 占比分析、设备类型分布 | 180×180 |
| `fcxweb-view-big-screen-ranking-bar` | 排名条形图，横向条形从高到低排列，带排名序号 | TOP排行榜、设备耗能排名 | 300×200 |
| `fcxweb-view-big-screen-capsule-bar` | 胶囊型柱状图，圆角矩形柱体，色彩鲜艳 | 多状态对比、在线/离线/告警 | 300×180 |
| `fcxweb-view-big-screen-gradient-bar` | 渐变填充柱状图，每根柱子从上到下颜色渐变 | 月度统计、分类统计 | 300×200 |
| `fcxweb-view-big-screen-horizontal-bar` | 横向柱状图，从左到右伸出 | 分类对比、横向空间充裕时 | 300×200 |
| `fcxweb-view-big-screen-basic-bar` | 基础柱状图，简洁标准 | 简单对比 | 200×150 |
| `fcxweb-view-big-screen-basic-line` | 基础折线图 | 折线趋势 | 300×200 |
| `fcxweb-view-big-screen-linear-gradient-line` | 渐变折线图，线条带发光渐变效果 | 趋势更美观的折线场景 | 300×200 |
| `fcxweb-view-big-screen-dual-gradient-area-line` | 双系列渐变面积图，两条渐变面积曲线叠加 | 两个指标对比趋势 | 400×250 |
| `fcxweb-view-big-screen-bar-line` | 柱状+折线混合图，柱状表示量+折线表示率 | 销量vs增长率等混合指标 | 300×200 |
| `fcxweb-view-big-screen-basic-pie` | 基础饼图，完整圆形切割 | 占比分析（备选） | 180×180 |
| `fcxweb-view-big-screen-radar` | 雷达图，多边形辐射轴线 | 多维指标综合评分 | 250×250 |
| `fcxweb-view-big-screen-sankey` | 桑基图，流动带状分支图 | 能量流/数据流/物流方向 | 300×250 |
| `fcxweb-view-big-screen-funnel` | 漏斗图，从上到下逐级收窄 | 转化率/递减过程 | 200×250 |
| `fcxweb-view-big-screen-heatmap` | 热力图，色块矩阵深浅表示密度 | 数据密度分布/时间分布 | 300×250 |
| `fcxweb-view-big-screen-treemap` | 矩形树图，嵌套矩形大小表示层级占比 | 层级数据展示 | 300×250 |
| `fcxweb-view-big-screen-graph` | 关系图/拓扑图，节点+连线 | 设备拓扑/网络关系 | 300×250 |
| `fcxweb-view-big-screen-gauge` | 大屏仪表盘风格 | 关键指标的仪表展示 | 150×150 |
| `fcxweb-view-big-screen-basic-scatter` | 散点图 | 相关性分析 | 300×200 |

**大屏图表选型原则：**
- 中心主图优先用 `fcxweb-view-big-screen-gradient-area-line`（渐变面积图，最有科技感）
- 占比数据优先用 `fcxweb-view-big-screen-ring-pie`（环形饼图比基础饼图更高级）
- 排名/TOP数据优先用 `fcxweb-view-big-screen-ranking-bar`（排名条形图）
- 百分比指标优先用 `fcxweb-view-big-screen-liquid-fill`（水球图比进度条更生动）
- 状态对比优先用 `fcxweb-view-big-screen-capsule-bar`（胶囊柱比普通柱状图更现代）

---

### 2.51 视频组件系列（ViewVideo, ViewPlayVideoList, ViewPlayHistoryVideoList, ViewSnapHistoryVideoList, ViewHistoryImageList）
**用途**：视频播放、视频列表、历史视频回放、抓拍回放、历史图片列表等。
**推荐尺寸**：至少 300×200。
**zIndex 建议**：8-12。
**数据绑定**：ViewVideo 支持 `property="DeviceSN"`, `active.id="ShowDeviceVideo"`，通过设备绑定切换视频流。其余列表组件通过配置的通道/设备参数加载，不走 dataBind。
**注意**：需要配置视频通道/设备，AI 生成时绑定留空。

---

### 2.52 登录页组件系列（ViewSvgLoginUserName, ViewSvgLoginPassword, ViewSvgLoginButton, ViewSvgLoginOutButton）
**用途**：登录页专用组件。仅在 login 页面模板中使用。
**数据绑定**：不支持。登录组件通过用户交互获取值，不走 dataBind 机制。
**2D 大屏生成时不要使用这些组件。**

---

## 四、通用 style 结构骨架（所有组件必须包含）

```json
{
  "visible": 1,
  "backColor": "transparent",
  "foreColor": "#d7ecff",
  "fontSize": 18,
  "fontFamily": "Microsoft YaHei, PingFang SC, sans-serif",
  "fontWeight": 400,
  "textAlign": "center",
  "letterSpacing": 0,
  "italic": 0,
  "borderWidth": 0,
  "borderStyle": "solid",
  "borderColor": "transparent",
  "BorderEdges": 0,
  "opacity": 1,
  "zIndex": 5,
  "transform": 0,
  "animate": "",
  "text": "",
  "diy": []
}
```

**AI 生成时的简化原则**：
- 只需要写与默认值不同的属性
- 但 `visible`、`backColor`、`foreColor`、`fontSize`、`text`（文本类组件）、`diy`（图片类组件）应明确写出
- `animate`、`action`、`dataBind`、`active` 全部留空或空数组