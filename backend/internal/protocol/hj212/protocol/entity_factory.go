package protocol

import "sync"

// entityMapper 为 HJ212 报文实体工厂注册表（按实体编号映射构造函数）。
var (
	entityMu     sync.RWMutex
	entityMapper = map[uint16]func() any{}
)

// newEntity 按实体编号创建 HJ212 报文实体，不存在时返回 (nil,false)。
func newEntity(entityID uint16) (any, bool) {
	entityMu.RLock()
	factory, ok := entityMapper[entityID]
	entityMu.RUnlock()
	if !ok || factory == nil {
		return nil, false
	}
	return factory(), true
}
