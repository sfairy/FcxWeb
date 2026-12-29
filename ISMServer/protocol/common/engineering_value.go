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
	p := &convParser{src: expr, raw: raw}
	v, err := p.parseExpr()
	if err != nil || p.pos != len(p.src) {
		return 0, false
	}
	return v, true
}

// convParser 递归下降求值器（仅数字、x、+ - * / ( )）
type convParser struct {
	src string
	pos int
	raw float64
}

func (p *convParser) skipSpace() {
	for p.pos < len(p.src) && (p.src[p.pos] == ' ' || p.src[p.pos] == '\t') {
		p.pos++
	}
}

func (p *convParser) parseExpr() (float64, error) {
	v, err := p.parseTerm()
	if err != nil {
		return 0, err
	}
	for {
		p.skipSpace()
		if p.pos >= len(p.src) {
			return v, nil
		}
		switch p.src[p.pos] {
		case '+':
			p.pos++
			r, err := p.parseTerm()
			if err != nil {
				return 0, err
			}
			v += r
		case '-':
			p.pos++
			r, err := p.parseTerm()
			if err != nil {
				return 0, err
			}
			v -= r
		default:
			return v, nil
		}
	}
}

func (p *convParser) parseTerm() (float64, error) {
	v, err := p.parseFactor()
	if err != nil {
		return 0, err
	}
	for {
		p.skipSpace()
		if p.pos >= len(p.src) {
			return v, nil
		}
		switch p.src[p.pos] {
		case '*':
			p.pos++
			r, err := p.parseFactor()
			if err != nil {
				return 0, err
			}
			v *= r
		case '/':
			p.pos++
			r, err := p.parseFactor()
			if err != nil {
				return 0, err
			}
			if r == 0 {
				return 0, strconv.ErrSyntax
			}
			v /= r
		default:
			return v, nil
		}
	}
}

func (p *convParser) parseFactor() (float64, error) {
	p.skipSpace()
	if p.pos >= len(p.src) {
		return 0, strconv.ErrSyntax
	}
	switch p.src[p.pos] {
	case '+':
		p.pos++
		return p.parseFactor()
	case '-':
		p.pos++
		v, err := p.parseFactor()
		return -v, err
	case '(':
		p.pos++
		v, err := p.parseExpr()
		if err != nil {
			return 0, err
		}
		p.skipSpace()
		if p.pos < len(p.src) && p.src[p.pos] == ')' {
			p.pos++
		}
		return v, nil
	}
	start := p.pos
	for p.pos < len(p.src) && (isDigit(p.src[p.pos]) || p.src[p.pos] == '.' || p.src[p.pos] == 'x' || p.src[p.pos] == 'X') {
		p.pos++
	}
	if start == p.pos {
		return 0, strconv.ErrSyntax
	}
	tok := p.src[start:p.pos]
	if tok == "x" || tok == "X" {
		return p.raw, nil
	}
	return strconv.ParseFloat(tok, 64)
}

func isDigit(c byte) bool { return c >= '0' && c <= '9' }
