package alarm

import (
	"encoding/json"
	"fmt"
	"strings"
	"sync/atomic"
	"time"

	"gorm.io/gorm"

	"fcxweb/backend/internal/models"
)

var outboxSeq uint64

const (
	notifyStatusPending = "pending"
	notifyStatusSent    = "sent"
	notifyStatusFailed  = "failed"
	defaultNotifyMaxTry = 3
)

// ensureNotifyOutboxTable 确保 outbox 表存在（兼容旧数据库初始化）。
func ensureNotifyOutboxTable(db *gorm.DB) error {
	if db == nil {
		return fmt.Errorf("alarm: 数据库未初始化")
	}
	if db.Migrator().HasTable(&models.AlarmNotifyOutbox{}) {
		return nil
	}
	return db.AutoMigrate(&models.AlarmNotifyOutbox{})
}

// newOutboxUUID 生成 outbox 记录唯一标识。
func newOutboxUUID(alarm *models.DevicesAlarmList, channel string) string {
	alarmUUID := "0"
	if alarm != nil && alarm.ID != 0 {
		alarmUUID = fmt.Sprintf("%d", alarm.ID)
	}
	seq := atomic.AddUint64(&outboxSeq, 1)
	return fmt.Sprintf("%s-%s-%d-%d", alarmUUID, channel, time.Now().UnixNano(), seq)
}

// enqueueAlarmOutbox 写入一条待发送通知并立即尝试投递一次。
func enqueueAlarmOutbox(db *gorm.DB, alarm *models.DevicesAlarmList, channel, target, templateName, payload, message string,
	vars map[string]string, atMobiles []string, scriptName string, cleared bool) {
	if db == nil {
		return
	}
	varsJSON, _ := json.Marshal(vars)
	row := models.AlarmNotifyOutbox{
		Uuid:         newOutboxUUID(alarm, channel),
		ProjectUuid:  alarmProject(alarm),
		AlarmUuid:    alarmUUIDString(alarm),
		Channel:      channel,
		Target:       target,
		Template:     templateName,
		Payload:      payload,
		RetryCount:   0,
		MaxRetry:     defaultNotifyMaxTry,
		Status:       notifyStatusPending,
		Cleared:      cleared,
		AtMobiles:    strings.Join(atMobiles, ","),
		ScriptName:   scriptName,
		AlarmMessage: message,
		TemplateVars: string(varsJSON),
	}
	if err := ensureNotifyOutboxTable(db); err != nil {
		notifyLog(err)
		return
	}
	if err := db.Create(&row).Error; err != nil {
		notifyLog(err)
		return
	}
	deliverAlarmOutboxRow(db, &row)
}

func alarmProject(alarm *models.DevicesAlarmList) string {
	if alarm == nil {
		return ""
	}
	return alarm.ProjectUuid
}

func alarmUUIDString(alarm *models.DevicesAlarmList) string {
	if alarm == nil || alarm.ID == 0 {
		return ""
	}
	return fmt.Sprintf("%d", alarm.ID)
}

// decodeOutboxVars 解析模板变量 JSON。
func decodeOutboxVars(row *models.AlarmNotifyOutbox) map[string]string {
	vars := map[string]string{}
	if row == nil || strings.TrimSpace(row.TemplateVars) == "" {
		return vars
	}
	_ = json.Unmarshal([]byte(row.TemplateVars), &vars)
	return vars
}

