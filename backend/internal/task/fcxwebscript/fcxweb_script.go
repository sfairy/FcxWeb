// Package FcxWebScript —— FcxWeb 逆向还原（FcxWebScript.go）。
package fcxwebscript

import (
	"log"
	"sync"
	"time"

	"fcxweb/backend/internal/models"
)

type FcxWebScriptPthread struct{}

var (
	scriptStopChan = make(chan struct{})
	scriptOnce     sync.Once
)

// FcxWebScriptMailPthread 邮件脚本线程：周期检查启用脚本并执行。
func FcxWebScriptMailPthread() {
	for {
		select {
		case <-scriptStopChan:
			return
		case <-time.After(30 * time.Second):
			runAllScripts()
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
	if models.DB == nil {
		return nil
	}
	var fcxwebScriptList []*models.FcxWebScript
	if err := models.DB.Where("is_disable = ?", 0).Find(&fcxwebScriptList).Error; err != nil {
		log.Printf("[FcxWebScript] 读取脚本失败: %v", err)
		return nil
	}
	return fcxwebScriptList
}

func runAllScripts() {
	scriptsList := getAllScript()
	for _, scriptsValue := range scriptsList {
		if scriptsValue == nil || scriptsValue.ScriptContent == "" {
			continue
		}
		extra := map[string]interface{}{
			"scriptName": scriptsValue.ScriptName,
			"scriptUuid": scriptsValue.ScriptUuid,
			"scriptType": scriptsValue.ScriptType,
		}
		scriptsResult := ExecuteScript(scriptsValue.ProjectUuid, scriptsValue.ScriptContent, extra)
		if !scriptsResult.Success {
			log.Printf("[FcxWebScript] 脚本 %s(%s) 执行失败: %s", scriptsValue.ScriptName, scriptsValue.ScriptUuid, scriptsResult.Error)
		}
	}
}
