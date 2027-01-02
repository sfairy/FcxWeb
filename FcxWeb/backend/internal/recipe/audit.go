// Package recipe —— FcxWeb 逆向还原（Audit.go）。
// 审计链完整性校验。
package recipe

import (
	"errors"

	"fcxweb/backend/internal/models"
)

// GenesisHash 审计链创世前驱值（首条执行记录 prev_hash）。
const GenesisHash = "0000000000000000000000000000000000000000000000000000000000000000"

// VerifyAuditChain 校验配方的执行审计链完整性：
// 从最早一条执行记录开始，逐条比对 prev_hash 与前一条的 hash，
// 并验证自身 hash 与 ExecutionHashInput 重算结果一致。
// 返回首个不一致的执行 UUID；链完整时返回空串与 nil。
func VerifyAuditChain(recipeUUID string) (string, error) {
	db := models.DB
	if db == nil {
		return "", errors.New("recipe: 数据库未初始化")
	}
	var dataRecipeExecutionList []*models.DataRecipeExecution
	if err := db.Where("recipe_uuid = ?", recipeUUID).Order("id ASC").Find(&dataRecipeExecutionList).Error; err != nil {
		return "", err
	}
	prevHash := GenesisHash
	for _, chainValue := range dataRecipeExecutionList {
		currentChainValue := executionFromModel(chainValue)
		if currentChainValue == nil {
			continue
		}
		if currentChainValue.PrevHash != prevHash {
			return currentChainValue.ExecutionUUID, errors.New("recipe: 审计链前驱哈希不匹配")
		}
		if currentChainValue.Hash != ComputeHash(ExecutionHashInput(*currentChainValue)) {
			return currentChainValue.ExecutionUUID, errors.New("recipe: 审计链自身哈希校验失败")
		}
		prevHash = currentChainValue.Hash
	}
	return "", nil
}
