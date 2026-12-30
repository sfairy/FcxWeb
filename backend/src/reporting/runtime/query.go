// Package runtime —— ISMServer 逆向还原（query.go）。
//
// 运行时查询/公式/HTML 渲染辅助层：
//   - 公式求值器：四则 + SUM/AVG/COUNT/MAX/MIN/IF/ROUND（递归下降）；
//   - 数据集行执行（queryRows / TransformDatasetRows）与结果收敛（finishResult）；
//   - 标签记录查找（findTagRecord / tagIdentityMatches）与 SCADA 函数调用检测；
//   - Excel 公式/单元格辅助与 HTML 单元格渲染辅助。
package runtime

import (
	"fmt"
	"math"
	"strconv"
	"strings"
)

// Execute 执行报表数据集查询：query 至少含 dataset 名称与可选时间/设备/点范围，
// 返回统一 result（rows/columns/total）。执行函数缺省或查询非法时报错。
func Execute(query map[string]Value, exec func(map[string]Value) ([]Row, error)) (map[string]Value, error) {
	if exec == nil {
		return nil, fmt.Errorf("runtime: 缺少查询执行器")
	}
	if strings.TrimSpace(stringOption(query, "dataset")) == "" {
		return nil, fmt.Errorf("runtime: 查询缺少 dataset")
	}
	rows, err := exec(cloneMap(query))
	if err != nil {
		return nil, err
	}
	return finishResult(rows), nil
}

// queryRows 查询行集：限制非负后直接交给执行器（执行器负责数据集路由）。
func queryRows(query map[string]Value, exec func(map[string]Value) ([]Row, error)) ([]Row, error) {
	if exec == nil {
		return nil, nil
	}
	limit := clampLimit(intOption(query, "limit"))
	if limit > 0 {
		query["limit"] = limit
	}
	return exec(query)
}

// TransformDatasetRows 数据集行集变换入口：投影 fields、可选过滤、
// 聚合（aggregation+group_size）与降采样（sampling）按序应用。
func TransformDatasetRows(rows []Row, fields []string, filter map[string]string, agg string, groupSeconds int, sampling string, step int) []Row {
	out := transformRows(rows, fields, filter)
	if agg != "" && strings.ToLower(agg) != "none" {
		out = aggregateRows(out, agg, firstNonEmptyField(out, ""), "record_time", groupSeconds)
	}
	if sampling != "" && strings.ToLower(sampling) != "none" {
		out = SampleHistoryRows(out, sampling, groupSeconds, step, firstNonEmptyField(out, ""))
	}
	return out
}

// clampLimit 查询上限收敛（负数 → 0 表示不限制；上限 100000）。
func clampLimit(count int) int {
	if count < 0 {
		return 0
	}
	if count > 100000 {
		return 100000
	}
	return count
}

// finishResult 行集 → 统一结果（columns 取首行键升序，total 为行数）。
func finishResult(rows []Row) map[string]Value {
	out := map[string]Value{"rows": rows}
	if len(rows) == 0 {
		out["columns"] = []string{}
		out["total"] = 0
		return out
	}
	seen := map[string]bool{}
	cols := make([]string, 0, len(rows[0]))
	for _, row := range rows {
		for _, value := range sortedKeys(row) {
			if !seen[value] {
				seen[value] = true
				cols = append(cols, value)
			}
		}
	}
	out["columns"] = cols
	out["total"] = len(rows)
	return out
}

// intersectDeviceScope 设备范围求交：两侧均非空时取交集（字符串精确匹配），
// 一侧为空表示不限制（返回另一侧）。
func intersectDeviceScope(items, items2 []string) []string {
	if len(items) == 0 {
		return items2
	}
	if len(items2) == 0 {
		return items
	}
	set := make(map[string]bool, len(items2))
	for _, value := range items2 {
		set[strings.TrimSpace(value)] = true
	}
	out := make([]string, 0, len(items))
	for _, value2 := range items {
		if set[strings.TrimSpace(value2)] {
			out = append(out, value2)
		}
	}
	return out
}

// isEmptyParameterList 参数列表是否为空（空 map / 全空值）。
func isEmptyParameterList(params map[string]Value) bool {
	for _, value := range params {
		if !emptyValue(value) {
			return false
		}
	}
	return true
}

