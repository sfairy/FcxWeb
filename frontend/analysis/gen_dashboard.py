#!/usr/bin/env python3
# 把 conf/skill/templates/*.json 看板模板转换为 amis dashboard schema（一次性脚手架脚本）。
# 模板 components.cells（DataV 风组件）→ amis service + 卡片网格；
# 模板 defaults 的 {{占位}} 注入 amis 数据域。
import os, json, glob

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TPL_DIR = os.path.join(ROOT, "..", "conf", "skill", "templates")
OUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "dashboard-tpl")

# 模板组件 shape → amis 呈现方式。仪表盘/列表类映射为 metric/table，
# 装饰/边框类忽略，文本类映射为标题条。
METRIC_SHAPES = {
    "ism-view-chart-gauge-1", "ism-view-chart-gauge-2", "ism-view-chart-gauge-4",
    "ism-view-chart-gauge-9", "ism-view-big-screen-liquid-fill",
}
LIST_SHAPES = {"view-device-alarm-list"}
CHART_SHAPES = {
    "ism-view-big-screen-gradient-area-line", "ism-view-big-screen-ring-pie",
    "ism-view-big-screen-ranking-bar", "ism-view-alarm-status",
}
TEXT_SHAPES = {"view-svg-text", "view-svg-time"}


def convert(tpl):
    """模板 JSON → amis dashboard schema。"""
    defaults = tpl.get("defaults", {})
    layer = tpl.get("layer", {})
    cells = tpl.get("components", {}).get("cells", [])

    metrics, charts, tables = [], [], []
    for c in cells:
        shape = c.get("shape", "")
        style = c.get("style", {}) or {}
        name = c.get("name", shape)
        if shape in METRIC_SHAPES:
            metrics.append({
                "type": "service",
                "source": "$$",
                "body": [
                    {"type": "property", "title": style.get("title") or name,
                     "items": [{"label": "数值", "value": style.get("value", defaults.get("指标1数值", "-"))},
                               {"label": "单位", "value": style.get("unit", defaults.get("指标1单位", ""))}]}
                ],
                "className": "m-2 p-3 bg-white",
                "style": {"width": "220px"},
            })
        elif shape in LIST_SHAPES:
            tables.append({
                "type": "table", "title": name, "source": "$rows",
                "columns": [{"name": "name", "label": "名称"}, {"name": "level", "label": "级别"},
                            {"name": "time", "label": "时间"}],
                "className": "m-2",
            })
        elif shape in CHART_SHAPES:
            charts.append({
                "type": "service", "source": "$$",
                "body": [{"type": "mapping", "source": "$$", "table": {
                    "title": name, "columns": [{"name": "name", "label": "维度"}, {"name": "value", "label": "值"}],
                    "hideQuickEditBtn": True, "hideItemRowNumBtn": True}}],
                "className": "m-2 p-3 bg-white",
            })
        # 装饰/边框 shape 在 amis 版中省略（大屏装饰由主题色承载）

    body = {
        "type": "page",
        "title": tpl.get("templateName", "看板"),
        "className": "ism-dashboard",
        "style": {"background": layer.get("backColor", "#07111d")},
        "body": [
            {"type": "service", "source": "$$", "body": [
                {"type": "tpl", "tpl": "<div style='font-size:26px;font-weight:700;color:#1ec8ff;text-align:center;padding:12px 0'>%s</div>" % tpl.get("templateName", "")}
            ]},
            {"type": "service", "source": "$$", "body": [
                {"type": "each", "name": "metrics", "variable": "m",
                 "items": {"type": "mapper", "source": "$$"}},
            ]},
        ],
    }
    # 指标卡横排
    if metrics:
        body["body"].append({
            "type": "service", "source": "$$",
            "body": {"type": "cards", "columnsCount": 4, "source": "${metrics}",
                     "card": {"body": metrics[0]["body"][0]}},
        })
    # 图表面板两列
    if charts:
        body["body"].append({
            "type": "service", "source": "$$",
            "body": {"type": "cards", "columnsCount": 2, "source": "${charts}",
                     "card": {"body": charts[0]["body"]}},
        })
    if tables:
        body["body"].extend(tables)
    if not (metrics or charts or tables):
        body["body"].append({"type": "tpl", "tpl": "<div style='color:#8899aa;text-align:center;padding:40px'>%s</div>" % tpl.get("description", "")})
    return body


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    for path in sorted(glob.glob(os.path.join(TPL_DIR, "*.json"))):
        tpl = json.load(open(path, encoding="utf-8"))
        tid = tpl.get("templateId") or os.path.splitext(os.path.basename(path))[0]
        schema = convert(tpl)
        out = os.path.join(OUT_DIR, tid + ".json")
        with open(out, "w", encoding="utf-8") as f:
            json.dump({"templateId": tid, "templateName": tpl.get("templateName", ""),
                       "description": tpl.get("description", ""), "schema": schema},
                      f, ensure_ascii=False, indent=2)
        print("converted:", tid)


main()