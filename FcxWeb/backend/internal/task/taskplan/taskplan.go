// Package TaskPlan —— 任务计划调度（Taskplan.go）。
//
// 逆向还原依据：legacy/analysis/symbols.json 的 task/TaskPlan 符号族
// （RegisterTaskPlans / StopTaskPlans / TaskPlanPthread / WaitTaskPlans / getAllTaskPlan）；
// models/TaskPlanModel.go TaskPlanList（task_plan_list 表）。
//
// 语义：调度协程按周期扫描 task_plan_list，解析 cron_expression
// （5/6 段 cron 与 @every 表达式）判断到点，按当前 plan 隔离执行任务动作、
// 累加 execute_times 并写 task_plan_run 执行记录；status=0 的计划不执行。
package taskplan

import (
	"context"
	"errors"
	"fmt"
	"log"
	"strconv"
	"strings"
	"sync"
	"time"

	"gorm.io/gorm"

	"fcxweb/backend/internal/lifecycle"
	"fcxweb/backend/internal/models"
)

// taskPlanCtl 任务计划调度控制块
type taskPlanCtl struct {
	// cancel 停止调度
	cancel context.CancelFunc
	// done 调度协程退出信号
	done chan struct{}
	// mu 状态锁
	mu sync.Mutex
	// stopped 是否已停止
	stopped bool
}

var (
	ctlMu sync.Mutex
	ctl   *taskPlanCtl
	// runningPlans 进程内计划执行防重入锁表（键为 task_uuid）。
	runningPlans sync.Map
)

// errPlanAlreadyRunning 计划正在执行中（tick 重入/并发手动执行）。
var errPlanAlreadyRunning = errors.New("taskplan: 任务计划正在执行中")

// RegisterTaskPlans 注册（启动）任务计划调度协程，幂等。
func RegisterTaskPlans() {
	ctlMu.Lock()
	defer ctlMu.Unlock()
	if ctl != nil && !ctl.stopped {
		return
	}
	ctx, cancel := context.WithCancel(context.Background())
	currentTaskPlanCtl := &taskPlanCtl{cancel: cancel, done: make(chan struct{})}
	ctl = currentTaskPlanCtl
	go currentTaskPlanCtl.loop(ctx)
}

// StopTaskPlans 停止任务计划调度（幂等）。
func StopTaskPlans() {
	ctlMu.Lock()
	defer ctlMu.Unlock()
	if ctl == nil || ctl.stopped {
		return
	}
	ctl.stopped = true
	ctl.cancel()
	<-ctl.done
	ctl = nil
}

// loop 调度循环：每秒执行到点计划（支持秒级 cron），ctx 取消后退出。
func (currentTaskPlanCtl *taskPlanCtl) loop(ctx context.Context) {
	defer close(currentTaskPlanCtl.done)
	ticker := time.NewTicker(time.Second)
	defer ticker.Stop()
	for {
		select {
		case <-ctx.Done():
			return
		case now := <-ticker.C:
			currentTaskPlanCtl.runDue(now)
		}
	}
}

// TaskPlanPthread 调度主循环（阻塞，每秒扫描到点计划，ctx 由 StopTaskPlans 取消）。
func TaskPlanPthread() {
	ctlMu.Lock()
	pthreadValue := ctl
	ctlMu.Unlock()
	if pthreadValue == nil {
		return
	}
	ticker := time.NewTicker(time.Second)
	defer ticker.Stop()
	for {
		select {
		case <-pthreadValue.done:
			return
		case now := <-ticker.C:
			pthreadValue.runDue(now)
		}
	}
}

// WaitTaskPlans 等待调度协程退出（未启动时立即返回）。
func WaitTaskPlans() {
	ctlMu.Lock()
	plansValue := ctl
	ctlMu.Unlock()
	if plansValue != nil {
		<-plansValue.done
	}
}

