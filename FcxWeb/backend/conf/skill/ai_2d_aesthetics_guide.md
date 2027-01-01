# FcxWeb 2D 大屏 · AI生成美学硬性规范（最高优先级）

> ⚠️ **本文档优先级高于所有其他提示词**
> 当其他提示词与本文档冲突时，以本文档为准
> 违反以下任何一条 = 生成失败，必须重做

---

## 一、组件视觉等级与强制选择规则

### 1.1 视觉等级金字塔（从上到下，越往上越好）

```
         ┌─────────────────┐
         │   S级 (必选)     │  ← 核心KPI指标，视觉效果最震撼
         │  仪表盘/水球/饼图 │
         ├─────────────────┤
         │   A级 (强烈推荐)  │  ← 数据趋势和分析图表
         │ 柱状/面积/排名/散点│
         ├─────────────────┤
         │   B级 (允许使用)  │  ← 表格/列表/状态卡
         │ 表格/告警/设备统计│
         ├─────────────────┤
         │   Z级 (严格限制)  │  ← 纯文本，最后手段
         │ view-svg-text    │
         └─────────────────┘
```

### 1.2 强制选择决策树（必须严格遵守）

```
用户需求是什么类型的数据？
        │
        ├── 数值型指标（温度/压力/功率/能耗...）
        │       │
        │       ├── 需要展示实时当前值？
        │       │       └── ✅ 强制使用: fcxweb-view-chart-gauge-1 (仪表盘)
        │       │           ❌ 禁止: view-svg-text
        │       │
        │       └── 需要展示百分比（在线率/完成率/负载率）？
        │               └── ✅ 强制使用: fcxweb-view-big-screen-liquid-fill (水球图)
        │                   ❌ 禁止: view-svg-text
        │
        ├── 对比型数据（多设备对比/多状态对比）
        │       │
        │       ├── 需要排名（TOP5/TOP10）？
        │       │       └── ✅ 强制使用: fcxweb-view-big-screen-ranking-bar (排名柱状图)
        │       │
        │       └── 需要多状态分布（在线/离线/告警）？
        │               └── ✅ 强制使用: fcxweb-view-big-screen-capsule-bar (胶囊柱)
        │
        ├── 占比型数据（设备类型分布/能耗占比）
        │       └── ✅ 强制使用: fcxweb-view-big-screen-ring-pie (环形饼图)
        │           ❌ 禁止: view-svg-text 或基础饼图
        │
        ├── 趋势型数据（历史曲线/实时变化）
        │       │
        │       ├── 页面中心主图位置？
        │       │       └── ✅ 强制使用: fcxweb-view-big-screen-gradient-area-line (渐变面积折线)
        │       │
        │       └── 辅助位置或空间有限？
        │               └── ✅ 推荐使用: fcxweb-view-big-screen-basic-line (基础折线)
        │
        ├── 列表型数据（告警列表/操作日志）
        │       └── ✅ 推荐使用: view-device-alarm-list (告警列表) / ComOperationLogger (日志)
        │
        └── 表格型数据（多字段数据展示）
                └── ✅ 推荐使用: fcxweb-view-real-table (数据表格)
```

### 1.3 Z级组件（view-svg-text）使用限制

**全局限制：整个页面最多允许使用 3 个 view-svg-text**

**仅允许在以下场景使用（且必须满足条件）：**
1. ✅ 页面主标题（1个，fontSize≥34, fontWeight=700, foreColor=#1ec8ff）
2. ✅ 面板标题（每个面板1个，fontSize=16, fontWeight=700, foreColor=#1ec8ff）
3. ✅ 系统时间显示（1个，使用 view-svg-time 更佳）

**绝对禁止的场景：**
- ❌ 用 view-svg-text 展示 KPI 数值（必须用仪表盘/水球图/进度条）
- ❌ 用 view-svg-text 展示百分比（必须用水球图/饼图）
- ❌ 用 view-svg-text 展示对比数据（必须用柱状图/胶囊柱）
- ❌ 用 view-svg-text 展示列表数据（必须用表格/告警列表）
- ❌ 用 view-svg-text 堆砌超过3个

---

## 二、好 vs 坏 对比示例

### 示例1：展示"总功率 1250kW"

❌ **错误做法（Z级，丑陋）：**
```json
{
  "shape": "view-svg-text",
  "name": "总功率",
  "x": 100, "y": 100, "width": 200, "height": 80,
  "data": {
    "detail": {
      "style": {
        "text": "总功率\n1250kW",
        "fontSize": 24,
        "foreColor": "#ffffff"
      }
    }
  }
}
```
**问题：** 纯文本堆砌，毫无科技感，像Excel表格

