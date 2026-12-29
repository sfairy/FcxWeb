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
	switch m := params.(type) {
	case map[string]any:
		for k, v := range m {
			out[strings.TrimSpace(k)] = v
		}
	case map[string]string:
		for k, v := range m {
			out[strings.TrimSpace(k)] = v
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
func isCellReference(s string) bool {
	s = strings.TrimSpace(s)
	if s == "" {
		return false
	}
	i := 0
	if s[0] == '$' {
		i = 1
	}
	letters := 0
	for i < len(s) && ((s[i] >= 'A' && s[i] <= 'Z') || (s[i] >= 'a' && s[i] <= 'z')) {
		i++
		letters++
	}
	if letters == 0 || letters > 3 {
		return false
	}
	if i < len(s) && s[i] == '$' {
		i++
	}
	digits := 0
	for i < len(s) && s[i] >= '0' && s[i] <= '9' {
		i++
		digits++
	}
	return digits > 0 && i == len(s)
}

// bindingAddress 从 "{field}" / "{{field}}" 绑定串提取字段名；非绑定返回空。
func bindingAddress(s string) string {
	s = strings.TrimSpace(s)
	s = strings.TrimPrefix(s, "{{")
	s = strings.TrimSuffix(s, "}}")
	s = strings.TrimPrefix(s, "{")
	s = strings.TrimSuffix(s, "}")
	s = strings.TrimSpace(s)
	if s == "" || s == strings.TrimSpace(strings.TrimPrefix("{{"+s+"}}", "{{"+s+"}}")) && !isIdentifier(s) {
		if !isIdentifier(s) {
			return ""
		}
	}
	if isIdentifier(s) {
		return s
	}
	return ""
}

// isIdentifier 判断是否为合法标识符（字母/下划线开头，允许数字与点号路径）。
func isIdentifier(s string) bool {
	if s == "" {
		return false
	}
	for i := 0; i < len(s); i++ {
		c := s[i]
		switch {
		case c >= 'a' && c <= 'z', c >= 'A' && c <= 'Z', c == '_', c == '.':
		case c >= '0' && c <= '9':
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
func formatQueryTime(t time.Time) string {
	if t.IsZero() {
		return ""
	}
	return t.Format("2006-01-02 15:04:05")
}

// parseClock 解析 "HH:MM" / "HH:MM:SS" 时钟串为当日偏移。
func parseClock(s string) (time.Duration, bool) {
	s = strings.TrimSpace(s)
	parts := strings.Split(s, ":")
	if len(parts) != 2 && len(parts) != 3 {
		return 0, false
	}
	nums := make([]int, 0, 3)
	for _, p := range parts {
		n, err := strconv.Atoi(strings.TrimSpace(p))
		if err != nil || n < 0 {
			return 0, false
		}
		nums = append(nums, n)
	}
	if nums[0] > 23 || nums[1] > 59 || (len(nums) == 3 && nums[2] > 59) {
		return 0, false
	}
	d := time.Duration(nums[0])*time.Hour + time.Duration(nums[1])*time.Minute
	if len(nums) == 3 {
		d += time.Duration(nums[2]) * time.Second
	}
	return d, true
}

// parseTimeAt 解析时间字符串（RFC3339 / "2006-01-02 15:04:05" / "2006-01-02" / 时间戳）。
func parseTimeAt(s string) time.Time {
	s = strings.TrimSpace(s)
	if s == "" {
		return time.Time{}
	}
	for _, layout := range []string{time.RFC3339, "2006-01-02 15:04:05", "2006-01-02"} {
		if t, err := time.ParseInLocation(layout, s, time.Local); err == nil {
			return t
		}
	}
	if n, err := strconv.ParseInt(s, 10, 64); err == nil {
		return parseEpoch(n)
	}
	return time.Time{}
}

// parseEpoch 秒/毫秒时间戳 → 本地时间。
func parseEpoch(n int64) time.Time {
	if n <= 0 {
		return time.Time{}
	}
	if n > 1e12 {
		return time.UnixMilli(n)
	}
	return time.Unix(n, 0)
}

// parseReportDate 解析报表日期（仅日期语义）。
func parseReportDate(s string) time.Time {
	s = strings.TrimSpace(s)
	if s == "" {
		return time.Time{}
	}
	if t, err := time.ParseInLocation("2006-01-02", s, time.Local); err == nil {
		return t
	}
	return parseTimeAt(s)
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
	if d, ok := parseClock(clock); ok {
		return day.Add(d)
	}
	return day
}

// reportDateValue 取行内日期字段值：支持 time.Time / 字符串 / 时间戳。
func reportDateValue(v Value) time.Time {
	switch t := v.(type) {
	case time.Time:
		return t
	case string:
		return parseTimeAt(t)
	case int64:
		return parseEpoch(t)
	case float64:
		return parseEpoch(int64(t))
	case int:
		return parseEpoch(int64(t))
	}
	return time.Time{}
}

// dateFieldValue 依次取行的日期字段键，返回首个可解析时间。
func dateFieldValue(row Row, keys ...string) time.Time {
	for _, k := range keys {
		if v, ok := row[k]; ok {
			if t := reportDateValue(v); !t.IsZero() {
				return t
			}
		}
	}
	return time.Time{}
}

// rowField 按组键取行字段字符串值（缺失返回空串）。
func rowField(row Row, key string) string {
	v, ok := row[key]
	if !ok || v == nil {
		return ""
	}
	return valueToString(v)
}

// valueToString 通用值 → 字符串。
func valueToString(v Value) string {
	switch t := v.(type) {
	case nil:
		return ""
	case string:
		return t
	case bool:
		return strconv.FormatBool(t)
	case float64:
		return formatNumber(t)
	case float32:
		return formatNumber(float64(t))
	case int:
		return strconv.Itoa(t)
	case int32:
		return strconv.FormatInt(int64(t), 10)
	case int64:
		return strconv.FormatInt(t, 10)
	case time.Time:
		return formatQueryTime(t)
	}
	return fmt.Sprint(v)
}

// formatNumber 数值格式化（整数不带小数点）。
func formatNumber(f float64) string {
	if f == float64(int64(f)) {
		return strconv.FormatInt(int64(f), 10)
	}
	return strconv.FormatFloat(f, 'f', -1, 64)
}

// numericValue 值 → float64（失败 ok=false）。
func numericValue(v Value) (float64, bool) {
	switch t := v.(type) {
	case float64:
		return t, true
	case float32:
		return float64(t), true
	case int:
		return float64(t), true
	case int32:
		return float64(t), true
	case int64:
		return float64(t), true
	case string:
		f, err := strconv.ParseFloat(strings.TrimSpace(t), 64)
		return f, err == nil
	case bool:
		if t {
			return 1, true
		}
		return 0, true
	}
	return 0, false
}

// stringValue 值 → 字符串（缺失返回空）。
func stringValue(v Value) string { return valueToString(v) }

// firstNonEmpty 返回首个非零值。
func firstNonEmpty(values ...Value) Value {
	for _, v := range values {
		if v != nil {
			if s, ok := v.(string); ok && strings.TrimSpace(s) == "" {
				continue
			}
			return v
		}
	}
	return nil
}

// firstNonEmptyString 依次取键返回首个非空字符串值。
func firstNonEmptyString(row Row, keys ...string) string {
	for _, k := range keys {
		if s := strings.TrimSpace(rowField(row, k)); s != "" {
			return s
		}
	}
	return ""
}

// emptyValue 判断值是否为空（nil / 空串）。
func emptyValue(v Value) bool {
	if v == nil {
		return true
	}
	if s, ok := v.(string); ok && strings.TrimSpace(s) == "" {
		return true
	}
	return false
}

// intOption map 取整型选项。
func intOption(m map[string]Value, key string) int {
	if n, err := strconv.Atoi(strings.TrimSpace(valueToString(m[key]))); err == nil {
		return n
	}
	switch t := m[key].(type) {
	case int:
		return t
	case int64:
		return int(t)
	case float64:
		return int(t)
	}
	return 0
}

// stringOption map 取字符串选项。
func stringOption(m map[string]Value, key string) string {
	if s, ok := m[key].(string); ok {
		return s
	}
	return ""
}

// stringSliceOption map 取字符串数组选项。
func stringSliceOption(m map[string]Value, key string) ([]string, bool) {
	switch t := m[key].(type) {
	case []string:
		return t, true
	case []any:
		out := make([]string, 0, len(t))
		for _, item := range t {
			out = append(out, valueToString(item))
		}
		return out, true
	}
	return nil, false
}

// arrayOption map 取数组选项（元素保持原值）。
func arrayOption(m map[string]Value, key string) ([]Value, bool) {
	switch t := m[key].(type) {
	case []any:
		return t, true
	case []string:
		out := make([]Value, 0, len(t))
		for _, s := range t {
			out = append(out, s)
		}
		return out, true
	}
	return nil, false
}

// numberOption map 取数值选项。
func numberOption(m map[string]Value, key string) (float64, bool) {
	if f, err := strconv.ParseFloat(strings.TrimSpace(valueToString(m[key])), 64); err == nil && m[key] != nil {
		return f, true
	}
	return numericValue(m[key])
}

// booleanParameter 布尔参数解析（true/1/yes/on 为真）。
func booleanParameter(v Value) bool {
	switch t := v.(type) {
	case bool:
		return t
	case string:
		switch strings.ToLower(strings.TrimSpace(t)) {
		case "true", "1", "yes", "on":
			return true
		}
		return false
	case int:
		return t != 0
	case float64:
		return t != 0
	}
	return false
}

// objectOption map 取子对象选项。
func objectOption(m map[string]Value, key string) (map[string]Value, bool) {
	if t, ok := m[key].(map[string]Value); ok {
		return t, true
	}
	return nil, false
}

// cloneMap 浅拷贝 map。
func cloneMap(m map[string]Value) map[string]Value {
	out := make(map[string]Value, len(m))
	for k, v := range m {
		out[k] = v
	}
	return out
}

// cloneValue 深拷贝值（仅处理 map/slice 容器，标量原样返回）。
func cloneValue(v Value) Value {
	switch t := v.(type) {
	case map[string]any:
		return cloneMap(t)
	case []any:
		out := make([]any, len(t))
		for i, item := range t {
			out[i] = cloneValue(item)
		}
		return out
	}
	return v
}

// mapOption 兼容别名：等价 objectOption。
func mapOption(m map[string]Value, key string) (map[string]Value, bool) {
	return objectOption(m, key)
}

// maxInt 取最大值。
func maxInt(a, b int) int {
	if a > b {
		return a
	}
	return b
}

// minInt 取最小值。
func minInt(a, b int) int {
	if a < b {
		return a
	}
	return b
}

// maxFloat 取最大浮点。
func maxFloat(a, b float64) float64 {
	if a > b {
		return a
	}
	return b
}

// maxObjectRow 求对象数组最大行号（row 字段，1 起；无则 0）。
func maxObjectRow(items []Value) int {
	max := 0
	for _, item := range items {
		m, ok := item.(map[string]any)
		if !ok {
			continue
		}
		if n := intOption(m, "row"); n > max {
			max = n
		}
	}
	return max
}

// maxObjectColumn 求对象数组最大列号（col 字段，1 起；无则 0）。
func maxObjectColumn(items []Value) int {
	max := 0
	for _, item := range items {
		m, ok := item.(map[string]any)
		if !ok {
			continue
		}
		if n := intOption(m, "col"); n > max {
			max = n
		}
	}
	return max
}

// sortedKeys map 键升序。
func sortedKeys(m map[string]Value) []string {
	keys := make([]string, 0, len(m))
	for k := range m {
		keys = append(keys, k)
	}
	for i := 1; i < len(keys); i++ {
		for j := i; j > 0 && keys[j] < keys[j-1]; j-- {
			keys[j], keys[j-1] = keys[j-1], keys[j]
		}
	}
	return keys
}

// normalizeFormat 输出格式归一化（大小写无关，缺省 csv）。
func normalizeFormat(s string) string {
	s = strings.ToLower(strings.TrimSpace(s))
	switch s {
	case "xlsx", "excel":
		return "xlsx"
	case "pdf":
		return "pdf"
	case "html":
		return "html"
	case "", "csv":
		return "csv"
	}
	return s
}

// safeReportName 报表名安全化：去除路径分隔符与控制字符。
func safeReportName(name string) string {
	var b strings.Builder
	for _, r := range name {
		switch {
		case r == '/' || r == '\\' || r == ':' || r == '*' || r == '?' || r == '"' || r == '<' || r == '>' || r == '|':
			b.WriteRune('_')
		case r < 0x20:
		default:
			b.WriteRune(r)
		}
	}
	out := strings.TrimSpace(b.String())
	if out == "" {
		return "report"
	}
	return out
}

// safeSheetName sheet 名安全化（Excel 限制 31 字符且禁 []:*?/\）。
func safeSheetName(name string) string {
	out := safeReportName(name)
	for _, r := range "[]:*?/\\" {
		out = strings.ReplaceAll(out, string(rune(r)), "_")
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
func safeProjectPath(p string) string {
	p = strings.ReplaceAll(p, "\\", "/")
	for strings.Contains(p, "../") || strings.HasPrefix(p, "/") {
		p = strings.TrimPrefix(p, "/")
		if idx := strings.Index(p, "../"); idx >= 0 {
			p = p[idx+3:]
		} else {
			break
		}
	}
	return p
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
		for _, f := range fields {
			nr[f] = row[f]
		}
		out = append(out, nr)
	}
	return out
}

// rowsMatchFilter 行是否满足过滤条件（空条件恒真）。
func rowsMatchFilter(row Row, filter map[string]string) bool {
	for k, want := range filter {
		if strings.TrimSpace(want) == "" {
			continue
		}
		if strings.TrimSpace(rowField(row, k)) != strings.TrimSpace(want) {
			return false
		}
	}
	return true
}

// reportGroupKey 按 group_size（秒）计算行时间窗键（"2006-01-02 15:04" 粒度对齐）。
func reportGroupKey(t time.Time, groupSeconds int) string {
	if t.IsZero() {
		return ""
	}
	if groupSeconds <= 0 {
		return formatQueryTime(t)
	}
	epoch := t.Unix()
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
		t := dateFieldValue(row, timeField, "record_time", "time")
		key := reportGroupKey(t, groupSeconds)
		g, ok := groups[key]
		if !ok {
			g = &acc{row: cloneMap(row)}
			g.start, g.end = t, t
			groups[key] = g
			order = append(order, key)
		}
		g.count++
		if !t.IsZero() {
			if g.start.IsZero() || t.Before(g.start) {
				g.start = t
			}
			if g.end.IsZero() || t.After(g.end) {
				g.end = t
			}
		}
		if f, ok := numericValue(row[valueField]); ok {
			if !g.hasNum {
				g.min, g.max, g.first, g.sum = f, f, f, f
				g.hasNum = true
			} else {
				if f < g.min {
					g.min = f
				}
				if f > g.max {
					g.max = f
				}
				if g.count == 2 {
					g.last = f
				}
				g.sum += f
			}
		}
	}
	out := make([]Row, 0, len(order))
	for _, key := range order {
		g := groups[key]
		nr := cloneMap(g.row)
		nr["group_key"] = key
		nr[valueField+"_count"] = g.count
		if !g.hasNum {
			out = append(out, nr)
			continue
		}
		switch strings.ToLower(strings.TrimSpace(agg)) {
		case "min":
			nr[valueField] = g.min
		case "max":
			nr[valueField] = g.max
		case "avg":
			nr[valueField] = g.sum / float64(g.count)
		case "sum":
			nr[valueField] = g.sum
		case "count":
			nr[valueField] = g.count
		case "last":
			nr[valueField] = g.last
		default: // first
			nr[valueField] = g.first
		}
		if !g.start.IsZero() {
			nr["record_time"] = formatQueryTime(g.start)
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
		for _, k := range []string{"data_value", "value"} {
			if _, ok := numericValue(row[k]); ok {
				return k
			}
		}
	}
	return "value"
}
