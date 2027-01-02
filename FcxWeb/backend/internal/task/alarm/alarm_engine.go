package alarm

import (
	"encoding/json"
	"fmt"
	"math"
	"strconv"
	"strings"
	"sync"
	"time"

	"gorm.io/gorm"

	"fcxweb/backend/internal/models"
)

// conditionSpec 结构化后的触发器条件。
// 兼容前端简单操作符（">"、">="、"<"、"<="、"=""、"!="、"&&"、"||"）
// 以及 trigger_condition JSON 配置（operator/threshold/deadband/recover 等）。
type conditionSpec struct {
	op          string
	x           float64
	y           float64
	hasX        bool
	hasY        bool
	deadband    float64
	hasRecover  bool
	recoverVal  float64
	rawText     string
	originalRaw string
}

// triggerEvalState 单个触发器的条件保持时间、死区状态。
type triggerEvalState struct {
	// pendingSince 条件首次成立时间（用于 keep time 持续时间判定）
	pendingSince time.Time
	// active 当前是否处于报警激活态（用于死区/回差）
	active bool
}

var (
	alarmEvalMu     sync.Mutex
	alarmEvalDB     *gorm.DB
	alarmEvalStates = map[string]*triggerEvalState{}
	// alarmSyncMu 串行化报警状态迁移，避免并发扫描重复插入活动报警。
	alarmSyncMu sync.Mutex
)

// resetAlarmEvalIfDBChanged 在测试或重新初始化切换数据库时清理进程内状态。
func resetAlarmEvalIfDBChanged(db *gorm.DB) {
	alarmEvalMu.Lock()
	defer alarmEvalMu.Unlock()
	if alarmEvalDB != db {
		alarmEvalDB = db
		alarmEvalStates = map[string]*triggerEvalState{}
	}
}

func triggerStateKey(tr *models.AlarmTrigger, fallback string) string {
	if tr != nil {
		if strings.TrimSpace(tr.Uuid) != "" {
			return "uuid:" + tr.Uuid
		}
		if tr.ID != 0 {
			return fmt.Sprintf("id:%d", tr.ID)
		}
		return fmt.Sprintf("%s:%s:%s", tr.ProjectUuid, tr.TriggerDataUuid, tr.TriggerModelDataUuid)
	}
	return fallback
}

func lookupMapValue(m map[string]interface{}, keys ...string) (interface{}, bool) {
	for _, key := range keys {
		for existingKey, value := range m {
			if strings.EqualFold(existingKey, key) {
				return value, true
			}
		}
	}
	return nil, false
}

func mapFloatValue(value interface{}) (float64, bool) {
	switch typed := value.(type) {
	case float64:
		return typed, true
	case float32:
		return float64(typed), true
	case int:
		return float64(typed), true
	case int64:
		return float64(typed), true
	case json.Number:
		parsed, err := typed.Float64()
		return parsed, err == nil
	case string:
		parsed, err := strconv.ParseFloat(strings.TrimSpace(typed), 64)
		return parsed, err == nil
	default:
		return 0, false
	}
}