// getAllTaskPlan 加载全部任务计划（DB 不可用时返回 nil）。
func getAllTaskPlan() []*models.TaskPlanList {
	db := models.EnsureDB()
	if db == nil {
		return nil
	}
	var taskPlanListList []*models.TaskPlanList
	if err := db.Find(&taskPlanListList).Error; err != nil {
		log.Printf("[TaskPlan] 加载任务计划失败: %v", err)
		return nil
	}
	return taskPlanListList
}

// runDue 执行所有到点计划（仅活动节点调度）。
func (currentTaskPlanCtl *taskPlanCtl) runDue(now time.Time) {
	if !lifecycle.IsActive() {
		return
	}
	for _, plan := range getAllTaskPlan() {
		if plan == nil || plan.Status != 1 {
			continue
		}
		if !dueAt(plan, now) {
			continue
		}
		runTaskPlan(plan)
	}
}

// dueAt 判断计划是否到点：完整匹配 cron 字段（5 段分钟级 / 6 段秒级），
// 且避免同一秒/同一分钟窗口内重复执行；@every 按间隔判定。
func dueAt(plan *models.TaskPlanList, now time.Time) bool {
	if plan == nil {
		return false
	}
	schedule, err := parseCronSchedule(plan.CronExpression)
	if err != nil {
		log.Printf("[TaskPlan] cron 表达式解析失败，跳过: %q: %v", plan.CronExpression, err)
		return false
	}
	last := plan.PrevTime
	if schedule.isEvery {
		if last.IsZero() {
			return true
		}
		return now.Sub(last) >= schedule.every
	}
	if !schedule.matches(now) {
		return false
	}
	if !last.IsZero() {
		if schedule.hasSeconds {
			if !now.Truncate(time.Second).After(last.Truncate(time.Second)) {
				return false
			}
		} else if !now.Truncate(time.Minute).After(last.Truncate(time.Minute)) {
			return false
		}
	}
	return true
}

// runTaskPlan 调度触发执行单个计划动作，仅成功时更新执行计数与上次执行时间。
func runTaskPlan(plan *models.TaskPlanList) {
	if plan == nil {
		return
	}
	_, err := executeTaskPlan(context.Background(), plan, "schedule", "")
	if err != nil {
		if errors.Is(err, errPlanAlreadyRunning) {
			return
		}
		log.Printf("[TaskPlan] 计划 [%s] 执行失败: %v", plan.TaskName, err)
	}
}

// TaskPlanRunNow 手动触发入口（兼容包装）：走与调度相同的执行器，带触发者与审计记录。
func TaskPlanRunNow(plan *models.TaskPlanList, actorUUID string) error {
	_, err := executeTaskPlan(context.Background(), plan, "manual", actorUUID)
	return err
}

// RunTaskPlanNow 带 context 的手动执行入口，返回执行记录。
func RunTaskPlanNow(ctx context.Context, plan *models.TaskPlanList, actorUUID string) (*models.TaskPlanRun, error) {
	if ctx == nil {
		ctx = context.Background()
	}
	return executeTaskPlan(ctx, plan, "manual", actorUUID)
}

// planLockKey 任务计划执行锁键（优先 task_uuid，其次 id）。
func planLockKey(plan *models.TaskPlanList) string {
	if plan == nil {
		return ""
	}
	if strings.TrimSpace(plan.TaskUuid) != "" {
		return "uuid:" + plan.TaskUuid
	}
	return fmt.Sprintf("id:%d", plan.ID)
}

