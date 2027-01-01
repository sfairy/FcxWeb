// Package TaskPlan —— 任务计划调度（Taskplan.go）。
//
// 逆向还原依据：legacy/analysis/symbols.json 的 task/TaskPlan 符号族
// （RegisterTaskPlans / StopTaskPlans / TaskPlanPthread / WaitTaskPlans / getAllTaskPlan）；
// models/TaskPlanModel.go TaskPlanList（task_plan_list 表）。
//
// 语义：调度协程按周期扫描 task_plan_list，解析 cron_expression
// （分钟级 5 段 + @every 风格）判断到点即执行任务动作、累加 execute_times；
// status=0 的计划不执行；解析失败的计划记日志跳过。
package taskplan

import (
	"context"
	"log"
	"strconv"
	"strings"
	"sync"
	"time"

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
)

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

// TaskPlanPthread 调度主循环（阻塞，每 15 秒扫描一次到点计划，ctx 由 StopTaskPlans 取消）。
func TaskPlanPthread() {
	ctlMu.Lock()
	pthreadValue := ctl
	ctlMu.Unlock()
	if pthreadValue == nil {
		return
	}
	ticker := time.NewTicker(15 * time.Second)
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

// loop 调度循环：每 tick 执行到点计划，ctx 取消后退出。
func (currentTaskPlanCtl *taskPlanCtl) loop(ctx context.Context) {
	defer close(currentTaskPlanCtl.done)
	ticker := time.NewTicker(15 * time.Second)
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

// runDue 执行所有到点计划。
func (currentTaskPlanCtl *taskPlanCtl) runDue(now time.Time) {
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

// dueAt 判断计划是否到点：cron 命中 now 所在分钟，
// 且距上次执行（prev_time）至少 1 分钟（@every 则至少一个调度间隔），
// 避免同一触发窗口内 15 秒扫描重复执行。
func dueAt(plan *models.TaskPlanList, now time.Time) bool {
	interval, ok := cronInterval(plan.CronExpression)
	if !ok {
		return false
	}
	cur := now.Truncate(time.Minute)
	last := plan.PrevTime.Truncate(time.Minute)
	if !last.IsZero() {
		if interval > 0 {
			if now.Sub(plan.PrevTime) < interval {
				return false
			}
		} else if !cur.After(last) {
			return false
		}
	}
	return cronMinuteMatch(plan.CronExpression, cur)
}

// runTaskPlan 执行单个计划动作并更新执行计数与上次执行时间。
func runTaskPlan(plan *models.TaskPlanList) {
	db := models.EnsureDB()
	now := time.Now()
	switch plan.TaskContent {
	case 1:
		SqliteSQLDump()
	case 2:
		MysqlSQLDump()
	case 3:
		SyncNTPTime()
	case 4:
		backupDb()
	case 5:
		delHistoryData(plan.KeepHistoryDay)
	case 6:
		delAlarmHistoryData(plan.KeepHistoryDay)
	case 7:
		checkDirSize(plan.MaxDirSize)
	case 8:
		execScriptTimely()
	case 9:
		exportReportTemplete()
	case 10:
		exportSQLReportTemplete()
	case 11:
		setDeviceData()
	case 12:
		syncSystemTime()
	case 13:
		SendEmailAttach()
	default:
		log.Printf("[TaskPlan] 未知任务内容 task_type=%d: %s", plan.TaskType, plan.TaskName)
		return
	}
	if db != nil {
		if err := db.Model(&models.TaskPlanList{}).Where("id = ?", plan.ID).
			Updates(map[string]interface{}{
				"execute_times": plan.ExecuteTimes + 1,
				"prev_time":     now,
			}).Error; err != nil {
			log.Printf("[TaskPlan] 更新任务计划执行记录失败 id=%d: %v", plan.ID, err)
		}
	}
	if plan.IsNotify == 1 {
		log.Printf("[TaskPlan] 任务 [%s] 执行完成", plan.TaskName)
	}
}

// parseCronField 解析单个 cron 字段（支持 *、*/n、a、a-b、a,b,c），
// 返回命中的取值集合；ok=false 表示字段非法。
func parseCronField(field string, min, max int) (map[int]bool, bool) {
	set := make(map[int]bool)
	for _, part := range strings.Split(field, ",") {
		step := 1
		if i := strings.IndexByte(part, '/'); i >= 0 {
			number, err := strconv.Atoi(part[i+1:])
			if err != nil || number <= 0 {
				return nil, false
			}
			step = number
			part = part[:i]
		}
		lo, hi := min, max
		switch {
		case part == "*" || part == "":
		case strings.Contains(part, "-"):
			bounds := strings.SplitN(part, "-", 2)
			currentNumber, fieldError := strconv.Atoi(bounds[0])
			previousNumber, currentFieldError := strconv.Atoi(bounds[1])
			if fieldError != nil || currentFieldError != nil || currentNumber > previousNumber {
				return nil, false
			}
			lo, hi = currentNumber, previousNumber
		default:
			nextNumber, err := strconv.Atoi(part)
			if err != nil {
				return nil, false
			}
			lo, hi = nextNumber, nextNumber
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

// parseCron 解析 5 段分钟级 cron 或 @every 表达式，
// 返回（分钟命中集合，调度间隔）。非法表达式 ok=false。
func parseCron(expr string) (map[int]bool, time.Duration, bool) {
	expr = strings.TrimSpace(expr)
	switch {
	case expr == "":
		return nil, 0, false
	case strings.HasPrefix(expr, "@every"):
		cronValue, err := time.ParseDuration(strings.TrimSpace(strings.TrimPrefix(expr, "@every")))
		if err != nil || cronValue <= 0 {
			return nil, 0, false
		}
		return nil, cronValue, true
	}
	fields := strings.Fields(expr)
	if len(fields) != 5 {
		return nil, 0, false
	}
	minute, ok := parseCronField(fields[0], 0, 59)
	if !ok {
		return nil, 0, false
	}
	return minute, 0, true
}

// cronInterval 返回 @every 表达式的调度间隔（分钟级 cron 返回 0）。
func cronInterval(expr string) (time.Duration, bool) {
	expr = strings.TrimSpace(expr)
	if !strings.HasPrefix(expr, "@every") {
		return 0, true
	}
	intervalValue, err := time.ParseDuration(strings.TrimSpace(strings.TrimPrefix(expr, "@every")))
	if err != nil || intervalValue <= 0 {
		return 0, false
	}
	return intervalValue, true
}

// cronMinuteMatch 判断时间是否命中 cron 的分钟字段（解析失败返回 false 并记日志）。
func cronMinuteMatch(expr string, timestamp time.Time) bool {
	if strings.HasPrefix(strings.TrimSpace(expr), "@every") {
		return true
	}
	minute, _, operationSucceeded := parseCron(expr)
	if !operationSucceeded {
		log.Printf("[TaskPlan] cron 表达式解析失败，跳过: %q", expr)
		return false
	}
	return minute[timestamp.Minute()]
}