// parseTriggerCondition 解析 trigger_condition 与 X/Y 阈值。
func parseTriggerCondition(tr *models.AlarmTrigger) conditionSpec {
	spec := conditionSpec{}
	if tr == nil {
		return spec
	}
	rawCondition := strings.TrimSpace(tr.TriggerCondition)
	xText := strings.TrimSpace(tr.TriggerXValue)
	yText := strings.TrimSpace(tr.TriggerYValue)
	spec.originalRaw = rawCondition

	if strings.HasPrefix(rawCondition, "{") {
		jsonMap := map[string]interface{}{}
		if err := json.Unmarshal([]byte(rawCondition), &jsonMap); err == nil {
			if value, ok := lookupMapValue(jsonMap, "operator", "op", "condition", "compare"); ok {
				if text, ok := value.(string); ok {
					spec.op = strings.TrimSpace(text)
				}
			}
			if value, ok := lookupMapValue(jsonMap, "x", "threshold", "x_value", "xvalue", "value", "limit"); ok {
				if parsed, ok := mapFloatValue(value); ok {
					spec.x = parsed
					spec.hasX = true
				}
			}
			if value, ok := lookupMapValue(jsonMap, "y", "y_value", "yvalue", "upper", "max"); ok {
				if parsed, ok := mapFloatValue(value); ok {
					spec.y = parsed
					spec.hasY = true
				}
			}
			if value, ok := lookupMapValue(jsonMap, "lower", "min"); ok {
				if parsed, ok := mapFloatValue(value); ok && !spec.hasX {
					spec.x = parsed
					spec.hasX = true
				}
			}
			if value, ok := lookupMapValue(jsonMap, "deadband", "dead_zone", "deadzone", "hysteresis"); ok {
				if parsed, ok := mapFloatValue(value); ok {
					spec.deadband = math.Abs(parsed)
				}
			}
			if value, ok := lookupMapValue(jsonMap, "recover", "recover_value", "recovervalue", "clear_value"); ok {
				if parsed, ok := mapFloatValue(value); ok {
					spec.recoverVal = parsed
					spec.hasRecover = true
				}
			}
		}
	}

	condition := strings.TrimSpace(rawCondition)
	if condition != "" && !strings.HasPrefix(condition, "{") {
		operators := []string{">=", "<=", "==", "!=", "&&", "||", ">", "<", "="}
		for _, op := range operators {
			if strings.HasPrefix(condition, op) {
				spec.op = op
				rest := strings.TrimSpace(strings.TrimPrefix(condition, op))
				if rest != "" && !spec.hasX {
					if parsed, err := strconv.ParseFloat(rest, 64); err == nil {
						spec.x = parsed
						spec.hasX = true
					}
				}
				break
			}
		}
		if spec.op == "" {
			// 兼容没有前缀操作符、只有阈值的历史数据。
			spec.op = ">"
		}
	}
	if spec.op == "" {
		spec.op = ">"
	}
	if spec.op == "==" {
		spec.op = "="
	}

	if !spec.hasX && xText != "" {
		if parsed, err := strconv.ParseFloat(xText, 64); err == nil {
			spec.x = parsed
			spec.hasX = true
		} else {
			spec.rawText = xText
		}
	}
	if !spec.hasY && yText != "" {
		if parsed, err := strconv.ParseFloat(yText, 64); err == nil {
			spec.y = parsed
			spec.hasY = true
		}
	}
	if spec.op == "=" && !spec.hasX && spec.rawText == "" {
		spec.rawText = xText
	}
	return spec
}

func rangeBounds(spec conditionSpec) (float64, float64) {
	low, high := spec.x, spec.y
	if low > high {
		low, high = high, low
	}
	return low, high
}

// evaluateConditionRaw 按条件表达式比较实时值与阈値。
func evaluateConditionRaw(condition, xText, yText string, numericValue float64) bool {
	tr := &models.AlarmTrigger{TriggerCondition: condition, TriggerXValue: xText, TriggerYValue: yText}
	spec := parseTriggerCondition(tr)
	if !spec.hasX {
		return false
	}
	switch spec.op {
	case ">":
		return numericValue > spec.x
	case ">=":
		return numericValue >= spec.x
	case "<":
		return numericValue < spec.x
	case "<=":
		return numericValue <= spec.x
	case "=":
		return numericValue == spec.x
	case "!=":
		return numericValue != spec.x
	case "&&":
		if !spec.hasY {
			return false
		}
		low, high := rangeBounds(spec)
		return numericValue >= low && numericValue <= high
	case "||":
		if !spec.hasY {
			return false
		}
		low, high := rangeBounds(spec)
		return numericValue <= low || numericValue >= high
	default:
		return false
	}
}

// evaluateRecoveryWithHysteresis 返回处于激活态时是否应继续保持报警（死区/回差）。
func evaluateRecoveryWithHysteresis(spec conditionSpec, numericValue float64) bool {
	if spec.hasRecover {
		switch spec.op {
		case ">":
			return numericValue > spec.recoverVal
		case ">=":
			return numericValue >= spec.recoverVal
		case "<":
			return numericValue < spec.recoverVal
		case "<=":
			return numericValue <= spec.recoverVal
		}
	}
	deadband := spec.deadband
	if deadband <= 0 {
		return evaluateConditionRawSpec(spec, numericValue)
	}
	switch spec.op {
	case ">":
		return numericValue > spec.x-deadband
	case ">=":
		return numericValue >= spec.x-deadband
	case "<":
		return numericValue < spec.x+deadband
	case "<=":
		return numericValue <= spec.x+deadband
	case "&&":
		if !spec.hasY {
			return false
		}
		low, high := rangeBounds(spec)
		return numericValue >= low-deadband && numericValue <= high+deadband
	case "||":
		if !spec.hasY {
			return false
		}
		low, high := rangeBounds(spec)
		return numericValue <= low+deadband || numericValue >= high-deadband
	default:
		return evaluateConditionRawSpec(spec, numericValue)
	}
}

