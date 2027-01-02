// Package DealWithCustomData —— FcxWeb 逆向还原（customDataManPthRead.go）。
// 自定义数据管理协程：初始化控制块、按周期计算自定义数据、驱动自定义报警。
package dealwithcustomdata

import (
	"context"
	"log"
	"strconv"
	"strings"
	"sync"
	"time"

	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/native"
	"fcxweb/backend/internal/protocol/common"
	"fcxweb/backend/internal/task/alarm"

	"gorm.io/gorm"
)

// CustomDataCtl 自定义数据控制器。
type ctlState struct {
	// init 是否已完成初始化
	init bool
	// lastRun 最近一次执行时间
	lastRun time.Time
	// tempVars 临时变量缓存（key → value）
	tempVars map[string]string
	// lastPublished 最近一次发布到总线的值（key → value）
	lastPublished map[string]string
	// mu 状态锁
	mu sync.Mutex
	// cancel 取消当前批次
	cancel context.CancelFunc
}

// ctl 全局控制块（懒初始化）。
var (
	ctlMu sync.Mutex
	ctl   *ctlState
)

// state 返回全局控制块。
func state() *ctlState {
	ctlMu.Lock()
	defer ctlMu.Unlock()
	if ctl == nil {
		ctl = &ctlState{tempVars: make(map[string]string), lastPublished: make(map[string]string)}
	}
	return ctl
}

// Initctl 初始化自定义数据控制块：加载自定义数据定义并建立临时变量表。
func (customDataCtl *CustomDataCtl) Initctl() error {
	db := models.EnsureDB()
	if db == nil {
		return gorm.ErrInvalidDB
	}
	var customDataList []*models.CustomData
	if err := db.Find(&customDataList).Error; err != nil {
		return err
	}
	st := state()
	st.mu.Lock()
	defer st.mu.Unlock()
	st.tempVars = make(map[string]string, len(customDataList))
	st.lastPublished = make(map[string]string, len(customDataList))
	for _, initctlValue := range customDataList {
		dataDefaultValue := initctlValue.DataDefaultValue
		if dataDefaultValue == "" {
			dataDefaultValue = "0"
		}
		st.tempVars[customDataKey(initctlValue.ProjectUuid, initctlValue.Uuid)] = dataDefaultValue
	}
	st.init = true
	return nil
}

// customDataKey 自定义数据缓存键。
func customDataKey(projectUUID, dataUUID string) string { return projectUUID + "::" + dataUUID }

// dealWithCustomDataAndExit 执行一轮自定义数据计算后退出（用于单次任务模式）。
func (customDataCtl *CustomDataCtl) dealWithCustomDataAndExit(ctx context.Context) error {
	defer CustomDataCloseChan()
	return customDataCtl.runOnce(ctx)
}

// evaluatedCustomData 一轮计算得到的自定义点结果。
type evaluatedCustomData struct {
	customData *models.CustomData
	value      string
	changed    bool
}

