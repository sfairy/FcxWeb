package controllers

import "github.com/beego/beego/v2/server/web"

type ReportTempleteController struct {
	web.Controller
}

func (ReportTempleteController *ReportTempleteController) AddReportTemplete() {
	dispatchControllerAction(&ReportTempleteController.Controller, "ReportTemplete", "AddReportTemplete")
}

func (ReportTempleteController *ReportTempleteController) DelReportTemplete() {
	dispatchControllerAction(&ReportTempleteController.Controller, "ReportTemplete", "DelReportTemplete")
}

func (ReportTempleteController *ReportTempleteController) EditReportTemplete() {
	dispatchControllerAction(&ReportTempleteController.Controller, "ReportTemplete", "EditReportTemplete")
}

func (ReportTempleteController *ReportTempleteController) GetReportTemplete() {
	dispatchControllerAction(&ReportTempleteController.Controller, "ReportTemplete", "GetReportTemplete")
}

func (ReportTempleteController *ReportTempleteController) HandExport() {
	dispatchControllerAction(&ReportTempleteController.Controller, "ReportTemplete", "HandExport")
}

func (ReportTempleteController *ReportTempleteController) SaveReportTemplete() {
	dispatchControllerAction(&ReportTempleteController.Controller, "ReportTemplete", "SaveReportTemplete")
}
