package recipe

import (
	"context"
	"errors"
	"strings"

	"fcxweb/backend/internal/devicechannel"
)

// channelWriter 将统一设备写值通道适配为配方 DeviceWriter。
type channelWriter struct {
	projectUUID string
}

func (w channelWriter) Write(deviceKey, pointKey, value string) (bool, error) {
	// devicechannel 需要项目上下文；此处允许在调用前由 executor 注入 project。
	if strings.TrimSpace(w.projectUUID) == "" {
		return false, errors.New("recipe: 缺少项目上下文")
	}
	result, err := devicechannel.WritePoint(context.Background(), w.projectUUID, deviceKey, pointKey, value, "recipe")
	if err != nil {
		return false, err
	}
	return result.Success && result.Verified, nil
}

type channelReader struct {
	projectUUID string
}

func (r channelReader) ReadCurrentValue(deviceKey, pointKey string) (string, bool, error) {
	value, ok, err := devicechannel.ReadPoint(context.Background(), r.projectUUID, deviceKey, pointKey)
	if err != nil || ok {
		return value, ok, err
	}
	return "", false, nil
}
