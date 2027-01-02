package manager

import (
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"path/filepath"
	"regexp"
	"strconv"
	"strings"
	"time"

	"github.com/dop251/goja"
	"github.com/expr-lang/expr"

	"fcxweb/backend/internal/flow/devicewriter"
	"fcxweb/backend/internal/flow/poc"
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/security/netguard"
	fcxwebfunc "fcxweb/backend/internal/task/fcxwebscript/fcxwebfunc"
	"fcxweb/backend/internal/task/fcxwebscript"
)

var templateExprPattern = regexp.MustCompile(`\$\{([^{}]+)\}`)

// runtimeNode 是流程运行时通用节点：按节点类型执行对应动作并经统一通道传播错误。
type runtimeNode struct {
	manager     *Manager
	flowUUID    string
	projectUUID string
	nodeType    string
	cfg         map[string]interface{}
	nodeID      string
	nodeName    string
}

func (node *runtimeNode) Type() string { return node.nodeType }

func (node *runtimeNode) Init(ctx context.Context, cfg map[string]interface{}) error {
	node.cfg = make(map[string]interface{}, len(cfg))
	for key, value := range cfg {
		node.cfg[key] = value
	}
	if text, ok := node.cfg["_node_id"].(string); ok {
		node.nodeID = text
	}
	if text, ok := node.cfg["_node_type"].(string); ok && text != "" {
		node.nodeType = text
	}
	if text, ok := node.cfg["_node_name"].(string); ok {
		node.nodeName = text
	}
	return nil
}

func (node *runtimeNode) Destroy() { node.cfg = nil }

func nodeCfgString(cfg map[string]interface{}, keys ...string) string {
	for _, key := range keys {
		if raw, ok := cfg[key]; ok && raw != nil {
			switch typed := raw.(type) {
			case string:
				if strings.TrimSpace(typed) != "" {
					return strings.TrimSpace(typed)
				}
			case map[string]interface{}:
				rawBytes, _ := json.Marshal(typed)
				return string(rawBytes)
			default:
				text := strings.TrimSpace(fmt.Sprint(typed))
				if text != "" && text != "<nil>" {
					return text
				}
			}
		}
	}
	return ""
}

func nodeCfgInt(cfg map[string]interface{}, keys []string, def int) int {
	for _, key := range keys {
		if raw, ok := cfg[key]; ok && raw != nil {
			switch typed := raw.(type) {
			case int:
				return typed
			case int64:
				return int(typed)
			case float64:
				return int(typed)
			case string:
				if parsed, err := strconv.Atoi(strings.TrimSpace(typed)); err == nil {
					return parsed
				}
			}
		}
	}
	return def
}

func nodeCfgFloat(cfg map[string]interface{}, keys []string, def float64) float64 {
	for _, key := range keys {
		if raw, ok := cfg[key]; ok && raw != nil {
			switch typed := raw.(type) {
			case float64:
				return typed
			case int:
				return float64(typed)
			case int64:
				return float64(typed)
			case string:
				if parsed, err := strconv.ParseFloat(strings.TrimSpace(typed), 64); err == nil {
					return parsed
				}
			}
		}
	}
	return def
}

func nodeCfgBool(cfg map[string]interface{}, keys []string, def bool) bool {
	for _, key := range keys {
		if raw, ok := cfg[key]; ok && raw != nil {
			switch typed := raw.(type) {
			case bool:
				return typed
			case float64:
				return typed != 0
			case string:
				lower := strings.ToLower(strings.TrimSpace(typed))
				if lower == "true" || lower == "1" || lower == "yes" {
					return true
				}
				if lower == "false" || lower == "0" || lower == "no" {
					return false
				}
			}
		}
	}
	return def
}

func nodeCfgStringList(cfg map[string]interface{}, keys ...string) []string {
	for _, key := range keys {
		raw, ok := cfg[key]
		if !ok || raw == nil {
			continue
		}
		out := []string{}
		switch typed := raw.(type) {
		case []interface{}:
			for _, item := range typed {
				if text := strings.TrimSpace(fmt.Sprint(item)); text != "" && text != "<nil>" {
					out = append(out, text)
				}
			}
		case []string:
			out = append(out, typed...)
		case string:
			for _, part := range strings.Split(typed, ",") {
				if text := strings.TrimSpace(part); text != "" {
					out = append(out, text)
				}
			}
		}
		if len(out) > 0 {
			return out
		}
	}
	return nil
}

func (node *runtimeNode) messageWithRoute(msg poc.Message, route string, payload map[string]interface{}) poc.Message {
	out := msg
	if out.Payload == nil {
		out.Payload = map[string]interface{}{}
	}
	cloned := make(map[string]interface{}, len(out.Payload)+len(payload)+1)
	for k, v := range out.Payload {
		cloned[k] = v
	}
	for k, v := range payload {
		cloned[k] = v
	}
	cloned["_route"] = route
	cloned["route"] = route
	out.Payload = cloned
	out.TellNext = true
	out.Timestamp = time.Now()
	return out
}

func messageRoute(msg poc.Message) string {
	if msg.Payload != nil {
		if route, ok := msg.Payload["_route"].(string); ok && route != "" {
			return route
		}
		if route, ok := msg.Payload["route"].(string); ok && route != "" {
			return route
		}
	}
	return ""
}

