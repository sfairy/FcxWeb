package controllers

import (
	"ISMServer/models"
	"encoding/json"
)

// ModelDataAdd 新增 IEC104 数据上送点位
func (c *IEC104DataPushController) ModelDataAdd() {
	var m models.Iec104DataPushModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	m.ID = 0
	if err := m.Create(); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": m}
	c.ServeJSON()
}

// ModelDataDel 删除 IEC104 数据上送点位
func (c *IEC104DataPushController) ModelDataDel() {
	id := c.GetString("id")
	if id == "" {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": "id required"}
		c.ServeJSON()
		return
	}
	m, err := models.FindIec104DataPushModelByID(id)
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := m.Delete(); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	c.ServeJSON()
}

// ModelDataEdit 编辑 IEC104 数据上送点位
func (c *IEC104DataPushController) ModelDataEdit() {
	var m models.Iec104DataPushModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	old, err := models.FindIec104DataPushModelByID(c.GetString("id"))
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	m.ID = old.ID
	if err := m.Update(); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	c.ServeJSON()
}

// ModelDataList 分页查询 IEC104 数据上送点位列表
func (c *IEC104DataPushController) ModelDataList() {
	page, _ := c.GetInt("page", 1)
	size, _ := c.GetInt("size", 20)
	filters := map[string]interface{}{}
	if v := c.GetString("name"); v != "" {
		filters["name"] = "~" + v
	}
	if v := c.GetString("uuid"); v != "" {
		filters["uuid"] = v
	}
	if v := c.GetString("muid"); v != "" {
		filters["muid"] = v
	}
	list, total, err := models.ListIec104DataPushModel(page, size, filters)
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": list, "total": total}
	c.ServeJSON()
}

// UpdateIEC104DataModel 更新 IEC104 数据上送模型（批量全量替换）
func (c *IEC104DataPushController) UpdateIEC104DataModel() {
	var list []*models.Iec104DataPushModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &list); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	for i := range list {
		if err := list[i].Update(); err != nil {
			c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
			c.ServeJSON()
			return
		}
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	c.ServeJSON()
}
