// Package runtime —— ISMServer 逆向还原（Query.go）。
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
	executeRows, err := exec(cloneMap(query))
	if err != nil {
		return nil, err
	}
	return finishResult(executeRows), nil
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
func TransformDatasetRows(currentQueryRows []Row, fields []string, filter map[string]string, agg string, groupSeconds int, sampling string, step int) []Row {
	out := transformRows(currentQueryRows, fields, filter)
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
func finishResult(currentQueryRows []Row) map[string]Value {
	out := map[string]Value{"rows": currentQueryRows}
	if len(currentQueryRows) == 0 {
		out["columns"] = []string{}
		out["total"] = 0
		return out
	}
	seen := map[string]bool{}
	cols := make([]string, 0, len(currentQueryRows[0]))
	for _, finishRow := range currentQueryRows {
		for _, finishValue := range sortedKeys(finishRow) {
			if !seen[finishValue] {
				seen[finishValue] = true
				cols = append(cols, finishValue)
			}
		}
	}
	out["columns"] = cols
	out["total"] = len(currentQueryRows)
	return out
}

// intersectDeviceScope 设备范围求交：两侧均非空时取交集（字符串精确匹配），
// 一侧为空表示不限制（返回另一侧）。
func intersectDeviceScope(itemList, currentItemList []string) []string {
	if len(itemList) == 0 {
		return currentItemList
	}
	if len(currentItemList) == 0 {
		return itemList
	}
	set := make(map[string]bool, len(currentItemList))
	for _, scopeValue := range currentItemList {
		set[strings.TrimSpace(scopeValue)] = true
	}
	out := make([]string, 0, len(itemList))
	for _, currentScopeValue := range itemList {
		if set[strings.TrimSpace(currentScopeValue)] {
			out = append(out, currentScopeValue)
		}
	}
	return out
}

// isEmptyParameterList 参数列表是否为空（空 map / 全空值）。
func isEmptyParameterList(requestParams map[string]Value) bool {
	for _, parameterValue := range requestParams {
		if !emptyValue(parameterValue) {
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
	if currentText := strings.TrimSpace(deviceUUID); currentText != "" {
		mapping["device_uuid"] = currentText
	}
	if locationValue := parseTimeAt(startStr); !locationValue.IsZero() {
		mapping["start"] = formatQueryTime(locationValue)
	}
	if currentLocationValue := parseTimeAt(endStr); !currentLocationValue.IsZero() {
		mapping["end"] = formatQueryTime(currentLocationValue)
	}
	return mapping
}

// ---------------------------------------------------------------------------
// 标签记录查找
// ---------------------------------------------------------------------------

// tagIdentityMatches 判断行是否匹配标签身份（device_uuid + data_uuid 精确，
// 任一为空表示通配；均要求至少行内对应字段为空才视为命中通配）。
func tagIdentityMatches(databaseRow Row, deviceUUID, dataUUID string) bool {
	if deviceUUID != "" {
		rowDevice := firstNonEmptyString(databaseRow, "device_uuid", "deviceUuid")
		if rowDevice != "" && rowDevice != deviceUUID {
			return false
		}
	}
	if dataUUID != "" {
		rowData := firstNonEmptyString(databaseRow, "data_uuid", "dataUuid")
		if rowData != "" && rowData != dataUUID {
			return false
		}
	}
	return true
}

// findTagRecord 在行集中查找标签记录：按 device/data uuid 匹配后
// 依次取 value/data_value/real_value 字段返回首个非空值。
func findTagRecord(currentQueryRows []Row, deviceUUID, dataUUID string) (Value, bool) {
	for _, tagRow := range currentQueryRows {
		if !tagIdentityMatches(tagRow, deviceUUID, dataUUID) {
			continue
		}
		for _, tagKey := range []string{"value", "data_value", "real_value", "Value"} {
			if tagItem := tagRow[tagKey]; !emptyValue(tagItem) {
				return tagItem, true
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
	for _, functionName := range scadaCallNames {
		functionIndex := strings.Index(up, functionName)
		if functionIndex < 0 {
			continue
		}
		rest := up[functionIndex+len(functionName):]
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
		for _, callsName := range scadaCallNames {
			if !strings.HasPrefix(up[i:], callsName) {
				continue
			}
			callsValue := i + len(callsName)
			for callsValue < len(text) && (text[callsValue] == ' ' || text[callsValue] == '\t') {
				callsValue++
			}
			if callsValue >= len(text) || text[callsValue] != '(' {
				continue
			}
			// 找配对右括号
			depth := 0
			currentCallsValue := callsValue
			for ; currentCallsValue < len(text); currentCallsValue++ {
				switch text[currentCallsValue] {
				case '(':
					depth++
				case ')':
					depth--
				}
				if depth == 0 {
					currentCallsValue++
					break
				}
			}
			if depth != 0 {
				continue
			}
			args := splitFormulaArgs(text[callsValue+1 : currentCallsValue-1])
			if len(args) >= 1 {
				tag := strings.Trim(strings.TrimSpace(args[0]), "'\"")
				field := "value"
				if len(args) >= 2 {
					field = strings.Trim(strings.TrimSpace(args[1]), "'\"")
				}
				if callsItem, ok := tags[tag]; ok {
					builder.WriteString(valueToString(callsItem[field]))
					matched = true
				}
			}
			if !matched {
				builder.WriteString(text[i:currentCallsValue])
			}
			i = currentCallsValue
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
	if excelItem, ok := cells[strings.ToUpper(strings.TrimSpace(field))]; ok {
		return excelItem
	}
	if currentExcelItem, ok := cells[field]; ok {
		return currentExcelItem
	}
	return nil
}

// excelFormulaLiteral 生成 Excel 字面量：数字直出，其余加引号并转义内嵌引号。
func excelFormulaLiteral(inputValue Value) string {
	if literalValue, ok := numericValue(inputValue); ok {
		return strconv.FormatFloat(literalValue, 'f', -1, 64)
	}
	text := strings.ReplaceAll(valueToString(inputValue), `"`, `""`)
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
	kind        formulaTokenKind
	text        string
	numberValue float64
}

// tokenizeFormula 词法分析：数字/字符串/标识符/运算符/括号/逗号。
func tokenizeFormula(currentText string) ([]formulaToken, error) {
	var out []formulaToken
	i := 0
	for i < len(currentText) {
		formulaItem := currentText[i]
		switch {
		case formulaItem == ' ' || formulaItem == '\t' || formulaItem == '\n' || formulaItem == '\r':
			i++
		case formulaItem == '(':
			out = append(out, formulaToken{kind: tokenLParen, text: "("})
			i++
		case formulaItem == ')':
			out = append(out, formulaToken{kind: tokenRParen, text: ")"})
			i++
		case formulaItem == ',':
			out = append(out, formulaToken{kind: tokenComma, text: ","})
			i++
		case formulaItem == '"' || formulaItem == '\'':
			quote := formulaItem
			formulaValue := i + 1
			var builder strings.Builder
			for formulaValue < len(currentText) && currentText[formulaValue] != quote {
				builder.WriteByte(currentText[formulaValue])
				formulaValue++
			}
			if formulaValue >= len(currentText) {
				return nil, fmt.Errorf("runtime: 公式字符串未闭合")
			}
			out = append(out, formulaToken{kind: tokenString, text: builder.String()})
			i = formulaValue + 1
		case (formulaItem >= '0' && formulaItem <= '9') || formulaItem == '.' || formulaItem == '-' && i+1 < len(currentText) && (currentText[i+1] == '.' || currentText[i+1] >= '0' && currentText[i+1] <= '9'):
			currentFormulaValue := i
			if currentText[currentFormulaValue] == '-' {
				currentFormulaValue++
			}
			dot := false
			for currentFormulaValue < len(currentText) && ((currentText[currentFormulaValue] >= '0' && currentText[currentFormulaValue] <= '9') || (currentText[currentFormulaValue] == '.' && !dot)) {
				if currentText[currentFormulaValue] == '.' {
					dot = true
				}
				currentFormulaValue++
			}
			text := currentText[i:currentFormulaValue]
			number, err := strconv.ParseFloat(text, 64)
			if err != nil {
				return nil, fmt.Errorf("runtime: 公式数字非法 %q", text)
			}
			out = append(out, formulaToken{kind: tokenNumber, text: text, numberValue: number})
			i = currentFormulaValue
		case (formulaItem >= 'a' && formulaItem <= 'z') || (formulaItem >= 'A' && formulaItem <= 'Z') || formulaItem == '_':
			previousFormulaValue := i
			for previousFormulaValue < len(currentText) && ((currentText[previousFormulaValue] >= 'a' && currentText[previousFormulaValue] <= 'z') || (currentText[previousFormulaValue] >= 'A' && currentText[previousFormulaValue] <= 'Z') || (currentText[previousFormulaValue] >= '0' && currentText[previousFormulaValue] <= '9') || currentText[previousFormulaValue] == '_' || currentText[previousFormulaValue] == '.') {
				previousFormulaValue++
			}
			out = append(out, formulaToken{kind: tokenIdent, text: strings.ToUpper(currentText[i:previousFormulaValue])})
			i = previousFormulaValue
		case strings.IndexByte("+-*/%^=<>!&", formulaItem) >= 0:
			// 双字符比较运算符
			if i+1 < len(currentText) {
				two := currentText[i : i+2]
				if two == "<=" || two == ">=" || two == "<>" || two == "==" {
					out = append(out, formulaToken{kind: tokenOp, text: two})
					i += 2
					continue
				}
			}
			text := string(formulaItem)
			if text == "=" {
				text = "=="
			}
			if text == "&" {
				text = "+"
			}
			out = append(out, formulaToken{kind: tokenOp, text: text})
			i++
		default:
			return nil, fmt.Errorf("runtime: 公式含非法字符 %q", string(formulaItem))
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
	vars        map[string]Value
	contextRows []Row
}

// peek 当前词素。
func (currentFormulaParser *formulaParser) peek() formulaToken {
	return currentFormulaParser.tokens[currentFormulaParser.pos]
}

// next 前进一个词素。
func (currentFormulaParser *formulaParser) next() formulaToken {
	nextItem := currentFormulaParser.tokens[currentFormulaParser.pos]
	if currentFormulaParser.pos < len(currentFormulaParser.tokens)-1 {
		currentFormulaParser.pos++
	}
	return nextItem
}

// parseFormula 求值公式：语法错误返回 error。
func parseFormula(text string, ctx *formulaEvalContext) (Value, error) {
	tokens, err := tokenizeFormula(text)
	if err != nil {
		return nil, err
	}
	currentFormulaParser := &formulaParser{tokens: tokens}
	formulaValue, err := currentFormulaParser.parseExpression(ctx)
	if err != nil {
		return nil, err
	}
	if currentFormulaParser.peek().kind != tokenEOF {
		return nil, fmt.Errorf("runtime: 公式尾部有多余内容 %q", currentFormulaParser.peek().text)
	}
	return formulaValue, nil
}

// parseExpression 比较/等式级。
func (currentFormulaParser *formulaParser) parseExpression(ctx *formulaEvalContext) (Value, error) {
	left, err := currentFormulaParser.parseAdditive(ctx)
	if err != nil {
		return nil, err
	}
	for expressionValue := currentFormulaParser.peek(); expressionValue.kind == tokenOp && (expressionValue.text == "==" || expressionValue.text == "<>" || expressionValue.text == "<" || expressionValue.text == ">" || expressionValue.text == "<=" || expressionValue.text == ">="); expressionValue = currentFormulaParser.peek() {
		currentFormulaParser.next()
		right, err := currentFormulaParser.parseAdditive(ctx)
		if err != nil {
			return nil, err
		}
		left, err = compareFormula(left, right, expressionValue.text)
		if err != nil {
			return nil, err
		}
	}
	return left, nil
}

// parseAdditive 加减级。
func (currentFormulaParser *formulaParser) parseAdditive(ctx *formulaEvalContext) (Value, error) {
	left, err := currentFormulaParser.parseMultiplicative(ctx)
	if err != nil {
		return nil, err
	}
	for additiveValue := currentFormulaParser.peek(); additiveValue.kind == tokenOp && (additiveValue.text == "+" || additiveValue.text == "-"); additiveValue = currentFormulaParser.peek() {
		currentFormulaParser.next()
		right, err := currentFormulaParser.parseMultiplicative(ctx)
		if err != nil {
			return nil, err
		}
		lf, lok := numericValue(left)
		rf, rok := numericValue(right)
		if !lok || !rok {
			ls, rs := valueToString(left), valueToString(right)
			if additiveValue.text == "+" {
				left = ls + rs
			} else {
				return nil, fmt.Errorf("runtime: 字符串不支持减法")
			}
			continue
		}
		if additiveValue.text == "+" {
			left = lf + rf
		} else {
			left = lf - rf
		}
	}
	return left, nil
}

// parseMultiplicative 乘除/乘幂级。
func (currentFormulaParser *formulaParser) parseMultiplicative(ctx *formulaEvalContext) (Value, error) {
	left, err := currentFormulaParser.parseUnary(ctx)
	if err != nil {
		return nil, err
	}
	for multiplicativeValue := currentFormulaParser.peek(); multiplicativeValue.kind == tokenOp && (multiplicativeValue.text == "*" || multiplicativeValue.text == "/" || multiplicativeValue.text == "%" || multiplicativeValue.text == "^"); multiplicativeValue = currentFormulaParser.peek() {
		currentFormulaParser.next()
		right, err := currentFormulaParser.parseUnary(ctx)
		if err != nil {
			return nil, err
		}
		lf, _ := numericValue(left)
		rf, _ := numericValue(right)
		switch multiplicativeValue.text {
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
func (currentFormulaParser *formulaParser) parseUnary(ctx *formulaEvalContext) (Value, error) {
	if unaryValue := currentFormulaParser.peek(); unaryValue.kind == tokenOp && (unaryValue.text == "-" || unaryValue.text == "+") {
		currentFormulaParser.next()
		currentUnaryValue, err := currentFormulaParser.parseUnary(ctx)
		if err != nil {
			return nil, err
		}
		previousUnaryValue, _ := numericValue(currentUnaryValue)
		if unaryValue.text == "-" {
			return -previousUnaryValue, nil
		}
		return previousUnaryValue, nil
	}
	return currentFormulaParser.parsePrimary(ctx)
}

// parsePrimary 字面量/变量/函数调用/括号。
func (currentFormulaParser *formulaParser) parsePrimary(ctx *formulaEvalContext) (Value, error) {
	primaryValue := currentFormulaParser.next()
	switch primaryValue.kind {
	case tokenNumber:
		return primaryValue.numberValue, nil
	case tokenString:
		return primaryValue.text, nil
	case tokenLParen:
		currentPrimaryValue, err := currentFormulaParser.parseExpression(ctx)
		if err != nil {
			return nil, err
		}
		if currentFormulaParser.next().kind != tokenRParen {
			return nil, fmt.Errorf("runtime: 公式括号不匹配")
		}
		return currentPrimaryValue, nil
	case tokenIdent:
		if currentFormulaParser.peek().kind == tokenLParen {
			return currentFormulaParser.parseCall(ctx, primaryValue.text)
		}
		return lookupFormulaVar(ctx, primaryValue.text), nil
	}
	return nil, fmt.Errorf("runtime: 公式期望操作数，得到 %q", primaryValue.text)
}

// parseCall 函数调用：SUM/AVG/COUNT/MAX/MIN/IF/ROUND。
func (currentFormulaParser *formulaParser) parseCall(ctx *formulaEvalContext, itemName string) (Value, error) {
	currentFormulaParser.next() // consume '('
	var args []Value
	for currentFormulaParser.peek().kind != tokenRParen {
		parserValue, err := currentFormulaParser.parseExpression(ctx)
		if err != nil {
			return nil, err
		}
		args = append(args, parserValue)
		if currentFormulaParser.peek().kind == tokenComma {
			currentFormulaParser.next()
			continue
		}
		break
	}
	if currentFormulaParser.next().kind != tokenRParen {
		return nil, fmt.Errorf("runtime: 函数 %s 括号不匹配", itemName)
	}
	return callFormulaFunction(itemName, args, ctx)
}

// lookupFormulaVar 查变量表：点号路径逐级取 map 字段。
func lookupFormulaVar(ctx *formulaEvalContext, itemName string) Value {
	if ctx == nil || ctx.vars == nil {
		return nil
	}
	parts := strings.Split(itemName, ".")
	varItem := ctx.vars[parts[0]]
	for _, varValue := range parts[1:] {
		mapping, ok := varItem.(map[string]Value)
		if !ok {
			return nil
		}
		varItem = mapping[varValue]
	}
	return varItem
}

// callFormulaFunction 内置函数求值。
func callFormulaFunction(itemName string, args []Value, ctx *formulaEvalContext) (Value, error) {
	switch itemName {
	case "SUM":
		var sum float64
		for _, functionValue := range flattenFormulaArgs(args) {
			if currentFunctionValue, ok := numericValue(functionValue); ok {
				sum += currentFunctionValue
			}
		}
		return sum, nil
	case "AVG":
		var sum float64
		number := 0
		for _, previousFunctionValue := range flattenFormulaArgs(args) {
			if nextFunctionValue, ok := numericValue(previousFunctionValue); ok {
				sum += nextFunctionValue
				number++
			}
		}
		if number == 0 {
			return 0, nil
		}
		return sum / float64(number), nil
	case "COUNT":
		currentNumber := 0
		for _, selectedFunctionValue := range flattenFormulaArgs(args) {
			if !emptyValue(selectedFunctionValue) {
				currentNumber++
			}
		}
		return float64(currentNumber), nil
	case "MAX", "MIN":
		best := math.NaN()
		found := false
		for _, parsedFunctionValue := range flattenFormulaArgs(args) {
			resolvedFunctionValue, ok := numericValue(parsedFunctionValue)
			if !ok {
				continue
			}
			if !found {
				best, found = resolvedFunctionValue, true
				continue
			}
			if itemName == "MAX" && resolvedFunctionValue > best {
				best = resolvedFunctionValue
			}
			if itemName == "MIN" && resolvedFunctionValue < best {
				best = resolvedFunctionValue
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
		candidateFunctionValue, ok := numericValue(args[0])
		if !ok {
			return nil, fmt.Errorf("runtime: ROUND 参数非数值")
		}
		digits := 0
		if len(args) >= 2 {
			backupFunctionValue, _ := numericValue(args[1])
			digits = int(backupFunctionValue)
		}
		pow := math.Pow10(digits)
		return math.Round(candidateFunctionValue*pow) / pow, nil
	}
	return nil, fmt.Errorf("runtime: 不支持的公式函数 %s", itemName)
}

// flattenFormulaArgs 展平嵌套参数（数组参数逐项展开）。
func flattenFormulaArgs(args []Value) []Value {
	out := make([]Value, 0, len(args))
	for _, argsValue := range args {
		if valueList, ok := argsValue.([]Value); ok {
			out = append(out, flattenFormulaArgs(valueList)...)
			continue
		}
		if argsList, ok := argsValue.([]any); ok {
			conv := make([]Value, len(argsList))
			for i, argsItem := range argsList {
				conv[i] = argsItem
			}
			out = append(out, flattenFormulaArgs(conv)...)
			continue
		}
		out = append(out, argsValue)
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
		argsItem := text[i]
		switch {
		case quote != 0:
			if argsItem == quote {
				quote = 0
			}
		case argsItem == '"' || argsItem == '\'':
			quote = argsItem
		case argsItem == '(':
			depth++
		case argsItem == ')':
			depth--
		case argsItem == ',' && depth == 0:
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
	for formulaName, formulaValue := range vars {
		text = strings.ReplaceAll(text, "{"+formulaName+"}", excelFormulaLiteral(formulaValue))
		text = strings.ReplaceAll(text, "$"+formulaName, valueToString(formulaValue))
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
	formulaValue, err := evaluateTagFormula(formula, tags, vars)
	if err != nil {
		return nil, err
	}
	if formulaValue == nil {
		return nil, nil
	}
	if currentFormulaValue := reportDateValue(formulaValue); !currentFormulaValue.IsZero() {
		return formatQueryTime(currentFormulaValue), nil
	}
	return formulaValue, nil
}

// evaluateDeltaFormula 求值差分公式：delta(field) / rate(field) /
// delta(field, window) —— 从 rows 取时间序列做末-首差分；
// rate 额外除以时间窗秒数。
func evaluateDeltaFormula(formula string, currentQueryRows []Row, field string) (Value, error) {
	text := strings.ToLower(strings.TrimSpace(formula))
	formulaHandler := "delta"
	arg := field
	if strings.HasPrefix(text, "delta(") || strings.HasPrefix(text, "rate(") {
		if strings.HasPrefix(text, "rate(") {
			formulaHandler = "rate"
		}
		inner := strings.TrimSuffix(strings.TrimPrefix(text, formulaHandler+"("), ")")
		parts := splitFormulaArgs(inner)
		if len(parts) >= 1 {
			arg = strings.Trim(strings.TrimSpace(parts[0]), "'\"")
		}
		if len(parts) >= 2 {
			if formulaValue, ok := parseClock(strings.TrimSpace(parts[1])); ok && formulaValue > 0 {
				_ = formulaValue // window 仅接受校验，差分仍按序列首末时间
			}
		}
	}
	vals := make([]float64, 0, len(currentQueryRows))
	stamps := make([]float64, 0, len(currentQueryRows))
	for _, formulaRow := range currentQueryRows {
		currentFormulaValue, ok := numericValue(formulaRow[arg])
		if !ok {
			continue
		}
		previousFormulaValue := dateFieldValue(formulaRow, "record_time", "time")
		stamp := float64(0)
		if !previousFormulaValue.IsZero() {
			stamp = float64(previousFormulaValue.UnixNano())
		}
		vals = append(vals, currentFormulaValue)
		stamps = append(stamps, stamp)
	}
	if len(vals) == 0 {
		return reportFormulaError(formula)
	}
	first, last := vals[0], vals[len(vals)-1]
	firstStamp, lastStamp := stamps[0], stamps[len(stamps)-1]
	span := lastStamp - firstStamp
	if formulaHandler == "rate" {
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
	if currentText := strings.TrimSpace(color); currentText != "" {
		parts = append(parts, "color:#"+strings.TrimPrefix(currentText, "#"))
	}
	if previousText := strings.TrimSpace(border); previousText != "" {
		parts = append(parts, htmlCellBorder(previousText))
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
	for _, borderValue := range fields {
		switch {
		case strings.HasSuffix(borderValue, "px"), borderValue == "0":
			width = borderValue
			if borderValue == "0" {
				width = "0"
			}
		case borderValue == "solid" || borderValue == "dashed" || borderValue == "dotted":
			style = borderValue
		default:
			color = "#" + strings.TrimPrefix(borderValue, "#")
		}
	}
	return fmt.Sprintf("border:%s %s %s", width, style, color)
}

// htmlCellValue 单元格值 → HTML 安全文本。
func htmlCellValue(inputValue Value) string { return htmlEscapeText(valueToString(inputValue)) }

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
func htmlImageIndexes(valueList []Value) []string {
	out := make([]string, 0, len(valueList))
	for i, indexesItem := range valueList {
		mapping, ok := indexesItem.(map[string]Value)
		if !ok {
			continue
		}
		indexesRow, col := intOption(mapping, "row"), intOption(mapping, "col")
		out = append(out, fmt.Sprintf("%d:%d:%d", indexesRow, col, i))
	}
	return out
}

// htmlMergeIndexes 从合并对象数组提取 "row:col:rowSpan:colSpan" 串列表。
func htmlMergeIndexes(valueList []Value) []string {
	out := make([]string, 0, len(valueList))
	for _, indexesItem := range valueList {
		mapping, ok := indexesItem.(map[string]Value)
		if !ok {
			continue
		}
		indexesRow := intOption(mapping, "row")
		col := intOption(mapping, "col")
		rowSpan := intOption(mapping, "rowspan")
		if rowSpan < 1 {
			rowSpan = 1
		}
		colSpan := intOption(mapping, "colspan")
		if colSpan < 1 {
			colSpan = 1
		}
		out = append(out, fmt.Sprintf("%d:%d:%d:%d", indexesRow, col, rowSpan, colSpan))
	}
	return out
}

// maxMergeEnd 合并区结束行列（起始 + span - 1 的最大值）。
func maxMergeEnd(valueList []Value) (maxRow, maxCol int) {
	for _, endItem := range valueList {
		mapping, ok := endItem.(map[string]Value)
		if !ok {
			continue
		}
		endRow := intOption(mapping, "row") + intOption(mapping, "rowspan") - 1
		col := intOption(mapping, "col") + intOption(mapping, "colspan") - 1
		if endRow > maxRow {
			maxRow = endRow
		}
		if col > maxCol {
			maxCol = col
		}
	}
	return
}