// OnMsg 包装节点执行并写入 flow_run_log。
func (node *runtimeNode) OnMsg(ctx context.Context, input poc.Message) ([]poc.Message, error) {
	start := time.Now()
	runUUID := ""
	if input.Payload != nil {
		if text, ok := input.Payload["_run_uuid"].(string); ok {
			runUUID = text
		}
	}
	out, err := node.execute(ctx, input)
	if runUUID != "" && node.manager != nil {
		errText := ""
		if err != nil {
			errText = err.Error()
		}
		route := ""
		status := "success"
		if len(out) > 0 {
			route = messageRoute(out[0])
			if route == "Failure" || route == "Timeout" || route == "PartialFailure" {
				status = "failed"
				if errText == "" && out[0].Payload != nil {
					errText = fmt.Sprint(out[0].Payload["error"])
				}
			}
		}
		if err != nil {
			status = "failed"
		}
		inputJSON, _ := json.Marshal(input.Payload)
		outputJSON, _ := json.Marshal(out)
		node.manager.recordNodeLog(runUUID, node.flowUUID, node.nodeID, node.nodeType, "run", status,
			route, string(inputJSON), string(outputJSON), errText, start, time.Now())
	}
	return out, err
}

// execute 按节点类型执行流程动作。
func (node *runtimeNode) execute(ctx context.Context, input poc.Message) ([]poc.Message, error) {
	if ctx == nil {
		ctx = context.Background()
	}
	if err := ctx.Err(); err != nil {
		return nil, err
	}
	nodeType := strings.ToLower(strings.TrimSpace(node.nodeType))
	switch nodeType {
	case "", "comment", "log", "end", "break", "fcxweb/deviceinput", "fcxweb/devicestatusinput",
		"fcxweb/realtimealarm", "fcxweb/historydata", "fcxweb/historyalarm", "page", "output",
		"input", "start", "trigger", "deviceinput", "realtimeinput", "endpoint/http", "endpoint/schedule",
		"endpoint/mqtt", "endpoint/ws", "endpoint/opcua", "endpoint/net":
		return []poc.Message{node.messageWithRoute(input, "Success", nil)}, nil
	case "fcxweb/deviceoutput", "fcxweb/deriveddataoutput", "deviceoutput", "device_write", "devicewrite", "fcxweb/devicewrite":
		return node.handleDeviceOutput(ctx, input, "flow")
	case "fcxweb/writeandconfirm", "writeandconfirm", "write_and_confirm":
		return node.handleWriteAndConfirm(ctx, input)
	case "fcxweb/devicebatchoutput", "devicebatchoutput":
		return node.handleDeviceBatchOutput(ctx, input)
	case "fcxweb/alarmaction", "alarmaction":
		return node.handleAlarmAction(ctx, input)
	case "fcxweb/changefilter", "changefilter":
		return node.handleChangeFilter(ctx, input)
	case "fcxweb/dataaggregate", "dataaggregate":
		return node.handleDataAggregate(ctx, input)
	case "fcxweb/dataquality", "dataquality":
		return node.handleDataQuality(ctx, input)
	case "fcxweb/windowaggregate", "windowaggregate":
		return node.handleWindowAggregate(ctx, input)
	case "fcxweb/staledetector", "staledetector":
		return node.handleStaleDetector(ctx, input)
	case "restapicall", "http", "httprequest", "http_request":
		return node.handleHTTP(ctx, input)
	case "exprfilter", "condition", "filter":
		return node.handleExprFilter(ctx, input)
	case "jsfilter":
		return node.handleJSFilter(ctx, input)
	case "exprtransform", "transform", "metadatatransform", "metadata_transform":
		return node.handleExprTransform(ctx, input)
	case "jstransform", "functions", "script", "fcxweb/script", "fcxweb/scriptexec", "fcxweb/scriptexecution":
		return node.handleScript(ctx, input)
	case "switch":
		return node.handleSwitch(ctx, input)
	case "jsswitch":
		return node.handleJSSwitch(ctx, input)
	case "delay":
		return node.handleDelay(ctx, input)
	case "exec":
		return node.handleExec(ctx, input)
	default:
		// 其它 RuleGo 标准节点：未实现具体副作用，保持消息透传（不假成功写值）。
		return []poc.Message{node.messageWithRoute(input, "Success", nil)}, nil
	}
}

func (node *runtimeNode) evalValue(raw string, msg poc.Message) string {
	raw = strings.TrimSpace(raw)
	if raw == "" {
		return ""
	}
	payload := messagePayloadMap(msg)
	// 单一占位符返回原始值字符串
	if templateExprPattern.MatchString(raw) {
		replaced := templateExprPattern.ReplaceAllStringFunc(raw, func(match string) string {
			inner := strings.TrimSpace(match[2 : len(match)-1])
			if value, ok := resolveTemplateValue(inner, msg, payload); ok {
				return fmt.Sprint(value)
			}
			return ""
		})
		return replaced
	}
	if value, ok := resolveTemplateValue(raw, msg, payload); ok {
		return fmt.Sprint(value)
	}
	return raw
}

func messagePayloadMap(msg poc.Message) map[string]interface{} {
	out := map[string]interface{}{}
	if msg.Payload != nil {
		for k, v := range msg.Payload {
			out[k] = v
		}
	}
	if _, ok := out["value"]; !ok {
		out["value"] = msg.Value
	}
	if _, ok := out["device_key"]; !ok && strings.Contains(msg.Key, "::") {
		parts := strings.SplitN(msg.Key, "::", 2)
		out["device_key"] = parts[0]
		out["point_key"] = parts[1]
	}
	out["key"] = msg.Key
	out["value"] = msg.Value
	if msg.Value == "" {
		if v, ok := out["value"]; ok {
			out["value"] = v
		}
	}
	return out
}

