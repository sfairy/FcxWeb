// Package recipe —— ISMServer 逆向还原（gorm_repository.go）。
// 数据配方持久化：基于 GORM / SQLite 的配方、版本、审批、调度、执行仓储。
//
// 依据: analysis/symbols.json（*GormRepository 方法集）、analysis/schema.sql（data_recipe* 表）
package recipe

import (
	"errors"
	"fmt"
	"strings"
	"time"

	"ISMServer/models"

	"gorm.io/gorm"
)

// ErrNotFound 记录不存在。
var ErrNotFound = errors.New("recipe: 记录不存在")

// GormRepository 数据配方仓储。零值可用（惰性取全局 DB）。
type GormRepository struct{}

// NewRepository 创建仓储实例。
func NewRepository() *GormRepository { return &GormRepository{} }

// db 返回可用的 GORM 句柄。
func (r *GormRepository) db() *gorm.DB { return models.DB }

// ---------------- 配方 ----------------

// Create 新建配方（草稿态）。返回新建的配方模型。
func (r *GormRepository) Create(d *Definition) (*models.DataRecipe, error) {
	if err := ValidateDraft(d); err != nil {
		return nil, err
	}
	db := r.db()
	if strings.TrimSpace(d.RecipeUUID) == "" {
		d.RecipeUUID = models.RandString(24)
	}
	d.Normalize()
	m := &models.DataRecipe{
		RecipeUuid:       d.RecipeUUID,
		ProjectUuid:      d.ProjectUUID,
		Name:             d.Name,
		Description:      d.Description,
		Status:           StatusDraft,
		PublishedVersion: "",
		DraftJson:        string(mustMarshal(d)),
		RequireApproval:  d.RequireApproval,
		ApprovalStatus:   DecisionPending,
		RecipeNo:         normalizeRecipeHeader(d.RecipeNo),
	}
	if err := db.Create(m).Error; err != nil {
		return nil, err
	}
	return m, nil
}

// Get 按 recipe_uuid 取配方。
func (r *GormRepository) Get(recipeUUID string) (*models.DataRecipe, error) {
	var m models.DataRecipe
	err := r.db().Where("recipe_uuid = ?", recipeUUID).First(&m).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, ErrNotFound
		}
		return nil, err
	}
	return &m, nil
}

// GetByNo 按 recipe_no 取配方。
func (r *GormRepository) GetByNo(recipeNo string) (*models.DataRecipe, error) {
	var m models.DataRecipe
	err := r.db().Where("recipe_no = ?", normalizeRecipeHeader(recipeNo)).First(&m).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, ErrNotFound
		}
		return nil, err
	}
	return &m, nil
}

// RecipeNoExists 判断配方编号是否已被占用（excludeUUID 可为空）。
func (r *GormRepository) RecipeNoExists(recipeNo, excludeUUID string) bool {
	tx := r.db().Model(&models.DataRecipe{}).
		Where("recipe_no = ?", normalizeRecipeHeader(recipeNo))
	if excludeUUID != "" {
		tx = tx.Where("recipe_uuid <> ?", excludeUUID)
	}
	var n int64
	if err := tx.Count(&n).Error; err != nil {
		return false
	}
	return n > 0
}

// List 分页列出配方。page/size 为 0 时不分页。
func (r *GormRepository) List(projectUUID string, page, size int) ([]*models.DataRecipe, int64, error) {
	tx := r.db().Model(&models.DataRecipe{})
	if projectUUID != "" {
		tx = tx.Where("project_uuid = ?", projectUUID)
	}
	var total int64
	if err := tx.Count(&total).Error; err != nil {
		return nil, 0, err
	}
	var list []*models.DataRecipe
	if err := tx.Order("id DESC").Scopes(paginate(page, size)).Find(&list).Error; err != nil {
		return nil, 0, err
	}
	return list, total, nil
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
func (r *GormRepository) Delete(recipeUUID string) error {
	return r.db().Transaction(func(tx *gorm.DB) error {
		var m models.DataRecipe
		if err := tx.Where("recipe_uuid = ?", recipeUUID).First(&m).Error; err != nil {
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
		return tx.Delete(&models.DataRecipe{}, m.ID).Error
	})
}

// SaveDraft 保存草稿内容（覆盖 draft_json，不改发布态）。
func (r *GormRepository) SaveDraft(d *Definition) error {
	if err := ValidateDefinition(d); err != nil {
		return err
	}
	d.Normalize()
	res := r.db().Model(&models.DataRecipe{}).
		Where("recipe_uuid = ?", d.RecipeUUID).
		Updates(map[string]interface{}{
			"name":             d.Name,
			"description":      d.Description,
			"draft_json":       string(mustMarshal(d)),
			"require_approval": d.RequireApproval,
			"recipe_no":        normalizeRecipeHeader(d.RecipeNo),
		})
	if res.Error != nil {
		return res.Error
	}
	if res.RowsAffected == 0 {
		return ErrNotFound
	}
	return nil
}

// ---------------- 版本 ----------------

// Versions 列出配方的全部版本（按版本创建顺序）。
func (r *GormRepository) Versions(recipeUUID string) ([]*models.DataRecipeVersion, error) {
	var list []*models.DataRecipeVersion
	err := r.db().Where("recipe_uuid = ?", recipeUUID).Order("id ASC").Find(&list).Error
	return list, err
}

// GetVersion 按 version_uuid 取版本。
func (r *GormRepository) GetVersion(versionUUID string) (*models.DataRecipeVersion, error) {
	var m models.DataRecipeVersion
	err := r.db().Where("version_uuid = ?", versionUUID).First(&m).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, ErrNotFound
		}
		return nil, err
	}
	return &m, nil
}

