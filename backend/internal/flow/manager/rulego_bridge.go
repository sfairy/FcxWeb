package manager

import (
	"encoding/json"
	"sync"

	"github.com/rulego/rulego"
	"github.com/rulego/rulego/api/types"
)

// rulegoEngines 保存每个发布流程对应的 RuleGo 规则链引擎。
var (
	rulegoMu      sync.Mutex
	rulegoEngines = map[string]types.RuleEngine{}
)

// initRulegoFlow 为流程创建 RuleGo 规则链（将设备数据消息归一化为规则引擎消息），
// 原项目流水线引擎基于 rulego，失败时不影响降级到内置引擎。
func initRulegoFlow(flowUUID string) {
	chain := map[string]interface{}{
		"ruleChain": map[string]interface{}{"id": flowUUID, "name": flowUUID, "root": true},
		"metadata": map[string]interface{}{
			"nodes": []interface{}{
				map[string]interface{}{
					"id":   "s1",
					"type": "jsTransform",
					"name": "deviceDataTransform",
					"configuration": map[string]interface{}{
						"jsScript": "msg['flow_uuid']=metadata['flow_uuid']||''; return {'msg':msg,'metadata':metadata,'msgType':msgType};",
					},
				},
			},
			"connections": []interface{}{},
		},
	}
	raw, err := json.Marshal(chain)
	if err != nil {
		return
	}
	eng, err := rulego.New(flowUUID, raw)
	if err != nil || eng == nil {
		return
	}
	rulegoMu.Lock()
	if old := rulegoEngines[flowUUID]; old != nil {
		old.Stop(nil)
	}
	rulegoEngines[flowUUID] = eng
	rulegoMu.Unlock()
}

// stopRulegoFlow 停止并移除流程规则引擎。
func stopRulegoFlow(flowUUID string) {
	rulegoMu.Lock()
	eng := rulegoEngines[flowUUID]
	delete(rulegoEngines, flowUUID)
	rulegoMu.Unlock()
	if eng != nil {
		eng.Stop(nil)
	}
}

// rulegoPreprocess 通过 RuleGo 引擎预处理设备数据消息（实际业务路径调用）。
func rulegoPreprocess(flowUUID string, currentDeviceData deviceData) {
	rulegoMu.Lock()
	eng := rulegoEngines[flowUUID]
	rulegoMu.Unlock()
	if eng == nil {
		return
	}
	payload, _ := json.Marshal(map[string]interface{}{
		"flow_uuid":  flowUUID,
		"device_key": currentDeviceData.DeviceKey,
		"point_key":  currentDeviceData.PointKey,
		"value":      currentDeviceData.Value,
	})
	meta := types.NewMetadata()
	meta.PutValue("flow_uuid", flowUUID)
	meta.PutValue("device_key", currentDeviceData.DeviceKey)
	preprocessMessage := types.NewMsg(currentDeviceData.At.UnixMilli(), flowUUID, types.JSON, meta, string(payload))
	eng.OnMsg(preprocessMessage)
}
