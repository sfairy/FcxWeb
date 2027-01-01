// Package controllers —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json（pclntab 符号）、legacy/analysis/schema.sql（fcxweb.db）
package controllers

import (
	"encoding/json"
	"fcxweb/backend/internal/service"

	"fcxweb/backend/internal/models"

	"github.com/beego/beego/v2/server/web"
)

type IEC104DataPushController struct {
	web.Controller
}

type IEC104ModelController struct {
	web.Controller
}

// ---------- IEC104DataPushController ----------

// ---------- IEC104ModelController ----------

// ModelDataAdd 新增 IEC104 设备模型点位数据
func (iEC104ModelController *IEC104ModelController) ModelDataAdd() {
	var iec104DevicesDataModel models.Iec104DevicesDataModel
	if err := json.Unmarshal(iEC104ModelController.Ctx.Input.RequestBody, &iec104DevicesDataModel); err != nil {
		iEC104ModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iEC104ModelController.ServeJSON()
		return
	}
	iec104DevicesDataModel.ID = 0
	if err := service.CreateRecord(&iec104DevicesDataModel); err != nil {
		iEC104ModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iEC104ModelController.ServeJSON()
		return
	}
	iEC104ModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": iec104DevicesDataModel}
	iEC104ModelController.ServeJSON()
}

// ModelDataDel 删除 IEC104 设备模型点位数据
func (iEC104ModelController *IEC104ModelController) ModelDataDel() {
	modelID := iEC104ModelController.GetString("id")
	if modelID == "" {
		iEC104ModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id required"}
		iEC104ModelController.ServeJSON()
		return
	}
	delValue, err := service.FindIec104DevicesDataModelByID(modelID)
	if err != nil {
		iEC104ModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iEC104ModelController.ServeJSON()
		return
	}
	if err := service.DeleteRecord(delValue); err != nil {
		iEC104ModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iEC104ModelController.ServeJSON()
		return
	}
	iEC104ModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	iEC104ModelController.ServeJSON()
}

// ModelDataEdit 编辑 IEC104 设备模型点位数据
func (iEC104ModelController *IEC104ModelController) ModelDataEdit() {
	var iec104DevicesDataModel models.Iec104DevicesDataModel
	if err := json.Unmarshal(iEC104ModelController.Ctx.Input.RequestBody, &iec104DevicesDataModel); err != nil {
		iEC104ModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iEC104ModelController.ServeJSON()
		return
	}
	old, err := service.FindIec104DevicesDataModelByID(iEC104ModelController.GetString("id"))
	if err != nil {
		iEC104ModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iEC104ModelController.ServeJSON()
		return
	}
	iec104DevicesDataModel.ID = old.ID
	if err := service.UpdateRecord(&iec104DevicesDataModel); err != nil {
		iEC104ModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iEC104ModelController.ServeJSON()
		return
	}
	iEC104ModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	iEC104ModelController.ServeJSON()
}

// ModelDataList 分页查询 IEC104 设备模型点位数据列表
func (iEC104ModelController *IEC104ModelController) ModelDataList() {
	page, _ := iEC104ModelController.GetInt("page", 1)
	size, _ := iEC104ModelController.GetInt("size", 20)
	filters := map[string]interface{}{}
	if textContent := iEC104ModelController.GetString("name"); textContent != "" {
		filters["name"] = "~" + textContent
	}
	if observedTextValue := iEC104ModelController.GetString("uuid"); observedTextValue != "" {
		filters["uuid"] = observedTextValue
	}
	if previousTextValue := iEC104ModelController.GetString("muid"); previousTextValue != "" {
		filters["muid"] = previousTextValue
	}
	modelList, total, err := service.ListIec104DevicesDataModel(page, size, filters)
	if err != nil {
		iEC104ModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iEC104ModelController.ServeJSON()
		return
	}
	iEC104ModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": modelList, "total": total}
	iEC104ModelController.ServeJSON()
}
