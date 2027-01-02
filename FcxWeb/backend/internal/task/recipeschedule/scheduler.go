// Package RecipeSchedule —— 配方动态调度管理器。
//
// 依据 data_recipe_schedule 的 cron 表达式（五/六段 cron 与 @every）动态注册、
// 更新、移除调度计划；到点统一调用 recipe.Service.Execute 走真实设备执行与审计链。
package recipeschedule

import (
	"context"
	"log"
	"sync"
	"time"

	"fcxweb/backend/internal/lifecycle"
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/recipe"
)

type scheduleEntry struct {
	schedule *models.DataRecipeSchedule
	nextRun  time.Time
}

type scheduleManager struct {
	mu          sync.Mutex
	entries     map[string]*scheduleEntry
	running     bool
	stopCh      chan struct{}
	loopDone    chan struct{}
	service     *recipe.Service
	serviceLock sync.RWMutex
}

var manager = &scheduleManager{entries: make(map[string]*scheduleEntry)}

// ScheduleRunTimeout 单次定时执行超时。
const ScheduleRunTimeout = 3 * time.Minute

func setService(service *recipe.Service) {
	manager.serviceLock.Lock()
	manager.service = service
	manager.serviceLock.Unlock()
}

func getService() *recipe.Service {
	manager.serviceLock.RLock()
	service := manager.service
	manager.serviceLock.RUnlock()
	if service != nil {
		return service
	}
	return recipe.NewService()
}

func computeNextRun(expr string, from time.Time) (time.Time, error) {
	return recipe.NextCronAfter(expr, from)
}

// RegisterSchedule 动态注册（或更新）单个调度计划；未启用则移除。
func RegisterSchedule(schedule *models.DataRecipeSchedule) {
	if schedule == nil || schedule.ScheduleUuid == "" {
		return
	}
	manager.mu.Lock()
	defer manager.mu.Unlock()
	if !schedule.Enabled {
		delete(manager.entries, schedule.ScheduleUuid)
		return
	}
	now := time.Now()
	next, err := computeNextRun(schedule.CronExpression, now)
	if err != nil {
		log.Printf("[RecipeSchedule] cron 解析失败 %s: %v", schedule.ScheduleUuid, err)
		next = time.Time{}
	}
	cloned := *schedule
	manager.entries[schedule.ScheduleUuid] = &scheduleEntry{schedule: &cloned, nextRun: next}
	ensureLoopLocked()
}

// UpdateSchedule 更新调度计划（语义同注册，冲突覆盖）。
func UpdateSchedule(schedule *models.DataRecipeSchedule) { RegisterSchedule(schedule) }

// RemoveSchedule 停止并移除单个调度计划。
func RemoveSchedule(scheduleUUID string) {
	manager.mu.Lock()
	delete(manager.entries, scheduleUUID)
	manager.mu.Unlock()
}

// ReloadSchedules 全量重载启用计划（保留运行循环）。
func ReloadSchedules() {
	loaded := scheduleFromModel()
	manager.mu.Lock()
	manager.entries = make(map[string]*scheduleEntry)
	now := time.Now()
	for _, s := range loaded {
		if s == nil || s.ScheduleUuid == "" || !s.Enabled {
			continue
		}
		next, err := computeNextRun(s.CronExpression, now)
		if err != nil {
			log.Printf("[RecipeSchedule] cron 解析失败 %s: %v", s.ScheduleUuid, err)
			next = time.Time{}
		}
		cloned := *s
		manager.entries[s.ScheduleUuid] = &scheduleEntry{schedule: &cloned, nextRun: next}
	}
	manager.mu.Unlock()
}

// RegisterRecipeSchedule 启动配方调度管理器（幂等），加载全部启用计划。
func RegisterRecipeSchedule() {
	ReloadSchedules()
	manager.mu.Lock()
	ensureLoopLocked()
	manager.mu.Unlock()
}

func ensureLoopLocked() {
	if manager.running {
		return
	}
	manager.running = true
	manager.stopCh = make(chan struct{})
	manager.loopDone = make(chan struct{})
	stopCh := manager.stopCh
	done := manager.loopDone
	go func() {
		defer close(done)
		loop(stopCh)
	}()
}

