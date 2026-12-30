// Package task —— 运行期任务总线装配（enter.go）。
//
// 逆向还原依据：
//   - analysis/symbols.json：task/TaskPlan（RegisterTaskPlans/StopTaskPlans）、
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
	"log"

	"ISMServer/config"
	"ISMServer/protocol/DataInterface"
	"ISMServer/protocol/common"
	"ISMServer/task/CustomReport"
	"ISMServer/task/ISMScript"
	"ISMServer/task/Maintenance"
	"ISMServer/task/RealData"
	"ISMServer/task/SyncData"
	"ISMServer/task/SystemConfigFile"
	"ISMServer/task/TaskPlan"
	"ISMServer/task/alarm"
	"ISMServer/task/historydata"
	"ISMServer/task/lifecycle"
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
		SyncData.SyncDevicesDataToMemory()
	})

	// 3. 任务计划调度（周期扫描 task_plan_list）
	safeGo("TaskPlan.RegisterTaskPlans", func() {
		TaskPlan.RegisterTaskPlans()
	})

	// 4. 报警处理主循环（周期参数取 app.conf alarmdealwithdelaytime，默认 5s）
	safeGo("alarm.AlarmNoticeScriptDefine", func() {
		alarm.AlarmNoticeScriptDefine()
	})
	safeGo("alarm.DealWithAlarm", func() {
		interval := alarmDealIntervalSec()
		go alarm.DealWithAlarm("", interval)
	})

	// 5. 历史数据落库（内部自带协程与幂等保护）
	safeGo("historydata.DealWithHistoryData", func() {
		go historydata.DealWithHistoryData()
	})

	// 6. 实时数据落库
	safeGo("RealData.DealWithRealData", func() {
		RealData.DealWithRealData()
	})

	// 7. 数据接口服务（IEC104/Modbus/MQTT/URL 推送等）
	safeGo("DataInterface.StartAllInterface", func() {
		DataInterface.StartAllInterface()
	})

	// 8. 自定义报表、保养计划、ISMScript、系统配置检查
	safeGo("SystemConfigFile.CheckAllConfigFiles", func() {
		SystemConfigFile.CheckAllConfigFiles()
	})
	safeGo("CustomReport.CustomReportPthread", func() {
		CustomReport.CustomReportPthread()
	})
	safeGo("Maintenance.MaintenancePthread", func() {
		Maintenance.MaintenancePthread()
	})
	safeGo("ISMScript.StartSysScript", func() {
		ISMScript.StartSysScript()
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
func safeGo(name string, fn func()) {
	go func() {
		defer func() {
			if r := recover(); r != nil {
				log.Printf("[task] 任务 %s 启动失败: %v", name, r)
			}
		}()
		fn()
	}()
}