// buildQueryAtLocation 组装带时间窗的查询 map：start/end 解析失败时忽略该侧。
func buildQueryAtLocation(dataset, projectUUID, deviceUUID, startStr, endStr string) map[string]Value {
	mapping := map[string]Value{"dataset": strings.TrimSpace(dataset)}
	if text := strings.TrimSpace(projectUUID); text != "" {
		mapping["project_uuid"] = text
	}
	if text2 := strings.TrimSpace(deviceUUID); text2 != "" {
		mapping["device_uuid"] = text2
	}
	if value := parseTimeAt(startStr); !value.IsZero() {
		mapping["start"] = formatQueryTime(value)
	}
	if value2 := parseTimeAt(endStr); !value2.IsZero() {
		mapping["end"] = formatQueryTime(value2)
	}
	return mapping
}

// ---------------------------------------------------------------------------
// 标签记录查找
// ---------------------------------------------------------------------------

// tagIdentityMatches 判断行是否匹配标签身份（device_uuid + data_uuid 精确，
// 任一为空表示通配；均要求至少行内对应字段为空才视为命中通配）。
func tagIdentityMatches(row Row, deviceUUID, dataUUID string) bool {
	if deviceUUID != "" {
		rowDevice := firstNonEmptyString(row, "device_uuid", "deviceUuid")
		if rowDevice != "" && rowDevice != deviceUUID {
			return false
		}
	}
	if dataUUID != "" {
		rowData := firstNonEmptyString(row, "data_uuid", "dataUuid")
		if rowData != "" && rowData != dataUUID {
			return false
		}
	}
	return true
}

// findTagRecord 在行集中查找标签记录：按 device/data uuid 匹配后
// 依次取 value/data_value/real_value 字段返回首个非空值。
func findTagRecord(rows []Row, deviceUUID, dataUUID string) (Value, bool) {
	for _, row := range rows {
		if !tagIdentityMatches(row, deviceUUID, dataUUID) {
			continue
		}
		for _, key := range []string{"value", "data_value", "real_value", "Value"} {
			if item := row[key]; !emptyValue(item) {
				return item, true
			}
		}
	}
	return nil, false
}

// ---------------------------------------------------------------------------
// SCADA 函数调用检测与替换
// ---------------------------------------------------------------------------

// scadaCallPattern SCADA 函数调用起始（函数名后紧跟左括号）。
var scadaCallNames = []string{
	"GET_TAG_VALUE", "GETTAG", "TAG_VALUE", "SCADA_READ", "SCADA_WRITE",
	"HISTORIAN_READ", "READ_TAG", "WRITE_TAG", "ALARM_ACTIVE",
}

// containsSCADAFunctionCall 检测文本中是否含 SCADA 函数调用（大写归一后
// 匹配已知函数名 + 左括号）。
func containsSCADAFunctionCall(text string) bool {
	up := strings.ToUpper(text)
	for _, name := range scadaCallNames {
		idx := strings.Index(up, name)
		if idx < 0 {
			continue
		}
		rest := up[idx+len(name):]
		if strings.HasPrefix(strings.TrimLeft(rest, " \t"), "(") {
			return true
		}
	}
	return false
}

// replaceSCADAFunctionCalls 把 SCADA 函数调用替换为绑定求值结果：
// 形如 FUNC("tag", "field") → tags[tag].field；失败保留原文。
func replaceSCADAFunctionCalls(text string, tags map[string]map[string]Value) string {
	if !containsSCADAFunctionCall(text) {
		return text
	}
	up := strings.ToUpper(text)
	var builder strings.Builder
	i := 0
	for i < len(text) {
		matched := false
		for _, name := range scadaCallNames {
			if !strings.HasPrefix(up[i:], name) {
				continue
			}
			value := i + len(name)
			for value < len(text) && (text[value] == ' ' || text[value] == '\t') {
				value++
			}
			if value >= len(text) || text[value] != '(' {
				continue
			}
			// 找配对右括号
			depth := 0
			value2 := value
			for ; value2 < len(text); value2++ {
				switch text[value2] {
				case '(':
					depth++
				case ')':
					depth--
				}
				if depth == 0 {
					value2++
					break
				}
			}
			if depth != 0 {
				continue
			}
			args := splitFormulaArgs(text[value+1 : value2-1])
			if len(args) >= 1 {
				tag := strings.Trim(strings.TrimSpace(args[0]), "'\"")
				field := "value"
				if len(args) >= 2 {
					field = strings.Trim(strings.TrimSpace(args[1]), "'\"")
				}
				if item, ok := tags[tag]; ok {
					builder.WriteString(valueToString(item[field]))
					matched = true
				}
			}
			if !matched {
				builder.WriteString(text[i:value2])
			}
			i = value2
			break
		}
		if !matched {
			builder.WriteByte(text[i])
			i++
		}
	}
	return builder.String()
}

