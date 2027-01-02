package reporting

import (
	"log"
	"os"
	"path/filepath"
	"sync"
	"time"

	"fcxweb/backend/internal/models"
)

type eventEntry struct {
	event   *models.CustomReportEvent
	nextRun time.Time
}

type managerState struct {
	mu      sync.Mutex
	entries map[string]*eventEntry
	running bool
	stopCh  chan struct{}
	doneCh  chan struct{}
}

var mgr = &managerState{entries: make(map[string]*eventEntry)}

// computeEventNext 按事件 cron/间隔和时区计算下一次触发时间。
func computeEventNext(ev *models.CustomReportEvent, from time.Time) time.Time {
	cron, err := eventCron(ev)
	if err != nil {
		return time.Time{}
	}
	return cron.Next(from)
}

// Start 启动长驻调度循环并加载全部启用事件（幂等）。
func Start() {
	mgr.mu.Lock()
	defer mgr.mu.Unlock()
	loadAllLocked()
	ensureLoopLocked()
}

func loadAllLocked() {
	mgr.entries = make(map[string]*eventEntry)
	db := models.EnsureDB()
	if db == nil {
		return
	}
	var events []models.CustomReportEvent
	if err := db.Where("enabled = ?", true).Find(&events).Error; err != nil {
		log.Printf("[CustomReport] 加载报表事件失败: %v", err)
		return
	}
	now := time.Now()
	for i := range events {
		clone := events[i]
		entry := &eventEntry{event: &clone, nextRun: computeEventNext(&clone, now)}
		mgr.entries[clone.Uuid] = entry
	}
}

func ensureLoopLocked() {
	if mgr.running {
		return
	}
	mgr.running = true
	mgr.stopCh = make(chan struct{})
	mgr.doneCh = make(chan struct{})
	stopCh := mgr.stopCh
	doneCh := mgr.doneCh
	go func() {
		defer close(doneCh)
		loop(stopCh)
	}()
}

// RegisterEvent 动态注册/更新事件调度（幂等覆盖），自动启动循环。
func RegisterEvent(ev *models.CustomReportEvent) {
	if ev == nil || ev.Uuid == "" {
		return
	}
	mgr.mu.Lock()
	defer mgr.mu.Unlock()
	if !ev.Enabled {
		delete(mgr.entries, ev.Uuid)
		return
	}
	if err := ValidateEvent(ev); err != nil {
		log.Printf("[CustomReport] 事件 %s 校验失败: %v", ev.Uuid, err)
		delete(mgr.entries, ev.Uuid)
		return
	}
	now := time.Now()
	clone := *ev
	mgr.entries[ev.Uuid] = &eventEntry{event: &clone, nextRun: computeEventNext(&clone, now)}
	ensureLoopLocked()
}

// UpdateEvent 事件更新即生效：启用则重算下次运行，禁用则移除。
func UpdateEvent(ev *models.CustomReportEvent) {
	RegisterEvent(ev)
}

// RemoveEvent 移除事件调度（删除/禁用后立即停止）。
func RemoveEvent(eventUUID string) {
	mgr.mu.Lock()
	delete(mgr.entries, eventUUID)
	mgr.mu.Unlock()
}

// Reload 全量重载事件表（保持循环状态）。
func Reload() {
	mgr.mu.Lock()
	wasRunning := mgr.running
	loadAllLocked()
	if wasRunning {
		// entries already reloaded; loop continues
	} else {
		// 不自动启动，除非外部调用 Start
	}
	mgr.mu.Unlock()
}

// Stop 停止调度循环并清空事件（测试/关闭使用）。
func Stop() {
	mgr.mu.Lock()
	running := mgr.running
	stopCh := mgr.stopCh
	doneCh := mgr.doneCh
	mgr.running = false
	mgr.entries = make(map[string]*eventEntry)
	mgr.mu.Unlock()
	if running && stopCh != nil {
		close(stopCh)
		if doneCh != nil {
			<-doneCh
		}
	}
}

// Wait 阻塞直到调度循环停止。
func Wait() {
	mgr.mu.Lock()
	done := mgr.doneCh
	mgr.mu.Unlock()
	if done != nil {
		<-done
	}
}

func loop(stopCh <-chan struct{}) {
	ticker := time.NewTicker(500 * time.Millisecond)
	defer ticker.Stop()
	for {
		select {
		case <-stopCh:
			return
		case now := <-ticker.C:
			dispatchDue(now)
		}
	}
}

