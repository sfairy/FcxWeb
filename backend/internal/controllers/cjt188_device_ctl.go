// Package controllers —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json（pclntab 符号）、legacy/analysis/schema.sql（ism.db）
package controllers

import (
	"encoding/json"
	"fcxweb/backend/internal/service"

	"fcxweb/backend/internal/models"

	"github.com/beego/beego/v2/server/web"
)

type CJT188DeviceModelController struct {
	web.Controller
}

// ModelDataAdd 新增 CJT188 点位数据
func (cJT188DeviceModelController *CJT188DeviceModelController) ModelDataAdd() {
	var cjt188DevicesDataModel models.Cjt188DevicesDataModel
	if err := json.Unmarshal(cJT188DeviceModelController.Ctx.Input.RequestBody, &cjt188DevicesDataModel); err != nil {
		cJT188DeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		cJT188DeviceModelController.ServeJSON()
		return
	}
	cjt188DevicesDataModel.ID = 0
	if err := service.CreateRecord(&cjt188DevicesDataModel); err != nil {
		cJT188DeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		cJT188DeviceModelController.ServeJSON()
		return
	}
	cJT188DeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": cjt188DevicesDataModel}
	cJT188DeviceModelController.ServeJSON()
}

// ModelDataDel 删除 CJT188 点位数据
func (cJT188DeviceModelController *CJT188DeviceModelController) ModelDataDel() {
	deviceID := cJT188DeviceModelController.GetString("id")
	if deviceID == "" {
		cJT188DeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id required"}
		cJT188DeviceModelController.ServeJSON()
		return
	}
	delValue, err := service.FindCjt188DevicesDataModelByID(deviceID)
	if err != nil {
		cJT188DeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		cJT188DeviceModelController.ServeJSON()
		return
	}
	if err := service.DeleteRecord(delValue); err != nil {
		cJT188DeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		cJT188DeviceModelController.ServeJSON()
		return
	}
	cJT188DeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	cJT188DeviceModelController.ServeJSON()
}

// ModelDataEdit 编辑 CJT188 点位数据
func (cJT188DeviceModelController *CJT188DeviceModelController) ModelDataEdit() {
	var cjt188DevicesDataModel models.Cjt188DevicesDataModel
	if err := json.Unmarshal(cJT188DeviceModelController.Ctx.Input.RequestBody, &cjt188DevicesDataModel); err != nil {
		cJT188DeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		cJT188DeviceModelController.ServeJSON()
		return
	}
	old, err := service.FindCjt188DevicesDataModelByID(cJT188DeviceModelController.GetString("id"))
	if err != nil {
		cJT188DeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		cJT188DeviceModelController.ServeJSON()
		return
	}
	cjt188DevicesDataModel.ID = old.ID
	if err := service.UpdateRecord(&cjt188DevicesDataModel); err != nil {
		cJT188DeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		cJT188DeviceModelController.ServeJSON()
		return
	}
	cJT188DeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	cJT188DeviceModelController.ServeJSON()
}

// ModelDataList 分页查询 CJT188 点位数据列表
func (cJT188DeviceModelController *CJT188DeviceModelController) ModelDataList() {
	page, _ := cJT188DeviceModelController.GetInt("page", 1)
	size, _ := cJT188DeviceModelController.GetInt("size", 20)
	filters := map[string]interface{}{}
	if textContent := cJT188DeviceModelController.GetString("name"); textContent != "" {
		filters["name"] = "~" + textContent
	}
	if observedTextValue := cJT188DeviceModelController.GetString("uuid"); observedTextValue != "" {
		filters["uuid"] = observedTextValue
	}
	if previousTextValue := cJT188DeviceModelController.GetString("muid"); previousTextValue != "" {
		filters["muid"] = previousTextValue
	}
	modelList, total, err := service.ListCjt188DevicesDataModel(page, size, filters)
	if err != nil {
		cJT188DeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		cJT188DeviceModelController.ServeJSON()
		return
	}
	cJT188DeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": modelList, "total": total}
	cJT188DeviceModelController.ServeJSON()
}
