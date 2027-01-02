// Package recipe —— FcxWeb 逆向还原（GormRepository.go）。
// 数据配方持久化：基于 GORM / SQLite 的配方、版本、审批、调度、执行仓储。
//
// 依据: legacy/analysis/symbols.json（*GormRepository 方法集）、legacy/analysis/schema.sql（data_recipe* 表）
package recipe

import (
	"errors"
	"fmt"
	"strings"
	"time"

	"fcxweb/backend/internal/models"

	opsrepo "fcxweb/backend/internal/repository/ops"
	"gorm.io/gorm"
)

// ErrNotFound 记录不存在。
var ErrNotFound = errors.New("recipe: 记录不存在")

// GormRepository 数据配方仓储。零值可用（惰性取全局 DB）。
type GormRepository struct{}

// NewRepository 创建仓储实例。
func NewRepository() *GormRepository { return &GormRepository{} }

// db 返回可用的 GORM 句柄。
func (gormRepository *GormRepository) db() *gorm.DB { return models.DB }

// ---------------- 配方 ----------------

// Create 新建配方（草稿态）。返回新建的配方模型。
func (gormRepository *GormRepository) Create(definition *Definition) (*models.DataRecipe, error) {
	if err := ValidateDraft(definition); err != nil {
		return nil, err
	}
	db := gormRepository.db()
	if strings.TrimSpace(definition.RecipeUUID) == "" {
		definition.RecipeUUID = opsrepo.RandString(24)
	}
	definition.Normalize()
	dataRecipe := &models.DataRecipe{
		RecipeUuid:       definition.RecipeUUID,
		ProjectUuid:      definition.ProjectUUID,
		Name:             definition.Name,
		Description:      definition.Description,
		Status:           StatusDraft,
		PublishedVersion: "",
		DraftJson:        string(mustMarshal(definition)),
		RequireApproval:  definition.RequireApproval,
		ApprovalStatus:   DecisionPending,
		RecipeNo:         normalizeRecipeHeader(definition.RecipeNo),
	}
	if err := db.Select("*").Create(dataRecipe).Error; err != nil {
		return nil, err
	}
	return dataRecipe, nil
}

// Get 按 recipe_uuid 取配方。
func (gormRepository *GormRepository) Get(recipeUUID string) (*models.DataRecipe, error) {
	var dataRecipe models.DataRecipe
	err := gormRepository.db().Where("recipe_uuid = ?", recipeUUID).First(&dataRecipe).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, ErrNotFound
		}
		return nil, err
	}
	return &dataRecipe, nil
}

// GetByNo 按 recipe_no 取配方。
func (gormRepository *GormRepository) GetByNo(recipeNo string) (*models.DataRecipe, error) {
	var dataRecipe models.DataRecipe
	err := gormRepository.db().Where("recipe_no = ?", normalizeRecipeHeader(recipeNo)).First(&dataRecipe).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, ErrNotFound
		}
		return nil, err
	}
	return &dataRecipe, nil
}

// RecipeNoExists 判断配方编号是否已被占用（excludeUUID 可为空）。
func (gormRepository *GormRepository) RecipeNoExists(recipeNo, excludeUUID string) bool {
	tx := gormRepository.db().Model(&models.DataRecipe{}).
		Where("recipe_no = ?", normalizeRecipeHeader(recipeNo))
	if excludeUUID != "" {
		tx = tx.Where("recipe_uuid <> ?", excludeUUID)
	}
	var count int64
	if err := tx.Count(&count).Error; err != nil {
		return false
	}
	return count > 0
}

// List 分页列出配方。page/size 为 0 时不分页。
func (gormRepository *GormRepository) List(projectUUID string, page, size int) ([]*models.DataRecipe, int64, error) {
	tx := gormRepository.db().Model(&models.DataRecipe{})
	if projectUUID != "" {
		tx = tx.Where("project_uuid = ?", projectUUID)
	}
	var total int64
	if err := tx.Count(&total).Error; err != nil {
		return nil, 0, err
	}
	var dataRecipeList []*models.DataRecipe
	if err := tx.Order("id DESC").Scopes(paginate(page, size)).Find(&dataRecipeList).Error; err != nil {
		return nil, 0, err
	}
	return dataRecipeList, total, nil
}