// ---------------------------------------------------------------------------
// Excel 公式 / 单元格辅助
// ---------------------------------------------------------------------------

// excelSheetRef 判断引用是否指向本表（空前缀或 $）。
func excelSheetRef(ref string) bool {
	bang := strings.Index(ref, "!")
	if bang < 0 {
		return true
	}
	prefix := strings.TrimSpace(ref[:bang])
	return prefix == "" || prefix == "$" || strings.EqualFold(prefix, "sheet1")
}

// exactCellBinding 绑定串若为精确单元格引用则返回 "列名行号"，否则空。
func exactCellBinding(text string) string {
	text = strings.TrimSpace(text)
	if !isCellReference(text) {
		return ""
	}
	return strings.ToUpper(strings.TrimSpace(text))
}

// excelValue 从行/单元格映射取 Excel 单元格值：先按单元格地址（A1），
// 再按字段名兜底。
func excelValue(cells map[string]Value, field string) Value {
	if item, ok := cells[strings.ToUpper(strings.TrimSpace(field))]; ok {
		return item
	}
	if item2, ok := cells[field]; ok {
		return item2
	}
	return nil
}

// excelFormulaLiteral 生成 Excel 字面量：数字直出，其余加引号并转义内嵌引号。
func excelFormulaLiteral(value Value) string {
	if value2, ok := numericValue(value); ok {
		return strconv.FormatFloat(value2, 'f', -1, 64)
	}
	text := strings.ReplaceAll(valueToString(value), `"`, `""`)
	return `"` + text + `"`
}

// isFormulaIdentifier 公式标识符判断：允许字母/下划线开头、点号路径与数字。
func isFormulaIdentifier(text string) bool { return isIdentifier(text) }

// excelColumnNameOfCell "A1" → "A"（提取列名前缀，非法返回空）。
func excelColumnNameOfCell(ref string) string {
	ref = strings.ToUpper(strings.TrimSpace(ref))
	i := 0
	for i < len(ref) && ref[i] >= 'A' && ref[i] <= 'Z' {
		i++
	}
	if i == 0 || i == len(ref) {
		return ""
	}
	return ref[:i]
}

// ---------------------------------------------------------------------------
// 公式求值器（四则 + SUM/AVG/COUNT/MAX/MIN/IF/ROUND）
// ---------------------------------------------------------------------------

// formulaToken 词素类型。
type formulaTokenKind int

const (
	tokenEOF formulaTokenKind = iota
	tokenNumber
	tokenString
	tokenIdent
	tokenOp
	tokenLParen
	tokenRParen
	tokenComma
)

// formulaToken 一个词素。
type formulaToken struct {
	kind formulaTokenKind
	text string
	num  float64
}

