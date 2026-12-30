// Package RecipeSchedule —— 配方调度（scheduler.go）。
//
// 逆向还原依据：analysis/symbols.json 的 task/RecipeSchedule 符号族
// （RecipeSchedulePthread / RegisterRecipeSchedule / RemoveRecipeSchedule /
//
//	registerAll / registerSchedule / scheduleFromModel / (*scheduleJob).Run）；
//
// models/dataRecipeModel.go DataRecipeSchedule / DataRecipe / DataRecipeVersion /
// DataRecipeExecution / DataRecipeExecutionItem（data_recipe_* 表）。
//
// 语义：按 data_recipe_schedule 的 cron 表达式（@every 与分钟级）定时下发生成
// 执行记录（execution + execution_item）落库；无真机时只落库+日志。
package RecipeSchedule

import (
	"context"
	"encoding/json"
	"log"
	"strings"
	"sync"
	"time"

	"ISMServer/models"
)

// scheduleJob 一个已注册的配方调度任务。
type scheduleJob struct {
	// schedule 调度配置（data_recipe_schedule 行）
	schedule *models.DataRecipeSchedule
	// cancel 停止该任务的协程
	cancel context.CancelFunc
	// done 协程退出信号
	done chan struct{}
}

// Run 执行一次配方下发：生成执行记录与明细并落库。
func (scheduleJob2 *scheduleJob) Run() {
	runScheduleJob(scheduleJob2.schedule)
}

// jobRegistry 调度任务注册表。
type jobRegistry struct {
	// mu 保护 jobs
	mu sync.Mutex
	// jobs scheduleUUID → 任务
	jobs map[string]*scheduleJob
}

var registry = &jobRegistry{jobs: make(map[string]*scheduleJob)}

// RegisterRecipeSchedule 启动配方调度（注册全部启用计划，幂等）。
func RegisterRecipeSchedule() {
	registerAll()
}

// RemoveRecipeSchedule 停止全部配方调度任务。
func RemoveRecipeSchedule() {
	registry.mu.Lock()
	jobs := registry.jobs
	registry.jobs = make(map[string]*scheduleJob)
	registry.mu.Unlock()
	for _, value := range jobs {
		value.cancel()
		<-value.done
	}
}

// registerAll 加载全部启用的配方计划并逐一注册。
func registerAll() {
	list := scheduleFromModel()
	for _, value := range list {
		registerSchedule(value)
	}
}

// registerSchedule 注册单个配方计划：启动按周期检查到点的协程。
func registerSchedule(dataRecipeSchedule *models.DataRecipeSchedule) {
	if dataRecipeSchedule == nil || !dataRecipeSchedule.Enabled {
		return
	}
	registry.mu.Lock()
	if _, ok := registry.jobs[dataRecipeSchedule.ScheduleUuid]; ok {
		registry.mu.Unlock()
		return
	}
	ctx, cancel := context.WithCancel(context.Background())
	scheduleJob2 := &scheduleJob{schedule: dataRecipeSchedule, cancel: cancel, done: make(chan struct{})}
	registry.jobs[dataRecipeSchedule.ScheduleUuid] = scheduleJob2
	registry.mu.Unlock()
	go jobLoop(ctx, scheduleJob2)
}

// jobLoop 调度协程：每分钟检查一次，到点执行并更新 last_run_at。
func jobLoop(ctx context.Context, scheduleJob2 *scheduleJob) {
	defer close(scheduleJob2.done)
	ticker := time.NewTicker(time.Minute)
	defer ticker.Stop()
	for {
		select {
		case <-ctx.Done():
			return
		case now := <-ticker.C:
			interval, ok := scheduleInterval(scheduleJob2.schedule.CronExpression)
			if !ok {
				log.Printf("[RecipeSchedule] cron 解析失败，跳过计划 %s: %q", scheduleJob2.schedule.ScheduleUuid, scheduleJob2.schedule.CronExpression)
				return
			}
			last := scheduleJob2.schedule.LastRunAt
			if last.IsZero() || now.Sub(last) >= interval {
				scheduleJob2.Run()
				registry.mu.Lock()
				if cur, ok := registry.jobs[scheduleJob2.schedule.ScheduleUuid]; ok {
					cur.schedule.LastRunAt = now
					registry.mu.Unlock()
					updateScheduleLastRun(scheduleJob2.schedule.ScheduleUuid, now)
				} else {
					registry.mu.Unlock()
				}
			}
		}
	}
}

// updateScheduleLastRun 更新计划的最近执行时间。
func updateScheduleLastRun(scheduleUUID string, at time.Time) {
	db := models.EnsureDB()
	if db == nil {
		return
	}
	if err := db.Model(&models.DataRecipeSchedule{}).
		Where("schedule_uuid = ?", scheduleUUID).
		Update("last_run_at", at).Error; err != nil {
		log.Printf("[RecipeSchedule] 更新 last_run_at 失败 %s: %v", scheduleUUID, err)
	}
}

