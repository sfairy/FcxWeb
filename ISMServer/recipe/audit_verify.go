// Package recipe —— ISMServer 逆向还原（audit_verify.go）。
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

	"ISMServer/models"
)

// mustMarshal 稳定序列化（map 键有序由 encoding/json 保证），失败时返回 nil。
func mustMarshal(v interface{}) []byte {
	b, err := json.Marshal(v)
	if err != nil {
		return nil
	}
	return b
}

// VersionContentHash 计算版本内容哈希：对版本明细做稳定序列化后取 sha256 前 64 位十六进制。
func VersionContentHash(items []Item) string {
	cloned := make([]Item, len(items))
	copy(cloned, items)
	sortItems(cloned)
	b := mustMarshal(cloned)
	if b == nil {
		return ""
	}
	sum := sha256.Sum256(b)
	return hex.EncodeToString(sum[:])
}

// ComputeHash 计算任意负载的 sha256 哈希。
func ComputeHash(payload string) string {
	sum := sha256.Sum256([]byte(payload))
	return hex.EncodeToString(sum[:])
}

// ExecutionHashInput 拼接执行审计链输入：prev_hash|recipe|version|status|total|succeeded|failed|started。
func ExecutionHashInput(e Execution) string {
	return strings.Join([]string{
		e.PrevHash,
		e.RecipeUUID,
		e.VersionUUID,
		strconv.Itoa(e.Status),
		strconv.Itoa(e.Total),
		strconv.Itoa(e.Succeeded),
		strconv.Itoa(e.Failed),
		e.StartedAt.UTC().Format(time.RFC3339Nano),
		e.ErrorMessage,
	}, "|")
}

// ---------------- 模型 ↔ 领域对象 ----------------

// recipeFromModel 将数据库模型转换为领域对象。
func recipeFromModel(m *models.DataRecipe) *Definition {
	if m == nil {
		return nil
	}
	d := &Definition{
		RecipeUUID:      m.RecipeUuid,
		RecipeNo:        m.RecipeNo,
		ProjectUUID:     m.ProjectUuid,
		Name:            m.Name,
		Description:     m.Description,
		RequireApproval: m.RequireApproval,
		Items:           nil,
	}
	if strings.TrimSpace(m.DraftJson) != "" {
		_ = d.UnmarshalJSON([]byte(m.DraftJson))
	}
	return d
}

// versionFromModel 将版本模型转换为领域对象（items_json 解析失败时返回空明细）。
func versionFromModel(m *models.DataRecipeVersion) *Version {
	if m == nil {
		return nil
	}
	v := &Version{
		VersionUUID: m.VersionUuid,
		RecipeUUID:  m.RecipeUuid,
		Version:     m.Version,
		StopOnError: m.StopOnError,
		PublishedBy: m.PublishedBy,
		PublishedAt: m.PublishedAt,
	}
	if strings.TrimSpace(m.ItemsJson) != "" {
		var items []Item
		if err := json.Unmarshal([]byte(m.ItemsJson), &items); err == nil {
			v.Items = items
		}
	}
	sortItems(v.Items)
	v.ContentHash = VersionContentHash(v.Items)
	return v
}

// approvalFromModel 将审批模型转换为领域对象。
func approvalFromModel(m *models.DataRecipeApproval) *Approval {
	if m == nil {
		return nil
	}
	return &Approval{
		ApprovalUUID: m.ApprovalUuid,
		RecipeUUID:   m.RecipeUuid,
		VersionUUID:  m.VersionUuid,
		Decision:     m.Decision,
		ApprovedBy:   m.ApprovedBy,
		Comment:      m.Comment,
		ContentHash:  m.ContentHash,
		DecidedAt:    m.DecidedAt,
	}
}

// scheduleFromModel 将调度模型转换为领域对象。
func scheduleFromModel(m *models.DataRecipeSchedule) *Schedule {
	if m == nil {
		return nil
	}
	return &Schedule{
		ScheduleUUID:   m.ScheduleUuid,
		RecipeUUID:     m.RecipeUuid,
		ProjectUUID:    m.ProjectUuid,
		Name:           m.Name,
		CronExpression: m.CronExpression,
		BatchNo:        m.BatchNo,
		Enabled:        m.Enabled,
		LastRunAt:      m.LastRunAt,
		CreatedBy:      m.CreatedBy,
	}
}

