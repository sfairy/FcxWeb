// Package recipe —— FcxWeb 逆向还原（AuditVerify.go）。
// 审计链哈希、cron 解析、模型↔领域对象转换、校验辅助。
package recipe

import (
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"hash/crc32"
	"strconv"
	"strings"
	"time"

	"fcxweb/backend/internal/models"
)

// mustMarshal 稳定序列化（map 键有序由 encoding/json 保证），失败时返回 nil。
func mustMarshal(rawFieldValue interface{}) []byte {
	payload, err := json.Marshal(rawFieldValue)
	if err != nil {
		return nil
	}
	return payload
}

// VersionContentHash 计算版本内容哈希：对版本明细做稳定序列化后取 sha256 前 64 位十六进制。
func VersionContentHash(itemList []Item) string {
	cloned := make([]Item, len(itemList))
	copy(cloned, itemList)
	sortItems(cloned)
	payloadBytes := mustMarshal(cloned)
	if payloadBytes == nil {
		return ""
	}
	sum := sha256.Sum256(payloadBytes)
	return hex.EncodeToString(sum[:])
}

// ComputeHash 计算任意负载的 sha256 哈希。
func ComputeHash(payload string) string {
	sum := sha256.Sum256([]byte(payload))
	return hex.EncodeToString(sum[:])
}

// ExecutionHashInput 拼接执行审计链输入：prev_hash|recipe|version|status|total|succeeded|failed|started。
func ExecutionHashInput(execution Execution) string {
	return strings.Join([]string{
		execution.PrevHash,
		execution.RecipeUUID,
		execution.VersionUUID,
		strconv.Itoa(execution.Status),
		strconv.Itoa(execution.Total),
		strconv.Itoa(execution.Succeeded),
		strconv.Itoa(execution.Failed),
		execution.StartedAt.UTC().Format(time.RFC3339Nano),
		execution.ErrorMessage,
	}, "|")
}

// ---------------- 模型 ↔ 领域对象 ----------------

// recipeFromModel 将数据库模型转换为领域对象。
func recipeFromModel(dataRecipe *models.DataRecipe) *Definition {
	if dataRecipe == nil {
		return nil
	}
	definition := &Definition{
		RecipeUUID:      dataRecipe.RecipeUuid,
		RecipeNo:        dataRecipe.RecipeNo,
		ProjectUUID:     dataRecipe.ProjectUuid,
		Name:            dataRecipe.Name,
		Description:     dataRecipe.Description,
		RequireApproval: dataRecipe.RequireApproval,
		Items:           nil,
	}
	if strings.TrimSpace(dataRecipe.DraftJson) != "" {
		_ = definition.UnmarshalJSON([]byte(dataRecipe.DraftJson))
	}
	return definition
}

// versionFromModel 将版本模型转换为领域对象（items_json 解析失败时返回空明细）。
func versionFromModel(dataRecipeVersion *models.DataRecipeVersion) *Version {
	if dataRecipeVersion == nil {
		return nil
	}
	version := &Version{
		VersionUUID: dataRecipeVersion.VersionUuid,
		RecipeUUID:  dataRecipeVersion.RecipeUuid,
		Version:     dataRecipeVersion.Version,
		StopOnError: dataRecipeVersion.StopOnError,
		PublishedBy: dataRecipeVersion.PublishedBy,
		PublishedAt: dataRecipeVersion.PublishedAt,
	}
	if strings.TrimSpace(dataRecipeVersion.ItemsJson) != "" {
		var itemList []Item
		if err := json.Unmarshal([]byte(dataRecipeVersion.ItemsJson), &itemList); err == nil {
			version.Items = itemList
		}
	}
	sortItems(version.Items)
	version.ContentHash = VersionContentHash(version.Items)
	return version
}

