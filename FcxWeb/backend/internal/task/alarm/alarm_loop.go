// Package alarm —— FcxWeb 逆向还原（AlarmLoop.go）。
// 报警处理主循环的补充入口：报警入库后联动启动已发布流程（flow）。
package alarm

import (
	"context"
	"log"

	"fcxweb/backend/internal/flow/manager"
	"fcxweb/backend/internal/models"
)

// flowManager 复用全局流程管理器单例。
func flowManager() *manager.Manager {
	return manager.Default()
}

// runPublishedFlows 启动全部项目的已发布流程：
// 从 flow_definition 表收集去重项目 UUID，逐个 StartPublished；
// 单项目失败只记日志，不影响其他项目。
func runPublishedFlows() {
	db := models.EnsureDB()
	if db == nil {
		return
	}
	var uuids []string
	if err := db.Model(&models.FlowDefinition{}).
		Distinct().Pluck("project_uuid", &uuids).Error; err != nil {
		log.Printf("[task] runPublishedFlows 读取流程项目失败: %v", err)
		return
	}
	mgr := flowManager()
	for _, uuid := range uuids {
		if flowsValue, err := mgr.StartPublished(uuid, context.Background()); err != nil {
			log.Printf("[task] 项目 %s 流程启动失败: %v", uuid, err)
		} else if flowsValue > 0 {
			log.Printf("[task] 项目 %s 启动流程 %d 个", uuid, flowsValue)
		}
	}
}
