// Package ISMScript —— ISMServer 逆向还原（ExecScript.go）。
// 使用 anko 脚本引擎执行脚本并注入设备读写函数。
package ismscript

import (
	"context"
	"errors"
	"fmt"
	"strings"
	"sync"
	"time"

	ankoenv "github.com/mattn/anko/env"
	ankovm "github.com/mattn/anko/vm"

	ismfunc "fcxweb/backend/internal/task/ismscript/ismfunc"
)

type ScriptResult struct {
	Success    bool        `json:"success"`
	Result     interface{} `json:"result"`
	Logs       []string    `json:"logs"`
	Error      string      `json:"error,omitempty"`
	DurationMs int64       `json:"duration_ms"`
}

func ExecuteScript(projectUUID, script string, extra map[string]interface{}) (scriptResultResult ScriptResult) {
	start := time.Now()
	var logs []string
	var mu sync.Mutex
	appendLog := func(format string, args ...interface{}) {
		mu.Lock()
		logs = append(logs, fmt.Sprintf(format, args...))
		mu.Unlock()
	}
	defer func() {
		if scriptValue := recover(); scriptValue != nil {
			scriptResultResult.Success = false
			scriptResultResult.Error = fmt.Sprintf("脚本执行异常: %v", scriptValue)
			scriptResultResult.Logs = logs
			scriptResultResult.DurationMs = time.Since(start).Milliseconds()
		}
	}()
	script = strings.TrimSpace(script)
	if script == "" {
		scriptResultResult.Error = "脚本内容为空"
		return
	}
	env := ankoenv.NewEnv()
	bind := func(itemName string, rawFieldValue interface{}) {
		if err := env.Define(itemName, rawFieldValue); err != nil {
			appendLog("绑定符号 %s 失败: %v", itemName, err)
		}
	}
	bind("project", projectUUID)
	bind("println", func(args ...interface{}) { appendLog("%s", joinArgs(args)) })
	bind("Println", func(args ...interface{}) { appendLog("%s", joinArgs(args)) })
	bind("log", func(args ...interface{}) { appendLog("%s", joinArgs(args)) })
	bind("GetDeviceData", ismfunc.GetDeviceData)
	bind("GetDeviceDataForProject", ismfunc.GetDeviceDataForProject)
	bind("GetDeviceRealData", ismfunc.GetDeviceRealData)
	bind("GetDeviceRealDataForProject", ismfunc.GetDeviceRealDataForProject)
	bind("SetDeviceData", ismfunc.SetDeviceData)
	bind("SetDeviceDataForProject", ismfunc.SetDeviceDataForProject)
	bind("SaveDeviceData", ismfunc.SaveDeviceData)
	bind("BitGet", ismfunc.BitGet)
	bind("BitSet", ismfunc.BitSet)
	bind("GetModuleDeviceList", ismfunc.GetModuleDeviceList)
	bind("GetLocalHistoryData", ismfunc.GetLocalHistoryData)
	bind("ExecCommand", ismfunc.ExecCommand)
	bind("RequestRESTApi", ismfunc.RequestRESTApi)
	bind("ISMGoAppPage", ismfunc.ISMGoAppPage)
	bind("ISMSpeeker", ismfunc.ISMSpeeker)
	bind("RecordVideo", ismfunc.RecordVideo)
	bind("SnapImage", ismfunc.SnapImage)
	for scriptKey, currentScriptValue := range extra {
		bind(scriptKey, currentScriptValue)
	}
	previousScriptValue, err := runWithTimeout(env, script, 30*time.Second)
	scriptResultResult.Logs = logs
	scriptResultResult.DurationMs = time.Since(start).Milliseconds()
	if err != nil {
		scriptResultResult.Error = err.Error()
		return
	}
	scriptResultResult.Success = true
	scriptResultResult.Result = previousScriptValue
	return
}

func joinArgs(args []interface{}) string {
	parts := make([]string, 0, len(args))
	for _, argsValue := range args {
		parts = append(parts, fmt.Sprint(argsValue))
	}
	return strings.Join(parts, " ")
}

func runWithTimeout(env *ankoenv.Env, script string, timeout time.Duration) (interface{}, error) {
	ctx, cancel := context.WithTimeout(context.Background(), timeout)
	defer cancel()
	type result struct {
		rawFieldValue interface{}
		elementItem   error
	}
	ch := make(chan result, 1)
	go func() {
		defer func() {
			if timeoutValue := recover(); timeoutValue != nil {
				ch <- result{nil, fmt.Errorf("脚本 panic: %v", timeoutValue)}
			}
		}()
		for _, mod := range []string{"os", "fmt", "strings", "math", "time", "json", "regexp"} {
			_, _ = env.NewModule(mod)
		}
		textContent, observedTextValue := ankovm.ExecuteContext(ctx, env, nil, script)
		ch <- result{textContent, observedTextValue}
	}()
	select {
	case currentTimeoutValue := <-ch:
		return currentTimeoutValue.rawFieldValue, currentTimeoutValue.elementItem
	case <-ctx.Done():
		if errors.Is(ctx.Err(), context.DeadlineExceeded) {
			return nil, fmt.Errorf("脚本执行超时（%s）", timeout)
		}
		return nil, ctx.Err()
	}
}