func dispatchDue(now time.Time) {
	type dueJob struct {
		eventUUID   string
		projectUUID string
	}
	var due []dueJob
	mgr.mu.Lock()
	for _, entry := range mgr.entries {
		if entry == nil || entry.event == nil || !entry.event.Enabled {
			continue
		}
		if entry.nextRun.IsZero() {
			entry.nextRun = computeEventNext(entry.event, now)
			continue
		}
		if !now.Before(entry.nextRun) {
			due = append(due, dueJob{eventUUID: entry.event.Uuid, projectUUID: entry.event.ProjectUuid})
			next := computeEventNext(entry.event, now)
			if !next.IsZero() && next.After(now) {
				entry.nextRun = next
			} else {
				entry.nextRun = computeEventNext(entry.event, now.Add(time.Second))
			}
		}
	}
	mgr.mu.Unlock()
	for _, job := range due {
		jobCopy := job
		go func() {
			if _, err := RunEvent(jobCopy.eventUUID, "schedule"); err != nil {
				log.Printf("[CustomReport] 事件 %s 执行失败: %v", jobCopy.eventUUID, err)
			}
		}()
	}
}

// ---------------- 保留策略清理 ----------------

// CleanupExpired 按保留策略清理全部项目的过期数据（导出供测试调用）。
func CleanupExpired() { cleanupExpired() }

func cleanupExpired() {
	db := models.EnsureDB()
	if db == nil {
		return
	}
	var policies []models.CustomReportRetention
	if err := db.Find(&policies).Error; err != nil {
		return
	}
	for i := range policies {
		policy := policies[i]
		cleanupProjectFillRecords(policy.ProjectUuid, policy.FillDays)
		cleanupProjectOutputs(policy.ProjectUuid, policy.OutputDays)
		cleanupProjectRuns(policy.ProjectUuid, policy.RunDays)
		cleanupProjectArchives(policy.ProjectUuid, policy.RunDays, policy.ArchiveEnabled)
	}
}

func cleanupProjectFillRecords(projectUUID string, days int) {
	if days <= 0 {
		return
	}
	db := models.EnsureDB()
	if db == nil {
		return
	}
	cutoff := time.Now().AddDate(0, 0, -days)
	db.Unscoped().Where("project_uuid = ? AND filled_at < ?", projectUUID, cutoff).Delete(&models.CustomReportFillRecord{})
}

func cleanupProjectOutputs(projectUUID string, days int) {
	if days <= 0 {
		return
	}
	db := models.EnsureDB()
	if db == nil {
		return
	}
	cutoff := time.Now().AddDate(0, 0, -days)
	var runs []models.CustomReportRun
	if err := db.Where("project_uuid = ? AND finished_at < ? AND finished_at IS NOT NULL", projectUUID, cutoff).Find(&runs).Error; err != nil {
		return
	}
	outputDir, err := safeExistingOrChild(ProjectRoot(projectUUID), "outputs")
	if err != nil {
		return
	}
	for i := range runs {
		format, err := normalizeOutputFormat(runs[i].OutputFormat)
		if err != nil {
			continue
		}
		if path, err := outputPath(projectUUID, runs[i].Uuid, format); err == nil && path != "" {
			if dirRel, err := filepath.Rel(outputDir, path); err == nil && dirRel != ".." && !filepath.IsAbs(dirRel) {
				_ = os.Remove(path)
			}
		}
	}
}

func cleanupProjectRuns(projectUUID string, days int) {
	if days <= 0 {
		return
	}
	db := models.EnsureDB()
	if db == nil {
		return
	}
	cutoff := time.Now().AddDate(0, 0, -days)
	db.Unscoped().Where("project_uuid = ? AND finished_at < ? AND finished_at IS NOT NULL", projectUUID, cutoff).Delete(&models.CustomReportRun{})
}

func cleanupProjectArchives(projectUUID string, runDays int, archiveEnabled bool) {
	if !archiveEnabled || runDays <= 0 {
		return
	}
	dir := ArchiveRoot(projectUUID)
	entries, err := os.ReadDir(dir)
	if err != nil {
		return
	}
	cutoff := time.Now().AddDate(0, 0, -runDays)
	for _, entry := range entries {
		info, err := entry.Info()
		if err != nil {
			continue
		}
		if info.ModTime().Before(cutoff) {
			_ = os.RemoveAll(filepath.Join(dir, entry.Name()))
		}
	}
}

func safeExistingOrChild(root, child string) (string, error) {
	absRoot, err := filepath.Abs(root)
	if err != nil {
		return "", err
	}
	return filepath.Join(absRoot, child), nil
}
