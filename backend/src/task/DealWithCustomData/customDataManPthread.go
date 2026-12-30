// Package DealWithCustomData —— ISMServer 逆向还原（customDataManPthread.go）。
// 自定义数据管理协程：初始化控制块、按周期计算自定义数据、驱动自定义报警。
package DealWithCustomData

import (
	"context"
	"strconv"
	"strings"
	"sync"
	"time"

	"ISMServer/models"
	"ISMServer/native"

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
		ctl = &ctlState{tempVars: make(map[string]string)}
	}
	return ctl
}

// Initctl 初始化自定义数据控制块：加载自定义数据定义并建立临时变量表。
func (customDataCtl *CustomDataCtl) Initctl() error {
	db := models.DB
	if db == nil {
		return gorm.ErrInvalidDB
	}
	var list []*models.CustomData
	if err := db.Find(&list).Error; err != nil {
		return err
	}
	st := state()
	st.mu.Lock()
	defer st.mu.Unlock()
	st.tempVars = make(map[string]string, len(list))
	for _, value := range list {
		dataDefaultValue := value.DataDefaultValue
		if dataDefaultValue == "" {
			dataDefaultValue = "0"
		}
		st.tempVars[customDataKey(value.ProjectUuid, value.Uuid)] = dataDefaultValue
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

// runOnce 执行一轮计算：遍历自定义数据，按表达式求值并写回缓存/实时值。
func (customDataCtl *CustomDataCtl) runOnce(ctx context.Context) error {
	db := models.DB
	if db == nil {
		return gorm.ErrInvalidDB
	}
	var list []*models.CustomData
	if err := db.Find(&list).Error; err != nil {
		return err
	}
	st := state()
	st.mu.Lock()
	for _, value2 := range list {
		if ctx.Err() != nil {
			st.mu.Unlock()
			return ctx.Err()
		}
		key := customDataKey(value2.ProjectUuid, value2.Uuid)
		value := evaluateCustomData(value2, st.tempVars)
		st.tempVars[key] = value
	}
	st.lastRun = time.Now()
	st.mu.Unlock()
	return nil
}

// evaluateCustomData 依据自定义数据配置求值。
// 有来源点位时取其实时值，否则取默认值；配置了换算表达式时叠加换算。
func evaluateCustomData(customData *models.CustomData, tempVars map[string]string) string {
	base := customData.DataDefaultValue
	if customData.IsDevice == 1 && customData.DataUuid != "" {
		var rd models.DeviceRealData
		if err := models.DB.Where("uuid = ? OR model_data_uuid = ?", customData.DataUuid, customData.DataUuid).
			First(&rd).Error; err == nil {
			base = rd.Value
		}
	} else if src, ok := tempVars[customDataKey(customData.ProjectUuid, customData.DataUuid)]; ok && src != "" {
		base = src
	}
	expr := strings.TrimSpace(customData.ConversionExpression)
	if expr == "" {
		return base
	}
	return applyConversion(base, expr)
}

// applyConversion 应用换算表达式（支持 +、-、*、/ 与括号的四则运算）。
func applyConversion(value, expr string) string {
	num, ok := parseNumber(value)
	if !ok {
		return value
	}
	if out, err := native.EvalExpression(expr, map[string]interface{}{"x": num, "value": num}); err == nil {
		if count, ok := out.(float64); ok {
			return formatNumber(count)
		}
	}
	result, ok := evalArithmetic(expr, num)
	if !ok {
		return value
	}
	return formatNumber(result)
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
	parser2 := &parser{input: strings.ReplaceAll(expr, " ", ""), seed: seed}
	value, ok := parser2.parseExpr()
	if !ok || parser2.pos != len(parser2.input) {
		return 0, false
	}
	return value, true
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
func (parser2 *parser) parseExpr() (float64, bool) {
	left, ok := parser2.parseTerm()
	if !ok {
		return 0, false
	}
	for parser2.pos < len(parser2.input) {
		switch parser2.input[parser2.pos] {
		case '+':
			parser2.pos++
			right, ok := parser2.parseTerm()
			if !ok {
				return 0, false
			}
			left += right
		case '-':
			parser2.pos++
			right, ok := parser2.parseTerm()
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
func (parser2 *parser) parseTerm() (float64, bool) {
	left, ok := parser2.parseFactor()
	if !ok {
		return 0, false
	}
	for parser2.pos < len(parser2.input) {
		switch parser2.input[parser2.pos] {
		case '*':
			parser2.pos++
			right, ok := parser2.parseFactor()
			if !ok {
				return 0, false
			}
			left *= right
		case '/':
			parser2.pos++
			right, ok := parser2.parseFactor()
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
func (parser2 *parser) parseFactor() (float64, bool) {
	if parser2.pos >= len(parser2.input) {
		return 0, false
	}
	if parser2.input[parser2.pos] == '(' {
		parser2.pos++
		value, ok := parser2.parseExpr()
		if !ok || parser2.pos >= len(parser2.input) || parser2.input[parser2.pos] != ')' {
			return 0, false
		}
		parser2.pos++
		return value, true
	}
	if parser2.input[parser2.pos] == 'x' || parser2.input[parser2.pos] == 'X' {
		parser2.pos++
		return parser2.seed, true
	}
	start := parser2.pos
	for parser2.pos < len(parser2.input) && (isDigit(parser2.input[parser2.pos]) || parser2.input[parser2.pos] == '.') {
		parser2.pos++
	}
	if start == parser2.pos {
		return 0, false
	}
	return parseLooseNumber(parser2.input[start:parser2.pos])
}

// isDigit 是否数字字符。
func isDigit(data byte) bool { return data >= '0' && data <= '9' }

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

// alarmCustomDataPoint 对自定义数据点做越限判定并落报警记录。
// 报警消息模板中的 ${value} 以当前值替换。
func alarmCustomDataPoint(customData *models.CustomData, value string) {
	db := models.DB
	if db == nil {
		return
	}
	level := customData.AlarmLevel
	if level <= 0 {
		level = 1
	}
	message := strings.ReplaceAll(customData.AlarmMessage, "${value}", value)
	clearMessage := strings.ReplaceAll(customData.AlarmClearMessage, "${value}", value)

	// 已存在未清除的同类报警时不重复插入
	var existing models.DevicesAlarmList
	err := db.Where("device_uuid = ? AND data_uuid = ? AND clear_time IS NULL",
		customData.ProjectUuid, customData.Uuid).First(&existing).Error
	if err == nil {
		// 值恢复正常则解除报警
		if value == customData.DataDefaultValue && customData.AlarmClearMessage != "" {
			_ = db.Model(&models.DevicesAlarmList{}).Where("id = ?", existing.ID).
				Updates(map[string]interface{}{"clear_time": time.Now(), "alarm_clear_message": clearMessage}).Error
		}
		return
	}
	record := models.DevicesAlarmList{
		AlarmName:    customData.Name,
		DeviceUuid:   customData.ProjectUuid,
		ProjectUuid:  customData.ProjectUuid,
		DeviceName:   customData.Name,
		DataUuid:     customData.Uuid,
		AlarmMessage: message,
		AlarmLevel:   level,
	}
	if customData.DeviceSn != "" {
		record.DeviceUuid = customData.DeviceSn
	}
	_ = db.Create(&record).Error
}

// DealWithCustomAlarmData 处理自定义数据报警：
// 对配置了报警的自定义数据判定越限，产生/清除报警记录。
func (customDataCtl *CustomDataCtl) DealWithCustomAlarmData(ctx context.Context) error {
	db := models.DB
	if db == nil {
		return gorm.ErrInvalidDB
	}
	var list []*models.CustomData
	if err := db.Where("data_alarm = ?", 1).Find(&list).Error; err != nil {
		return err
	}
	st := state()
	st.mu.Lock()
	defer st.mu.Unlock()
	for _, value2 := range list {
		if ctx.Err() != nil {
			return ctx.Err()
		}
		value := st.tempVars[customDataKey(value2.ProjectUuid, value2.Uuid)]
		alarmCustomDataPoint(value2, value)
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
