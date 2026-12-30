// Package controllers —— ISMServer 逆向还原。
// 依据: analysis/symbols.json（pclntab 符号）、analysis/schema.sql（ism.db）
package controllers

import (
	"encoding/json"
	"path/filepath"
	"strconv"
	"strings"

	"ISMServer/config"
	"ISMServer/models"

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
	if err := opcuaDevicesDataModel.Create(); err != nil {
		oPCUAController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		oPCUAController.ServeJSON()
		return
	}
	oPCUAController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": opcuaDevicesDataModel}
	oPCUAController.ServeJSON()
}

// ModelDataDel 删除 OPC UA 点位数据
func (oPCUAController *OPCUAController) ModelDataDel() {
	id := oPCUAController.GetString("id")
	if id == "" {
		oPCUAController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id required"}
		oPCUAController.ServeJSON()
		return
	}
	value, err := models.FindOpcuaDevicesDataModelByID(id)
	if err != nil {
		oPCUAController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		oPCUAController.ServeJSON()
		return
	}
	if err := value.Delete(); err != nil {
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
	old, err := models.FindOpcuaDevicesDataModelByID(oPCUAController.GetString("id"))
	if err != nil {
		oPCUAController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		oPCUAController.ServeJSON()
		return
	}
	opcuaDevicesDataModel.ID = old.ID
	if err := opcuaDevicesDataModel.Update(); err != nil {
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
	if value := oPCUAController.GetString("name"); value != "" {
		filters["name"] = "~" + value
	}
	if value2 := oPCUAController.GetString("uuid"); value2 != "" {
		filters["uuid"] = value2
	}
	if value3 := oPCUAController.GetString("muid"); value3 != "" {
		filters["muid"] = value3
	}
	list, total, err := models.ListOpcuaDevicesDataModel(page, size, filters)
	if err != nil {
		oPCUAController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		oPCUAController.ServeJSON()
		return
	}
	oPCUAController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": list, "total": total}
	oPCUAController.ServeJSON()
}

// NodeIDImport 导入 OPC UA NodeID 点位（批量）
func (oPCUAController *OPCUAController) NodeIDImport() {
	var items []models.OpcuaDevicesDataModel
	if err := json.Unmarshal(oPCUAController.Ctx.Input.RequestBody, &items); err != nil {
		oPCUAController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		oPCUAController.ServeJSON()
		return
	}
	fail := 0
	for i := range items {
		items[i].ID = 0
		if err := items[i].Create(); err != nil {
			fail++
		}
	}
	oPCUAController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "total": len(items), "fail": fail}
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
	value := ini.Empty()
	value2, err := value.NewSection("")
	if err != nil {
		oPCUAController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		oPCUAController.ServeJSON()
		return
	}
	for key, value3 := range body {
		if !strings.HasPrefix(key, "opcua_publish_") {
			continue
		}
		var sVal string
		switch val := value3.(type) {
		case string:
			sVal = val
		case bool:
			if val {
				sVal = "true"
			} else {
				sVal = "false"
			}
		case float64:
			sVal = strings.TrimRight(strings.TrimRight(strconv.FormatFloat(val, 'f', -1, 64), "0"), ".")
		default:
			continue
		}
		_, _ = value2.NewKey(key, sVal)
	}
	if err := value.SaveTo(filepath.Join("conf", "opcuaserver.conf")); err != nil {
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
