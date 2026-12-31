// Package reporting —— 数据集注册表与值归一化辅助补齐。
package reporting

import (
	"fmt"
	"strings"
)

// Has 判断指定名称的数据集 provider 是否已注册。
func (datasetRegistry *DatasetRegistry) Has(name string) bool {
	name = strings.TrimSpace(name)
	if name == "" {
		return false
	}
	if datasetRegistry == nil {
		return false
	}
	datasetRegistry.mu.RLock()
	defer datasetRegistry.mu.RUnlock()
	_, ok := datasetRegistry.items[name]
	return ok
}

// normalizeValues 将任意值列表归一化为运行时通用 Value 列表。
func normalizeValues(values []any) []any {
	if values == nil {
		return nil
	}
	out := make([]any, 0, len(values))
	for _, value := range values {
		out = append(out, normalizeValue(value))
	}
	return out
}

func normalizeValue(value any) any {
	switch value2 := value.(type) {
	case nil, string, []byte, bool, int, int8, int16, int32, int64,
		uint, uint8, uint16, uint32, uint64, float32, float64:
		return value2
	default:
		return fmt.Sprint(value2)
	}
}

// providerKey 归一化 provider 键名（小写去空白）。
func providerKey(name string) string {
	return strings.ToLower(strings.TrimSpace(name))
}

// Register 注册数据集 provider（无描述别名入口）。
func (datasetRegistry *DatasetRegistry) Register(name string, datasetProvider2 datasetProvider) {
	datasetRegistry.RegisterDatasetProvider(name, "", datasetProvider2)
}
