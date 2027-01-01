# FcxWeb 2D 大屏 · AI生成质量自动评分与重试机制

> 本文档定义了AI生成结果的自动化质量评估标准，用于实现"生成→评分→不达标→自动重试"的闭环优化。

---

## 一、质量评分体系（满分100分）

### 1.1 视觉丰富度（40分）

| 评分项 | 满分 | 评分标准 |
|--------|------|---------|
| **S级组件使用量** | 15分 | • 0个: 0分<br>• 1-2个: 5分<br>• 3-4个: 10分<br>• ≥5个: 15分<br><br>S级: 仪表盘/水球图/环形饼图/渐变面积折线图 |
| **A级组件使用量** | 10分 | • 0个: 0分<br>• 1-2个: 5分<br>• ≥3个: 10分<br><br>A级: 排名柱状图/胶囊柱/散点图/雷达图/桑基图 |
| **Z级组件控制** | 10分 | • 0-2个: 10分<br>• 3个: 7分<br>• 4-5个: 3分<br>• ≥6个: 0分<br><br>Z级: view-svg-text（标题除外） |
| **装饰元素数量** | 5分 | • 0个: 0分<br>• 1-2个: 2分<br>• 3-4个: 4分<br>• ≥5个: 5分 |

### 1.2 配色与字体（25分）

| 评分项 | 满分 | 评分标准 |
|--------|------|---------|
| **配色多样性** | 10分 | • 只用1种颜色: 0分<br>• 2种颜色: 4分<br>• 3-4种: 7分<br>• ≥5种(含规范色): 10分<br><br>必须包含: #1ec8ff / #ffd666 / #73f5c4 / #e05252 / #d7ecff |
| **字体层次** | 10分 | • 所有文字同大小: 0分<br>• 2种字号: 4分<br>• 3种字号: 7分<br>• ≥4种且符合规范: 10分<br><br>必须包含: 标题(≥16px) > KPI数值(≥24px) > 标签(14px) > 正文(12-14px) |
| **对比度** | 5分 | • 文字与背景对比度不足: 0-2分<br>• 对比度良好: 5分 |

### 1.3 布局合理性（20分）

| 评分项 | 满分 | 评分标准 |
|--------|------|---------|
| **面板容器化** | 8分 | • 所有内容裸放: 0分<br>• 部分有容器: 4分<br>• 全部用dv-border-box8包裹: 8分 |
| **空间利用率** | 7分 | • 空白>50%或组件重叠: 0-2分<br>• 空白30-50%: 4-5分<br>• 空白<30%且不拥挤: 7分 |
| **视觉焦点** | 5分 | • 无明显焦点: 0分<br>• 有焦点但不够突出: 2分<br>• 有800×400以上中心主图: 5分 |

### 1.4 技术规范性（15分）

| 评分项 | 满分 | 评分标准 |
|--------|------|---------|
| **zIndex层次** | 5分 | • 全部相同或混乱: 0分<br>• 基本合理: 3分<br>• 完全符合规范: 5分 |
| **坐标合法性** | 5分 | • 存在越界或负值: 0-2分<br>• 全部合法: 5分 |
| **JSON完整性** | 5分 | • 缺失必要字段: 0-2分<br>• 结构完整: 5分 |

---

## 二、质量等级划分

| 等级 | 分数范围 | 处理策略 |
|------|---------|---------|
| **🟢 优秀** | ≥85分 | 直接返回给用户 |
| **🟡 良好** | 70-84分 | 可选：提示用户"是否需要优化？" |
| **🟠 及格** | 55-69分 | **强制重试**（最多2次） |
| **❌ 不合格** | <55分 | **强制重试**（最多3次） |

---

## 三、自动重试机制

### 3.1 重试流程

```
第一次生成 → 质量评分 ──≥85分──→ 返回给用户 ✅
                  │
                  ├─ 55-84分 ──→ 第二次生成（带改进建议）
                  │                │
                  │                ├─≥85分──→ 返回给用户 ✅
                  │                │
                  │                └─ <85分 ──→ 第三次生成（加强约束）
                  │                           │
                  │                           ├─≥70分──→ 返回最佳结果 ⚠️
                  │                           │
                  │                           └─ <70分 ──→ 返回第一次结果 + 警告 ❌
                  │
                  └─ <55分 ──→ 第二次生成（带严厉批评）
                               │
                               └─ (同上)
```

