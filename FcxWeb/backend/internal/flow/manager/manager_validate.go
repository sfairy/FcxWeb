package manager

import (
	"fmt"
	"strings"

	"fcxweb/backend/internal/flow/poc"
	"fcxweb/backend/internal/models"
)

var supportedFlowNodeTypes = map[string]bool{
	"": true, "comment": true, "log": true, "end": true, "break": true,
	"page": true, "output": true, "input": true, "start": true, "trigger": true,
	"fcxweb/deviceinput": true, "deviceinput": true, "fcxweb/realtimeinput": true, "realtimeinput": true,
	"fcxweb/devicestatusinput": true, "fcxweb/realtimealarm": true,
	"fcxweb/historydata": true, "fcxweb/historyalarm": true,
	"endpoint/http": true, "endpoint/schedule": true, "endpoint/mqtt": true, "endpoint/ws": true, "endpoint/opcua": true, "endpoint/net": true,
	"fcxweb/deviceoutput": true, "deviceoutput": true, "fcxweb/deriveddataoutput": true,
	"device_write": true, "devicewrite": true, "fcxweb/devicewrite": true,
	"fcxweb/writeandconfirm": true, "writeandconfirm": true, "write_and_confirm": true,
	"fcxweb/devicebatchoutput": true, "devicebatchoutput": true,
	"fcxweb/alarmaction": true, "alarmaction": true,
	"fcxweb/changefilter": true, "changefilter": true,
	"fcxweb/dataaggregate": true, "dataaggregate": true,
	"fcxweb/dataquality": true, "dataquality": true,
	"fcxweb/windowaggregate": true, "windowaggregate": true,
	"fcxweb/staledetector": true, "staledetector": true,
	"restapicall": true, "http": true, "httprequest": true, "http_request": true,
	"exprfilter": true, "condition": true, "filter": true,
	"jsfilter": true,
	"exprtransform": true, "transform": true, "metadatatransform": true, "metadata_transform": true,
	"jstransform": true, "functions": true, "script": true,
	"fcxweb/script": true, "fcxweb/scriptexec": true, "fcxweb/scriptexecution": true,
	"switch": true, "jsswitch": true, "delay": true, "exec": true,
}

func containsTemplate(value string) bool {
	return strings.Contains(value, "${")
}

