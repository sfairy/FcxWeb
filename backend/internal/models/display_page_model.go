// Package models —— ISMServer 逆向还原（组态页面组 display_model_layer）。
// 依据: legacy/analysis/symbols.json（pclntab 确证 models.DisplayModelPageAdd / DisplayModelPageEdit /
// DisplayModelPageDel / DisplayModelPageSetHome / DisplayModelPageSort、
// nextDisplayModelPageSortOrder、ensureDisplayModelLayerSortOrder），
// legacy/analysis/schema.sql（display_model_layer 含 page_id / page_name / is_home / page_type /
// sort_order / is_login 列）。
package models

import (
	"errors"
	"fcxweb/backend/internal/utils/randutil"
	"strings"

	"gorm.io/gorm"
)

// displayModelPageHomeYes / displayModelPageHomeNo —— is_home 取值：1 为默认首页页签
const (
	displayModelPageHomeYes = 1
	displayModelPageHomeNo  = 0
)

// ensureDisplayModelLayerSortOrder 幂等补齐 display_model_layer.sort_order 列。
// 早期库无该列（页签顺序仅靠 created_at 推断），此处用 ALTER TABLE 补默认 0。
func ensureDisplayModelLayerSortOrder() error {
	db := ensureDB()
	var count int64
	if err := db.Raw("SELECT COUNT(*) FROM pragma_table_info('display_model_layer') WHERE name = 'sort_order'").Scan(&count).Error; err != nil {
		return err
	}
	if count > 0 {
		return nil
	}
	if err := db.Exec("ALTER TABLE display_model_layer ADD COLUMN sort_order INTEGER NOT NULL DEFAULT 0").Error; err != nil {
		if isDuplicateColumnError(err) {
			return nil
		}
		return err
	}
	return nil
}

// nextDisplayModelPageSortOrder 计算组态模型下一个页签的排序号：
// 取该模型现有页签 sort_order 最大值 +1（无页签时从 0 开始）。
func nextDisplayModelPageSortOrder(modelId string) (int, error) {
	var maxOrder int
	err := ensureDB().Model(&DisplayModelLayer{}).
		Where("model_id = ?", modelId).
		Select("COALESCE(MAX(sort_order), -1)").
		Scan(&maxOrder).Error
	if err != nil {
		return 0, err
	}
	if maxOrder < 0 {
		maxOrder = -1
	}
	return maxOrder + 1, nil
}

// DisplayModelPageAdd 在指定组态模型下新增页签（图层）：
// 补齐 page_id / sort_order，未指定 page_id 时用随机串；首页标志置 0。
func DisplayModelPageAdd(displayModelLayer *DisplayModelLayer) error {
	if displayModelLayer == nil {
		return errors.New("组态页签为空")
	}
	if err := ensureDisplayModelLayerSortOrder(); err != nil {
		return err
	}
	displayModelLayer.PageName = strings.Join(strings.Fields(displayModelLayer.PageName), " ")
	if strings.TrimSpace(displayModelLayer.PageName) == "" {
		return errors.New("组态页签名称不能为空")
	}
	if strings.TrimSpace(displayModelLayer.ModelId) == "" {
		return errors.New("组态页签缺少 model_id")
	}
	if strings.TrimSpace(displayModelLayer.PageId) == "" {
		displayModelLayer.PageId = randutil.RandString(16)
	}
	displayModelLayer.IsHome = displayModelPageHomeNo
	if displayModelLayer.SortOrder == 0 {
		order, err := nextDisplayModelPageSortOrder(displayModelLayer.ModelId)
		if err != nil {
			return err
		}
		displayModelLayer.SortOrder = order
	}
	if displayModelLayer.Layer == "" {
		displayModelLayer.Layer = "{}"
	}
	if displayModelLayer.Components == "" {
		displayModelLayer.Components = "[]"
	}
	return ensureDB().Create(displayModelLayer).Error
}