func resolveTemplateValue(path string, msg poc.Message, payload map[string]interface{}) (interface{}, bool) {
	path = strings.TrimSpace(path)
	path = strings.TrimPrefix(path, "${")
	path = strings.TrimSuffix(path, "}")
	path = strings.TrimSpace(path)
	if path == "" {
		return nil, false
	}
	segments := strings.Split(path, ".")
	root := segments[0]
	var current interface{}
	switch strings.ToLower(root) {
	case "msg", "payload":
		if len(segments) == 1 {
			return payload, true
		}
		current = payload
	case "value", "data":
		if len(segments) == 1 {
			return msg.Value, true
		}
		current = payload["value"]
	case "metadata":
		if meta, ok := payload["metadata"].(map[string]interface{}); ok {
			if len(segments) == 1 {
				return meta, true
			}
			current = meta
		} else if metaRaw, ok := payload["metadata"].(map[string]string); ok {
			converted := map[string]interface{}{}
			for k, v := range metaRaw {
				converted[k] = v
			}
			if len(segments) == 1 {
				return converted, true
			}
			current = converted
		} else {
			if len(segments) == 1 {
				return payload, true
			}
			current = payload
		}
	default:
		if value, ok := payload[root]; ok {
			current = value
		} else {
			switch root {
			case "id":
				return msg.Key, len(segments) == 1
			case "ts", "timestamp":
				return msg.Timestamp.UnixMilli(), len(segments) == 1
			case "type", "datatype":
				return msg.DataType, len(segments) == 1
			default:
				return nil, false
			}
		}
	}
	for _, segment := range segments[1:] {
		mapping, ok := current.(map[string]interface{})
		if !ok {
			return nil, false
		}
		next, exists := mapping[segment]
		if !exists {
			return nil, false
		}
		current = next
	}
	return current, true
}

func (node *runtimeNode) writePoint(ctx context.Context, deviceUUID, dataUUID, value, source string) (devicewriter.WriteResult, error) {
	if strings.TrimSpace(deviceUUID) == "" || strings.TrimSpace(dataUUID) == "" {
		return devicewriter.WriteResult{}, fmt.Errorf("流程节点 %s 缺少设备或点位 UUID", node.nodeID)
	}
	wctx, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()
	return devicewriter.WritePoint(wctx, node.projectUUID, strings.TrimSpace(deviceUUID), strings.TrimSpace(dataUUID), value, source)
}

func (node *runtimeNode) handleDeviceOutput(ctx context.Context, input poc.Message, source string) ([]poc.Message, error) {
	deviceUUID := node.evalValue(nodeCfgString(node.cfg, "deviceUuid", "device_uuid", "deviceKey", "device_key"), input)
	dataUUID := node.evalValue(nodeCfgString(node.cfg, "dataUuid", "data_uuid", "pointUuid", "point_uuid", "pointKey", "point_key"), input)
	if dataUUID == "" {
		dataUUID = node.evalValue(nodeCfgString(node.cfg, "dataUuid", "data_uuid"), input)
	}
	valueExpr := nodeCfgString(node.cfg, "value", "expression")
	value := input.Value
	if strings.TrimSpace(valueExpr) != "" {
		value = node.evalValue(valueExpr, input)
	}
	if deviceUUID == "" || dataUUID == "" {
		return node.failureMessage(input, fmt.Errorf("节点 %s 缺少 deviceUuid/dataUuid", node.nodeID)), nil
	}
	res, err := node.writePoint(ctx, deviceUUID, dataUUID, value, source)
	if err != nil {
		return node.failureMessage(input, err), err
	}
	out := node.messageWithRoute(input, "Success", map[string]interface{}{
		"device_key":    deviceUUID,
		"point_key":     dataUUID,
		"written_value": value,
		"verified":      res.Verified,
		"actual_value":  res.ActualValue,
		"write_result":  "ok",
	})
	out.Key = deviceUUID + "::" + dataUUID
	out.Value = value
	out.DataType = "device_write"
	return []poc.Message{out}, nil
}

func (node *runtimeNode) failureMessage(input poc.Message, err error) []poc.Message {
	out := node.messageWithRoute(input, "Failure", map[string]interface{}{"error": err.Error(), "write_result": "failed"})
	out.DataType = "error"
	return []poc.Message{out}
}