// ValidateFlowDefinition 对流程草稿执行结构、配置、DAG 与引用项目一致性校验。
func (manager *Manager) ValidateFlowDefinition(projectUUID, raw string) error {
	def, err := poc.ParseDefinition(raw)
	if err != nil {
		return fmt.Errorf("流程定义解析失败: %w", err)
	}
	if len(def.Nodes) == 0 {
		return fmt.Errorf("流程定义缺少节点")
	}
	nodeIDs := map[string]bool{}
	nodeTypes := map[string]string{}
	referencedDevices := map[string]string{} // device uuid -> point uuid(optional)
	referencedPoints := map[string]string{}  // point uuid -> device uuid(optional)
	referencedScripts := []string{}
	referencedRecipes := []string{}
	deviceRef := func(nodeID, deviceUUID, pointUUID string) {
		deviceUUID = strings.TrimSpace(deviceUUID)
		pointUUID = strings.TrimSpace(pointUUID)
		if deviceUUID != "" && !containsTemplate(deviceUUID) {
			referencedDevices[deviceUUID] = pointUUID
		}
		if pointUUID != "" && !containsTemplate(pointUUID) {
			referencedPoints[pointUUID] = deviceUUID
		}
		_ = nodeID
	}
	for _, node := range def.Nodes {
		nodeID := strings.TrimSpace(node.ID)
		if nodeID == "" {
			return fmt.Errorf("流程节点缺少 id")
		}
		if nodeIDs[nodeID] {
			return fmt.Errorf("流程节点 ID 重复: %s", nodeID)
		}
		nodeIDs[nodeID] = true
		nodeType := strings.ToLower(strings.TrimSpace(node.Type))
		nodeTypes[nodeID] = nodeType
		if nodeType == "" {
			return fmt.Errorf("节点 %s 缺少类型", nodeID)
		}
		cfg := node.Config
		if cfg == nil {
			cfg = map[string]interface{}{}
		}
		if !supportedFlowNodeTypes[nodeType] {
			return fmt.Errorf("节点 %s 类型不受支持: %s", nodeID, node.Type)
		}
		switch nodeType {
		case "fcxweb/deviceoutput", "fcxweb/deriveddataoutput", "deviceoutput", "device_write", "devicewrite", "fcxweb/devicewrite":
			deviceUUID := nodeCfgString(cfg, "deviceUuid", "device_uuid", "device", "deviceKey", "device_key", "targetDeviceUuid")
			pointUUID := nodeCfgString(cfg, "dataUuid", "data_uuid", "pointUuid", "point_uuid", "dataKey", "data_key", "point")
			if deviceUUID == "" {
				return fmt.Errorf("节点 %s 缺少设备配置 deviceUuid", nodeID)
			}
			if pointUUID == "" {
				return fmt.Errorf("节点 %s 缺少点位配置 dataUuid", nodeID)
			}
			deviceRef(nodeID, deviceUUID, pointUUID)
		case "fcxweb/writeandconfirm", "writeandconfirm", "write_and_confirm":
			deviceUUID := nodeCfgString(cfg, "deviceUuid", "device_uuid", "device", "deviceKey", "device_key")
			pointUUID := nodeCfgString(cfg, "dataUuid", "data_uuid", "pointUuid", "point_uuid", "dataKey", "data_key", "point")
			if deviceUUID == "" {
				return fmt.Errorf("节点 %s 缺少设备配置 deviceUuid", nodeID)
			}
			if pointUUID == "" {
				return fmt.Errorf("节点 %s 缺少点位配置 dataUuid", nodeID)
			}
			deviceRef(nodeID, deviceUUID, pointUUID)
		case "fcxweb/devicebatchoutput", "devicebatchoutput":
			targets := cfgTargets(cfg)
			if len(targets) == 0 {
				return fmt.Errorf("节点 %s 缺少批量目标 targets", nodeID)
			}
			for _, item := range targets {
				deviceUUID := nodeCfgString(item, "deviceUuid", "device_uuid", "device", "deviceKey", "device_key")
				pointUUID := nodeCfgString(item, "dataUuid", "data_uuid", "pointUuid", "point_uuid", "dataKey", "data_key", "point")
				if deviceUUID == "" || pointUUID == "" {
					return fmt.Errorf("节点 %s 批量目标缺少设备或点位配置", nodeID)
				}
				deviceRef(nodeID, deviceUUID, pointUUID)
			}
		case "fcxweb/deviceinput", "deviceinput", "fcxweb/realtimeinput", "realtimeinput", "fcxweb/devicestatusinput", "fcxweb/realtimealarm":
			deviceUUID := nodeCfgString(cfg, "deviceUuid", "device_uuid", "device", "deviceKey", "device_key")
			if deviceUUID != "" {
				puuids := nodeCfgStringList(cfg, "dataUuids", "data_uuids", "pointUuids", "point_uuids")
				if len(puuids) == 0 {
					if one := nodeCfgString(cfg, "dataUuid", "data_uuid", "pointUuid", "point_uuid"); one != "" {
						puuids = []string{one}
					}
				}
				if len(puuids) == 0 {
					deviceRef(nodeID, deviceUUID, "")
				} else {
					for _, point := range puuids {
						deviceRef(nodeID, deviceUUID, point)
					}
				}
			}
		case "restapicall", "http", "httprequest", "http_request":
			url := nodeCfgString(cfg, "url", "endpoint", "requestUrl", "request_url")
			if url == "" {
				return fmt.Errorf("节点 %s 缺少请求地址 url", nodeID)
			}
			if !containsTemplate(url) && !strings.HasPrefix(url, "http://") && !strings.HasPrefix(url, "https://") {
				return fmt.Errorf("节点 %s 的 url 仅支持 http/https", nodeID)
			}
		case "exprfilter", "condition", "filter", "exprtransform", "transform", "metadatatransform", "metadata_transform":
			expr := nodeCfgString(cfg, "expr", "expression", "condition", "rules")
			if expr == "" {
				return fmt.Errorf("节点 %s 缺少表达式配置 expr", nodeID)
			}
		case "jsfilter", "jsswitch", "jstransform", "functions", "script",
			"fcxweb/script", "fcxweb/scriptexec", "fcxweb/scriptexecution":
			scriptUUID := nodeCfgString(cfg, "scriptUuid", "script_uuid", "scriptId", "script_id")
			if scriptUUID != "" && !containsTemplate(scriptUUID) {
				referencedScripts = append(referencedScripts, scriptUUID)
			}
			code := nodeCfgString(cfg, "script", "code", "scriptContent", "script_content", "expr", "expression")
			if scriptUUID == "" && code == "" {
				return fmt.Errorf("节点 %s 缺少脚本配置", nodeID)
			}
		case "switch":
			if _, ok := cfg["cases"]; !ok {
				if _, ok2 := cfg["expression"]; !ok2 {
					if _, ok3 := cfg["expr"]; !ok3 {
						return fmt.Errorf("节点 %s 缺少 switch 配置", nodeID)
					}
				}
			}
		case "delay":
			if nodeCfgInt(cfg, []string{"durationMs", "duration_ms", "delayMs", "ms"}, 0) <= 0 {
				if nodeCfgInt(cfg, []string{"duration", "seconds"}, 0) <= 0 {
					if text := nodeCfgString(cfg, "duration", "delay", "time"); text == "" {
						return fmt.Errorf("节点 %s 缺少延迟时长配置", nodeID)
					}
				}
			}
		case "exec":
			if nodeCfgString(cfg, "command", "cmd", "binary") == "" {
				return fmt.Errorf("节点 %s 缺少命令配置", nodeID)
			}
		}
		// 通用脚本/配方节点引用
		for _, key := range []string{"scriptUuid", "script_uuid"} {
			if value := nodeCfgString(cfg, key); value != "" && !containsTemplate(value) {
				referencedScripts = append(referencedScripts, value)
			}
		}
		for _, key := range []string{"recipeUuid", "recipe_uuid"} {
			if value := nodeCfgString(cfg, key); value != "" && !containsTemplate(value) {
				referencedRecipes = append(referencedRecipes, value)
			}
		}
	}

	// 连线与环路校验
	adjacency := map[string][]string{}
	for _, edge := range def.Edges {
		from := strings.TrimSpace(edge.From)
		to := strings.TrimSpace(edge.To)
		if from == "" || to == "" {
			return fmt.Errorf("流程连线缺少起点或终点")
		}
		if !nodeIDs[from] {
			return fmt.Errorf("流程连线起点节点不存在: %s", from)
		}
		if !nodeIDs[to] {
			return fmt.Errorf("流程连线终点节点不存在: %s", to)
		}
		if from == to {
			return fmt.Errorf("流程连线存在自环: %s", from)
		}
		adjacency[from] = append(adjacency[from], to)
	}
	if len(def.Nodes) > 1 && len(def.Edges) == 0 {
		// 单节点允许无边，多节点无边视为无效连线
		return fmt.Errorf("流程连线为空，无法构成可执行 DAG")
	}
	color := map[string]int{}
	var visit func(string) error
	visit = func(nodeID string) error {
		color[nodeID] = 1
		for _, next := range adjacency[nodeID] {
			if color[next] == 1 {
				return fmt.Errorf("流程连线存在环路: %s -> %s", nodeID, next)
			}
			if color[next] == 0 {
				if err := visit(next); err != nil {
					return err
				}
			}
		}
		color[nodeID] = 2
		return nil
	}
	for nodeID := range nodeIDs {
		if color[nodeID] == 0 {
			if err := visit(nodeID); err != nil {
				return err
			}
		}
	}

	// 引用存在性及项目一致性校验
	if db := models.EnsureDB(); db != nil && projectUUID != "" {
		if len(referencedPoints) > 0 || len(referencedDevices) > 0 {
			if db.Migrator().HasTable("device_real_data") {
				for deviceUUID, pointUUID := range referencedDevices {
					if pointUUID == "" {
						var count int64
						db.Model(&models.DeviceRealData{}).
							Where("project_uuid = ? AND device_uuid = ?", projectUUID, deviceUUID).
							Count(&count)
						if count == 0 {
							var other int64
							db.Model(&models.DeviceRealData{}).Where("device_uuid = ?", deviceUUID).Count(&other)
							if other > 0 {
								return fmt.Errorf("设备 %s 不属于当前项目", deviceUUID)
							}
							return fmt.Errorf("引用的设备不存在: %s", deviceUUID)
						}
					}
				}
				for pointUUID, deviceUUID := range referencedPoints {
					query := db.Model(&models.DeviceRealData{}).Where("project_uuid = ? AND uuid = ?", projectUUID, pointUUID)
					if deviceUUID != "" {
						query = query.Where("device_uuid = ?", deviceUUID)
					}
					var count int64
					if err := query.Count(&count).Error; err == nil && count == 0 {
						var other int64
						otherQuery := db.Model(&models.DeviceRealData{}).Where("uuid = ?", pointUUID)
						if deviceUUID != "" {
							otherQuery = otherQuery.Where("device_uuid = ?", deviceUUID)
						}
						otherQuery.Count(&other)
						if other > 0 {
							return fmt.Errorf("点位 %s 不属于当前项目或设备", pointUUID)
						}
						return fmt.Errorf("引用的点位不存在: %s", pointUUID)
					}
				}
			}
		}
		if len(referencedScripts) > 0 && db.Migrator().HasTable("fcxweb_script") {
			for _, scriptUUID := range referencedScripts {
				var script models.FcxWebScript
				err := db.Where("script_uuid = ? AND project_uuid = ?", scriptUUID, projectUUID).First(&script).Error
				if err != nil {
					var other models.FcxWebScript
					if db.Where("script_uuid = ?", scriptUUID).First(&other).Error == nil {
						return fmt.Errorf("引用的脚本 %s 不属于当前项目", scriptUUID)
					}
					return fmt.Errorf("引用的脚本不存在: %s", scriptUUID)
				}
			}
		}
		if len(referencedRecipes) > 0 && db.Migrator().HasTable("data_recipe") {
			for _, recipeUUID := range referencedRecipes {
				var recipe models.DataRecipe
				err := db.Where("recipe_uuid = ? AND project_uuid = ?", recipeUUID, projectUUID).First(&recipe).Error
				if err != nil {
					var other models.DataRecipe
					if db.Where("recipe_uuid = ?", recipeUUID).First(&other).Error == nil {
						return fmt.Errorf("引用的配方 %s 不属于当前项目", recipeUUID)
					}
					return fmt.Errorf("引用的配方不存在: %s", recipeUUID)
				}
			}
		}
	}
	return nil
}

func cfgTargets(cfg map[string]interface{}) []map[string]interface{} {
	out := []map[string]interface{}{}
	raw, ok := cfg["targets"]
	if !ok {
		raw = cfg["writes"]
	}
	items, ok := raw.([]interface{})
	if !ok {
		if single, ok := raw.([]map[string]interface{}); ok {
			return single
		}
		return out
	}
	for _, item := range items {
		if mapped, ok := item.(map[string]interface{}); ok {
			out = append(out, mapped)
		}
	}
	return out
}
