// Package triggerAlarm —— ISMServer 逆向还原（TriggerAlarmClass.go）。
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
)

// errNoDB 数据库未初始化
var errNoDB = errors.New("triggerAlarm: 数据库未初始化")

// evaluateTrigger 依据触发条件判定实时值是否越限，越限则写入报警记录。
// 条件语法：">数值"、">=数值"、"<数值"、"<="数值"、"==数值"、"!=数值"。
func evaluateTrigger(tr *models.AlarmTrigger, rd *models.DeviceRealData) {
	db := models.DB
	if db == nil || rd == nil {
		return
	}
	triggerValue, verr := strconv.ParseFloat(strings.TrimSpace(rd.Value), 64)
	if verr != nil {
		return
	}
	threshold, terr := strconv.ParseFloat(strings.TrimSpace(tr.TriggerXValue), 64)
	if terr != nil {
		return
	}
	triggered := compareTrigger(tr.TriggerCondition, triggerValue, threshold)
	if !triggered {
		return
	}
	level := tr.TriggerAlarmLevel
	if level <= 0 {
		level = 1
	}
	triggerRecord := models.DevicesAlarmList{
		AlarmName:     tr.TriggerName,
		DeviceUuid:    rd.DeviceUuid,
		ProjectUuid:   tr.ProjectUuid,
		DeviceName:    rd.DeviceName,
		DataUuid:      rd.Uuid,
		ModelDataUuid: rd.ModelDataUuid,
		HappenTime:    time.Now(),
		AlarmMessage:  tr.TriggerAlarmShowText,
		AlarmLevel:    level,
	}
	_ = db.Create(&triggerRecord).Error
}

// compareTrigger 按条件表达式比较实际值与阈值。
func compareTrigger(condition string, numericValue, threshold float64) bool {
	condition = strings.TrimSpace(condition)
	op := ""
	for _, cand := range []string{">=", "<=", "==", "!=", ">", "<"} {
		if strings.HasPrefix(condition, cand) {
			op = cand
			break
		}
	}
	if op != "" {
		expr := "value " + op + " threshold"
		if out, err := native.EvalExpression(expr, map[string]interface{}{"value": numericValue, "threshold": threshold}); err == nil {
			if operationSucceeded, ok := out.(bool); ok {
				return operationSucceeded
			}
		}
	}
	switch {
	case strings.HasPrefix(condition, ">="):
		return numericValue >= threshold
	case strings.HasPrefix(condition, "<="):
		return numericValue <= threshold
	case strings.HasPrefix(condition, "=="):
		return numericValue == threshold
	case strings.HasPrefix(condition, "!="):
		return numericValue != threshold
	case strings.HasPrefix(condition, ">"):
		return numericValue > threshold
	case strings.HasPrefix(condition, "<"):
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
		for _, tr := range triggers {
			evaluateTrigger(tr, &rd)
		}
	}

	st.mu.Lock()
	st.lastEval = time.Now()
	st.mu.Unlock()
	return nil
}