### 3.2 重试时的动态提示词调整

**第二次生成时追加：**
```markdown
## ⚠️ 上次生成质量未达标（得分：XX/100）

主要问题：
1. [具体问题1]（扣XX分）
2. [具体问题2]（扣XX分）
...

请务必修正以上问题，重点：
- [针对性改进建议]
```

**第三次生成时追加：**
```markdown
## 🚨 已连续两次未达标，本次采用严格模式

**绝对禁止：**
- view-svg-text 使用超过2次
- 缺少任何装饰元素
- 配色少于4种
- 字体少于3种层次

**强制要求：**
- 至少5个S/A级组件
- 必须包含渐变面积折线图作为中心主图
- 所有面板必须用dv-border-box8包裹
- 严格遵循配色速查表和字体层次表
```

---

## 四、评分算法伪代码

```python
def score_generated_page(json_output):
    score = 0
    
    # 1. 统计各等级组件数量
    s_level_components = count_components([
        'fcxweb-view-chart-gauge-*',
        'fcxweb-view-big-screen-liquid-fill',
        'fcxweb-view-big-screen-ring-pie',
        'fcxweb-view-big-screen-gradient-area-line'
    ])
    
    a_level_components = count_components([
        'fcxweb-view-big-screen-ranking-bar',
        'fcxweb-view-big-screen-capsule-bar',
        'fcxweb-view-big-screen-basic-scatter',
        'fcxweb-view-big-screen-radar',
        ...
    ])
    
    z_level_components = count_components(['view-svg-text']) - 2  # 减去主标题和面板标题
    
    decorations = count_components(['dv-decoration*'])
    
    # 2. 视觉丰富度评分（40分）
    if s_level_components >= 5:
        score += 15
    elif s_level_components >= 3:
        score += 10
    elif s_level_components >= 1:
        score += 5
    # ... 其他评分项
    
    # 3. 配色与字体评分（25分）
    colors_used = extract_all_colors(json_output)
    standard_colors = ['#1ec8ff', '#ffd666', '#73f5c4', '#e05252', '#d7ecff']
    color_match_count = len(set(colors_used) & set(standard_colors))
    score += color_match_count * 2  # 每匹配一个标准色+2分
    
    font_sizes = extract_font_sizes(json_output)
    unique_sizes = len(set(font_sizes))
    if unique_sizes >= 4:
        score += 10
    # ...
    
    # 4. 布局合理性评分（20分）
    panels_with_border = count_panels_using('dv-border-box8')
    total_panels = count_all_panels()
    if total_panels > 0 and panels_with_border == total_panels:
        score += 8
    # ...
    
    # 5. 技术规范性评分（15分）
    # ... zIndex检查, 坐标检查, JSON完整性检查
    
    return min(score, 100)  # 最高100分


def generate_with_quality_guarantee(user_prompt, max_retries=3):
    best_result = None
    best_score = -1
    
    for attempt in range(max_retries + 1):
        # 构建提示词（根据重试次数调整）
        prompt = build_prompt(user_prompt, attempt, previous_score)
        
        # 调用LLM生成
        result = call_llm(prompt)
        
        # 质量评分
        current_score = score_generated_page(result)
        
        print(f"第{attempt+1}次生成, 得分: {current_score}/100")
        
        # 记录最佳结果
        if current_score > best_score:
            best_score = current_score
            best_result = result
        
        # 达标则直接返回
        if current_score >= 85:
            return result, current_score, "excellent"
    
    # 重试耗尽，返回最佳结果
    warning = "警告：经多次尝试仍未达到优秀标准"
    return best_result, best_score, warning
```

---

## 五、实施路线图

### Phase 1：基础评分器（1-2天）

**目标：** 实现基础的组件统计和简单评分

**功能：**
- ✅ 统计S/A/B/Z级组件数量
- ✅ 统计装饰元素数量
- ✅ 检查view-svg-text使用次数
- ✅ 基础评分输出（60-70%准确度）

**代码位置：**
- 新建文件：`controllers/aiQualityScorer.go`
- 函数：`Score2DPage(jsonOutput string) (int, string, []string)`

---

### Phase 2：智能重试机制（2-3天）

**目标：** 实现生成→评分→重试闭环

