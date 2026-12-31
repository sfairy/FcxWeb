// Package runtime —— ISMServer 逆向还原（Runtime.go）。
//
// 运行时公共层：值模型（Value）、Excel 列名换算、时间解析、选项读取、
// 行集变换（transformRows / SampleHistoryRows / aggregateRows）。
package runtime

import (
	"fmt"
	"strconv"
	"strings"
	"time"
)

// Value 报表单元格/字段通用值（nil 表示空）。
type Value = any

// Row 通用数据行（列名 → 值）。
type Row = map[string]Value

// Excel 列基数（A=1 起）。
const excelColumnBase = 26

// runtimeParameters 归一化运行时参数 map（模板执行入口的参数字典）。
// 支持 map[string]any / map[string]string 透传，其余返回空 map。
func runtimeParameters(requestParams any) map[string]Value {
	out := make(map[string]Value, 8)
	switch parametersValue := requestParams.(type) {
	case map[string]any:
		for parametersKey, currentParametersValue := range parametersValue {
			out[strings.TrimSpace(parametersKey)] = currentParametersValue
		}
	case map[string]string:
		for currentParametersKey, previousParametersValue := range parametersValue {
			out[strings.TrimSpace(currentParametersKey)] = previousParametersValue
		}
	}
	return out
}

// excelColumnName 列号（1 起）→ Excel 列名（1 → A，27 → AA）。
func excelColumnName(col int) string {
	if col < 1 {
		return ""
	}
	columnName := ""
	for col > 0 {
		col--
		columnName = string(rune('A'+col%excelColumnBase)) + columnName
		col /= excelColumnBase
	}
	return columnName
}

// isCellReference 判断字符串是否形如单元格引用（A1 / AB12，可带 $）。
func isCellReference(text string) bool {
	text = strings.TrimSpace(text)
	if text == "" {
		return false
	}
	i := 0
	if text[0] == '$' {
		i = 1
	}
	letters := 0
	for i < len(text) && ((text[i] >= 'A' && text[i] <= 'Z') || (text[i] >= 'a' && text[i] <= 'z')) {
		i++
		letters++
	}
	if letters == 0 || letters > 3 {
		return false
	}
	if i < len(text) && text[i] == '$' {
		i++
	}
	digits := 0
	for i < len(text) && text[i] >= '0' && text[i] <= '9' {
		i++
		digits++
	}
	return digits > 0 && i == len(text)
}

// bindingAddress 从 "{field}" / "{{field}}" 绑定串提取字段名；非绑定返回空。
func bindingAddress(text string) string {
	text = strings.TrimSpace(text)
	text = strings.TrimPrefix(text, "{{")
	text = strings.TrimSuffix(text, "}}")
	text = strings.TrimPrefix(text, "{")
	text = strings.TrimSuffix(text, "}")
	text = strings.TrimSpace(text)
	if text == "" || text == strings.TrimSpace(strings.TrimPrefix("{{"+text+"}}", "{{"+text+"}}")) && !isIdentifier(text) {
		if !isIdentifier(text) {
			return ""
		}
	}
	if isIdentifier(text) {
		return text
	}
	return ""
}

// isIdentifier 判断是否为合法标识符（字母/下划线开头，允许数字与点号路径）。
func isIdentifier(text string) bool {
	if text == "" {
		return false
	}
	for i := 0; i < len(text); i++ {
		identifierItem := text[i]
		switch {
		case identifierItem >= 'a' && identifierItem <= 'z', identifierItem >= 'A' && identifierItem <= 'Z', identifierItem == '_', identifierItem == '.':
		case identifierItem >= '0' && identifierItem <= '9':
			if i == 0 {
				return false
			}
		default:
			return false
		}
	}
	return true
}

// formatQueryTime 格式化查询时间为 "2006-01-02 15:04:05"。
func formatQueryTime(timestamp time.Time) string {
	if timestamp.IsZero() {
		return ""
	}
	return timestamp.Format("2006-01-02 15:04:05")
}