// executionFromModel 将执行模型转换为领域对象。
func executionFromModel(m *models.DataRecipeExecution) *Execution {
	if m == nil {
		return nil
	}
	return &Execution{
		ExecutionUUID: m.ExecutionUuid,
		RecipeUUID:    m.RecipeUuid,
		VersionUUID:   m.VersionUuid,
		ProjectUUID:   m.ProjectUuid,
		Status:        m.Status,
		Total:         m.Total,
		Succeeded:     m.Succeeded,
		Failed:        m.Failed,
		ErrorMessage:  m.ErrorMessage,
		StartedAt:     m.StartedAt,
		FinishedAt:    m.FinishedAt,
		TriggeredBy:   m.TriggeredBy,
		BatchNo:       m.BatchNo,
		PrevHash:      m.PrevHash,
		Hash:          m.Hash,
	}
}

// resultFromItem 将执行明细模型转换为执行结果。
func resultFromItem(m *models.DataRecipeExecutionItem) Result {
	return Result{
		Index:         m.ItemIndex,
		DeviceKey:     m.DeviceKey,
		PointKey:      m.PointKey,
		ExpectedValue: m.Value,
		ActualValue:   m.ActualValue,
		Verified:      m.Verified,
		Success:       m.Success,
		Attempts:      m.Attempts,
		ErrorMessage:  m.ErrorMessage,
	}
}

// ---------------- cron ----------------

// cronField 五段 cron 的字段描述。
type cronField struct {
	name string
	min  int
	max  int
}

var cronFields = []cronField{
	{name: "minute", min: 0, max: 59},
	{name: "hour", min: 0, max: 23},
	{name: "day", min: 1, max: 31},
	{name: "month", min: 1, max: 12},
	{name: "weekday", min: 0, max: 6},
}

// ParseCron 解析五段 cron 表达式（支持 * 、a-b 、*/n 、a,b,c 列表），
// 返回下次触发时间。解析失败返回错误。
func ParseCron(expr string) (time.Time, error) {
	parts := strings.Fields(strings.TrimSpace(expr))
	if len(parts) != 5 {
		return time.Time{}, fmt.Errorf("recipe: cron 表达式需 5 段: %q", expr)
	}
	for i, p := range parts {
		if err := validateCronField(p, cronFields[i]); err != nil {
			return time.Time{}, err
		}
	}
	return nextCronAfter(parts, time.Now()), nil
}

// validateCronField 校验单个 cron 字段。
func validateCronField(expr string, f cronField) error {
	for _, part := range strings.Split(expr, ",") {
		step := 1
		if idx := strings.Index(part, "/"); idx >= 0 {
			v, err := strconv.Atoi(part[idx+1:])
			if err != nil || v <= 0 {
				return fmt.Errorf("recipe: cron %s 步长非法: %q", f.name, part)
			}
			step = v
			part = part[:idx]
		}
		if part == "*" {
			continue
		}
		if idx := strings.Index(part, "-"); idx >= 0 {
			lo, err1 := strconv.Atoi(part[:idx])
			hi, err2 := strconv.Atoi(part[idx+1:])
			if err1 != nil || err2 != nil || lo < f.min || hi > f.max || lo > hi {
				return fmt.Errorf("recipe: cron %s 区间非法: %q", f.name, part)
			}
			continue
		}
		v, err := strconv.Atoi(part)
		if err != nil || v < f.min || v > f.max {
			return fmt.Errorf("recipe: cron %s 取值非法: %q", f.name, part)
		}
		_ = step
	}
	return nil
}

// nextCronAfter 从 from 起计算下一次触发时间（按分钟粒度向后搜索，上限 366 天）。
func nextCronAfter(parts []string, from time.Time) time.Time {
	t := from.Truncate(time.Minute).Add(time.Minute)
	limit := t.Add(366 * 24 * time.Hour)
	for t.Before(limit) {
		if matchCronField(parts[0], t.Minute(), 0, 59) &&
			matchCronField(parts[1], t.Hour(), 0, 23) &&
			matchCronField(parts[2], t.Day(), 1, 31) &&
			matchCronField(parts[3], int(t.Month()), 1, 12) &&
			matchCronField(parts[4], int(t.Weekday()), 0, 6) {
			return t
		}
		t = t.Add(time.Minute)
	}
	return time.Time{}
}

