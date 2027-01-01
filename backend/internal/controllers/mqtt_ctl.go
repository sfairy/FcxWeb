// Package controllers —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json（pclntab 符号）、legacy/analysis/schema.sql（ism.db）
package controllers

import (
	"encoding/json"
	"fcxweb/backend/internal/service"

	"fcxweb/backend/internal/models"

	"github.com/beego/beego/v2/server/web"
)

type MqttController struct {
	web.Controller
}

// ModelDataAdd 新增 Mqtt 点位数据
func (mqttController *MqttController) ModelDataAdd() {
	var mqttDevicesDataModel models.MqttDevicesDataModel
	if err := json.Unmarshal(mqttController.Ctx.Input.RequestBody, &mqttDevicesDataModel); err != nil {
		mqttController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		mqttController.ServeJSON()
		return
	}
	mqttDevicesDataModel.ID = 0
	if err := service.CreateRecord(&mqttDevicesDataModel); err != nil {
		mqttController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		mqttController.ServeJSON()
		return
	}
	mqttController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": mqttDevicesDataModel}
	mqttController.ServeJSON()
}

// ModelDataDel 删除 Mqtt 点位数据
func (mqttController *MqttController) ModelDataDel() {
	modelID := mqttController.GetString("id")
	if modelID == "" {
		mqttController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id required"}
		mqttController.ServeJSON()
		return
	}
	delValue, err := service.FindMqttDevicesDataModelByID(modelID)
	if err != nil {
		mqttController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		mqttController.ServeJSON()
		return
	}
	if err := service.DeleteRecord(delValue); err != nil {
		mqttController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		mqttController.ServeJSON()
		return
	}
	mqttController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	mqttController.ServeJSON()
}

// ModelDataEdit 编辑 Mqtt 点位数据
func (mqttController *MqttController) ModelDataEdit() {
	var mqttDevicesDataModel models.MqttDevicesDataModel
	if err := json.Unmarshal(mqttController.Ctx.Input.RequestBody, &mqttDevicesDataModel); err != nil {
		mqttController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		mqttController.ServeJSON()
		return
	}
	old, err := service.FindMqttDevicesDataModelByID(mqttController.GetString("id"))
	if err != nil {
		mqttController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		mqttController.ServeJSON()
		return
	}
	mqttDevicesDataModel.ID = old.ID
	if err := service.UpdateRecord(&mqttDevicesDataModel); err != nil {
		mqttController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		mqttController.ServeJSON()
		return
	}
	mqttController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	mqttController.ServeJSON()
}

// ModelDataList 分页查询 Mqtt 点位数据列表
func (mqttController *MqttController) ModelDataList() {
	page, _ := mqttController.GetInt("page", 1)
	size, _ := mqttController.GetInt("size", 20)
	filters := map[string]interface{}{}
	if textContent := mqttController.GetString("name"); textContent != "" {
		filters["name"] = "~" + textContent
	}
	if observedTextValue := mqttController.GetString("uuid"); observedTextValue != "" {
		filters["uuid"] = observedTextValue
	}
	if previousTextValue := mqttController.GetString("muid"); previousTextValue != "" {
		filters["muid"] = previousTextValue
	}
	modelList, total, err := service.ListMqttDevicesDataModel(page, size, filters)
	if err != nil {
		mqttController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		mqttController.ServeJSON()
		return
	}
	mqttController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": modelList, "total": total}
	mqttController.ServeJSON()
}
