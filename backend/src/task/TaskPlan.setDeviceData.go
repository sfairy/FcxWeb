// Package task —— ISMServer 逆向还原（TaskPlan.setDeviceData.go）。
// 任务计划的任务执行入口：setDeviceData 把任务动作（采集/写入/脚本）落到设备数据。
package task

import (
	"log"
	"sync"
	"time"

	"ISMServer/runstate"
	"ISMServer/task/TaskPlan"
)

// taskServerOnce 任务服务单例标记（幂等启动）。
var taskServerOnce sync.Once

// StartTask 启动任务计划服务（幂等）：注册调度并启动执行循环。
// 供 main/任务总线调用；重复调用只生效一次。
func StartTask() {
	taskServerOnce.Do(func() {
		TaskPlan.RegisterTaskPlans()
		go TasksServer()
		go watchTaskRole()
	})
}

// TasksServer 任务执行服务循环：周期调用 TaskPlan 调度主循环入口，
// 单轮失败只记日志不中断服务。
func TasksServer() {
	for {
		func() {
			defer func() {
				if r := recover(); r != nil {
					log.Printf("[task] TasksServer 轮次异常: %v", r)
				}
			}()
			TaskPlan.TaskPlanPthread()
		}()
		time.Sleep(15 * time.Second)
	}
}

// startTask 执行一轮任务：由 TaskPlan 内部调度承担（runDue），
// 此处保留符号入口供 pclntab 对齐调用。
func startTask() {
	TaskPlan.TaskPlanPthread()
}

// watchTaskRole 监视任务角色变化：主备切换（runstate）时重启任务调度，
// 备机停机/主机接管后由新主机重新拉起任务循环。
func watchTaskRole() {
	last := runstate.Active()
	for {
		cur := runstate.Active()
		if cur != last {
			last = cur
			log.Printf("[task] 运行态切换: %s，重启任务调度", cur)
			TaskPlan.StopTaskPlans()
			TaskPlan.RegisterTaskPlans()
		}
		time.Sleep(5 * time.Second)
	}
}
