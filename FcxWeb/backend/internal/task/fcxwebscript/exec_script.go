// Package FcxWebScript —— FcxWeb 逆向还原（ExecScript.go）。
// 使用 anko 脚本引擎执行脚本并注入设备读写函数。
package fcxwebscript

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"strings"
	"sync"
	"time"

	ankoenv "github.com/mattn/anko/env"
	_ "github.com/mattn/anko/packages"
	ankovm "github.com/mattn/anko/vm"

	"fcxweb/backend/internal/models"
	fcxwebfunc "fcxweb/backend/internal/task/fcxwebscript/fcxwebfunc"
)

type ScriptResult struct {
	Success    bool        `json:"success"`
	Result     interface{} `json:"result"`
	Logs       []string    `json:"logs"`
	Error      string      `json:"error,omitempty"`
	DurationMs int64       `json:"duration_ms"`
}

// ExecuteScript 兼容入口：手动/默认触发执行脚本。
func ExecuteScript(projectUUID, script string, extra map[string]interface{}) ScriptResult {
	scriptUUID := ""
	triggerType := "manual"
	actorUUID := ""
	if extra != nil {
		if value, ok := extra["scriptUuid"].(string); ok {
			scriptUUID = value
		}
		if value, ok := extra["triggerType"].(string); ok && value != "" {
			triggerType = value
		}
		if value, ok := extra["actorUuid"].(string); ok {
			actorUUID = value
		}
	}
	return ExecuteScriptWithContext(context.Background(), projectUUID, scriptUUID, script, triggerType, actorUUID, extra)
}