func (node *runtimeNode) handleWriteAndConfirm(ctx context.Context, input poc.Message) ([]poc.Message, error) {
	deviceUUID := node.evalValue(nodeCfgString(node.cfg, "deviceUuid", "device_uuid"), input)
	dataUUID := node.evalValue(nodeCfgString(node.cfg, "dataUuid", "data_uuid"), input)
	valueExpr := nodeCfgString(node.cfg, "value", "expression")
	value := input.Value
	if strings.TrimSpace(valueExpr) != "" {
		value = node.evalValue(valueExpr, input)
	}
	if deviceUUID == "" || dataUUID == "" {
		return node.failureMessage(input, fmt.Errorf("节点 %s 缺少 deviceUuid/dataUuid", node.nodeID)), nil
	}
	feedbackDevice := node.evalValue(nodeCfgString(node.cfg, "feedbackDeviceUuid", "feedback_device_uuid"), input)
	if feedbackDevice == "" {
		feedbackDevice = deviceUUID
	}
	feedbackData := node.evalValue(nodeCfgString(node.cfg, "feedbackDataUuid", "feedback_data_uuid"), input)
	if feedbackData == "" {
		feedbackData = dataUUID
	}
	expectedExpr := nodeCfgString(node.cfg, "expectedValue", "expected_value")
	expected := value
	if strings.TrimSpace(expectedExpr) != "" {
		expected = node.evalValue(expectedExpr, input)
	}
	timeoutMs := nodeCfgInt(node.cfg, []string{"timeoutMs", "timeout_ms"}, 3000)
	if timeoutMs <= 0 {
		timeoutMs = 3000
	}
	pollMs := nodeCfgInt(node.cfg, []string{"pollIntervalMs", "poll_interval_ms"}, 100)
	if pollMs <= 0 {
		pollMs = 100
	}
	retries := nodeCfgInt(node.cfg, []string{"retries"}, 0)
	retryDelayMs := nodeCfgInt(node.cfg, []string{"retryDelayMs", "retry_delay_ms"}, 200)
	tolerance := nodeCfgFloat(node.cfg, []string{"tolerance"}, 0)

	var lastActual string
	var lastErr error
	for attempt := 0; attempt <= retries; attempt++ {
		if _, err := node.writePoint(ctx, deviceUUID, dataUUID, value, "flow-confirm"); err != nil {
			lastErr = err
		} else {
			deadline := time.Now().Add(time.Duration(timeoutMs) * time.Millisecond)
			for {
				actual, ok, rerr := devicewriter.ReadPoint(ctx, node.projectUUID, feedbackDevice, feedbackData)
				if rerr == nil && ok {
					lastActual = actual
					if flowValuesMatch(expected, actual, tolerance) {
						out := node.messageWithRoute(input, "Confirmed", map[string]interface{}{
							"device_key": deviceUUID, "point_key": dataUUID,
							"expected_value": expected, "actual_value": actual,
							"verified": true, "attempts": attempt + 1,
						})
						out.Key = deviceUUID + "::" + dataUUID
						out.Value = value
						out.DataType = "confirmed"
						return []poc.Message{out}, nil
					}
				}
				if time.Now().After(deadline) {
					lastErr = fmt.Errorf("回读确认超时: expected=%s actual=%s", expected, lastActual)
					break
				}
				select {
				case <-ctx.Done():
					return node.failureMessage(input, ctx.Err()), ctx.Err()
				case <-time.After(time.Duration(pollMs) * time.Millisecond):
				}
			}
		}
		if attempt < retries {
			select {
			case <-ctx.Done():
				return node.failureMessage(input, ctx.Err()), ctx.Err()
			case <-time.After(time.Duration(retryDelayMs) * time.Millisecond):
			}
		}
	}
	if lastErr == nil {
		lastErr = fmt.Errorf("回读确认失败")
	}
	out := node.messageWithRoute(input, "Timeout", map[string]interface{}{
		"device_key": deviceUUID, "point_key": dataUUID,
		"expected_value": expected, "actual_value": lastActual,
		"verified": false, "error": lastErr.Error(), "write_result": "unverified",
	})
	out.DataType = "confirm"
	return []poc.Message{out}, nil
}

func flowValuesMatch(expected, actual string, tolerance float64) bool {
	if strings.TrimSpace(expected) == strings.TrimSpace(actual) {
		return true
	}
	ev, eerr := strconv.ParseFloat(strings.TrimSpace(expected), 64)
	av, aerr := strconv.ParseFloat(strings.TrimSpace(actual), 64)
	if eerr != nil || aerr != nil {
		return false
	}
	diff := ev - av
	if diff < 0 {
		diff = -diff
	}
	if tolerance <= 0 {
		tolerance = 1e-6
	}
	return diff <= tolerance
}

func (node *runtimeNode) handleDeviceBatchOutput(ctx context.Context, input poc.Message) ([]poc.Message, error) {
	rawOuts, ok := node.cfg["outputs"].([]interface{})
	if !ok || len(rawOuts) == 0 {
		return node.failureMessage(input, fmt.Errorf("节点 %s outputs 不能为空", node.nodeID)), nil
	}
	continueOnError := nodeCfgBool(node.cfg, []string{"continueOnError", "continue_on_error"}, true)
	succeeded := 0
	failures := []string{}
	for _, item := range rawOuts {
		itemMap, ok := item.(map[string]interface{})
		if !ok {
			continue
		}
		dev := node.evalValue(nodeCfgString(itemMap, "deviceUuid", "device_uuid"), input)
		data := node.evalValue(nodeCfgString(itemMap, "dataUuid", "data_uuid"), input)
		valExpr := nodeCfgString(itemMap, "value", "expression")
		val := input.Value
		if valExpr != "" {
			val = node.evalValue(valExpr, input)
		}
		if _, err := node.writePoint(ctx, dev, data, val, "flow-batch"); err != nil {
			failures = append(failures, fmt.Sprintf("%s/%s: %v", dev, data, err))
			if !continueOnError {
				return node.failureMessage(input, fmt.Errorf("批量写值失败: %v", err)), err
			}
			continue
		}
		succeeded++
	}
	if len(failures) > 0 {
		out := node.messageWithRoute(input, "PartialFailure", map[string]interface{}{
			"success_count": succeeded, "failed_count": len(failures), "errors": failures,
			"write_result": "partial_failure",
		})
		return []poc.Message{out}, nil
	}
	return []poc.Message{node.messageWithRoute(input, "Success", map[string]interface{}{"success_count": succeeded, "write_result": "ok"})}, nil
}

