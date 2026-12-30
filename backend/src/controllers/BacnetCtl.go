// Package controllers —— ISMServer 逆向还原。
// 依据: analysis/symbols.json（pclntab 符号）、analysis/schema.sql（ism.db）
package controllers

import (
	"encoding/json"

	"ISMServer/models"

	"github.com/beego/beego/v2/server/web"
)

type BacnetController struct {
	web.Controller
}

// ModelDataAdd 新增 Bacnet 点位数据
func (bacnetController *BacnetController) ModelDataAdd() {
	var bacnetDevicesDataModel models.BacnetDevicesDataModel
	if err := json.Unmarshal(bacnetController.Ctx.Input.RequestBody, &bacnetDevicesDataModel); err != nil {
		bacnetController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		bacnetController.ServeJSON()
		return
	}
	bacnetDevicesDataModel.ID = 0
	if err := bacnetDevicesDataModel.Create(); err != nil {
		bacnetController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		bacnetController.ServeJSON()
		return
	}
	bacnetController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": bacnetDevicesDataModel}
	bacnetController.ServeJSON()
}

// ModelDataDel 删除 Bacnet 点位数据
func (bacnetController *BacnetController) ModelDataDel() {
	id := bacnetController.GetString("id")
	if id == "" {
		bacnetController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id required"}
		bacnetController.ServeJSON()
		return
	}
	value, err := models.FindBacnetDevicesDataModelByID(id)
	if err != nil {
		bacnetController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		bacnetController.ServeJSON()
		return
	}
	if err := value.Delete(); err != nil {
		bacnetController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		bacnetController.ServeJSON()
		return
	}
	bacnetController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	bacnetController.ServeJSON()
}

// ModelDataEdit 编辑 Bacnet 点位数据
func (bacnetController *BacnetController) ModelDataEdit() {
	var bacnetDevicesDataModel models.BacnetDevicesDataModel
	if err := json.Unmarshal(bacnetController.Ctx.Input.RequestBody, &bacnetDevicesDataModel); err != nil {
		bacnetController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		bacnetController.ServeJSON()
		return
	}
	old, err := models.FindBacnetDevicesDataModelByID(bacnetController.GetString("id"))
	if err != nil {
		bacnetController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		bacnetController.ServeJSON()
		return
	}
	bacnetDevicesDataModel.ID = old.ID
	if err := bacnetDevicesDataModel.Update(); err != nil {
		bacnetController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		bacnetController.ServeJSON()
		return
	}
	bacnetController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	bacnetController.ServeJSON()
}

// ModelDataList 分页查询 Bacnet 点位数据列表
func (bacnetController *BacnetController) ModelDataList() {
	page, _ := bacnetController.GetInt("page", 1)
	size, _ := bacnetController.GetInt("size", 20)
	filters := map[string]interface{}{}
	if value := bacnetController.GetString("name"); value != "" {
		filters["name"] = "~" + value
	}
	if value2 := bacnetController.GetString("uuid"); value2 != "" {
		filters["uuid"] = value2
	}
	if value3 := bacnetController.GetString("muid"); value3 != "" {
		filters["muid"] = value3
	}
	list, total, err := models.ListBacnetDevicesDataModel(page, size, filters)
	if err != nil {
		bacnetController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		bacnetController.ServeJSON()
		return
	}
	bacnetController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": list, "total": total}
	bacnetController.ServeJSON()
}