**功能：**
- ✅ 自动调用评分器
- ✅ 不达标时自动重试（最多3次）
- ✅ 动态调整提示词（追加改进建议）
- ✅ 返回最佳结果 + 质量报告

**代码修改：**
- 修改文件：`controllers/aiGenCtl.go` 的 `CallAi2DGenerateAPI` 函数
- 新增逻辑：在 `callAIJSONService` 后加入评分和重试循环

---

### Phase 3：高级评分维度（3-5天）

**目标：** 提升评分准确度到90%+

**新增评分项：**
- ✅ 配色和谐度计算（色彩理论）
- ✅ 布局平衡性检测（黄金分割/三分法）
- ✅ 视觉权重分析（焦点区域识别）
- ✅ 组件间距均匀性检测
- ✅ 信息密度合理性评估

**技术方案：**
- 引入色彩空间算法（Lab色彩空间距离计算）
- 实现简单的布局网格分析
- 使用规则引擎（或硬编码）判断视觉平衡

---

### Phase 4：持续学习机制（长期）

**目标：** 从历史数据中不断优化

**方案A：人工反馈收集**
- 用户对生成结果打分（1-5星）
- 收集"好/坏"样本
- 定期更新提示词和评分权重

**方案B：A/B测试**
- 同时生成两个版本（不同提示词策略）
- 统计用户选择哪个版本
- 自动调整策略权重

**方案C：Fine-tuning（高级）**
- 收集1000+个高质量大屏设计JSON
- 微调开源LLM（如Llama/Qwen）
- 部署专用模型，替代通用API调用

---

## 六、快速验证脚本（用于测试）

```bash
# 测试评分器准确性
curl -X POST http://localhost:8080/Ai2DGenerate \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "生成一个智慧工厂监控大屏",
    "canvas": {"width": 1920, "height": 1080},
    "enableQualityScoring": true,
    "maxRetries": 3
  }'

# 返回示例：
{
  "code": 0,
  "msg": "成功",
  "result": {
    "json": "{...}",
    "qualityScore": 87,
    "qualityLevel": "excellent",
    "retryCount": 1,
    "scoreBreakdown": {
      "visualRichness": 38,
      "colorAndFont": 23,
      "layout": 18,
      "technical": 14
    },
    "improvements": [
      "增加了2个仪表盘组件",
      "添加了顶部光带装饰",
      "优化了字体层次"
    ]
  }
}
```

---

## 七、预期效果

### 量化指标

| 指标 | 当前（无评分） | Phase 1 | Phase 2 | Phase 3 |
|------|--------------|---------|---------|---------|
| 平均质量分 | ~45/100 | 可测量 | **≥75/100** | **≥85/100** |
| S级组件平均数 | 1-2个 | 统计 | **4-6个** | **5-8个** |
| view-svg-text平均数 | 8-12个 | 统计 | **≤3个** | **≤2个** |
| 用户满意度 | 低 | - | 中 | **高** |
| 重试率 | 0% | - | **~40%** | **~20%** |
| 平均生成时间 | 3-5秒 | +0.5秒 | **+5-8秒** | **+8-12秒** |

### 质感提升预期

**Phase 2完成后：**
- 🎨 90%的页面包含至少4个S/A级视觉组件
- 🎨 95%的页面view-svg-text控制在3个以内
- 🎨 100%的页面包含至少4个装饰元素
- 🎨 85%的页面配色符合工业大屏规范
- 🎨 用户"重新生成"请求减少60%

---

## 八、风险与应对

| 风险 | 影响 | 应对措施 |
|------|------|---------|
| **评分不准确** | 误判好坏，浪费重试次数 | Phase 1先做统计不做拦截，积累数据后再开启自动重试 |
| **生成时间增加** | 用户等待时间变长 | 异步生成 + 进度条展示；缓存相似需求的优质结果 |
| **成本上升** | 多次调用LLM API | 设置最大重试次数(3次)；低优先级需求跳过重试 |
| **过度优化** | 页面花哨但实用性下降 | 在评分中加入"信息密度"和"可读性"维度 |
| **LLM对抗** | 模型学会"刷分"但不真正美观 | 定期更新评分标准和反作弊规则 |

---

## 九、总结