// tokenizeFormula 词法分析：数字/字符串/标识符/运算符/括号/逗号。
func tokenizeFormula(text2 string) ([]formulaToken, error) {
	var out []formulaToken
	i := 0
	for i < len(text2) {
		item := text2[i]
		switch {
		case item == ' ' || item == '\t' || item == '\n' || item == '\r':
			i++
		case item == '(':
			out = append(out, formulaToken{kind: tokenLParen, text: "("})
			i++
		case item == ')':
			out = append(out, formulaToken{kind: tokenRParen, text: ")"})
			i++
		case item == ',':
			out = append(out, formulaToken{kind: tokenComma, text: ","})
			i++
		case item == '"' || item == '\'':
			quote := item
			value := i + 1
			var builder strings.Builder
			for value < len(text2) && text2[value] != quote {
				builder.WriteByte(text2[value])
				value++
			}
			if value >= len(text2) {
				return nil, fmt.Errorf("runtime: 公式字符串未闭合")
			}
			out = append(out, formulaToken{kind: tokenString, text: builder.String()})
			i = value + 1
		case (item >= '0' && item <= '9') || item == '.' || item == '-' && i+1 < len(text2) && (text2[i+1] == '.' || text2[i+1] >= '0' && text2[i+1] <= '9'):
			value2 := i
			if text2[value2] == '-' {
				value2++
			}
			dot := false
			for value2 < len(text2) && ((text2[value2] >= '0' && text2[value2] <= '9') || (text2[value2] == '.' && !dot)) {
				if text2[value2] == '.' {
					dot = true
				}
				value2++
			}
			text := text2[i:value2]
			number, err := strconv.ParseFloat(text, 64)
			if err != nil {
				return nil, fmt.Errorf("runtime: 公式数字非法 %q", text)
			}
			out = append(out, formulaToken{kind: tokenNumber, text: text, num: number})
			i = value2
		case (item >= 'a' && item <= 'z') || (item >= 'A' && item <= 'Z') || item == '_':
			value3 := i
			for value3 < len(text2) && ((text2[value3] >= 'a' && text2[value3] <= 'z') || (text2[value3] >= 'A' && text2[value3] <= 'Z') || (text2[value3] >= '0' && text2[value3] <= '9') || text2[value3] == '_' || text2[value3] == '.') {
				value3++
			}
			out = append(out, formulaToken{kind: tokenIdent, text: strings.ToUpper(text2[i:value3])})
			i = value3
		case strings.IndexByte("+-*/%^=<>!&", item) >= 0:
			// 双字符比较运算符
			if i+1 < len(text2) {
				two := text2[i : i+2]
				if two == "<=" || two == ">=" || two == "<>" || two == "==" {
					out = append(out, formulaToken{kind: tokenOp, text: two})
					i += 2
					continue
				}
			}
			text := string(item)
			if text == "=" {
				text = "=="
			}
			if text == "&" {
				text = "+"
			}
			out = append(out, formulaToken{kind: tokenOp, text: text})
			i++
		default:
			return nil, fmt.Errorf("runtime: 公式含非法字符 %q", string(item))
		}
	}
	out = append(out, formulaToken{kind: tokenEOF})
	return out, nil
}

// formulaParser 递归下降语法分析器。
type formulaParser struct {
	tokens []formulaToken
	pos    int
}

// formulaEvalContext 公式求值环境：变量表 + 行集函数取数。
type formulaEvalContext struct {
	vars map[string]Value
	rows []Row
}

// peek 当前词素。
func (formulaParser2 *formulaParser) peek() formulaToken {
	return formulaParser2.tokens[formulaParser2.pos]
}

// next 前进一个词素。
func (formulaParser2 *formulaParser) next() formulaToken {
	item := formulaParser2.tokens[formulaParser2.pos]
	if formulaParser2.pos < len(formulaParser2.tokens)-1 {
		formulaParser2.pos++
	}
	return item
}

// parseFormula 求值公式：语法错误返回 error。
func parseFormula(text2 string, ctx *formulaEvalContext) (Value, error) {
	tokens, err := tokenizeFormula(text2)
	if err != nil {
		return nil, err
	}
	formulaParser2 := &formulaParser{tokens: tokens}
	value, err := formulaParser2.parseExpression(ctx)
	if err != nil {
		return nil, err
	}
	if formulaParser2.peek().kind != tokenEOF {
		return nil, fmt.Errorf("runtime: 公式尾部有多余内容 %q", formulaParser2.peek().text)
	}
	return value, nil
}

// parseExpression 比较/等式级。
func (formulaParser2 *formulaParser) parseExpression(ctx *formulaEvalContext) (Value, error) {
	left, err := formulaParser2.parseAdditive(ctx)
	if err != nil {
		return nil, err
	}
	for value := formulaParser2.peek(); value.kind == tokenOp && (value.text == "==" || value.text == "<>" || value.text == "<" || value.text == ">" || value.text == "<=" || value.text == ">="); value = formulaParser2.peek() {
		formulaParser2.next()
		right, err := formulaParser2.parseAdditive(ctx)
		if err != nil {
			return nil, err
		}
		left, err = compareFormula(left, right, value.text)
		if err != nil {
			return nil, err
		}
	}
	return left, nil
}