func evaluateConditionRawSpec(spec conditionSpec, numericValue float64) bool {
	if !spec.hasX {
		return false
	}
	switch spec.op {
	case ">":
		return numericValue > spec.x
	case ">=":
		return numericValue >= spec.x
	case "<":
		return numericValue < spec.x
	case "<=":
		return numericValue <= spec.x
	case "=":
		return numericValue == spec.x
	case "!=":
		return numericValue != spec.x
	case "&&":
		if !spec.hasY {
			return false
		}
		low, high := rangeBounds(spec)
		return numericValue >= low && numericValue <= high
	case "||":
		if !spec.hasY {
			return false
		}
		low, high := rangeBounds(spec)
		return numericValue <= low || numericValue >= high
	default:
		return false
	}
}

// EvaluateTriggerCondition 判定单个触发器在给定数值/时间下是否处于激活报警状态。
// 处理操作符、区间、死区回差以及 TriggerKeepTime（条件持续成立毫秒数）。
func EvaluateTriggerCondition(tr *models.AlarmTrigger, numericValue float64, now time.Time) bool {
	if tr == nil {
		return false
	}
	db := models.DB
	if db != nil {
		resetAlarmEvalIfDBChanged(db)
	}
	spec := parseTriggerCondition(tr)
	rawTriggered := evaluateConditionRawSpec(spec, numericValue)
	key := triggerStateKey(tr, fmt.Sprintf("value:%v", numericValue))

	alarmEvalMu.Lock()
	defer alarmEvalMu.Unlock()
	entry, ok := alarmEvalStates[key]
	if !ok {
		entry = &triggerEvalState{}
		alarmEvalStates[key] = entry
	}
	if entry.active {
		stillActive := rawTriggered
		if spec.deadband > 0 || spec.hasRecover {
			stillActive = evaluateRecoveryWithHysteresis(spec, numericValue)
		}
		if stillActive {
			entry.pendingSince = time.Time{}
			return true
		}
		entry.active = false
		entry.pendingSince = time.Time{}
		return false
	}
	if !rawTriggered {
		entry.pendingSince = time.Time{}
		return false
	}
	keepMs := tr.TriggerKeepTime
	if keepMs > 0 {
		if entry.pendingSince.IsZero() {
			entry.pendingSince = now
		}
		if now.Sub(entry.pendingSince) < time.Duration(keepMs)*time.Millisecond {
			return false
		}
	}
	entry.active = true
	entry.pendingSince = time.Time{}
	return true
}

// evaluateTriggerStringCondition 处理非数值点位（布尔/字符串）的等值比较。
func evaluateTriggerStringCondition(tr *models.AlarmTrigger, valueText string) bool {
	if tr == nil {
		return false
	}
	spec := parseTriggerCondition(tr)
	left := strings.TrimSpace(valueText)
	right := strings.TrimSpace(tr.TriggerXValue)
	if spec.rawText != "" {
		right = strings.TrimSpace(spec.rawText)
	}
	switch spec.op {
	case "=":
		return strings.EqualFold(left, right)
	case "!=":
		return !strings.EqualFold(left, right)
	default:
		return false
	}
}

// LoadTriggersForPoint 查询某实时点位匹配的全部触发器（项目隔离）。
func LoadTriggersForPoint(db *gorm.DB, rd *models.DeviceRealData) ([]*models.AlarmTrigger, error) {
	if db == nil || rd == nil {
		return nil, nil
	}
	query := db.Where("project_uuid = ?", rd.ProjectUuid)
	if strings.TrimSpace(rd.ModelDataUuid) == "" && strings.TrimSpace(rd.Uuid) == "" {
		return nil, nil
	}
	clauses := []string{}
	args := []interface{}{}
	if strings.TrimSpace(rd.ModelDataUuid) != "" {
		clauses = append(clauses, "trigger_model_data_uuid = ?", "trigger_data_uuid = ?")
		args = append(args, rd.ModelDataUuid, rd.ModelDataUuid)
	}
	if strings.TrimSpace(rd.Uuid) != "" {
		clauses = append(clauses, "trigger_data_uuid = ?")
		args = append(args, rd.Uuid)
	}
	query = query.Where("("+strings.Join(clauses, " OR ")+")", args...)
	var triggers []*models.AlarmTrigger
	if err := query.Find(&triggers).Error; err != nil {
		return nil, err
	}
	return triggers, nil
}

