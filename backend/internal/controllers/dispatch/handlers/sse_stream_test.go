package handlers

import (
	"bytes"
	"encoding/json"
	"strings"
	"testing"

	"fcxweb/backend/internal/protocol/common"
)

type bufferFlusher struct {
	bytes.Buffer
	flushed int
}

func (flusher *bufferFlusher) Flush() { flusher.flushed++ }

func TestWriteSSEEventFormat(t *testing.T) {
	flusher := &bufferFlusher{}
	payload := map[string]interface{}{"version": int64(3), "points": map[string]interface{}{}}
	if err := writeSSEEvent(flusher, flusher, "realdata", payload); err != nil {
		t.Fatalf("writeSSEEvent: %v", err)
	}
	if flusher.flushed != 1 {
		t.Fatalf("flushed=%d, want 1", flusher.flushed)
	}
	output := flusher.String()
	if !strings.HasPrefix(output, "event: realdata\ndata: ") || !strings.HasSuffix(output, "\n\n") {
		t.Fatalf("unexpected SSE frame: %q", output)
	}
	dataLine := strings.TrimSuffix(strings.TrimPrefix(output, "event: realdata\ndata: "), "\n\n")
	var decoded map[string]interface{}
	if err := json.Unmarshal([]byte(dataLine), &decoded); err != nil {
		t.Fatalf("decode payload: %v", err)
	}
	if decoded["version"] != float64(3) {
		t.Fatalf("version=%v", decoded["version"])
	}
}

func TestWriteSSEHeartbeatFormat(t *testing.T) {
	flusher := &bufferFlusher{}
	if err := writeSSEHeartbeat(flusher, flusher); err != nil {
		t.Fatalf("writeSSEHeartbeat: %v", err)
	}
	if flusher.String() != ": heartbeat\n\n" || flusher.flushed != 1 {
		t.Fatalf("unexpected heartbeat: %q flushed=%d", flusher.String(), flusher.flushed)
	}
}

func TestDrainSSENotificationsCoalescesBoundedChannel(t *testing.T) {
	notifications := make(chan map[string]common.PointValue, 3)
	notifications <- map[string]common.PointValue{"a": {}}
	notifications <- map[string]common.PointValue{"b": {}}
	drainSSENotifications(notifications)
	select {
	case <-notifications:
		t.Fatal("expected notifications channel to be drained")
	default:
	}
}