// parseAdditive 加减级。
func (formulaParser2 *formulaParser) parseAdditive(ctx *formulaEvalContext) (Value, error) {
	left, err := formulaParser2.parseMultiplicative(ctx)
	if err != nil {
		return nil, err
	}
	for value := formulaParser2.peek(); value.kind == tokenOp && (value.text == "+" || value.text == "-"); value = formulaParser2.peek() {
		formulaParser2.next()
		right, err := formulaParser2.parseMultiplicative(ctx)
		if err != nil {
			return nil, err
		}
		lf, lok := numericValue(left)
		rf, rok := numericValue(right)
		if !lok || !rok {
			ls, rs := valueToString(left), valueToString(right)
			if value.text == "+" {
				left = ls + rs
			} else {
				return nil, fmt.Errorf("runtime: 字符串不支持减法")
			}
			continue
		}
		if value.text == "+" {
			left = lf + rf
		} else {
			left = lf - rf
		}
	}
	return left, nil
}

// parseMultiplicative 乘除/乘幂级。
func (formulaParser2 *formulaParser) parseMultiplicative(ctx *formulaEvalContext) (Value, error) {
	left, err := formulaParser2.parseUnary(ctx)
	if err != nil {
		return nil, err
	}
	for value := formulaParser2.peek(); value.kind == tokenOp && (value.text == "*" || value.text == "/" || value.text == "%" || value.text == "^"); value = formulaParser2.peek() {
		formulaParser2.next()
		right, err := formulaParser2.parseUnary(ctx)
		if err != nil {
			return nil, err
		}
		lf, _ := numericValue(left)
		rf, _ := numericValue(right)
		switch value.text {
		case "*":
			left = lf * rf
		case "/":
			if rf == 0 {
				return nil, fmt.Errorf("runtime: 公式除零")
			}
			left = lf / rf
		case "%":
			left = math.Mod(lf, rf)
		case "^":
			left = math.Pow(lf, rf)
		}
	}
	return left, nil
}

// parseUnary 一元正负。
func (formulaParser2 *formulaParser) parseUnary(ctx *formulaEvalContext) (Value, error) {
	if value := formulaParser2.peek(); value.kind == tokenOp && (value.text == "-" || value.text == "+") {
		formulaParser2.next()
		value2, err := formulaParser2.parseUnary(ctx)
		if err != nil {
			return nil, err
		}
		value3, _ := numericValue(value2)
		if value.text == "-" {
			return -value3, nil
		}
		return value3, nil
	}
	return formulaParser2.parsePrimary(ctx)
}

// parsePrimary 字面量/变量/函数调用/括号。
func (formulaParser2 *formulaParser) parsePrimary(ctx *formulaEvalContext) (Value, error) {
	value := formulaParser2.next()
	switch value.kind {
	case tokenNumber:
		return value.num, nil
	case tokenString:
		return value.text, nil
	case tokenLParen:
		value2, err := formulaParser2.parseExpression(ctx)
		if err != nil {
			return nil, err
		}
		if formulaParser2.next().kind != tokenRParen {
			return nil, fmt.Errorf("runtime: 公式括号不匹配")
		}
		return value2, nil
	case tokenIdent:
		if formulaParser2.peek().kind == tokenLParen {
			return formulaParser2.parseCall(ctx, value.text)
		}
		return lookupFormulaVar(ctx, value.text), nil
	}
	return nil, fmt.Errorf("runtime: 公式期望操作数，得到 %q", value.text)
}

// parseCall 函数调用：SUM/AVG/COUNT/MAX/MIN/IF/ROUND。
func (formulaParser2 *formulaParser) parseCall(ctx *formulaEvalContext, name string) (Value, error) {
	formulaParser2.next() // consume '('
	var args []Value
	for formulaParser2.peek().kind != tokenRParen {
		value, err := formulaParser2.parseExpression(ctx)
		if err != nil {
			return nil, err
		}
		args = append(args, value)
		if formulaParser2.peek().kind == tokenComma {
			formulaParser2.next()
			continue
		}
		break
	}
	if formulaParser2.next().kind != tokenRParen {
		return nil, fmt.Errorf("runtime: 函数 %s 括号不匹配", name)
	}
	return callFormulaFunction(name, args, ctx)
}

