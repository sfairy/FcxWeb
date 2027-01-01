package controllers

import (
	"encoding/json"
	"fcxweb/backend/internal/models"
)

// ModelDataAdd 新增 IEC104 数据上送点位
func (iEC104DataPushController *IEC104DataPushController) ModelDataAdd() {
	var iec104DataPushModel models.Iec104DataPushModel
	if err := json.Unmarshal(iEC104DataPushController.Ctx.Input.RequestBody, &iec104DataPushModel); err != nil {
		iEC104DataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iEC104DataPushController.ServeJSON()
		return
	}
	iec104DataPushModel.ID = 0
	if err := iec104DataPushModel.Create(); err != nil {
		iEC104DataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iEC104DataPushController.ServeJSON()
		return
	}
	iEC104DataPushController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": iec104DataPushModel}
	iEC104DataPushController.ServeJSON()
}

// ModelDataDel 删除 IEC104 数据上送点位
func (iEC104DataPushController *IEC104DataPushController) ModelDataDel() {
	modelID := iEC104DataPushController.GetString("id")
	if modelID == "" {
		iEC104DataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id required"}
		iEC104DataPushController.ServeJSON()
		return
	}
	delValue, err := models.FindIec104DataPushModelByID(modelID)
	if err != nil {
		iEC104DataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iEC104DataPushController.ServeJSON()
		return
	}
	if err := delValue.Delete(); err != nil {
		iEC104DataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iEC104DataPushController.ServeJSON()
		return
	}
	iEC104DataPushController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	iEC104DataPushController.ServeJSON()
}

// ModelDataEdit 编辑 IEC104 数据上送点位
func (iEC104DataPushController *IEC104DataPushController) ModelDataEdit() {
	var iec104DataPushModel models.Iec104DataPushModel
	if err := json.Unmarshal(iEC104DataPushController.Ctx.Input.RequestBody, &iec104DataPushModel); err != nil {
		iEC104DataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iEC104DataPushController.ServeJSON()
		return
	}
	old, err := models.FindIec104DataPushModelByID(iEC104DataPushController.GetString("id"))
	if err != nil {
		iEC104DataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iEC104DataPushController.ServeJSON()
		return
	}
	iec104DataPushModel.ID = old.ID
	if err := iec104DataPushModel.Update(); err != nil {
		iEC104DataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iEC104DataPushController.ServeJSON()
		return
	}
	iEC104DataPushController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	iEC104DataPushController.ServeJSON()
}

// ModelDataList 分页查询 IEC104 数据上送点位列表
func (iEC104DataPushController *IEC104DataPushController) ModelDataList() {
	page, _ := iEC104DataPushController.GetInt("page", 1)
	size, _ := iEC104DataPushController.GetInt("size", 20)
	filters := map[string]interface{}{}
	if textValue := iEC104DataPushController.GetString("name"); textValue != "" {
		filters["name"] = "~" + textValue
	}
	if currentTextValue := iEC104DataPushController.GetString("uuid"); currentTextValue != "" {
		filters["uuid"] = currentTextValue
	}
	if previousTextValue := iEC104DataPushController.GetString("muid"); previousTextValue != "" {
		filters["muid"] = previousTextValue
	}
	modelList, total, err := models.ListIec104DataPushModel(page, size, filters)
	if err != nil {
		iEC104DataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iEC104DataPushController.ServeJSON()
		return
	}
	iEC104DataPushController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": modelList, "total": total}
	iEC104DataPushController.ServeJSON()
}

// UpdateIEC104DataModel 更新 IEC104 数据上送模型（批量全量替换）
func (iEC104DataPushController *IEC104DataPushController) UpdateIEC104DataModel() {
	var iec104DataPushModelList []*models.Iec104DataPushModel
	if err := json.Unmarshal(iEC104DataPushController.Ctx.Input.RequestBody, &iec104DataPushModelList); err != nil {
		iEC104DataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iEC104DataPushController.ServeJSON()
		return
	}
	for i := range iec104DataPushModelList {
		if err := iec104DataPushModelList[i].Update(); err != nil {
			iEC104DataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
			iEC104DataPushController.ServeJSON()
			return
		}
	}
	iEC104DataPushController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	iEC104DataPushController.ServeJSON()
}
