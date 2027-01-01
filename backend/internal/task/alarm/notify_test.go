// Package alarm —— 通知模板渲染与报警判定单元测试。
package alarm

import (
	"os"
	"path/filepath"
	"testing"

	"fcxweb/backend/internal/models"
)

func TestRenderTemplateFallback(t *testing.T) {
	tplDir = filepath.Join(t.TempDir(), "tpl")
	out := renderTemplate("missing", "值={{value}} 设备={{device_name}}", map[string]string{
		"value":       "42",
		"device_name": "1号泵站",
	})
	if out != "值=42 设备=1号泵站" {
		t.Fatalf("模板渲染错误: %q", out)
	}
}

func TestRenderTemplateFromFile(t *testing.T) {
	dir := t.TempDir()
	tplDir = dir
	if err := os.MkdirAll(dir, 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(dir, "ding.tpl"), []byte("### {{alarm_name}} @{{device_name}}"), 0o644); err != nil {
		t.Fatal(err)
	}
	out := DingTalkTempleteString(map[string]string{"alarm_name": "越限", "device_name": "泵站A"})
	if out != "### 越限 @泵站A" {
		t.Fatalf("文件模板渲染错误: %q", out)
	}
}

func TestAlarmPointTriggered(t *testing.T) {
	rd := &models.DeviceRealData{AlarmMessage: "正常区间 [0,100]", Value: "50"}
	if alarmPointTriggered(rd) {
		t.Fatal("50 在 [0,100] 内不应报警")
	}
	rd.Value = "120"
	if !alarmPointTriggered(rd) {
		t.Fatal("120 超出 [0,100] 应报警")
	}
	rd.Value = "abc"
	if alarmPointTriggered(rd) {
		t.Fatal("非法值不应报警")
	}
	rd.AlarmMessage = "无区间"
	if alarmPointTriggered(rd) {
		t.Fatal("无区间描述不应报警")
	}
}

func TestNoticeEnabled(t *testing.T) {
	if !noticeEnabled(map[string]interface{}{}) {
		t.Fatal("缺省应启用")
	}
	if noticeEnabled(map[string]interface{}{"enabled": false}) {
		t.Fatal("enabled=false 应禁用")
	}
}

func TestConvertToGBK(t *testing.T) {
	if string(convertToGBK("abc")) != "abc" {
		t.Fatal("ASCII 直通失败")
	}
	if string(convertToGBK("报警")) != "报警" {
		t.Fatal("非 ASCII 应回退原串")
	}
}