// runOnce 执行一轮计算：遍历自定义数据，按表达式求值，
// 写回临时缓存、发布到实时总线并同步设备实时数据行。
func (customDataCtl *CustomDataCtl) runOnce(ctx context.Context) error {
	db := models.EnsureDB()
	if db == nil {
		return gorm.ErrInvalidDB
	}
	var customDataList []*models.CustomData
	if err := db.Where("deleted_at IS NULL").Find(&customDataList).Error; err != nil {
		return err
	}
	st := state()
	st.mu.Lock()
	defer st.mu.Unlock()
	results := make([]evaluatedCustomData, 0, len(customDataList))
	// 多轮求值以支持自定义点之间的依赖引用（最多按定义数量收敛）。
	for attempt := 0; attempt < 3; attempt++ {
		changedAny := false
		results = results[:0]
		for _, onceValue := range customDataList {
			if ctx != nil && ctx.Err() != nil {
				return ctx.Err()
			}
			onceKey := customDataKey(onceValue.ProjectUuid, onceValue.Uuid)
			prev, hasPrev := st.tempVars[onceKey]
			if !hasPrev {
				prev = onceValue.DataDefaultValue
				if prev == "" {
					prev = "0"
				}
			}
			currentValue, ok := evaluateCustomDataChecked(onceValue, st.tempVars)
			if !ok {
				log.Printf("[DealWithCustomData] 自定义数据 %s 表达求值失败，保留上次有效值 %q", onceValue.Uuid, prev)
				currentValue = prev
			}
			if currentValue != prev || !hasPrev {
				changedAny = true
			}
			st.tempVars[onceKey] = currentValue
			results = append(results, evaluatedCustomData{customData: onceValue, value: currentValue, changed: currentValue != st.lastPublished[onceKey]})
		}
		if !changedAny {
			break
		}
	}
	st.lastRun = time.Now()
	now := time.Now()
	for _, result := range results {
		onceValue := result.customData
		if onceValue == nil {
			continue
		}
		onceKey := customDataKey(onceValue.ProjectUuid, onceValue.Uuid)
		if result.changed {
			publishCustomDataValue(onceValue, result.value, now)
			st.lastPublished[onceKey] = result.value
		}
		persistCustomDataCurrentValue(db, onceValue, result.value, now)
	}
	return nil
}

// publishCustomDataValue 将计算后的自定义点发布到实时总线（项目作用域 + 数值/质量戳）。
func publishCustomDataValue(customData *models.CustomData, value string, ts time.Time) {
	deviceUUID := customDataBusDevice(customData)
	pointUUID := customData.Uuid
	numeric, ok := parseNumber(value)
	quality := common.QualityGood
	if !ok && strings.TrimSpace(value) != "" {
		// 字符串值不是错误，但不可数值化时将 Numeric 置 0。
		numeric = 0
	}
	saveHistory := customData.IsRecord == 1
	var interval time.Duration
	if customData.RecordInterval > 0 {
		interval = time.Duration(customData.RecordInterval) * time.Second
	}
	common.SetRealPoint(deviceUUID, pointUUID, value, numeric, quality, ts, saveHistory, interval)
}

// persistCustomDataCurrentValue 将结果写回设备实时数据表（存在对应点时按点 UUID 更新）。
func persistCustomDataCurrentValue(db *gorm.DB, customData *models.CustomData, value string, now time.Time) {
	if db == nil || customData == nil || customData.Uuid == "" {
		return
	}
	query := db.Exec("UPDATE device_real_data SET value = ?, updated_at = ? WHERE uuid = ?", value, now, customData.Uuid)
	if query.Error != nil {
		log.Printf("[DealWithCustomData] 写回实时数据失败 uuid=%s: %v", customData.Uuid, query.Error)
	}
}

// evaluateCustomData 依据自定义数据配置求值（兼容旧签名）。
// 有来源点位时取其实时值，否则取默认值；配置了换算表达式时叠加换算。
func evaluateCustomData(customData *models.CustomData, tempVars map[string]string) string {
	value, _ := evaluateCustomDataChecked(customData, tempVars)
	return value
}

// evaluateCustomDataChecked 求值并返回表达式是否成功。
func evaluateCustomDataChecked(customData *models.CustomData, tempVars map[string]string) (string, bool) {
	if customData == nil {
		return "", false
	}
	base := customData.DataDefaultValue
	if customData.IsDevice == 1 && customData.DataUuid != "" {
		db := models.EnsureDB()
		if db != nil {
			query := db.Where("uuid = ? OR model_data_uuid = ?", customData.DataUuid, customData.DataUuid)
			if strings.TrimSpace(customData.ProjectUuid) != "" {
				query = query.Where("project_uuid = ?", customData.ProjectUuid)
			}
			var rd models.DeviceRealData
			if err := query.First(&rd).Error; err == nil {
				base = rd.Value
			}
		}
	} else if src, ok := tempVars[customDataKey(customData.ProjectUuid, customData.DataUuid)]; ok && src != "" {
		base = src
	}
	expr := strings.TrimSpace(customData.ConversionExpression)
	if expr == "" {
		return base, true
	}
	return applyConversionChecked(base, expr)
}

