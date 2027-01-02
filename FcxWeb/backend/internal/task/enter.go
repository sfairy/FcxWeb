// Package task —— 运行期任务总线装配（Enter.go）。
//
// 逆向还原依据：
//   - legacy/analysis/symbols.json：task/TaskPlan（RegisterTaskPlans/StopTaskPlans）、
//     task/alarm（DealWithAlarm）、task/historydata（DealWithHistoryData）、
//     task/RealData（DealWithRealData）、task/SyncData（SyncDevicesDataToMemory）、
//     protocol/common（ProtocolCommonInit）、task/lifecycle（Enter）、
//     protocol/DataInterface（StartAllInterface）；
//   - conf/app.conf：alarmdealwithdelaytime 等周期参数。
//
// 语义：StartAllInterface 是 main 唯一的采集/任务启动入口：
// 先初始化实时总线与设备内存缓存，再逐个启动任务协程。
// 每个任务带 recover 保护且独立协程运行，单个任务失败不影响其他任务。
package task

import (
	"context"
	"log"
	"sync"
	"time"

	"fcxweb/backend/internal/config"
	"fcxweb/backend/internal/lifecycle"
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol"
	"fcxweb/backend/internal/protocol/common"
	"fcxweb/backend/internal/task/alarm"
	"fcxweb/backend/internal/task/customreport"
	"fcxweb/backend/internal/task/dealwithcustomdata"
	"fcxweb/backend/internal/task/fcxwebscript"
	"fcxweb/backend/internal/task/historydata"
	"fcxweb/backend/internal/task/maintenance"
	"fcxweb/backend/internal/task/realdata"
	"fcxweb/backend/internal/task/recipeschedule"
	"fcxweb/backend/internal/task/staticdata"
	"fcxweb/backend/internal/task/syncdata"
	"fcxweb/backend/internal/task/systemconfigfile"
	"fcxweb/backend/internal/task/taskplan"
	"fcxweb/backend/internal/task/triggeralarm"
	"fcxweb/backend/internal/taskstatus"
)

// taskIntervals 后台任务注册表：名称与巡检间隔（0 表示一次性任务）。
var taskIntervals = map[string]time.Duration{
	"ProtocolCommonInit":                   0,
	"SyncDevicesDataToMemory":              0,
	"flow.StartFlowRuntime":                0,
	"taskplan.RegisterTaskPlans":           time.Second,
	"alarm.AlarmNoticeScriptDefine":        0,
	"alarm.DealWithAlarm":                  5 * time.Second,
	"alarm.DealWithVideoAlarm":             5 * time.Second,
	"triggeralarm.AlarmTriggerTask":        5 * time.Second,
	"historydata.DealWithHistoryData":      5 * time.Second,
	"realdata.DealWithRealData":            5 * time.Second,
	"protocol.ProtocolsServer":             5 * time.Second,
	"systemconfigfile.CheckAllConfigFiles": 0,
	"customreport.CustomReportPthread":     time.Second,
	"maintenance.MaintenancePthread":       time.Hour,
	"fcxwebscript.StartSysScript":          100 * time.Millisecond,
	"dealwithcustomdata.CustomDataTask":    100 * time.Millisecond,
	"staticdata.PushStaticDataTask":        time.Second,
	"recipeschedule.RecipeSchedulePthread": time.Second,
	"lifecycle.Enter":                      0,
}

// registerTaskSpecs 注册全部后台任务到运行态注册表。
func registerTaskSpecs() {
	for name, interval := range taskIntervals {
		taskstatus.Register(name, interval)
	}
}

// TaskStatuses 返回全部后台任务运行态快照（供管理员运维接口查询）。
func TaskStatuses() []taskstatus.Status {
	return taskstatus.Snapshot()
}

var shutdownOnce sync.Once

// Shutdown 按顺序优雅停止后台任务与协议采集、刷盘并关闭数据库（可重复调用）。
func Shutdown() {
	shutdownOnce.Do(func() {
		lifecycle.Standby()
		taskplan.StopTaskPlans()
		maintenance.StopMaintenance()
		dealwithcustomdata.CustomDataCloseChan()
		staticdata.PushStaticCloseChan()
		fcxwebscript.ScriptCloseChan()
		_ = protocol.StopProtocols()
		common.HistoryDataFlush()
		models.CloseDB()
	})
}

