package controllers

import (
	"encoding/json"

	"ISMServer/models"
)

// ---- 通用响应辅助 ----

func respOK(c interface {
	GetInt(string, ...int) (int, error)
}, data interface{}, total ...int64) map[string]interface{} {
	m := map[string]interface{}{"code": 0, "msg": "ok", "data": data}
	if len(total) > 0 {
		m["total"] = total[0]
	}
	return m
}

// ---- SNMP 设备模型 ----

func (c *SnmpDeviceModelController) ModelList() {
	page, _ := c.GetInt("page", 1)
	size, _ := c.GetInt("size", 20)
	if size <= 0 {
		size = 20
	}
	if page <= 0 {
		page = 1
	}
	muid := c.GetString("muid")
	if muid == "" {
		var body struct {
			Muid    string `json:"muid"`
			Page    int    `json:"page"`
			Size    int    `json:"size"`
			PageNum int    `json:"pageNum"`
		}
		_ = json.Unmarshal(c.Ctx.Input.RequestBody, &body)
		if body.Muid != "" {
			muid = body.Muid
		}
		if body.Page > 0 {
			page = body.Page
		}
		if body.PageNum > 0 {
			page = body.PageNum
		}
		if body.Size > 0 {
			size = body.Size
		}
	}
	list, total, err := models.SnmpModelList(page, size, muid)
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = respOK(c, list, total)
	c.ServeJSON()
}