// acquirePlanLease 获取数据库租约锁（多实例部署防重入），返回释放函数。
func acquirePlanLease(db *gorm.DB, taskUUID, owner string, ttl time.Duration) (func(), error) {
	if db == nil || strings.TrimSpace(taskUUID) == "" {
		return func() {}, nil
	}
	if !db.Migrator().HasTable(&models.TaskPlanLease{}) {
		if err := db.AutoMigrate(&models.TaskPlanLease{}); err != nil {
			return func() {}, nil
		}
	}
	now := time.Now()
	locked := false
	err := db.Transaction(func(tx *gorm.DB) error {
		var lease models.TaskPlanLease
		findErr := tx.Where("task_uuid = ?", taskUUID).First(&lease).Error
		if findErr != nil {
			if !errors.Is(findErr, gorm.ErrRecordNotFound) {
				return findErr
			}
			newLease := models.TaskPlanLease{TaskUuid: taskUUID, Owner: owner, LockedUntil: now.Add(ttl), UpdatedAt: now}
			if err := tx.Create(&newLease).Error; err != nil {
				return err
			}
			locked = true
			return nil
		}
		if lease.LockedUntil.After(now) && lease.Owner != owner {
			return errPlanAlreadyRunning
		}
		update := tx.Model(&models.TaskPlanLease{}).Where("task_uuid = ?", taskUUID).
			Updates(map[string]interface{}{"owner": owner, "locked_until": now.Add(ttl), "updated_at": now})
		if update.Error != nil {
			return update.Error
		}
		locked = true
		return nil
	})
	if err != nil {
		return func() {}, err
	}
	if !locked {
		return func() {}, errPlanAlreadyRunning
	}
	return func() {
		_ = db.Where("task_uuid = ? AND owner = ?", taskUUID, owner).Delete(&models.TaskPlanLease{}).Error
	}, nil
}

// executeTaskPlan 统一执行器：加锁、创建运行记录、按计划隔离执行动作、
// 记录结果并仅成功时更新 prev_time/execute_times。
func executeTaskPlan(ctx context.Context, plan *models.TaskPlanList, triggerType, actorUUID string) (*models.TaskPlanRun, error) {
	if plan == nil {
		return nil, errors.New("taskplan: 任务计划为空")
	}
	if ctx == nil {
		ctx = context.Background()
	}
	lockKey := planLockKey(plan)
	if _, loaded := runningPlans.LoadOrStore(lockKey, struct{}{}); loaded {
		return nil, errPlanAlreadyRunning
	}
	defer runningPlans.Delete(lockKey)

	db := models.EnsureDB()
	owner := fmt.Sprintf("pid-%d-%d", time.Now().UnixNano(), plan.ID)
	releaseLease, leaseErr := acquirePlanLease(db, plan.TaskUuid, owner, 10*time.Minute)
	if leaseErr != nil {
		return nil, leaseErr
	}
	defer releaseLease()

	startedAt := time.Now()
	run := &models.TaskPlanRun{
		RunUuid:     fmt.Sprintf("run-%d-%d", startedAt.UnixNano(), plan.ID),
		TaskUuid:    plan.TaskUuid,
		ProjectUuid: plan.ProjectUuid,
		TaskName:    plan.TaskName,
		TriggerType: triggerType,
		ActorUuid:   actorUUID,
		Status:      "running",
		StartedAt:   startedAt,
	}
	if db != nil {
		if !db.Migrator().HasTable(&models.TaskPlanRun{}) {
			_ = db.AutoMigrate(&models.TaskPlanRun{})
		}
		if err := db.Create(run).Error; err != nil {
			log.Printf("[TaskPlan] 创建执行记录失败: %v", err)
		}
	}

	actionErr := executeTaskPlanAction(ctx, plan, triggerType, actorUUID)
	finishedAt := time.Now()
	run.DurationMs = finishedAt.Sub(startedAt).Milliseconds()
	run.FinishedAt = finishedAt
	if actionErr != nil {
		run.Status = "failed"
		run.Error = actionErr.Error()
	} else {
		run.Status = "success"
		run.Error = ""
	}
	if db != nil && run.ID != 0 {
		_ = db.Model(&models.TaskPlanRun{}).Where("id = ?", run.ID).
			Updates(map[string]interface{}{
				"status":      run.Status,
				"error":       run.Error,
				"finished_at": finishedAt,
				"duration_ms": run.DurationMs,
				"updated_at":  finishedAt,
			}).Error
	}

	if actionErr == nil && db != nil {
		updates := map[string]interface{}{
			"execute_times": plan.ExecuteTimes + 1,
			"prev_time":     finishedAt,
			"updated_at":    finishedAt,
		}
		if err := db.Model(&models.TaskPlanList{}).Where("id = ?", plan.ID).Updates(updates).Error; err != nil {
			log.Printf("[TaskPlan] 更新任务计划执行记录失败 id=%d: %v", plan.ID, err)
		} else {
			plan.ExecuteTimes++
			plan.PrevTime = finishedAt
		}
	}
	if plan.IsNotify == 1 {
		log.Printf("[TaskPlan] 任务 [%s] 执行完成 status=%s", plan.TaskName, run.Status)
	}
	return run, actionErr
}

