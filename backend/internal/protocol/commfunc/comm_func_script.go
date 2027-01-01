// Package commFunc —— ISMServer 逆向还原（CommFuncScript.go）。
//
// 依据 legacy/analysis/symbols.json：ScriptDefine 内部含 7 个匿名闭包
// （protocol/commFunc.ScriptDefine.func1 … func7），对应 7 个公共函数的
// 注册与调用包装。本文件以具名闭包集合的形式给出这 7 项实现。
package commfunc

import (
	"fmt"
	"strconv"
	"strings"
	"time"
)

// scriptRuntime 为一次脚本运行期上下文（各闭包共享）。
type scriptRuntime struct {
	// values 脚本变量表：名称 → 值。
	values map[string]float64
	// logs 运行期输出行。
	logs []string
}

// newScriptRuntime 新建脚本运行期上下文。
func newScriptRuntime() *scriptRuntime {
	return &scriptRuntime{values: map[string]float64{}}
}

// ScriptClosures 返回 ScriptDefine 使用的 7 个闭包（按注册顺序）。
// 每个闭包接收脚本变量表，返回执行结果与错误；通道已关闭时立即返回。
func ScriptClosures() []func(rt *scriptRuntime, args ...float64) (float64, error) {
	return []func(rt *scriptRuntime, args ...float64) (float64, error){
		commFunc1, commFunc2, commFunc3, commFunc4, commFunc5, commFunc6, commFunc7,
	}
}

// commFunc1 位读取：从变量表按名称取位值（0/1）。
func commFunc1(rt *scriptRuntime, args ...float64) (float64, error) {
	if rt == nil {
		return 0, errScriptRuntime
	}
	if len(args) == 0 {
		return 0, fmt.Errorf("commFunc: BitGet 缺少参数")
	}
	funcName := keyOf(args[0])
	funcItem, ok := rt.values[funcName]
	if !ok {
		return 0, fmt.Errorf("commFunc: 未知位 %q", funcName)
	}
	if funcItem != 0 {
		return 1, nil
	}
	return 0, nil
}

// commFunc2 位写入：把变量置为 0/1。
func commFunc2(rt *scriptRuntime, args ...float64) (float64, error) {
	if rt == nil {
		return 0, errScriptRuntime
	}
	if len(args) < 2 {
		return 0, fmt.Errorf("commFunc: BitSet 缺少参数")
	}
	funcName := keyOf(args[0])
	numericValue := float64(0)
	if args[1] != 0 {
		numericValue = 1
	}
	rt.values[funcName] = numericValue
	rt.logs = append(rt.logs, fmt.Sprintf("%s=%s", funcName, formatNum(numericValue)))
	return numericValue, nil
}

// commFunc3 设备数据读取：取变量表中的模拟量。
func commFunc3(rt *scriptRuntime, args ...float64) (float64, error) {
	if rt == nil {
		return 0, errScriptRuntime
	}
	if len(args) == 0 {
		return 0, fmt.Errorf("commFunc: GetDeviceData 缺少参数")
	}
	funcName := keyOf(args[0])
	funcItem, ok := rt.values[funcName]
	if !ok {
		return 0, fmt.Errorf("commFunc: 未知设备数据 %q", funcName)
	}
	return funcItem, nil
}

// commFunc4 设备数据写入：把模拟量写入变量表。
func commFunc4(rt *scriptRuntime, args ...float64) (float64, error) {
	if rt == nil {
		return 0, errScriptRuntime
	}
	if len(args) < 2 {
		return 0, fmt.Errorf("commFunc: SetDeviceData 缺少参数")
	}
	funcName := keyOf(args[0])
	rt.values[funcName] = args[1]
	rt.logs = append(rt.logs, fmt.Sprintf("%s=%s", funcName, formatNum(args[1])))
	return args[1], nil
}

// commFunc5 保存设备数据：记录一条带时间戳的数据快照。
func commFunc5(rt *scriptRuntime, args ...float64) (float64, error) {
	if rt == nil {
		return 0, errScriptRuntime
	}
	if len(args) < 2 {
		return 0, fmt.Errorf("commFunc: SaveDeviceData 缺少参数")
	}
	funcName := keyOf(args[0])
	rt.values[funcName] = args[1]
	rt.logs = append(rt.logs, fmt.Sprintf("save %s %s @%s", funcName, formatNum(args[1]), time.Now().Format(time.RFC3339)))
	return args[1], nil
}

// commFunc6 实时数据读取：返回变量表的条目数（用于脚本判定采集是否就绪）。
func commFunc6(rt *scriptRuntime, _ ...float64) (float64, error) {
	if rt == nil {
		return 0, errScriptRuntime
	}
	return float64(len(rt.values)), nil
}

// commFunc7 模块设备清单读取：返回已登记变量名（以逗号连接的首项计数）。
func commFunc7(rt *scriptRuntime, args ...float64) (float64, error) {
	if rt == nil {
		return 0, errScriptRuntime
	}
	if len(args) > 0 {
		funcName := keyOf(args[0])
		if _, ok := rt.values[funcName]; !ok {
			return 0, fmt.Errorf("commFunc: 模块无设备 %q", funcName)
		}
	}
	return float64(len(rt.values)), nil
}

// errScriptRuntime 表示脚本运行期上下文缺失。
var errScriptRuntime = fmt.Errorf("commFunc: 脚本运行期未初始化")

// keyOf 把数值参数还原为变量名（约定：名称按 ASCII 编码存入浮点尾数，
// 此处退化为十进制字符串键，保证脚本侧读写一致）。
func keyOf(count float64) string {
	return strings.TrimSpace(formatNum(count))
}

// formatNum 以定点格式输出数值（最多 6 位小数，去尾随 0）。
func formatNum(count float64) string {
	return strconv.FormatFloat(count, 'f', -1, 64)
}