// approvalFromModel 将审批模型转换为领域对象。
func approvalFromModel(dataRecipeApproval *models.DataRecipeApproval) *Approval {
	if dataRecipeApproval == nil {
		return nil
	}
	return &Approval{
		ApprovalUUID: dataRecipeApproval.ApprovalUuid,
		RecipeUUID:   dataRecipeApproval.RecipeUuid,
		VersionUUID:  dataRecipeApproval.VersionUuid,
		Decision:     dataRecipeApproval.Decision,
		ApprovedBy:   dataRecipeApproval.ApprovedBy,
		Comment:      dataRecipeApproval.Comment,
		ContentHash:  dataRecipeApproval.ContentHash,
		DecidedAt:    dataRecipeApproval.DecidedAt,
	}
}

// scheduleFromModel 将调度模型转换为领域对象。
func scheduleFromModel(dataRecipeSchedule *models.DataRecipeSchedule) *Schedule {
	if dataRecipeSchedule == nil {
		return nil
	}
	return &Schedule{
		ScheduleUUID:   dataRecipeSchedule.ScheduleUuid,
		RecipeUUID:     dataRecipeSchedule.RecipeUuid,
		ProjectUUID:    dataRecipeSchedule.ProjectUuid,
		Name:           dataRecipeSchedule.Name,
		CronExpression: dataRecipeSchedule.CronExpression,
		BatchNo:        dataRecipeSchedule.BatchNo,
		Enabled:        dataRecipeSchedule.Enabled,
		LastRunAt:      dataRecipeSchedule.LastRunAt,
		CreatedBy:      dataRecipeSchedule.CreatedBy,
	}
}

// executionFromModel 将执行模型转换为领域对象。
func executionFromModel(dataRecipeExecution *models.DataRecipeExecution) *Execution {
	if dataRecipeExecution == nil {
		return nil
	}
	return &Execution{
		ExecutionUUID: dataRecipeExecution.ExecutionUuid,
		RecipeUUID:    dataRecipeExecution.RecipeUuid,
		VersionUUID:   dataRecipeExecution.VersionUuid,
		ProjectUUID:   dataRecipeExecution.ProjectUuid,
		Status:        dataRecipeExecution.Status,
		Total:         dataRecipeExecution.Total,
		Succeeded:     dataRecipeExecution.Succeeded,
		Failed:        dataRecipeExecution.Failed,
		ErrorMessage:  dataRecipeExecution.ErrorMessage,
		StartedAt:     dataRecipeExecution.StartedAt,
		FinishedAt:    dataRecipeExecution.FinishedAt,
		TriggeredBy:   dataRecipeExecution.TriggeredBy,
		BatchNo:       dataRecipeExecution.BatchNo,
		PrevHash:      dataRecipeExecution.PrevHash,
		Hash:          dataRecipeExecution.Hash,
	}
}

// resultFromItem 将执行明细模型转换为执行结果。
func resultFromItem(dataRecipeExecutionItem *models.DataRecipeExecutionItem) Result {
	return Result{
		Index:         dataRecipeExecutionItem.ItemIndex,
		DeviceKey:     dataRecipeExecutionItem.DeviceKey,
		PointKey:      dataRecipeExecutionItem.PointKey,
		ExpectedValue: dataRecipeExecutionItem.Value,
		ActualValue:   dataRecipeExecutionItem.ActualValue,
		Verified:      dataRecipeExecutionItem.Verified,
		Success:       dataRecipeExecutionItem.Success,
		Attempts:      dataRecipeExecutionItem.Attempts,
		ErrorMessage:  dataRecipeExecutionItem.ErrorMessage,
	}
}

// ---------------- cron ----------------

// cronField 五段 cron 的字段描述。
type cronField struct {
	fieldName string
	min       int
	max       int
}

var cronFields = []cronField{
	{fieldName: "minute", min: 0, max: 59},
	{fieldName: "hour", min: 0, max: 23},
	{fieldName: "day", min: 1, max: 31},
	{fieldName: "month", min: 1, max: 12},
	{fieldName: "weekday", min: 0, max: 6},
}

