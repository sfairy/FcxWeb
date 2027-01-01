// RecipeSchedule 调度间隔解析单元测试。
package recipeschedule

import (
	"testing"
	"time"
)

func TestScheduleInterval(t *testing.T) {
	if durationValue, ok := scheduleInterval("@every 5m"); !ok || durationValue != 5*time.Minute {
		t.Fatalf("@every 5m 解析错误: %v %v", durationValue, ok)
	}
	if currentDurationValue, ok := scheduleInterval("*/10 * * * *"); !ok || currentDurationValue != time.Minute {
		t.Fatalf("分钟级 cron 应返回 1 分钟: %v %v", currentDurationValue, ok)
	}
	if _, ok := scheduleInterval("@every abc"); ok {
		t.Fatal("非法 @every 应失败")
	}
	if _, ok := scheduleInterval("bad"); ok {
		t.Fatal("非法表达式应失败")
	}
}

func TestParseRecipeItems(t *testing.T) {
	recipeList := parseRecipeItems(`[{"device_key":"d1","point_key":"p1","value":"1"}]`)
	if len(recipeList) != 1 || recipeList[0].DeviceKey != "d1" {
		t.Fatalf("解析结果错误: %+v", recipeList)
	}
	if got := parseRecipeItems(""); len(got) != 0 {
		t.Fatal("空 JSON 应返回空")
	}
	if got := parseRecipeItems("not json"); got != nil {
		t.Fatal("非法 JSON 应返回 nil")
	}
}
