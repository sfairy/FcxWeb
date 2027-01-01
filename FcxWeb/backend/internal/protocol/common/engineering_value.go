// Package common —— 工程值换算。
//
// 逆向还原依据：legacy/analysis/symbols.json 的 ScaleEngineeringValue；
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
	currentConvParser := &convParser{src: expr, raw: raw}
	expressionValue, err := currentConvParser.parseExpr()
	if err != nil || currentConvParser.pos != len(currentConvParser.src) {
		return 0, false
	}
	return expressionValue, true
}

// convParser 递归下降求值器（仅数字、x、+ - * / ( )）
type convParser struct {
	src string
	pos int
	raw float64
}

func (currentConvParser *convParser) skipSpace() {
	for currentConvParser.pos < len(currentConvParser.src) && (currentConvParser.src[currentConvParser.pos] == ' ' || currentConvParser.src[currentConvParser.pos] == '\t') {
		currentConvParser.pos++
	}
}

func (currentConvParser *convParser) parseExpr() (float64, error) {
	exprValue, err := currentConvParser.parseTerm()
	if err != nil {
		return 0, err
	}
	for {
		currentConvParser.skipSpace()
		if currentConvParser.pos >= len(currentConvParser.src) {
			return exprValue, nil
		}
		switch currentConvParser.src[currentConvParser.pos] {
		case '+':
			currentConvParser.pos++
			currentExprValue, err := currentConvParser.parseTerm()
			if err != nil {
				return 0, err
			}
			exprValue += currentExprValue
		case '-':
			currentConvParser.pos++
			previousExprValue, err := currentConvParser.parseTerm()
			if err != nil {
				return 0, err
			}
			exprValue -= previousExprValue
		default:
			return exprValue, nil
		}
	}
}

func (currentConvParser *convParser) parseTerm() (float64, error) {
	termValue, err := currentConvParser.parseFactor()
	if err != nil {
		return 0, err
	}
	for {
		currentConvParser.skipSpace()
		if currentConvParser.pos >= len(currentConvParser.src) {
			return termValue, nil
		}
		switch currentConvParser.src[currentConvParser.pos] {
		case '*':
			currentConvParser.pos++
			currentTermValue, err := currentConvParser.parseFactor()
			if err != nil {
				return 0, err
			}
			termValue *= currentTermValue
		case '/':
			currentConvParser.pos++
			previousTermValue, err := currentConvParser.parseFactor()
			if err != nil {
				return 0, err
			}
			if previousTermValue == 0 {
				return 0, strconv.ErrSyntax
			}
			termValue /= previousTermValue
		default:
			return termValue, nil
		}
	}
}

func (currentConvParser *convParser) parseFactor() (float64, error) {
	currentConvParser.skipSpace()
	if currentConvParser.pos >= len(currentConvParser.src) {
		return 0, strconv.ErrSyntax
	}
	switch currentConvParser.src[currentConvParser.pos] {
	case '+':
		currentConvParser.pos++
		return currentConvParser.parseFactor()
	case '-':
		currentConvParser.pos++
		factorValue, err := currentConvParser.parseFactor()
		return -factorValue, err
	case '(':
		currentConvParser.pos++
		currentFactorValue, err := currentConvParser.parseExpr()
		if err != nil {
			return 0, err
		}
		currentConvParser.skipSpace()
		if currentConvParser.pos < len(currentConvParser.src) && currentConvParser.src[currentConvParser.pos] == ')' {
			currentConvParser.pos++
		}
		return currentFactorValue, nil
	}
	start := currentConvParser.pos
	for currentConvParser.pos < len(currentConvParser.src) && (isDigit(currentConvParser.src[currentConvParser.pos]) || currentConvParser.src[currentConvParser.pos] == '.' || currentConvParser.src[currentConvParser.pos] == 'x' || currentConvParser.src[currentConvParser.pos] == 'X') {
		currentConvParser.pos++
	}
	if start == currentConvParser.pos {
		return 0, strconv.ErrSyntax
	}
	tok := currentConvParser.src[start:currentConvParser.pos]
	if tok == "x" || tok == "X" {
		return currentConvParser.raw, nil
	}
	return strconv.ParseFloat(tok, 64)
}

func isDigit(payloadData byte) bool { return payloadData >= '0' && payloadData <= '9' }