// lookupFormulaVar 查变量表：点号路径逐级取 map 字段。
func lookupFormulaVar(ctx *formulaEvalContext, name string) Value {
	if ctx == nil || ctx.vars == nil {
		return nil
	}
	parts := strings.Split(name, ".")
	item := ctx.vars[parts[0]]
	for _, value := range parts[1:] {
		mapping, ok := item.(map[string]Value)
		if !ok {
			return nil
		}
		item = mapping[value]
	}
	return item
}

// callFormulaFunction 内置函数求值。
func callFormulaFunction(name string, args []Value, ctx *formulaEvalContext) (Value, error) {
	switch name {
	case "SUM":
		var sum float64
		for _, value := range flattenFormulaArgs(args) {
			if value2, ok := numericValue(value); ok {
				sum += value2
			}
		}
		return sum, nil
	case "AVG":
		var sum float64
		number := 0
		for _, value3 := range flattenFormulaArgs(args) {
			if value4, ok := numericValue(value3); ok {
				sum += value4
				number++
			}
		}
		if number == 0 {
			return 0, nil
		}
		return sum / float64(number), nil
	case "COUNT":
		number2 := 0
		for _, value5 := range flattenFormulaArgs(args) {
			if !emptyValue(value5) {
				number2++
			}
		}
		return float64(number2), nil
	case "MAX", "MIN":
		best := math.NaN()
		found := false
		for _, value6 := range flattenFormulaArgs(args) {
			value7, ok := numericValue(value6)
			if !ok {
				continue
			}
			if !found {
				best, found = value7, true
				continue
			}
			if name == "MAX" && value7 > best {
				best = value7
			}
			if name == "MIN" && value7 < best {
				best = value7
			}
		}
		if !found {
			return 0, nil
		}
		return best, nil
	case "IF":
		if len(args) < 3 {
			return nil, fmt.Errorf("runtime: IF 需要 3 个参数")
		}
		if booleanParameter(args[0]) {
			return args[1], nil
		}
		return args[2], nil
	case "ROUND":
		if len(args) < 1 {
			return nil, fmt.Errorf("runtime: ROUND 需要至少 1 个参数")
		}
		value8, ok := numericValue(args[0])
		if !ok {
			return nil, fmt.Errorf("runtime: ROUND 参数非数值")
		}
		digits := 0
		if len(args) >= 2 {
			value9, _ := numericValue(args[1])
			digits = int(value9)
		}
		pow := math.Pow10(digits)
		return math.Round(value8*pow) / pow, nil
	}
	return nil, fmt.Errorf("runtime: 不支持的公式函数 %s", name)
}

// flattenFormulaArgs 展平嵌套参数（数组参数逐项展开）。
func flattenFormulaArgs(args []Value) []Value {
	out := make([]Value, 0, len(args))
	for _, value := range args {
		if list, ok := value.([]Value); ok {
			out = append(out, flattenFormulaArgs(list)...)
			continue
		}
		if list, ok := value.([]any); ok {
			conv := make([]Value, len(list))
			for i, item := range list {
				conv[i] = item
			}
			out = append(out, flattenFormulaArgs(conv)...)
			continue
		}
		out = append(out, value)
	}
	return out
}

// compareFormula 比较运算（数值优先，字符串兜底）。
func compareFormula(left, right Value, op string) (Value, error) {
	lf, lok := numericValue(left)
	rf, rok := numericValue(right)
	if lok && rok {
		var cmp bool
		switch op {
		case "==":
			cmp = lf == rf
		case "<>":
			cmp = lf != rf
		case "<":
			cmp = lf < rf
		case ">":
			cmp = lf > rf
		case "<=":
			cmp = lf <= rf
		case ">=":
			cmp = lf >= rf
		}
		return cmp, nil
	}
	ls, rs := valueToString(left), valueToString(right)
	var cmp bool
	switch op {
	case "==":
		cmp = ls == rs
	case "<>":
		cmp = ls != rs
	default:
		cmp = ls < rs
		if op == ">" {
			cmp = ls > rs
		}
		if op == "<=" {
			cmp = ls <= rs
		}
		if op == ">=" {
			cmp = ls >= rs
		}
	}
	return cmp, nil
}

