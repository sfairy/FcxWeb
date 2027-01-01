// Package triggerAlarm —— 触发判定单元测试。
package triggeralarm

import (
	"testing"

	"fcxweb/backend/internal/models"
)

func TestCompareTrigger(t *testing.T) {
	cases := []struct {
		cond  string
		value float64
		x     float64
		want  bool
	}{
		{">=10", 10, 10, true},
		{">=10", 9.9, 10, false},
		{"<=1", 1, 1, true},
		{"<1", 1, 1, false},
		{"==5", 5, 5, true},
		{"!=5", 5, 5, false},
		{">0", 0.1, 0, true},
	}
	for _, triggerValue := range cases {
		if got := compareTrigger(triggerValue.cond, triggerValue.value, triggerValue.x); got != triggerValue.want {
			t.Fatalf("compareTrigger(%q, %v, %v) = %v, want %v", triggerValue.cond, triggerValue.value, triggerValue.x, got, triggerValue.want)
		}
	}
}

func TestGroupTriggersByModelData(t *testing.T) {
	alarmTriggerList := []*models.AlarmTrigger{
		{ProjectUuid: "p1", TriggerModelDataUuid: "m1", TriggerDataUuid: "d1"},
		{ProjectUuid: "p1", TriggerDataUuid: "d2"},
		nil,
	}
	grouped := groupTriggersByModelData(alarmTriggerList)
	if len(grouped) != 2 {
		t.Fatalf("分组数错误: %d", len(grouped))
	}
	if len(grouped["p1::m1"]) != 1 || len(grouped["p1::d2"]) != 1 {
		t.Fatal("分组内容错误")
	}
	if got := triggersFromMapValue(grouped, "p1::m1"); len(got) != 1 {
		t.Fatal("triggersFromMapValue 错误")
	}
}
