// Package controllers —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json（pclntab 符号）、legacy/analysis/schema.sql（ism.db）
package controllers

import (
	"encoding/json"
	"encoding/xml"
	"fcxweb/backend/internal/service"
	"io"
	"strings"

	"github.com/beego/beego/v2/server/web"

	"fcxweb/backend/internal/models"
)

type SnmpDeviceModelController struct {
	web.Controller
}

// ModelDataEdit 编辑 SNMP 点位数据
func (snmpDeviceModelController *SnmpDeviceModelController) ModelDataEdit() {
	var snmpDevicesDataModel models.SnmpDevicesDataModel
	if err := json.Unmarshal(snmpDeviceModelController.Ctx.Input.RequestBody, &snmpDevicesDataModel); err != nil {
		snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		snmpDeviceModelController.ServeJSON()
		return
	}
	if err := service.SnmpModelUpdate(&snmpDevicesDataModel); err != nil {
		snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		snmpDeviceModelController.ServeJSON()
		return
	}
	snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": snmpDevicesDataModel}
	snmpDeviceModelController.ServeJSON()
}

// ModelDeleteMibs 删除指定 MIB 名称下的全部点位
func (snmpDeviceModelController *SnmpDeviceModelController) ModelDeleteMibs() {
	muid := snmpDeviceModelController.GetString("muid")
	mib := snmpDeviceModelController.GetString("mib")
	if muid == "" || mib == "" {
		snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": "muid 与 mib 不能为空"}
		snmpDeviceModelController.ServeJSON()
		return
	}
	if err := service.SnmpModelMibsDel(muid, mib); err != nil {
		snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		snmpDeviceModelController.ServeJSON()
		return
	}
	snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	snmpDeviceModelController.ServeJSON()
}

// ModelGetHistoryMibs 查询历史引用过的 MIB 名称列表
func (snmpDeviceModelController *SnmpDeviceModelController) ModelGetHistoryMibs() {
	muid := snmpDeviceModelController.GetString("muid")
	names, err := service.SnmpModelHistoryMibsGet(muid)
	if err != nil {
		snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		snmpDeviceModelController.ServeJSON()
		return
	}
	snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": names}
	snmpDeviceModelController.ServeJSON()
}

// ModelGetMibs 查询某设备模型下的 MIB 条目
func (snmpDeviceModelController *SnmpDeviceModelController) ModelGetMibs() {
	muid := snmpDeviceModelController.GetString("muid")
	mibsList, err := service.SnmpModelMibsGet(muid)
	if err != nil {
		snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		snmpDeviceModelController.ServeJSON()
		return
	}
	snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": mibsList}
	snmpDeviceModelController.ServeJSON()
}

// ModelImport 导入 MIB 点位（JSON 数组）
func (snmpDeviceModelController *SnmpDeviceModelController) ModelImport() {
	var snmpDevicesDataModelList []*models.SnmpDevicesDataModel
	if err := json.Unmarshal(snmpDeviceModelController.Ctx.Input.RequestBody, &snmpDevicesDataModelList); err != nil {
		snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		snmpDeviceModelController.ServeJSON()
		return
	}
	if len(snmpDevicesDataModelList) == 0 {
		snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": "导入数据为空"}
		snmpDeviceModelController.ServeJSON()
		return
	}
	if err := service.SnmpModelMibSave(snmpDevicesDataModelList); err != nil {
		snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		snmpDeviceModelController.ServeJSON()
		return
	}
	snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": len(snmpDevicesDataModelList)}
	snmpDeviceModelController.ServeJSON()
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
func (snmpDeviceModelController *SnmpDeviceModelController) ModelImportXml() {
	body, err := io.ReadAll(snmpDeviceModelController.Ctx.Request.Body)
	if err != nil {
		snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		snmpDeviceModelController.ServeJSON()
		return
	}
	var doc mibImportXml
	if err := xml.Unmarshal(body, &doc); err != nil {
		snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		snmpDeviceModelController.ServeJSON()
		return
	}
	if len(doc.Items) == 0 {
		snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": "导入数据为空"}
		snmpDeviceModelController.ServeJSON()
		return
	}
	xmlList := make([]*models.SnmpDevicesDataModel, 0, len(doc.Items))
	for _, it := range doc.Items {
		snmpDevicesDataModel := &models.SnmpDevicesDataModel{
			Name:                 it.Name,
			OID:                  strings.TrimSpace(it.OID),
			OidType:              strings.TrimSpace(it.OidType),
			DataUnit:             it.DataUnit,
			ConversionExpression: it.ConversionExpression,
		}
		if snmpDevicesDataModel.OID == "" {
			snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": "点位 OID 不能为空"}
			snmpDeviceModelController.ServeJSON()
			return
		}
		xmlList = append(xmlList, snmpDevicesDataModel)
	}
	if err := service.SnmpModelMibSave(xmlList); err != nil {
		snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		snmpDeviceModelController.ServeJSON()
		return
	}
	snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": len(xmlList)}
	snmpDeviceModelController.ServeJSON()
}

// ModelSaveMib 批量保存 MIB 条目（覆盖式：先删同名 MIB 下点位再写入）
func (snmpDeviceModelController *SnmpDeviceModelController) ModelSaveMib() {
	var snmpDevicesDataModelList []*models.SnmpDevicesDataModel
	if err := json.Unmarshal(snmpDeviceModelController.Ctx.Input.RequestBody, &snmpDevicesDataModelList); err != nil {
		snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		snmpDeviceModelController.ServeJSON()
		return
	}
	if len(snmpDevicesDataModelList) == 0 {
		snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": "MIB 条目为空"}
		snmpDeviceModelController.ServeJSON()
		return
	}
	if err := service.SnmpModelMibSave(snmpDevicesDataModelList); err != nil {
		snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		snmpDeviceModelController.ServeJSON()
		return
	}
	snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": len(snmpDevicesDataModelList)}
	snmpDeviceModelController.ServeJSON()
}