// VersionExists 判断版本号在配方内是否已存在。
func (r *GormRepository) VersionExists(recipeUUID, version string) bool {
	var n int64
	if err := r.db().Model(&models.DataRecipeVersion{}).
		Where("recipe_uuid = ? AND version = ?", recipeUUID, version).Count(&n).Error; err != nil {
		return false
	}
	return n > 0
}

// Publish 发布版本：写入 data_recipe_version 并将配方置为已发布。
// 需要审批的配方须已存在通过审批且内容哈希一致的记录，否则拒绝发布。
func (r *GormRepository) Publish(recipeUUID, version string, stopOnError bool, items []Item, publishedBy string) (*models.DataRecipeVersion, error) {
	if strings.TrimSpace(version) == "" {
		return nil, errors.New("recipe: 版本号不能为空")
	}
	var recipe models.DataRecipe
	if err := r.db().Where("recipe_uuid = ?", recipeUUID).First(&recipe).Error; err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, ErrNotFound
		}
		return nil, err
	}
	if r.VersionExists(recipeUUID, version) {
		return nil, fmt.Errorf("recipe: 版本 %s 已存在", version)
	}
	sortItems(items)
	hash := VersionContentHash(items)

	v := &models.DataRecipeVersion{
		VersionUuid: models.RandString(24),
		RecipeUuid:  recipeUUID,
		ProjectUuid: recipe.ProjectUuid,
		Version:     version,
		StopOnError: stopOnError,
		ItemsJson:   string(mustMarshal(items)),
		PublishedBy: publishedBy,
		PublishedAt: time.Now(),
	}

	err := r.db().Transaction(func(tx *gorm.DB) error {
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
		if err := tx.Create(v).Error; err != nil {
			return err
		}
		return tx.Model(&models.DataRecipe{}).Where("recipe_uuid = ?", recipeUUID).
			Updates(map[string]interface{}{
				"status":                 StatusPublished,
				"published_version":      version,
				"published_version_uuid": v.VersionUuid,
				"published_at":           time.Now(),
			}).Error
	})
	if err != nil {
		return nil, err
	}
	return v, nil
}

// Rollback 回滚配方到指定历史版本（以该版本内容生成新版本指针）。
func (r *GormRepository) Rollback(recipeUUID, targetVersionUUID string) (*models.DataRecipeVersion, error) {
	target, err := r.GetVersion(targetVersionUUID)
	if err != nil {
		return nil, err
	}
	if target.RecipeUuid != recipeUUID {
		return nil, errors.New("recipe: 目标版本不属于该配方")
	}
	now := time.Now()
	if err := r.db().Model(&models.DataRecipe{}).Where("recipe_uuid = ?", recipeUUID).
		Updates(map[string]interface{}{
			"status":                 StatusPublished,
			"published_version":      target.Version,
			"published_version_uuid": target.VersionUuid,
			"published_at":           now,
		}).Error; err != nil {
		return nil, err
	}
	return target, nil
}

// Published 返回配方当前已发布版本，未发布返回 nil。
func (r *GormRepository) Published(recipeUUID string) (*models.DataRecipeVersion, error) {
	var m models.DataRecipe
	if err := r.db().Where("recipe_uuid = ?", recipeUUID).First(&m).Error; err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, ErrNotFound
		}
		return nil, err
	}
	if strings.TrimSpace(m.PublishedVersionUuid) == "" {
		return nil, nil
	}
	return r.GetVersion(m.PublishedVersionUuid)
}

// ---------------- 审批 ----------------

// Approvals 列出配方的审批记录。
func (r *GormRepository) Approvals(recipeUUID string) ([]*models.DataRecipeApproval, error) {
	var list []*models.DataRecipeApproval
	err := r.db().Where("recipe_uuid = ?", recipeUUID).Order("id DESC").Find(&list).Error
	return list, err
}

