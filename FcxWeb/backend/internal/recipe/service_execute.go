package recipe

import (
	"context"
	"errors"
	"fmt"
	"strings"
	"sync"
	"time"

	"fcxweb/backend/internal/models"
)

// recipeLocks 串行化同一配方的执行，避免并发执行破坏哈希链。
var recipeLocks sync.Map

func lockRecipe(recipeUUID string) func() {
	lockValue, _ := recipeLocks.LoadOrStore(recipeUUID, &sync.Mutex{})
	mu := lockValue.(*sync.Mutex)
	mu.Lock()
	return mu.Unlock
}

// ExecuteRequest 配方执行入参。
type ExecuteRequest struct {
	RecipeUUID  string
	VersionUUID string
	ProjectUUID string
	TriggeredBy string
	Operator    string
	BatchNo     string
}

// Execute 执行配方当前已发布版本（或指定版本，须为已发布版本）。
// 创建执行记录 → 逐项经设备通道写入/回读 → 写入执行明细 → 终态与审计哈希链。
func (service *Service) Execute(ctx context.Context, req ExecuteRequest) (*ExecuteResult, error) {
	if ctx == nil {
		ctx = context.Background()
	}
	repo := service.repository()
	req.RecipeUUID = strings.TrimSpace(req.RecipeUUID)
	if req.RecipeUUID == "" {
		return nil, errors.New("recipe: 缺少 recipe_uuid")
	}
	unlock := lockRecipe(req.RecipeUUID)
	defer unlock()

	recipeRow, err := repo.Get(req.RecipeUUID)
	if err != nil {
		return nil, err
	}
	if req.ProjectUUID == "" {
		req.ProjectUUID = recipeRow.ProjectUuid
	}
	if recipeRow.ProjectUuid != "" && req.ProjectUUID != recipeRow.ProjectUuid {
		return nil, errors.New("recipe: 配方不属于当前项目")
	}
	published, err := repo.Published(req.RecipeUUID)
	if err != nil {
		return nil, err
	}
	if published == nil {
		return nil, errors.New("recipe: 配方尚未发布版本，不可执行")
	}
	if recipeRow.PublishedVersionUuid == "" || recipeRow.PublishedVersionUuid != published.VersionUuid {
		return nil, errors.New("recipe: 发布版本指针不一致，拒绝执行")
	}
	targetVersion := published
	if strings.TrimSpace(req.VersionUUID) != "" {
		if req.VersionUUID != published.VersionUuid && req.VersionUUID != published.Version {
			return nil, errors.New("recipe: 仅允许执行当前已发布版本")
		}
	}
	version := versionFromModel(targetVersion)
	if err := ensureExecutable(version); err != nil {
		return nil, err
	}
	if repo.HasRunningExecution(req.RecipeUUID) {
		return nil, errors.New("recipe: 该配方存在正在执行的任务")
	}
	startedAt := time.Now()
	execution := &Execution{
		RecipeUUID:  req.RecipeUUID,
		VersionUUID: published.VersionUuid,
		ProjectUUID: req.ProjectUUID,
		Status:      ExecRunning,
		Total:       len(version.Items),
		TriggeredBy: strings.TrimSpace(req.TriggeredBy),
		BatchNo:     req.BatchNo,
		StartedAt:   startedAt,
	}
	if execution.TriggeredBy == "" {
		execution.TriggeredBy = "manual"
	}
	created, err := repo.CreateExecution(execution)
	if err != nil {
		return nil, err
	}
	execution.ExecutionUUID = created.ExecutionUuid
	execution.PrevHash = created.PrevHash
	execution.Hash = created.Hash

	executor := service.executorForProject(req.ProjectUUID)
	results, execErr := executor.Execute(ctx, version)
	succeeded := 0
	failed := 0
	for _, itemResult := range results {
		resultRecord := itemResult
		if err := repo.AddExecutionResult(execution.ExecutionUUID, resultRecord); err != nil {
			failed++
			continue
		}
		if resultRecord.Success && (resultRecord.Verified || !version.Items[resultRecord.Index].Verify) {
			succeeded++
		} else {
			failed++
		}
	}
	// 未产生任何明细结果但执行器报错：记为失败。
	status := ExecSucceeded
	errMsg := ""
	if execErr != nil {
		errMsg = execErr.Error()
	}
	if failed > 0 {
		status = ExecPartialFailed
		if failed == len(version.Items) || succeeded == 0 {
			status = ExecFailed
		}
	}
	if execErr != nil && len(results) == 0 {
		status = ExecFailed
		if errMsg == "" {
			errMsg = execErr.Error()
		}
	}
	if err := repo.FinishExecution(execution.ExecutionUUID, status, errMsg); err != nil {
		return nil, err
	}
	finished, err := repo.GetExecution(execution.ExecutionUUID)
	if err != nil {
		return nil, err
	}
	finalExecution := executionFromModel(finished)
	runResult := &ExecuteResult{
		Execution: finalExecution,
		Results:   results,
		Success:   status == ExecSucceeded && execErr == nil,
		Error:     errMsg,
	}
	if runResult.Success && failed == 0 && succeeded != len(version.Items) {
		runResult.Success = false
	}
	return runResult, nil
}