**核心价值：**
1. 🔍 **可量化**：将主观的"美丑"转化为客观的数字分数
2. 🔄 **自进化**：通过重试机制自动提升质量
3. 📊 **可监控**：追踪质量趋势，发现系统性问题
4. 🎯 **可控**：通过调整评分权重引导生成风格
5. 💡 **数据驱动**：为未来的Fine-tuning积累标注数据

**立即行动：**
- 今天：实现Phase 1基础评分器（统计组件数量）
- 本周：集成到生成流程，开始收集质量数据
- 下周：开启Phase 2自动重试，观察效果
- 下月：根据数据优化评分权重，达到稳定的高质量输出

**最终目标：让AI生成的每一个页面都达到"可直接用于生产环境"的专业水准！** 🚀

---

# 第二部分：模板库兜底（方案C · A部分）

> 评分重试解决"生成后补救"，模板库解决"生成前保障"。两者叠加构成方案C的"双保险"。

---

## 十、模板库设计

### 10.1 设计原则

| 原则 | 说明 |
|------|------|
| **人工精修** | 模板由人工按美学规范逐像素调校，天然满分（≥90分），不经LLM生成 |
| **结构稳定** | 模板只固定"骨架"（布局、组件类型、配色、装饰），数据与文案由变量占位 |
| **可退化** | 模板匹配失败时自动回落到自由生成 + 评分重试链路，不影响可用性 |
| **可扩展** | 模板以 JSON 文件存放于 `conf/skill/templates/`，新增模板无需改代码 |
| **可追溯** | 返回结果标注 `source: "template"` 或 `"llm"`，便于统计命中率 |

### 10.2 模板清单（首批10个）

| # | 模板ID | 模板名称 | 适用场景关键词 | S级组件 | 装饰数 | 布局类型 |
|---|--------|---------|--------------|--------|-------|---------|
| 1 | `tpl-factory-overview` | 工厂设备监控总览 | 工厂/车间/设备/产线/监控 | 6 | 6 | 三栏 18:48:18 |
| 2 | `tpl-energy-analysis` | 能耗分析与优化 | 能耗/用电/节能/碳排 | 5 | 5 | 三栏 + 底部趋势带 |
| 3 | `tpl-alarm-center` | 告警与事件中心 | 告警/报警/事件/故障 | 4 | 4 | 左列表 + 右统计 |
| 4 | `tpl-production-board` | 生产进度看板 | 生产/工单/排产/MES/产量 | 7 | 6 | 四象限 + 中心主图 |
| 5 | `tpl-env-monitor` | 环境监测大屏 | 环境/温湿度/PM2.5/空气质量 | 5 | 5 | 上下分层 |
| 6 | `tpl-logistics-monitor` | 物流仓储监控 | 物流/仓储/库存/出入库/AGV | 6 | 5 | 三栏 + 地图区 |
| 7 | `tpl-fire-safety` | 消防安全管理 | 消防/烟感/喷淋/安全 | 4 | 4 | 中心楼层图 + 四周指标 |
| 8 | `tpl-water-quality` | 水质监测系统 | 水质/水务/污水/PH/COD | 5 | 5 | 三栏 + 中心水球组 |
| 9 | `tpl-power-load` | 电力负荷监控 | 电力/负荷/变压器/配电/电流 | 6 | 6 | 三栏 + 一次接线图 |
| 10 | `tpl-ops-cockpit` | 综合运维驾驶舱 | 运维/驾驶舱/综合/IT/机房 | 8 | 7 | 三栏 + 双层中心 |

### 10.3 模板文件结构

**存放路径：** `conf/skill/templates/{模板ID}.json`

**结构定义：**

```json
{
  "templateId": "tpl-factory-overview",
  "templateName": "工厂设备监控总览",
  "canvas": {"width": 1920, "height": 1080},
  "keywords": ["工厂", "车间", "设备", "产线", "监控", "制造"],
  "weight": 1.0,
  "layer": {
    "width": 1920,
    "height": 1080,
    "backColor": "#07111d",
    "backgroundImage": ""
  },
  "components": {
    "cells": [
      {
        "slot": "mainTitle",
        "shape": "view-svg-text",
        "name": "主标题",
        "x": 560, "y": 24, "width": 800, "height": 44, "zIndex": 10,
        "data": {
          "detail": {
            "style": {
              "text": "{{页面标题}}",
              "fontSize": 34, "foreColor": "#1ec8ff", "fontWeight": "bold",
              "visible": true, "backColor": "transparent", "diy": {}
            }
          }
        }
      },
      {
        "slot": "kpiGauge1",
        "shape": "fcxweb-view-chart-gauge-1",
        "name": "总功率仪表盘",
        "x": 60, "y": 150, "width": 300, "height": 200, "zIndex": 5,
        "data": {
          "detail": {
            "style": {
              "title": "{{指标1名称}}", "value": "{{指标1数值}}",
              "unit": "{{指标1单位}}", "valueColor": "#ffd666",
              "visible": true, "backColor": "transparent", "diy": {}
            }
          }
        }
      }
    ]
  }
}
```

