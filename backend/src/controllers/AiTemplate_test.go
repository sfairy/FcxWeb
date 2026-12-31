// ISMServer 逆向还原 —— AI 模板加载/匹配/打分单测。
package controllers

import "testing"

// TestReadAi2DTemplates 校验看板模板（10 个 tpl-*.json）均可加载（含 templateId）。
func TestReadAi2DTemplates(t *testing.T) {
	templates := readAi2DTemplates()
	if len(templates) != 10 {
		t.Fatalf("模板数量 = %d, 期望 10（conf/skill/templates tpl-*.json）", len(templates))
	}
	for _, tp := range templates {
		templatesID, _ := tp["templateId"].(string)
		if templatesID == "" {
			t.Fatalf("模板缺少 templateId: %v", tp["templateName"])
		}
		if templateCellsOf(tp) == nil {
			t.Fatalf("模板 %s 缺少 components.cells", templatesID)
		}
	}
}

// TestFindAi2DTemplateByID 校验按 ID 命中与未命中。
func TestFindAi2DTemplateByID(t *testing.T) {
	if findAi2DTemplateByID("tpl-factory-overview") == nil {
		t.Fatal("未命中 tpl-factory-overview")
	}
	if findAi2DTemplateByID("tpl-not-exist") != nil {
		t.Fatal("误命中不存在的模板")
	}
}

// TestMatchAi2DTemplate 校验关键词匹配与空需求不命中。
func TestMatchAi2DTemplate(t *testing.T) {
	if matchAi2DTemplate("") != nil {
		t.Fatal("空需求不应命中模板")
	}
	templateValue := matchAi2DTemplate("帮我生成一个 Alarm Center 告警看板")
	if templateValue == nil || templateValue.template["templateId"] != "tpl-alarm-center" {
		t.Fatalf("告警需求应命中 tpl-alarm-center，实际 %+v", templateValue)
	}
}

// TestReplaceAi2DTemplateValues 校验占位符替换。
func TestReplaceAi2DTemplateValues(t *testing.T) {
	out := replaceAi2DTemplateValues("{{页面标题}}-{{设备}}", map[string]string{"页面标题": "总览", "设备": "1#炉"}).(string)
	if out != "总览-1#炉" {
		t.Fatalf("替换结果 = %q", out)
	}
}

// TestBuildAi2DTemplateSkeletonSection 校验骨架段落非空。
func TestBuildAi2DTemplateSkeletonSection(t *testing.T) {
	section := buildAi2DTemplateSkeletonSection(findAi2DTemplateByID("tpl-alarm-center"))
	if section == "" {
		t.Fatal("骨架段落为空")
	}
}

// TestRenderAi2DTemplate 校验模板渲染输出契约。
func TestRenderAi2DTemplate(t *testing.T) {
	page := renderAi2DTemplate(findAi2DTemplateByID("tpl-factory-overview"), "生成工厂总览看板", 0, 0)
	if page == nil {
		t.Fatal("渲染结果为空")
	}
	comp, ok := page["components"].(map[string]interface{})
	if !ok || comp["cells"] == nil {
		t.Fatal("缺少 components.cells")
	}
	layer, _ := page["layer"].(map[string]interface{})
	if layer == nil {
		t.Fatal("缺少 layer")
	}
}

// TestScoreAi2DPage 校验打分与质量元数据填充。
func TestScoreAi2DPage(t *testing.T) {
	page := renderAi2DTemplate(findAi2DTemplateByID("tpl-alarm-center"), "Alarm Center", 0, 0)
	pageValue := scoreAi2DPage(page)
	if pageValue == nil || pageValue.total <= 0 || pageValue.level == "" {
		t.Fatalf("打分异常: %+v", pageValue)
	}
	fillAi2DQualityMeta(page, pageValue)
	if page["_quality"] == nil {
		t.Fatal("未写入 _quality 元数据")
	}
}

// TestAi2DColorLuminance 校验颜色亮度解析。
func TestAi2DColorLuminance(t *testing.T) {
	if ai2DColorLuminance("#000000") != 0 {
		t.Fatal("黑色亮度应为 0")
	}
	if ai2DColorLuminance("white") >= 0 {
		t.Fatal("未知颜色应返回 -1")
	}
}

// TestAiTextSimilarity 校验相似度边界。
func TestAiTextSimilarity(t *testing.T) {
	if aiTextSimilarity("abc", "") != 0 || aiTextSimilarity("看板", "看板") != 1 {
		t.Fatal("相似度边界异常")
	}
	if aiTextSimilarity("设备总览看板", "生成设备总览") <= 0 {
		t.Fatal("相近文本相似度应为正")
	}
}
