// Package controllers —— ISMServer 逆向还原。
// 依据: analysis/symbols.json（pclntab 符号）、analysis/schema.sql（ism.db）
package controllers

import (
	"encoding/json"

	"ISMServer/models"

	"github.com/beego/beego/v2/server/web"
)

type HJ212Controller struct {
	web.Controller
}

// ModelDataAdd 新增 HJ212 点位数据
func (c *HJ212Controller) ModelDataAdd() {
	var m models.Hj212DevicesDataModel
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

// ModelDataDel 删除 HJ212 点位数据
func (c *HJ212Controller) ModelDataDel() {
	id := c.GetString("id")
	if id == "" {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": "id required"}
		c.ServeJSON()
		return
	}
	m, err := models.FindHj212DevicesDataModelByID(id)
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

// ModelDataEdit 编辑 HJ212 点位数据
func (c *HJ212Controller) ModelDataEdit() {
	var m models.Hj212DevicesDataModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	old, err := models.FindHj212DevicesDataModelByID(c.GetString("id"))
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

// ModelDataList 分页查询 HJ212 点位数据列表
func (c *HJ212Controller) ModelDataList() {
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
	list, total, err := models.ListHj212DevicesDataModel(page, size, filters)
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": list, "total": total}
	c.ServeJSON()
}

// ModelDataTemplete 返回 HJ212 点位数据导入模板（表头字段定义）
func (c *HJ212Controller) ModelDataTemplete() {
	templete := []map[string]string{
		{"name": "点位名称", "encode_id": "编码标识(PN_CR 等)", "type": "数据类型", "uuid": "所属设备UUID",
			"muid": "从设备UUID", "model_type": "模型类型", "data_unit": "数据单位",
			"conversion_expression": "转换表达式", "is_alarm": "是否报警", "alarm_level": "报警等级",
			"alarm_message": "报警消息", "alarm_clear_message": "报警恢复消息", "is_record": "是否记录",
			"record_type": "记录类型", "record_interval": "记录间隔", "record_data_charge": "记录数据转换",
			"float_accuracy": "浮点精度", "description": "描述"},
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": templete}
	c.ServeJSON()
}
