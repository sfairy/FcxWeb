// Package comli —— ISMServer 逆向还原（conversion.go）。
package comli

import (
	"strconv"
	"strings"
)

// applyConversion 应用换算表达式 k*b：value*k+b；表达式非法时原样返回。
func applyConversion(value float64, expression string) float64 {
	expression = strings.TrimSpace(expression)
	if expression == "" {
		return value
	}
	parts := strings.Split(expression, "*")
	switch len(parts) {
	case 1:
		if number, err := strconv.ParseFloat(strings.TrimSpace(parts[0]), 64); err == nil {
			return value * number
		}
	case 2:
		number2, err1 := strconv.ParseFloat(strings.TrimSpace(parts[0]), 64)
		number3, err2 := strconv.ParseFloat(strings.TrimPrefix(strings.TrimSpace(parts[1]), "+"), 64)
		if err1 == nil && err2 == nil {
			return value*number2 + number3
		}
	}
	return value
}
