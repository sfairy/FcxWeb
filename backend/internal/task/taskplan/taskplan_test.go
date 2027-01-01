// TaskPlan cron 解析单元测试。
package taskplan

import (
	"testing"
	"time"

	"fcxweb/backend/internal/models"
)

// planStub 构造仅含 cron 与 prev_time 的计划测试桩。
func planStub(cron string, prev time.Time) *models.TaskPlanList {
	return &models.TaskPlanList{CronExpression: cron, PrevTime: prev}
}

// allMinutes 返回 0-59 全部分钟集合。
func allMinutes() map[int]bool {
	mapping := make(map[int]bool, 60)
	for i := 0; i < 60; i++ {
		mapping[i] = true
	}
	return mapping
}

func TestParseCronField(t *testing.T) {
	cases := []struct {
		field string
		want  map[int]bool
		ok    bool
	}{
		{"*", allMinutes(), true},
		{"*/15", map[int]bool{0: true, 15: true, 30: true, 45: true}, true},
		{"5", map[int]bool{5: true}, true},
		{"1-3", map[int]bool{1: true, 2: true, 3: true}, true},
		{"0,30", map[int]bool{0: true, 30: true}, true},
		{"60", nil, false},
		{"*/0", nil, false},
		{"abc", nil, false},
	}
	for _, fieldValue := range cases {
		got, ok := parseCronField(fieldValue.field, 0, 59)
		if ok != fieldValue.ok {
			t.Fatalf("field %q ok = %v, want %v", fieldValue.field, ok, fieldValue.ok)
		}
		if !fieldValue.ok {
			continue
		}
		for fieldKey := range fieldValue.want {
			if !got[fieldKey] {
				t.Fatalf("field %q missing %d", fieldValue.field, fieldKey)
			}
		}
		if len(got) != len(fieldValue.want) {
			t.Fatalf("field %q got %v, want %v", fieldValue.field, got, fieldValue.want)
		}
	}
}

func TestCronMinuteMatch(t *testing.T) {
	at := time.Date(2026, 1, 1, 10, 30, 0, 0, time.Local)
	if !cronMinuteMatch("*/30 * * * *", at) {
		t.Fatal("*/30 应命中 30 分")
	}
	if cronMinuteMatch("0 * * * *", at) {
		t.Fatal("0 * * * * 不应命中 30 分")
	}
	if cronMinuteMatch("bad expr", at) {
		t.Fatal("非法表达式不应命中")
	}
	if !cronMinuteMatch("@every 5m", at) {
		t.Fatal("@every 应恒命中")
	}
}

func TestDueAt(t *testing.T) {
	now := time.Date(2026, 1, 1, 10, 30, 0, 0, time.Local)
	// 首次执行（prev_time 为零值）应到点
	if !dueAt(planStub("*/30 * * * *", time.Time{}), now) {
		t.Fatal("首次应到点")
	}
	// 同一分钟内刚执行过（未进入下一分钟），未到点
	if dueAt(planStub("*/30 * * * *", now), now) {
		t.Fatal("距上次执行不足周期不应到点")
	}
	// 非法 cron 不应到点
	if dueAt(planStub("not a cron", time.Time{}), now) {
		t.Fatal("非法 cron 不应到点")
	}
}
