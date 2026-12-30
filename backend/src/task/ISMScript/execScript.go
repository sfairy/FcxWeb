// Package ISMScript —— ISMServer 逆向还原（execScript.go）。
// 使用 anko 脚本引擎执行脚本并注入设备读写函数。
package ISMScript

import (
	"context"
	"errors"
	"fmt"
	"strings"
	"sync"
	"time"

	ankoenv "github.com/mattn/anko/env"
	ankovm "github.com/mattn/anko/vm"

	ismfunc "ISMServer/task/ISMScript/func"
)

type ScriptResult struct {
	Success    bool        `json:"success"`
	Result     interface{} `json:"result"`
	Logs       []string    `json:"logs"`
	Error      string      `json:"error,omitempty"`
	DurationMs int64       `json:"duration_ms"`
}

func ExecuteScript(projectUUID, script string, extra map[string]interface{}) (res ScriptResult) {
	start := time.Now()
	var logs []string
	var mu sync.Mutex
	appendLog := func(format string, args ...interface{}) {
		mu.Lock()
		logs = append(logs, fmt.Sprintf(format, args...))
		mu.Unlock()
	}
	defer func() {
		if value := recover(); value != nil {
			res.Success = false
			res.Error = fmt.Sprintf("脚本执行异常: %v", value)
			res.Logs = logs
			res.DurationMs = time.Since(start).Milliseconds()
		}
	}()
	script = strings.TrimSpace(script)
	if script == "" {
		res.Error = "脚本内容为空"
		return
	}
	env := ankoenv.NewEnv()
	bind := func(name string, value2 interface{}) {
		if err := env.Define(name, value2); err != nil {
			appendLog("绑定符号 %s 失败: %v", name, err)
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
	for key, value3 := range extra {
		bind(key, value3)
	}
	val, err := runWithTimeout(env, script, 30*time.Second)
	res.Logs = logs
	res.DurationMs = time.Since(start).Milliseconds()
	if err != nil {
		res.Error = err.Error()
		return
	}
	res.Success = true
	res.Result = val
	return
}

func joinArgs(args []interface{}) string {
	parts := make([]string, 0, len(args))
	for _, value := range args {
		parts = append(parts, fmt.Sprint(value))
	}
	return strings.Join(parts, " ")
}

func runWithTimeout(env *ankoenv.Env, script string, timeout time.Duration) (interface{}, error) {
	ctx, cancel := context.WithTimeout(context.Background(), timeout)
	defer cancel()
	type result struct {
		v interface{}
		e error
	}
	ch := make(chan result, 1)
	go func() {
		defer func() {
			if value := recover(); value != nil {
				ch <- result{nil, fmt.Errorf("脚本 panic: %v", value)}
			}
		}()
		for _, mod := range []string{"os", "fmt", "strings", "math", "time", "json", "regexp"} {
			_, _ = env.NewModule(mod)
		}
		value2, value3 := ankovm.ExecuteContext(ctx, env, nil, script)
		ch <- result{value2, value3}
	}()
	select {
	case value4 := <-ch:
		return value4.v, value4.e
	case <-ctx.Done():
		if errors.Is(ctx.Err(), context.DeadlineExceeded) {
			return nil, fmt.Errorf("脚本执行超时（%s）", timeout)
		}
		return nil, ctx.Err()
	}
}
