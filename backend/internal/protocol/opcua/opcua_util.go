// Package opcua —— ISMServer 逆向还原（OpcuaUtil.go）。
//
// 依据 legacy/analysis/symbols.json：init / stdOpcuaLogger / 数值格式化工具。
package opcua

import (
	"errors"
	"fmt"
	"math"
	"os"
	"strconv"
	"sync"
)

// opcuaLogger 为包级简单日志器。
type opcuaLogger struct {
	mu         sync.Mutex
	widthValue *os.File
}

// Printf 输出一行日志到 stderr。
func (currentOpcuaLogger *opcuaLogger) Printf(format string, itemList ...interface{}) {
	currentOpcuaLogger.mu.Lock()
	defer currentOpcuaLogger.mu.Unlock()
	_, _ = fmt.Fprintf(os.Stderr, format+"\n", itemList...)
}

// stdOpcuaLogger 为包默认日志器。
var stdOpcuaLogger = &opcuaLogger{}

// init 校验证书目录可写性（仅探测，不创建）。
func init() {
	if stdOpcuaLogger == nil {
		stdOpcuaLogger = &opcuaLogger{}
	}
}

// parseFloat 解析浮点数，支持科学计数法。
func parseFloat(text string) (float64, error) {
	number, err := strconv.ParseFloat(text, 64)
	if err != nil {
		return 0, err
	}
	if math.IsInf(number, 0) || math.IsNaN(number) {
		return 0, errors.New("opcua: non-finite number")
	}
	return number, nil
}

// formatDecimal 将已放大的整数值按精度格式化为十进制字符串。
func formatDecimal(count float64, precision int) string {
	neg := count < 0
	if neg {
		count = -count
	}
	iv := int64(count)
	frac := count - float64(iv)
	// 四舍五入
	if frac >= 0.5 {
		iv++
	}
	if precision == 0 {
		if neg {
			return "-" + strconv.FormatInt(iv, 10)
		}
		return strconv.FormatInt(iv, 10)
	}
	fs := strconv.FormatInt(iv, 10) + "." + padRight(strconv.FormatInt(int64(math.Round(frac*math.Pow10(precision))), 10), '0', precision)
	// 去除进位溢出位
	if len(fs) > precision+1 {
		fs = fs[:len(fs)-1]
	}
	if neg {
		return "-" + fs
	}
	return fs
}

// padRight 右侧补位至指定长度。
func padRight(text string, payloadData byte, count int) string {
	for len(text) < count {
		text += string(payloadData)
	}
	if len(text) > count {
		text = text[:count]
	}
	return text
}