✅ **正确做法（S级，酷炫）：**
```json
{
  "shape": "fcxweb-view-chart-gauge-1",
  "name": "总功率仪表盘",
  "x": 100, "y": 100, "width": 150, "height": 150,
  "data": {
    "detail": {
      "style": {
        "title": "总功率",
        "titleFontSize": 14,
        "titleColor": "#d7ecff",
        "value": 1250,
        "unit": "kW",
        "valueFontSize": 28,
        "valueColor": "#ffd666",
        "min": 0,
        "max": 2000,
        "startAngle": 225,
        "endAngle": -45,
        "axisLineColor": "#42d3e0",
        "pointerColor": "#1ec8ff"
      }
    }
  }
}
```
**效果：** 发光刻度环+中心大数字，科技感爆棚

---

### 示例2：展示"设备在线率 95.8%"

❌ **错误做法（Z级，丑陋）：**
```json
{
  "shape": "view-svg-text",
  "name": "在线率",
  "x": 300, "y": 100, "width": 180, "height": 80,
  "data": {
    "detail": {
      "style": {
        "text": "设备在线率\n95.8%",
        "fontSize": 24,
        "foreColor": "#73f5c4"
      }
    }
  }
}
```

✅ **正确做法（S级，生动）：**
```json
{
  "shape": "fcxweb-view-big-screen-liquid-fill",
  "name": "设备在线率水球",
  "x": 300, "y": 100, "width": 130, "height": 130,
  "data": {
    "detail": {
      "style": {
        "title": "设备在线率",
        "titleFontSize": 14,
        "titleColor": "#d7ecff",
        "value": 95.8,
        "unit": "%",
        "valueFontSize": 28,
        "valueColor": "#ffd666",
        "waterColor": "#1ec8ff",
        "backgroundColor": "rgba(9,31,48,0.8)",
        "waveHeight": 10,
        "waveCount": 2
      }
    }
  }
}
```
**效果：** 圆形球体+波浪动画，生动直观

---

### 示例3：展示"设备类型分布"

❌ **错误做法（Z级，丑陋）：**
```json
{
  "shape": "view-svg-text",
  "name": "设备分布",
  "x": 500, "y": 100, "width": 200, "height": 120,
  "data": {
    "detail": {
      "style": {
        "text": "泵: 30台(40%)\n电机: 25台(33%)\n风机: 20台(27%)",
        "fontSize": 16,
        "foreColor": "#ffffff"
      }
    }
  }
}
```

✅ **正确做法（S级，高级）：**
```json
{
  "shape": "fcxweb-view-big-screen-ring-pie",
  "name": "设备类型占比",
  "x": 500, "y": 100, "width": 180, "height": 180,
  "data": {
    "detail": {
      "style": {
        "title": "设备类型分布",
        "titleFontSize": 16,
        "titleColor": "#1ec8ff",
        "series": [
          {"name": "泵", "value": 30, "color": "#1ec8ff"},
          {"name": "电机", "value": 25, "color": "#ffd666"},
          {"name": "风机", "value": 20, "color": "#73f5c4"}
        ],
        "showLegend": true,
        "legendPosition": "right",
        "legendTextColor": "#d7ecff",
        "legendFontSize": 12
      }
    }
  }
}
```
**效果：** 中空环形+色块+图例，专业大屏感

---

### 示例4：展示"TOP5耗能设备排行"

❌ **错误做法（Z级，丑陋）：**
```json
{
  "shape": "view-svg-text",
  "name": "TOP5",
  "x": 700, "y": 100, "width": 250, "height": 180,
  "data": {
    "detail": {
      "style": {
        "text": "1. 泵房A - 520kW\n2. 压缩机B - 480kW\n3. 锅炉C - 390kW...",
        "fontSize": 14,
        "foreColor": "#ffffff"
      }
    }
  }
}
```

✅ **正确做法（A级，直观）：**
```json
{
  "shape": "fcxweb-view-big-screen-ranking-bar",
  "name": "TOP5耗能设备",
  "x": 700, "y": 100, "width": 300, "height": 200,
  "data": {
    "detail": {
      "style": {
        "title": "TOP5 耗能设备",
        "titleFontSize": 16,
        "titleColor": "#1ec8ff",
        "data": [
          {"name": "泵房A", "value": 520, "unit": "kW", "color": "#e05252"},
          {"name": "压缩机B", "value": 480, "unit": "kW", "color": "#ffd666"},
          {"name": "锅炉C", "value": 390, "unit": "kW", "color": "#73f5c4"},
          {"name": "冷却塔D", "value": 320, "unit": "kW", "color": "#1ec8ff"},
          {"name": "风机E", "value": 280, "unit": "kW", "color": "#d7ecff"}
        ],
        "showRank": true,
        "barColor": "#1ec8ff",
        "labelColor": "#d7ecff",
        "valueColor": "#ffd666"
      }
    }
  }
}
```

