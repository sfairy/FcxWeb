package controllers

import (
	"ISMServer/models"
	"encoding/json"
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
	id := iEC104DataPushController.GetString("id")
	if id == "" {
		iEC104DataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id required"}
		iEC104DataPushController.ServeJSON()
		return
	}
	value, err := models.FindIec104DataPushModelByID(id)
	if err != nil {
		iEC104DataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iEC104DataPushController.ServeJSON()
		return
	}
	if err := value.Delete(); err != nil {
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
	if value := iEC104DataPushController.GetString("name"); value != "" {
		filters["name"] = "~" + value
	}
	if value2 := iEC104DataPushController.GetString("uuid"); value2 != "" {
		filters["uuid"] = value2
	}
	if value3 := iEC104DataPushController.GetString("muid"); value3 != "" {
		filters["muid"] = value3
	}
	list, total, err := models.ListIec104DataPushModel(page, size, filters)
	if err != nil {
		iEC104DataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iEC104DataPushController.ServeJSON()
		return
	}
	iEC104DataPushController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": list, "total": total}
	iEC104DataPushController.ServeJSON()
}

// UpdateIEC104DataModel 更新 IEC104 数据上送模型（批量全量替换）
func (iEC104DataPushController *IEC104DataPushController) UpdateIEC104DataModel() {
	var list []*models.Iec104DataPushModel
	if err := json.Unmarshal(iEC104DataPushController.Ctx.Input.RequestBody, &list); err != nil {
		iEC104DataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iEC104DataPushController.ServeJSON()
		return
	}
	for i := range list {
		if err := list[i].Update(); err != nil {
			iEC104DataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
			iEC104DataPushController.ServeJSON()
			return
		}
	}
	iEC104DataPushController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	iEC104DataPushController.ServeJSON()
}