func (node *runtimeNode) handleAlarmAction(ctx context.Context, input poc.Message) ([]poc.Message, error) {
	deviceUUID := node.evalValue(nodeCfgString(node.cfg, "deviceUuid", "device_uuid"), input)
	dataUUID := node.evalValue(nodeCfgString(node.cfg, "dataUuid", "data_uuid"), input)
	action := strings.ToLower(node.evalValue(nodeCfgString(node.cfg, "action"), input))
	if action == "" {
		action = "clear"
	}
	if deviceUUID == "" || dataUUID == "" {
		return node.failureMessage(input, fmt.Errorf("节点 %s 缺少 deviceUuid/dataUuid", node.nodeID)), nil
	}
	db := models.EnsureDB()
	if db == nil {
		return node.failureMessage(input, fmt.Errorf("数据库未初始化")), fmt.Errorf("数据库未初始化")
	}
	now := time.Now()
	affected := int64(0)
	var err error
	switch action {
	case "clear":
		tx := db.Table("devices_alarm_list").
			Where("project_uuid = ? AND device_uuid = ? AND data_uuid = ? AND (clear_time IS NULL OR clear_time = ?)", node.projectUUID, deviceUUID, dataUUID, time.Time{}).
			Updates(map[string]interface{}{"clear_time": now, "updated_at": now})
		affected, err = tx.RowsAffected, tx.Error
	case "shield", "unshield":
		shieldVal := 1
		if action == "unshield" {
			shieldVal = 0
		}
		tx := db.Table("device_real_data").
			Where("project_uuid = ? AND device_uuid = ? AND uuid = ?", node.projectUUID, deviceUUID, dataUUID).
			Updates(map[string]interface{}{"alarm_shield": shieldVal, "updated_at": now})
		affected, err = tx.RowsAffected, tx.Error
	default:
		err = fmt.Errorf("不支持的报警动作: %s", action)
	}
	if err != nil {
		return node.failureMessage(input, err), err
	}
	return []poc.Message{node.messageWithRoute(input, "Success", map[string]interface{}{"action": action, "affected": affected})}, nil
}

func (node *runtimeNode) handleChangeFilter(ctx context.Context, input poc.Message) ([]poc.Message, error) {
	abs := nodeCfgFloat(node.cfg, []string{"absoluteDeadband", "absolute_deadband"}, 0)
	pct := nodeCfgFloat(node.cfg, []string{"percentDeadband", "percent_deadband"}, 0)
	minInterval := nodeCfgInt(node.cfg, []string{"minIntervalMs", "min_interval_ms"}, 0)
	maxSilence := nodeCfgInt(node.cfg, []string{"maxSilenceMs", "max_silence_ms"}, 0)
	key := node.flowUUID + "::" + node.nodeID
	changed := true
	if node.manager != nil {
		changed = node.manager.filterChanged(key, input.Value, abs, pct, time.Duration(minInterval)*time.Millisecond, time.Duration(maxSilence)*time.Millisecond)
	}
	if changed {
		return []poc.Message{node.messageWithRoute(input, "Changed", nil)}, nil
	}
	return []poc.Message{node.messageWithRoute(input, "Unchanged", nil)}, nil
}

func (node *runtimeNode) handleDataAggregate(ctx context.Context, input poc.Message) ([]poc.Message, error) {
	key := node.flowUUID + "::" + node.nodeID
	snapshot := map[string]interface{}{}
	if node.manager != nil {
		snapshot = node.manager.aggregateSnapshot(key, input.Key, input.Value)
	}
	return []poc.Message{node.messageWithRoute(input, "Success", map[string]interface{}{"snapshot": snapshot})}, nil
}

func (node *runtimeNode) handleDataQuality(ctx context.Context, input poc.Message) ([]poc.Message, error) {
	valueText := strings.TrimSpace(input.Value)
	if valueText == "" {
		if nodeCfgBool(node.cfg, []string{"allowNull", "allow_null"}, false) {
			return []poc.Message{node.messageWithRoute(input, "Uncertain", map[string]interface{}{"quality": "uncertain"})}, nil
		}
		return []poc.Message{node.messageWithRoute(input, "Bad", map[string]interface{}{"quality": "bad", "reason": "empty"})}, nil
	}
	num, err := strconv.ParseFloat(valueText, 64)
	if err != nil {
		if nodeCfgBool(node.cfg, []string{"requireNumeric", "require_numeric"}, false) {
			return []poc.Message{node.messageWithRoute(input, "Bad", map[string]interface{}{"quality": "bad", "reason": "not_numeric"})}, nil
		}
		return []poc.Message{node.messageWithRoute(input, "Good", map[string]interface{}{"quality": "good"})}, nil
	}
	if minText := nodeCfgString(node.cfg, "min"); minText != "" {
		if minVal, perr := strconv.ParseFloat(minText, 64); perr == nil && num < minVal {
			return []poc.Message{node.messageWithRoute(input, "Bad", map[string]interface{}{"quality": "bad", "reason": "below_min"})}, nil
		}
	}
	if maxText := nodeCfgString(node.cfg, "max"); maxText != "" {
		if maxVal, perr := strconv.ParseFloat(maxText, 64); perr == nil && num > maxVal {
			return []poc.Message{node.messageWithRoute(input, "Bad", map[string]interface{}{"quality": "bad", "reason": "above_max"})}, nil
		}
	}
	if maxAge := nodeCfgInt(node.cfg, []string{"maxAgeSeconds", "max_age_seconds"}, 0); maxAge > 0 && !input.Timestamp.IsZero() {
		if time.Since(input.Timestamp) > time.Duration(maxAge)*time.Second {
			return []poc.Message{node.messageWithRoute(input, "Uncertain", map[string]interface{}{"quality": "uncertain", "reason": "stale"})}, nil
		}
	}
	return []poc.Message{node.messageWithRoute(input, "Good", map[string]interface{}{"quality": "good"})}, nil
}