**占位符规范：**

| 占位符 | 含义 | 填充来源 |
|--------|------|---------|
| `{{页面标题}}` | 大屏主标题 | 用户需求中提取或默认模板名 |
| `{{指标N名称}}` | 第N个KPI的名称 | 用户需求 / 设备数据源 |
| `{{指标N数值}}` | 第N个KPI的当前值 | 数据绑定（保留占位，前端运行时取值） |
| `{{指标N单位}}` | 第N个KPI的单位 | 用户需求 |
| `{{设备N名称}}` | 列表/图表第N项名称 | 用户需求 / 设备清单 |
| `{{数据源N}}` | 数据绑定的数据源ID | 前端配置 |

### 10.4 模板匹配逻辑

**两阶段匹配：**

```
阶段1：关键词硬匹配（快速过滤）
  用户需求分词 → 与每个模板 keywords 求交集
  交集数 ≥ 2 → 候选模板
  无候选 → 直接走自由生成

阶段2：加权打分（精选）
  候选模板得分 = 关键词命中数 × 关键词权重 + 场景语义相似度 × 权重
  取最高分模板
  最高分 ≥ 阈值(0.6) → 使用模板
  最高分 < 阈值 → 走自由生成
```

**匹配算法示意：**

```
score(template) = Σ(命中关键词权重) / Σ(模板关键词总权重)
                + 语义相似度(用户需求, 模板名称+场景描述) × 0.4
```

**决策规则：**

| 条件 | 处理方式 |
|------|---------|
| 用户显式指定 `useTemplate: false` | 跳过模板，走自由生成 |
| 用户显式指定 `templateId` | 直接使用指定模板 |
| 最高匹配分 ≥ 0.6 | 使用模板 |
| 0.4 ≤ 最高分 < 0.6 | 模板骨架 + LLM 微调（混合模式） |
| 最高分 < 0.4 | 走自由生成 + 评分重试 |

### 10.5 混合模式（骨架 + 微调）

当匹配分处于中间区间时，把模板作为"结构参考"注入提示词：

```markdown
## 参考布局骨架（来自高匹配度模板）

以下是一个高度相关的布局骨架，请**保持其空间结构和组件类型**，
仅根据用户需求调整：组件数量、数据字段、标题文案。

骨架坐标表：
| 区域 | x | y | width | height | 组件类型 |
|------|---|---|-------|--------|---------|
| 标题栏 | 0 | 0 | 1920 | 85 | view-svg-text |
| 左上KPI | 24 | 134 | 340 | 200 | fcxweb-view-chart-gauge-1 |
...
```

这样既保证了布局质量，又保留了 LLM 的灵活性。

---

## 十一、方案C总体实施计划（A + B 联动）

### 11.1 整体架构

```
用户请求
   │
   ├─ 是否指定 templateId? ──是──→ 直接套用模板 ──→ 返回 ✅
   │                       否
   ├─ 模板匹配打分
   │     ├─ ≥0.6 ──→ 套用模板骨架 + 占位符填充 ──→ 返回 ✅
   │     ├─ 0.4~0.6 ──→ 骨架注入提示词 + LLM生成 ──→ 评分 ──→ 返回
   │     └─ <0.4 ──→ 纯LLM生成 ──→ 评分 ──→ 不达标重试 ──→ 返回
   │
   └─ 返回结果（附带 source / qualityScore / retryCount）
```

### 11.2 分阶段任务

#### 阶段1：模板库基础（3天）

