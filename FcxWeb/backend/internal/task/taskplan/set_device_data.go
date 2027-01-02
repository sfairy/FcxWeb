// Package TaskPlan —— FcxWeb 逆向还原（SetDeviceData.go）。
// 任务计划的任务执行入口：setDeviceData 把任务动作（采集/写入/脚本）落到设备数据。
package taskplan

import (
	"log"
	"sync"
	"time"

	"fcxweb/backend/internal/lifecycle"
)

// taskServerOnce 任务服务单例标记（幂等启动）。
var taskServerOnce sync.Once

// StartTask 启动任务计划服务（幂等）：注册调度并启动执行循环。
// 供 main/任务总线调用；重复调用只生效一次。
func StartTask() {
	taskServerOnce.Do(func() {
		if lifecycle.IsActive() {
			RegisterTaskPlans()
		}
		go watchTaskRole()
	})
}

// TasksServer 任务执行服务循环：周期调用 TaskPlan 调度主循环入口，
// 单轮失败只记日志不中断服务。
func TasksServer() {
	for {
		func() {
			defer func() {
				if serverValue := recover(); serverValue != nil {
					log.Printf("[task] TasksServer 轮次异常: %v", serverValue)
				}
			}()
			TaskPlanPthread()
		}()
		time.Sleep(15 * time.Second)
	}
}

// startTask 执行一轮任务：由 TaskPlan 内部调度承担（runDue），
// 此处保留符号入口供 pclntab 对齐调用。
func startTask() {
	TaskPlanPthread()
}

// watchTaskRole 监视任务角色变化：主备切换时启停任务调度（基于状态变更订阅，无忙轮询）。
func watchTaskRole() {
	if lifecycle.IsActive() {
		RegisterTaskPlans()
	}
	last := lifecycle.Current()
	for {
		next := lifecycle.WaitChange(last, 5*time.Second)
		if next == last {
			continue
		}
		last = next
		if next == lifecycle.StateActive {
			log.Printf("[task] 运行态切换: active，启动任务调度")
			RegisterTaskPlans()
		} else {
			log.Printf("[task] 运行态切换: %s，停止任务调度", lifecycle.Active())
			StopTaskPlans()
		}
	}
}
