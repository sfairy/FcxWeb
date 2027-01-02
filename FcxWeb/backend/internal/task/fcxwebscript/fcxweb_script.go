// Package FcxWebScript —— FcxWeb 逆向还原（FcxWebScript.go）。
package fcxwebscript

import (
	"context"
	"fmt"
	"log"
	"sync"
	"time"

	"fcxweb/backend/internal/lifecycle"
	"fcxweb/backend/internal/models"
)

type FcxWebScriptPthread struct{}

var (
	scriptStopChan = make(chan struct{})
	scriptOnce     sync.Once

	scriptLocks sync.Map // scriptUuid -> *sync.Mutex

	schedulerMu     sync.Mutex
	schedulerStates = make(map[string]*scheduledScriptState)
)

type scheduledScriptState struct {
	signature string
	nextRun   time.Time
	running   bool
}

// scriptMutex 返回每个脚本独立的互斥锁，防止定时/手动触发重入。
func scriptMutex(scriptUUID string) *sync.Mutex {
	if scriptUUID == "" {
		scriptUUID = "anonymous"
	}
	value, _ := scriptLocks.LoadOrStore(scriptUUID, &sync.Mutex{})
	return value.(*sync.Mutex)
}

// FcxWebScriptMailPthread 脚本调度线程：仅自动执行（script_type=0）脚本按 delay（毫秒）
// 周期触发；手动脚本（script_type=1）不参与自动调度。每次触发互斥防重入。
func FcxWebScriptMailPthread() {
	ticker := time.NewTicker(100 * time.Millisecond)
	defer ticker.Stop()
	for {
		select {
		case <-scriptStopChan:
			return
		case now := <-ticker.C:
			if lifecycle.IsActive() {
				schedulerTick(now)
			}
		}
	}
}

// ScriptCloseChan 关闭脚本运行线程。
func ScriptCloseChan() {
	select {
	case <-scriptStopChan:
	default:
		close(scriptStopChan)
	}
}

// StartSysScript 启动系统脚本调度线程。
func StartSysScript() {
	scriptOnce.Do(func() {
		go FcxWebScriptMailPthread()
	})
}

// getAllScript 读取全部未禁用的脚本记录。
func getAllScript() []*models.FcxWebScript {
	db := models.DB
	if db == nil {
		db = models.EnsureDB()
	}
	if db == nil {
		return nil
	}
	var fcxwebScriptList []*models.FcxWebScript
	if err := db.Where("is_disable = ?", 0).Find(&fcxwebScriptList).Error; err != nil {
		log.Printf("[FcxWebScript] 读取脚本失败: %v", err)
		return nil
	}
	return fcxwebScriptList
}

// RunScript 以互斥方式执行指定脚本（供手动执行、事件触发与调度器调用）。
func RunScript(ctx context.Context, projectUUID string, script *models.FcxWebScript, triggerType, actorUUID string, extra map[string]interface{}) ScriptResult {
	if script == nil {
		return ScriptResult{Success: false, Error: "脚本不存在"}
	}
	lock := scriptMutex(script.ScriptUuid)
	if !lock.TryLock() {
		result := ScriptResult{Success: false, Error: "脚本正在执行中，忽略重复触发"}
		recordScriptRun(projectUUID, script.ScriptUuid, script.ScriptName, script.ScriptType, triggerType, actorUUID, "", result)
		return result
	}
	defer lock.Unlock()
	if extra == nil {
		extra = map[string]interface{}{}
	}
	extra["scriptName"] = script.ScriptName
	extra["scriptUuid"] = script.ScriptUuid
	extra["scriptType"] = script.ScriptType
	extra["triggerType"] = triggerType
	extra["actorUuid"] = actorUUID
	if stringsTrim(projectUUID) == "" {
		projectUUID = script.ProjectUuid
	}
	return ExecuteScriptWithContext(ctx, projectUUID, script.ScriptUuid, script.ScriptContent, triggerType, actorUUID, extra)
}

