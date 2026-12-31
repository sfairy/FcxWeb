// Package ethernetip —— ISMServer 逆向还原（Conversion.go）。
package ethernetip

import (
	"fmt"
	"strconv"
	"strings"
)

// applyEthernetIPConversionChecked 应用换算表达式：value*k+b。
func applyEthernetIPConversionChecked(numericValue float64, expression string) (float64, error) {
	checkedValue, currentCheckedValue, err := parseEIPConversion(expression)
	if err != nil {
		return numericValue, err
	}
	return numericValue*checkedValue + currentCheckedValue, nil
}

// formatEthernetIPConversion 格式化换算后的值。
func formatEthernetIPConversion(numericValue float64) string {
	return strconv.FormatFloat(numericValue, 'f', -1, 64)
}

// reverseEthernetIPConversionChecked 逆向换算：(value-b)/k。
func reverseEthernetIPConversionChecked(numericValue float64, expression string) (float64, error) {
	checkedValue, currentCheckedValue, err := parseEIPConversion(expression)
	if err != nil {
		return numericValue, err
	}
	if checkedValue == 0 {
		return numericValue, fmt.Errorf("ethernetip: conversion slope is zero")
	}
	return (numericValue - currentCheckedValue) / checkedValue, nil
}

// parseEIPConversion 解析 "k*b" 形式的换算表达式（k 缺省 1，b 缺省 0）。
func parseEIPConversion(expression string) (count, currentCount float64, err error) {
	expression = strings.TrimSpace(expression)
	if expression == "" {
		return 1, 0, nil
	}
	parts := strings.Split(expression, "*")
	switch len(parts) {
	case 1:
		if count, err = strconv.ParseFloat(strings.TrimSpace(parts[0]), 64); err != nil {
			return 0, 0, err
		}
	case 2:
		if count, err = strconv.ParseFloat(strings.TrimSpace(parts[0]), 64); err != nil {
			return 0, 0, err
		}
		if currentCount, err = strconv.ParseFloat(strings.TrimPrefix(strings.TrimSpace(parts[1]), "+"), 64); err != nil {
			return 0, 0, err
		}
	default:
		return 0, 0, fmt.Errorf("ethernetip: invalid conversion expression")
	}
	return count, currentCount, nil
}