func (node *runtimeNode) handleWindowAggregate(ctx context.Context, input poc.Message) ([]poc.Message, error) {
	windowSec := nodeCfgInt(node.cfg, []string{"windowSeconds", "window_seconds"}, 60)
	minSamples := nodeCfgInt(node.cfg, []string{"minSamples", "min_samples"}, 1)
	key := node.flowUUID + "::" + node.nodeID
	stats, ready := func() (map[string]float64, bool) {
		if node.manager == nil {
			return nil, false
		}
		return node.manager.windowStats(key, input.Value, time.Duration(windowSec)*time.Second, minSamples)
	}()
	if !ready {
		return []poc.Message{node.messageWithRoute(input, "Pending", map[string]interface{}{"stats": stats})}, nil
	}
	payload := map[string]interface{}{}
	for k, v := range stats {
		payload[k] = v
	}
	payload["count"] = stats["count"]
	return []poc.Message{node.messageWithRoute(input, "Ready", payload)}, nil
}

func (node *runtimeNode) handleStaleDetector(ctx context.Context, input poc.Message) ([]poc.Message, error) {
	timeout := nodeCfgInt(node.cfg, []string{"timeoutSeconds", "timeout_seconds"}, 60)
	key := node.flowUUID + "::" + node.nodeID + "::" + input.Key
	if node.manager != nil {
		if node.manager.staleDetect(key, time.Duration(timeout)*time.Second) {
			return []poc.Message{node.messageWithRoute(input, "Stale", nil)}, nil
		}
	}
	return []poc.Message{node.messageWithRoute(input, "Recovered", nil)}, nil
}

func (node *runtimeNode) handleHTTP(ctx context.Context, input poc.Message) ([]poc.Message, error) {
	targetURL := node.evalValue(nodeCfgString(node.cfg, "restEndpointUrlPattern", "url", "endpoint"), input)
	if targetURL == "" {
		return node.failureMessage(input, fmt.Errorf("节点 %s 缺少请求 URL", node.nodeID)), nil
	}
	method := strings.ToUpper(node.evalValue(nodeCfgString(node.cfg, "requestMethod", "method"), input))
	if method == "" {
		method = http.MethodPost
	}
	if method != http.MethodGet && method != http.MethodPost && method != http.MethodPut && method != http.MethodDelete && method != http.MethodPatch {
		return node.failureMessage(input, fmt.Errorf("不支持的 HTTP 方法: %s", method)), nil
	}
	timeoutMs := nodeCfgInt(node.cfg, []string{"readTimeoutMs", "timeoutMs", "timeout_ms"}, 3000)
	if timeoutMs <= 0 {
		timeoutMs = 3000
	}
	timeout := time.Duration(timeoutMs) * time.Millisecond
	bodyText := node.evalValue(nodeCfgString(node.cfg, "body", "requestBody"), input)
	if bodyText == "" && !nodeCfgBool(node.cfg, []string{"withoutRequestBody", "without_request_body"}, false) {
		rawPayload, _ := json.Marshal(messagePayloadMap(input))
		bodyText = string(rawPayload)
	}
	req, err := http.NewRequestWithContext(ctx, method, targetURL, strings.NewReader(bodyText))
	if err != nil {
		return node.failureMessage(input, err), err
	}
	headers := node.cfg["headers"]
	if headerMap, ok := headers.(map[string]interface{}); ok {
		for key, value := range headerMap {
			req.Header.Set(key, node.evalValue(fmt.Sprint(value), input))
		}
	}
	if req.Header.Get("Content-Type") == "" && bodyText != "" {
		req.Header.Set("Content-Type", "application/json")
	}
	client := netguard.NewSafeClient(timeout, nodeCfgStringList(node.cfg, "allowlist", "allowedHosts", "allowed_hosts"))
	resp, err := client.Do(req)
	if err != nil {
		return node.failureMessage(input, err), nil
	}
	defer resp.Body.Close()
	body, readErr := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
	if readErr != nil {
		return node.failureMessage(input, readErr), nil
	}
	route := "Success"
	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		route = "Failure"
	}
	out := node.messageWithRoute(input, route, map[string]interface{}{
		"http_status": resp.StatusCode, "body": string(body),
	})
	if route == "Failure" {
		out.Payload["error"] = fmt.Sprintf("HTTP %d", resp.StatusCode)
		out.DataType = "error"
	}
	out.Value = string(body)
	return []poc.Message{out}, nil
}