---

### 示例5：展示"24小时功率趋势"

❌ **错误做法（Z级，丑陋）：**
```json
{
  "shape": "view-svg-text",
  "name": "趋势",
  "x": 100, "y": 300, "width": 900, "height": 50,
  "data": {
    "detail": {
      "style": {
        "text": "00:00 500kW | 04:00 480kW | 08:00 750kW | 12:00 1200kW | 16:00 1150kW | 20:00 900kW",
        "fontSize": 12,
        "foreColor": "#ffffff"
      }
    }
  }
}
```

✅ **正确做法（S级，震撼）：**
```json
{
  "shape": "fcxweb-view-big-screen-gradient-area-line",
  "name": "24小时功率趋势",
  "x": 380, "y": 170, "width": 900, "height": 350,
  "data": {
    "detail": {
      "style": {
        "title": "24小时功率趋势",
        "titleFontSize": 18,
        "titleColor": "#1ec8ff",
        "xAxis": ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00", "24:00"],
        "series": [
          {
            "name": "功率",
            "data": [500, 480, 750, 1200, 1150, 900, 650],
            "type": "line",
            "color": "#1ec8ff",
            "areaColor": "rgba(30,200,255,0.3)",
            "smooth": true,
            "lineWidth": 3
          }
        ],
        "yAxisUnit": "kW",
        "gridLineColor": "rgba(66,211,224,0.1)",
        "tooltipShow": true
      }
    }
  },
  "zIndex": 10
}
```
**效果：** 底部发光蓝色渐变填充+亮色折线，页面视觉焦点

---

## 三、面板容器嵌套规范

### 3.1 主面板结构（dv-border-box8）

**正确的嵌套层次：**
```
dv-border-box8 (容器, zIndex:1)
  ├── view-svg-text (面板标题, zIndex:7, y=面板内12px)
  ├── [S/A/B级核心组件] (zIndex:8-12)
  │   ├── fcxweb-view-chart-gauge-1 (仪表盘)
  │   ├── fcxweb-view-big-screen-liquid-fill (水球图)
  │   └── fcxweb-view-big-screen-ranking-bar (排名柱)
  └── [辅助组件] (zIndex:5-6)
      └── view-device-alarm-list (告警列表)
```

**完整示例：左侧面板（仪表盘区）**
```json
{
  "shape": "dv-border-box8",
  "name": "左侧面板-设备监控",
  "x": 24, "y": 134, "width": 340, "height": 886,
  "zIndex": 1,
  "data": {
    "detail": {
      "style": {
        "backColor": "rgba(9,31,48,0.62)",
        "borderColor": "rgba(66,211,224,0.34)"
      }
    }
  },
  "children": [
    {
      "shape": "view-svg-text",
      "name": "面板标题",
      "x": 40, "y": 146, "width": 308, "height": 36,
      "zIndex": 7,
      "data": {
        "detail": {
          "style": {
            "text": "核心设备监控",
            "fontSize": 16,
            "fontWeight": "700",
            "foreColor": "#1ec8ff"
          }
        }
      }
    },
    {
      "shape": "fcxweb-view-chart-gauge-1",
      "name": "总功率",
      "x": 40, "y": 195, "width": 145, "height": 145,
      "zIndex": 10,
      "data": { ... }
    },
    {
      "shape": "fcxweb-view-chart-gauge-1",
      "name": "总能耗",
      "x": 205, "y": 195, "width": 145, "height": 145,
      "zIndex": 10,
      "data": { ... }
    },
    {
      "shape": "fcxweb-view-big-screen-liquid-fill",
      "name": "在线率",
      "x": 40, "y": 360, "width": 130, "height": 130,
      "zIndex": 10,
      "data": { ... }
    },
    {
      "shape": "fcxweb-view-big-screen-capsule-bar",
      "name": "设备状态",
      "x": 190, "y": 360, "width": 160, "height": 130,
      "zIndex": 10,
      "data": { ... }
    },
    {
      "shape": "view-device-alarm-list",
      "name": "实时告警",
      "x": 40, "y": 510, "width": 308, "height": 480,
      "zIndex": 8,
      "data": { ... }
    }
  ]
}
```

---

## 四、装饰元素必填清单

**每个页面必须包含至少4个装饰元素：**

| # | 装饰组件 | 推荐位置 | 尺寸 | zIndex |
|---|---------|---------|------|--------|
| 1 | `dv-decoration3` | 顶部标题栏下方光带 | 全宽×40 | 2 |
| 2 | `dv-decoration5` | 底部装饰带 | 全宽×40 | 2 |
| 3 | `dv-decoration1` 或 `dv-decoration2` | 左上角角标 | 80×80 | 3 |
| 4 | `dv-decoration1` 或 `dv-decoration2` | 右上角角标 | 80×80 | 3 |

