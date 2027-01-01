package handlers

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"strings"
	"time"

	dispatch "fcxweb/backend/internal/controllers/dispatch"
	"fcxweb/backend/internal/protocol/common"
)

const sseHeartbeatInterval = time.Second

// sseRealDataSnapshot 构造 realdata 事件载荷（保持原有 version/points 字段契约）。
func sseRealDataSnapshot(version int64) map[string]interface{} {
	return map[string]interface{}{"version": version, "points": common.RealDataSnapshot()}
}

// writeSSEEvent 单写循环专用：编码并写出一条事件后立即 flush。
func writeSSEEvent(writer io.Writer, flusher http.Flusher, event string, payload any) error {
	encoded, err := json.Marshal(payload)
	if err != nil {
		return err
	}
	if _, err := fmt.Fprintf(writer, "event: %s\ndata: %s\n\n", event, encoded); err != nil {
		return err
	}
	flusher.Flush()
	return nil
}

// writeSSEHeartbeat 写出一条心跳注释并 flush。
func writeSSEHeartbeat(writer io.Writer, flusher http.Flusher) error {
	if _, err := fmt.Fprint(writer, ": heartbeat\n\n"); err != nil {
		return err
	}
	flusher.Flush()
	return nil
}

// drainSSENotifications 合并订阅通道中积压的通知，避免慢客户端重复写全量快照。
func drainSSENotifications(notifications <-chan map[string]common.PointValue) {
	for {
		select {
		case <-notifications:
		default:
			return
		}
	}
}

// handleSSEStream 实时数据 SSE：单写循环、有界通知通道（总线侧满则丢最旧）、
// 退出时 cancel 订阅清理；事件格式与重连语义保持不变。
func handleSSEStream(currentActionRequest *dispatch.Request) {
	responseWriter := currentActionRequest.Controller.Ctx.ResponseWriter.ResponseWriter
	req := currentActionRequest.Controller.Ctx.Request
	accept := req.Header.Get("Accept")
	if currentActionRequest.Str("once") == "1" || !strings.Contains(accept, "text/event-stream") {
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"version": common.CurrentRealDataVersion(), "points": common.RealDataSnapshot()})
		return
	}
	flusher, ok := responseWriter.(http.Flusher)
	if !ok {
		dispatch.RespondErr(currentActionRequest.Controller, "当前响应不支持 SSE 流")
		return
	}
	// 先订阅再写首帧，避免首帧与订阅之间产生更新空窗
	cancel, notifications := common.SubscribeRealData("sse", nil)
	defer cancel()

	responseWriter.Header().Set("Content-Type", "text/event-stream")
	responseWriter.Header().Set("Cache-Control", "no-cache")
	responseWriter.Header().Set("Connection", "keep-alive")
	responseWriter.Header().Set("X-Accel-Buffering", "no")
	responseWriter.WriteHeader(http.StatusOK)

	lastVersion := common.CurrentRealDataVersion()
	if err := writeSSEEvent(responseWriter, flusher, "realdata", sseRealDataSnapshot(lastVersion)); err != nil {
		return
	}
	ticker := time.NewTicker(sseHeartbeatInterval)
	defer ticker.Stop()
	ctx := req.Context()
	for {
		select {
		case <-ctx.Done():
			return
		case <-notifications:
			drainSSENotifications(notifications)
			streamVersion := common.CurrentRealDataVersion()
			if streamVersion == lastVersion {
				continue
			}
			lastVersion = streamVersion
			if err := writeSSEEvent(responseWriter, flusher, "realdata", sseRealDataSnapshot(lastVersion)); err != nil {
				return
			}
		case <-ticker.C:
			streamVersion := common.CurrentRealDataVersion()
			if streamVersion != lastVersion {
				lastVersion = streamVersion
				if err := writeSSEEvent(responseWriter, flusher, "realdata", sseRealDataSnapshot(lastVersion)); err != nil {
					return
				}
				continue
			}
			if err := writeSSEHeartbeat(responseWriter, flusher); err != nil {
				return
			}
		}
	}
}
