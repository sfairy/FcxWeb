// Package controllers —— ISMServer 逆向还原（DisplayModelCtl.go）。
// 组态模型辅助：图层 JSON 解码。
package controllers

import (
	"encoding/json"
)

// decodedDisplayLayers 解码图层 JSON 文本为图层对象数组（失败返回 nil）
func decodedDisplayLayers(layerText string) []map[string]interface{} {
	if layerText == "" {
		return nil
	}
	var layers []map[string]interface{}
	if err := json.Unmarshal([]byte(layerText), &layers); err != nil {
		// 兼容单对象包裹形式 {"layers":[...]}
		var wrapped struct {
			Layers []map[string]interface{} `json:"layers"`
		}
		if layersError := json.Unmarshal([]byte(layerText), &wrapped); layersError != nil || len(wrapped.Layers) == 0 {
			return nil
		}
		return wrapped.Layers
	}
	return layers
}
