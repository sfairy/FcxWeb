// Package controllers —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json（pclntab 符号）、legacy/analysis/schema.sql（fcxweb.db）
package controllers

import (
	"encoding/json"
	"fcxweb/backend/internal/service"

	"fcxweb/backend/internal/models"

	"github.com/beego/beego/v2/server/web"
)

type ModbusDeviceModelController struct {
	web.Controller
}

type ModbusTcpDataPushController struct {
	web.Controller
}

// ModelDataAdd 新增 ModbusTcp 数据上送点位
func (modbusTcpDataPushController *ModbusTcpDataPushController) ModelDataAdd() {
	var modbusTcpDataPushModel models.ModbusTcpDataPushModel
	if err := json.Unmarshal(modbusTcpDataPushController.Ctx.Input.RequestBody, &modbusTcpDataPushModel); err != nil {
		modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		modbusTcpDataPushController.ServeJSON()
		return
	}
	modbusTcpDataPushModel.ID = 0
	if err := service.CreateRecord(&modbusTcpDataPushModel); err != nil {
		modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		modbusTcpDataPushController.ServeJSON()
		return
	}
	modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": modbusTcpDataPushModel}
	modbusTcpDataPushController.ServeJSON()
}

// ModelDataDel 删除 ModbusTcp 数据上送点位
func (modbusTcpDataPushController *ModbusTcpDataPushController) ModelDataDel() {
	modelID := modbusTcpDataPushController.GetString("id")
	if modelID == "" {
		modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id required"}
		modbusTcpDataPushController.ServeJSON()
		return
	}
	delValue, err := service.FindModbusTcpDataPushModelByID(modelID)
	if err != nil {
		modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		modbusTcpDataPushController.ServeJSON()
		return
	}
	if err := service.DeleteRecord(delValue); err != nil {
		modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		modbusTcpDataPushController.ServeJSON()
		return
	}
	modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	modbusTcpDataPushController.ServeJSON()
}

// ModelDataEdit 编辑 ModbusTcp 数据上送点位
func (modbusTcpDataPushController *ModbusTcpDataPushController) ModelDataEdit() {
	var modbusTcpDataPushModel models.ModbusTcpDataPushModel
	if err := json.Unmarshal(modbusTcpDataPushController.Ctx.Input.RequestBody, &modbusTcpDataPushModel); err != nil {
		modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		modbusTcpDataPushController.ServeJSON()
		return
	}
	old, err := service.FindModbusTcpDataPushModelByID(modbusTcpDataPushController.GetString("id"))
	if err != nil {
		modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		modbusTcpDataPushController.ServeJSON()
		return
	}
	modbusTcpDataPushModel.ID = old.ID
	if err := service.UpdateRecord(&modbusTcpDataPushModel); err != nil {
		modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		modbusTcpDataPushController.ServeJSON()
		return
	}
	modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	modbusTcpDataPushController.ServeJSON()
}

// ModelDataList 分页查询 ModbusTcp 数据上送点位列表
func (modbusTcpDataPushController *ModbusTcpDataPushController) ModelDataList() {
	page, _ := modbusTcpDataPushController.GetInt("page", 1)
	size, _ := modbusTcpDataPushController.GetInt("size", 20)
	filters := map[string]interface{}{}
	if textContent := modbusTcpDataPushController.GetString("name"); textContent != "" {
		filters["name"] = "~" + textContent
	}
	if observedTextValue := modbusTcpDataPushController.GetString("uuid"); observedTextValue != "" {
		filters["uuid"] = observedTextValue
	}
	if previousTextValue := modbusTcpDataPushController.GetString("muid"); previousTextValue != "" {
		filters["muid"] = previousTextValue
	}
	modelList, total, err := service.ListModbusTcpDataPushModel(page, size, filters)
	if err != nil {
		modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		modbusTcpDataPushController.ServeJSON()
		return
	}
	modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": modelList, "total": total}
	modbusTcpDataPushController.ServeJSON()
}

// UpdateModbusTcpDataModel 更新 ModbusTcp 数据上送模型（批量全量替换）
func (modbusTcpDataPushController *ModbusTcpDataPushController) UpdateModbusTcpDataModel() {
	var modbusTcpDataPushModelList []*models.ModbusTcpDataPushModel
	if err := json.Unmarshal(modbusTcpDataPushController.Ctx.Input.RequestBody, &modbusTcpDataPushModelList); err != nil {
		modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		modbusTcpDataPushController.ServeJSON()
		return
	}
	for i := range modbusTcpDataPushModelList {
		if err := service.UpdateRecord(&modbusTcpDataPushModelList[i]); err != nil {
			modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
			modbusTcpDataPushController.ServeJSON()
			return
		}
	}
	modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	modbusTcpDataPushController.ServeJSON()
}
