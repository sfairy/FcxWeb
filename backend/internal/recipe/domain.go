// Package recipe —— ISMServer 逆向还原（doMain.go）。
// 数据配方（Data Recipe）领域模型：定义 → 版本 → 审批 → 下发执行 → 回读校验。
//
// 依据: legacy/analysis/symbols.json（pclntab 符号）、legacy/analysis/schema.sql（data_recipe* 表 DDL）
package recipe

import (
	"encoding/json"
	"fmt"
	"sort"
	"strconv"
	"strings"
	"time"
)

// ---------------- 状态常量 ----------------

const (
	// StatusDraft 草稿
	StatusDraft = 0
	// StatusPublished 已发布
	StatusPublished = 1
	// StatusArchived 已归档
	StatusArchived = 2
)

// 审批决策
const (
	// DecisionPending 待审批
	DecisionPending = 0
	// DecisionApproved 已通过
	DecisionApproved = 1
	// DecisionRejected 已驳回
	DecisionRejected = 2
)

// 执行状态
const (
	// ExecRunning 执行中
	ExecRunning = 0
	// ExecSucceeded 全部成功
	ExecSucceeded = 1
	// ExecPartialFailed 部分失败
	ExecPartialFailed = 2
	// ExecFailed 执行失败（整体中止）
	ExecFailed = 3
)

// ExecutionStatusName 返回执行状态的可读名称。
func ExecutionStatusName(status int) string {
	switch status {
	case ExecRunning:
		return "running"
	case ExecSucceeded:
		return "succeeded"
	case ExecPartialFailed:
		return "partial_failed"
	case ExecFailed:
		return "failed"
	default:
		return "unknown"
	}
}

// ApprovalDecisionState 返回审批决策的可读名称。
func ApprovalDecisionState(decision int) string {
	switch decision {
	case DecisionApproved:
		return "approved"
	case DecisionRejected:
		return "rejected"
	default:
		return "pending"
	}
}

// ---------------- 明细项 ----------------

// Item 配方明细项：一条“设备.点位 = 值”的下发指令。
type Item struct {
	// DeviceKey 设备标识（device_uuid 或 device_sn）
	DeviceKey string `json:"device_key"`
	// PointKey 点位标识（model_data_uuid）
	PointKey string `json:"point_key"`
	// DeviceName 设备名（冗余，便于列表展示）
	DeviceName string `json:"device_name,omitempty"`
	// DataName 点位名（冗余）
	DataName string `json:"data_name,omitempty"`
	// Value 期望值
	Value string `json:"value"`
	// Verify 是否回读校验
	Verify bool `json:"verify"`
	// Tolerance 回读允许偏差（绝对值），空表示按字符串相等比较
	Tolerance string `json:"tolerance,omitempty"`
}

// ItemKey 返回明细项唯一键。
func (i Item) ItemKey() string { return i.DeviceKey + "::" + i.PointKey }

// Item 列表排序：按设备键、点位键，保证哈希与导出稳定。
func sortItems(itemList []Item) {
	sort.SliceStable(itemList, func(count, currentCount int) bool {
		ka, kb := itemList[count].ItemKey(), itemList[currentCount].ItemKey()
		if ka == kb {
			return itemList[count].Value < itemList[currentCount].Value
		}
		return ka < kb
	})
}

// ---------------- 定义 ----------------

// Definition 配方定义（草稿态）。
type Definition struct {
	// RecipeUUID 配方唯一标识
	RecipeUUID string `json:"recipe_uuid"`
	// RecipeNo 配方编号（人工可读，项目内唯一）
	RecipeNo string `json:"recipe_no"`
	// ProjectUUID 所属项目
	ProjectUUID string `json:"project_uuid"`
	// Name 配方名
	Name string `json:"name"`
	// Description 描述
	Description string `json:"description,omitempty"`
	// RequireApproval 下发前是否需要审批
	RequireApproval bool `json:"require_approval"`
	// Items 明细项
	Items []Item `json:"items"`
}