// splitFormulaArgs 按顶层逗号拆分实参串（忽略括号与引号内逗号）。
func splitFormulaArgs(text string) []string {
	var out []string
	depth := 0
	var quote byte
	start := 0
	for i := 0; i < len(text); i++ {
		item := text[i]
		switch {
		case quote != 0:
			if item == quote {
				quote = 0
			}
		case item == '"' || item == '\'':
			quote = item
		case item == '(':
			depth++
		case item == ')':
			depth--
		case item == ',' && depth == 0:
			out = append(out, text[start:i])
			start = i + 1
		}
	}
	out = append(out, text[start:])
	return out
}

// ---------------------------------------------------------------------------
// 标签公式求值（evaluateTagFormula 系列）
// ---------------------------------------------------------------------------

// evaluateTagFormula 求值标签公式：公式含 SCADA 函数调用则先按 tags 替换
// 再走通用求值；否则直接求值。变量表 vars 提供 {name} 替换。
func evaluateTagFormula(formula string, tags map[string]map[string]Value, vars map[string]Value) (Value, error) {
	text := strings.TrimSpace(formula)
	if text == "" {
		return nil, nil
	}
	text = replaceSCADAFunctionCalls(text, tags)
	for name, value := range vars {
		text = strings.ReplaceAll(text, "{"+name+"}", excelFormulaLiteral(value))
		text = strings.ReplaceAll(text, "$"+name, valueToString(value))
	}
	if !isFormulaIdentifier(strings.TrimLeft(text, "-+")) && !strings.HasPrefix(text, "(") && !numericStart(text) && !strings.HasPrefix(text, `"`) {
		return reportFormulaError(text)
	}
	return parseFormula(text, &formulaEvalContext{vars: vars})
}

// numericStart 判断串是否以数字开头（公式字面量快捷路径）。
func numericStart(text string) bool {
	text = strings.TrimSpace(text)
	if text == "" {
		return false
	}
	return (text[0] >= '0' && text[0] <= '9') || text[0] == '.' || text[0] == '-'
}

// evaluateTagTimeFormula 求值标签时间公式：结果收敛为时间值
// （time.Time / 时间戳数字 / 可解析时间字符串）。
func evaluateTagTimeFormula(formula string, tags map[string]map[string]Value, vars map[string]Value) (Value, error) {
	value, err := evaluateTagFormula(formula, tags, vars)
	if err != nil {
		return nil, err
	}
	if value == nil {
		return nil, nil
	}
	if value2 := reportDateValue(value); !value2.IsZero() {
		return formatQueryTime(value2), nil
	}
	return value, nil
}

// evaluateDeltaFormula 求值差分公式：delta(field) / rate(field) /
// delta(field, window) —— 从 rows 取时间序列做末-首差分；
// rate 额外除以时间窗秒数。
func evaluateDeltaFormula(formula string, rows []Row, field string) (Value, error) {
	text := strings.ToLower(strings.TrimSpace(formula))
	fn := "delta"
	arg := field
	if strings.HasPrefix(text, "delta(") || strings.HasPrefix(text, "rate(") {
		if strings.HasPrefix(text, "rate(") {
			fn = "rate"
		}
		inner := strings.TrimSuffix(strings.TrimPrefix(text, fn+"("), ")")
		parts := splitFormulaArgs(inner)
		if len(parts) >= 1 {
			arg = strings.Trim(strings.TrimSpace(parts[0]), "'\"")
		}
		if len(parts) >= 2 {
			if value, ok := parseClock(strings.TrimSpace(parts[1])); ok && value > 0 {
				_ = value // window 仅接受校验，差分仍按序列首末时间
			}
		}
	}
	vals := make([]float64, 0, len(rows))
	stamps := make([]float64, 0, len(rows))
	for _, row := range rows {
		value2, ok := numericValue(row[arg])
		if !ok {
			continue
		}
		value3 := dateFieldValue(row, "record_time", "time")
		stamp := float64(0)
		if !value3.IsZero() {
			stamp = float64(value3.UnixNano())
		}
		vals = append(vals, value2)
		stamps = append(stamps, stamp)
	}
	if len(vals) == 0 {
		return reportFormulaError(formula)
	}
	first, last := vals[0], vals[len(vals)-1]
	firstStamp, lastStamp := stamps[0], stamps[len(stamps)-1]
	span := lastStamp - firstStamp
	if fn == "rate" {
		if span <= 0 {
			return 0, nil
		}
		return (last - first) / (span / 1e9), nil
	}
	return last - first, nil
}