// parseClock 解析 "HH:MM" / "HH:MM:SS" 时钟串为当日偏移。
func parseClock(text string) (time.Duration, bool) {
	text = strings.TrimSpace(text)
	parts := strings.Split(text, ":")
	if len(parts) != 2 && len(parts) != 3 {
		return 0, false
	}
	nums := make([]int, 0, 3)
	for _, clockValue := range parts {
		number, err := strconv.Atoi(strings.TrimSpace(clockValue))
		if err != nil || number < 0 {
			return 0, false
		}
		nums = append(nums, number)
	}
	if nums[0] > 23 || nums[1] > 59 || (len(nums) == 3 && nums[2] > 59) {
		return 0, false
	}
	currentClockValue := time.Duration(nums[0])*time.Hour + time.Duration(nums[1])*time.Minute
	if len(nums) == 3 {
		currentClockValue += time.Duration(nums[2]) * time.Second
	}
	return currentClockValue, true
}

// parseTimeAt 解析时间字符串（RFC3339 / "2006-01-02 15:04:05" / "2006-01-02" / 时间戳）。
func parseTimeAt(text string) time.Time {
	text = strings.TrimSpace(text)
	if text == "" {
		return time.Time{}
	}
	for _, layout := range []string{time.RFC3339, "2006-01-02 15:04:05", "2006-01-02"} {
		if timestamp, err := time.ParseInLocation(layout, text, time.Local); err == nil {
			return timestamp
		}
	}
	if number, err := strconv.ParseInt(text, 10, 64); err == nil {
		return parseEpoch(number)
	}
	return time.Time{}
}

// parseEpoch 秒/毫秒时间戳 → 本地时间。
func parseEpoch(count int64) time.Time {
	if count <= 0 {
		return time.Time{}
	}
	if count > 1e12 {
		return time.UnixMilli(count)
	}
	return time.Unix(count, 0)
}

// parseReportDate 解析报表日期（仅日期语义）。
func parseReportDate(text string) time.Time {
	text = strings.TrimSpace(text)
	if text == "" {
		return time.Time{}
	}
	if timestamp, err := time.ParseInLocation("2006-01-02", text, time.Local); err == nil {
		return timestamp
	}
	return parseTimeAt(text)
}

// parseReportDateAt 解析报表日期并附加当日时刻 clock（"HH:MM:SS"）。
func parseReportDateAt(dateStr, clock string) time.Time {
	day := parseReportDate(dateStr)
	if day.IsZero() {
		return time.Time{}
	}
	if clock == "" {
		return day
	}
	if dateValue, ok := parseClock(clock); ok {
		return day.Add(dateValue)
	}
	return day
}

// reportDateValue 取行内日期字段值：支持 time.Time / 字符串 / 时间戳。
func reportDateValue(inputValue Value) time.Time {
	switch dateValue := inputValue.(type) {
	case time.Time:
		return dateValue
	case string:
		return parseTimeAt(dateValue)
	case int64:
		return parseEpoch(dateValue)
	case float64:
		return parseEpoch(int64(dateValue))
	case int:
		return parseEpoch(int64(dateValue))
	}
	return time.Time{}
}

// dateFieldValue 依次取行的日期字段键，返回首个可解析时间。
func dateFieldValue(databaseRow Row, keys ...string) time.Time {
	for _, fieldValue := range keys {
		if fieldItem, ok := databaseRow[fieldValue]; ok {
			if currentFieldValue := reportDateValue(fieldItem); !currentFieldValue.IsZero() {
				return currentFieldValue
			}
		}
	}
	return time.Time{}
}

// rowField 按组键取行字段字符串值（缺失返回空串）。
func rowField(databaseRow Row, lookupKey string) string {
	fieldItem, ok := databaseRow[lookupKey]
	if !ok || fieldItem == nil {
		return ""
	}
	return valueToString(fieldItem)
}

