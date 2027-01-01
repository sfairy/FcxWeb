// Package alarm —— ISMServer 逆向还原（AlarmLoop.go）。
// 报警处理主循环的补充入口：报警入库后联动启动已发布流程（flow）。
package alarm

import (
	"context"
	"log"
	"sync"
	"time"

	"fcxweb/backend/internal/flow/manager"
	"fcxweb/backend/internal/models"
)

// flowMgrOnce flow 管理器单例（懒建，队列 256、监控周期 5s）。
var flowMgrOnce sync.Once
var flowMgr *manager.Manager

func flowManager() *manager.Manager {
	flowMgrOnce.Do(func() {
		flowMgr = manager.NewManager(256, 5*time.Second)
	})
	return flowMgr
}

// runPublishedFlows 启动全部项目的已发布流程：
// 从 flow_definition 表收集去重项目 UUID，逐个 StartPublished；
// 单项目失败只记日志，不影响其他项目。供报警/任务链路在流程定义变化后调用。
func runPublishedFlows() {
	db := models.DB
	if db == nil {
		return
	}
	var uuids []string
	if err := db.Model(&models.FlowDefinition{}).
		Distinct().Pluck("project_uuid", &uuids).Error; err != nil {
		log.Printf("[task] runPublishedFlows 读取流程项目失败: %v", err)
		return
	}
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()
	mgr := flowManager()
	for _, uuid := range uuids {
		if flowsValue, err := mgr.StartPublished(uuid, ctx); err != nil {
			log.Printf("[task] 项目 %s 流程启动失败: %v", uuid, err)
		} else if flowsValue > 0 {
			log.Printf("[task] 项目 %s 启动流程 %d 个", uuid, flowsValue)
		}
	}
}