// resolvePointValue 提取实时值为浮点数，兼容布尔字符串。
func resolvePointValue(valueText string) (float64, bool) {
	trimmed := strings.TrimSpace(valueText)
	if trimmed == "" {
		return 0, false
	}
	if parsed, err := strconv.ParseFloat(trimmed, 64); err == nil {
		return parsed, true
	}
	switch strings.ToLower(trimmed) {
	case "true", "on", "yes":
		return 1, true
	case "false", "off", "no":
		return 0, true
	default:
		return 0, false
	}
}

// EvaluateTriggersForPoint 聚合判定点位对应的一组触发器，返回是否报警及命中的触发器。
func EvaluateTriggersForPoint(rd *models.DeviceRealData, triggers []*models.AlarmTrigger, now time.Time) (*models.AlarmTrigger, bool) {
	if rd == nil || len(triggers) == 0 {
		return nil, false
	}
	numericValue, isNumeric := resolvePointValue(rd.Value)
	var selected *models.AlarmTrigger
	for _, tr := range triggers {
		if tr == nil {
			continue
		}
		active := false
		if isNumeric {
			active = EvaluateTriggerCondition(tr, numericValue, now)
		} else {
			active = evaluateTriggerStringCondition(tr, rd.Value)
		}
		if !active {
			continue
		}
		if selected == nil || tr.TriggerAlarmLevel > selected.TriggerAlarmLevel {
			selected = tr
		}
	}
	return selected, selected != nil
}

// activeAlarmQuery 构造“未清除”报警记录查询（兼容 NULL 与零值时间）。
func activeAlarmQuery(db *gorm.DB, projectUUID, deviceUUID, dataUUID string) *gorm.DB {
	cutoff := time.Date(2, 1, 1, 0, 0, 0, 0, time.UTC)
	return db.Model(&models.DevicesAlarmList{}).
		Where("project_uuid = ? AND device_uuid = ? AND data_uuid = ?", projectUUID, deviceUUID, dataUUID).
		Where("(clear_time IS NULL OR clear_time < ?)", cutoff)
}

