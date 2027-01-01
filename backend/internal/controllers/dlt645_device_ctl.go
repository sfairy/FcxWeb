// Package controllers —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json（pclntab 符号）、legacy/analysis/schema.sql（fcxweb.db）
package controllers

import (
	"encoding/json"
	"fcxweb/backend/internal/service"

	"fcxweb/backend/internal/models"

	"github.com/beego/beego/v2/server/web"
)

type DLT645DeviceModelController struct {
	web.Controller
}

// ModelDataAdd 新增 DLT645 点位数据
func (dLT645DeviceModelController *DLT645DeviceModelController) ModelDataAdd() {
	var dlt645DevicesDataModel models.Dlt645DevicesDataModel
	if err := json.Unmarshal(dLT645DeviceModelController.Ctx.Input.RequestBody, &dlt645DevicesDataModel); err != nil {
		dLT645DeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		dLT645DeviceModelController.ServeJSON()
		return
	}
	dlt645DevicesDataModel.ID = 0
	if err := service.CreateRecord(&dlt645DevicesDataModel); err != nil {
		dLT645DeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		dLT645DeviceModelController.ServeJSON()
		return
	}
	dLT645DeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": dlt645DevicesDataModel}
	dLT645DeviceModelController.ServeJSON()
}

// ModelDataDel 删除 DLT645 点位数据
func (dLT645DeviceModelController *DLT645DeviceModelController) ModelDataDel() {
	deviceID := dLT645DeviceModelController.GetString("id")
	if deviceID == "" {
		dLT645DeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id required"}
		dLT645DeviceModelController.ServeJSON()
		return
	}
	delValue, err := service.FindDlt645DevicesDataModelByID(deviceID)
	if err != nil {
		dLT645DeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		dLT645DeviceModelController.ServeJSON()
		return
	}
	if err := service.DeleteRecord(delValue); err != nil {
		dLT645DeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		dLT645DeviceModelController.ServeJSON()
		return
	}
	dLT645DeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	dLT645DeviceModelController.ServeJSON()
}

// ModelDataEdit 编辑 DLT645 点位数据
func (dLT645DeviceModelController *DLT645DeviceModelController) ModelDataEdit() {
	var dlt645DevicesDataModel models.Dlt645DevicesDataModel
	if err := json.Unmarshal(dLT645DeviceModelController.Ctx.Input.RequestBody, &dlt645DevicesDataModel); err != nil {
		dLT645DeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		dLT645DeviceModelController.ServeJSON()
		return
	}
	old, err := service.FindDlt645DevicesDataModelByID(dLT645DeviceModelController.GetString("id"))
	if err != nil {
		dLT645DeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		dLT645DeviceModelController.ServeJSON()
		return
	}
	dlt645DevicesDataModel.ID = old.ID
	if err := service.UpdateRecord(&dlt645DevicesDataModel); err != nil {
		dLT645DeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		dLT645DeviceModelController.ServeJSON()
		return
	}
	dLT645DeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	dLT645DeviceModelController.ServeJSON()
}

// ModelDataList 分页查询 DLT645 点位数据列表
func (dLT645DeviceModelController *DLT645DeviceModelController) ModelDataList() {
	page, _ := dLT645DeviceModelController.GetInt("page", 1)
	size, _ := dLT645DeviceModelController.GetInt("size", 20)
	filters := map[string]interface{}{}
	if textContent := dLT645DeviceModelController.GetString("name"); textContent != "" {
		filters["name"] = "~" + textContent
	}
	if observedTextValue := dLT645DeviceModelController.GetString("uuid"); observedTextValue != "" {
		filters["uuid"] = observedTextValue
	}
	if previousTextValue := dLT645DeviceModelController.GetString("muid"); previousTextValue != "" {
		filters["muid"] = previousTextValue
	}
	modelList, total, err := service.ListDlt645DevicesDataModel(page, size, filters)
	if err != nil {
		dLT645DeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		dLT645DeviceModelController.ServeJSON()
		return
	}
	dLT645DeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": modelList, "total": total}
	dLT645DeviceModelController.ServeJSON()
}
