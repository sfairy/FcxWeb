// Package controllers —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json（pclntab 符号）、legacy/analysis/schema.sql（ism.db）
package controllers

import (
	"encoding/json"
	"fcxweb/backend/internal/service"

	"fcxweb/backend/internal/models"

	"github.com/beego/beego/v2/server/web"
)

type HJ212Controller struct {
	web.Controller
}

// ModelDataAdd 新增 HJ212 点位数据
func (hJ212Controller *HJ212Controller) ModelDataAdd() {
	var hj212DevicesDataModel models.Hj212DevicesDataModel
	if err := json.Unmarshal(hJ212Controller.Ctx.Input.RequestBody, &hj212DevicesDataModel); err != nil {
		hJ212Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		hJ212Controller.ServeJSON()
		return
	}
	hj212DevicesDataModel.ID = 0
	if err := service.CreateRecord(&hj212DevicesDataModel); err != nil {
		hJ212Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		hJ212Controller.ServeJSON()
		return
	}
	hJ212Controller.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": hj212DevicesDataModel}
	hJ212Controller.ServeJSON()
}

// ModelDataDel 删除 HJ212 点位数据
func (hJ212Controller *HJ212Controller) ModelDataDel() {
	modelID := hJ212Controller.GetString("id")
	if modelID == "" {
		hJ212Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": "id required"}
		hJ212Controller.ServeJSON()
		return
	}
	delValue, err := service.FindHj212DevicesDataModelByID(modelID)
	if err != nil {
		hJ212Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		hJ212Controller.ServeJSON()
		return
	}
	if err := service.DeleteRecord(delValue); err != nil {
		hJ212Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		hJ212Controller.ServeJSON()
		return
	}
	hJ212Controller.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	hJ212Controller.ServeJSON()
}

// ModelDataEdit 编辑 HJ212 点位数据
func (hJ212Controller *HJ212Controller) ModelDataEdit() {
	var hj212DevicesDataModel models.Hj212DevicesDataModel
	if err := json.Unmarshal(hJ212Controller.Ctx.Input.RequestBody, &hj212DevicesDataModel); err != nil {
		hJ212Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		hJ212Controller.ServeJSON()
		return
	}
	old, err := service.FindHj212DevicesDataModelByID(hJ212Controller.GetString("id"))
	if err != nil {
		hJ212Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		hJ212Controller.ServeJSON()
		return
	}
	hj212DevicesDataModel.ID = old.ID
	if err := service.UpdateRecord(&hj212DevicesDataModel); err != nil {
		hJ212Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		hJ212Controller.ServeJSON()
		return
	}
	hJ212Controller.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	hJ212Controller.ServeJSON()
}

// ModelDataList 分页查询 HJ212 点位数据列表
func (hJ212Controller *HJ212Controller) ModelDataList() {
	page, _ := hJ212Controller.GetInt("page", 1)
	size, _ := hJ212Controller.GetInt("size", 20)
	filters := map[string]interface{}{}
	if textContent := hJ212Controller.GetString("name"); textContent != "" {
		filters["name"] = "~" + textContent
	}
	if observedTextValue := hJ212Controller.GetString("uuid"); observedTextValue != "" {
		filters["uuid"] = observedTextValue
	}
	if previousTextValue := hJ212Controller.GetString("muid"); previousTextValue != "" {
		filters["muid"] = previousTextValue
	}
	modelList, total, err := service.ListHj212DevicesDataModel(page, size, filters)
	if err != nil {
		hJ212Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		hJ212Controller.ServeJSON()
		return
	}
	hJ212Controller.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": modelList, "total": total}
	hJ212Controller.ServeJSON()
}

// ModelDataTemplete 返回 HJ212 点位数据导入模板（表头字段定义）
func (hJ212Controller *HJ212Controller) ModelDataTemplete() {
	templete := []map[string]string{
		{"name": "点位名称", "encode_id": "编码标识(PN_CR 等)", "type": "数据类型", "uuid": "所属设备UUID",
			"muid": "从设备UUID", "model_type": "模型类型", "data_unit": "数据单位",
			"conversion_expression": "转换表达式", "is_alarm": "是否报警", "alarm_level": "报警等级",
			"alarm_message": "报警消息", "alarm_clear_message": "报警恢复消息", "is_record": "是否记录",
			"record_type": "记录类型", "record_interval": "记录间隔", "record_data_charge": "记录数据转换",
			"float_accuracy": "浮点精度", "description": "描述"},
	}
	hJ212Controller.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": templete}
	hJ212Controller.ServeJSON()
}