// SyncPointAlarmState 按点位报警状态迁移落库：
//   - 触发：无活动记录则创建并通知/联动；已有活动记录则原地更新，不重复插入；
//   - 恢复：将活动记录标记 clear_time / alarm_clear_message 并发送恢复通知/联动复位。
func SyncPointAlarmState(rd *models.DeviceRealData, tr *models.AlarmTrigger, triggered bool, valueText string, now time.Time) (*models.DevicesAlarmList, bool, bool, error) {
	db := models.DB
	if db == nil || rd == nil {
		return nil, false, false, nil
	}
	if now.IsZero() {
		now = time.Now()
	}
	if strings.TrimSpace(rd.Uuid) == "" && strings.TrimSpace(rd.ModelDataUuid) == "" {
		return nil, false, false, nil
	}
	dataUUID := rd.Uuid
	if strings.TrimSpace(dataUUID) == "" {
		dataUUID = rd.ModelDataUuid
	}
	alarmSyncMu.Lock()
	defer alarmSyncMu.Unlock()

	var existing models.DevicesAlarmList
	findResult := activeAlarmQuery(db, rd.ProjectUuid, rd.DeviceUuid, dataUUID).Order("id ASC").First(&existing)
	hasExisting := findResult.Error == nil && existing.ID != 0

	alarmName := firstNonEmptyStr(rd.Name, rd.ModelDataUuid)
	alarmMessage := rd.AlarmMessage
	alarmLevel := firstNonZeroInt(rd.AlarmLevel, 1)
	keepSeconds := 0.0
	if tr != nil {
		alarmName = firstNonEmptyStr(tr.TriggerName, alarmName)
		alarmMessage = firstNonEmptyStr(tr.TriggerAlarmShowText, rd.AlarmMessage, tr.TriggerName)
		alarmLevel = firstNonZeroInt(tr.TriggerAlarmLevel, rd.AlarmLevel, 1)
		keepSeconds = float64(tr.TriggerKeepTime) / 1000.0
	}

	if triggered {
		if hasExisting {
			updates := map[string]interface{}{
				"updated_at":      now,
				"alarm_name":      alarmName,
				"alarm_message":   alarmMessage,
				"alarm_level":     alarmLevel,
				"device_name":     firstNonEmptyStr(rd.DeviceName, existing.DeviceName),
				"model_data_uuid": firstNonEmptyStr(rd.ModelDataUuid, existing.ModelDataUuid),
			}
			if keepSeconds > 0 {
				updates["keep_time"] = keepSeconds
			}
			if err := db.Model(&models.DevicesAlarmList{}).Where("id = ?", existing.ID).Updates(updates).Error; err != nil {
				return &existing, false, false, err
			}
			_ = db.First(&existing, existing.ID).Error
			return &existing, false, false, nil
		}
		record := models.DevicesAlarmList{
			AlarmName:     alarmName,
			DeviceUuid:    rd.DeviceUuid,
			ProjectUuid:   rd.ProjectUuid,
			DeviceName:    firstNonEmptyStr(rd.DeviceName, rd.DeviceUuid),
			DataUuid:      dataUUID,
			ModelDataUuid: firstNonEmptyStr(rd.ModelDataUuid, rd.Uuid),
			HappenTime:    now,
			KeepTime:      keepSeconds,
			AlarmMessage:  alarmMessage,
			AlarmLevel:    alarmLevel,
		}
		if err := db.Create(&record).Error; err != nil {
			return nil, false, false, err
		}
		SendAlarmNotice(&record, NoticeParams{
			DeviceName: record.DeviceName,
			AlarmName:  record.AlarmName,
			Value:      firstNonEmptyStr(valueText, rd.Value),
			DataUnit:   rd.DataUnit,
			AlarmLevel: record.AlarmLevel,
			HappenTime: now.Format("2006-01-02 15:04:05"),
			DeviceUUID: record.DeviceUuid,
			DataUUID:   record.DataUuid,
			ProjectUUID: record.ProjectUuid,
			AlarmUUID:  fmt.Sprintf("%d", record.ID),
		})
		DealWithAlarmLink(&record)
		return &record, true, false, nil
	}

	if !hasExisting {
		return nil, false, false, nil
	}
	clearMessage := firstNonEmptyStr(rd.AlarmClearMessage, "报警已恢复")
	if tr != nil {
		clearMessage = firstNonEmptyStr(tr.TriggerAlarmHideText, rd.AlarmClearMessage, "报警已恢复")
	}
	clearUpdates := map[string]interface{}{
		"clear_time":          now,
		"alarm_clear_message": clearMessage,
		"updated_at":          now,
	}
	if err := db.Model(&models.DevicesAlarmList{}).Where("id = ?", existing.ID).Updates(clearUpdates).Error; err != nil {
		return &existing, false, false, err
	}
	_ = db.First(&existing, existing.ID).Error
	existing.ClearTime = now
	existing.AlarmClearMessage = clearMessage
	SendAlarmNotice(&existing, NoticeParams{
		DeviceName: existing.DeviceName,
		AlarmName:  existing.AlarmName,
		Value:      firstNonEmptyStr(valueText, rd.Value),
		DataUnit:   rd.DataUnit,
		AlarmLevel: existing.AlarmLevel,
		HappenTime: now.Format("2006-01-02 15:04:05"),
		Cleared:    true,
		DeviceUUID: existing.DeviceUuid,
		DataUUID:   existing.DataUuid,
		ProjectUUID: existing.ProjectUuid,
		AlarmUUID:  fmt.Sprintf("%d", existing.ID),
	})
	DealWithAlarmLink(&existing)
	return &existing, false, true, nil
}

// SyncPointAlarmForTrigger 单触发器判定并执行状态迁移，供 triggeralarm 判定任务复用。
func SyncPointAlarmForTrigger(tr *models.AlarmTrigger, rd *models.DeviceRealData) {
	if tr == nil || rd == nil {
		return
	}
	now := time.Now()
	triggered := false
	if numericValue, ok := resolvePointValue(rd.Value); ok {
		triggered = EvaluateTriggerCondition(tr, numericValue, now)
	} else {
		triggered = evaluateTriggerStringCondition(tr, rd.Value)
	}
	if _, _, _, err := SyncPointAlarmState(rd, tr, triggered, rd.Value, now); err != nil {
		notifyLog(err)
	}
}
