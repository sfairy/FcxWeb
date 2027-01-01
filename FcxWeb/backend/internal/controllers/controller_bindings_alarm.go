// Package controllers —— 按领域拆分的控制器路由绑定。
package controllers

import (
	"github.com/beego/beego/v2/server/web"
)

type AlarmController struct {
	web.Controller
}

func (AlarmController *AlarmController) AlarmOpt() {
	dispatchControllerAction(&AlarmController.Controller, "Alarm", "AlarmOpt")
}

func (AlarmController *AlarmController) AlarmTriggerAdd() {
	dispatchControllerAction(&AlarmController.Controller, "Alarm", "AlarmTriggerAdd")
}

func (AlarmController *AlarmController) AlarmTriggerDel() {
	dispatchControllerAction(&AlarmController.Controller, "Alarm", "AlarmTriggerDel")
}

func (AlarmController *AlarmController) AlarmTriggerEdit() {
	dispatchControllerAction(&AlarmController.Controller, "Alarm", "AlarmTriggerEdit")
}

func (AlarmController *AlarmController) GetAlarmTriggerList() {
	dispatchControllerAction(&AlarmController.Controller, "Alarm", "GetAlarmTriggerList")
}

func (AlarmController *AlarmController) GetCurrentAlarmList() {
	dispatchControllerAction(&AlarmController.Controller, "Alarm", "GetCurrentAlarmList")
}

func (AlarmController *AlarmController) GetCurrentShieldAlarmList() {
	dispatchControllerAction(&AlarmController.Controller, "Alarm", "GetCurrentShieldAlarmList")
}
