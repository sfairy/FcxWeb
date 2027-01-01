// Package reporting —— ISMServer 逆向还原（Registry.go）。
//
// 数据集注册表类型定义：Provider.go 使用 DatasetRegistry / datasetProvider /
// datasetItem / provider / Catalog，此处补齐类型与缺失辅助函数。
package reporting

import (
	"context"
	"strings"
	"sync"
	"time"
)

// datasetProvider 数据集查询提供者接口。
type datasetProvider interface {
	// Query 执行数据集查询，返回结果集（rows/columns 约定）。
	Query(ctx context.Context, query map[string]any) (map[string]any, error)
}

// datasetItem 注册项。
type datasetItem struct {
	pointValue datasetProvider
	desc       string
}

// DatasetRegistry 数据集注册表。
type DatasetRegistry struct {
	mu           sync.RWMutex
	registryList map[string]datasetItem
}

// provider 按名称返回 provider（不存在返回 nil）。
func (datasetRegistry *DatasetRegistry) provider(itemName string) datasetProvider {
	if datasetRegistry == nil {
		return nil
	}
	datasetRegistry.mu.RLock()
	defer datasetRegistry.mu.RUnlock()
	it, ok := datasetRegistry.registryList[itemName]
	if !ok {
		return nil
	}
	return it.pointValue
}

// Catalog 返回 (名称 → 描述) 目录。
func (datasetRegistry *DatasetRegistry) Catalog() map[string]string {
	if datasetRegistry == nil {
		return nil
	}
	datasetRegistry.mu.RLock()
	defer datasetRegistry.mu.RUnlock()
	out := make(map[string]string, len(datasetRegistry.registryList))
	for catalogName, it := range datasetRegistry.registryList {
		out[catalogName] = it.desc
	}
	return out
}

// RegisterProvider 注册数据集 provider（RegisterDatasetProvider 的别名入口）。
func (datasetRegistry *DatasetRegistry) RegisterProvider(itemName, desc string, currentDatasetProvider datasetProvider) {
	datasetRegistry.RegisterDatasetProvider(itemName, desc, currentDatasetProvider)
}

// sortStrings 升序排序（Provider.go 已定义，此处不重复）。

// decodeSchemaJSON 解码 schema JSON 为通用 map（Provider.go decodeSchema 的导出别名）。
func decodeSchemaJSON(raw []byte) map[string]any { return decodeSchema(raw) }

// 时间辅助（供 data/external 包复用）。
func nowTime() time.Time { return time.Now() }

// trimSpace 去空白。
func trimSpace(text string) string { return strings.TrimSpace(text) }