// reportFormulaError 公式求值失败统一错误。
func reportFormulaError(formula string) (Value, error) {
	return nil, fmt.Errorf("runtime: 公式无法求值 %q", formula)
}

// ---------------------------------------------------------------------------
// HTML 单元格渲染辅助
// ---------------------------------------------------------------------------

// htmlCellStyle 生成单元格 style 属性（对齐/颜色/边框拼装）。
func htmlCellStyle(alignment, color, border string) string {
	var parts []string
	if text := strings.TrimSpace(alignment); text != "" {
		parts = append(parts, "text-align:"+htmlEscapeAttr(text))
	}
	if text2 := strings.TrimSpace(color); text2 != "" {
		parts = append(parts, "color:#"+strings.TrimPrefix(text2, "#"))
	}
	if text3 := strings.TrimSpace(border); text3 != "" {
		parts = append(parts, htmlCellBorder(text3))
	}
	if len(parts) == 0 {
		return ""
	}
	return strings.Join(parts, ";")
}

// htmlCellBorder 边框简写 → CSS border 声明（如 "1 solid red"）。
func htmlCellBorder(spec string) string {
	fields := strings.Fields(spec)
	width, style, color := "1px", "solid", "#999"
	for _, value := range fields {
		switch {
		case strings.HasSuffix(value, "px"), value == "0":
			width = value
			if value == "0" {
				width = "0"
			}
		case value == "solid" || value == "dashed" || value == "dotted":
			style = value
		default:
			color = "#" + strings.TrimPrefix(value, "#")
		}
	}
	return fmt.Sprintf("border:%s %s %s", width, style, color)
}

// htmlCellValue 单元格值 → HTML 安全文本。
func htmlCellValue(value Value) string { return htmlEscapeText(valueToString(value)) }

// htmlEscapeText HTML 文本转义。
func htmlEscapeText(text string) string {
	text = strings.ReplaceAll(text, "&", "&amp;")
	text = strings.ReplaceAll(text, "<", "&lt;")
	text = strings.ReplaceAll(text, ">", "&gt;")
	return text
}

// htmlEscapeAttr HTML 属性转义。
func htmlEscapeAttr(text string) string {
	text = strings.ReplaceAll(text, "&", "&amp;")
	text = strings.ReplaceAll(text, `"`, "&quot;")
	text = strings.ReplaceAll(text, "<", "&lt;")
	return text
}

// htmlImageIndexes 从图片对象数组提取 (row, col, index) 顺序的占位索引串列表。
func htmlImageIndexes(items []Value) []string {
	out := make([]string, 0, len(items))
	for i, item := range items {
		mapping, ok := item.(map[string]Value)
		if !ok {
			continue
		}
		row, col := intOption(mapping, "row"), intOption(mapping, "col")
		out = append(out, fmt.Sprintf("%d:%d:%d", row, col, i))
	}
	return out
}

// htmlMergeIndexes 从合并对象数组提取 "row:col:rowSpan:colSpan" 串列表。
func htmlMergeIndexes(items []Value) []string {
	out := make([]string, 0, len(items))
	for _, item := range items {
		mapping, ok := item.(map[string]Value)
		if !ok {
			continue
		}
		row := intOption(mapping, "row")
		col := intOption(mapping, "col")
		rowSpan := intOption(mapping, "rowspan")
		if rowSpan < 1 {
			rowSpan = 1
		}
		colSpan := intOption(mapping, "colspan")
		if colSpan < 1 {
			colSpan = 1
		}
		out = append(out, fmt.Sprintf("%d:%d:%d:%d", row, col, rowSpan, colSpan))
	}
	return out
}

// maxMergeEnd 合并区结束行列（起始 + span - 1 的最大值）。
func maxMergeEnd(items []Value) (maxRow, maxCol int) {
	for _, item := range items {
		mapping, ok := item.(map[string]Value)
		if !ok {
			continue
		}
		row := intOption(mapping, "row") + intOption(mapping, "rowspan") - 1
		col := intOption(mapping, "col") + intOption(mapping, "colspan") - 1
		if row > maxRow {
			maxRow = row
		}
		if col > maxCol {
			maxCol = col
		}
	}
	return
}