// valueToString 通用值 → 字符串。
func valueToString(inputValue Value) string {
	switch valueItem := inputValue.(type) {
	case nil:
		return ""
	case string:
		return valueItem
	case bool:
		return strconv.FormatBool(valueItem)
	case float64:
		return formatNumber(valueItem)
	case float32:
		return formatNumber(float64(valueItem))
	case int:
		return strconv.Itoa(valueItem)
	case int32:
		return strconv.FormatInt(int64(valueItem), 10)
	case int64:
		return strconv.FormatInt(valueItem, 10)
	case time.Time:
		return formatQueryTime(valueItem)
	}
	return fmt.Sprint(inputValue)
}

// formatNumber 数值格式化（整数不带小数点）。
func formatNumber(count float64) string {
	if count == float64(int64(count)) {
		return strconv.FormatInt(int64(count), 10)
	}
	return strconv.FormatFloat(count, 'f', -1, 64)
}

// numericValue 值 → float64（失败 ok=false）。
func numericValue(inputValue Value) (float64, bool) {
	switch currentNumericValue := inputValue.(type) {
	case float64:
		return currentNumericValue, true
	case float32:
		return float64(currentNumericValue), true
	case int:
		return float64(currentNumericValue), true
	case int32:
		return float64(currentNumericValue), true
	case int64:
		return float64(currentNumericValue), true
	case string:
		number, err := strconv.ParseFloat(strings.TrimSpace(currentNumericValue), 64)
		return number, err == nil
	case bool:
		if currentNumericValue {
			return 1, true
		}
		return 0, true
	}
	return 0, false
}

// stringValue 值 → 字符串（缺失返回空）。
func stringValue(inputValue Value) string { return valueToString(inputValue) }

// firstNonEmpty 返回首个非零值。
func firstNonEmpty(values ...Value) Value {
	for _, currentEmptyValue := range values {
		if currentEmptyValue != nil {
			if text, ok := currentEmptyValue.(string); ok && strings.TrimSpace(text) == "" {
				continue
			}
			return currentEmptyValue
		}
	}
	return nil
}

// firstNonEmptyString 依次取键返回首个非空字符串值。
func firstNonEmptyString(databaseRow Row, keys ...string) string {
	for _, currentEmptyValue := range keys {
		if text := strings.TrimSpace(rowField(databaseRow, currentEmptyValue)); text != "" {
			return text
		}
	}
	return ""
}

// emptyValue 判断值是否为空（nil / 空串）。
func emptyValue(inputValue Value) bool {
	if inputValue == nil {
		return true
	}
	if text, ok := inputValue.(string); ok && strings.TrimSpace(text) == "" {
		return true
	}
	return false
}

// intOption map 取整型选项。
func intOption(mapping map[string]Value, lookupKey string) int {
	if number, err := strconv.Atoi(strings.TrimSpace(valueToString(mapping[lookupKey]))); err == nil {
		return number
	}
	switch optionValue := mapping[lookupKey].(type) {
	case int:
		return optionValue
	case int64:
		return int(optionValue)
	case float64:
		return int(optionValue)
	}
	return 0
}

// stringOption map 取字符串选项。
func stringOption(mapping map[string]Value, lookupKey string) string {
	if text, ok := mapping[lookupKey].(string); ok {
		return text
	}
	return ""
}

// stringSliceOption map 取字符串数组选项。
func stringSliceOption(mapping map[string]Value, lookupKey string) ([]string, bool) {
	switch optionValue := mapping[lookupKey].(type) {
	case []string:
		return optionValue, true
	case []any:
		out := make([]string, 0, len(optionValue))
		for _, optionItem := range optionValue {
			out = append(out, valueToString(optionItem))
		}
		return out, true
	}
	return nil, false
}

// arrayOption map 取数组选项（元素保持原值）。
func arrayOption(mapping map[string]Value, lookupKey string) ([]Value, bool) {
	switch optionValue := mapping[lookupKey].(type) {
	case []any:
		return optionValue, true
	case []string:
		out := make([]Value, 0, len(optionValue))
		for _, currentOptionValue := range optionValue {
			out = append(out, currentOptionValue)
		}
		return out, true
	}
	return nil, false
}

