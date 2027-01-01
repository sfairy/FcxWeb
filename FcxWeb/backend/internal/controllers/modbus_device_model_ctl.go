package controllers

import (
	"encoding/json"
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/service"
	"path/filepath"
	"strings"
)

// Comlist 返回本机可用串口列表（枚举 /dev 串口设备节点）
func (modbusDeviceModelController *ModbusDeviceModelController) Comlist() {
	var ports []string
	for _, pattern := range []string{"/dev/cu.*", "/dev/tty.*", "/dev/ttyS*", "/dev/ttyUSB*", "/dev/ttyACM*"} {
		matches, err := filepath.Glob(pattern)
		if err != nil {
			continue
		}
		for _, comlistValue := range matches {
			if isBluetoothSerialDevice(comlistValue) || strings.Contains(comlistValue, "debug-console") {
				continue
			}
			ports = append(ports, comlistValue)
		}
	}
	if len(ports) == 0 {
		// Headless/dev hosts have no serial device nodes; the original Linux
		// deployment advertises the first UART as /dev/ttyS0 so the add-model
		// form keeps a selectable default.
		ports = []string{"/dev/ttyS0"}
	}
	modbusDeviceModelController.Data["json"] = ports
	modbusDeviceModelController.ServeJSON()
}

func (modbusDeviceModelController *ModbusDeviceModelController) ModelAdd() {
	var modbusDevicesDataModel models.ModbusDevicesDataModel
	if err := json.Unmarshal(modbusDeviceModelController.Ctx.Input.RequestBody, &modbusDevicesDataModel); err != nil {
		modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		modbusDeviceModelController.ServeJSON()
		return
	}
	if err := service.ModbusModelAdd(&modbusDevicesDataModel); err != nil {
		modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		modbusDeviceModelController.ServeJSON()
		return
	}
	modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": modbusDevicesDataModel}
	modbusDeviceModelController.ServeJSON()
}

func (modbusDeviceModelController *ModbusDeviceModelController) ModelDel() {
	deviceID := modbusDeviceModelController.GetString("id")
	var body struct {
		ID int64 `json:"id"`
	}
	_ = json.Unmarshal(modbusDeviceModelController.Ctx.Input.RequestBody, &body)
	if deviceID == "" && body.ID > 0 {
		deviceID = itoa64(body.ID)
	}
	if err := service.ModbusModelDel(deviceID); err != nil {
		modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		modbusDeviceModelController.ServeJSON()
		return
	}
	modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	modbusDeviceModelController.ServeJSON()
}

func (modbusDeviceModelController *ModbusDeviceModelController) ModelEdit() {
	var modbusDevicesDataModel models.ModbusDevicesDataModel
	if err := json.Unmarshal(modbusDeviceModelController.Ctx.Input.RequestBody, &modbusDevicesDataModel); err != nil {
		modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		modbusDeviceModelController.ServeJSON()
		return
	}
	if err := service.ModbusModelUpdate(&modbusDevicesDataModel); err != nil {
		modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		modbusDeviceModelController.ServeJSON()
		return
	}
	modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": modbusDevicesDataModel}
	modbusDeviceModelController.ServeJSON()
}

func (modbusDeviceModelController *ModbusDeviceModelController) ModelList() {
	page, _ := modbusDeviceModelController.GetInt("page", 1)
	size, _ := modbusDeviceModelController.GetInt("size", 20)
	muid := modbusDeviceModelController.GetString("muid")
	kw := modbusDeviceModelController.GetString("keyword")
	modelList, total, err := service.ModBusModelList(page, size, muid, kw)
	if err != nil {
		modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		modbusDeviceModelController.ServeJSON()
		return
	}
	modbusDeviceModelController.Data["json"] = respOK(modbusDeviceModelController, modelList, total)
	modbusDeviceModelController.ServeJSON()
}

// ModelRegisterAdd 新增 Modbus 寄存器组
func (modbusDeviceModelController *ModbusDeviceModelController) ModelRegisterAdd() {
	var modbusDevicesRegisterGroup models.ModbusDevicesRegisterGroup
	if err := modbusDeviceModelController.BindJSON(&modbusDevicesRegisterGroup); err != nil {
		modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		modbusDeviceModelController.ServeJSON()
		return
	}
	if err := service.ModbusRegisterAdd(&modbusDevicesRegisterGroup); err != nil {
		modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		modbusDeviceModelController.ServeJSON()
		return
	}
	modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": modbusDevicesRegisterGroup}
	modbusDeviceModelController.ServeJSON()
}

// ModelRegisterDel 删除 Modbus 寄存器组
func (modbusDeviceModelController *ModbusDeviceModelController) ModelRegisterDel() {
	deviceID := modbusDeviceModelController.GetString("id")
	if deviceID == "" {
		modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		modbusDeviceModelController.ServeJSON()
		return
	}
	if err := service.ModbusRegisterDel(deviceID); err != nil {
		modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		modbusDeviceModelController.ServeJSON()
		return
	}
	modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	modbusDeviceModelController.ServeJSON()
}