func (node *runtimeNode) expressionEnv(input poc.Message) map[string]interface{} {
	payload := messagePayloadMap(input)
	msgMap := map[string]interface{}{}
	for k, v := range payload {
		msgMap[k] = v
	}
	msgMap["value"] = input.Value
	msgMap["key"] = input.Key
	msgMap["dataType"] = input.DataType
	msgMap["data_type"] = input.DataType
	msgMap["flow_uuid"] = input.FlowUUID
	msgMap["node_id"] = input.NodeID
	metadata := map[string]interface{}{}
	if rawMeta, ok := payload["metadata"].(map[string]interface{}); ok {
		for k, v := range rawMeta {
			metadata[k] = v
		}
	}
	env := map[string]interface{}{
		"msg": msgMap, "metadata": metadata,
		"data": input.Value, "value": input.Value, "id": input.Key,
		"ts": input.Timestamp.UnixMilli(), "timestamp": input.Timestamp.UnixMilli(),
		"type": input.DataType, "dataType": input.DataType,
	}
	return env
}

func evalExprBool(expression string, env map[string]interface{}) (bool, error) {
	program, err := expr.Compile(expression, expr.Env(env), expr.AsBool())
	if err != nil {
		return false, err
	}
	out, err := expr.Run(program, env)
	if err != nil {
		return false, err
	}
	ok, _ := out.(bool)
	return ok, nil
}

func evalExprAny(expression string, env map[string]interface{}) (interface{}, error) {
	program, err := expr.Compile(expression, expr.Env(env))
	if err != nil {
		return nil, err
	}
	return expr.Run(program, env)
}

func (node *runtimeNode) handleExprFilter(ctx context.Context, input poc.Message) ([]poc.Message, error) {
	expression := nodeCfgString(node.cfg, "expr", "expression", "condition")
	if expression == "" {
		return node.failureMessage(input, fmt.Errorf("节点 %s 缺少 expr", node.nodeID)), nil
	}
	ok, err := evalExprBool(expression, node.expressionEnv(input))
	if err != nil {
		return node.failureMessage(input, err), nil
	}
	route := "False"
	if ok {
		route = "True"
	}
	return []poc.Message{node.messageWithRoute(input, route, nil)}, nil
}

func (node *runtimeNode) handleJSFilter(ctx context.Context, input poc.Message) ([]poc.Message, error) {
	script := nodeCfgString(node.cfg, "jsScript", "script", "expr")
	if script == "" {
		return node.failureMessage(input, fmt.Errorf("节点 %s 缺少 jsScript", node.nodeID)), nil
	}
	value, err := runJSScript(script, node.expressionEnv(input))
	if err != nil {
		return node.failureMessage(input, err), nil
	}
	ok := false
	switch typed := value.(type) {
	case bool:
		ok = typed
	case string:
		ok = strings.EqualFold(typed, "true")
	case float64:
		ok = typed != 0
	}
	route := "False"
	if ok {
		route = "True"
	}
	return []poc.Message{node.messageWithRoute(input, route, nil)}, nil
}

func runJSScript(script string, env map[string]interface{}) (interface{}, error) {
	vm := goja.New()
	for key, value := range env {
		_ = vm.Set(key, value)
	}
	var result goja.Value
	var err error
	completed := make(chan struct{})
	timer := time.AfterFunc(2*time.Second, func() {
		vm.Interrupt("script timeout")
	})
	defer timer.Stop()
	result, err = vm.RunString(script)
	close(completed)
	if err != nil {
		return nil, err
	}
	return result.Export(), nil
}

func (node *runtimeNode) handleExprTransform(ctx context.Context, input poc.Message) ([]poc.Message, error) {
	env := node.expressionEnv(input)
	if exprText := nodeCfgString(node.cfg, "expr", "expression"); exprText != "" {
		out, err := evalExprAny(exprText, env)
		if err != nil {
			return node.failureMessage(input, err), nil
		}
		msg := node.messageWithRoute(input, "Success", nil)
		msg.Value = fmt.Sprint(out)
		return []poc.Message{msg}, nil
	}
	if mapping, ok := node.cfg["mapping"].(map[string]interface{}); ok {
		payload := map[string]interface{}{}
		for key, exprRaw := range mapping {
			exprText := fmt.Sprint(exprRaw)
			if strings.HasPrefix(strings.TrimSpace(exprText), "${") {
				payload[key] = node.evalValue(exprText, input)
				continue
			}
			out, err := evalExprAny(exprText, env)
			if err != nil {
				return node.failureMessage(input, err), nil
			}
			payload[key] = out
		}
		raw, _ := json.Marshal(payload)
		msg := node.messageWithRoute(input, "Success", payload)
		msg.Value = string(raw)
		return []poc.Message{msg}, nil
	}
	return []poc.Message{node.messageWithRoute(input, "Success", nil)}, nil
}