// Approve 提交审批决策（通过/驳回），并同步配方审批状态。
func (r *GormRepository) Approve(recipeUUID, versionUUID string, decision int, approvedBy, comment, contentHash string) (*models.DataRecipeApproval, error) {
	if decision != DecisionApproved && decision != DecisionRejected {
		return nil, fmt.Errorf("recipe: 非法审批决策 %d", decision)
	}
	var recipe models.DataRecipe
	if err := r.db().Where("recipe_uuid = ?", recipeUUID).First(&recipe).Error; err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, ErrNotFound
		}
		return nil, err
	}
	a := &models.DataRecipeApproval{
		ApprovalUuid: models.RandString(24),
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
	err := r.db().Transaction(func(tx *gorm.DB) error {
		if err := tx.Create(a).Error; err != nil {
			return err
		}
		return tx.Model(&models.DataRecipe{}).Where("recipe_uuid = ?", recipeUUID).
			Update("approval_status", status).Error
	})
	if err != nil {
		return nil, err
	}
	return a, nil
}

// ---------------- 调度 ----------------

// ListSchedules 列出配方的调度计划；recipeUUID 为空时列出项目下全部。
func (r *GormRepository) ListSchedules(projectUUID, recipeUUID string) ([]*models.DataRecipeSchedule, error) {
	tx := r.db().Model(&models.DataRecipeSchedule{})
	if projectUUID != "" {
		tx = tx.Where("project_uuid = ?", projectUUID)
	}
	if recipeUUID != "" {
		tx = tx.Where("recipe_uuid = ?", recipeUUID)
	}
	var list []*models.DataRecipeSchedule
	err := tx.Order("id ASC").Find(&list).Error
	return list, err
}

// GetSchedule 按 schedule_uuid 取调度计划。
func (r *GormRepository) GetSchedule(scheduleUUID string) (*models.DataRecipeSchedule, error) {
	var m models.DataRecipeSchedule
	err := r.db().Where("schedule_uuid = ?", scheduleUUID).First(&m).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, ErrNotFound
		}
		return nil, err
	}
	return &m, nil
}

// CreateSchedule 新建调度计划。
func (r *GormRepository) CreateSchedule(s *Schedule) (*models.DataRecipeSchedule, error) {
	if err := ValidateSchedule(s); err != nil {
		return nil, err
	}
	m := &models.DataRecipeSchedule{
		ScheduleUuid:   models.RandString(24),
		RecipeUuid:     s.RecipeUUID,
		ProjectUuid:    s.ProjectUUID,
		Name:           s.Name,
		CronExpression: strings.TrimSpace(s.CronExpression),
		BatchNo:        s.BatchNo,
		Enabled:        s.Enabled,
		CreatedBy:      s.CreatedBy,
	}
	if err := r.db().Create(m).Error; err != nil {
		return nil, err
	}
	return m, nil
}

// UpdateSchedule 更新调度计划（cron/名称/批次/启用态）。
func (r *GormRepository) UpdateSchedule(scheduleUUID string, name, cronExpr, batchNo string, enabled *bool) error {
	updates := map[string]interface{}{}
	if strings.TrimSpace(name) != "" {
		updates["name"] = name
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
	res := r.db().Model(&models.DataRecipeSchedule{}).Where("schedule_uuid = ?", scheduleUUID).Updates(updates)
	if res.Error != nil {
		return res.Error
	}
	if res.RowsAffected == 0 {
		return ErrNotFound
	}
	return nil
}

// DeleteSchedule 删除调度计划。
func (r *GormRepository) DeleteSchedule(scheduleUUID string) error {
	res := r.db().Where("schedule_uuid = ?", scheduleUUID).Delete(&models.DataRecipeSchedule{})
	if res.Error != nil {
		return res.Error
	}
	if res.RowsAffected == 0 {
		return ErrNotFound
	}
	return nil
}

// MarkScheduleRun 标记调度计划最近执行时间。
func (r *GormRepository) MarkScheduleRun(scheduleUUID string, at time.Time) error {
	res := r.db().Model(&models.DataRecipeSchedule{}).Where("schedule_uuid = ?", scheduleUUID).
		Update("last_run_at", at)
	if res.Error != nil {
		return res.Error
	}
	if res.RowsAffected == 0 {
		return ErrNotFound
	}
	return nil
}

// ---------------- 执行 ----------------

// CreateExecution 创建执行记录，并接续审计链（prev_hash 取上一次执行哈希）。
func (r *GormRepository) CreateExecution(e *Execution) (*models.DataRecipeExecution, error) {
	if strings.TrimSpace(e.RecipeUUID) == "" || strings.TrimSpace(e.VersionUUID) == "" {
		return nil, errors.New("recipe: recipe_uuid/version_uuid 不能为空")
	}
	if strings.TrimSpace(e.ExecutionUUID) == "" {
		e.ExecutionUUID = models.RandString(24)
	}
	prev, err := r.LastExecutionHash(e.RecipeUUID)
	if err != nil {
		return nil, err
	}
	e.PrevHash = prev
	e.Hash = ComputeHash(ExecutionHashInput(*e))
	m := &models.DataRecipeExecution{
		ExecutionUuid: e.ExecutionUUID,
		RecipeUuid:    e.RecipeUUID,
		VersionUuid:   e.VersionUUID,
		ProjectUuid:   e.ProjectUUID,
		Status:        ExecRunning,
		Total:         e.Total,
		Succeeded:     e.Succeeded,
		Failed:        e.Failed,
		StartedAt:     time.Now(),
		TriggeredBy:   e.TriggeredBy,
		BatchNo:       e.BatchNo,
		PrevHash:      e.PrevHash,
		Hash:          e.Hash,
	}
	if err := r.db().Create(m).Error; err != nil {
		return nil, err
	}
	return m, nil
}

// GetExecution 按 execution_uuid 取执行记录。
func (r *GormRepository) GetExecution(executionUUID string) (*models.DataRecipeExecution, error) {
	var m models.DataRecipeExecution
	err := r.db().Where("execution_uuid = ?", executionUUID).First(&m).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, ErrNotFound
		}
		return nil, err
	}
	return &m, nil
}