// applyConversion 应用换算表达式（兼容旧签名）。
func applyConversion(textContent, expr string) string {
	out, _ := applyConversionChecked(textContent, expr)
	return out
}

// applyConversionChecked 应用换算表达式并报告是否成功。
func applyConversionChecked(textContent, expr string) (string, bool) {
	numberValue, ok := parseNumber(textContent)
	if !ok {
		return textContent, false
	}
	if out, err := native.EvalExpression(expr, map[string]interface{}{"x": numberValue, "value": numberValue}); err == nil {
		switch converted := out.(type) {
		case float64:
			return formatNumber(converted), true
		case int64:
			return formatNumber(float64(converted)), true
		case int:
			return formatNumber(float64(converted)), true
		case bool:
			if converted {
				return "1", true
			}
			return "0", true
		}
	}
	conversionResult, ok := evalArithmetic(expr, numberValue)
	if !ok {
		return textContent, false
	}
	return formatNumber(conversionResult), true
}

// parseNumber 宽松解析数值。
func parseNumber(text string) (float64, bool) {
	text = strings.TrimSpace(text)
	if text == "" {
		return 0, false
	}
	number, err := strconv.ParseFloat(text, 64)
	if err != nil {
		return 0, false
	}
	return number, true
}

// evalArithmetic 对四则表达式求值（递归下降）。
func evalArithmetic(expr string, seed float64) (float64, bool) {
	currentParser := &parser{input: strings.ReplaceAll(expr, " ", ""), seed: seed}
	arithmeticValue, ok := currentParser.parseExpr()
	if !ok || currentParser.pos != len(currentParser.input) {
		return 0, false
	}
	return arithmeticValue, true
}

// parser 简易表达式解析器：x 代表原始值。
type parser struct {
	// input 表达式
	input string
	// pos 游标
	pos int
	// seed 原始值
	seed float64
}

// parseExpr 解析加减层级。
func (currentParser *parser) parseExpr() (float64, bool) {
	left, ok := currentParser.parseTerm()
	if !ok {
		return 0, false
	}
	for currentParser.pos < len(currentParser.input) {
		switch currentParser.input[currentParser.pos] {
		case '+':
			currentParser.pos++
			right, ok := currentParser.parseTerm()
			if !ok {
				return 0, false
			}
			left += right
		case '-':
			currentParser.pos++
			right, ok := currentParser.parseTerm()
			if !ok {
				return 0, false
			}
			left -= right
		default:
			return left, true
		}
	}
	return left, true
}

// parseTerm 解析乘除层级。
func (currentParser *parser) parseTerm() (float64, bool) {
	left, ok := currentParser.parseFactor()
	if !ok {
		return 0, false
	}
	for currentParser.pos < len(currentParser.input) {
		switch currentParser.input[currentParser.pos] {
		case '*':
			currentParser.pos++
			right, ok := currentParser.parseFactor()
			if !ok {
				return 0, false
			}
			left *= right
		case '/':
			currentParser.pos++
			right, ok := currentParser.parseFactor()
			if !ok {
				return 0, false
			}
			if right == 0 {
				return 0, false
			}
			left /= right
		default:
			return left, true
		}
	}
	return left, true
}