// paginate GORM 分页 scope。
func paginate(page, size int) func(*gorm.DB) *gorm.DB {
	return func(db *gorm.DB) *gorm.DB {
		if page <= 0 || size <= 0 {
			return db
		}
		return db.Offset((page - 1) * size).Limit(size)
	}
}

// Delete 删除配方及其版本、审批、调度记录（事务内执行）。
func (gormRepository *GormRepository) Delete(recipeUUID string) error {
	return gormRepository.db().Transaction(func(tx *gorm.DB) error {
		var dataRecipe models.DataRecipe
		if err := tx.Where("recipe_uuid = ?", recipeUUID).First(&dataRecipe).Error; err != nil {
			if errors.Is(err, gorm.ErrRecordNotFound) {
				return ErrNotFound
			}
			return err
		}
		if err := tx.Where("recipe_uuid = ?", recipeUUID).Delete(&models.DataRecipeVersion{}).Error; err != nil {
			return err
		}
		if err := tx.Where("recipe_uuid = ?", recipeUUID).Delete(&models.DataRecipeApproval{}).Error; err != nil {
			return err
		}
		if err := tx.Where("recipe_uuid = ?", recipeUUID).Delete(&models.DataRecipeSchedule{}).Error; err != nil {
			return err
		}
		return tx.Delete(&models.DataRecipe{}, dataRecipe.ID).Error
	})
}

// SaveDraft 保存草稿内容（覆盖 draft_json，不改发布态）。
func (gormRepository *GormRepository) SaveDraft(definition *Definition) error {
	if err := ValidateDefinition(definition); err != nil {
		return err
	}
	definition.Normalize()
	draftResult := gormRepository.db().Model(&models.DataRecipe{}).
		Where("recipe_uuid = ?", definition.RecipeUUID).
		Updates(map[string]interface{}{
			"name":             definition.Name,
			"description":      definition.Description,
			"draft_json":       string(mustMarshal(definition)),
			"require_approval": definition.RequireApproval,
			"recipe_no":        normalizeRecipeHeader(definition.RecipeNo),
		})
	if draftResult.Error != nil {
		return draftResult.Error
	}
	if draftResult.RowsAffected == 0 {
		return ErrNotFound
	}
	return nil
}

// ---------------- 版本 ----------------

// Versions 列出配方的全部版本（按版本创建顺序）。
func (gormRepository *GormRepository) Versions(recipeUUID string) ([]*models.DataRecipeVersion, error) {
	var dataRecipeVersionList []*models.DataRecipeVersion
	err := gormRepository.db().Where("recipe_uuid = ?", recipeUUID).Order("id ASC").Find(&dataRecipeVersionList).Error
	return dataRecipeVersionList, err
}

// GetVersion 按 version_uuid 取版本。
func (gormRepository *GormRepository) GetVersion(versionUUID string) (*models.DataRecipeVersion, error) {
	var dataRecipeVersion models.DataRecipeVersion
	err := gormRepository.db().Where("version_uuid = ?", versionUUID).First(&dataRecipeVersion).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, ErrNotFound
		}
		return nil, err
	}
	return &dataRecipeVersion, nil
}

// VersionExists 判断版本号在配方内是否已存在。
func (gormRepository *GormRepository) VersionExists(recipeUUID, version string) bool {
	var count int64
	if err := gormRepository.db().Model(&models.DataRecipeVersion{}).
		Where("recipe_uuid = ? AND version = ?", recipeUUID, version).Count(&count).Error; err != nil {
		return false
	}
	return count > 0
}

