// Package controllers —— ISMServer 逆向还原（JournalCtl.go）。
// 操作日志写入。
package controllers

import (
	"fcxweb/backend/internal/service"
	"time"

	"fcxweb/backend/internal/models"
)

// WriteOperationJournal 写操作日志（journal_type=0 操作，操作人取参数）
func WriteOperationJournal(operator, userName, projectUuid, content, clientInfo string) {
	systemJournal := &models.SystemJournal{
		Content:     content,
		Time:        time.Now(),
		JournalType: 0,
		Operator:    operator,
		UserName:    userName,
		ProjectUuid: projectUuid,
		ClientInfo:  clientInfo,
	}
	_ = service.WriteJournalModel(systemJournal)
}