// UnmarshalJSON 反序列化配方定义，容忍 items 为 null / 缺失，
// 并对 items 做去空与稳定排序，保证后续内容哈希可复现。
func (definition *Definition) UnmarshalJSON(payloadBuffer []byte) error {
	type rawDefinition Definition
	aux := &struct {
		Items []Item `json:"items"`
		*rawDefinition
	}{rawDefinition: (*rawDefinition)(definition)}
	if err := json.Unmarshal(payloadBuffer, aux); err != nil {
		return err
	}
	*definition = Definition(*aux.rawDefinition)
	kept := make([]Item, 0, len(aux.Items))
	for _, it := range aux.Items {
		if strings.TrimSpace(it.DeviceKey) == "" || strings.TrimSpace(it.PointKey) == "" {
			continue
		}
		it.DeviceKey = strings.TrimSpace(it.DeviceKey)
		it.PointKey = strings.TrimSpace(it.PointKey)
		kept = append(kept, it)
	}
	definition.Items = kept
	sortItems(definition.Items)
	return nil
}

// Normalize 归一化定义：裁剪空白、排序明细。
func (definition *Definition) Normalize() {
	definition.Name = strings.TrimSpace(definition.Name)
	definition.RecipeNo = strings.TrimSpace(definition.RecipeNo)
	kept := make([]Item, 0, len(definition.Items))
	for _, it := range definition.Items {
		if strings.TrimSpace(it.DeviceKey) == "" || strings.TrimSpace(it.PointKey) == "" {
			continue
		}
		kept = append(kept, it)
	}
	sortItems(kept)
	definition.Items = kept
}

// ---------------- 版本 ----------------

// Version 配方版本（已发布快照）。
type Version struct {
	// VersionUUID 版本唯一标识
	VersionUUID string `json:"version_uuid"`
	// RecipeUUID 所属配方
	RecipeUUID string `json:"recipe_uuid"`
	// Version 版本号（如 V1、V2）
	Version string `json:"version"`
	// StopOnError 出现失败项时是否中止后续下发
	StopOnError bool `json:"stop_on_error"`
	// Items 版本明细
	Items []Item `json:"items"`
	// PublishedBy 发布人
	PublishedBy string `json:"published_by,omitempty"`
	// PublishedAt 发布时间
	PublishedAt time.Time `json:"published_at"`
	// ContentHash 版本内容哈希
	ContentHash string `json:"content_hash,omitempty"`
}

// ---------------- 审批 ----------------

// Approval 审批记录。
type Approval struct {
	// ApprovalUUID 审批唯一标识
	ApprovalUUID string `json:"approval_uuid"`
	// RecipeUUID 配方
	RecipeUUID string `json:"recipe_uuid"`
	// VersionUUID 版本
	VersionUUID string `json:"version_uuid"`
	// Decision 决策
	Decision int `json:"decision"`
	// ApprovedBy 审批人
	ApprovedBy string `json:"approved_by,omitempty"`
	// Comment 审批意见
	Comment string `json:"comment,omitempty"`
	// ContentHash 审批时的内容哈希
	ContentHash string `json:"content_hash,omitempty"`
	// DecidedAt 决策时间
	DecidedAt time.Time `json:"decided_at"`
}

// DecisionName 返回决策可读名。
func (approval Approval) DecisionName() string { return ApprovalDecisionState(approval.Decision) }

// ---------------- 调度 ----------------

// Schedule 配方定时下发计划。
type Schedule struct {
	// ScheduleUUID 计划唯一标识
	ScheduleUUID string `json:"schedule_uuid"`
	// RecipeUUID 配方
	RecipeUUID string `json:"recipe_uuid"`
	// ProjectUUID 项目
	ProjectUUID string `json:"project_uuid"`
	// Name 计划名
	Name string `json:"name,omitempty"`
	// CronExpression cron 表达式
	CronExpression string `json:"cron_expression"`
	// BatchNo 批次号
	BatchNo string `json:"batch_no,omitempty"`
	// Enabled 是否启用
	Enabled bool `json:"enabled"`
	// LastRunAt 最近执行时间
	LastRunAt time.Time `json:"last_run_at"`
	// CreatedBy 创建人
	CreatedBy string `json:"created_by,omitempty"`
}

// ---------------- 执行 ----------------

// Result 单条明细的执行结果。
type Result struct {
	// Index 明细序号
	Index int `json:"index"`
	// DeviceKey 设备标识
	DeviceKey string `json:"device_key"`
	// PointKey 点位标识
	PointKey string `json:"point_key"`
	// ExpectedValue 期望值
	ExpectedValue string `json:"expected_value"`
	// ActualValue 回读实际值
	ActualValue string `json:"actual_value,omitempty"`
	// Verified 回读校验是否通过
	Verified bool `json:"verified"`
	// Success 是否成功
	Success bool `json:"success"`
	// Attempts 尝试次数
	Attempts int `json:"attempts"`
	// ErrorMessage 失败原因
	ErrorMessage string `json:"error_message,omitempty"`
}

