package recipe

import (
	"errors"
	"strings"
	"time"

	"fcxweb/backend/internal/models"
)

// SaveSchedule 创建或更新配方调度计划（校验 cron、配方与项目归属）。
func (service *Service) SaveSchedule(schedule *Schedule) (*models.DataRecipeSchedule, error) {
	if schedule == nil {
		return nil, errors.New("recipe: 调度计划为空")
	}
	schedule.RecipeUUID = strings.TrimSpace(schedule.RecipeUUID)
	schedule.ProjectUUID = strings.TrimSpace(schedule.ProjectUUID)
	schedule.CronExpression = strings.TrimSpace(schedule.CronExpression)
	repo := service.repository()
	recipeRow, err := repo.Get(schedule.RecipeUUID)
	if err != nil {
		return nil, err
	}
	if schedule.ProjectUUID == "" {
		schedule.ProjectUUID = recipeRow.ProjectUuid
	}
	if recipeRow.ProjectUuid != "" && schedule.ProjectUUID != recipeRow.ProjectUuid {
		return nil, errors.New("recipe: 配方不属于当前项目")
	}
	if err := ValidateSchedule(schedule); err != nil {
		return nil, err
	}
	if strings.TrimSpace(schedule.ScheduleUUID) != "" {
		if existing, gerr := repo.GetSchedule(schedule.ScheduleUUID); gerr == nil && existing != nil {
			if existing.ProjectUuid != "" && existing.ProjectUuid != schedule.ProjectUUID {
				return nil, errors.New("recipe: 调度计划不属于当前项目")
			}
			enabled := schedule.Enabled
			if err := repo.UpdateSchedule(schedule.ScheduleUUID, schedule.Name, schedule.CronExpression, schedule.BatchNo, &enabled); err != nil {
				return nil, err
			}
			return repo.GetSchedule(schedule.ScheduleUUID)
		}
	}
	return repo.CreateSchedule(schedule)
}

// DeleteSchedule 删除调度计划。
func (service *Service) DeleteSchedule(scheduleUUID string) error {
	return service.repository().DeleteSchedule(scheduleUUID)
}

// ListSchedules 按项目与配方查询调度计划。
func (service *Service) ListSchedules(projectUUID, recipeUUID string) ([]*models.DataRecipeSchedule, error) {
	return service.repository().ListSchedules(projectUUID, recipeUUID)
}

// RollbackDefinition 校验项目归属后回滚到指定历史版本。
func (service *Service) RollbackDefinition(recipeUUID, targetVersionUUID, projectUUID string) (*models.DataRecipeVersion, error) {
	recipeRow, err := service.repository().Get(recipeUUID)
	if err != nil {
		return nil, err
	}
	if projectUUID != "" && recipeRow.ProjectUuid != "" && recipeRow.ProjectUuid != projectUUID {
		return nil, errors.New("recipe: 配方不属于当前项目")
	}
	return service.repository().Rollback(recipeUUID, targetVersionUUID)
}

// MarkScheduleRun 记录调度最近执行时间。
func (service *Service) MarkScheduleRun(scheduleUUID string, at time.Time) error {
	return service.repository().MarkScheduleRun(scheduleUUID, at)
}