// Publish 发布版本：写入 data_recipe_version 并将配方置为已发布。
// 需要审批的配方须已存在通过审批且内容哈希一致的记录，否则拒绝发布。
func (gormRepository *GormRepository) Publish(recipeUUID, version string, stopOnError bool, itemList []Item, publishedBy string) (*models.DataRecipeVersion, error) {
	if strings.TrimSpace(version) == "" {
		return nil, errors.New("recipe: 版本号不能为空")
	}
	var recipe models.DataRecipe
	if err := gormRepository.db().Where("recipe_uuid = ?", recipeUUID).First(&recipe).Error; err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, ErrNotFound
		}
		return nil, err
	}
	if gormRepository.VersionExists(recipeUUID, version) {
		return nil, fmt.Errorf("recipe: 版本 %s 已存在", version)
	}
	sortItems(itemList)
	hash := VersionContentHash(itemList)

	dataRecipeVersion := &models.DataRecipeVersion{
		VersionUuid: opsrepo.RandString(24),
		RecipeUuid:  recipeUUID,
		ProjectUuid: recipe.ProjectUuid,
		Version:     version,
		StopOnError: stopOnError,
		ItemsJson:   string(mustMarshal(itemList)),
		PublishedBy: publishedBy,
		PublishedAt: time.Now(),
	}

	err := gormRepository.db().Transaction(func(tx *gorm.DB) error {
		if recipe.RequireApproval {
			var ap models.DataRecipeApproval
			if err := tx.Where("recipe_uuid = ? AND decision = ? AND content_hash = ?",
				recipeUUID, DecisionApproved, hash).First(&ap).Error; err != nil {
				if errors.Is(err, gorm.ErrRecordNotFound) {
					return errors.New("recipe: 该配方需审批通过后方可发布")
				}
				return err
			}
		}
		if err := tx.Create(dataRecipeVersion).Error; err != nil {
			return err
		}
		return tx.Model(&models.DataRecipe{}).Where("recipe_uuid = ?", recipeUUID).
			Updates(map[string]interface{}{
				"status":                 StatusPublished,
				"published_version":      version,
				"published_version_uuid": dataRecipeVersion.VersionUuid,
			}).Error
	})
	if err != nil {
		return nil, err
	}
	return dataRecipeVersion, nil
}

// Rollback 回滚配方到指定历史版本（以该版本内容生成新版本指针）。
func (gormRepository *GormRepository) Rollback(recipeUUID, targetVersionUUID string) (*models.DataRecipeVersion, error) {
	target, err := gormRepository.GetVersion(targetVersionUUID)
	if err != nil {
		return nil, err
	}
	if target.RecipeUuid != recipeUUID {
		return nil, errors.New("recipe: 目标版本不属于该配方")
	}
	if err := gormRepository.db().Model(&models.DataRecipe{}).Where("recipe_uuid = ?", recipeUUID).
		Updates(map[string]interface{}{
			"status":                 StatusPublished,
			"published_version":      target.Version,
			"published_version_uuid": target.VersionUuid,
		}).Error; err != nil {
		return nil, err
	}
	return target, nil
}

// Published 返回配方当前已发布版本，未发布返回 nil。
func (gormRepository *GormRepository) Published(recipeUUID string) (*models.DataRecipeVersion, error) {
	var dataRecipe models.DataRecipe
	if err := gormRepository.db().Where("recipe_uuid = ?", recipeUUID).First(&dataRecipe).Error; err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, ErrNotFound
		}
		return nil, err
	}
	if strings.TrimSpace(dataRecipe.PublishedVersionUuid) == "" {
		return nil, nil
	}
	return gormRepository.GetVersion(dataRecipe.PublishedVersionUuid)
}

// ---------------- 审批 ----------------

// Approvals 列出配方的审批记录。
func (gormRepository *GormRepository) Approvals(recipeUUID string) ([]*models.DataRecipeApproval, error) {
	var dataRecipeApprovalList []*models.DataRecipeApproval
	err := gormRepository.db().Where("recipe_uuid = ?", recipeUUID).Order("id DESC").Find(&dataRecipeApprovalList).Error
	return dataRecipeApprovalList, err
}

