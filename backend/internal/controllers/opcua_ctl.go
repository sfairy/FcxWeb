// Package controllers —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json（pclntab 符号）、legacy/analysis/schema.sql（ism.db）
package controllers

import (
	"encoding/json"
	"fcxweb/backend/internal/service"
	"path/filepath"
	"strconv"
	"strings"

	"fcxweb/backend/internal/config"
	"fcxweb/backend/internal/models"

	"github.com/beego/beego/v2/server/web"
	"gopkg.in/ini.v1"
)

type OPCUAController struct {
	web.Controller
}

// ModelDataAdd 新增 OPC UA 点位数据
func (oPCUAController *OPCUAController) ModelDataAdd() {
	var opcuaDevicesDataModel models.OpcuaDevicesDataModel
	if err := json.Unmarshal(oPCUAController.Ctx.Input.RequestBody, &opcuaDevicesDataModel); err != nil {
		oPCUAController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		oPCUAController.ServeJSON()
		return
	}
	opcuaDevicesDataModel.ID = 0
	if err := service.CreateRecord(&opcuaDevicesDataModel); err != nil {
		oPCUAController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		oPCUAController.ServeJSON()
		return
	}
	oPCUAController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": opcuaDevicesDataModel}
	oPCUAController.ServeJSON()
}

// ModelDataDel 删除 OPC UA 点位数据
func (oPCUAController *OPCUAController) ModelDataDel() {
	modelID := oPCUAController.GetString("id")
	if modelID == "" {
		oPCUAController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id required"}
		oPCUAController.ServeJSON()
		return
	}
	delValue, err := service.FindOpcuaDevicesDataModelByID(modelID)
	if err != nil {
		oPCUAController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		oPCUAController.ServeJSON()
		return
	}
	if err := service.DeleteRecord(delValue); err != nil {
		oPCUAController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		oPCUAController.ServeJSON()
		return
	}
	oPCUAController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	oPCUAController.ServeJSON()
}

// ModelDataEdit 编辑 OPC UA 点位数据
func (oPCUAController *OPCUAController) ModelDataEdit() {
	var opcuaDevicesDataModel models.OpcuaDevicesDataModel
	if err := json.Unmarshal(oPCUAController.Ctx.Input.RequestBody, &opcuaDevicesDataModel); err != nil {
		oPCUAController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		oPCUAController.ServeJSON()
		return
	}
	old, err := service.FindOpcuaDevicesDataModelByID(oPCUAController.GetString("id"))
	if err != nil {
		oPCUAController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		oPCUAController.ServeJSON()
		return
	}
	opcuaDevicesDataModel.ID = old.ID
	if err := service.UpdateRecord(&opcuaDevicesDataModel); err != nil {
		oPCUAController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		oPCUAController.ServeJSON()
		return
	}
	oPCUAController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	oPCUAController.ServeJSON()
}

// ModelDataList 分页查询 OPC UA 点位数据列表
func (oPCUAController *OPCUAController) ModelDataList() {
	page, _ := oPCUAController.GetInt("page", 1)
	size, _ := oPCUAController.GetInt("size", 20)
	filters := map[string]interface{}{}
	if textContent := oPCUAController.GetString("name"); textContent != "" {
		filters["name"] = "~" + textContent
	}
	if observedTextValue := oPCUAController.GetString("uuid"); observedTextValue != "" {
		filters["uuid"] = observedTextValue
	}
	if previousTextValue := oPCUAController.GetString("muid"); previousTextValue != "" {
		filters["muid"] = previousTextValue
	}
	modelList, total, err := service.ListOpcuaDevicesDataModel(page, size, filters)
	if err != nil {
		oPCUAController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		oPCUAController.ServeJSON()
		return
	}
	oPCUAController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": modelList, "total": total}
	oPCUAController.ServeJSON()
}

// NodeIDImport 导入 OPC UA NodeID 点位（批量）
func (oPCUAController *OPCUAController) NodeIDImport() {
	var opcuaDevicesDataModelList []models.OpcuaDevicesDataModel
	if err := json.Unmarshal(oPCUAController.Ctx.Input.RequestBody, &opcuaDevicesDataModelList); err != nil {
		oPCUAController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		oPCUAController.ServeJSON()
		return
	}
	fail := 0
	for i := range opcuaDevicesDataModelList {
		opcuaDevicesDataModelList[i].ID = 0
		if err := service.CreateRecord(&opcuaDevicesDataModelList[i]); err != nil {
			fail++
		}
	}
	oPCUAController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "total": len(opcuaDevicesDataModelList), "fail": fail}
	oPCUAController.ServeJSON()
}

// SetOpcuaServerConfig 保存 OPC UA 服务端发布配置（conf/opcuaserver.conf，opcua_publish_* 键）
func (oPCUAController *OPCUAController) SetOpcuaServerConfig() {
	var body map[string]interface{}
	if err := json.Unmarshal(oPCUAController.Ctx.Input.RequestBody, &body); err != nil {
		oPCUAController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		oPCUAController.ServeJSON()
		return
	}
	configValue := ini.Empty()
	currentConfigValue, err := configValue.NewSection("")
	if err != nil {
		oPCUAController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		oPCUAController.ServeJSON()
		return
	}
	for configKey, previousConfigValue := range body {
		if !strings.HasPrefix(configKey, "opcua_publish_") {
			continue
		}
		var sVal string
		switch nextConfigValue := previousConfigValue.(type) {
		case string:
			sVal = nextConfigValue
		case bool:
			if nextConfigValue {
				sVal = "true"
			} else {
				sVal = "false"
			}
		case float64:
			sVal = strings.TrimRight(strings.TrimRight(strconv.FormatFloat(nextConfigValue, 'f', -1, 64), "0"), ".")
		default:
			continue
		}
		_, _ = currentConfigValue.NewKey(configKey, sVal)
	}
	if err := configValue.SaveTo(filepath.Join("conf", "opcuaserver.conf")); err != nil {
		oPCUAController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		oPCUAController.ServeJSON()
		return
	}
	oPCUAController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	oPCUAController.ServeJSON()
}

// GetOpcuaServerConfig 读取 OPC UA 服务端发布配置
func (oPCUAController *OPCUAController) GetOpcuaServerConfig() {
	cfg, err := config.OpcuaServer()
	if err != nil {
		oPCUAController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		oPCUAController.ServeJSON()
		return
	}
	oPCUAController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": cfg}
	oPCUAController.ServeJSON()
}