// Execution 一次下发执行记录。
type Execution struct {
	// ExecutionUUID 执行唯一标识
	ExecutionUUID string `json:"execution_uuid"`
	// RecipeUUID 配方
	RecipeUUID string `json:"recipe_uuid"`
	// VersionUUID 版本
	VersionUUID string `json:"version_uuid"`
	// ProjectUUID 项目
	ProjectUUID string `json:"project_uuid"`
	// Status 执行状态
	Status int `json:"status"`
	// Total 总条数
	Total int `json:"total"`
	// Succeeded 成功数
	Succeeded int `json:"succeeded"`
	// Failed 失败数
	Failed int `json:"failed"`
	// ErrorMessage 整体错误信息
	ErrorMessage string `json:"error_message,omitempty"`
	// StartedAt 开始时间
	StartedAt time.Time `json:"started_at"`
	// FinishedAt 结束时间
	FinishedAt time.Time `json:"finished_at"`
	// TriggeredBy 触发来源（manual/schedule）
	TriggeredBy string `json:"triggered_by,omitempty"`
	// BatchNo 批次号
	BatchNo string `json:"batch_no,omitempty"`
	// PrevHash 链上前一执行的哈希
	PrevHash string `json:"prev_hash,omitempty"`
	// Hash 本执行的哈希（审计链）
	Hash string `json:"hash,omitempty"`
	// StopOnError 失败即停
	StopOnError bool `json:"stop_on_error"`
}

// StatusName 返回执行状态可读名。
func (execution Execution) StatusName() string { return ExecutionStatusName(execution.Status) }

// ---------------- 校验 ----------------

// ValidateDefinition 校验配方定义合法性。
func ValidateDefinition(definition *Definition) error {
	if definition == nil {
		return fmt.Errorf("recipe: 定义为空")
	}
	if strings.TrimSpace(definition.ProjectUUID) == "" {
		return fmt.Errorf("recipe: project_uuid 不能为空")
	}
	if strings.TrimSpace(definition.Name) == "" {
		return fmt.Errorf("recipe: name 不能为空")
	}
	if len(definition.Items) == 0 {
		return fmt.Errorf("recipe: 明细项不能为空")
	}
	seen := make(map[string]bool, len(definition.Items))
	for i, it := range definition.Items {
		if strings.TrimSpace(it.DeviceKey) == "" || strings.TrimSpace(it.PointKey) == "" {
			return fmt.Errorf("recipe: 第 %d 项 device_key/point_key 不完整", i+1)
		}
		definitionValue := it.ItemKey()
		if seen[definitionValue] {
			return fmt.Errorf("recipe: 明细项重复: %s", definitionValue)
		}
		seen[definitionValue] = true
		if it.Tolerance != "" {
			if _, err := strconv.ParseFloat(strings.TrimSpace(it.Tolerance), 64); err != nil {
				return fmt.Errorf("recipe: 第 %d 项 tolerance 非法: %s", i+1, it.Tolerance)
			}
		}
	}
	return nil
}

// ValidateDraft 校验草稿（在定义校验基础上补充编号规则）。
func ValidateDraft(definition *Definition) error {
	if err := ValidateDefinition(definition); err != nil {
		return err
	}
	no := strings.TrimSpace(definition.RecipeNo)
	if no == "" {
		return fmt.Errorf("recipe: recipe_no 不能为空")
	}
	if len(no) > 100 {
		return fmt.Errorf("recipe: recipe_no 长度不能超过 100")
	}
	return nil
}

// ValidateSchedule 校验调度计划。
func ValidateSchedule(schedule *Schedule) error {
	if schedule == nil {
		return fmt.Errorf("recipe: 调度计划为空")
	}
	if strings.TrimSpace(schedule.RecipeUUID) == "" {
		return fmt.Errorf("recipe: recipe_uuid 不能为空")
	}
	if strings.TrimSpace(schedule.ProjectUUID) == "" {
		return fmt.Errorf("recipe: project_uuid 不能为空")
	}
	if _, err := ParseCron(schedule.CronExpression); err != nil {
		return err
	}
	return nil
}