// parseFactor 解析因子：数字、x（原始值）或括号表达式。
func (currentParser *parser) parseFactor() (float64, bool) {
	if currentParser.pos >= len(currentParser.input) {
		return 0, false
	}
	if currentParser.input[currentParser.pos] == '(' {
		currentParser.pos++
		factorValue, ok := currentParser.parseExpr()
		if !ok || currentParser.pos >= len(currentParser.input) || currentParser.input[currentParser.pos] != ')' {
			return 0, false
		}
		currentParser.pos++
		return factorValue, true
	}
	if currentParser.input[currentParser.pos] == 'x' || currentParser.input[currentParser.pos] == 'X' {
		currentParser.pos++
		return currentParser.seed, true
	}
	start := currentParser.pos
	for currentParser.pos < len(currentParser.input) && (isDigit(currentParser.input[currentParser.pos]) || currentParser.input[currentParser.pos] == '.') {
		currentParser.pos++
	}
	if start == currentParser.pos {
		return 0, false
	}
	return parseLooseNumber(currentParser.input[start:currentParser.pos])
}

// isDigit 是否数字字符。
func isDigit(payloadData byte) bool { return payloadData >= '0' && payloadData <= '9' }

// parseLooseNumber 解析数字串（支持负号与小数点）。
func parseLooseNumber(text string) (float64, bool) {
	number, err := strconv.ParseFloat(text, 64)
	if err != nil {
		return 0, false
	}
	return number, true
}

// formatNumber 格式化数值（整数不带小数点）。
func formatNumber(count float64) string {
	if count == float64(int64(count)) {
		return strconv.FormatInt(int64(count), 10)
	}
	return strconv.FormatFloat(count, 'f', -1, 64)
}

// customDataAlarmActive 判定自定义数据报警是否触发：
// 支持数值阈值/布尔语义：非 0 数值、true/on/alarm 视为报警；
// 0、false/off/clear 视为恢复（不再使用“等于默认值”作为恢复条件）。
func customDataAlarmActive(textContent string) bool {
	trimmed := strings.TrimSpace(textContent)
	if trimmed == "" {
		return false
	}
	if number, ok := parseNumber(trimmed); ok {
		return number != 0
	}
	switch strings.ToLower(trimmed) {
	case "true", "on", "alarm", "alarming", "trigger", "triggered", "active":
		return true
	case "false", "off", "clear", "normal", "ok", "inactive":
		return false
	}
	// 支持比较表达式（如 ">50", ">= 100", "<0"）。
	for _, op := range []string{">=", "<=", "==", "!=", ">", "<"} {
		if strings.HasPrefix(trimmed, op) {
			return true
		}
	}
	return false
}

