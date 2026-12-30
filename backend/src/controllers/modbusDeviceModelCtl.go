package controllers

import (
	"ISMServer/models"
	"encoding/json"
	"path/filepath"
)

// Comlist 返回本机可用串口列表（枚举 /dev 串口设备节点）
func (c *ModbusDeviceModelController) Comlist() {
	var ports []string
	for _, pattern := range []string{"/dev/cu.*", "/dev/tty.*", "/dev/ttyS*", "/dev/ttyUSB*", "/dev/ttyACM*"} {
		matches, err := filepath.Glob(pattern)
		if err != nil {
			continue
		}
		for _, m := range matches {
			if isBluetoothSerialDevice(m) {
				continue
			}
			ports = append(ports, m)
		}
	}
	c.Data["json"] = ports
	c.ServeJSON()
}

func (c *ModbusDeviceModelController) ModelAdd() {
	var m models.ModbusDevicesDataModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := models.ModbusModelAdd(&m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": m}
	c.ServeJSON()
}

func (c *ModbusDeviceModelController) ModelDel() {
	id := c.GetString("id")
	var body struct {
		ID int64 `json:"id"`
	}
	_ = json.Unmarshal(c.Ctx.Input.RequestBody, &body)
	if id == "" && body.ID > 0 {
		id = itoa64(body.ID)
	}
	if err := models.ModbusModelDel(id); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	c.ServeJSON()
}

func (c *ModbusDeviceModelController) ModelEdit() {
	var m models.ModbusDevicesDataModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := models.ModbusModelUpdate(&m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": m}
	c.ServeJSON()
}

func (c *ModbusDeviceModelController) ModelList() {
	page, _ := c.GetInt("page", 1)
	size, _ := c.GetInt("size", 20)
	muid := c.GetString("muid")
	kw := c.GetString("keyword")
	list, total, err := models.ModBusModelList(page, size, muid, kw)
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = respOK(c, list, total)
	c.ServeJSON()
}

// ModelRegisterAdd 新增 Modbus 寄存器组
func (c *ModbusDeviceModelController) ModelRegisterAdd() {
	var g models.ModbusDevicesRegisterGroup
	if err := c.BindJSON(&g); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := models.ModbusRegisterAdd(&g); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": g}
	c.ServeJSON()
}

// ModelRegisterDel 删除 Modbus 寄存器组
func (c *ModbusDeviceModelController) ModelRegisterDel() {
	id := c.GetString("id")
	if id == "" {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		c.ServeJSON()
		return
	}
	if err := models.ModbusRegisterDel(id); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	c.ServeJSON()
}

// ModelRegisterEdit 更新 Modbus 寄存器组
func (c *ModbusDeviceModelController) ModelRegisterEdit() {
	var g models.ModbusDevicesRegisterGroup
	if err := c.BindJSON(&g); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if g.ID == 0 {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		c.ServeJSON()
		return
	}
	if err := models.ModbusRegisterEdit(&g); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": g}
	c.ServeJSON()
}

// ModelRegisterGroupAdd 新增寄存器组内点位（Modbus 数据模型）
func (c *ModbusDeviceModelController) ModelRegisterGroupAdd() {
	var d models.ModbusDevicesDataModel
	if err := c.BindJSON(&d); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := models.ModbusModelAdd(&d); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": d}
	c.ServeJSON()
}

// ModelRegisterGroupDel 删除寄存器组内点位
func (c *ModbusDeviceModelController) ModelRegisterGroupDel() {
	id := c.GetString("id")
	if id == "" {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		c.ServeJSON()
		return
	}
	if err := models.ModbusModelDel(id); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	c.ServeJSON()
}

// ModelRegisterGroupEdit 更新寄存器组内点位
func (c *ModbusDeviceModelController) ModelRegisterGroupEdit() {
	var d models.ModbusDevicesDataModel
	if err := c.BindJSON(&d); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if d.ID == 0 {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		c.ServeJSON()
		return
	}
	if err := models.ModbusModelUpdate(&d); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": d}
	c.ServeJSON()
}

// ModelRegisterGroupList 分页查询寄存器组内点位列表
func (c *ModbusDeviceModelController) ModelRegisterGroupList() {
	page, _ := c.GetInt("page", 1)
	size, _ := c.GetInt("size", 20)
	filters := map[string]interface{}{}
	if muid := c.GetString("muid"); muid != "" {
		filters["muid"] = muid
	}
	if kw := c.GetString("keyword"); kw != "" {
		filters["name"] = "~" + kw
	}
	list, total, err := models.ListModbusDevicesDataModel(page, size, filters)
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": list, "total": total}
	c.ServeJSON()
}

// ModelRegisterList 分页查询 Modbus 寄存器组列表
func (c *ModbusDeviceModelController) ModelRegisterList() {
	page, _ := c.GetInt("page", 1)
	size, _ := c.GetInt("size", 20)
	filters := map[string]interface{}{}
	if muid := c.GetString("muid"); muid != "" {
		filters["muid"] = muid
	}
	if kw := c.GetString("keyword"); kw != "" {
		filters["name"] = "~" + kw
	}
	list, total, err := models.ModbusRegisterList(page, size, filters)
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": list, "total": total}
	c.ServeJSON()
}
