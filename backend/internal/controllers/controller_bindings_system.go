// Package controllers —— 按领域拆分的控制器路由绑定。
package controllers

import (
	"github.com/beego/beego/v2/server/web"
)

type ISMJournal struct {
	web.Controller
}

func (ISMJournal *ISMJournal) GetJournalList() {
	dispatchControllerAction(&ISMJournal.Controller, "ISMJournal", "GetJournalList")
}

func (ISMJournal *ISMJournal) GetRuntimeLogConfig() {
	dispatchControllerAction(&ISMJournal.Controller, "ISMJournal", "GetRuntimeLogConfig")
}

func (ISMJournal *ISMJournal) GetRuntimeLogEvents() {
	dispatchControllerAction(&ISMJournal.Controller, "ISMJournal", "GetRuntimeLogEvents")
}

func (ISMJournal *ISMJournal) GetRuntimeLogModules() {
	dispatchControllerAction(&ISMJournal.Controller, "ISMJournal", "GetRuntimeLogModules")
}

func (ISMJournal *ISMJournal) SaveRuntimeLogConfig() {
	dispatchControllerAction(&ISMJournal.Controller, "ISMJournal", "SaveRuntimeLogConfig")
}

type MainController struct {
	web.Controller
}

type SQLReportTempleteController struct {
	web.Controller
}

func (SQLReportTempleteController *SQLReportTempleteController) AddReportTemplete() {
	dispatchControllerAction(&SQLReportTempleteController.Controller, "SQLReportTemplete", "AddReportTemplete")
}

func (SQLReportTempleteController *SQLReportTempleteController) DelReportTemplete() {
	dispatchControllerAction(&SQLReportTempleteController.Controller, "SQLReportTemplete", "DelReportTemplete")
}

func (SQLReportTempleteController *SQLReportTempleteController) EditReportTemplete() {
	dispatchControllerAction(&SQLReportTempleteController.Controller, "SQLReportTemplete", "EditReportTemplete")
}

func (SQLReportTempleteController *SQLReportTempleteController) GetReportTemplete() {
	dispatchControllerAction(&SQLReportTempleteController.Controller, "SQLReportTemplete", "GetReportTemplete")
}

func (SQLReportTempleteController *SQLReportTempleteController) HandExport() {
	dispatchControllerAction(&SQLReportTempleteController.Controller, "SQLReportTemplete", "HandExport")
}

func (SQLReportTempleteController *SQLReportTempleteController) SQLCreateAndView() {
	dispatchControllerAction(&SQLReportTempleteController.Controller, "SQLReportTemplete", "SQLCreateAndView")
}

func (SQLReportTempleteController *SQLReportTempleteController) SaveReportTemplete() {
	dispatchControllerAction(&SQLReportTempleteController.Controller, "SQLReportTemplete", "SaveReportTemplete")
}

func (SQLReportTempleteController *SQLReportTempleteController) UpdateSQLTemplate() {
	dispatchControllerAction(&SQLReportTempleteController.Controller, "SQLReportTemplete", "UpdateSQLTemplate")
}

type SSEController struct {
	web.Controller
}

func (SSEController *SSEController) SSEStream() {
	dispatchControllerAction(&SSEController.Controller, "SSE", "SSEStream")
}
