// Package comli —— ISMServer 逆向还原（Conversion.go）。
package comli

import (
	"strconv"
	"strings"
)

// applyConversion 应用换算表达式 k*b：value*k+b；表达式非法时原样返回。
func applyConversion(numericValue float64, expression string) float64 {
	expression = strings.TrimSpace(expression)
	if expression == "" {
		return numericValue
	}
	parts := strings.Split(expression, "*")
	switch len(parts) {
	case 1:
		if number, err := strconv.ParseFloat(strings.TrimSpace(parts[0]), 64); err == nil {
			return numericValue * number
		}
	case 2:
		currentNumber, conversionError := strconv.ParseFloat(strings.TrimSpace(parts[0]), 64)
		previousNumber, currentConversionError := strconv.ParseFloat(strings.TrimPrefix(strings.TrimSpace(parts[1]), "+"), 64)
		if conversionError == nil && currentConversionError == nil {
			return numericValue*currentNumber + previousNumber
		}
	}
	return numericValue
}
