// Package controllers —— ISMServer 逆向还原。
// 依据: analysis/symbols.json（pclntab 符号）、analysis/schema.sql（ism.db）
package controllers

import (
	"encoding/json"
	"encoding/xml"
	"io"
	"strings"

	"github.com/beego/beego/v2/server/web"

	"ISMServer/models"
)

type SnmpDeviceModelController struct {
	web.Controller
}

// ModelDataEdit 编辑 SNMP 点位数据
func (c *SnmpDeviceModelController) ModelDataEdit() {
	var m models.SnmpDevicesDataModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := models.SnmpModelUpdate(&m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": m}
	c.ServeJSON()
}

// ModelDeleteMibs 删除指定 MIB 名称下的全部点位
func (c *SnmpDeviceModelController) ModelDeleteMibs() {
	muid := c.GetString("muid")
	mib := c.GetString("mib")
	if muid == "" || mib == "" {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": "muid 与 mib 不能为空"}
		c.ServeJSON()
		return
	}
	if err := models.SnmpModelMibsDel(muid, mib); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	c.ServeJSON()
}

// ModelGetHistoryMibs 查询历史引用过的 MIB 名称列表
func (c *SnmpDeviceModelController) ModelGetHistoryMibs() {
	muid := c.GetString("muid")
	names, err := models.SnmpModelHistoryMibsGet(muid)
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": names}
	c.ServeJSON()
}

// ModelGetMibs 查询某设备模型下的 MIB 条目
func (c *SnmpDeviceModelController) ModelGetMibs() {
	muid := c.GetString("muid")
	list, err := models.SnmpModelMibsGet(muid)
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": list}
	c.ServeJSON()
}

// ModelImport 导入 MIB 点位（JSON 数组）
func (c *SnmpDeviceModelController) ModelImport() {
	var list []*models.SnmpDevicesDataModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &list); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if len(list) == 0 {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": "导入数据为空"}
		c.ServeJSON()
		return
	}
	if err := models.SnmpModelMibSave(list); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": len(list)}
	c.ServeJSON()
}

// mibImportXml MIB XML 导入文件格式
type mibImportXml struct {
	XMLName xml.Name          `xml:"mibs"`
	Items   []mibImportXmlRow `xml:"item"`
}

type mibImportXmlRow struct {
	Name                 string `xml:"name"`
	OID                  string `xml:"oid"`
	OidType              string `xml:"mib"`
	DataUnit             string `xml:"unit"`
	ConversionExpression string `xml:"conversion"`
}

// ModelImportXml 导入 MIB 点位（XML 格式）
func (c *SnmpDeviceModelController) ModelImportXml() {
	body, err := io.ReadAll(c.Ctx.Request.Body)
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	var doc mibImportXml
	if err := xml.Unmarshal(body, &doc); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if len(doc.Items) == 0 {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": "导入数据为空"}
		c.ServeJSON()
		return
	}
	list := make([]*models.SnmpDevicesDataModel, 0, len(doc.Items))
	for _, it := range doc.Items {
		d := &models.SnmpDevicesDataModel{
			Name:                 it.Name,
			OID:                  strings.TrimSpace(it.OID),
			OidType:              strings.TrimSpace(it.OidType),
			DataUnit:             it.DataUnit,
			ConversionExpression: it.ConversionExpression,
		}
		if d.OID == "" {
			c.Data["json"] = map[string]interface{}{"code": 1, "msg": "点位 OID 不能为空"}
			c.ServeJSON()
			return
		}
		list = append(list, d)
	}
	if err := models.SnmpModelMibSave(list); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": len(list)}
	c.ServeJSON()
}

// ModelSaveMib 批量保存 MIB 条目（覆盖式：先删同名 MIB 下点位再写入）
func (c *SnmpDeviceModelController) ModelSaveMib() {
	var list []*models.SnmpDevicesDataModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &list); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if len(list) == 0 {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": "MIB 条目为空"}
		c.ServeJSON()
		return
	}
	if err := models.SnmpModelMibSave(list); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": len(list)}
	c.ServeJSON()
}