| 任务 | 产出 | 验收标准 |
|------|------|---------|
| 1.1 设计模板JSON schema | `conf/skill/templates/_schema.md` | schema 覆盖 layer/cells/slot/keywords |
| 1.2 制作10个模板JSON | `conf/skill/templates/*.json` | 每个模板本地加载无语法错误 |
| 1.3 模板加载器 | `controllers/aiTemplateLoader.go` | 启动时扫描目录，内存缓存 |
| 1.4 模板匹配器 | `controllers/aiTemplateMatcher.go` | 关键词匹配 + 打分可用 |
| 1.5 占位符填充器 | 同上文件 | 占位符全部可替换，未填时保留默认 |

#### 阶段2：模板接入生成链路（2天）

| 任务 | 产出 | 验收标准 |
|------|------|---------|
| 2.1 在 `CallAi2DGenerateAPI` 前置模板判断 | `aiGenCtl.go` 改动 | 命中模板时跳过 LLM 调用 |
| 2.2 请求参数扩展 | 支持 `templateId` / `useTemplate` / `templateThreshold` | 参数生效 |
| 2.3 混合模式骨架注入 | `ai_2d_generate.md` 新增 `{{TEMPLATE_SKELETON_SECTION}}` | 骨架出现在提示词中 |
| 2.4 返回结构扩展 | 增加 `source` / `templateId` / `matchScore` | 前端可识别来源 |

#### 阶段3：质量评分器（3天）

| 任务 | 产出 | 验收标准 |
|------|------|---------|
| 3.1 实现 `Score2DPage` | `controllers/aiQualityScorer.go` | 输入JSON输出分数+明细+建议 |
| 3.2 组件分级表 | 同文件常量 | S/A/B/Z 分级覆盖全部组件 |
| 3.3 配色/字号统计 | 同文件 | 正确提取并匹配规范色 |
| 3.4 布局合法性检查 | 同文件 | 越界/重叠/空白率可检测 |
| 3.5 离线验证 | 用历史生成样本回归 | 评分与人工判断相关性 ≥ 0.8 |

#### 阶段4：自动重试闭环（2天）

| 任务 | 产出 | 验收标准 |
|------|------|---------|
| 4.1 重试循环 | `aiGenCtl.go` | 最多3次，返回最佳结果 |
| 4.2 动态提示词追加 | `ai_2d_generate.md` 新增重试片段 | 第二次/第三次追加不同约束 |
| 4.3 质量报告返回 | 响应结构扩展 | 含 breakdown + improvements |
| 4.4 开关与限额 | 配置项 `enableQualityRetry` / `maxRetries` | 可关闭、可限流 |

#### 阶段5：数据回收与调优（持续）

| 任务 | 产出 | 验收标准 |
|------|------|---------|
| 5.1 生成日志落库 | 记录 prompt / source / score / retry | 可查询统计 |
| 5.2 命中率与分数看板 | 简单统计接口 | 模板命中率、平均分趋势 |
| 5.3 模板迭代 | 依据低分样本补充/修正模板 | 每月评审一次 |
| 5.4 评分权重调优 | 依据人工反馈校准 | 评分与满意度一致性提升 |

### 11.3 涉及文件清单

**新增文件：**

| 文件 | 作用 | 预估行数 |
|------|------|---------|
| `conf/skill/templates/_schema.md` | 模板结构规范 | ~120 |
| `conf/skill/templates/tpl-factory-overview.json` | 模板1 | ~350 |
| `conf/skill/templates/tpl-energy-analysis.json` | 模板2 | ~320 |
| `conf/skill/templates/tpl-alarm-center.json` | 模板3 | ~280 |
| `conf/skill/templates/tpl-production-board.json` | 模板4 | ~380 |
| `conf/skill/templates/tpl-env-monitor.json` | 模板5 | ~320 |
| `conf/skill/templates/tpl-logistics-monitor.json` | 模板6 | ~340 |
| `conf/skill/templates/tpl-fire-safety.json` | 模板7 | ~280 |
| `conf/skill/templates/tpl-water-quality.json` | 模板8 | ~320 |
| `conf/skill/templates/tpl-power-load.json` | 模板9 | ~360 |
| `conf/skill/templates/tpl-ops-cockpit.json` | 模板10 | ~400 |
| `controllers/aiTemplateLoader.go` | 模板加载与缓存 | ~120 |
| `controllers/aiTemplateMatcher.go` | 匹配打分与填充 | ~260 |
| `controllers/aiQualityScorer.go` | 质量评分 | ~400 |

**修改文件：**

