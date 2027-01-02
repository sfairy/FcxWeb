package task

import (
	"context"
	"strings"

	"fcxweb/backend/internal/flow/devicewriter"
	"fcxweb/backend/internal/flow/manager"
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/task/taskplan"
)

// TasksServer 任务执行服务循环入口。
func TasksServer() {
	taskplan.TasksServer()
}

// startTask 启动任务计划调度服务。
func startTask() {
	taskplan.StartTask()
}

// StartFlowRuntime 初始化应用级 Flow 运行时（长生命周期上下文）并加载全部已发布流程。
// 同时在启动装配点注入统一的 DeviceWriter 适配器。
func StartFlowRuntime(ctx context.Context) (*manager.Manager, error) {
	if ctx == nil {
		ctx = context.Background()
	}
	mgr := manager.Default()
	mgr.SetDeviceWriter(flowRuntimeDeviceWriter{})
	return manager.InitDefault(ctx)
}

// flowRuntimeDeviceWriter 将 flow.Manager 的设备写入通道桥接到统一 devicewriter.WritePoint。
type flowRuntimeDeviceWriter struct{}

func (flowRuntimeDeviceWriter) resolveProject(deviceUUID, pointUUID string) string {
	db := models.EnsureDB()
	if db == nil {
		return ""
	}
	if db.Migrator().HasTable("device_real_data") {
		var projectUUID string
		query := db.Table("device_real_data").Select("project_uuid")
		if pointUUID != "" {
			query = query.Where("uuid = ? AND deleted_at IS NULL", pointUUID)
		} else {
			query = query.Where("device_uuid = ? AND deleted_at IS NULL", deviceUUID)
		}
		if deviceUUID != "" {
			query = query.Where("device_uuid = ?", deviceUUID)
		}
		if err := query.Take(&projectUUID).Error; err == nil && strings.TrimSpace(projectUUID) != "" {
			return projectUUID
		}
	}
	if db.Migrator().HasTable("monitor_list") {
		var projectUUID string
		if err := db.Table("monitor_list").Select("project_uuid").Where("uuid = ? AND deleted_at IS NULL", deviceUUID).Take(&projectUUID).Error; err == nil {
			return strings.TrimSpace(projectUUID)
		}
	}
	if db.Migrator().HasTable("devices_model") {
		var projectUUID string
		if err := db.Table("devices_model").Select("project_uuid").Where("uuid = ? AND deleted_at IS NULL", deviceUUID).Take(&projectUUID).Error; err == nil {
			return strings.TrimSpace(projectUUID)
		}
	}
	return ""
}

func (writer flowRuntimeDeviceWriter) Write(deviceKey, pointKey, value string) (bool, error) {
	deviceUUID := strings.TrimSpace(deviceKey)
	pointUUID := strings.TrimSpace(pointKey)
	if strings.Contains(deviceUUID, "/") {
		parts := strings.SplitN(deviceUUID, "/", 2)
		if pointUUID == "" {
			deviceUUID, pointUUID = parts[0], parts[1]
		}
	}
	projectUUID := writer.resolveProject(deviceUUID, pointUUID)
	if projectUUID == "" {
		return false, devicewriter.ErrNoProtocolChannel
	}
	result, err := devicewriter.WritePoint(context.Background(), projectUUID, deviceUUID, pointUUID, value, "flow-manager")
	if err != nil {
		return false, err
	}
	return result.Success, nil
}

func (writer flowRuntimeDeviceWriter) ReadCurrentValue(deviceKey, pointKey string) (string, bool, error) {
	deviceUUID := strings.TrimSpace(deviceKey)
	pointUUID := strings.TrimSpace(pointKey)
	if strings.Contains(deviceUUID, "/") {
		parts := strings.SplitN(deviceUUID, "/", 2)
		if pointUUID == "" {
			deviceUUID, pointUUID = parts[0], parts[1]
		}
	}
	projectUUID := writer.resolveProject(deviceUUID, pointUUID)
	return devicewriter.ReadPoint(context.Background(), projectUUID, deviceUUID, pointUUID)
}
