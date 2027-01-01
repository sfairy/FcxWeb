package controllers

import (
	"encoding/json"
	"fcxweb/backend/internal/service"

	"fcxweb/backend/internal/models"
)

// ---- 通用响应辅助 ----

func respOK(rawFieldValue interface {
	GetInt(string, ...int) (int, error)
}, payloadData interface{}, total ...int64) map[string]interface{} {
	mapping := map[string]interface{}{"code": 0, "msg": "ok", "data": payloadData}
	if len(total) > 0 {
		mapping["total"] = total[0]
	}
	return mapping
}

// ---- SNMP 设备模型 ----

func (snmpDeviceModelController *SnmpDeviceModelController) ModelList() {
	page, _ := snmpDeviceModelController.GetInt("page", 1)
	size, _ := snmpDeviceModelController.GetInt("size", 20)
	if size <= 0 {
		size = 20
	}
	if page <= 0 {
		page = 1
	}
	muid := snmpDeviceModelController.GetString("muid")
	if muid == "" {
		var body struct {
			Muid    string `json:"muid"`
			Page    int    `json:"page"`
			Size    int    `json:"size"`
			PageNum int    `json:"pageNum"`
		}
		_ = json.Unmarshal(snmpDeviceModelController.Ctx.Input.RequestBody, &body)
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
	modelList, total, err := service.SnmpModelList(page, size, muid)
	if err != nil {
		snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		snmpDeviceModelController.ServeJSON()
		return
	}
	snmpDeviceModelController.Data["json"] = respOK(snmpDeviceModelController, modelList, total)
	snmpDeviceModelController.ServeJSON()
}

func (snmpDeviceModelController *SnmpDeviceModelController) ModelAdd() {
	var snmpDevicesDataModel models.SnmpDevicesDataModel
	if err := json.Unmarshal(snmpDeviceModelController.Ctx.Input.RequestBody, &snmpDevicesDataModel); err != nil {
		snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		snmpDeviceModelController.ServeJSON()
		return
	}
	if err := service.SnmpModelAdd(&snmpDevicesDataModel); err != nil {
		snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		snmpDeviceModelController.ServeJSON()
		return
	}
	snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": snmpDevicesDataModel}
	snmpDeviceModelController.ServeJSON()
}

func (snmpDeviceModelController *SnmpDeviceModelController) ModelEdit() {
	var snmpDevicesDataModel models.SnmpDevicesDataModel
	if err := json.Unmarshal(snmpDeviceModelController.Ctx.Input.RequestBody, &snmpDevicesDataModel); err != nil {
		snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		snmpDeviceModelController.ServeJSON()
		return
	}
	if err := service.SnmpModelUpdate(&snmpDevicesDataModel); err != nil {
		snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		snmpDeviceModelController.ServeJSON()
		return
	}
	snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": snmpDevicesDataModel}
	snmpDeviceModelController.ServeJSON()
}

func (snmpDeviceModelController *SnmpDeviceModelController) ModelDel() {
	deviceID := snmpDeviceModelController.GetString("id")
	if deviceID == "" {
		var body struct {
			ID int64 `json:"id"`
		}
		_ = json.Unmarshal(snmpDeviceModelController.Ctx.Input.RequestBody, &body)
		if body.ID > 0 {
			snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": body.ID}
			if err := service.SnmpModelDel(body.ID); err != nil {
				snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
			}
			snmpDeviceModelController.ServeJSON()
			return
		}
	}
	if err := service.SnmpModelDel(deviceID); err != nil {
		snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		snmpDeviceModelController.ServeJSON()
		return
	}
	snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	snmpDeviceModelController.ServeJSON()
}

func (snmpDeviceModelController *SnmpDeviceModelController) ModelGet() {
	deviceID := snmpDeviceModelController.GetString("id")
	if deviceID == "" {
		var body struct {
			ID int64 `json:"id"`
		}
		_ = json.Unmarshal(snmpDeviceModelController.Ctx.Input.RequestBody, &body)
		if body.ID > 0 {
			modelValue, err := service.SnmpModelGet(body.ID)
			if err != nil {
				snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
			} else {
				snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": modelValue}
			}
			snmpDeviceModelController.ServeJSON()
			return
		}
	}
	currentModelValue, err := service.SnmpModelGet(deviceID)
	if err != nil {
		snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		snmpDeviceModelController.ServeJSON()
		return
	}
	snmpDeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": currentModelValue}
	snmpDeviceModelController.ServeJSON()
}

// ---- Modbus 设备模型 ----

func itoa64(count int64) string {
	if count == 0 {
		return "0"
	}
	neg := count < 0
	if neg {
		count = -count
	}
	var itemList [24]byte
	i := len(itemList)
	for count > 0 {
		i--
		itemList[i] = byte('0' + count%10)
		count /= 10
	}
	if neg {
		i--
		itemList[i] = '-'
	}
	return string(itemList[i:])
}

// ---- DLT645 ----

func (dLT645DeviceModelController *DLT645DeviceModelController) ModelList() {
	page, _ := dLT645DeviceModelController.GetInt("page", 1)
	size, _ := dLT645DeviceModelController.GetInt("size", 20)
	modelList, total, err := service.DLT645NodeList(page, size, dLT645DeviceModelController.GetString("muid"))
	if err != nil {
		dLT645DeviceModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		dLT645DeviceModelController.ServeJSON()
		return
	}
	dLT645DeviceModelController.Data["json"] = respOK(dLT645DeviceModelController, modelList, total)
	dLT645DeviceModelController.ServeJSON()
}

func (dLT645DeviceModelController *DLT645DeviceModelController) ModelAdd() {
	var dlt645DevicesDataModel models.Dlt645DevicesDataModel
	if err := json.Unmarshal(dLT645DeviceModelController.Ctx.Input.RequestBody, &dlt645DevicesDataModel); err != nil {
		dLT645DeviceModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		dLT645DeviceModelController.ServeJSON()
		return
	}
	if err := service.DLT645NodeAdd(&dlt645DevicesDataModel); err != nil {
		dLT645DeviceModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		dLT645DeviceModelController.ServeJSON()
		return
	}
	dLT645DeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": dlt645DevicesDataModel}
	dLT645DeviceModelController.ServeJSON()
}

func (dLT645DeviceModelController *DLT645DeviceModelController) ModelEdit() {
	var dlt645DevicesDataModel models.Dlt645DevicesDataModel
	if err := json.Unmarshal(dLT645DeviceModelController.Ctx.Input.RequestBody, &dlt645DevicesDataModel); err != nil {
		dLT645DeviceModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		dLT645DeviceModelController.ServeJSON()
		return
	}
	if err := service.DLT645NodeEdit(&dlt645DevicesDataModel); err != nil {
		dLT645DeviceModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		dLT645DeviceModelController.ServeJSON()
		return
	}
	dLT645DeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": dlt645DevicesDataModel}
	dLT645DeviceModelController.ServeJSON()
}

func (dLT645DeviceModelController *DLT645DeviceModelController) ModelDel() {
	if err := service.DLT645NodeDel(dLT645DeviceModelController.GetString("id")); err != nil {
		dLT645DeviceModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		dLT645DeviceModelController.ServeJSON()
		return
	}
	dLT645DeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	dLT645DeviceModelController.ServeJSON()
}

// ---- CJT188 ----

func (cJT188DeviceModelController *CJT188DeviceModelController) ModelList() {
	page, _ := cJT188DeviceModelController.GetInt("page", 1)
	size, _ := cJT188DeviceModelController.GetInt("size", 20)
	modelList, total, err := service.CJT188NodeList(page, size, cJT188DeviceModelController.GetString("muid"))
	if err != nil {
		cJT188DeviceModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		cJT188DeviceModelController.ServeJSON()
		return
	}
	cJT188DeviceModelController.Data["json"] = respOK(cJT188DeviceModelController, modelList, total)
	cJT188DeviceModelController.ServeJSON()
}

func (cJT188DeviceModelController *CJT188DeviceModelController) ModelAdd() {
	var cjt188DevicesDataModel models.Cjt188DevicesDataModel
	if err := json.Unmarshal(cJT188DeviceModelController.Ctx.Input.RequestBody, &cjt188DevicesDataModel); err != nil {
		cJT188DeviceModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		cJT188DeviceModelController.ServeJSON()
		return
	}
	if err := service.CJT188NodeAdd(&cjt188DevicesDataModel); err != nil {
		cJT188DeviceModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		cJT188DeviceModelController.ServeJSON()
		return
	}
	cJT188DeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": cjt188DevicesDataModel}
	cJT188DeviceModelController.ServeJSON()
}

func (cJT188DeviceModelController *CJT188DeviceModelController) ModelEdit() {
	var cjt188DevicesDataModel models.Cjt188DevicesDataModel
	if err := json.Unmarshal(cJT188DeviceModelController.Ctx.Input.RequestBody, &cjt188DevicesDataModel); err != nil {
		cJT188DeviceModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		cJT188DeviceModelController.ServeJSON()
		return
	}
	if err := service.CJT188NodeEdit(&cjt188DevicesDataModel); err != nil {
		cJT188DeviceModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		cJT188DeviceModelController.ServeJSON()
		return
	}
	cJT188DeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": cjt188DevicesDataModel}
	cJT188DeviceModelController.ServeJSON()
}

func (cJT188DeviceModelController *CJT188DeviceModelController) ModelDel() {
	if err := service.CJT188NodeDel(cJT188DeviceModelController.GetString("id")); err != nil {
		cJT188DeviceModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		cJT188DeviceModelController.ServeJSON()
		return
	}
	cJT188DeviceModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	cJT188DeviceModelController.ServeJSON()
}

// ---- IEC104 ----

func (iEC104ModelController *IEC104ModelController) ModelList() {
	page, _ := iEC104ModelController.GetInt("page", 1)
	size, _ := iEC104ModelController.GetInt("size", 20)
	modelList, total, err := service.IEC104NodeList(page, size, iEC104ModelController.GetString("muid"))
	if err != nil {
		iEC104ModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		iEC104ModelController.ServeJSON()
		return
	}
	iEC104ModelController.Data["json"] = respOK(iEC104ModelController, modelList, total)
	iEC104ModelController.ServeJSON()
}

func (iEC104ModelController *IEC104ModelController) ModelAdd() {
	var iec104DevicesDataModel models.Iec104DevicesDataModel
	if err := json.Unmarshal(iEC104ModelController.Ctx.Input.RequestBody, &iec104DevicesDataModel); err != nil {
		iEC104ModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		iEC104ModelController.ServeJSON()
		return
	}
	if err := service.IEC104NodeAdd(&iec104DevicesDataModel); err != nil {
		iEC104ModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		iEC104ModelController.ServeJSON()
		return
	}
	iEC104ModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": iec104DevicesDataModel}
	iEC104ModelController.ServeJSON()
}

func (iEC104ModelController *IEC104ModelController) ModelEdit() {
	var iec104DevicesDataModel models.Iec104DevicesDataModel
	if err := json.Unmarshal(iEC104ModelController.Ctx.Input.RequestBody, &iec104DevicesDataModel); err != nil {
		iEC104ModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		iEC104ModelController.ServeJSON()
		return
	}
	if err := service.IEC104NodeEdit(&iec104DevicesDataModel); err != nil {
		iEC104ModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		iEC104ModelController.ServeJSON()
		return
	}
	iEC104ModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": iec104DevicesDataModel}
	iEC104ModelController.ServeJSON()
}

func (iEC104ModelController *IEC104ModelController) ModelDel() {
	if err := service.IEC104NodeDel(iEC104ModelController.GetString("id")); err != nil {
		iEC104ModelController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		iEC104ModelController.ServeJSON()
		return
	}
	iEC104ModelController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	iEC104ModelController.ServeJSON()
}

// ---- OPC UA ----

func (oPCUAController *OPCUAController) ModelList() {
	page, _ := oPCUAController.GetInt("page", 1)
	size, _ := oPCUAController.GetInt("size", 20)
	modelList, total, err := service.OpcuaModelList(page, size, oPCUAController.GetString("muid"))
	if err != nil {
		oPCUAController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		oPCUAController.ServeJSON()
		return
	}
	oPCUAController.Data["json"] = respOK(oPCUAController, modelList, total)
	oPCUAController.ServeJSON()
}

func (oPCUAController *OPCUAController) ModelAdd() {
	var opcuaDevicesDataModel models.OpcuaDevicesDataModel
	if err := json.Unmarshal(oPCUAController.Ctx.Input.RequestBody, &opcuaDevicesDataModel); err != nil {
		oPCUAController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		oPCUAController.ServeJSON()
		return
	}
	if err := service.OpcuaModelAdd(&opcuaDevicesDataModel); err != nil {
		oPCUAController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		oPCUAController.ServeJSON()
		return
	}
	oPCUAController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": opcuaDevicesDataModel}
	oPCUAController.ServeJSON()
}

func (oPCUAController *OPCUAController) ModelEdit() {
	var opcuaDevicesDataModel models.OpcuaDevicesDataModel
	if err := json.Unmarshal(oPCUAController.Ctx.Input.RequestBody, &opcuaDevicesDataModel); err != nil {
		oPCUAController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		oPCUAController.ServeJSON()
		return
	}
	if err := service.OpcuaModelUpdate(&opcuaDevicesDataModel); err != nil {
		oPCUAController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		oPCUAController.ServeJSON()
		return
	}
	oPCUAController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": opcuaDevicesDataModel}
	oPCUAController.ServeJSON()
}

func (oPCUAController *OPCUAController) ModelDel() {
	if err := service.OpcuaModelDel(oPCUAController.GetString("id")); err != nil {
		oPCUAController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		oPCUAController.ServeJSON()
		return
	}
	oPCUAController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	oPCUAController.ServeJSON()
}

// ---- IEC61850 ----

func (iEC61850Controller *IEC61850Controller) ModelList() {
	page, _ := iEC61850Controller.GetInt("page", 1)
	size, _ := iEC61850Controller.GetInt("size", 20)
	modelList, total, err := service.IEC61850ModelList(page, size, iEC61850Controller.GetString("muid"), iEC61850Controller.GetString("keyword"))
	if err != nil {
		iEC61850Controller.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		iEC61850Controller.ServeJSON()
		return
	}
	iEC61850Controller.Data["json"] = respOK(iEC61850Controller, modelList, total)
	iEC61850Controller.ServeJSON()
}

func (iEC61850Controller *IEC61850Controller) ModelAdd() {
	var iec61850DevicesDataModel models.Iec61850DevicesDataModel
	if err := json.Unmarshal(iEC61850Controller.Ctx.Input.RequestBody, &iec61850DevicesDataModel); err != nil {
		iEC61850Controller.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		iEC61850Controller.ServeJSON()
		return
	}
	if err := service.IEC61850ModelAdd(&iec61850DevicesDataModel); err != nil {
		iEC61850Controller.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		iEC61850Controller.ServeJSON()
		return
	}
	iEC61850Controller.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": iec61850DevicesDataModel}
	iEC61850Controller.ServeJSON()
}

func (iEC61850Controller *IEC61850Controller) ModelEdit() {
	var iec61850DevicesDataModel models.Iec61850DevicesDataModel
	if err := json.Unmarshal(iEC61850Controller.Ctx.Input.RequestBody, &iec61850DevicesDataModel); err != nil {
		iEC61850Controller.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		iEC61850Controller.ServeJSON()
		return
	}
	if err := service.IEC61850ModelUpdate(&iec61850DevicesDataModel); err != nil {
		iEC61850Controller.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		iEC61850Controller.ServeJSON()
		return
	}
	iEC61850Controller.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": iec61850DevicesDataModel}
	iEC61850Controller.ServeJSON()
}

func (iEC61850Controller *IEC61850Controller) ModelDel() {
	if err := service.IEC61850ModelDel(iEC61850Controller.GetString("id")); err != nil {
		iEC61850Controller.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		iEC61850Controller.ServeJSON()
		return
	}
	iEC61850Controller.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	iEC61850Controller.ServeJSON()
}

// ---- MQTT ----

func (mqttController *MqttController) ModelList() {
	page, _ := mqttController.GetInt("page", 1)
	size, _ := mqttController.GetInt("size", 20)
	modelList, total, err := service.MqttModelList(page, size, mqttController.GetString("muid"))
	if err != nil {
		mqttController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		mqttController.ServeJSON()
		return
	}
	mqttController.Data["json"] = respOK(mqttController, modelList, total)
	mqttController.ServeJSON()
}

func (mqttController *MqttController) ModelAdd() {
	var mqttDevicesDataModel models.MqttDevicesDataModel
	if err := json.Unmarshal(mqttController.Ctx.Input.RequestBody, &mqttDevicesDataModel); err != nil {
		mqttController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		mqttController.ServeJSON()
		return
	}
	if err := service.MqttModelAdd(&mqttDevicesDataModel); err != nil {
		mqttController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		mqttController.ServeJSON()
		return
	}
	mqttController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": mqttDevicesDataModel}
	mqttController.ServeJSON()
}

func (mqttController *MqttController) ModelEdit() {
	var mqttDevicesDataModel models.MqttDevicesDataModel
	if err := json.Unmarshal(mqttController.Ctx.Input.RequestBody, &mqttDevicesDataModel); err != nil {
		mqttController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		mqttController.ServeJSON()
		return
	}
	if err := service.MqttModelUpdate(&mqttDevicesDataModel); err != nil {
		mqttController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		mqttController.ServeJSON()
		return
	}
	mqttController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": mqttDevicesDataModel}
	mqttController.ServeJSON()
}

func (mqttController *MqttController) ModelDel() {
	if err := service.MqttModelDel(mqttController.GetString("id")); err != nil {
		mqttController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		mqttController.ServeJSON()
		return
	}
	mqttController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	mqttController.ServeJSON()
}

// ---- HJ212 ----

func (hJ212Controller *HJ212Controller) ModelList() {
	page, _ := hJ212Controller.GetInt("page", 1)
	size, _ := hJ212Controller.GetInt("size", 20)
	modelList, total, err := service.HJ212ModelList(page, size, hJ212Controller.GetString("muid"))
	if err != nil {
		hJ212Controller.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		hJ212Controller.ServeJSON()
		return
	}
	hJ212Controller.Data["json"] = respOK(hJ212Controller, modelList, total)
	hJ212Controller.ServeJSON()
}

func (hJ212Controller *HJ212Controller) ModelAdd() {
	var hj212DevicesDataModel models.Hj212DevicesDataModel
	if err := json.Unmarshal(hJ212Controller.Ctx.Input.RequestBody, &hj212DevicesDataModel); err != nil {
		hJ212Controller.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		hJ212Controller.ServeJSON()
		return
	}
	if err := service.HJ212ModelAdd(&hj212DevicesDataModel); err != nil {
		hJ212Controller.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		hJ212Controller.ServeJSON()
		return
	}
	hJ212Controller.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": hj212DevicesDataModel}
	hJ212Controller.ServeJSON()
}

func (hJ212Controller *HJ212Controller) ModelEdit() {
	var hj212DevicesDataModel models.Hj212DevicesDataModel
	if err := json.Unmarshal(hJ212Controller.Ctx.Input.RequestBody, &hj212DevicesDataModel); err != nil {
		hJ212Controller.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		hJ212Controller.ServeJSON()
		return
	}
	if err := service.HJ212ModelUpdate(&hj212DevicesDataModel); err != nil {
		hJ212Controller.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		hJ212Controller.ServeJSON()
		return
	}
	hJ212Controller.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": hj212DevicesDataModel}
	hJ212Controller.ServeJSON()
}

func (hJ212Controller *HJ212Controller) ModelDel() {
	if err := service.HJ212ModelDel(hJ212Controller.GetString("id")); err != nil {
		hJ212Controller.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		hJ212Controller.ServeJSON()
		return
	}
	hJ212Controller.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	hJ212Controller.ServeJSON()
}

// ---- BACnet ----

func (bacnetController *BacnetController) ModelList() {
	page, _ := bacnetController.GetInt("page", 1)
	size, _ := bacnetController.GetInt("size", 20)
	modelList, total, err := service.BACnetModelList(page, size, bacnetController.GetString("muid"))
	if err != nil {
		bacnetController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		bacnetController.ServeJSON()
		return
	}
	bacnetController.Data["json"] = respOK(bacnetController, modelList, total)
	bacnetController.ServeJSON()
}

func (bacnetController *BacnetController) ModelAdd() {
	var bacnetDevicesDataModel models.BacnetDevicesDataModel
	if err := json.Unmarshal(bacnetController.Ctx.Input.RequestBody, &bacnetDevicesDataModel); err != nil {
		bacnetController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		bacnetController.ServeJSON()
		return
	}
	if err := service.BACnetModelAdd(&bacnetDevicesDataModel); err != nil {
		bacnetController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		bacnetController.ServeJSON()
		return
	}
	bacnetController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": bacnetDevicesDataModel}
	bacnetController.ServeJSON()
}

func (bacnetController *BacnetController) ModelEdit() {
	var bacnetDevicesDataModel models.BacnetDevicesDataModel
	if err := json.Unmarshal(bacnetController.Ctx.Input.RequestBody, &bacnetDevicesDataModel); err != nil {
		bacnetController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		bacnetController.ServeJSON()
		return
	}
	if err := service.BACnetModelUpdate(&bacnetDevicesDataModel); err != nil {
		bacnetController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		bacnetController.ServeJSON()
		return
	}
	bacnetController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": bacnetDevicesDataModel}
	bacnetController.ServeJSON()
}

func (bacnetController *BacnetController) ModelDel() {
	if err := service.BACnetModelDel(bacnetController.GetString("id")); err != nil {
		bacnetController.Data["json"] = map[string]interface{}{"code": -1, "msg": err.Error()}
		bacnetController.ServeJSON()
		return
	}
	bacnetController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	bacnetController.ServeJSON()
}

// ---- DataRecipe / Flow / Maintenance / CustomReport 缺失的通用方法 ----

func (dataRecipeController *DataRecipeController) Get() {
	dispatchControllerAction(&dataRecipeController.Controller, "DataRecipe", "Get")
}

func (dataRecipeController *DataRecipeController) Delete() {
	dispatchControllerAction(&dataRecipeController.Controller, "DataRecipe", "Delete")
}

func (flowController *FlowController) Get() {
	dispatchControllerAction(&flowController.Controller, "Flow", "Get")
}

func (flowController *FlowController) Delete() {
	dispatchControllerAction(&flowController.Controller, "Flow", "Delete")
}

func (maintenanceController *MaintenanceController) Options() {
	dispatchControllerAction(&maintenanceController.Controller, "Maintenance", "Options")
}