// RemoveRecipeSchedule 停止调度循环并清空全部任务。
func RemoveRecipeSchedule() {
	manager.mu.Lock()
	manager.entries = make(map[string]*scheduleEntry)
	running := manager.running
	stopCh := manager.stopCh
	done := manager.loopDone
	manager.running = false
	manager.mu.Unlock()
	if running && stopCh != nil {
		close(stopCh)
		if done != nil {
			<-done
		}
	}
}

// RecipeSchedulePthread 调度主协程入口：启动并阻塞直到管理器停止。
func RecipeSchedulePthread() {
	RegisterRecipeSchedule()
	manager.mu.Lock()
	done := manager.loopDone
	stopCh := manager.stopCh
	manager.mu.Unlock()
	if done == nil {
		return
	}
	select {
	case <-done:
	case <-stopCh:
		<-done
	}
}

// loop 每秒检查到期计划；到点异步执行，执行期间按 cron 推进 nextRun。
func loop(stopCh <-chan struct{}) {
	ticker := time.NewTicker(time.Second)
	defer ticker.Stop()
	for {
		select {
		case <-stopCh:
			return
		case now := <-ticker.C:
			if lifecycle.IsActive() {
				dispatchDue(now)
			}
		}
	}
}

func dispatchDue(now time.Time) {
	manager.mu.Lock()
	type dueJob struct {
		schedule *models.DataRecipeSchedule
	}
	var due []dueJob
	for _, entry := range manager.entries {
		if entry.schedule == nil || !entry.schedule.Enabled {
			continue
		}
		if entry.nextRun.IsZero() {
			if next, err := computeNextRun(entry.schedule.CronExpression, now); err == nil && !next.IsZero() {
				entry.nextRun = next
			}
			continue
		}
		if !now.Before(entry.nextRun) {
			cloned := *entry.schedule
			due = append(due, dueJob{schedule: &cloned})
			if next, err := computeNextRun(entry.schedule.CronExpression, now); err == nil && !next.IsZero() && next.After(now) {
				entry.nextRun = next
			} else if lastRun := now; true {
				// 对 @every 间隔从当前时间起步，避免补偿式连发。
				if nextEvery, err := computeNextRun(entry.schedule.CronExpression, lastRun); err == nil {
					entry.nextRun = nextEvery
				} else {
					entry.nextRun = time.Time{}
				}
			}
		}
	}
	manager.mu.Unlock()
	for _, job := range due {
		jobCopy := job
		go func() {
			if _, err := RunScheduleNow(jobCopy.schedule.ScheduleUuid); err != nil {
				log.Printf("[RecipeSchedule] 计划 %s 执行失败: %v", jobCopy.schedule.ScheduleUuid, err)
			}
		}()
	}
}

// RunScheduleNow 立即执行指定计划对应的配方（处理器「立即执行」与定时器共用）。
func RunScheduleNow(scheduleUUID string) (*recipe.ExecuteResult, error) {
	db := models.EnsureDB()
	if db == nil {
		return nil, errDBNotReady
	}
	var schedule models.DataRecipeSchedule
	if err := db.Where("schedule_uuid = ?", scheduleUUID).First(&schedule).Error; err != nil {
		return nil, err
	}
	ctx, cancel := context.WithTimeout(context.Background(), ScheduleRunTimeout)
	defer cancel()
	result, err := getService().Execute(ctx, recipe.ExecuteRequest{
		RecipeUUID:  schedule.RecipeUuid,
		ProjectUUID: schedule.ProjectUuid,
		TriggeredBy: "schedule",
		Operator:    "scheduler",
		BatchNo:     schedule.BatchNo,
	})
	now := time.Now()
	_ = db.Model(&models.DataRecipeSchedule{}).
		Where("schedule_uuid = ?", scheduleUUID).
		Update("last_run_at", now).Error
	manager.mu.Lock()
	if entry, ok := manager.entries[scheduleUUID]; ok {
		entry.schedule.LastRunAt = now
	}
	manager.mu.Unlock()
	return result, err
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

// dispatchError DB 未初始化。
var errDBNotReady = &scheduleError{"数据库未初始化"}

type scheduleError struct{ message string }

func (e *scheduleError) Error() string { return e.message }
