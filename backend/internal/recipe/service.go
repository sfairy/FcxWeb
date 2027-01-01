// Package recipe —— ISMServer 逆向还原（Service.go）。
//
// 二进制确证名（legacy/analysis/symbols.json）：
//   - ISMServer/recipe.(*Service).validate        （未导出方法，receiver *Service）
//   - ISMServer/recipe.(*Service).Execute         （已存在则不重复声明）
//
// 本文件补齐 *Service 类型与其入参校验方法 validate。
// 语义：配方（数据下发模板）服务的门面——持有仓储与设备执行器，
// validate 负责「定义/版本/审批/调度」四类入参的下发前校验。
// 依据：recipe/doMain.go（ValidateDefinition/ValidateDraft/ValidateSchedule）、
// recipe/GormRepository.go（GormRepository 方法集）、recipe/Executor.go（DeviceExecutor）。
package recipe

import (
	"errors"
	"fmt"
	"strings"
)

// Service 数据配方服务门面。
// 零值可用：Repository/Executor 为 nil 时按默认实现取用。
type Service struct {
	// Repository 持久化仓储；nil 时由 repository 惰性取全局 DB
	Repository *GormRepository
	// Executor 设备执行器（写入 + 回读校验）
	Executor *DeviceExecutor
}

// NewService 创建配方服务，附带默认仓储与执行器。
func NewService() *Service {
	return &Service{
		Repository: NewRepository(),
		Executor:   NewDeviceExecutor(nil, nil),
	}
}

// repository 返回可用仓储（nil 兜底）。
func (service *Service) repository() *GormRepository {
	if service == nil || service.Repository == nil {
		return NewRepository()
	}
	return service.Repository
}

// executor 返回可用执行器（nil 兜底）。
func (service *Service) executor() *DeviceExecutor {
	if service == nil || service.Executor == nil {
		return NewDeviceExecutor(nil, nil)
	}
	return service.Executor
}

// validate 校验配方下发入参（二进制确证名 + 推断签名/实现）。
//
// kind 取值：define（草稿定义）、version（发布版本）、schedule（调度计划）。
// - define：走 ValidateDraft（含编号规则）并检查编号是否被其他配方占用；
// - version：版本号非空、内容哈希非空、明细可执行；
// - schedule：走 ValidateSchedule（含 cron 解析）。
// 校验失败返回可读错误，调用方据此拒绝落库/下发。
func (service *Service) validate(kind string, definition *Definition, version *Version, sch *Schedule) error {
	switch strings.TrimSpace(strings.ToLower(kind)) {
	case "define", "":
		if definition == nil {
			return errors.New("recipe: 定义为空")
		}
		if err := ValidateDraft(definition); err != nil {
			return err
		}
		repo := service.repository()
		if repo.RecipeNoExists(definition.RecipeNo, definition.RecipeUUID) {
			return fmt.Errorf("recipe: 配方编号 %s 已被占用", normalizeRecipeHeader(definition.RecipeNo))
		}
		return nil
	case "version":
		if version == nil {
			return errors.New("recipe: 版本为空")
		}
		if strings.TrimSpace(version.Version) == "" {
			return errors.New("recipe: 版本号不能为空")
		}
		if strings.TrimSpace(version.ContentHash) == "" {
			return errors.New("recipe: 版本内容哈希不能为空")
		}
		return ensureExecutable(version)
	case "schedule":
		return ValidateSchedule(sch)
	default:
		return fmt.Errorf("recipe: 未知校验类型 %q", kind)
	}
}