// ParseCron 解析五段 cron 表达式（支持 * 、a-b 、*/n 、a,b,c 列表）或 @every 间隔，
// 返回下次触发时间。解析失败返回错误。
func ParseCron(expr string) (time.Time, error) {
	return NextCronAfter(expr, time.Now())
}

// NextCronAfter 从 from 起计算表达式下一次触发时间，支持五段 cron 与 @every。
func NextCronAfter(expr string, from time.Time) (time.Time, error) {
	expr = strings.TrimSpace(expr)
	if strings.HasPrefix(expr, "@every") {
		durationText := strings.TrimSpace(strings.TrimPrefix(expr, "@every"))
		interval, err := time.ParseDuration(durationText)
		if err != nil || interval <= 0 {
			return time.Time{}, fmt.Errorf("recipe: @every 间隔非法: %q", expr)
		}
		return from.Add(interval), nil
	}
	parts := strings.Fields(expr)
	if len(parts) != 5 && len(parts) != 6 {
		return time.Time{}, fmt.Errorf("recipe: cron 表达式需 5 段: %q", expr)
	}
	fields := cronFields
	if len(parts) == 6 {
		fields = append([]cronField{{fieldName: "second", min: 0, max: 59}}, cronFields...)
	}
	for i, cronValue := range parts {
		if err := validateCronField(cronValue, fields[i]); err != nil {
			return time.Time{}, err
		}
	}
	if len(parts) == 6 {
		return nextCronAfterWithSeconds(parts, from), nil
	}
	return nextCronAfter(parts, from), nil
}

func nextCronAfterWithSeconds(parts []string, from time.Time) time.Time {
	cursor := from.Truncate(time.Second).Add(time.Second)
	limit := cursor.AddDate(1, 0, 0)
	for cursor.Before(limit) {
		if matchCronField(parts[0], cursor.Second(), 0, 59) &&
			matchCronField(parts[1], cursor.Minute(), 0, 59) &&
			matchCronField(parts[2], cursor.Hour(), 0, 23) &&
			matchCronField(parts[3], cursor.Day(), 1, 31) &&
			matchCronField(parts[4], int(cursor.Month()), 1, 12) &&
			matchCronField(parts[5], int(cursor.Weekday()), 0, 6) {
			return cursor
		}
		cursor = cursor.Add(time.Second)
	}
	return time.Time{}
}

// validateCronField 校验单个 cron 字段。
func validateCronField(expr string, currentCronField cronField) error {
	for _, part := range strings.Split(expr, ",") {
		step := 1
		if fieldIndex := strings.Index(part, "/"); fieldIndex >= 0 {
			number, err := strconv.Atoi(part[fieldIndex+1:])
			if err != nil || number <= 0 {
				return fmt.Errorf("recipe: cron %s 步长非法: %q", currentCronField.fieldName, part)
			}
			step = number
			part = part[:fieldIndex]
		}
		if part == "*" {
			continue
		}
		if currentFieldIndex := strings.Index(part, "-"); currentFieldIndex >= 0 {
			lo, fieldError := strconv.Atoi(part[:currentFieldIndex])
			hi, currentFieldError := strconv.Atoi(part[currentFieldIndex+1:])
			if fieldError != nil || currentFieldError != nil || lo < currentCronField.min || hi > currentCronField.max || lo > hi {
				return fmt.Errorf("recipe: cron %s 区间非法: %q", currentCronField.fieldName, part)
			}
			continue
		}
		currentNumber, err := strconv.Atoi(part)
		if err != nil || currentNumber < currentCronField.min || currentNumber > currentCronField.max {
			return fmt.Errorf("recipe: cron %s 取值非法: %q", currentCronField.fieldName, part)
		}
		_ = step
	}
	return nil
}

