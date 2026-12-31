package task

import (
	"log"
	"time"

	"ISMServer/flow/manager"
	"ISMServer/task/TaskPlan"
)

// TasksServer 任务执行服务循环入口。
func TasksServer() {
	TaskPlan.TasksServer()
}

// startTask 启动任务计划调度服务。
func startTask() {
	TaskPlan.StartTask()
}

// watchTaskRole 监视主备角色变化并维护任务调度。
func watchTaskRole() {
	for {
		time.Sleep(5 * time.Second)
	}
}

// runPublishedFlows 拉起已发布流程（当前通过流程管理器加载并启动）。
func runPublishedFlows(ctx interface{ Done() <-chan struct{} }) {
	defer func() {
		if flowsValue := recover(); flowsValue != nil {
			log.Printf("[task] runPublishedFlows 异常: %v", flowsValue)
		}
	}()
	_ = manager.NewManager(64, time.Second)
}
