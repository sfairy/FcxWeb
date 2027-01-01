// Package controllers —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json（pclntab 符号）、legacy/analysis/schema.sql（fcxweb.db）
package controllers

import (
	"encoding/json"
	"fcxweb/backend/internal/service"

	"fcxweb/backend/internal/models"

	"github.com/beego/beego/v2/server/web"
)

type IEC61850Controller struct {
	web.Controller
}

// ModelDataAdd 新增 IEC61850 点位数据
func (iEC61850Controller *IEC61850Controller) ModelDataAdd() {
	var iec61850DevicesDataModel models.Iec61850DevicesDataModel
	if err := json.Unmarshal(iEC61850Controller.Ctx.Input.RequestBody, &iec61850DevicesDataModel); err != nil {
		iEC61850Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iEC61850Controller.ServeJSON()
		return
	}
	iec61850DevicesDataModel.ID = 0
	if err := service.CreateRecord(&iec61850DevicesDataModel); err != nil {
		iEC61850Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iEC61850Controller.ServeJSON()
		return
	}
	iEC61850Controller.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": iec61850DevicesDataModel}
	iEC61850Controller.ServeJSON()
}

// ModelDataDel 删除 IEC61850 点位数据
func (iEC61850Controller *IEC61850Controller) ModelDataDel() {
	modelID := iEC61850Controller.GetString("id")
	if modelID == "" {
		iEC61850Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": "id required"}
		iEC61850Controller.ServeJSON()
		return
	}
	delValue, err := service.FindIec61850DevicesDataModelByID(modelID)
	if err != nil {
		iEC61850Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iEC61850Controller.ServeJSON()
		return
	}
	if err := service.DeleteRecord(delValue); err != nil {
		iEC61850Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iEC61850Controller.ServeJSON()
		return
	}
	iEC61850Controller.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	iEC61850Controller.ServeJSON()
}

// ModelDataEdit 编辑 IEC61850 点位数据
func (iEC61850Controller *IEC61850Controller) ModelDataEdit() {
	var iec61850DevicesDataModel models.Iec61850DevicesDataModel
	if err := json.Unmarshal(iEC61850Controller.Ctx.Input.RequestBody, &iec61850DevicesDataModel); err != nil {
		iEC61850Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iEC61850Controller.ServeJSON()
		return
	}
	old, err := service.FindIec61850DevicesDataModelByID(iEC61850Controller.GetString("id"))
	if err != nil {
		iEC61850Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iEC61850Controller.ServeJSON()
		return
	}
	iec61850DevicesDataModel.ID = old.ID
	if err := service.UpdateRecord(&iec61850DevicesDataModel); err != nil {
		iEC61850Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iEC61850Controller.ServeJSON()
		return
	}
	iEC61850Controller.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	iEC61850Controller.ServeJSON()
}

// ModelDataList 分页查询 IEC61850 点位数据列表
func (iEC61850Controller *IEC61850Controller) ModelDataList() {
	page, _ := iEC61850Controller.GetInt("page", 1)
	size, _ := iEC61850Controller.GetInt("size", 20)
	filters := map[string]interface{}{}
	if textContent := iEC61850Controller.GetString("name"); textContent != "" {
		filters["name"] = "~" + textContent
	}
	if observedTextValue := iEC61850Controller.GetString("uuid"); observedTextValue != "" {
		filters["uuid"] = observedTextValue
	}
	if previousTextValue := iEC61850Controller.GetString("muid"); previousTextValue != "" {
		filters["muid"] = previousTextValue
	}
	modelList, total, err := service.ListIec61850DevicesDataModel(page, size, filters)
	if err != nil {
		iEC61850Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iEC61850Controller.ServeJSON()
		return
	}
	iEC61850Controller.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": modelList, "total": total}
	iEC61850Controller.ServeJSON()
}

// NodeIDImport 导入 IEC61850 NodeID 点位（批量）
func (iEC61850Controller *IEC61850Controller) NodeIDImport() {
	var iec61850DevicesDataModelList []models.Iec61850DevicesDataModel
	if err := json.Unmarshal(iEC61850Controller.Ctx.Input.RequestBody, &iec61850DevicesDataModelList); err != nil {
		iEC61850Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iEC61850Controller.ServeJSON()
		return
	}
	fail := 0
	for i := range iec61850DevicesDataModelList {
		iec61850DevicesDataModelList[i].ID = 0
		if err := service.CreateRecord(&iec61850DevicesDataModelList[i]); err != nil {
			fail++
		}
	}
	iEC61850Controller.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "total": len(iec61850DevicesDataModelList), "fail": fail}
	iEC61850Controller.ServeJSON()
}
