// Package triggerAlarm —— FcxWeb 逆向还原（TriggerAlarmClass.go）。
// 触发报警控制块：加载触发器定义、按模型数据分组、判定越限并执行联动。
package triggeralarm

import (
	"context"
	"errors"
	"strconv"
	"strings"
	"sync"
	"time"

	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/native"
	"fcxweb/backend/internal/task/alarm"
)

// errNoDB 数据库未初始化
var errNoDB = errors.New("triggerAlarm: 数据库未初始化")

// evaluateTrigger 依据触发条件判定实时值是否越限，并委托报警状态机
// 完成去重写入、恢复清除、通知与联动（见 alarm.SyncPointAlarmForTrigger）。
func evaluateTrigger(tr *models.AlarmTrigger, rd *models.DeviceRealData) {
	if models.DB == nil || rd == nil || tr == nil {
		return
	}
	alarm.SyncPointAlarmForTrigger(tr, rd)
}

// compareTrigger 按条件表达式比较实际值与阈值。
// 支持 >= <= == != > < = 以及附带阈值的条件（">=10" 形式）。
func compareTrigger(condition string, numericValue, threshold float64) bool {
	condition = strings.TrimSpace(condition)
	op := ""
	for _, cand := range []string{">=", "<=", "==", "!=", "&&", "||", ">", "<", "="} {
		if strings.HasPrefix(condition, cand) {
			op = cand
			break
		}
	}
	if op == "" {
		op = ">"
	}
	if op == "&&" || op == "||" {
		// 单阈值比较无法表达完整区间；按阈值本身作为边界保守处理。
		if op == "&&" {
			return numericValue >= threshold
		}
		return numericValue >= threshold || numericValue <= threshold
	}
	if normalized := strings.TrimSpace(strings.TrimPrefix(condition, op)); normalized != "" {
		if parsed, err := strconv.ParseFloat(normalized, 64); err == nil {
			threshold = parsed
		}
	}
	if op != "" {
		exprOp := op
		if exprOp == "=" {
			exprOp = "=="
		}
		expr := "value " + exprOp + " threshold"
		if out, err := native.EvalExpression(expr, map[string]interface{}{"value": numericValue, "threshold": threshold}); err == nil {
			if operationOK, ok := out.(bool); ok {
				return operationOK
			}
		}
	}
	switch op {
	case ">=":
		return numericValue >= threshold
	case "<=":
		return numericValue <= threshold
	case "==", "=":
		return numericValue == threshold
	case "!=":
		return numericValue != threshold
	case ">":
		return numericValue > threshold
	case "<":
		return numericValue < threshold
	default:
		return false
	}
}

// triggerState 触发报警控制块状态。
type triggerState struct {
	// init 是否已初始化
	init bool
	// triggers 触发器缓存，键为 项目::模型数据UUID
	triggers map[string][]*models.AlarmTrigger
	// lastEval 最近一次判定时间
	lastEval time.Time
	// mu 状态锁
	mu sync.Mutex
}

var (
	// triggerCtlMu 控制块锁
	triggerCtlMu sync.Mutex
	// triggerCtl 全局控制块
	triggerCtl *triggerState
)

// state 返回全局控制块。
func state() *triggerState {
	triggerCtlMu.Lock()
	defer triggerCtlMu.Unlock()
	if triggerCtl == nil {
		triggerCtl = &triggerState{triggers: make(map[string][]*models.AlarmTrigger)}
	}
	return triggerCtl
}

// triggerKey 触发器分组键（项目 + 模型数据 UUID）。
func triggerKey(projectUUID, modelDataUUID string) string {
	return projectUUID + "::" + modelDataUUID
}

// InitTriggerAlarmInfo 初始化触发报警信息：加载全部触发器并按模型数据分组缓存。
func (triggerClass *TriggerClass) InitTriggerAlarmInfo() error {
	db := models.DB
	if db == nil {
		return errNoDB
	}
	var alarmTriggerList []*models.AlarmTrigger
	if err := db.Find(&alarmTriggerList).Error; err != nil {
		return err
	}
	grouped := make(map[string][]*models.AlarmTrigger, len(alarmTriggerList))
	for _, tr := range alarmTriggerList {
		alarmKey := triggerKey(tr.ProjectUuid, firstNonEmpty(tr.TriggerModelDataUuid, tr.TriggerDataUuid))
		grouped[alarmKey] = append(grouped[alarmKey], tr)
	}
	st := state()
	st.mu.Lock()
	defer st.mu.Unlock()
	st.triggers = grouped
	st.init = true
	return nil
}

// firstNonEmpty 返回首个非空字符串。
func firstNonEmpty(values ...string) string {
	for _, emptyValue := range values {
		if strings.TrimSpace(emptyValue) != "" {
			return emptyValue
		}
	}
	return ""
}

// dealWithTriggerAndExit 执行一轮触发判定后退出（单次任务模式）。
func (triggerClass *TriggerClass) dealWithTriggerAndExit(ctx context.Context) error {
	defer AlarmTriggerCloseChan()
	return triggerClass.evaluateOnce(ctx)
}

// evaluateOnce 执行一轮触发判定：对每个模型数据分组的实时值逐条判定越限。
func (triggerClass *TriggerClass) evaluateOnce(ctx context.Context) error {
	db := models.DB
	if db == nil {
		return errNoDB
	}
	st := state()
	st.mu.Lock()
	groups := make(map[string][]*models.AlarmTrigger, len(st.triggers))
	for onceKey, onceValue := range st.triggers {
		groups[onceKey] = onceValue
	}
	st.mu.Unlock()

	for currentOnceKey, triggers := range groups {
		if ctx.Err() != nil {
			return ctx.Err()
		}
		parts := strings.SplitN(currentOnceKey, "::", 2)
		if len(parts) != 2 {
			continue
		}
		projectUUID, modelDataUUID := parts[0], parts[1]
		var rd models.DeviceRealData
		if err := db.Where("project_uuid = ? AND model_data_uuid = ?", projectUUID, modelDataUUID).
			First(&rd).Error; err != nil {
			continue
		}
		if rd.AlarmShield == 1 {
			_, _, _, _ = alarm.SyncPointAlarmState(&rd, nil, false, rd.Value, time.Now())
			continue
		}
		selected, triggered := alarm.EvaluateTriggersForPoint(&rd, triggers, time.Now())
		_, _, _, _ = alarm.SyncPointAlarmState(&rd, selected, triggered, rd.Value, time.Now())
	}

	st.mu.Lock()
	st.lastEval = time.Now()
	st.mu.Unlock()
	return nil
}