// executorForProject 构建绑定项目上下文的执行器；若 Service 已注入自定义执行器（测试/装配）则沿用。
func (service *Service) executorForProject(projectUUID string) *DeviceExecutor {
	if service != nil && service.Executor != nil {
		executorCopy := *service.Executor
		if executorCopy.Writer == nil {
			executorCopy.Writer = channelWriter{projectUUID: projectUUID}
		}
		if executorCopy.Reader == nil {
			executorCopy.Reader = channelReader{projectUUID: projectUUID}
		}
		return &executorCopy
	}
	return NewDeviceExecutor(channelWriter{projectUUID: projectUUID}, channelReader{projectUUID: projectUUID})
}

// SaveDefinition 创建或更新配方草稿定义。
func (service *Service) SaveDefinition(definition *Definition) (*models.DataRecipe, error) {
	if definition == nil {
		return nil, errors.New("recipe: 定义为空")
	}
	definition.Normalize()
	if definition.RecipeUUID == "" {
		return nil, errors.New("recipe: 缺少 recipe_uuid")
	}
	if err := service.validate("define", definition, nil, nil); err != nil {
		return nil, err
	}
	repo := service.repository()
	draft := string(mustMarshal(definition))
	existing, err := repo.Get(definition.RecipeUUID)
	if err != nil && !errors.Is(err, ErrNotFound) {
		return nil, err
	}
	if existing == nil || errors.Is(err, ErrNotFound) {
		created, cerr := repo.Create(definition)
		if cerr != nil {
			return nil, cerr
		}
		return created, nil
	}
	if existing.Status == StatusPublished {
		// 已发布配方修改草稿内容不改变已发布版本，但需校验项目一致。
	}
	if existing.ProjectUuid != "" && existing.ProjectUuid != definition.ProjectUUID {
		return nil, errors.New("recipe: 配方不属于当前项目")
	}
	updates := map[string]interface{}{
		"name":             definition.Name,
		"description":      definition.Description,
		"draft_json":       draft,
		"require_approval": definition.RequireApproval,
		"recipe_no":        normalizeRecipeHeader(definition.RecipeNo),
	}
	if err := models.EnsureDB().Model(&models.DataRecipe{}).Where("recipe_uuid = ?", definition.RecipeUUID).Updates(updates).Error; err != nil {
		return nil, err
	}
	return repo.Get(definition.RecipeUUID)
}

// PublishDefinition 发布新版本（校验草稿、审批与版本）。
func (service *Service) PublishDefinition(recipeUUID, version, publishedBy string, stopOnError bool, items []Item) (*models.DataRecipeVersion, error) {
	recipeRow, err := service.repository().Get(recipeUUID)
	if err != nil {
		return nil, err
	}
	definition := recipeFromModel(recipeRow)
	if len(items) == 0 && strings.TrimSpace(recipeRow.DraftJson) != "" {
		items = definition.Items
	}
	if len(items) == 0 {
		return nil, errors.New("recipe: 明细项不能为空")
	}
	if version == "" {
		version = fmt.Sprintf("V%d", time.Now().Unix())
	}
	sortItems(items)
	versionObj := &Version{RecipeUUID: recipeUUID, Version: version, Items: items, ContentHash: VersionContentHash(items)}
	if err := service.validate("version", definition, versionObj, nil); err != nil {
		return nil, err
	}
	return service.repository().Publish(recipeUUID, version, stopOnError, items, publishedBy)
}

// ApproveDefinition 审批当前草稿/版本。
func (service *Service) ApproveDefinition(recipeUUID, versionUUID string, decision int, approvedBy, comment string) (*models.DataRecipeApproval, error) {
	recipeRow, err := service.repository().Get(recipeUUID)
	if err != nil {
		return nil, err
	}
	definition := recipeFromModel(recipeRow)
	hash := VersionContentHash(definition.Items)
	if strings.TrimSpace(versionUUID) != "" {
		if v, verr := service.repository().GetVersion(versionUUID); verr == nil && v != nil {
			version := versionFromModel(v)
			hash = version.ContentHash
		}
	}
	return service.repository().Approve(recipeUUID, versionUUID, decision, approvedBy, comment, hash)
}