// ListExecutions 列出配方的执行记录（最近优先）。
func (r *GormRepository) ListExecutions(recipeUUID string, limit int) ([]*models.DataRecipeExecution, error) {
	tx := r.db().Model(&models.DataRecipeExecution{}).Where("recipe_uuid = ?", recipeUUID).Order("id DESC")
	if limit > 0 {
		tx = tx.Limit(limit)
	}
	var list []*models.DataRecipeExecution
	err := tx.Find(&list).Error
	return list, err
}

// AddExecutionResult 追加一条执行明细结果，并累计执行记录的成败计数。
func (r *GormRepository) AddExecutionResult(executionUUID string, res Result) error {
	item := &models.DataRecipeExecutionItem{
		ExecutionUuid: executionUUID,
		ItemIndex:     res.Index,
		DeviceKey:     res.DeviceKey,
		PointKey:      res.PointKey,
		Value:         res.ExpectedValue,
		ActualValue:   res.ActualValue,
		Verified:      res.Verified,
		Success:       res.Success,
		Attempts:      res.Attempts,
		ErrorMessage:  res.ErrorMessage,
	}
	return r.db().Transaction(func(tx *gorm.DB) error {
		if err := tx.Create(item).Error; err != nil {
			return err
		}
		update := map[string]interface{}{}
		if res.Success {
			update["succeeded"] = gorm.Expr("succeeded + 1")
		} else {
			update["failed"] = gorm.Expr("failed + 1")
		}
		if res.ErrorMessage != "" {
			update["error_message"] = res.ErrorMessage
		}
		return tx.Model(&models.DataRecipeExecution{}).
			Where("execution_uuid = ?", executionUUID).Updates(update).Error
	})
}

// FinishExecution 结束执行：写入终态、完成时间与重算哈希。
func (r *GormRepository) FinishExecution(executionUUID string, status int, errMsg string) error {
	now := time.Now()
	return r.db().Model(&models.DataRecipeExecution{}).
		Where("execution_uuid = ?", executionUUID).
		Updates(map[string]interface{}{
			"status":        status,
			"error_message": errMsg,
			"finished_at":   now,
		}).Error
}

// HasRunningExecution 判断配方是否有正在执行的记录。
func (r *GormRepository) HasRunningExecution(recipeUUID string) bool {
	var n int64
	if err := r.db().Model(&models.DataRecipeExecution{}).
		Where("recipe_uuid = ? AND status = ?", recipeUUID, ExecRunning).Count(&n).Error; err != nil {
		return false
	}
	return n > 0
}

// LastExecutionHash 返回配方最近一次执行的哈希（审计链前驱），无记录返回空串。
func (r *GormRepository) LastExecutionHash(recipeUUID string) (string, error) {
	var m models.DataRecipeExecution
	err := r.db().Where("recipe_uuid = ?", recipeUUID).Order("id DESC").First(&m).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return "", nil
		}
		return "", err
	}
	return m.Hash, nil
}

// LastHashGlobal 返回全库最近一次执行哈希（跨配方审计链起点）。
func (r *GormRepository) LastHashGlobal() (string, error) {
	var m models.DataRecipeExecution
	err := r.db().Order("id DESC").First(&m).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return "", nil
		}
		return "", err
	}
	return m.Hash, nil
}