// DisplayModelPageEdit 更新组态页签：按主键定位，仅允许改名称/图层/组件/登录可见位，
// 页签归属（model_id）与首页标志不在此改动（首页走 DisplayModelPageSetHome）。
func DisplayModelPageEdit(displayModelLayer *DisplayModelLayer) error {
	if displayModelLayer == nil {
		return errors.New("组态页签为空")
	}
	var exist DisplayModelLayer
	if err := ensureDB().First(&exist, displayModelLayer.ID).Error; err != nil {
		return err
	}
	return ensureDB().Model(&DisplayModelLayer{}).Where("id = ?", displayModelLayer.ID).
		Updates(map[string]interface{}{
			"page_name":  strings.Join(strings.Fields(displayModelLayer.PageName), " "),
			"layer":      displayModelLayer.Layer,
			"components": displayModelLayer.Components,
			"page_type":  displayModelLayer.PageType,
			"is_login":   displayModelLayer.IsLogin,
			"sort_order": displayModelLayer.SortOrder,
		}).Error
}

// DisplayModelPageDel 删除组态页签（事务）：删除自身；若删的是首页页签，
// 则把剩余页签中的第一个顺延为首页，避免出现无首页的组态。
func DisplayModelPageDel(recordID uint) error {
	var displayModelLayer DisplayModelLayer
	db := ensureDB()
	if err := db.First(&displayModelLayer, recordID).Error; err != nil {
		return err
	}
	if err := ensureDisplayModelLayerSortOrder(); err != nil {
		return err
	}
	return db.Transaction(func(tx *gorm.DB) error {
		if err := tx.Delete(&displayModelLayer).Error; err != nil {
			return err
		}
		if displayModelLayer.IsHome != displayModelPageHomeYes {
			return nil
		}
		var next DisplayModelLayer
		err := tx.Where("model_id = ?", displayModelLayer.ModelId).Order("sort_order ASC").First(&next).Error
		if err != nil {
			// 组态已无页签：无需指定首页
			return nil
		}
		return tx.Model(&DisplayModelLayer{}).Where("id = ?", next.ID).
			Update("is_home", displayModelPageHomeYes).Error
	})
}

// DisplayModelPageSetHome 设置默认首页页签（事务）：同一模型下先全部清零，再把目标页签置 1，
// 保证 is_home 在模型内唯一。
func DisplayModelPageSetHome(modelId string, pageId string) error {
	if strings.TrimSpace(modelId) == "" || strings.TrimSpace(pageId) == "" {
		return errors.New("model_id / page_id 不能为空")
	}
	db := ensureDB()
	return db.Transaction(func(tx *gorm.DB) error {
		var target DisplayModelLayer
		if err := tx.Where("model_id = ? AND page_id = ?", modelId, pageId).First(&target).Error; err != nil {
			return err
		}
		if err := tx.Model(&DisplayModelLayer{}).Where("model_id = ?", modelId).
			Update("is_home", displayModelPageHomeNo).Error; err != nil {
			return err
		}
		return tx.Model(&DisplayModelLayer{}).Where("id = ?", target.ID).
			Update("is_home", displayModelPageHomeYes).Error
	})
}

// DisplayModelPageSortPage 页签排序项（前端拖拽后的顺序）
type DisplayModelPageSortPage struct {
	PageId    string
	SortOrder int
}

// DisplayModelPageSort 批量保存页签顺序（事务）：按传入顺序重写 sort_order，
// 保证与前端拖拽结果一致。
func DisplayModelPageSort(modelId string, pages []DisplayModelPageSortPage) error {
	if strings.TrimSpace(modelId) == "" {
		return errors.New("model_id 不能为空")
	}
	if err := ensureDisplayModelLayerSortOrder(); err != nil {
		return err
	}
	db := ensureDB()
	return db.Transaction(func(tx *gorm.DB) error {
		for i, sortValue := range pages {
			order := sortValue.SortOrder
			if order == 0 {
				order = i
			}
			if err := tx.Model(&DisplayModelLayer{}).
				Where("model_id = ? AND page_id = ?", modelId, sortValue.PageId).
				Update("sort_order", order).Error; err != nil {
				return err
			}
		}
		return nil
	})
}

// DisplayModelPageList 按组态模型查询页签列表（按 sort_order 升序）
func DisplayModelPageList(modelId string) ([]*DisplayModelLayer, error) {
	if err := ensureDisplayModelLayerSortOrder(); err != nil {
		return nil, err
	}
	var displayModelLayerList []*DisplayModelLayer
	err := ensureDB().Where("model_id = ?", modelId).Order("sort_order ASC").Find(&displayModelLayerList).Error
	return displayModelLayerList, err
}