// StartAllInterface 启动全部运行期任务（main 启动时调用一次，幂等）。
//
// 顺序：
//  1. protocol/common 实时总线初始化（幂等）；
//  2. SyncData 设备数据同步进内存；
//  3. 任务协程：TaskPlan 调度、报警处理、历史落库、实时落库、DataInterface；
//  4. lifecycle.Enter 放行任务调度（任务协程 WaitActive 后开始工作）。
//
// 各任务以 guard 包裹独立协程运行：任一任务 panic 只终止自身并记日志。
func StartAllInterface() {
	registerTaskSpecs()
	// 1. 实时总线初始化（订阅/发布基础设施）
	safeGo("ProtocolCommonInit", func() {
		common.ProtocolCommonInit()
	})

	// 2. 设备与点模型同步进内存缓存
	safeGo("SyncDevicesDataToMemory", func() {
		syncdata.SyncDevicesDataToMemory()
	})

	// 2.1 Flow 流程运行时：长生命周期上下文加载全部已发布流程并注入 DeviceWriter
	safeGo("flow.StartFlowRuntime", func() {
		_, err := StartFlowRuntime(context.Background())
		if err != nil {
			log.Printf("[task] Flow 运行时初始化异常: %v", err)
		}
	})

	// 3. 任务计划调度（周期扫描 task_plan_list）
	safeGo("taskplan.RegisterTaskPlans", func() {
		taskplan.RegisterTaskPlans()
	})

	// 4. 报警处理主循环（周期参数取 app.conf alarmdealwithdelaytime，默认 5s）
	safeGo("alarm.AlarmNoticeScriptDefine", func() {
		alarm.AlarmNoticeScriptDefine()
	})
	safeGo("alarm.DealWithAlarm", func() {
		interval := alarmDealIntervalSec()
		alarm.DealWithAlarm("", interval)
	})
	safeGo("alarm.DealWithVideoAlarm", func() {
		alarm.DealWithVideoAlarm()
	})
	safeGo("triggeralarm.AlarmTriggerTask", func() {
		ctx, cancel := context.WithCancel(context.Background())
		defer cancel()
		triggeralarm.AlarmTriggerTask(ctx, "", alarmDealIntervalSec())
	})

	// 5. 历史数据落库（在 safeGo 边界内运行，panic 仅终止自身）
	safeGo("historydata.DealWithHistoryData", func() {
		historydata.DealWithHistoryData()
	})

	// 6. 实时数据落库
	safeGo("realdata.DealWithRealData", func() {
		realdata.DealWithRealData()
	})

	// 7. 协议采集基础设施与数据接口服务（modbus/iec61850/bacnet/opcua/MqttBroken/
	// comli/sl651/plugs/ethernetip/fins/datainterface 等，由协议生命周期管理器统一启停）
	safeGo("protocol.ProtocolsServer", protocol.ProtocolsServer)

	// 8. 自定义报表、保养计划、FcxWebScript、系统配置检查
	safeGo("systemconfigfile.CheckAllConfigFiles", func() {
		systemconfigfile.CheckAllConfigFiles()
	})
	safeGo("customreport.CustomReportPthread", func() {
		customreport.CustomReportPthread()
	})
	safeGo("maintenance.MaintenancePthread", func() {
		maintenance.MaintenancePthread()
	})
	safeGo("fcxwebscript.StartSysScript", func() {
		fcxwebscript.StartSysScript()
	})

	// 8.1 自定义数据、静态数据快照、配方调度（与 B1 采集入口同理：
	// 原 ELF 符号表含同名顶层任务符号，入口幂等/自守护）
	safeGo("dealwithcustomdata.CustomDataTask", func() {
		dealwithcustomdata.CustomDataTask()
	})
	safeGo("staticdata.PushStaticDataTask", func() {
		staticdata.PushStaticDataTask()
	})
	safeGo("recipeschedule.RecipeSchedulePthread", func() {
		recipeschedule.RecipeSchedulePthread()
	})

	// 9. 生命周期放行：任务协程 WaitActive 通过后开始调度
	safeGo("lifecycle.Enter", func() {
		lifecycle.Enter()
	})
}

// alarmDealIntervalSec 报警处理周期（秒）：app.conf alarmdealwithdelaytime 缺省 5。
func alarmDealIntervalSec() int {
	return config.AppInt("alarmdealwithdelaytime", 5)
}

// safeGo 以 recover 保护启动单个任务协程：panic 记录运行态并记日志，不影响其他任务。
func safeGo(itemName string, callbackFunc func()) {
	interval := taskIntervals[itemName]
	taskstatus.MarkStart(itemName)
	go func() {
		var heartbeatDone chan struct{}
		if interval > 0 {
			heartbeatDone = make(chan struct{})
			go func() {
				tick := interval
				if tick < time.Second {
					tick = time.Second
				}
				ticker := time.NewTicker(tick)
				defer ticker.Stop()
				for {
					select {
					case <-heartbeatDone:
						return
					case <-ticker.C:
						taskstatus.MarkSuccess(itemName)
					}
				}
			}()
		}
		defer func() {
			if heartbeatDone != nil {
				close(heartbeatDone)
			}
			if goValue := recover(); goValue != nil {
				taskstatus.MarkPanic(itemName, goValue)
				log.Printf("[task] 任务 %s 异常退出: %v", itemName, goValue)
				return
			}
			if interval > 0 {
				taskstatus.MarkStopped(itemName)
			} else {
				taskstatus.MarkSuccess(itemName)
			}
		}()
		callbackFunc()
	}()
}
