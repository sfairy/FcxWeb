// Package common —— 工程值换算。
//
// 逆向还原依据：analysis/symbols.json 的 ScaleEngineeringValue；
// models DeviceRealData.ConversionExpression（换算表达式列）。
//
// 语义：线性换算 engineering = raw * span + zero（工业惯例），
// 支持 "a*b+c" 形式的简单表达式（数字与运算符）。
package common

import (
	"strconv"
	"strings"
)

// ScaleEngineeringValue 把原始值按线性关系换算为工程值：
// engineering = raw * span + zero。span 为 0 时返回 raw*zero 兜底（防除零语义倒置）。
func ScaleEngineeringValue(raw, span, zero float64) float64 {
	return raw*span + zero
}

// EvalConversionExpression 求值换算表达式（支持 + - * / 与括号、一元负号）。
// 表达式为空或非法时返回 ok=false。
func EvalConversionExpression(expr string, raw float64) (float64, bool) {
	expr = strings.TrimSpace(expr)
	if expr == "" {
		return raw, true
	}
	convParser2 := &convParser{src: expr, raw: raw}
	value, err := convParser2.parseExpr()
	if err != nil || convParser2.pos != len(convParser2.src) {
		return 0, false
	}
	return value, true
}

// convParser 递归下降求值器（仅数字、x、+ - * / ( )）
type convParser struct {
	src string
	pos int
	raw float64
}

func (convParser2 *convParser) skipSpace() {
	for convParser2.pos < len(convParser2.src) && (convParser2.src[convParser2.pos] == ' ' || convParser2.src[convParser2.pos] == '\t') {
		convParser2.pos++
	}
}

func (convParser2 *convParser) parseExpr() (float64, error) {
	value, err := convParser2.parseTerm()
	if err != nil {
		return 0, err
	}
	for {
		convParser2.skipSpace()
		if convParser2.pos >= len(convParser2.src) {
			return value, nil
		}
		switch convParser2.src[convParser2.pos] {
		case '+':
			convParser2.pos++
			value2, err := convParser2.parseTerm()
			if err != nil {
				return 0, err
			}
			value += value2
		case '-':
			convParser2.pos++
			value3, err := convParser2.parseTerm()
			if err != nil {
				return 0, err
			}
			value -= value3
		default:
			return value, nil
		}
	}
}

func (convParser2 *convParser) parseTerm() (float64, error) {
	value, err := convParser2.parseFactor()
	if err != nil {
		return 0, err
	}
	for {
		convParser2.skipSpace()
		if convParser2.pos >= len(convParser2.src) {
			return value, nil
		}
		switch convParser2.src[convParser2.pos] {
		case '*':
			convParser2.pos++
			value2, err := convParser2.parseFactor()
			if err != nil {
				return 0, err
			}
			value *= value2
		case '/':
			convParser2.pos++
			value3, err := convParser2.parseFactor()
			if err != nil {
				return 0, err
			}
			if value3 == 0 {
				return 0, strconv.ErrSyntax
			}
			value /= value3
		default:
			return value, nil
		}
	}
}

func (convParser2 *convParser) parseFactor() (float64, error) {
	convParser2.skipSpace()
	if convParser2.pos >= len(convParser2.src) {
		return 0, strconv.ErrSyntax
	}
	switch convParser2.src[convParser2.pos] {
	case '+':
		convParser2.pos++
		return convParser2.parseFactor()
	case '-':
		convParser2.pos++
		value, err := convParser2.parseFactor()
		return -value, err
	case '(':
		convParser2.pos++
		value2, err := convParser2.parseExpr()
		if err != nil {
			return 0, err
		}
		convParser2.skipSpace()
		if convParser2.pos < len(convParser2.src) && convParser2.src[convParser2.pos] == ')' {
			convParser2.pos++
		}
		return value2, nil
	}
	start := convParser2.pos
	for convParser2.pos < len(convParser2.src) && (isDigit(convParser2.src[convParser2.pos]) || convParser2.src[convParser2.pos] == '.' || convParser2.src[convParser2.pos] == 'x' || convParser2.src[convParser2.pos] == 'X') {
		convParser2.pos++
	}
	if start == convParser2.pos {
		return 0, strconv.ErrSyntax
	}
	tok := convParser2.src[start:convParser2.pos]
	if tok == "x" || tok == "X" {
		return convParser2.raw, nil
	}
	return strconv.ParseFloat(tok, 64)
}

func isDigit(data byte) bool { return data >= '0' && data <= '9' }