// Approve 提交审批决策（通过/驳回），并同步配方审批状态。
func (gormRepository *GormRepository) Approve(recipeUUID, versionUUID string, decision int, approvedBy, comment, contentHash string) (*models.DataRecipeApproval, error) {
	if decision != DecisionApproved && decision != DecisionRejected {
		return nil, fmt.Errorf("recipe: 非法审批决策 %d", decision)
	}
	var recipe models.DataRecipe
	if err := gormRepository.db().Where("recipe_uuid = ?", recipeUUID).First(&recipe).Error; err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, ErrNotFound
		}
		return nil, err
	}
	dataRecipeApproval := &models.DataRecipeApproval{
		ApprovalUuid: opsrepo.RandString(24),
		RecipeUuid:   recipeUUID,
		VersionUuid:  versionUUID,
		ProjectUuid:  recipe.ProjectUuid,
		Decision:     decision,
		ApprovedBy:   approvedBy,
		Comment:      comment,
		ContentHash:  contentHash,
		DecidedAt:    time.Now(),
	}
	status := DecisionPending
	switch decision {
	case DecisionApproved:
		status = DecisionApproved
	case DecisionRejected:
		status = DecisionRejected
	}
	err := gormRepository.db().Transaction(func(tx *gorm.DB) error {
		if err := tx.Create(dataRecipeApproval).Error; err != nil {
			return err
		}
		return tx.Model(&models.DataRecipe{}).Where("recipe_uuid = ?", recipeUUID).
			Update("approval_status", status).Error
	})
	if err != nil {
		return nil, err
	}
	return dataRecipeApproval, nil
}

// ---------------- 调度 ----------------

// ListSchedules 列出配方的调度计划；recipeUUID 为空时列出项目下全部。
func (gormRepository *GormRepository) ListSchedules(projectUUID, recipeUUID string) ([]*models.DataRecipeSchedule, error) {
	tx := gormRepository.db().Model(&models.DataRecipeSchedule{})
	if projectUUID != "" {
		tx = tx.Where("project_uuid = ?", projectUUID)
	}
	if recipeUUID != "" {
		tx = tx.Where("recipe_uuid = ?", recipeUUID)
	}
	var dataRecipeScheduleList []*models.DataRecipeSchedule
	err := tx.Order("id ASC").Find(&dataRecipeScheduleList).Error
	return dataRecipeScheduleList, err
}

// GetSchedule 按 schedule_uuid 取调度计划。
func (gormRepository *GormRepository) GetSchedule(scheduleUUID string) (*models.DataRecipeSchedule, error) {
	var dataRecipeSchedule models.DataRecipeSchedule
	err := gormRepository.db().Where("schedule_uuid = ?", scheduleUUID).First(&dataRecipeSchedule).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, ErrNotFound
		}
		return nil, err
	}
	return &dataRecipeSchedule, nil
}

// CreateSchedule 新建调度计划。
func (gormRepository *GormRepository) CreateSchedule(schedule *Schedule) (*models.DataRecipeSchedule, error) {
	if err := ValidateSchedule(schedule); err != nil {
		return nil, err
	}
	dataRecipeSchedule := &models.DataRecipeSchedule{
		ScheduleUuid:   opsrepo.RandString(24),
		RecipeUuid:     schedule.RecipeUUID,
		ProjectUuid:    schedule.ProjectUUID,
		Name:           schedule.Name,
		CronExpression: strings.TrimSpace(schedule.CronExpression),
		BatchNo:        schedule.BatchNo,
		Enabled:        schedule.Enabled,
		CreatedBy:      schedule.CreatedBy,
	}
	if err := gormRepository.db().Create(dataRecipeSchedule).Error; err != nil {
		return nil, err
	}
	return dataRecipeSchedule, nil
}

