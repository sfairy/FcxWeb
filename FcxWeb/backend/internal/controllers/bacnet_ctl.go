// Package controllers —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json（pclntab 符号）、legacy/analysis/schema.sql（fcxweb.db）
package controllers

import (
	"encoding/json"
	"fcxweb/backend/internal/service"

	"fcxweb/backend/internal/models"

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
	if err := service.CreateRecord(&bacnetDevicesDataModel); err != nil {
		bacnetController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		bacnetController.ServeJSON()
		return
	}
	bacnetController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": bacnetDevicesDataModel}
	bacnetController.ServeJSON()
}

// ModelDataDel 删除 Bacnet 点位数据
func (bacnetController *BacnetController) ModelDataDel() {
	modelID := bacnetController.GetString("id")
	if modelID == "" {
		bacnetController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id required"}
		bacnetController.ServeJSON()
		return
	}
	delValue, err := service.FindBacnetDevicesDataModelByID(modelID)
	if err != nil {
		bacnetController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		bacnetController.ServeJSON()
		return
	}
	if err := service.DeleteRecord(delValue); err != nil {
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
	old, err := service.FindBacnetDevicesDataModelByID(bacnetController.GetString("id"))
	if err != nil {
		bacnetController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		bacnetController.ServeJSON()
		return
	}
	bacnetDevicesDataModel.ID = old.ID
	if err := service.UpdateRecord(&bacnetDevicesDataModel); err != nil {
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
	if textContent := bacnetController.GetString("name"); textContent != "" {
		filters["name"] = "~" + textContent
	}
	if observedTextValue := bacnetController.GetString("uuid"); observedTextValue != "" {
		filters["uuid"] = observedTextValue
	}
	if previousTextValue := bacnetController.GetString("muid"); previousTextValue != "" {
		filters["muid"] = previousTextValue
	}
	modelList, total, err := service.ListBacnetDevicesDataModel(page, size, filters)
	if err != nil {
		bacnetController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		bacnetController.ServeJSON()
		return
	}
	bacnetController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": modelList, "total": total}
	bacnetController.ServeJSON()
}