// numberOption map 取数值选项。
func numberOption(mapping map[string]Value, lookupKey string) (float64, bool) {
	if number, err := strconv.ParseFloat(strings.TrimSpace(valueToString(mapping[lookupKey])), 64); err == nil && mapping[lookupKey] != nil {
		return number, true
	}
	return numericValue(mapping[lookupKey])
}

// booleanParameter 布尔参数解析（true/1/yes/on 为真）。
func booleanParameter(inputValue Value) bool {
	switch parameterValue := inputValue.(type) {
	case bool:
		return parameterValue
	case string:
		switch strings.ToLower(strings.TrimSpace(parameterValue)) {
		case "true", "1", "yes", "on":
			return true
		}
		return false
	case int:
		return parameterValue != 0
	case float64:
		return parameterValue != 0
	}
	return false
}

// objectOption map 取子对象选项。
func objectOption(mapping map[string]Value, lookupKey string) (map[string]Value, bool) {
	if currentMapping, ok := mapping[lookupKey].(map[string]Value); ok {
		return currentMapping, true
	}
	return nil, false
}

// cloneMap 浅拷贝 map。
func cloneMap(mapping map[string]Value) map[string]Value {
	out := make(map[string]Value, len(mapping))
	for mapKey, mapValue := range mapping {
		out[mapKey] = mapValue
	}
	return out
}

// cloneValue 深拷贝值（仅处理 map/slice 容器，标量原样返回）。
func cloneValue(inputValue Value) Value {
	switch currentCloneValue := inputValue.(type) {
	case map[string]any:
		return cloneMap(currentCloneValue)
	case []any:
		out := make([]any, len(currentCloneValue))
		for i, cloneItem := range currentCloneValue {
			out[i] = cloneValue(cloneItem)
		}
		return out
	}
	return inputValue
}

// mapOption 兼容别名：等价 objectOption。
func mapOption(mapping map[string]Value, lookupKey string) (map[string]Value, bool) {
	return objectOption(mapping, lookupKey)
}

// maxInt 取最大值。
func maxInt(count, currentCount int) int {
	if count > currentCount {
		return count
	}
	return currentCount
}

// minInt 取最小值。
func minInt(count, currentCount int) int {
	if count < currentCount {
		return count
	}
	return currentCount
}

// maxFloat 取最大浮点。
func maxFloat(count, currentCount float64) float64 {
	if count > currentCount {
		return count
	}
	return currentCount
}

// maxObjectRow 求对象数组最大行号（row 字段，1 起；无则 0）。
func maxObjectRow(valueList []Value) int {
	max := 0
	for _, objectItem := range valueList {
		mapping, ok := objectItem.(map[string]any)
		if !ok {
			continue
		}
		if limitCount := intOption(mapping, "row"); limitCount > max {
			max = limitCount
		}
	}
	return max
}

// maxObjectColumn 求对象数组最大列号（col 字段，1 起；无则 0）。
func maxObjectColumn(valueList []Value) int {
	max := 0
	for _, columnItem := range valueList {
		mapping, ok := columnItem.(map[string]any)
		if !ok {
			continue
		}
		if limitCount := intOption(mapping, "col"); limitCount > max {
			max = limitCount
		}
	}
	return max
}

// sortedKeys map 键升序。
func sortedKeys(mapping map[string]Value) []string {
	keys := make([]string, 0, len(mapping))
	for sortedKey := range mapping {
		keys = append(keys, sortedKey)
	}
	for i := 1; i < len(keys); i++ {
		for sortedValue := i; sortedValue > 0 && keys[sortedValue] < keys[sortedValue-1]; sortedValue-- {
			keys[sortedValue], keys[sortedValue-1] = keys[sortedValue-1], keys[sortedValue]
		}
	}
	return keys
}

// normalizeFormat 输出格式归一化（大小写无关，缺省 csv）。
func normalizeFormat(text string) string {
	text = strings.ToLower(strings.TrimSpace(text))
	switch text {
	case "xlsx", "excel":
		return "xlsx"
	case "pdf":
		return "pdf"
	case "html":
		return "html"
	case "", "csv":
		return "csv"
	}
	return text
}