// ExecuteScriptWithContext 带取消/超时上下文的脚本执行入口，并落库执行记录。
func ExecuteScriptWithContext(ctx context.Context, projectUUID, scriptUUID, script, triggerType, actorUUID string, extra map[string]interface{}) (scriptResultResult ScriptResult) {
	start := time.Now()
	var logs []string
	var mu sync.Mutex
	appendLog := func(format string, args ...interface{}) {
		mu.Lock()
		logs = append(logs, fmt.Sprintf(format, args...))
		mu.Unlock()
	}
	if ctx == nil {
		ctx = context.Background()
	}
	runCtx, cancel := context.WithTimeout(ctx, 30*time.Second)
	defer cancel()
	scriptName := ""
	scriptType := 0
	if extra != nil {
		scriptName = fmt.Sprint(extra["scriptName"])
		if scriptName == "<nil>" {
			scriptName = ""
		}
		if typed, ok := extra["scriptType"].(int); ok {
			scriptType = typed
		}
	}
	record := func() {
		scriptResultResult.Logs = logs
		scriptResultResult.DurationMs = time.Since(start).Milliseconds()
		params := ""
		if extra != nil {
			if raw, err := json.Marshal(extra); err == nil {
				params = string(raw)
			}
		}
		recordScriptRun(projectUUID, scriptUUID, scriptName, scriptType, triggerType, actorUUID, params, scriptResultResult)
	}
	defer func() {
		if scriptValue := recover(); scriptValue != nil {
			scriptResultResult.Success = false
			scriptResultResult.Error = fmt.Sprintf("脚本执行异常: %v", scriptValue)
			record()
		}
	}()
	script = strings.TrimSpace(script)
	if script == "" {
		scriptResultResult.Error = "脚本内容为空"
		record()
		return
	}
	extraNames := make([]string, 0, len(extra))
	for key := range extra {
		extraNames = append(extraNames, key)
	}
	if err := ValidateScript(script, extraNames...); err != nil {
		scriptResultResult.Error = err.Error()
		record()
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
	bind("GetDeviceData", func(nodeID string) (string, error) {
		return fcxwebfunc.GetDeviceDataForProject(projectUUID, nodeID)
	})
	bind("GetDeviceDataForProject", fcxwebfunc.GetDeviceDataForProject)
	bind("GetDeviceRealData", func(nodeID string) (interface{}, error) {
		return fcxwebfunc.GetDeviceRealDataForProject(projectUUID, nodeID)
	})
	bind("GetDeviceRealDataForProject", fcxwebfunc.GetDeviceRealDataForProject)
	bind("SetDeviceData", func(nodeID string, rawFieldValue any, saveHistory ...bool) error {
		if err := fcxwebfunc.SetDeviceDataForProject(projectUUID, nodeID, rawFieldValue); err != nil {
			return err
		}
		if len(saveHistory) > 0 && saveHistory[0] {
			return fcxwebfunc.SaveDeviceDataForProject(projectUUID, nodeID)
		}
		return nil
	})
	bind("SetDeviceDataForProject", func(project, nodeID string, rawFieldValue any, saveHistory ...bool) error {
		if err := fcxwebfunc.SetDeviceDataForProject(project, nodeID, rawFieldValue); err != nil {
			return err
		}
		if len(saveHistory) > 0 && saveHistory[0] {
			return fcxwebfunc.SaveDeviceDataForProject(project, nodeID)
		}
		return nil
	})
	bind("SaveDeviceData", func(nodeID string) error {
		return fcxwebfunc.SaveDeviceDataForProject(projectUUID, nodeID)
	})
	bind("SaveDeviceDataForProject", fcxwebfunc.SaveDeviceDataForProject)
	bind("BitGet", func(nodeID string, bit int) (bool, error) {
		return fcxwebfunc.BitGetForProject(projectUUID, nodeID, bit)
	})
	bind("BitSet", func(nodeID string, bit int, on bool) error {
		return fcxwebfunc.BitSetForProject(projectUUID, nodeID, bit, on)
	})
	bind("GetModuleDeviceList", func(moduleType string) ([]string, error) {
		return fcxwebfunc.GetModuleDeviceListForProject(projectUUID, moduleType)
	})
	bind("GetModuleDeviceListForProject", fcxwebfunc.GetModuleDeviceListForProject)
	bind("GetLocalHistoryData", fcxwebfunc.GetLocalHistoryData)
	bind("GetRemoteDbData", fcxwebfunc.GetRemoteDbData)
	bind("ExecCommand", fcxwebfunc.ExecCommand)
	bind("RequestRESTApi", fcxwebfunc.RequestRESTApi)
	bind("FcxWebGoAppPage", fcxwebfunc.FcxWebGoAppPage)
	bind("FcxWebSpeeker", fcxwebfunc.FcxWebSpeeker)
	bind("RecordVideo", fcxwebfunc.RecordVideo)
	bind("SnapImage", fcxwebfunc.SnapImage)
	defineSafeModules(env)
	for scriptKey, currentScriptValue := range extra {
		bind(scriptKey, currentScriptValue)
	}
	previousScriptValue, err := runWithTimeout(runCtx, env, script, 30*time.Second)
	if err != nil {
		scriptResultResult.Error = err.Error()
		record()
		return
	}
	scriptResultResult.Success = true
	scriptResultResult.Result = previousScriptValue
	record()
	return
}

// defineSafeModules 暴露受控标准模块（不暴露 os/exec/net/http/io 等危险模块）。
func defineSafeModules(env *ankoenv.Env) {
	modules := map[string]string{
		"fmt":     "fmt",
		"strings": "strings",
		"math":    "math",
		"time":    "time",
		"regexp":  "regexp",
		"json":    "encoding/json",
	}
	for alias, pkg := range modules {
		members, ok := ankoenv.Packages[pkg]
		if !ok {
			continue
		}
		module, err := env.NewModule(alias)
		if err != nil {
			continue
		}
		for name, value := range members {
			_ = module.DefineValue(name, value)
		}
	}
}

// recordScriptRun 将脚本执行结果与日志写入 script_run 表（失败不阻断脚本执行）。
func recordScriptRun(projectUUID, scriptUUID, scriptName string, scriptType int, triggerType, actorUUID, params string, result ScriptResult) {
	var db = models.DB
	if db == nil {
		db = models.EnsureDB()
	}
	if db == nil {
		return
	}
	_ = models.EnsureOperationalSchema(db)
	truncate := func(text string, limit int) string {
		if len(text) > limit {
			return text[:limit]
		}
		return text
	}
	resultText := ""
	if result.Result != nil {
		if raw, err := json.Marshal(result.Result); err == nil {
			resultText = string(raw)
		} else {
			resultText = fmt.Sprint(result.Result)
		}
	}
	logsRaw, _ := json.Marshal(result.Logs)
	status := "success"
	if !result.Success {
		status = "failed"
	}
	now := time.Now()
	row := models.ScriptRun{
		RunUuid:     newRunUUID(now),
		ScriptUuid:  scriptUUID,
		ProjectUuid: projectUUID,
		ScriptName:  scriptName,
		ScriptType:  scriptType,
		TriggerType: triggerType,
		ActorUuid:   actorUUID,
		Status:      status,
		Params:      truncate(params, 32*1024),
		Result:      truncate(resultText, 64*1024),
		Logs:        truncate(string(logsRaw), 64*1024),
		Error:       truncate(result.Error, 8*1024),
		StartedAt:   now.Add(-time.Duration(result.DurationMs) * time.Millisecond),
		FinishedAt:  now,
		DurationMs:  result.DurationMs,
	}
	_ = db.Create(&row).Error
}

var runUUIDSeq uint64
var runUUIDMu sync.Mutex

func newRunUUID(now time.Time) string {
	runUUIDMu.Lock()
	runUUIDSeq++
	seq := runUUIDSeq
	runUUIDMu.Unlock()
	return fmt.Sprintf("run_%d_%d", now.UnixNano(), seq)
}

func joinArgs(args []interface{}) string {
	parts := make([]string, 0, len(args))
	for _, argsValue := range args {
		parts = append(parts, fmt.Sprint(argsValue))
	}
	return strings.Join(parts, " ")
}

func runWithTimeout(ctx context.Context, env *ankoenv.Env, script string, timeout time.Duration) (interface{}, error) {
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