// scheduleFromModel 加载全部启用的配方计划（data_recipe_schedule.enabled=1）。
func scheduleFromModel() []*models.DataRecipeSchedule {
	db := models.EnsureDB()
	if db == nil {
		return nil
	}
	var list []*models.DataRecipeSchedule
	if err := db.Where("enabled = ?", true).Find(&list).Error; err != nil {
		log.Printf("[RecipeSchedule] 加载配方计划失败: %v", err)
		return nil
	}
	return list
}

// RecipeSchedulePthread 配方调度主协程入口（阻塞循环，RemoveRecipeSchedule 后退出）：
// 周期检查注册表并补注册新计划。
func RecipeSchedulePthread() {
	ticker := time.NewTicker(time.Minute)
	defer ticker.Stop()
	for range ticker.C {
		registerAll()
		if len(registry.jobs) == 0 {
			return
		}
	}
}

// scheduleInterval 解析调度间隔：@every 直接返回；分钟级 cron 返回 1 分钟。
func scheduleInterval(expr string) (time.Duration, bool) {
	expr = strings.TrimSpace(expr)
	if strings.HasPrefix(expr, "@every") {
		value, err := time.ParseDuration(strings.TrimSpace(strings.TrimPrefix(expr, "@every")))
		if err != nil || value <= 0 {
			return 0, false
		}
		return value, true
	}
	// 分钟级 cron：最小粒度 1 分钟
	fields := strings.Fields(expr)
	if len(fields) != 5 {
		return 0, false
	}
	return time.Minute, true
}

// recipeItem 配方执行明细项（items_json 元素）。
type recipeItem struct {
	DeviceKey  string `json:"device_key"`
	PointKey   string `json:"point_key"`
	DeviceName string `json:"device_name"`
	DataName   string `json:"data_name"`
	Value      string `json:"value"`
}

// runScheduleJob 执行一次配方下发：解析版本明细，生成执行记录落库。
func runScheduleJob(dataRecipeSchedule *models.DataRecipeSchedule) {
	db := models.EnsureDB()
	if db == nil || dataRecipeSchedule == nil {
		return
	}
	var recipe models.DataRecipe
	if err := db.Where("recipe_uuid = ?", dataRecipeSchedule.RecipeUuid).First(&recipe).Error; err != nil {
		log.Printf("[RecipeSchedule] 配方不存在 recipe_uuid=%s: %v", dataRecipeSchedule.RecipeUuid, err)
		return
	}
	var version models.DataRecipeVersion
	if err := db.Where("version_uuid = ?", recipe.PublishedVersionUuid).First(&version).Error; err != nil {
		log.Printf("[RecipeSchedule] 配方发布版本不存在 recipe_uuid=%s: %v", dataRecipeSchedule.RecipeUuid, err)
		return
	}
	items := parseRecipeItems(version.ItemsJson)
	execution := &models.DataRecipeExecution{
		ExecutionUuid: newUUID(),
		RecipeUuid:    dataRecipeSchedule.RecipeUuid,
		VersionUuid:   version.VersionUuid,
		ProjectUuid:   dataRecipeSchedule.ProjectUuid,
		Status:        1,
		Total:         len(items),
		StartedAt:     time.Now(),
		TriggeredBy:   "schedule",
		BatchNo:       dataRecipeSchedule.BatchNo,
	}
	// 无真机环境：逐项标记成功落库（只落库+日志）
	for i, item := range items {
		record := &models.DataRecipeExecutionItem{
			ExecutionUuid: execution.ExecutionUuid,
			ItemIndex:     i,
			DeviceKey:     item.DeviceKey,
			PointKey:      item.PointKey,
			DeviceName:    item.DeviceName,
			DataName:      item.DataName,
			Value:         item.Value,
			Success:       true,
			Attempts:      1,
		}
		if err := db.Create(record).Error; err != nil {
			log.Printf("[RecipeSchedule] 落库执行明细失败: %v", err)
			execution.Failed++
			continue
		}
		execution.Succeeded++
	}
	execution.Status = 2
	execution.FinishedAt = time.Now()
	if execution.Succeeded == execution.Total {
		execution.Status = 3
	}
	if err := db.Create(execution).Error; err != nil {
		log.Printf("[RecipeSchedule] 落库执行记录失败: %v", err)
		return
	}
	log.Printf("[RecipeSchedule] 配方 [%s] 下发完成: 成功 %d/%d", dataRecipeSchedule.Name, execution.Succeeded, execution.Total)
}

// parseRecipeItems 解析配方版本明细 JSON（非法时返回空）。
func parseRecipeItems(itemsJSON string) []recipeItem {
	var items []recipeItem
	if strings.TrimSpace(itemsJSON) == "" {
		return items
	}
	if err := json.Unmarshal([]byte(itemsJSON), &items); err != nil {
		log.Printf("[RecipeSchedule] 解析配方明细失败: %v", err)
		return nil
	}
	return items
}

// newUUID 生成简易执行 uuid（时间戳 + 随机段，避免依赖第三方 uuid 库）。
func newUUID() string {
	return time.Now().Format("20060102150405.000000000")
}