| 文件 | 改动点 |
|------|--------|
| `controllers/aiGenCtl.go` | `CallAi2DGenerateAPI` 增加模板前置判断、评分、重试循环 |
| `conf/skill/ai_2d_generate.md` | 新增 `{{TEMPLATE_SKELETON_SECTION}}`、`{{RETRY_FEEDBACK_SECTION}}` 占位符 |
| `conf/skill/ai_2d_quality_scoring.md` | 本文件，作为评分标准的唯一事实来源 |
| `routers/router.go` | （可选）新增模板列表查询接口 |

### 11.4 请求/响应结构扩展

**请求新增字段：**

```json
{
  "prompt": "生成一个智慧工厂监控大屏",
  "canvas": {"width": 1920, "height": 1080},
  "templateId": "",
  "useTemplate": true,
  "templateThreshold": 0.6,
  "enableQualityRetry": true,
  "maxRetries": 2
}
```

**响应新增字段：**

```json
{
  "code": 0,
  "msg": "成功",
  "result": "{...组件JSON...}",
  "meta": {
    "source": "template",
    "templateId": "tpl-factory-overview",
    "matchScore": 0.82,
    "qualityScore": 92,
    "qualityLevel": "excellent",
    "retryCount": 0,
    "scoreBreakdown": {
      "visualRichness": 38,
      "colorAndFont": 24,
      "layout": 19,
      "technical": 11
    },
    "improvements": []
  }
}
```

> 兼容性：`result` 仍为原字符串格式，`meta` 为新增可选字段，老前端不受影响。

---

## 十二、方案C验收清单

### 功能验收

- [ ] 10个模板文件全部可加载，无 JSON 语法错误
- [ ] 关键词匹配能正确命中对应场景（用10条测试需求验证，命中率 ≥ 80%）
- [ ] 模板套用后的页面在画布内无越界、无重叠
- [ ] 占位符填充后无残留 `{{...}}` 未替换
- [ ] 匹配失败时能正确回落到 LLM 生成
- [ ] 质量评分器对历史样本打分与人工判断一致（相关性 ≥ 0.8）
- [ ] 不达标时自动重试，最多 3 次，返回最佳结果
- [ ] 重试时提示词确实追加了针对性改进建议

### 质量验收

- [ ] 模板生成页面质量分 ≥ 90（人工确认美观）
- [ ] LLM 自由生成经重试后平均分 ≥ 85
- [ ] S级组件平均数量 ≥ 4
- [ ] `view-svg-text` 平均数量 ≤ 3
- [ ] 装饰元素平均数量 ≥ 4
- [ ] 规范配色覆盖率 ≥ 85%

### 性能与稳定性验收

- [ ] 模板命中路径响应时间 ≤ 300ms（无 LLM 调用）
- [ ] 自由生成 + 1次重试总耗时 ≤ 20s
- [ ] 模板文件缺失时不影响服务启动（降级为纯 LLM）
- [ ] 评分器异常时不影响生成主流程（panic 保护）

### 可观测性验收

- [ ] 每次生成记录 source / score / retryCount
- [ ] 可统计模板命中率与平均质量分趋势
- [ ] 低分样本可导出，用于模板迭代

---

## 十三、方案C风险与回滚

| 风险 | 影响 | 应对 / 回滚 |
|------|------|------------|
| 模板过于死板，无法适配个性需求 | 用户觉得"千篇一律" | 保留混合模式；`useTemplate:false` 可强制走 LLM |
| 关键词匹配误命中 | 套用了不相关模板 | 提高阈值；增加二次确认（匹配分 <0.7 时走混合模式） |
| 评分器误判 | 好的结果被重试、差的结果被放过 | 先灰度：只记录不拦截，观察1周后再开启拦截 |
| 重试导致成本翻倍 | LLM 调用费用上升 | 限制 maxRetries；命中模板时完全不调用 LLM |
| 生成耗时过长 | 用户等待体验差 | 模板优先策略天然降低耗时；重试设上限 |
| 模板维护成本 | 需持续更新 | 模板文件化、无需编译；每月评审一次 |

**快速回滚开关：**

| 开关 | 作用 |
|------|------|
| `enableTemplate: false` | 关闭模板，全部走 LLM |
| `enableQualityRetry: false` | 关闭评分重试，直接返回首次结果 |
| `templateThreshold: 1.01` | 阈值调到不可能命中，等效关闭模板 |