func (c *SnmpDeviceModelController) ModelAdd() {
	var m models.SnmpDevicesDataModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := models.SnmpModelAdd(&m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": m}
	c.ServeJSON()
}

func (c *SnmpDeviceModelController) ModelEdit() {
	var m models.SnmpDevicesDataModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := models.SnmpModelUpdate(&m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": m}
	c.ServeJSON()
}

func (c *SnmpDeviceModelController) ModelDel() {
	id := c.GetString("id")
	if id == "" {
		var body struct {
			ID int64 `json:"id"`
		}
		_ = json.Unmarshal(c.Ctx.Input.RequestBody, &body)
		if body.ID > 0 {
			c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": body.ID}
			if err := models.SnmpModelDel(body.ID); err != nil {
				c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
			}
			c.ServeJSON()
			return
		}
	}
	if err := models.SnmpModelDel(id); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	c.ServeJSON()
}

func (c *SnmpDeviceModelController) ModelGet() {
	id := c.GetString("id")
	if id == "" {
		var body struct {
			ID int64 `json:"id"`
		}
		_ = json.Unmarshal(c.Ctx.Input.RequestBody, &body)
		if body.ID > 0 {
			d, err := models.SnmpModelGet(body.ID)
			if err != nil {
				c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
			} else {
				c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": d}
			}
			c.ServeJSON()
			return
		}
	}
	d, err := models.SnmpModelGet(id)
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": d}
	c.ServeJSON()
}

// ---- Modbus 设备模型 ----

func itoa64(v int64) string {
	if v == 0 {
		return "0"
	}
	neg := v < 0
	if neg {
		v = -v
	}
	var b [24]byte
	i := len(b)
	for v > 0 {
		i--
		b[i] = byte('0' + v%10)
		v /= 10
	}
	if neg {
		i--
		b[i] = '-'
	}
	return string(b[i:])
}

// ---- DLT645 ----

func (c *DLT645DeviceModelController) ModelList() {
	page, _ := c.GetInt("page", 1)
	size, _ := c.GetInt("size", 20)
	list, total, err := models.DLT645NodeList(page, size, c.GetString("muid"))
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = respOK(c, list, total)
	c.ServeJSON()
}

func (c *DLT645DeviceModelController) ModelAdd() {
	var m models.Dlt645DevicesDataModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := models.DLT645NodeAdd(&m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": m}
	c.ServeJSON()
}

func (c *DLT645DeviceModelController) ModelEdit() {
	var m models.Dlt645DevicesDataModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := models.DLT645NodeEdit(&m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": m}
	c.ServeJSON()
}

func (c *DLT645DeviceModelController) ModelDel() {
	if err := models.DLT645NodeDel(c.GetString("id")); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	c.ServeJSON()
}

// ---- CJT188 ----

func (c *CJT188DeviceModelController) ModelList() {
	page, _ := c.GetInt("page", 1)
	size, _ := c.GetInt("size", 20)
	list, total, err := models.CJT188NodeList(page, size, c.GetString("muid"))
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = respOK(c, list, total)
	c.ServeJSON()
}

func (c *CJT188DeviceModelController) ModelAdd() {
	var m models.Cjt188DevicesDataModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := models.CJT188NodeAdd(&m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": m}
	c.ServeJSON()
}

func (c *CJT188DeviceModelController) ModelEdit() {
	var m models.Cjt188DevicesDataModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := models.CJT188NodeEdit(&m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": m}
	c.ServeJSON()
}

func (c *CJT188DeviceModelController) ModelDel() {
	if err := models.CJT188NodeDel(c.GetString("id")); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	c.ServeJSON()
}

// ---- IEC104 ----

func (c *IEC104ModelController) ModelList() {
	page, _ := c.GetInt("page", 1)
	size, _ := c.GetInt("size", 20)
	list, total, err := models.IEC104NodeList(page, size, c.GetString("muid"))
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = respOK(c, list, total)
	c.ServeJSON()
}

func (c *IEC104ModelController) ModelAdd() {
	var m models.Iec104DevicesDataModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := models.IEC104NodeAdd(&m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": m}
	c.ServeJSON()
}

func (c *IEC104ModelController) ModelEdit() {
	var m models.Iec104DevicesDataModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := models.IEC104NodeEdit(&m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": m}
	c.ServeJSON()
}

func (c *IEC104ModelController) ModelDel() {
	if err := models.IEC104NodeDel(c.GetString("id")); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	c.ServeJSON()
}

// ---- OPC UA ----

func (c *OPCUAController) ModelList() {
	page, _ := c.GetInt("page", 1)
	size, _ := c.GetInt("size", 20)
	list, total, err := models.OpcuaModelList(page, size, c.GetString("muid"))
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = respOK(c, list, total)
	c.ServeJSON()
}

func (c *OPCUAController) ModelAdd() {
	var m models.OpcuaDevicesDataModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := models.OpcuaModelAdd(&m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": m}
	c.ServeJSON()
}

func (c *OPCUAController) ModelEdit() {
	var m models.OpcuaDevicesDataModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := models.OpcuaModelUpdate(&m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": m}
	c.ServeJSON()
}

func (c *OPCUAController) ModelDel() {
	if err := models.OpcuaModelDel(c.GetString("id")); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	c.ServeJSON()
}

// ---- IEC61850 ----

func (c *IEC61850Controller) ModelList() {
	page, _ := c.GetInt("page", 1)
	size, _ := c.GetInt("size", 20)
	list, total, err := models.IEC61850ModelList(page, size, c.GetString("muid"), c.GetString("keyword"))
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = respOK(c, list, total)
	c.ServeJSON()
}

func (c *IEC61850Controller) ModelAdd() {
	var m models.Iec61850DevicesDataModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := models.IEC61850ModelAdd(&m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": m}
	c.ServeJSON()
}

func (c *IEC61850Controller) ModelEdit() {
	var m models.Iec61850DevicesDataModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := models.IEC61850ModelUpdate(&m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": m}
	c.ServeJSON()
}

func (c *IEC61850Controller) ModelDel() {
	if err := models.IEC61850ModelDel(c.GetString("id")); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	c.ServeJSON()
}

// ---- MQTT ----

func (c *MqttController) ModelList() {
	page, _ := c.GetInt("page", 1)
	size, _ := c.GetInt("size", 20)
	list, total, err := models.MqttModelList(page, size, c.GetString("muid"))
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = respOK(c, list, total)
	c.ServeJSON()
}

func (c *MqttController) ModelAdd() {
	var m models.MqttDevicesDataModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := models.MqttModelAdd(&m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": m}
	c.ServeJSON()
}

func (c *MqttController) ModelEdit() {
	var m models.MqttDevicesDataModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := models.MqttModelUpdate(&m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": m}
	c.ServeJSON()
}

func (c *MqttController) ModelDel() {
	if err := models.MqttModelDel(c.GetString("id")); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	c.ServeJSON()
}

// ---- HJ212 ----

func (c *HJ212Controller) ModelList() {
	page, _ := c.GetInt("page", 1)
	size, _ := c.GetInt("size", 20)
	list, total, err := models.HJ212ModelList(page, size, c.GetString("muid"))
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = respOK(c, list, total)
	c.ServeJSON()
}

func (c *HJ212Controller) ModelAdd() {
	var m models.Hj212DevicesDataModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := models.HJ212ModelAdd(&m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": m}
	c.ServeJSON()
}

func (c *HJ212Controller) ModelEdit() {
	var m models.Hj212DevicesDataModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := models.HJ212ModelUpdate(&m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": m}
	c.ServeJSON()
}

func (c *HJ212Controller) ModelDel() {
	if err := models.HJ212ModelDel(c.GetString("id")); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	c.ServeJSON()
}

// ---- BACnet ----

func (c *BacnetController) ModelList() {
	page, _ := c.GetInt("page", 1)
	size, _ := c.GetInt("size", 20)
	list, total, err := models.BACnetModelList(page, size, c.GetString("muid"))
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = respOK(c, list, total)
	c.ServeJSON()
}

func (c *BacnetController) ModelAdd() {
	var m models.BacnetDevicesDataModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := models.BACnetModelAdd(&m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": m}
	c.ServeJSON()
}

func (c *BacnetController) ModelEdit() {
	var m models.BacnetDevicesDataModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := models.BACnetModelUpdate(&m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": m}
	c.ServeJSON()
}

func (c *BacnetController) ModelDel() {
	if err := models.BACnetModelDel(c.GetString("id")); err != nil {
		c.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	c.ServeJSON()
}

// ---- DataRecipe / Flow / Maintenance / CustomReport 缺失的通用方法 ----

func (c *DataRecipeController) Get() {
	dispatchControllerAction(&c.Controller, "DataRecipe", "Get")
}

func (c *DataRecipeController) Delete() {
	dispatchControllerAction(&c.Controller, "DataRecipe", "Delete")
}

func (c *FlowController) Get() {
	dispatchControllerAction(&c.Controller, "Flow", "Get")
}

func (c *FlowController) Delete() {
	dispatchControllerAction(&c.Controller, "Flow", "Delete")
}

func (c *MaintenanceController) Options() {
	dispatchControllerAction(&c.Controller, "Maintenance", "Options")
}