**可选装饰（增加科技感）：**
- 左下角/右下角角标（dv-decoration1/2）
- 面板内部四角小装饰（dv-decoration2, 尺寸40×40）

---

## 五、配色速查表（复制粘贴用）

| 用途 | 颜色值 | 使用场景 |
|------|--------|---------|
| 深色背景 | `#07111d` | 画布背景 |
| 面板底色 | `rgba(9,31,48,0.62)` | dv-border-box8背景 |
| 标题色 | `#1ec8ff` | 所有标题文字 |
| 高亮数字 | `#ffd666` | KPI数值、强调数据 |
| 正常状态 | `#73f5c4` | 在线、正常、合格 |
| 异常状态 | `#e05252` | 离线、告警、故障 |
| 正文颜色 | `#d7ecff` | 描述文字、标签 |
| 边框颜色 | `rgba(66,211,224,0.34)` | 面板边框、分割线 |
| 图表主色 | `#1ec8ff` | 折线、柱状图主色 |
| 图表辅色 | `#ffd666` | 第二数据系列 |
| 图表第三色 | `#73f5c4` | 第三数据系列 |

---

## 六、字体层次速查表

| 元素 | fontSize | fontWeight | foreColor | 示例 |
|------|----------|------------|-----------|------|
| 页面主标题 | 34 | 700 | #1ec8ff | "智慧工厂运维中心" |
| 面板标题 | 16 | 700 | #1ec8ff | "核心设备监控" |
| KPI数值 | 28-32 | 700 | #ffd666 | "1250" |
| KPI单位 | 14 | 400 | #d7ecff | "kW" |
| KPI标签 | 14 | 400 | #d7ecff | "总功率" |
| 图表标题 | 16-18 | 700 | #1ec8ff | "24小时功率趋势" |
| 正文/描述 | 14-16 | 400 | #d7ecff | "最后更新: 2024-01-15 14:30" |
| 图例文字 | 12 | 400 | #d7ecff | "泵 / 电机 / 风机" |

---

## 七、生成前自查清单（每生成一个页面必须检查）

### 必须满足的硬性指标：

- [ ] **view-svg-text 使用次数 ≤ 3** （超出则失败）
- [ ] **至少包含 4 个 S/A 级组件**（仪表盘/水球/饼图/柱状图/面积图）
- [ ] **至少包含 4 个装饰元素**（dv-decoration1/2/3/5）
- [ ] **所有面板使用 dv-border-box8 容器包裹**（不能裸放组件）
- [ ] **配色符合上述速查表**（不能用默认黑白灰）
- [ ] **字体有明确层次**（标题>KPI数值>标签>正文）
- [ ] **组件总数在 12-24 个之间**（太少显空旷，太多显拥挤）
- [ ] **没有组件重叠或越界**（x+width≤1920, y+height≤1080）
- [ ] **zIndex 层次正确**（背景1 < 装饰2-3 < 标题7 < 内容8-12 < 时间30-35）
- [ ] **至少有一个"视觉焦点"**（中心主图 800×400 以上的渐变面积图）

### 如果不满足以上任意一条：

🔴 **立即销毁当前输出，重新生成！**

---

## 八、常见错误模式及修正

### 错误模式1：全文本堆砌

**症状：** 整个页面90%都是 view-svg-text
**原因：** LLM偷懒，选择了最简单的方案
**修正：** 回到本章第一节"强制选择决策树"，逐个替换为S/A级组件

### 错误模式2：无装饰元素

**症状：** 只有数据和图表，看起来像Excel报表
**原因：** 忘记添加dv-decoration系列
**修正：** 强制添加顶部光带(dv-decoration3)+底部装饰(dv-decoration5)+四角角标(dv-decoration1/2)

### 错误模式3：配色单调

**症状：** 全部白色文字+黑色背景
**原因：** 没有使用配色速查表
**修正：** 标题用#1ec8ff，数字用#ffd666，正常用#73f5c4，异常用#e05252

### 错误模式4：无层次感

**症状：** 所有文字同样大小同样粗细
**原因：** 没有遵循字体层次表
**修正：** 主标题34px加粗 > 面板标题16px加粗 > KPI数值28px加粗 > 标签14px常规

### 错误模式5：布局松散

**症状：** 组件之间间距过大，大量空白
**原因：** 没有紧凑排列意识
**修正：** 面板内组件间距12-16px，充分利用画布空间

---

## 九、总结：一句话口诀

> **"仪表水球饼图柱，装饰四角不能无；**
> **标题青蓝数字金，文本最多三个数；**
> **渐变面积居中放，边框容器裹住图；**
> **配色字体按表来，丑页重做别含糊。"**

**记住这个口诀，生成的页面一定美！** 🎨✨