// UpdateSchedule 更新调度计划（cron/名称/批次/启用态）。
func (gormRepository *GormRepository) UpdateSchedule(scheduleUUID string, itemName, cronExpr, batchNo string, enabled *bool) error {
	updates := map[string]interface{}{}
	if strings.TrimSpace(itemName) != "" {
		updates["name"] = itemName
	}
	if strings.TrimSpace(cronExpr) != "" {
		if _, err := ParseCron(cronExpr); err != nil {
			return err
		}
		updates["cron_expression"] = strings.TrimSpace(cronExpr)
	}
	if strings.TrimSpace(batchNo) != "" {
		updates["batch_no"] = batchNo
	}
	if enabled != nil {
		updates["enabled"] = *enabled
	}
	if len(updates) == 0 {
		return nil
	}
	scheduleResult := gormRepository.db().Model(&models.DataRecipeSchedule{}).Where("schedule_uuid = ?", scheduleUUID).Updates(updates)
	if scheduleResult.Error != nil {
		return scheduleResult.Error
	}
	if scheduleResult.RowsAffected == 0 {
		return ErrNotFound
	}
	return nil
}

// DeleteSchedule 删除调度计划。
func (gormRepository *GormRepository) DeleteSchedule(scheduleUUID string) error {
	scheduleResult := gormRepository.db().Where("schedule_uuid = ?", scheduleUUID).Delete(&models.DataRecipeSchedule{})
	if scheduleResult.Error != nil {
		return scheduleResult.Error
	}
	if scheduleResult.RowsAffected == 0 {
		return ErrNotFound
	}
	return nil
}

// MarkScheduleRun 标记调度计划最近执行时间。
func (gormRepository *GormRepository) MarkScheduleRun(scheduleUUID string, at time.Time) error {
	scheduleResult := gormRepository.db().Model(&models.DataRecipeSchedule{}).Where("schedule_uuid = ?", scheduleUUID).
		Update("last_run_at", at)
	if scheduleResult.Error != nil {
		return scheduleResult.Error
	}
	if scheduleResult.RowsAffected == 0 {
		return ErrNotFound
	}
	return nil
}

// ---------------- 执行 ----------------

// CreateExecution 创建执行记录，并接续审计链（prev_hash 取上一次执行哈希）。
func (gormRepository *GormRepository) CreateExecution(execution *Execution) (*models.DataRecipeExecution, error) {
	if strings.TrimSpace(execution.RecipeUUID) == "" || strings.TrimSpace(execution.VersionUUID) == "" {
		return nil, errors.New("recipe: recipe_uuid/version_uuid 不能为空")
	}
	if strings.TrimSpace(execution.ExecutionUUID) == "" {
		execution.ExecutionUUID = opsrepo.RandString(24)
	}
	prev, err := gormRepository.LastExecutionHash(execution.RecipeUUID)
	if err != nil {
		return nil, err
	}
	if prev == "" {
		prev = GenesisHash
	}
	execution.PrevHash = prev
	startedAt := execution.StartedAt
	if startedAt.IsZero() {
		startedAt = time.Now()
	}
	execution.StartedAt = startedAt
	execution.Hash = ComputeHash(ExecutionHashInput(*execution))
	dataRecipeExecution := &models.DataRecipeExecution{
		ExecutionUuid: execution.ExecutionUUID,
		RecipeUuid:    execution.RecipeUUID,
		VersionUuid:   execution.VersionUUID,
		ProjectUuid:   execution.ProjectUUID,
		Status:        ExecRunning,
		Total:         execution.Total,
		Succeeded:     execution.Succeeded,
		Failed:        execution.Failed,
		StartedAt:     startedAt,
		TriggeredBy:   execution.TriggeredBy,
		BatchNo:       execution.BatchNo,
		PrevHash:      execution.PrevHash,
		Hash:          execution.Hash,
	}
	if err := gormRepository.db().Create(dataRecipeExecution).Error; err != nil {
		return nil, err
	}
	return dataRecipeExecution, nil
}

// GetExecution 按 execution_uuid 取执行记录。
func (gormRepository *GormRepository) GetExecution(executionUUID string) (*models.DataRecipeExecution, error) {
	var dataRecipeExecution models.DataRecipeExecution
	err := gormRepository.db().Where("execution_uuid = ?", executionUUID).First(&dataRecipeExecution).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, ErrNotFound
		}
		return nil, err
	}
	return &dataRecipeExecution, nil
}

