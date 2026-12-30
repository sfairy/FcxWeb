// Package controllers —— ISMServer 逆向还原。
// 依据: analysis/symbols.json（pclntab 符号）、analysis/schema.sql（ism.db）
package controllers

import (
	"encoding/json"

	"ISMServer/models"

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
	if err := mqttDevicesDataModel.Create(); err != nil {
		mqttController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		mqttController.ServeJSON()
		return
	}
	mqttController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": mqttDevicesDataModel}
	mqttController.ServeJSON()
}

// ModelDataDel 删除 Mqtt 点位数据
func (mqttController *MqttController) ModelDataDel() {
	id := mqttController.GetString("id")
	if id == "" {
		mqttController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id required"}
		mqttController.ServeJSON()
		return
	}
	value, err := models.FindMqttDevicesDataModelByID(id)
	if err != nil {
		mqttController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		mqttController.ServeJSON()
		return
	}
	if err := value.Delete(); err != nil {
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
	old, err := models.FindMqttDevicesDataModelByID(mqttController.GetString("id"))
	if err != nil {
		mqttController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		mqttController.ServeJSON()
		return
	}
	mqttDevicesDataModel.ID = old.ID
	if err := mqttDevicesDataModel.Update(); err != nil {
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
	if value := mqttController.GetString("name"); value != "" {
		filters["name"] = "~" + value
	}
	if value2 := mqttController.GetString("uuid"); value2 != "" {
		filters["uuid"] = value2
	}
	if value3 := mqttController.GetString("muid"); value3 != "" {
		filters["muid"] = value3
	}
	list, total, err := models.ListMqttDevicesDataModel(page, size, filters)
	if err != nil {
		mqttController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		mqttController.ServeJSON()
		return
	}
	mqttController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": list, "total": total}
	mqttController.ServeJSON()
}
