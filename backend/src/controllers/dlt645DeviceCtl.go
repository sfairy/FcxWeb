// Package controllers —— ISMServer 逆向还原。
// 依据: analysis/symbols.json（pclntab 符号）、analysis/schema.sql（ism.db）
package controllers

import (
	"encoding/json"

	"ISMServer/models"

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
	if err := dlt645DevicesDataModel.Create(); err != nil {
		dLT645DeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		dLT645DeviceModelController.ServeJSON()
		return
	}
	dLT645DeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": dlt645DevicesDataModel}
	dLT645DeviceModelController.ServeJSON()
}

// ModelDataDel 删除 DLT645 点位数据
func (dLT645DeviceModelController *DLT645DeviceModelController) ModelDataDel() {
	id := dLT645DeviceModelController.GetString("id")
	if id == "" {
		dLT645DeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id required"}
		dLT645DeviceModelController.ServeJSON()
		return
	}
	value, err := models.FindDlt645DevicesDataModelByID(id)
	if err != nil {
		dLT645DeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		dLT645DeviceModelController.ServeJSON()
		return
	}
	if err := value.Delete(); err != nil {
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
	old, err := models.FindDlt645DevicesDataModelByID(dLT645DeviceModelController.GetString("id"))
	if err != nil {
		dLT645DeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		dLT645DeviceModelController.ServeJSON()
		return
	}
	dlt645DevicesDataModel.ID = old.ID
	if err := dlt645DevicesDataModel.Update(); err != nil {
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
	if value := dLT645DeviceModelController.GetString("name"); value != "" {
		filters["name"] = "~" + value
	}
	if value2 := dLT645DeviceModelController.GetString("uuid"); value2 != "" {
		filters["uuid"] = value2
	}
	if value3 := dLT645DeviceModelController.GetString("muid"); value3 != "" {
		filters["muid"] = value3
	}
	list, total, err := models.ListDlt645DevicesDataModel(page, size, filters)
	if err != nil {
		dLT645DeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		dLT645DeviceModelController.ServeJSON()
		return
	}
	dLT645DeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": list, "total": total}
	dLT645DeviceModelController.ServeJSON()
}
