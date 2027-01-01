package manager

import (
	"context"
	"encoding/json"
	"errors"
	"sync"
	"time"

	"fcxweb/backend/internal/flow/devicewriter"
	"fcxweb/backend/internal/flow/poc"
)

func errorString(text string) error {
	if text == "" {
		return nil
	}
	return errors.New(text)
}

// flowRuntimeEvent 将引擎调试事件转换为流程运行时事件。
func flowRuntimeEvent(ev poc.DebugEvent) runtimeFlowEvent {
	return runtimeFlowEvent{
		FlowUUID: ev.FlowUUID,
		NodeID:   ev.NodeID,
		DataType: ev.Phase,
		Key:      ev.Message,
		Value:    ev.Message,
		At:       ev.At,
	}
}

// HasRealtimeInput 判断当前运行流程是否消费指定实时数据类型。
func (manager *Manager) HasRealtimeInput(dataType string) bool {
	if manager == nil {
		return false
	}
	manager.mu.RLock()
	defer manager.mu.RUnlock()
	for _, def := range manager.running {
		if def == nil {
			continue
		}
		var parsed map[string]interface{}
		if err := json.Unmarshal([]byte(def.PublishedJson), &parsed); err != nil {
			continue
		}
		if containsDataType(parsed, dataType) {
			return true
		}
	}
	return false
}

func containsDataType(node interface{}, dataType string) bool {
	switch typeValue := node.(type) {
	case map[string]interface{}:
		for typeKey, typeItem := range typeValue {
			if typeKey == "dataType" || typeKey == "data_type" {
				if text, ok := typeItem.(string); ok && text == dataType {
					return true
				}
			}
			if containsDataType(typeItem, dataType) {
				return true
			}
		}
	case []interface{}:
		for _, currentTypeItem := range typeValue {
			if containsDataType(currentTypeItem, dataType) {
				return true
			}
		}
	}
	return false
}

// HasAnyRealtimeInput 判断是否存在任意消费实时数据的运行流程。
func (manager *Manager) HasAnyRealtimeInput() bool {
	if manager == nil {
		return false
	}
	manager.mu.RLock()
	defer manager.mu.RUnlock()
	return len(manager.engines) > 0
}

// TriggerDefinition 以设备数据输入单次触发草稿流程定义。
func (manager *Manager) TriggerDefinition(ctx context.Context, flowUUID, draftJSON string, sample deviceData) ([]poc.Message, error) {
	if ctx == nil {
		ctx = context.Background()
	}
	var def map[string]interface{}
	if err := json.Unmarshal([]byte(draftJSON), &def); err != nil {
		return nil, err
	}
	startIDs := nodeStartID(def)
	if len(startIDs) == 0 {
		return nil, nil
	}
	engine := poc.NewEngine(64)
	defer engine.Stop()
	definitionMessage := poc.Message{
		FlowUUID:  flowUUID,
		NodeID:    startIDs[0],
		DataType:  "device_data",
		Key:       sample.DeviceKey + "::" + sample.PointKey,
		Value:     sample.Value,
		Timestamp: sample.At,
		TellNext:  true,
	}
	return engine.Process(ctx, startIDs[0], definitionMessage)
}

// feedbackRecordingWriter 带写入回读确认的录制写入器。
type feedbackRecordingWriter struct {
	mu    sync.Mutex
	inner DeviceWriter
	rec   *RecordingWriter
}

func (writer *feedbackRecordingWriter) Write(deviceKey, pointKey, textContent string) (bool, error) {
	if writer == nil {
		return false, nil
	}
	if writer.rec != nil {
		_, _ = writer.rec.Write(deviceKey, pointKey, textContent)
	}
	if writer.inner == nil {
		return true, nil
	}
	return writer.inner.Write(deviceKey, pointKey, textContent)
}

func (writer *feedbackRecordingWriter) ReadCurrentValue(deviceKey, pointKey string) (string, bool, error) {
	if writer == nil || writer.inner == nil {
		return "", false, nil
	}
	return writer.inner.ReadCurrentValue(deviceKey, pointKey)
}

// WriteForFeedback 写入并等待回读确认。
func (writer *feedbackRecordingWriter) WriteForFeedback(deviceKey, pointKey, textContent string, timeout, tolerance time.Duration) (bool, error) {
	if writer == nil {
		return false, nil
	}
	if writer.inner == nil {
		return writer.Write(deviceKey, pointKey, textContent)
	}
	if fb, ok := writer.inner.(*devicewriter.Writer); ok {
		feedbackResult := fb.WriteForFeedback(deviceKey, pointKey, textContent, timeout, tolerance.String())
		if !feedbackResult.Success {
			return false, errorString(feedbackResult.ErrorMessage)
		}
		return true, nil
	}
	return writer.Write(deviceKey, pointKey, textContent)
}