func (node *runtimeNode) handleScript(ctx context.Context, input poc.Message) ([]poc.Message, error) {
	scriptUUID := nodeCfgString(node.cfg, "scriptUuid", "script_uuid", "functionName", "scriptId")
	scriptContent := nodeCfgString(node.cfg, "script", "code", "script_content", "content")
	extra := map[string]interface{}{}
	for k, v := range input.Payload {
		extra[k] = v
	}
	extra["value"] = input.Value
	extra["input"] = messagePayloadMap(input)
	extra["device_key"] = input.Key
	if scriptContent != "" {
		result := fcxwebscript.ExecuteScriptWithContext(ctx, node.projectUUID, scriptUUID, scriptContent, "flow", "", extra)
		if !result.Success {
			return node.failureMessage(input, fmt.Errorf("脚本执行失败: %s", result.Error)), nil
		}
		output := fmt.Sprint(result.Result)
		if result.Result == nil {
			output = ""
		}
		out := node.messageWithRoute(input, "Success", map[string]interface{}{"result": result.Result, "script_uuid": scriptUUID})
		if output != "" {
			out.Value = output
		}
		return []poc.Message{out}, nil
	}
	if scriptUUID == "" {
		return node.failureMessage(input, fmt.Errorf("节点 %s 缺少脚本标识", node.nodeID)), nil
	}
	db := models.EnsureDB()
	if db == nil {
		return node.failureMessage(input, fmt.Errorf("数据库未初始化")), nil
	}
	var scriptRow struct {
		ScriptContent string
		ScriptName    string
	}
	query := db.Table("fcxweb_script").Select("script_content, script_name").
		Where("script_uuid = ? AND deleted_at IS NULL", scriptUUID)
	if node.projectUUID != "" {
		query = query.Where("project_uuid = ?", node.projectUUID)
	}
	if err := query.Take(&scriptRow).Error; err != nil {
		return node.failureMessage(input, fmt.Errorf("脚本不存在: %s", scriptUUID)), nil
	}
	result := fcxwebscript.ExecuteScriptWithContext(ctx, node.projectUUID, scriptUUID, scriptRow.ScriptContent, "flow", "", extra)
	if !result.Success {
		return node.failureMessage(input, fmt.Errorf("脚本执行失败: %s", result.Error)), nil
	}
	output := fmt.Sprint(result.Result)
	if result.Result == nil {
		output = ""
	}
	out := node.messageWithRoute(input, "Success", map[string]interface{}{"result": result.Result, "script_uuid": scriptUUID})
	if output != "" {
		out.Value = output
	}
	return []poc.Message{out}, nil
}

func (node *runtimeNode) handleSwitch(ctx context.Context, input poc.Message) ([]poc.Message, error) {
	cases, ok := node.cfg["cases"].([]interface{})
	if !ok || len(cases) == 0 {
		return node.failureMessage(input, fmt.Errorf("节点 %s 缺少 cases", node.nodeID)), nil
	}
	env := node.expressionEnv(input)
	for _, caseItem := range cases {
		caseMap, ok := caseItem.(map[string]interface{})
		if !ok {
			continue
		}
		cond := nodeCfgString(caseMap, "case", "expr", "condition")
		thenRoute := nodeCfgString(caseMap, "then", "route", "relation")
		if cond == "" {
			continue
		}
		matched, err := evalExprBool(cond, env)
		if err != nil {
			return node.failureMessage(input, err), nil
		}
		if matched {
			if thenRoute == "" {
				thenRoute = "Success"
			}
			return []poc.Message{node.messageWithRoute(input, thenRoute, nil)}, nil
		}
	}
	return []poc.Message{node.messageWithRoute(input, "Default", nil)}, nil
}

func (node *runtimeNode) handleJSSwitch(ctx context.Context, input poc.Message) ([]poc.Message, error) {
	script := nodeCfgString(node.cfg, "jsScript", "script")
	if script == "" {
		return []poc.Message{node.messageWithRoute(input, "Default", nil)}, nil
	}
	value, err := runJSScript(script, node.expressionEnv(input))
	if err != nil {
		return node.failureMessage(input, err), nil
	}
	route := strings.TrimSpace(fmt.Sprint(value))
	if route == "" || route == "<nil>" {
		route = "Default"
	}
	return []poc.Message{node.messageWithRoute(input, route, nil)}, nil
}

func (node *runtimeNode) handleDelay(ctx context.Context, input poc.Message) ([]poc.Message, error) {
	delayExpr := nodeCfgString(node.cfg, "delayMs", "delay_ms")
	delayMs, err := strconv.Atoi(node.evalValue(delayExpr, input))
	if err != nil || delayMs < 0 {
		delayMs = 0
	}
	if delayMs > 60000 {
		delayMs = 60000
	}
	if delayMs > 0 {
		timer := time.NewTimer(time.Duration(delayMs) * time.Millisecond)
		defer timer.Stop()
		select {
		case <-ctx.Done():
			return nil, ctx.Err()
		case <-timer.C:
		}
	}
	return []poc.Message{node.messageWithRoute(input, "Success", nil)}, nil
}

func (node *runtimeNode) handleExec(ctx context.Context, input poc.Message) ([]poc.Message, error) {
	cmd := node.evalValue(nodeCfgString(node.cfg, "cmd", "command"), input)
	args := nodeCfgStringList(node.cfg, "args")
	if cmd == "" {
		return node.failureMessage(input, fmt.Errorf("节点 %s 缺少 cmd", node.nodeID)), nil
	}
	commandLine := cmd
	for _, arg := range args {
		commandLine += " " + node.evalValue(arg, input)
	}
	// 复用脚本命令白名单与超时/输出上限控制。
	if base := strings.ToLower(filepath.Base(cmd)); base != "" {
		_ = base
	}
	output, err := fcxwebfunc.ExecCommand(commandLine)
	if err != nil {
		return node.failureMessage(input, err), nil
	}
	msg := node.messageWithRoute(input, "Success", map[string]interface{}{"output": output})
	msg.Value = output
	return []poc.Message{msg}, nil
}