// safeReportName 报表名安全化：去除路径分隔符与控制字符。
func safeReportName(itemName string) string {
	var builder strings.Builder
	for _, reportValue := range itemName {
		switch {
		case reportValue == '/' || reportValue == '\\' || reportValue == ':' || reportValue == '*' || reportValue == '?' || reportValue == '"' || reportValue == '<' || reportValue == '>' || reportValue == '|':
			builder.WriteRune('_')
		case reportValue < 0x20:
		default:
			builder.WriteRune(reportValue)
		}
	}
	out := strings.TrimSpace(builder.String())
	if out == "" {
		return "report"
	}
	return out
}

// safeSheetName sheet 名安全化（Excel 限制 31 字符且禁 []:*?/\）。
func safeSheetName(itemName string) string {
	out := safeReportName(itemName)
	for _, sheetValue := range "[]:*?/\\" {
		out = strings.ReplaceAll(out, string(rune(sheetValue)), "_")
	}
	if len(out) > 31 {
		out = out[:31]
	}
	if out == "" {
		return "Sheet1"
	}
	return out
}

// safeProjectPath 项目路径安全化：清理 ".." 与绝对路径前缀。
func safeProjectPath(text string) string {
	text = strings.ReplaceAll(text, "\\", "/")
	for strings.Contains(text, "../") || strings.HasPrefix(text, "/") {
		text = strings.TrimPrefix(text, "/")
		if pathIndex := strings.Index(text, "../"); pathIndex >= 0 {
			text = text[pathIndex+3:]
		} else {
			break
		}
	}
	return text
}

// transformRows 行集变换：按投影字段抽取 + 可选过滤（条件字段=值）。
func transformRows(currentQueryRows []Row, fields []string, filter map[string]string) []Row {
	out := make([]Row, 0, len(currentQueryRows))
	for _, transformRow := range currentQueryRows {
		if !rowsMatchFilter(transformRow, filter) {
			continue
		}
		if len(fields) == 0 {
			out = append(out, transformRow)
			continue
		}
		nr := make(Row, len(fields))
		for _, transformValue := range fields {
			nr[transformValue] = transformRow[transformValue]
		}
		out = append(out, nr)
	}
	return out
}

// rowsMatchFilter 行是否满足过滤条件（空条件恒真）。
func rowsMatchFilter(databaseRow Row, filter map[string]string) bool {
	for filterKey, want := range filter {
		if strings.TrimSpace(want) == "" {
			continue
		}
		if strings.TrimSpace(rowField(databaseRow, filterKey)) != strings.TrimSpace(want) {
			return false
		}
	}
	return true
}

// reportGroupKey 按 group_size（秒）计算行时间窗键（"2006-01-02 15:04" 粒度对齐）。
func reportGroupKey(timestamp time.Time, groupSeconds int) string {
	if timestamp.IsZero() {
		return ""
	}
	if groupSeconds <= 0 {
		return formatQueryTime(timestamp)
	}
	epoch := timestamp.Unix()
	bucket := epoch - epoch%int64(groupSeconds)
	return time.Unix(bucket, 0).Format("2006-01-02 15:04:05")
}

