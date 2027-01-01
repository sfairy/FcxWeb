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

	"fcxweb/backend/internal/config"
	"fcxweb/backend/internal/lifecycle"
	"fcxweb/backend/internal/protocol"
	"fcxweb/backend/internal/protocol/common"
	"fcxweb/backend/internal/protocol/datainterface"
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
)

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
	// 1. 实时总线初始化（订阅/发布基础设施）
	safeGo("ProtocolCommonInit", func() {
		common.ProtocolCommonInit()
	})

	// 2. 设备与点模型同步进内存缓存
	safeGo("SyncDevicesDataToMemory", func() {
		syncdata.SyncDevicesDataToMemory()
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

	// 7. 数据接口服务（IEC104/Modbus/MQTT/URL 推送等）
	safeGo("datainterface.StartAllInterface", func() {
		datainterface.StartAllInterface()
	})

	// 7.1 协议采集基础设施（modbus/iec61850/bacnet/opcua/MqttBroken/
	// comli/sl651/plugs/ethernetip/fins 等，内部幂等且逐协议 recover 隔离）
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

// safeGo 以 recover 保护启动单个任务协程：panic 只记日志终止自身，不影响其他任务。
func safeGo(itemName string, callbackFunc func()) {
	go func() {
		defer func() {
			if goValue := recover(); goValue != nil {
				log.Printf("[task] 任务 %s 启动失败: %v", itemName, goValue)
			}
		}()
		callbackFunc()
	}()
}
