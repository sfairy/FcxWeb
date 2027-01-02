// Package triggerAlarm —— FcxWeb 逆向还原（Trigger.go）。
// 报警触发任务：关闭通道、触发主任务、单轮判定与分组辅助。
package triggeralarm

import (
	"context"
	"time"

	"fcxweb/backend/internal/lifecycle"
	"fcxweb/backend/internal/models"
)

// closeTimeout 单轮触发任务超时
const closeTimeout = 30 * time.Second

// TriggerClass 触发报警控制块
type TriggerClass struct{}

// AlarmTriggerCloseChan 关闭触发报警任务通道（幂等，重复调用安全）。
func AlarmTriggerCloseChan() {
	st := state()
	st.mu.Lock()
	st.init = false
	st.triggers = map[string][]*models.AlarmTrigger{}
	st.mu.Unlock()
}

// isChanClose 判断触发任务是否已关闭（未初始化视为已关闭）。
func isChanClose() bool {
	st := state()
	st.mu.Lock()
	defer st.mu.Unlock()
	return !st.init || len(st.triggers) == 0
}

// AlarmTriggerTask 触发报警主任务：初始化触发器信息后周期执行越限判定，
// ctx 取消时退出。
func AlarmTriggerTask(ctx context.Context, projectUUID string, intervalSec int) {
	if intervalSec <= 0 {
		intervalSec = 5
	}
	triggerClass := &TriggerClass{}
	if err := triggerClass.InitTriggerAlarmInfo(); err != nil {
		return
	}
	ticker := time.NewTicker(time.Duration(intervalSec) * time.Second)
	defer ticker.Stop()
	for {
		select {
		case <-ctx.Done():
			return
		case <-ticker.C:
			if lifecycle.IsActive() {
				dealWithTriggerAlarm(triggerClass)
			}
		}
	}
}

// dealWithTriggerAlarm 执行一轮触发判定并处理异常（后台任务模式）。
func dealWithTriggerAlarm(triggerClass *TriggerClass) {
	if triggerClass == nil {
		return
	}
	ctx, cancel := context.WithTimeout(context.Background(), closeTimeout)
	defer cancel()
	_ = triggerClass.evaluateOnce(ctx)
}

// groupTriggersByModelData 将触发器列表按 项目::模型数据UUID 分组。
func groupTriggersByModelData(alarmTriggerList []*models.AlarmTrigger) map[string][]*models.AlarmTrigger {
	grouped := make(map[string][]*models.AlarmTrigger, len(alarmTriggerList))
	for _, tr := range alarmTriggerList {
		if tr == nil {
			continue
		}
		modelKey := triggerKey(tr.ProjectUuid, firstNonEmpty(tr.TriggerModelDataUuid, tr.TriggerDataUuid))
		grouped[modelKey] = append(grouped[modelKey], tr)
	}
	return grouped
}

// triggersFromMapValue 从分组 map 值安全提取触发器切片。
func triggersFromMapValue(mapping map[string][]*models.AlarmTrigger, lookupKey string) []*models.AlarmTrigger {
	if mapping == nil {
		return nil
	}
	return mapping[lookupKey]
}

// writeTriggerLinkage 触发器联动写值：越限触发时写入联动报警值，
// 未越限时写入联动恢复值；联动配置缺失时降级跳过。
func writeTriggerLinkage(tr *models.AlarmTrigger, triggered bool) {
	if tr == nil {
		return
	}
	triggerLinkageAlarmClearValue := tr.TriggerLinkageAlarmClearValue
	if triggered {
		triggerLinkageAlarmClearValue = tr.TriggerLinkageAlarmValue
	}
	if len(triggerLinkageAlarmClearValue) == 0 || tr.TriggerLinkDeviceType <= 0 {
		return
	}
	db := models.DB
	if db == nil {
		return
	}
	// 逆向还原：联动写值经实时数据表标记，设备侧写入由 flow/devicewriter 完成
	_ = db.Model(&models.DeviceRealData{}).
		Where("project_uuid = ? AND model_data_uuid = ?", tr.ProjectUuid, tr.TriggerLinkModelDataUuid).
		UpdateColumn("value", triggerLinkageAlarmClearValue)
}

// clearAllTempVar 清空触发器全部缓存的临时状态（重新加载前调用）。
func clearAllTempVar() {
	st := state()
	st.mu.Lock()
	st.init = false
	st.triggers = nil
	st.lastEval = time.Time{}
	st.mu.Unlock()
}
