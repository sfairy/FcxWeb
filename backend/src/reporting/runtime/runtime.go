// Package runtime —— ISMServer 逆向还原（runtime.go）。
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
func runtimeParameters(params any) map[string]Value {
	out := make(map[string]Value, 8)
	switch value := params.(type) {
	case map[string]any:
		for key, value2 := range value {
			out[strings.TrimSpace(key)] = value2
		}
	case map[string]string:
		for key2, value3 := range value {
			out[strings.TrimSpace(key2)] = value3
		}
	}
	return out
}

// excelColumnName 列号（1 起）→ Excel 列名（1 → A，27 → AA）。
func excelColumnName(col int) string {
	if col < 1 {
		return ""
	}
	name := ""
	for col > 0 {
		col--
		name = string(rune('A'+col%excelColumnBase)) + name
		col /= excelColumnBase
	}
	return name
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
		item := text[i]
		switch {
		case item >= 'a' && item <= 'z', item >= 'A' && item <= 'Z', item == '_', item == '.':
		case item >= '0' && item <= '9':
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
	for _, value := range parts {
		number, err := strconv.Atoi(strings.TrimSpace(value))
		if err != nil || number < 0 {
			return 0, false
		}
		nums = append(nums, number)
	}
	if nums[0] > 23 || nums[1] > 59 || (len(nums) == 3 && nums[2] > 59) {
		return 0, false
	}
	value2 := time.Duration(nums[0])*time.Hour + time.Duration(nums[1])*time.Minute
	if len(nums) == 3 {
		value2 += time.Duration(nums[2]) * time.Second
	}
	return value2, true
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
	if value, ok := parseClock(clock); ok {
		return day.Add(value)
	}
	return day
}

// reportDateValue 取行内日期字段值：支持 time.Time / 字符串 / 时间戳。
func reportDateValue(value Value) time.Time {
	switch value2 := value.(type) {
	case time.Time:
		return value2
	case string:
		return parseTimeAt(value2)
	case int64:
		return parseEpoch(value2)
	case float64:
		return parseEpoch(int64(value2))
	case int:
		return parseEpoch(int64(value2))
	}
	return time.Time{}
}

// dateFieldValue 依次取行的日期字段键，返回首个可解析时间。
func dateFieldValue(row Row, keys ...string) time.Time {
	for _, value := range keys {
		if item, ok := row[value]; ok {
			if value2 := reportDateValue(item); !value2.IsZero() {
				return value2
			}
		}
	}
	return time.Time{}
}

// rowField 按组键取行字段字符串值（缺失返回空串）。
func rowField(row Row, key string) string {
	item, ok := row[key]
	if !ok || item == nil {
		return ""
	}
	return valueToString(item)
}

// valueToString 通用值 → 字符串。
func valueToString(value Value) string {
	switch value2 := value.(type) {
	case nil:
		return ""
	case string:
		return value2
	case bool:
		return strconv.FormatBool(value2)
	case float64:
		return formatNumber(value2)
	case float32:
		return formatNumber(float64(value2))
	case int:
		return strconv.Itoa(value2)
	case int32:
		return strconv.FormatInt(int64(value2), 10)
	case int64:
		return strconv.FormatInt(value2, 10)
	case time.Time:
		return formatQueryTime(value2)
	}
	return fmt.Sprint(value)
}

// formatNumber 数值格式化（整数不带小数点）。
func formatNumber(count float64) string {
	if count == float64(int64(count)) {
		return strconv.FormatInt(int64(count), 10)
	}
	return strconv.FormatFloat(count, 'f', -1, 64)
}

// numericValue 值 → float64（失败 ok=false）。
func numericValue(value Value) (float64, bool) {
	switch value2 := value.(type) {
	case float64:
		return value2, true
	case float32:
		return float64(value2), true
	case int:
		return float64(value2), true
	case int32:
		return float64(value2), true
	case int64:
		return float64(value2), true
	case string:
		number, err := strconv.ParseFloat(strings.TrimSpace(value2), 64)
		return number, err == nil
	case bool:
		if value2 {
			return 1, true
		}
		return 0, true
	}
	return 0, false
}

// stringValue 值 → 字符串（缺失返回空）。
func stringValue(value Value) string { return valueToString(value) }

// firstNonEmpty 返回首个非零值。
func firstNonEmpty(values ...Value) Value {
	for _, value := range values {
		if value != nil {
			if text, ok := value.(string); ok && strings.TrimSpace(text) == "" {
				continue
			}
			return value
		}
	}
	return nil
}

// firstNonEmptyString 依次取键返回首个非空字符串值。
func firstNonEmptyString(row Row, keys ...string) string {
	for _, value := range keys {
		if text := strings.TrimSpace(rowField(row, value)); text != "" {
			return text
		}
	}
	return ""
}

// emptyValue 判断值是否为空（nil / 空串）。
func emptyValue(value Value) bool {
	if value == nil {
		return true
	}
	if text, ok := value.(string); ok && strings.TrimSpace(text) == "" {
		return true
	}
	return false
}

// intOption map 取整型选项。
func intOption(mapping map[string]Value, key string) int {
	if number, err := strconv.Atoi(strings.TrimSpace(valueToString(mapping[key]))); err == nil {
		return number
	}
	switch value := mapping[key].(type) {
	case int:
		return value
	case int64:
		return int(value)
	case float64:
		return int(value)
	}
	return 0
}

// stringOption map 取字符串选项。
func stringOption(mapping map[string]Value, key string) string {
	if text, ok := mapping[key].(string); ok {
		return text
	}
	return ""
}

// stringSliceOption map 取字符串数组选项。
func stringSliceOption(mapping map[string]Value, key string) ([]string, bool) {
	switch value := mapping[key].(type) {
	case []string:
		return value, true
	case []any:
		out := make([]string, 0, len(value))
		for _, item := range value {
			out = append(out, valueToString(item))
		}
		return out, true
	}
	return nil, false
}

// arrayOption map 取数组选项（元素保持原值）。
func arrayOption(mapping map[string]Value, key string) ([]Value, bool) {
	switch value := mapping[key].(type) {
	case []any:
		return value, true
	case []string:
		out := make([]Value, 0, len(value))
		for _, value2 := range value {
			out = append(out, value2)
		}
		return out, true
	}
	return nil, false
}

// numberOption map 取数值选项。
func numberOption(mapping map[string]Value, key string) (float64, bool) {
	if number, err := strconv.ParseFloat(strings.TrimSpace(valueToString(mapping[key])), 64); err == nil && mapping[key] != nil {
		return number, true
	}
	return numericValue(mapping[key])
}

// booleanParameter 布尔参数解析（true/1/yes/on 为真）。
func booleanParameter(value Value) bool {
	switch value2 := value.(type) {
	case bool:
		return value2
	case string:
		switch strings.ToLower(strings.TrimSpace(value2)) {
		case "true", "1", "yes", "on":
			return true
		}
		return false
	case int:
		return value2 != 0
	case float64:
		return value2 != 0
	}
	return false
}

// objectOption map 取子对象选项。
func objectOption(mapping map[string]Value, key string) (map[string]Value, bool) {
	if mapping2, ok := mapping[key].(map[string]Value); ok {
		return mapping2, true
	}
	return nil, false
}

// cloneMap 浅拷贝 map。
func cloneMap(mapping map[string]Value) map[string]Value {
	out := make(map[string]Value, len(mapping))
	for key, value := range mapping {
		out[key] = value
	}
	return out
}

// cloneValue 深拷贝值（仅处理 map/slice 容器，标量原样返回）。
func cloneValue(value Value) Value {
	switch value2 := value.(type) {
	case map[string]any:
		return cloneMap(value2)
	case []any:
		out := make([]any, len(value2))
		for i, item := range value2 {
			out[i] = cloneValue(item)
		}
		return out
	}
	return value
}

// mapOption 兼容别名：等价 objectOption。
func mapOption(mapping map[string]Value, key string) (map[string]Value, bool) {
	return objectOption(mapping, key)
}

// maxInt 取最大值。
func maxInt(count, count2 int) int {
	if count > count2 {
		return count
	}
	return count2
}

// minInt 取最小值。
func minInt(count, count2 int) int {
	if count < count2 {
		return count
	}
	return count2
}

// maxFloat 取最大浮点。
func maxFloat(count, count2 float64) float64 {
	if count > count2 {
		return count
	}
	return count2
}

// maxObjectRow 求对象数组最大行号（row 字段，1 起；无则 0）。
func maxObjectRow(items []Value) int {
	max := 0
	for _, item := range items {
		mapping, ok := item.(map[string]any)
		if !ok {
			continue
		}
		if value := intOption(mapping, "row"); value > max {
			max = value
		}
	}
	return max
}

// maxObjectColumn 求对象数组最大列号（col 字段，1 起；无则 0）。
func maxObjectColumn(items []Value) int {
	max := 0
	for _, item := range items {
		mapping, ok := item.(map[string]any)
		if !ok {
			continue
		}
		if value := intOption(mapping, "col"); value > max {
			max = value
		}
	}
	return max
}

// sortedKeys map 键升序。
func sortedKeys(mapping map[string]Value) []string {
	keys := make([]string, 0, len(mapping))
	for key := range mapping {
		keys = append(keys, key)
	}
	for i := 1; i < len(keys); i++ {
		for value := i; value > 0 && keys[value] < keys[value-1]; value-- {
			keys[value], keys[value-1] = keys[value-1], keys[value]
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
func safeReportName(name string) string {
	var builder strings.Builder
	for _, value := range name {
		switch {
		case value == '/' || value == '\\' || value == ':' || value == '*' || value == '?' || value == '"' || value == '<' || value == '>' || value == '|':
			builder.WriteRune('_')
		case value < 0x20:
		default:
			builder.WriteRune(value)
		}
	}
	out := strings.TrimSpace(builder.String())
	if out == "" {
		return "report"
	}
	return out
}

// safeSheetName sheet 名安全化（Excel 限制 31 字符且禁 []:*?/\）。
func safeSheetName(name string) string {
	out := safeReportName(name)
	for _, value := range "[]:*?/\\" {
		out = strings.ReplaceAll(out, string(rune(value)), "_")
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
		if idx := strings.Index(text, "../"); idx >= 0 {
			text = text[idx+3:]
		} else {
			break
		}
	}
	return text
}

// transformRows 行集变换：按投影字段抽取 + 可选过滤（条件字段=值）。
func transformRows(rows []Row, fields []string, filter map[string]string) []Row {
	out := make([]Row, 0, len(rows))
	for _, row := range rows {
		if !rowsMatchFilter(row, filter) {
			continue
		}
		if len(fields) == 0 {
			out = append(out, row)
			continue
		}
		nr := make(Row, len(fields))
		for _, value := range fields {
			nr[value] = row[value]
		}
		out = append(out, nr)
	}
	return out
}

// rowsMatchFilter 行是否满足过滤条件（空条件恒真）。
func rowsMatchFilter(row Row, filter map[string]string) bool {
	for key, want := range filter {
		if strings.TrimSpace(want) == "" {
			continue
		}
		if strings.TrimSpace(rowField(row, key)) != strings.TrimSpace(want) {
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
func aggregateRows(rows []Row, agg, valueField, timeField string, groupSeconds int) []Row {
	if len(rows) == 0 {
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
		row        Row
	}
	order := make([]string, 0, 16)
	groups := map[string]*acc{}
	for _, row := range rows {
		value := dateFieldValue(row, timeField, "record_time", "time")
		key := reportGroupKey(value, groupSeconds)
		item, ok := groups[key]
		if !ok {
			item = &acc{row: cloneMap(row)}
			item.start, item.end = value, value
			groups[key] = item
			order = append(order, key)
		}
		item.count++
		if !value.IsZero() {
			if item.start.IsZero() || value.Before(item.start) {
				item.start = value
			}
			if item.end.IsZero() || value.After(item.end) {
				item.end = value
			}
		}
		if value2, ok := numericValue(row[valueField]); ok {
			if !item.hasNum {
				item.min, item.max, item.first, item.sum = value2, value2, value2, value2
				item.hasNum = true
			} else {
				if value2 < item.min {
					item.min = value2
				}
				if value2 > item.max {
					item.max = value2
				}
				if item.count == 2 {
					item.last = value2
				}
				item.sum += value2
			}
		}
	}
	out := make([]Row, 0, len(order))
	for _, key := range order {
		item2 := groups[key]
		nr := cloneMap(item2.row)
		nr["group_key"] = key
		nr[valueField+"_count"] = item2.count
		if !item2.hasNum {
			out = append(out, nr)
			continue
		}
		switch strings.ToLower(strings.TrimSpace(agg)) {
		case "min":
			nr[valueField] = item2.min
		case "max":
			nr[valueField] = item2.max
		case "avg":
			nr[valueField] = item2.sum / float64(item2.count)
		case "sum":
			nr[valueField] = item2.sum
		case "count":
			nr[valueField] = item2.count
		case "last":
			nr[valueField] = item2.last
		default: // first
			nr[valueField] = item2.first
		}
		if !item2.start.IsZero() {
			nr["record_time"] = formatQueryTime(item2.start)
		}
		out = append(out, nr)
	}
	return out
}

// SampleHistoryRows 历史行降采样：mode=interval 按 group_seconds 分窗取均值，
// mode=extract 每 step 行抽取一行；其余原样返回。
func SampleHistoryRows(rows []Row, mode string, groupSeconds, step int, valueField string) []Row {
	mode = strings.ToLower(strings.TrimSpace(mode))
	if len(rows) == 0 {
		return nil
	}
	switch mode {
	case "interval":
		if groupSeconds < 1 {
			groupSeconds = 60
		}
		return aggregateRows(rows, "avg", firstNonEmptyField(rows, valueField), "record_time", groupSeconds)
	case "extract":
		if step < 1 {
			step = 1
		}
		out := make([]Row, 0, len(rows)/step+1)
		for i, row := range rows {
			if i%step == 0 {
				out = append(out, row)
			}
		}
		return out
	default:
		out := make([]Row, len(rows))
		copy(out, rows)
		return out
	}
}

// firstNonEmptyField 返回首个含数值的字段名（缺省 value）。
func firstNonEmptyField(rows []Row, prefer string) string {
	if prefer != "" {
		for _, row := range rows {
			if _, ok := numericValue(row[prefer]); ok {
				return prefer
			}
		}
		return prefer
	}
	for _, row := range rows {
		for _, value := range []string{"data_value", "value"} {
			if _, ok := numericValue(row[value]); ok {
				return value
			}
		}
	}
	return "value"
}