// RunScriptByUUID 按项目作用域查询并执行脚本。
func RunScriptByUUID(ctx context.Context, projectUUID, scriptUUID, triggerType, actorUUID string, extra map[string]interface{}) (ScriptResult, error) {
	if stringsTrim(scriptUUID) == "" {
		return ScriptResult{}, fmt.Errorf("缺少脚本 UUID")
	}
	db := models.DB
	if db == nil {
		db = models.EnsureDB()
	}
	if db == nil {
		return ScriptResult{}, fmt.Errorf("数据库未初始化")
	}
	var script models.FcxWebScript
	query := db.Where("script_uuid = ?", scriptUUID)
	if stringsTrim(projectUUID) != "" {
		query = query.Where("project_uuid = ?", projectUUID)
	}
	if err := query.First(&script).Error; err != nil {
		return ScriptResult{}, fmt.Errorf("脚本不存在或不属于当前项目")
	}
	if script.IsDisable != 0 {
		return ScriptResult{}, fmt.Errorf("脚本已禁用")
	}
	if stringsTrim(projectUUID) == "" {
		projectUUID = script.ProjectUuid
	}
	return RunScript(ctx, projectUUID, &script, triggerType, actorUUID, extra), nil
}

func stringsTrim(value string) string {
	start := 0
	end := len(value)
	for start < end && (value[start] == ' ' || value[start] == '\t' || value[start] == '\n' || value[start] == '\r') {
		start++
	}
	for end > start && (value[end-1] == ' ' || value[end-1] == '\t' || value[end-1] == '\n' || value[end-1] == '\r') {
		end--
	}
	return value[start:end]
}

// schedulerTick 扫描脚本并按各自延迟独立调度（替代全量每 30 秒执行）。
func schedulerTick(now time.Time) {
	scriptsList := getAllScript()
	seen := make(map[string]bool, len(scriptsList))
	for _, script := range scriptsList {
		if script == nil || script.ScriptUuid == "" || stringsTrim(script.ScriptContent) == "" {
			continue
		}
		seen[script.ScriptUuid] = true
		// 仅自动执行类型参与周期调度；手动执行脚本只接受手动/外部触发。
		if script.ScriptType != 0 {
			continue
		}
		interval := time.Duration(script.Delay) * time.Millisecond
		if script.Delay <= 0 || interval < 50*time.Millisecond {
			interval = time.Second
		}
		signature := fmt.Sprintf("%d|%d|%s|%s", script.ScriptType, script.Delay, script.UpdatedAt.Format(time.RFC3339Nano), script.ScriptContent)
		schedulerMu.Lock()
		state, exists := schedulerStates[script.ScriptUuid]
		if !exists || state.signature != signature {
			state = &scheduledScriptState{signature: signature, nextRun: now.Add(interval)}
			schedulerStates[script.ScriptUuid] = state
		}
		if state.running || now.Before(state.nextRun) {
			schedulerMu.Unlock()
			continue
		}
		lock := scriptMutex(script.ScriptUuid)
		if !lock.TryLock() {
			schedulerMu.Unlock()
			continue
		}
		state.running = true
		state.nextRun = now.Add(interval)
		schedulerMu.Unlock()
		scriptCopy := *script
		go func(scriptValue models.FcxWebScript, scriptLock *sync.Mutex) {
			defer func() {
				scriptLock.Unlock()
				schedulerMu.Lock()
				if current, ok := schedulerStates[scriptValue.ScriptUuid]; ok {
					current.running = false
				}
				schedulerMu.Unlock()
			}()
			extra := map[string]interface{}{
				"scriptName":  scriptValue.ScriptName,
				"scriptUuid":  scriptValue.ScriptUuid,
				"scriptType":  scriptValue.ScriptType,
				"triggerType": "schedule",
			}
			result := ExecuteScriptWithContext(context.Background(), scriptValue.ProjectUuid, scriptValue.ScriptUuid, scriptValue.ScriptContent, "schedule", "", extra)
			if !result.Success {
				log.Printf("[FcxWebScript] 脚本 %s(%s) 执行失败: %s", scriptValue.ScriptName, scriptValue.ScriptUuid, result.Error)
			}
		}(scriptCopy, lock)
	}
	schedulerMu.Lock()
	for key, state := range schedulerStates {
		if !seen[key] && !state.running {
			delete(schedulerStates, key)
		}
	}
	schedulerMu.Unlock()
}

// runAllScripts 保留一次性执行入口（供测试/运维显式调用，按类型/延迟语义执行一轮到期脚本）。
func runAllScripts() {
	schedulerTick(time.Now())
}
