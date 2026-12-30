// Package fins —— ISMServer 逆向还原（conversion.go）。
package fins

import (
	"fmt"
	"strconv"
	"strings"
)

// applyFinsConversionChecked 应用换算表达式：value*k+b；表达式非法返回错误。
func applyFinsConversionChecked(value float64, expression string) (float64, error) {
	value2, value3, err := parseConversion(expression)
	if err != nil {
		return value, err
	}
	return value*value2 + value3, nil
}

// formatFinsConversion 格式化换算后的值为字符串。
func formatFinsConversion(value float64) string {
	return strconv.FormatFloat(value, 'f', -1, 64)
}

// reverseFinsConversionChecked 逆向换算：(value-b)/k。
func reverseFinsConversionChecked(value float64, expression string) (float64, error) {
	value2, value3, err := parseConversion(expression)
	if err != nil {
		return value, err
	}
	if value2 == 0 {
		return value, fmt.Errorf("fins: conversion slope is zero")
	}
	return (value - value3) / value2, nil
}

// parseConversion 解析 "k*b" 形式的换算表达式（k 缺省 1，b 缺省 0）。
func parseConversion(expression string) (count, count2 float64, err error) {
	expression = strings.TrimSpace(expression)
	if expression == "" {
		return 1, 0, nil
	}
	parts := strings.Split(expression, "*")
	switch len(parts) {
	case 1:
		count, err = strconv.ParseFloat(strings.TrimSpace(parts[0]), 64)
		if err != nil {
			return 0, 0, err
		}
		count2 = 0
	case 2:
		if count, err = strconv.ParseFloat(strings.TrimSpace(parts[0]), 64); err != nil {
			return 0, 0, err
		}
		if count2, err = strconv.ParseFloat(strings.TrimPrefix(strings.TrimSpace(parts[1]), "+"), 64); err != nil {
			return 0, 0, err
		}
	default:
		return 0, 0, fmt.Errorf("fins: invalid conversion expression")
	}
	return count, count2, nil
}