// isPlanRunning 判断计划当前是否正在运行。
func isPlanRunning(plan *models.TaskPlanList) bool {
	_, ok := runningPlans.Load(planLockKey(plan))
	return ok
}

// parseCronField 解析单个 cron 字段（支持 *、?、*/n、a、a-b、a,b,c），
// 返回命中的取值集合；ok=false 表示字段非法。
func parseCronField(field string, min, max int) (map[int]bool, bool) {
	field = strings.TrimSpace(field)
	if field == "" {
		return nil, false
	}
	set := make(map[int]bool)
	for _, part := range strings.Split(field, ",") {
		part = strings.TrimSpace(part)
		if part == "" {
			return nil, false
		}
		step := 1
		if i := strings.IndexByte(part, '/'); i >= 0 {
			if i+1 >= len(part) {
				return nil, false
			}
			number, err := strconv.Atoi(part[i+1:])
			if err != nil || number <= 0 {
				return nil, false
			}
			step = number
			part = part[:i]
		}
		lo, hi := min, max
		switch {
		case part == "*" || part == "?" || part == "":
		case strings.Contains(part, "-"):
			bounds := strings.SplitN(part, "-", 2)
			lowValue, lowErr := strconv.Atoi(strings.TrimSpace(bounds[0]))
			highValue, highErr := strconv.Atoi(strings.TrimSpace(bounds[1]))
			if lowErr != nil || highErr != nil || lowValue > highValue {
				return nil, false
			}
			lo, hi = lowValue, highValue
		default:
			nextNumber, err := strconv.Atoi(part)
			if err != nil {
				return nil, false
			}
			if step > 1 {
				lo, hi = nextNumber, max
			} else {
				lo, hi = nextNumber, nextNumber
			}
		}
		if lo < min || hi > max {
			return nil, false
		}
		for fieldValue := lo; fieldValue <= hi; fieldValue += step {
			set[fieldValue] = true
		}
	}
	return set, len(set) > 0
}

// cronSchedule 解析后的 cron 调度计划。
type cronSchedule struct {
	isEvery     bool
	every       time.Duration
	hasSeconds  bool
	fields      []map[int]bool
	months      map[int]bool
	weekdays    map[int]bool
	daysOfMonth map[int]bool
}

// parseCronSchedule 解析 5 段（分 时 日 月 周）或 6 段（秒 分 时 日 月 周）cron，
// 以及 @every 间隔表达式。
func parseCronSchedule(expr string) (*cronSchedule, error) {
	expr = strings.TrimSpace(expr)
	if expr == "" {
		return nil, errors.New("cron 表达式为空")
	}
	if strings.HasPrefix(expr, "@every") {
		intervalText := strings.TrimSpace(strings.TrimPrefix(expr, "@every"))
		duration, err := time.ParseDuration(intervalText)
		if err != nil || duration <= 0 {
			return nil, fmt.Errorf("非法的 @every 间隔: %q", expr)
		}
		return &cronSchedule{isEvery: true, every: duration}, nil
	}
	fields := strings.Fields(expr)
	if len(fields) != 5 && len(fields) != 6 {
		return nil, fmt.Errorf("cron 表达式必须为 5 段或 6 段: %q", expr)
	}
	schedule := &cronSchedule{}
	if len(fields) == 6 {
		schedule.hasSeconds = true
	}
	ranges := [][2]int{{0, 59}, {0, 59}, {0, 23}, {1, 31}, {1, 12}, {0, 7}}
	offset := 0
	if len(fields) == 5 {
		offset = 1
	}
	parsed := make([]map[int]bool, 6)
	for index, field := range fields {
		rangeSpec := ranges[index+offset]
		values, ok := parseCronField(field, rangeSpec[0], rangeSpec[1])
		if !ok {
			return nil, fmt.Errorf("cron 字段 %q 非法（范围 %d-%d）", field, rangeSpec[0], rangeSpec[1])
		}
		parsed[index+offset] = values
	}
	if schedule.hasSeconds {
		schedule.fields = parsed[0:3]
	} else {
		schedule.fields = parsed[1:3]
	}
	schedule.daysOfMonth = parsed[3]
	schedule.months = parsed[4]
	schedule.weekdays = parsed[5]
	return schedule, nil
}