// nextCronAfter 从 from 起计算下一次触发时间（按分钟粒度向后搜索，上限 366 天）。
func nextCronAfter(parts []string, from time.Time) time.Time {
	afterValue := from.Truncate(time.Minute).Add(time.Minute)
	limit := afterValue.Add(366 * 24 * time.Hour)
	for afterValue.Before(limit) {
		if matchCronField(parts[0], afterValue.Minute(), 0, 59) &&
			matchCronField(parts[1], afterValue.Hour(), 0, 23) &&
			matchCronField(parts[2], afterValue.Day(), 1, 31) &&
			matchCronField(parts[3], int(afterValue.Month()), 1, 12) &&
			matchCronField(parts[4], int(afterValue.Weekday()), 0, 6) {
			return afterValue
		}
		afterValue = afterValue.Add(time.Minute)
	}
	return time.Time{}
}

// matchCronField 判断 value 是否命中 cron 字段表达式。
func matchCronField(expr string, numberValue, min, max int) bool {
	if expr == "*" {
		return true
	}
	for _, part := range strings.Split(expr, ",") {
		step := 1
		lo := min
		_ = max
		if fieldIndex := strings.Index(part, "/"); fieldIndex >= 0 {
			if number, err := strconv.Atoi(part[fieldIndex+1:]); err == nil && number > 0 {
				step = number
			}
			part = part[:fieldIndex]
		}
		if part == "*" {
			if (numberValue-lo)%step == 0 {
				return true
			}
			continue
		}
		if currentFieldIndex := strings.Index(part, "-"); currentFieldIndex >= 0 {
			currentNumber, fieldError := strconv.Atoi(part[:currentFieldIndex])
			previousNumber, currentFieldError := strconv.Atoi(part[currentFieldIndex+1:])
			if fieldError == nil && currentFieldError == nil && numberValue >= currentNumber && numberValue <= previousNumber && (numberValue-currentNumber)%step == 0 {
				return true
			}
			continue
		}
		if nextNumber, err := strconv.Atoi(part); err == nil && nextNumber == numberValue {
			return true
		}
	}
	return false
}

// ---------------- 值比较 ----------------

// ValuesMatch 比较期望值与实际值：
// 数值型按 tolerance 绝对偏差判定，其余按去空白后的字符串相等判定。
func ValuesMatch(expected, actual, tolerance string) bool {
	text := strings.TrimSpace(expected)
	observedText := strings.TrimSpace(actual)
	if text == observedText {
		return true
	}
	ev, eerr := strconv.ParseFloat(text, 64)
	av, aerr := strconv.ParseFloat(observedText, 64)
	if eerr != nil || aerr != nil {
		return false
	}
	tol := 1e-9
	if previousText := strings.TrimSpace(tolerance); previousText != "" {
		if tv, err := strconv.ParseFloat(previousText, 64); err == nil {
			tol = tv
		}
	}
	diff := ev - av
	if diff < 0 {
		diff = -diff
	}
	return diff <= tol
}

// ---------------- 校验回读参数 ----------------

// verifyRetries 回读重试次数，默认 3。
func verifyRetries(count int) int {
	if count <= 0 {
		return 3
	}
	if count > 10 {
		return 10
	}
	return count
}

// verifyDelayMs 回读重试间隔（毫秒），默认 500。
func verifyDelayMs(ms int) int {
	if ms <= 0 {
		return 500
	}
	if ms > 60000 {
		return 60000
	}
	return ms
}

// verifyIntervalMs 回读总等待窗口（毫秒），默认 5000。
func verifyIntervalMs(ms int) int {
	if ms <= 0 {
		return 5000
	}
	if ms > 300000 {
		return 300000
	}
	return ms
}

// SleepWithContext 已废弃的休眠包装：返回 nil 以兼容旧的调用点。
func SleepWithContext(duration time.Duration) error {
	if duration <= 0 {
		return nil
	}
	time.Sleep(duration)
	return nil
}

