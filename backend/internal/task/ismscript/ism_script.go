// Package ISMScript —— ISMServer 逆向还原（IsmScript.go）。
package ismscript

import (
	"log"
	"sync"
	"time"

	"fcxweb/backend/internal/models"
)

type ISMScriptPthread struct{}

var (
	scriptStopChan = make(chan struct{})
	scriptOnce     sync.Once
)

// ISMScriptMailPthread 邮件脚本线程：周期检查启用脚本并执行。
func ISMScriptMailPthread() {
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
		go ISMScriptMailPthread()
	})
}

// getAllScript 读取全部未禁用的脚本记录。
func getAllScript() []*models.IsmScript {
	if models.DB == nil {
		return nil
	}
	var ismScriptList []*models.IsmScript
	if err := models.DB.Where("is_disable = ?", 0).Find(&ismScriptList).Error; err != nil {
		log.Printf("[ISMScript] 读取脚本失败: %v", err)
		return nil
	}
	return ismScriptList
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
			log.Printf("[ISMScript] 脚本 %s(%s) 执行失败: %s", scriptsValue.ScriptName, scriptsValue.ScriptUuid, scriptsResult.Error)
		}
	}
}
