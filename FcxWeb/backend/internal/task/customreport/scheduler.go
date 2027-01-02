// Package CustomReport —— 自定义报表任务入口：委托给 internal/reporting 共享运行时。
package customreport

import (
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/reporting"
)

// CustomReportPthread 启动报表调度长驻循环并阻塞直到停止。
func CustomReportPthread() {
	reporting.Start()
	reporting.Wait()
}

// Register 重新加载全部报表事件。
func Register() { reporting.Reload() }

// Remove 移除指定事件调度。
func Remove(eventUUID string) { reporting.RemoveEvent(eventUUID) }

// ValidateEvent 校验报表事件配置。
func ValidateEvent(ev *models.CustomReportEvent) error { return reporting.ValidateEvent(ev) }

// RegisterEvent 动态注册/更新事件调度。
func RegisterEvent(ev *models.CustomReportEvent) { reporting.RegisterEvent(ev) }

// UpdateEvent 事件更新即生效。
func UpdateEvent(ev *models.CustomReportEvent) { reporting.UpdateEvent(ev) }

// RunEvent 立即执行事件。
func RunEvent(eventUUID, trigger string) (*models.CustomReportRun, error) {
	return reporting.RunEvent(eventUUID, trigger)
}

// RetryRun 重试历史运行。
func RetryRun(runUUID, actor string) (*models.CustomReportRun, error) {
	return reporting.RetryRun(runUUID, actor)
}

// Stop 停止调度循环（测试/关停使用）。
func Stop() { reporting.Stop() }
