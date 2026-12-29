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
func clampLimit(n int) int {
	if n < 0 {
		return 0
	}
	if n > 100000 {
		return 100000
	}
	return n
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
		for _, k := range sortedKeys(row) {
			if !seen[k] {
				seen[k] = true
				cols = append(cols, k)
			}
		}
	}
	out["columns"] = cols
	out["total"] = len(rows)
	return out
}

// intersectDeviceScope 设备范围求交：两侧均非空时取交集（字符串精确匹配），
// 一侧为空表示不限制（返回另一侧）。
func intersectDeviceScope(a, b []string) []string {
	if len(a) == 0 {
		return b
	}
	if len(b) == 0 {
		return a
	}
	set := make(map[string]bool, len(b))
	for _, s := range b {
		set[strings.TrimSpace(s)] = true
	}
	out := make([]string, 0, len(a))
	for _, s := range a {
		if set[strings.TrimSpace(s)] {
			out = append(out, s)
		}
	}
	return out
}

// isEmptyParameterList 参数列表是否为空（空 map / 全空值）。
func isEmptyParameterList(params map[string]Value) bool {
	for _, v := range params {
		if !emptyValue(v) {
			return false
		}
	}
	return true
}

// buildQueryAtLocation 组装带时间窗的查询 map：start/end 解析失败时忽略该侧。
func buildQueryAtLocation(dataset, projectUUID, deviceUUID, startStr, endStr string) map[string]Value {
	q := map[string]Value{"dataset": strings.TrimSpace(dataset)}
	if s := strings.TrimSpace(projectUUID); s != "" {
		q["project_uuid"] = s
	}
	if s := strings.TrimSpace(deviceUUID); s != "" {
		q["device_uuid"] = s
	}
	if t := parseTimeAt(startStr); !t.IsZero() {
		q["start"] = formatQueryTime(t)
	}
	if t := parseTimeAt(endStr); !t.IsZero() {
		q["end"] = formatQueryTime(t)
	}
	return q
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
			if v := row[key]; !emptyValue(v) {
				return v, true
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
func containsSCADAFunctionCall(s string) bool {
	up := strings.ToUpper(s)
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
func replaceSCADAFunctionCalls(s string, tags map[string]map[string]Value) string {
	if !containsSCADAFunctionCall(s) {
		return s
	}
	up := strings.ToUpper(s)
	var b strings.Builder
	i := 0
	for i < len(s) {
		matched := false
		for _, name := range scadaCallNames {
			if !strings.HasPrefix(up[i:], name) {
				continue
			}
			j := i + len(name)
			for j < len(s) && (s[j] == ' ' || s[j] == '\t') {
				j++
			}
			if j >= len(s) || s[j] != '(' {
				continue
			}
			// 找配对右括号
			depth := 0
			k := j
			for ; k < len(s); k++ {
				switch s[k] {
				case '(':
					depth++
				case ')':
					depth--
				}
				if depth == 0 {
					k++
					break
				}
			}
			if depth != 0 {
				continue
			}
			args := splitFormulaArgs(s[j+1 : k-1])
			if len(args) >= 1 {
				tag := strings.Trim(strings.TrimSpace(args[0]), "'\"")
				field := "value"
				if len(args) >= 2 {
					field = strings.Trim(strings.TrimSpace(args[1]), "'\"")
				}
				if m, ok := tags[tag]; ok {
					b.WriteString(valueToString(m[field]))
					matched = true
				}
			}
			if !matched {
				b.WriteString(s[i:k])
			}
			i = k
			break
		}
		if !matched {
			b.WriteByte(s[i])
			i++
		}
	}
	return b.String()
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
func exactCellBinding(s string) string {
	s = strings.TrimSpace(s)
	if !isCellReference(s) {
		return ""
	}
	return strings.ToUpper(strings.TrimSpace(s))
}

// excelValue 从行/单元格映射取 Excel 单元格值：先按单元格地址（A1），
// 再按字段名兜底。
func excelValue(cells map[string]Value, field string) Value {
	if v, ok := cells[strings.ToUpper(strings.TrimSpace(field))]; ok {
		return v
	}
	if v, ok := cells[field]; ok {
		return v
	}
	return nil
}

// excelFormulaLiteral 生成 Excel 字面量：数字直出，其余加引号并转义内嵌引号。
func excelFormulaLiteral(v Value) string {
	if f, ok := numericValue(v); ok {
		return strconv.FormatFloat(f, 'f', -1, 64)
	}
	s := strings.ReplaceAll(valueToString(v), `"`, `""`)
	return `"` + s + `"`
}

// isFormulaIdentifier 公式标识符判断：允许字母/下划线开头、点号路径与数字。
func isFormulaIdentifier(s string) bool { return isIdentifier(s) }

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
func tokenizeFormula(s string) ([]formulaToken, error) {
	var out []formulaToken
	i := 0
	for i < len(s) {
		c := s[i]
		switch {
		case c == ' ' || c == '\t' || c == '\n' || c == '\r':
			i++
		case c == '(':
			out = append(out, formulaToken{kind: tokenLParen, text: "("})
			i++
		case c == ')':
			out = append(out, formulaToken{kind: tokenRParen, text: ")"})
			i++
		case c == ',':
			out = append(out, formulaToken{kind: tokenComma, text: ","})
			i++
		case c == '"' || c == '\'':
			quote := c
			j := i + 1
			var b strings.Builder
			for j < len(s) && s[j] != quote {
				b.WriteByte(s[j])
				j++
			}
			if j >= len(s) {
				return nil, fmt.Errorf("runtime: 公式字符串未闭合")
			}
			out = append(out, formulaToken{kind: tokenString, text: b.String()})
			i = j + 1
		case (c >= '0' && c <= '9') || c == '.' || c == '-' && i+1 < len(s) && (s[i+1] == '.' || s[i+1] >= '0' && s[i+1] <= '9'):
			j := i
			if s[j] == '-' {
				j++
			}
			dot := false
			for j < len(s) && ((s[j] >= '0' && s[j] <= '9') || (s[j] == '.' && !dot)) {
				if s[j] == '.' {
					dot = true
				}
				j++
			}
			text := s[i:j]
			f, err := strconv.ParseFloat(text, 64)
			if err != nil {
				return nil, fmt.Errorf("runtime: 公式数字非法 %q", text)
			}
			out = append(out, formulaToken{kind: tokenNumber, text: text, num: f})
			i = j
		case (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || c == '_':
			j := i
			for j < len(s) && ((s[j] >= 'a' && s[j] <= 'z') || (s[j] >= 'A' && s[j] <= 'Z') || (s[j] >= '0' && s[j] <= '9') || s[j] == '_' || s[j] == '.') {
				j++
			}
			out = append(out, formulaToken{kind: tokenIdent, text: strings.ToUpper(s[i:j])})
			i = j
		case strings.IndexByte("+-*/%^=<>!&", c) >= 0:
			// 双字符比较运算符
			if i+1 < len(s) {
				two := s[i : i+2]
				if two == "<=" || two == ">=" || two == "<>" || two == "==" {
					out = append(out, formulaToken{kind: tokenOp, text: two})
					i += 2
					continue
				}
			}
			text := string(c)
			if text == "=" {
				text = "=="
			}
			if text == "&" {
				text = "+"
			}
			out = append(out, formulaToken{kind: tokenOp, text: text})
			i++
		default:
			return nil, fmt.Errorf("runtime: 公式含非法字符 %q", string(c))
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
func (p *formulaParser) peek() formulaToken { return p.tokens[p.pos] }

// next 前进一个词素。
func (p *formulaParser) next() formulaToken {
	t := p.tokens[p.pos]
	if p.pos < len(p.tokens)-1 {
		p.pos++
	}
	return t
}

// parseFormula 求值公式：语法错误返回 error。
func parseFormula(s string, ctx *formulaEvalContext) (Value, error) {
	tokens, err := tokenizeFormula(s)
	if err != nil {
		return nil, err
	}
	p := &formulaParser{tokens: tokens}
	v, err := p.parseExpression(ctx)
	if err != nil {
		return nil, err
	}
	if p.peek().kind != tokenEOF {
		return nil, fmt.Errorf("runtime: 公式尾部有多余内容 %q", p.peek().text)
	}
	return v, nil
}

// parseExpression 比较/等式级。
func (p *formulaParser) parseExpression(ctx *formulaEvalContext) (Value, error) {
	left, err := p.parseAdditive(ctx)
	if err != nil {
		return nil, err
	}
	for t := p.peek(); t.kind == tokenOp && (t.text == "==" || t.text == "<>" || t.text == "<" || t.text == ">" || t.text == "<=" || t.text == ">="); t = p.peek() {
		p.next()
		right, err := p.parseAdditive(ctx)
		if err != nil {
			return nil, err
		}
		left, err = compareFormula(left, right, t.text)
		if err != nil {
			return nil, err
		}
	}
	return left, nil
}

// parseAdditive 加减级。
func (p *formulaParser) parseAdditive(ctx *formulaEvalContext) (Value, error) {
	left, err := p.parseMultiplicative(ctx)
	if err != nil {
		return nil, err
	}
	for t := p.peek(); t.kind == tokenOp && (t.text == "+" || t.text == "-"); t = p.peek() {
		p.next()
		right, err := p.parseMultiplicative(ctx)
		if err != nil {
			return nil, err
		}
		lf, lok := numericValue(left)
		rf, rok := numericValue(right)
		if !lok || !rok {
			ls, rs := valueToString(left), valueToString(right)
			if t.text == "+" {
				left = ls + rs
			} else {
				return nil, fmt.Errorf("runtime: 字符串不支持减法")
			}
			continue
		}
		if t.text == "+" {
			left = lf + rf
		} else {
			left = lf - rf
		}
	}
	return left, nil
}

// parseMultiplicative 乘除/乘幂级。
func (p *formulaParser) parseMultiplicative(ctx *formulaEvalContext) (Value, error) {
	left, err := p.parseUnary(ctx)
	if err != nil {
		return nil, err
	}
	for t := p.peek(); t.kind == tokenOp && (t.text == "*" || t.text == "/" || t.text == "%" || t.text == "^"); t = p.peek() {
		p.next()
		right, err := p.parseUnary(ctx)
		if err != nil {
			return nil, err
		}
		lf, _ := numericValue(left)
		rf, _ := numericValue(right)
		switch t.text {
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
func (p *formulaParser) parseUnary(ctx *formulaEvalContext) (Value, error) {
	if t := p.peek(); t.kind == tokenOp && (t.text == "-" || t.text == "+") {
		p.next()
		v, err := p.parseUnary(ctx)
		if err != nil {
			return nil, err
		}
		f, _ := numericValue(v)
		if t.text == "-" {
			return -f, nil
		}
		return f, nil
	}
	return p.parsePrimary(ctx)
}

// parsePrimary 字面量/变量/函数调用/括号。
func (p *formulaParser) parsePrimary(ctx *formulaEvalContext) (Value, error) {
	t := p.next()
	switch t.kind {
	case tokenNumber:
		return t.num, nil
	case tokenString:
		return t.text, nil
	case tokenLParen:
		v, err := p.parseExpression(ctx)
		if err != nil {
			return nil, err
		}
		if p.next().kind != tokenRParen {
			return nil, fmt.Errorf("runtime: 公式括号不匹配")
		}
		return v, nil
	case tokenIdent:
		if p.peek().kind == tokenLParen {
			return p.parseCall(ctx, t.text)
		}
		return lookupFormulaVar(ctx, t.text), nil
	}
	return nil, fmt.Errorf("runtime: 公式期望操作数，得到 %q", t.text)
}

// parseCall 函数调用：SUM/AVG/COUNT/MAX/MIN/IF/ROUND。
func (p *formulaParser) parseCall(ctx *formulaEvalContext, name string) (Value, error) {
	p.next() // consume '('
	var args []Value
	for p.peek().kind != tokenRParen {
		v, err := p.parseExpression(ctx)
		if err != nil {
			return nil, err
		}
		args = append(args, v)
		if p.peek().kind == tokenComma {
			p.next()
			continue
		}
		break
	}
	if p.next().kind != tokenRParen {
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
	v := ctx.vars[parts[0]]
	for _, p := range parts[1:] {
		m, ok := v.(map[string]Value)
		if !ok {
			return nil
		}
		v = m[p]
	}
	return v
}

// callFormulaFunction 内置函数求值。
func callFormulaFunction(name string, args []Value, ctx *formulaEvalContext) (Value, error) {
	switch name {
	case "SUM":
		var sum float64
		for _, a := range flattenFormulaArgs(args) {
			if f, ok := numericValue(a); ok {
				sum += f
			}
		}
		return sum, nil
	case "AVG":
		var sum float64
		n := 0
		for _, a := range flattenFormulaArgs(args) {
			if f, ok := numericValue(a); ok {
				sum += f
				n++
			}
		}
		if n == 0 {
			return 0, nil
		}
		return sum / float64(n), nil
	case "COUNT":
		n := 0
		for _, a := range flattenFormulaArgs(args) {
			if !emptyValue(a) {
				n++
			}
		}
		return float64(n), nil
	case "MAX", "MIN":
		best := math.NaN()
		found := false
		for _, a := range flattenFormulaArgs(args) {
			f, ok := numericValue(a)
			if !ok {
				continue
			}
			if !found {
				best, found = f, true
				continue
			}
			if name == "MAX" && f > best {
				best = f
			}
			if name == "MIN" && f < best {
				best = f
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
		f, ok := numericValue(args[0])
		if !ok {
			return nil, fmt.Errorf("runtime: ROUND 参数非数值")
		}
		digits := 0
		if len(args) >= 2 {
			d, _ := numericValue(args[1])
			digits = int(d)
		}
		pow := math.Pow10(digits)
		return math.Round(f*pow) / pow, nil
	}
	return nil, fmt.Errorf("runtime: 不支持的公式函数 %s", name)
}

// flattenFormulaArgs 展平嵌套参数（数组参数逐项展开）。
func flattenFormulaArgs(args []Value) []Value {
	out := make([]Value, 0, len(args))
	for _, a := range args {
		if list, ok := a.([]Value); ok {
			out = append(out, flattenFormulaArgs(list)...)
			continue
		}
		if list, ok := a.([]any); ok {
			conv := make([]Value, len(list))
			for i, item := range list {
				conv[i] = item
			}
			out = append(out, flattenFormulaArgs(conv)...)
			continue
		}
		out = append(out, a)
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
func splitFormulaArgs(s string) []string {
	var out []string
	depth := 0
	var quote byte
	start := 0
	for i := 0; i < len(s); i++ {
		c := s[i]
		switch {
		case quote != 0:
			if c == quote {
				quote = 0
			}
		case c == '"' || c == '\'':
			quote = c
		case c == '(':
			depth++
		case c == ')':
			depth--
		case c == ',' && depth == 0:
			out = append(out, s[start:i])
			start = i + 1
		}
	}
	out = append(out, s[start:])
	return out
}

// ---------------------------------------------------------------------------
// 标签公式求值（evaluateTagFormula 系列）
// ---------------------------------------------------------------------------

// evaluateTagFormula 求值标签公式：公式含 SCADA 函数调用则先按 tags 替换
// 再走通用求值；否则直接求值。变量表 vars 提供 {name} 替换。
func evaluateTagFormula(formula string, tags map[string]map[string]Value, vars map[string]Value) (Value, error) {
	s := strings.TrimSpace(formula)
	if s == "" {
		return nil, nil
	}
	s = replaceSCADAFunctionCalls(s, tags)
	for name, v := range vars {
		s = strings.ReplaceAll(s, "{"+name+"}", excelFormulaLiteral(v))
		s = strings.ReplaceAll(s, "$"+name, valueToString(v))
	}
	if !isFormulaIdentifier(strings.TrimLeft(s, "-+")) && !strings.HasPrefix(s, "(") && !numericStart(s) && !strings.HasPrefix(s, `"`) {
		return reportFormulaError(s)
	}
	return parseFormula(s, &formulaEvalContext{vars: vars})
}

// numericStart 判断串是否以数字开头（公式字面量快捷路径）。
func numericStart(s string) bool {
	s = strings.TrimSpace(s)
	if s == "" {
		return false
	}
	return (s[0] >= '0' && s[0] <= '9') || s[0] == '.' || s[0] == '-'
}

// evaluateTagTimeFormula 求值标签时间公式：结果收敛为时间值
// （time.Time / 时间戳数字 / 可解析时间字符串）。
func evaluateTagTimeFormula(formula string, tags map[string]map[string]Value, vars map[string]Value) (Value, error) {
	v, err := evaluateTagFormula(formula, tags, vars)
	if err != nil {
		return nil, err
	}
	if v == nil {
		return nil, nil
	}
	if t := reportDateValue(v); !t.IsZero() {
		return formatQueryTime(t), nil
	}
	return v, nil
}

// evaluateDeltaFormula 求值差分公式：delta(field) / rate(field) /
// delta(field, window) —— 从 rows 取时间序列做末-首差分；
// rate 额外除以时间窗秒数。
func evaluateDeltaFormula(formula string, rows []Row, field string) (Value, error) {
	s := strings.ToLower(strings.TrimSpace(formula))
	fn := "delta"
	arg := field
	if strings.HasPrefix(s, "delta(") || strings.HasPrefix(s, "rate(") {
		if strings.HasPrefix(s, "rate(") {
			fn = "rate"
		}
		inner := strings.TrimSuffix(strings.TrimPrefix(s, fn+"("), ")")
		parts := splitFormulaArgs(inner)
		if len(parts) >= 1 {
			arg = strings.Trim(strings.TrimSpace(parts[0]), "'\"")
		}
		if len(parts) >= 2 {
			if d, ok := parseClock(strings.TrimSpace(parts[1])); ok && d > 0 {
				_ = d // window 仅接受校验，差分仍按序列首末时间
			}
		}
	}
	vals := make([]float64, 0, len(rows))
	stamps := make([]float64, 0, len(rows))
	for _, row := range rows {
		f, ok := numericValue(row[arg])
		if !ok {
			continue
		}
		t := dateFieldValue(row, "record_time", "time")
		stamp := float64(0)
		if !t.IsZero() {
			stamp = float64(t.UnixNano())
		}
		vals = append(vals, f)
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
	if a := strings.TrimSpace(alignment); a != "" {
		parts = append(parts, "text-align:"+htmlEscapeAttr(a))
	}
	if c := strings.TrimSpace(color); c != "" {
		parts = append(parts, "color:#"+strings.TrimPrefix(c, "#"))
	}
	if b := strings.TrimSpace(border); b != "" {
		parts = append(parts, htmlCellBorder(b))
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
	for _, f := range fields {
		switch {
		case strings.HasSuffix(f, "px"), f == "0":
			width = f
			if f == "0" {
				width = "0"
			}
		case f == "solid" || f == "dashed" || f == "dotted":
			style = f
		default:
			color = "#" + strings.TrimPrefix(f, "#")
		}
	}
	return fmt.Sprintf("border:%s %s %s", width, style, color)
}

// htmlCellValue 单元格值 → HTML 安全文本。
func htmlCellValue(v Value) string { return htmlEscapeText(valueToString(v)) }

// htmlEscapeText HTML 文本转义。
func htmlEscapeText(s string) string {
	s = strings.ReplaceAll(s, "&", "&amp;")
	s = strings.ReplaceAll(s, "<", "&lt;")
	s = strings.ReplaceAll(s, ">", "&gt;")
	return s
}

// htmlEscapeAttr HTML 属性转义。
func htmlEscapeAttr(s string) string {
	s = strings.ReplaceAll(s, "&", "&amp;")
	s = strings.ReplaceAll(s, `"`, "&quot;")
	s = strings.ReplaceAll(s, "<", "&lt;")
	return s
}

// htmlImageIndexes 从图片对象数组提取 (row, col, index) 顺序的占位索引串列表。
func htmlImageIndexes(items []Value) []string {
	out := make([]string, 0, len(items))
	for i, item := range items {
		m, ok := item.(map[string]Value)
		if !ok {
			continue
		}
		row, col := intOption(m, "row"), intOption(m, "col")
		out = append(out, fmt.Sprintf("%d:%d:%d", row, col, i))
	}
	return out
}

// htmlMergeIndexes 从合并对象数组提取 "row:col:rowSpan:colSpan" 串列表。
func htmlMergeIndexes(items []Value) []string {
	out := make([]string, 0, len(items))
	for _, item := range items {
		m, ok := item.(map[string]Value)
		if !ok {
			continue
		}
		row := intOption(m, "row")
		col := intOption(m, "col")
		rowSpan := intOption(m, "rowspan")
		if rowSpan < 1 {
			rowSpan = 1
		}
		colSpan := intOption(m, "colspan")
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
		m, ok := item.(map[string]Value)
		if !ok {
			continue
		}
		row := intOption(m, "row") + intOption(m, "rowspan") - 1
		col := intOption(m, "col") + intOption(m, "colspan") - 1
		if row > maxRow {
			maxRow = row
		}
		if col > maxCol {
			maxCol = col
		}
	}
	return
}