// alarmCustomDataPoint 对自定义数据点做越限判定并走统一报警状态机（含通知与联动）。
// 报警消息模板中的 ${value} 以当前值替换。
func alarmCustomDataPoint(customData *models.CustomData, textContent string) {
	db := models.EnsureDB()
	if db == nil || customData == nil {
		return
	}
	level := customData.AlarmLevel
	if level <= 0 {
		level = 1
	}
	message := strings.ReplaceAll(customData.AlarmMessage, "${value}", textContent)
	clearMessage := strings.ReplaceAll(customData.AlarmClearMessage, "${value}", textContent)
	deviceUUID := customData.DeviceSn
	if deviceUUID == "" {
		deviceUUID = customData.ProjectUuid
	}
	active := customDataAlarmActive(textContent)

	var existing models.DevicesAlarmList
	findQuery := db.Where("project_uuid = ? AND device_uuid = ? AND data_uuid = ? AND (clear_time IS NULL OR clear_time < ?)",
		customData.ProjectUuid, deviceUUID, customData.Uuid, time.Date(1970, 1, 1, 0, 0, 0, 0, time.UTC))
	if err := findQuery.Order("id desc").First(&existing).Error; err == nil {
		if active {
			// 已有未清除报警：仅更新最近值与时间/消息，不重复插入。
			updates := map[string]interface{}{
				"happen_time":   time.Now(),
				"alarm_message": message,
				"alarm_level":   level,
			}
			if err := db.Model(&models.DevicesAlarmList{}).Where("id = ?", existing.ID).Updates(updates).Error; err == nil {
				existing.HappenTime = time.Now()
				existing.AlarmMessage = message
				existing.AlarmLevel = level
			}
			return
		}
		// 恢复：写入清除时间与清除消息。
		now := time.Now()
		if err := db.Model(&models.DevicesAlarmList{}).Where("id = ?", existing.ID).Updates(map[string]interface{}{
			"clear_time":          now,
			"alarm_clear_message": clearMessage,
		}).Error; err != nil {
			log.Printf("[DealWithCustomData] 清除报警失败 id=%d: %v", existing.ID, err)
			return
		}
		existing.ClearTime = now
		existing.AlarmClearMessage = clearMessage
		alarm.SendAlarmNotice(&existing, alarm.NoticeParams{
			DeviceName: existing.DeviceName,
			AlarmName:  existing.AlarmName,
			Value:      textContent,
			DataUnit:   customData.DataUnit,
			AlarmLevel: level,
			HappenTime: now.Format("2006-01-02 15:04:05"),
			Cleared:    true,
		})
		alarm.DealWithAlarmLink(&existing)
		return
	}
	if !active {
		return
	}
	pointRecord := models.DevicesAlarmList{
		AlarmName:         customData.Name,
		DeviceUuid:        deviceUUID,
		ProjectUuid:       customData.ProjectUuid,
		DeviceName:        customData.Name,
		DataUuid:          customData.Uuid,
		ModelDataUuid:     customData.Uuid,
		HappenTime:        time.Now(),
		AlarmMessage:      message,
		AlarmClearMessage: clearMessage,
		AlarmLevel:        level,
	}
	if err := db.Create(&pointRecord).Error; err != nil {
		log.Printf("[DealWithCustomData] 写入自定义报警失败: %v", err)
		return
	}
	alarm.SendAlarmNotice(&pointRecord, alarm.NoticeParams{
		DeviceName: pointRecord.DeviceName,
		AlarmName:  pointRecord.AlarmName,
		Value:      textContent,
		DataUnit:   customData.DataUnit,
		AlarmLevel: level,
		HappenTime: pointRecord.HappenTime.Format("2006-01-02 15:04:05"),
	})
	alarm.DealWithAlarmLink(&pointRecord)
}

// DealWithCustomAlarmData 处理自定义数据报警：
// 对配置了报警的自定义数据判定越限，产生/清除报警记录。
func (customDataCtl *CustomDataCtl) DealWithCustomAlarmData(ctx context.Context) error {
	db := models.EnsureDB()
	if db == nil {
		return gorm.ErrInvalidDB
	}
	var customDataList []*models.CustomData
	if err := db.Where("data_alarm = ? AND deleted_at IS NULL", 1).Find(&customDataList).Error; err != nil {
		return err
	}
	st := state()
	st.mu.Lock()
	tempVars := make(map[string]string, len(st.tempVars))
	for k, v := range st.tempVars {
		tempVars[k] = v
	}
	st.mu.Unlock()
	for _, alarmValue := range customDataList {
		if ctx != nil && ctx.Err() != nil {
			return ctx.Err()
		}
		currentAlarmValue := tempVars[customDataKey(alarmValue.ProjectUuid, alarmValue.Uuid)]
		alarmCustomDataPoint(alarmValue, currentAlarmValue)
	}
	return nil
}

// DealWithCustomDataGountime 按配置的记录周期定时执行自定义数据处理。
// intervalSeconds <= 0 时取 60 秒。
func (customDataCtl *CustomDataCtl) DealWithCustomDataGountime(ctx context.Context, intervalSeconds int) error {
	if intervalSeconds <= 0 {
		intervalSeconds = 60
	}
	ticker := time.NewTicker(time.Duration(intervalSeconds) * time.Second)
	defer ticker.Stop()
	for {
		select {
		case <-ctx.Done():
			return ctx.Err()
		case <-ticker.C:
			if err := customDataCtl.runOnce(ctx); err != nil {
				continue
			}
			if err := customDataCtl.DealWithCustomAlarmData(ctx); err != nil {
				continue
			}
		}
	}
}