// matchCronField 判断 value 是否命中 cron 字段表达式。
func matchCronField(expr string, value, min, max int) bool {
	if expr == "*" {
		return true
	}
	for _, part := range strings.Split(expr, ",") {
		step := 1
		lo := min
		_ = max
		if idx := strings.Index(part, "/"); idx >= 0 {
			if v, err := strconv.Atoi(part[idx+1:]); err == nil && v > 0 {
				step = v
			}
			part = part[:idx]
		}
		if part == "*" {
			if (value-lo)%step == 0 {
				return true
			}
			continue
		}
		if idx := strings.Index(part, "-"); idx >= 0 {
			a, err1 := strconv.Atoi(part[:idx])
			b, err2 := strconv.Atoi(part[idx+1:])
			if err1 == nil && err2 == nil && value >= a && value <= b && (value-a)%step == 0 {
				return true
			}
			continue
		}
		if v, err := strconv.Atoi(part); err == nil && v == value {
			return true
		}
	}
	return false
}

// ---------------- 值比较 ----------------

// ValuesMatch 比较期望值与实际值：
// 数值型按 tolerance 绝对偏差判定，其余按去空白后的字符串相等判定。
func ValuesMatch(expected, actual, tolerance string) bool {
	e := strings.TrimSpace(expected)
	a := strings.TrimSpace(actual)
	if e == a {
		return true
	}
	ev, eerr := strconv.ParseFloat(e, 64)
	av, aerr := strconv.ParseFloat(a, 64)
	if eerr != nil || aerr != nil {
		return false
	}
	tol := 1e-9
	if t := strings.TrimSpace(tolerance); t != "" {
		if tv, err := strconv.ParseFloat(t, 64); err == nil {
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
func verifyRetries(n int) int {
	if n <= 0 {
		return 3
	}
	if n > 10 {
		return 10
	}
	return n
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
func SleepWithContext(d time.Duration) error {
	if d <= 0 {
		return nil
	}
	time.Sleep(d)
	return nil
}

// freshRecipeObservation 判断最近观测到的配方值是否为新鲜读数
// （observedAt 非零且未超过窗口）。
func freshRecipeObservation(observedAt time.Time, windowMs int) bool {
	if observedAt.IsZero() {
		return false
	}
	w := time.Duration(verifyIntervalMs(windowMs)) * time.Millisecond
	return time.Since(observedAt) <= w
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
	for _, r := range results {
		if r.DeviceKey == deviceKey && r.PointKey == pointKey {
			return r.ActualValue, r.Success
		}
	}
	return "", false
}

// ---------------- 校验辅助 ----------------

// ensureExecutable 校验版本可执行：明细非空且关键键完整。
func ensureExecutable(v *Version) error {
	if v == nil {
		return errors.New("recipe: 版本为空")
	}
	if len(v.Items) == 0 {
		return errors.New("recipe: 版本明细为空，不可执行")
	}
	for _, it := range v.Items {
		if strings.TrimSpace(it.DeviceKey) == "" || strings.TrimSpace(it.PointKey) == "" {
			return errors.New("recipe: 版本明细 device_key/point_key 不完整")
		}
	}
	return nil
}

// countUniqueExecutions 统计结果集中唯一执行数（按 ExecutionUUID 去重）。
func countUniqueExecutions(uuids []string) int {
	seen := make(map[string]bool, len(uuids))
	for _, u := range uuids {
		if u == "" {
			continue
		}
		seen[u] = true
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
func plain(s string) string {
	return strings.Map(func(r rune) rune {
		if r < 0x20 || r == 0x7f {
			return -1
		}
		return r
	}, strings.TrimSpace(s))
}

// data 取明细项的值字符串，key 为空时返回空串。
func data(items []Item, deviceKey, pointKey string) string {
	for _, it := range items {
		if it.DeviceKey == deviceKey && it.PointKey == pointKey {
			return it.Value
		}
	}
	return ""
}

// device 取明细项对应的设备名，未匹配返回空串。
func device(items []Item, deviceKey string) string {
	for _, it := range items {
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
func writeOutcome(r Result) string {
	switch {
	case r.Success && r.Verified:
		return "verified"
	case r.Success:
		return "written"
	case r.ErrorMessage != "":
		return "failed: " + r.ErrorMessage
	default:
		return "failed"
	}
}

// crc32Checksum 返回字符串 CRC32（用于批次号等轻量校验）。
func crc32Checksum(s string) uint32 { return crc32.ChecksumIEEE([]byte(s)) }