// deliverOutboxChannel 执行实际通知通道发送。
func deliverOutboxChannel(row *models.AlarmNotifyOutbox, vars map[string]string) error {
	if row == nil {
		return fmt.Errorf("alarm: 通知记录为空")
	}
	atMobiles := []string{}
	if strings.TrimSpace(row.AtMobiles) != "" {
		for _, item := range strings.Split(row.AtMobiles, ",") {
			if trimmed := strings.TrimSpace(item); trimmed != "" {
				atMobiles = append(atMobiles, trimmed)
			}
		}
	}
	switch row.Channel {
	case "sms":
		_, err := SendSms(row.Target, firstNonEmptyStr(row.AlarmMessage, row.Payload), vars)
		return err
	case "ding":
		_, err := SendDingDingMessage("FcxWeb 报警通知", vars, atMobiles)
		return err
	case "wechat":
		return SendWeChatMessage("", vars)
	case "voice":
		content := row.Payload
		if strings.TrimSpace(content) == "" {
			content = renderTemplate("voice", defaultSpeekerTemplate, vars)
		}
		_, err := SendVoice(row.Target, content)
		return err
	case "email":
		content := row.Payload
		if strings.TrimSpace(content) == "" {
			content = renderTemplate("email", defaultEmailTemplate, vars)
		}
		return SendMail(row.Target, "FcxWeb 报警通知", content)
	case "script":
		script := firstNonEmptyStr(row.ScriptName, row.Target)
		return SendScriptNotice(script, vars)
	default:
		return fmt.Errorf("alarm: 不支持的通知通道 %q", row.Channel)
	}
}

// deliverAlarmOutboxRow 尝试投递单条 outbox，并更新状态/重试次数/最后错误。
func deliverAlarmOutboxRow(db *gorm.DB, row *models.AlarmNotifyOutbox) {
	if db == nil || row == nil {
		return
	}
	vars := decodeOutboxVars(row)
	sendErr := deliverOutboxChannel(row, vars)
	now := time.Now()
	updates := map[string]interface{}{
		"updated_at": now,
	}
	if sendErr == nil {
		updates["status"] = notifyStatusSent
		updates["sent_at"] = now
		updates["last_error"] = ""
		row.Status = notifyStatusSent
		row.SentAt = now
		row.LastError = ""
	} else {
		row.RetryCount++
		row.LastError = sendErr.Error()
		updates["retry_count"] = row.RetryCount
		updates["last_error"] = row.LastError
		if row.MaxRetry <= 0 {
			row.MaxRetry = defaultNotifyMaxTry
		}
		if row.RetryCount >= row.MaxRetry {
			row.Status = notifyStatusFailed
			updates["status"] = notifyStatusFailed
		} else {
			row.Status = notifyStatusPending
			backoff := time.Duration(30*(1<<uint(row.RetryCount-1))) * time.Second
			if backoff > 10*time.Minute {
				backoff = 10 * time.Minute
			}
			row.NextRetryAt = now.Add(backoff)
			updates["status"] = notifyStatusPending
			updates["next_retry_at"] = row.NextRetryAt
		}
		notifyLog(sendErr)
	}
	if err := db.Model(&models.AlarmNotifyOutbox{}).Where("id = ?", row.ID).Updates(updates).Error; err != nil {
		notifyLog(err)
	}
}

// ProcessPendingAlarmNotices 重试到期的 pending 通知（主循环周期调用）。
func ProcessPendingAlarmNotices() {
	processAlarmNoticeOutbox(false, 50)
}

// ProcessAlarmNoticeOutbox 处理 outbox；force=true 时忽略退避时间立即重试。
// 导出以便运维手动重试与测试验证。
func ProcessAlarmNoticeOutbox(force bool, limit int) {
	processAlarmNoticeOutbox(force, limit)
}

func processAlarmNoticeOutbox(force bool, limit int) {
	db := models.DB
	if db == nil {
		return
	}
	if err := ensureNotifyOutboxTable(db); err != nil {
		notifyLog(err)
		return
	}
	if limit <= 0 {
		limit = 50
	}
	query := db.Where("status = ?", notifyStatusPending)
	if !force {
		query = query.Where("(next_retry_at IS NULL OR next_retry_at <= ?)", time.Now())
	}
	var rows []*models.AlarmNotifyOutbox
	if err := query.Order("id ASC").Limit(limit).Find(&rows).Error; err != nil {
		notifyLog(err)
		return
	}
	for _, row := range rows {
		if row == nil {
			continue
		}
		deliverAlarmOutboxRow(db, row)
	}
}