// ListExecutions 列出配方的执行记录（最近优先）。
func (gormRepository *GormRepository) ListExecutions(recipeUUID string, limit int) ([]*models.DataRecipeExecution, error) {
	tx := gormRepository.db().Model(&models.DataRecipeExecution{}).Where("recipe_uuid = ?", recipeUUID).Order("id DESC")
	if limit > 0 {
		tx = tx.Limit(limit)
	}
	var dataRecipeExecutionList []*models.DataRecipeExecution
	err := tx.Find(&dataRecipeExecutionList).Error
	return dataRecipeExecutionList, err
}

// AddExecutionResult 追加一条执行明细结果，并累计执行记录的成败计数。
func (gormRepository *GormRepository) AddExecutionResult(executionUUID string, resultResult Result) error {
	executionItem := &models.DataRecipeExecutionItem{
		ExecutionUuid: executionUUID,
		ItemIndex:     resultResult.Index,
		DeviceKey:     resultResult.DeviceKey,
		PointKey:      resultResult.PointKey,
		Value:         resultResult.ExpectedValue,
		ActualValue:   resultResult.ActualValue,
		Verified:      resultResult.Verified,
		Success:       resultResult.Success,
		Attempts:      resultResult.Attempts,
		ErrorMessage:  resultResult.ErrorMessage,
	}
	return gormRepository.db().Transaction(func(tx *gorm.DB) error {
		if err := tx.Create(executionItem).Error; err != nil {
			return err
		}
		update := map[string]interface{}{}
		if resultResult.Success {
			update["succeeded"] = gorm.Expr("succeeded + 1")
		} else {
			update["failed"] = gorm.Expr("failed + 1")
		}
		if resultResult.ErrorMessage != "" {
			update["error_message"] = resultResult.ErrorMessage
		}
		return tx.Model(&models.DataRecipeExecution{}).
			Where("execution_uuid = ?", executionUUID).Updates(update).Error
	})
}

// FinishExecution 结束执行：写入终态、完成时间并基于最终状态重算哈希。
func (gormRepository *GormRepository) FinishExecution(executionUUID string, status int, errMsg string) error {
	now := time.Now()
	return gormRepository.db().Transaction(func(tx *gorm.DB) error {
		var record models.DataRecipeExecution
		if err := tx.Where("execution_uuid = ?", executionUUID).First(&record).Error; err != nil {
			return err
		}
		record.Status = status
		record.ErrorMessage = errMsg
		record.FinishedAt = now
		execution := executionFromModel(&record)
		record.Hash = ComputeHash(ExecutionHashInput(*execution))
		return tx.Model(&models.DataRecipeExecution{}).
			Where("execution_uuid = ?", executionUUID).
			Updates(map[string]interface{}{
				"status":        status,
				"error_message": errMsg,
				"finished_at":   now,
				"hash":          record.Hash,
			}).Error
	})
}

// HasRunningExecution 判断配方是否有正在执行的记录。
func (gormRepository *GormRepository) HasRunningExecution(recipeUUID string) bool {
	var count int64
	if err := gormRepository.db().Model(&models.DataRecipeExecution{}).
		Where("recipe_uuid = ? AND status = ?", recipeUUID, ExecRunning).Count(&count).Error; err != nil {
		return false
	}
	return count > 0
}

// LastExecutionHash 返回配方最近一次执行的哈希（审计链前驱），无记录返回空串。
func (gormRepository *GormRepository) LastExecutionHash(recipeUUID string) (string, error) {
	var dataRecipeExecution models.DataRecipeExecution
	err := gormRepository.db().Where("recipe_uuid = ?", recipeUUID).Order("id DESC").First(&dataRecipeExecution).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return GenesisHash, nil
		}
		return "", err
	}
	return dataRecipeExecution.Hash, nil
}

// LastHashGlobal 返回全库最近一次执行哈希（跨配方审计链起点）。
func (gormRepository *GormRepository) LastHashGlobal() (string, error) {
	var dataRecipeExecution models.DataRecipeExecution
	err := gormRepository.db().Order("id DESC").First(&dataRecipeExecution).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return "", nil
		}
		return "", err
	}
	return dataRecipeExecution.Hash, nil
}