// matches 完整匹配给定时间到 cron 各字段（日/周采用经典 OR 语义）。
func (schedule *cronSchedule) matches(timestamp time.Time) bool {
	if schedule == nil || schedule.isEvery {
		return false
	}
	values := []int{}
	if schedule.hasSeconds {
		values = append(values, timestamp.Second())
	}
	values = append(values, timestamp.Minute(), timestamp.Hour())
	for index, fieldValue := range values {
		if !schedule.fields[index][fieldValue] {
			return false
		}
	}
	if !schedule.months[int(timestamp.Month())] {
		return false
	}
	dayAll := len(schedule.daysOfMonth) == 31
	weekdayAll := len(schedule.weekdays) == 8 || len(schedule.weekdays) == 7
	dayMatch := schedule.daysOfMonth[timestamp.Day()]
	weekdayMatch := schedule.weekdayMatches(int(timestamp.Weekday()))
	if dayAll && weekdayAll {
		return true
	}
	if dayAll {
		return weekdayMatch
	}
	if weekdayAll {
		return dayMatch
	}
	return dayMatch || weekdayMatch
}

func (schedule *cronSchedule) weekdayMatches(weekday int) bool {
	if schedule.weekdays[weekday] {
		return true
	}
	if weekday == 0 && schedule.weekdays[7] {
		return true
	}
	return false
}

// ValidateCronExpression 校验 cron 表达式（5/6 段或 @every），非法返回带原因错误。
func ValidateCronExpression(expr string) error {
	_, err := parseCronSchedule(expr)
	return err
}

// parseCron 解析 cron 表达式兼容入口：
// 返回（分钟命中集合，@every 调度间隔）。非法表达式 ok=false。
func parseCron(expr string) (map[int]bool, time.Duration, bool) {
	schedule, err := parseCronSchedule(expr)
	if err != nil {
		return nil, 0, false
	}
	if schedule.isEvery {
		return nil, schedule.every, true
	}
	minuteIndex := 0
	if schedule.hasSeconds {
		minuteIndex = 1
	}
	return schedule.fields[minuteIndex], 0, true
}

// cronInterval 返回 @every 表达式的调度间隔（分钟/秒级 cron 返回 0）。
func cronInterval(expr string) (time.Duration, bool) {
	expr = strings.TrimSpace(expr)
	if !strings.HasPrefix(expr, "@every") {
		return 0, ValidateCronExpression(expr) == nil
	}
	schedule, err := parseCronSchedule(expr)
	if err != nil {
		return 0, false
	}
	return schedule.every, true
}

// cronMinuteMatch 判断时间是否命中 cron 的分钟字段（解析失败返回 false 并记日志）。
func cronMinuteMatch(expr string, timestamp time.Time) bool {
	schedule, err := parseCronSchedule(expr)
	if err != nil {
		log.Printf("[TaskPlan] cron 表达式解析失败，跳过: %q", expr)
		return false
	}
	if schedule.isEvery {
		return true
	}
	return schedule.matches(timestamp)
}