// ModelRegisterEdit 更新 Modbus 寄存器组
func (modbusDeviceModelController *ModbusDeviceModelController) ModelRegisterEdit() {
	var modbusDevicesRegisterGroup models.ModbusDevicesRegisterGroup
	if err := modbusDeviceModelController.BindJSON(&modbusDevicesRegisterGroup); err != nil {
		modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		modbusDeviceModelController.ServeJSON()
		return
	}
	if modbusDevicesRegisterGroup.ID == 0 {
		modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		modbusDeviceModelController.ServeJSON()
		return
	}
	if err := service.ModbusRegisterEdit(&modbusDevicesRegisterGroup); err != nil {
		modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		modbusDeviceModelController.ServeJSON()
		return
	}
	modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": modbusDevicesRegisterGroup}
	modbusDeviceModelController.ServeJSON()
}

// ModelRegisterGroupAdd 新增寄存器组内点位（Modbus 数据模型）
func (modbusDeviceModelController *ModbusDeviceModelController) ModelRegisterGroupAdd() {
	var modbusDevicesDataModel models.ModbusDevicesDataModel
	if err := modbusDeviceModelController.BindJSON(&modbusDevicesDataModel); err != nil {
		modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		modbusDeviceModelController.ServeJSON()
		return
	}
	if err := service.ModbusModelAdd(&modbusDevicesDataModel); err != nil {
		modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		modbusDeviceModelController.ServeJSON()
		return
	}
	modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": modbusDevicesDataModel}
	modbusDeviceModelController.ServeJSON()
}

// ModelRegisterGroupDel 删除寄存器组内点位
func (modbusDeviceModelController *ModbusDeviceModelController) ModelRegisterGroupDel() {
	deviceID := modbusDeviceModelController.GetString("id")
	if deviceID == "" {
		modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		modbusDeviceModelController.ServeJSON()
		return
	}
	if err := service.ModbusModelDel(deviceID); err != nil {
		modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		modbusDeviceModelController.ServeJSON()
		return
	}
	modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	modbusDeviceModelController.ServeJSON()
}

// ModelRegisterGroupEdit 更新寄存器组内点位
func (modbusDeviceModelController *ModbusDeviceModelController) ModelRegisterGroupEdit() {
	var modbusDevicesDataModel models.ModbusDevicesDataModel
	if err := modbusDeviceModelController.BindJSON(&modbusDevicesDataModel); err != nil {
		modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		modbusDeviceModelController.ServeJSON()
		return
	}
	if modbusDevicesDataModel.ID == 0 {
		modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		modbusDeviceModelController.ServeJSON()
		return
	}
	if err := service.ModbusModelUpdate(&modbusDevicesDataModel); err != nil {
		modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		modbusDeviceModelController.ServeJSON()
		return
	}
	modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": modbusDevicesDataModel}
	modbusDeviceModelController.ServeJSON()
}

// ModelRegisterGroupList 分页查询寄存器组内点位列表
func (modbusDeviceModelController *ModbusDeviceModelController) ModelRegisterGroupList() {
	page, _ := modbusDeviceModelController.GetInt("page", 1)
	size, _ := modbusDeviceModelController.GetInt("size", 20)
	filters := map[string]interface{}{}
	if muid := modbusDeviceModelController.GetString("muid"); muid != "" {
		filters["muid"] = muid
	}
	if kw := modbusDeviceModelController.GetString("keyword"); kw != "" {
		filters["name"] = "~" + kw
	}
	groupList, total, err := service.ListModbusDevicesDataModel(page, size, filters)
	if err != nil {
		modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		modbusDeviceModelController.ServeJSON()
		return
	}
	modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": groupList, "total": total}
	modbusDeviceModelController.ServeJSON()
}

// ModelRegisterList 分页查询 Modbus 寄存器组列表
func (modbusDeviceModelController *ModbusDeviceModelController) ModelRegisterList() {
	page, _ := modbusDeviceModelController.GetInt("page", 1)
	size, _ := modbusDeviceModelController.GetInt("size", 20)
	filters := map[string]interface{}{}
	if muid := modbusDeviceModelController.GetString("muid"); muid != "" {
		filters["muid"] = muid
	}
	if kw := modbusDeviceModelController.GetString("keyword"); kw != "" {
		filters["name"] = "~" + kw
	}
	registerList, total, err := service.ModbusRegisterList(page, size, filters)
	if err != nil {
		modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		modbusDeviceModelController.ServeJSON()
		return
	}
	modbusDeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": registerList, "total": total}
	modbusDeviceModelController.ServeJSON()
}
