// Package recipe —— ISMServer 逆向还原（audit.go）。
// 审计链完整性校验。
package recipe

import (
	"errors"

	"ISMServer/models"
)

// VerifyAuditChain 校验配方的执行审计链完整性：
// 从最早一条执行记录开始，逐条比对 prev_hash 与前一条的 hash，
// 并验证自身 hash 与 ExecutionHashInput 重算结果一致。
// 返回首个不一致的执行 UUID；链完整时返回空串与 nil。
func VerifyAuditChain(recipeUUID string) (string, error) {
	db := models.DB
	if db == nil {
		return "", errors.New("recipe: 数据库未初始化")
	}
	var list []*models.DataRecipeExecution
	if err := db.Where("recipe_uuid = ?", recipeUUID).Order("id ASC").Find(&list).Error; err != nil {
		return "", err
	}
	prevHash := ""
	for _, value := range list {
		value2 := executionFromModel(value)
		if value2 == nil {
			continue
		}
		if value2.PrevHash != prevHash {
			return value2.ExecutionUUID, errors.New("recipe: 审计链前驱哈希不匹配")
		}
		if value2.Hash != ComputeHash(ExecutionHashInput(*value2)) {
			return value2.ExecutionUUID, errors.New("recipe: 审计链自身哈希校验失败")
		}
		prevHash = value2.Hash
	}
	return "", nil
}