// aggregateRows 按时间窗聚合行集：value 字段做 min/max/avg/sum/count/first/last。
func aggregateRows(currentQueryRows []Row, agg, valueField, timeField string, groupSeconds int) []Row {
	if len(currentQueryRows) == 0 {
		return nil
	}
	type acc struct {
		count      int
		sum        float64
		min, max   float64
		first      float64
		last       float64
		hasNum     bool
		start, end time.Time
		accRow     Row
	}
	order := make([]string, 0, 16)
	groups := map[string]*acc{}
	for _, aggregateRow := range currentQueryRows {
		aggregateValue := dateFieldValue(aggregateRow, timeField, "record_time", "time")
		aggregateKey := reportGroupKey(aggregateValue, groupSeconds)
		aggregateItem, ok := groups[aggregateKey]
		if !ok {
			aggregateItem = &acc{accRow: cloneMap(aggregateRow)}
			aggregateItem.start, aggregateItem.end = aggregateValue, aggregateValue
			groups[aggregateKey] = aggregateItem
			order = append(order, aggregateKey)
		}
		aggregateItem.count++
		if !aggregateValue.IsZero() {
			if aggregateItem.start.IsZero() || aggregateValue.Before(aggregateItem.start) {
				aggregateItem.start = aggregateValue
			}
			if aggregateItem.end.IsZero() || aggregateValue.After(aggregateItem.end) {
				aggregateItem.end = aggregateValue
			}
		}
		if currentAggregateValue, ok := numericValue(aggregateRow[valueField]); ok {
			if !aggregateItem.hasNum {
				aggregateItem.min, aggregateItem.max, aggregateItem.first, aggregateItem.sum = currentAggregateValue, currentAggregateValue, currentAggregateValue, currentAggregateValue
				aggregateItem.hasNum = true
			} else {
				if currentAggregateValue < aggregateItem.min {
					aggregateItem.min = currentAggregateValue
				}
				if currentAggregateValue > aggregateItem.max {
					aggregateItem.max = currentAggregateValue
				}
				if aggregateItem.count == 2 {
					aggregateItem.last = currentAggregateValue
				}
				aggregateItem.sum += currentAggregateValue
			}
		}
	}
	out := make([]Row, 0, len(order))
	for _, currentAggregateKey := range order {
		currentAggregateItem := groups[currentAggregateKey]
		nr := cloneMap(currentAggregateItem.accRow)
		nr["group_key"] = currentAggregateKey
		nr[valueField+"_count"] = currentAggregateItem.count
		if !currentAggregateItem.hasNum {
			out = append(out, nr)
			continue
		}
		switch strings.ToLower(strings.TrimSpace(agg)) {
		case "min":
			nr[valueField] = currentAggregateItem.min
		case "max":
			nr[valueField] = currentAggregateItem.max
		case "avg":
			nr[valueField] = currentAggregateItem.sum / float64(currentAggregateItem.count)
		case "sum":
			nr[valueField] = currentAggregateItem.sum
		case "count":
			nr[valueField] = currentAggregateItem.count
		case "last":
			nr[valueField] = currentAggregateItem.last
		default: // first
			nr[valueField] = currentAggregateItem.first
		}
		if !currentAggregateItem.start.IsZero() {
			nr["record_time"] = formatQueryTime(currentAggregateItem.start)
		}
		out = append(out, nr)
	}
	return out
}

// SampleHistoryRows 历史行降采样：mode=interval 按 group_seconds 分窗取均值，
// mode=extract 每 step 行抽取一行；其余原样返回。
func SampleHistoryRows(currentQueryRows []Row, mode string, groupSeconds, step int, valueField string) []Row {
	mode = strings.ToLower(strings.TrimSpace(mode))
	if len(currentQueryRows) == 0 {
		return nil
	}
	switch mode {
	case "interval":
		if groupSeconds < 1 {
			groupSeconds = 60
		}
		return aggregateRows(currentQueryRows, "avg", firstNonEmptyField(currentQueryRows, valueField), "record_time", groupSeconds)
	case "extract":
		if step < 1 {
			step = 1
		}
		out := make([]Row, 0, len(currentQueryRows)/step+1)
		for i, historyRow := range currentQueryRows {
			if i%step == 0 {
				out = append(out, historyRow)
			}
		}
		return out
	default:
		out := make([]Row, len(currentQueryRows))
		copy(out, currentQueryRows)
		return out
	}
}

// firstNonEmptyField 返回首个含数值的字段名（缺省 value）。
func firstNonEmptyField(currentQueryRows []Row, prefer string) string {
	if prefer != "" {
		for _, fieldRow := range currentQueryRows {
			if _, ok := numericValue(fieldRow[prefer]); ok {
				return prefer
			}
		}
		return prefer
	}
	for _, currentFieldRow := range currentQueryRows {
		for _, textValue := range []string{"data_value", "value"} {
			if _, ok := numericValue(currentFieldRow[textValue]); ok {
				return textValue
			}
		}
	}
	return "value"
}
