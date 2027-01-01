package controllers

import (
	"fmt"
	"strings"
	"time"

	"fcxweb/backend/internal/middleware"

	"github.com/beego/beego/v2/server/web"
)

type ReportController struct {
	web.Controller
}

// LocalDevicesHistoryData 本地设备历史数据行（供报表/告警查询结果映射）。
type LocalDevicesHistoryData struct {
	web.Controller
	DataUuid   string
	DataName   string
	DeviceName string
	DataValue  string
	RecordTime time.Time
}

// LocalDevicesCHHistoryData ClickHouse 历史数据行（字段与本地历史保持一致）。
type LocalDevicesCHHistoryData struct {
	web.Controller
	DataUuid   string
	DataName   string
	DeviceName string
	DataValue  string
	RecordTime time.Time
}

// GetDataUuid 返回数据点 UUID。
func (localDevicesHistoryData LocalDevicesHistoryData) GetDataUuid() string {
	return localDevicesHistoryData.DataUuid
}

// GetDataName 返回数据点名称。
func (localDevicesHistoryData LocalDevicesHistoryData) GetDataName() string {
	return localDevicesHistoryData.DataName
}

// GetDeviceName 返回所属设备名称。
func (localDevicesHistoryData LocalDevicesHistoryData) GetDeviceName() string {
	return localDevicesHistoryData.DeviceName
}

// GetDataValue 返回记录值。
func (localDevicesHistoryData LocalDevicesHistoryData) GetDataValue() string {
	return localDevicesHistoryData.DataValue
}

// GetRecordTime 返回记录时间。
func (localDevicesHistoryData LocalDevicesHistoryData) GetRecordTime() time.Time {
	return localDevicesHistoryData.RecordTime
}

// GetDataUuid 返回 ClickHouse 数据点 UUID。
func (localDevicesCHHistoryData LocalDevicesCHHistoryData) GetDataUuid() string {
	return localDevicesCHHistoryData.DataUuid
}

// GetDataName 返回 ClickHouse 数据点名称。
func (localDevicesCHHistoryData LocalDevicesCHHistoryData) GetDataName() string {
	return localDevicesCHHistoryData.DataName
}

// GetDeviceName 返回 ClickHouse 设备名称。
func (localDevicesCHHistoryData LocalDevicesCHHistoryData) GetDeviceName() string {
	return localDevicesCHHistoryData.DeviceName
}

// GetDataValue 返回 ClickHouse 记录值。
func (localDevicesCHHistoryData LocalDevicesCHHistoryData) GetDataValue() string {
	return localDevicesCHHistoryData.DataValue
}

// GetRecordTime 返回 ClickHouse 记录时间。
func (localDevicesCHHistoryData LocalDevicesCHHistoryData) GetRecordTime() time.Time {
	return localDevicesCHHistoryData.RecordTime
}

// getReportRequestUserUuid 取当前报表请求的用户 UUID：
// JWT claims 优先，其次 Authorization/session/query 中的 user_uuid。
func getReportRequestUserUuid(controller *web.Controller) string {
	if controller == nil {
		return ""
	}
	if controller.Ctx != nil && controller.Ctx.Request != nil {
		if cl := middleware.GetClaims(controller.Ctx.Request); cl != nil && strings.TrimSpace(cl.UUID) != "" {
			return strings.TrimSpace(cl.UUID)
		}
	}
	if controller.Ctx != nil {
		if tok := middleware.JwtToken(controller.Ctx); tok != "" {
			if cl, err := middleware.ParseToken(tok); err == nil && strings.TrimSpace(cl.UUID) != "" {
				return strings.TrimSpace(cl.UUID)
			}
		}
	}
	if text := strings.TrimSpace(controller.GetString("user_uuid")); text != "" {
		return text
	}
	if uuidValue := controller.GetSession("user_uuid"); uuidValue != nil {
		if observedText := strings.TrimSpace(fmt.Sprint(uuidValue)); observedText != "" {
			return observedText
		}
	}
	return ""
}