// freshRecipeObservation 判断最近观测到的配方值是否为新鲜读数
// （observedAt 非零且未超过窗口）。
func freshRecipeObservation(observedAt time.Time, windowMs int) bool {
	if observedAt.IsZero() {
		return false
	}
	observationValue := time.Duration(verifyIntervalMs(windowMs)) * time.Millisecond
	return time.Since(observedAt) <= observationValue
}

// recipeFeedbackMatches 判断回读反馈与期望值是否一致。
func recipeFeedbackMatches(expected, actual, tolerance string, verified bool) bool {
	if !verified {
		return false
	}
	return ValuesMatch(expected, actual, tolerance)
}

// resolveRecipeFeedback 从执行结果集中解析指定明细的回读反馈值，
// 未找到返回空串与 false。
func resolveRecipeFeedback(results []Result, deviceKey, pointKey string) (string, bool) {
	for _, feedbackValue := range results {
		if feedbackValue.DeviceKey == deviceKey && feedbackValue.PointKey == pointKey {
			return feedbackValue.ActualValue, feedbackValue.Success
		}
	}
	return "", false
}

// ---------------- 校验辅助 ----------------

// ensureExecutable 校验版本可执行：明细非空且关键键完整。
func ensureExecutable(version *Version) error {
	if version == nil {
		return errors.New("recipe: 版本为空")
	}
	if len(version.Items) == 0 {
		return errors.New("recipe: 版本明细为空，不可执行")
	}
	for _, it := range version.Items {
		if strings.TrimSpace(it.DeviceKey) == "" || strings.TrimSpace(it.PointKey) == "" {
			return errors.New("recipe: 版本明细 device_key/point_key 不完整")
		}
	}
	return nil
}

// countUniqueExecutions 统计结果集中唯一执行数（按 ExecutionUUID 去重）。
func countUniqueExecutions(uuids []string) int {
	seen := make(map[string]bool, len(uuids))
	for _, executionsValue := range uuids {
		if executionsValue == "" {
			continue
		}
		seen[executionsValue] = true
	}
	return len(seen)
}

// acquireExecutionSlot 抢占执行槽：同一配方同一时刻只允许一个执行。
// 返回是否成功获取；已存在运行中执行时返回 false。
func acquireExecutionSlot(hasRunning func() bool) bool {
	if hasRunning == nil {
		return true
	}
	return !hasRunning()
}

// normalizeRecipeHeader 归一化配方编号：去空白、转大写。
func normalizeRecipeHeader(no string) string {
	return strings.ToUpper(strings.TrimSpace(no))
}

// plain 去除字符串两端空白与不可见控制字符。
func plain(text string) string {
	return strings.Map(func(payloadData rune) rune {
		if payloadData < 0x20 || payloadData == 0x7f {
			return -1
		}
		return payloadData
	}, strings.TrimSpace(text))
}

// data 取明细项的值字符串，key 为空时返回空串。
func data(itemList []Item, deviceKey, pointKey string) string {
	for _, it := range itemList {
		if it.DeviceKey == deviceKey && it.PointKey == pointKey {
			return it.Value
		}
	}
	return ""
}

// device 取明细项对应的设备名，未匹配返回空串。
func device(itemList []Item, deviceKey string) string {
	for _, it := range itemList {
		if it.DeviceKey == deviceKey && it.DeviceName != "" {
			return it.DeviceName
		}
	}
	return ""
}

// writeField 生成写入字段标识（device::point）。
func writeField(deviceKey, pointKey string) string {
	return deviceKey + "::" + pointKey
}

// writeOutcome 依据回读结果生成写入结论描述。
func writeOutcome(resultResult Result) string {
	switch {
	case resultResult.Success && resultResult.Verified:
		return "verified"
	case resultResult.Success:
		return "written"
	case resultResult.ErrorMessage != "":
		return "failed: " + resultResult.ErrorMessage
	default:
		return "failed"
	}
}

// crc32Checksum 返回字符串 CRC32（用于批次号等轻量校验）。
func crc32Checksum(text string) uint32 { return crc32.ChecksumIEEE([]byte(text)) }