// AutoAlignToSlice 把「单值/逗号或换行分隔/数组」三种形态的输入统一为切片：
// 供 flexibleInt/stringOrSlice 之外的松散配置字段使用。
func AutoAlignToSlice(rawFieldValue interface{}) []string {
	switch sliceValue := rawFieldValue.(type) {
	case nil:
		return nil
	case []string:
		return sliceValue
	case []interface{}:
		out := make([]string, 0, len(sliceValue))
		for _, currentSliceValue := range sliceValue {
			out = append(out, fmt.Sprint(currentSliceValue))
		}
		return out
	case string:
		clean := func(part string) string { return strings.TrimSpace(part) }
		parts := stringValueList(sliceValue)
		for i := range parts {
			parts[i] = clean(parts[i])
		}
		return parts
	default:
		return stringValueList(fmt.Sprint(sliceValue))
	}
}

func (ReportController *ReportController) DeleteReportQueryScheme() {
	dispatchControllerAction(&ReportController.Controller, "Report", "DeleteReportQueryScheme")
}

func (ReportController *ReportController) GetAlarmHistoryList() {
	dispatchControllerAction(&ReportController.Controller, "Report", "GetAlarmHistoryList")
}

func (ReportController *ReportController) GetChartDataHistoryList() {
	dispatchControllerAction(&ReportController.Controller, "Report", "GetChartDataHistoryList")
}

func (ReportController *ReportController) GetDataHistoryList() {
	dispatchControllerAction(&ReportController.Controller, "Report", "GetDataHistoryList")
}

func (ReportController *ReportController) GetDataHistoryReport() {
	dispatchControllerAction(&ReportController.Controller, "Report", "GetDataHistoryReport")
}

func (ReportController *ReportController) GetDiyDataHistoryList() {
	dispatchControllerAction(&ReportController.Controller, "Report", "GetDiyDataHistoryList")
}

func (ReportController *ReportController) GetHistoryDayDifferenceReport() {
	dispatchControllerAction(&ReportController.Controller, "Report", "GetHistoryDayDifferenceReport")
}

func (ReportController *ReportController) GetHistoryDiyDifferenceReport() {
	dispatchControllerAction(&ReportController.Controller, "Report", "GetHistoryDiyDifferenceReport")
}

func (ReportController *ReportController) GetHistoryHour() {
	dispatchControllerAction(&ReportController.Controller, "Report", "GetHistoryHour")
}

func (ReportController *ReportController) GetHistoryMonthDifferenceReport() {
	dispatchControllerAction(&ReportController.Controller, "Report", "GetHistoryMonthDifferenceReport")
}

func (ReportController *ReportController) GetHistoryWeeklyDifferenceReport() {
	dispatchControllerAction(&ReportController.Controller, "Report", "GetHistoryWeeklyDifferenceReport")
}

func (ReportController *ReportController) GetHistoryYearDifferenceReport() {
	dispatchControllerAction(&ReportController.Controller, "Report", "GetHistoryYearDifferenceReport")
}

func (ReportController *ReportController) GetReportQuerySchemeList() {
	dispatchControllerAction(&ReportController.Controller, "Report", "GetReportQuerySchemeList")
}

func (ReportController *ReportController) GetTrendChartData() {
	dispatchControllerAction(&ReportController.Controller, "Report", "GetTrendChartData")
}

func (ReportController *ReportController) GetTrendChartDataByDate() {
	dispatchControllerAction(&ReportController.Controller, "Report", "GetTrendChartDataByDate")
}

func (ReportController *ReportController) GetVideoAlarmHistoryList() {
	dispatchControllerAction(&ReportController.Controller, "Report", "GetVideoAlarmHistoryList")
}

func (ReportController *ReportController) SaveReportQueryScheme() {
	dispatchControllerAction(&ReportController.Controller, "Report", "SaveReportQueryScheme")
}

func (ReportController *ReportController) TestChartData() {
	dispatchControllerAction(&ReportController.Controller, "Report", "TestChartData")
}
