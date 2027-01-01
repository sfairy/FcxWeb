package videoserver

import (
	"errors"
	"testing"

	"fcxweb/backend/internal/protocol/videoanalysis"
)

func TestStartStopVideoChannel(t *testing.T) {
	uuid := "test-chan-1"
	if err := StartVideoChannel(uuid, "测试通道", "localcam://bad", "h264", "proj"); err != nil {
		t.Fatal(err)
	}
	if ActiveVideoChannel(uuid) == nil {
		t.Fatal("expected active channel")
	}
	if Config().GetVideoState(uuid) != VideoStateRunning {
		t.Fatalf("state=%d", Config().GetVideoState(uuid))
	}
	if err := StopVideoChannel(uuid); err != nil {
		t.Fatal(err)
	}
	if ActiveVideoChannel(uuid) != nil {
		t.Fatal("channel should be stopped")
	}
	if Config().GetVideoState(uuid) != VideoStateClosed {
		t.Fatalf("state after stop=%d", Config().GetVideoState(uuid))
	}
	if err := StartVideoChannel("", "x", "rtsp://x", "h264", ""); err == nil {
		t.Fatal("expected uuid validation error")
	}
	if err := StartVideoChannel("u", "x", "", "h264", ""); err != ErrNoStream {
		t.Fatalf("expected ErrNoStream got %v", err)
	}
}

func TestCaptureSnapshotNoFrame(t *testing.T) {
	vc := &VideoCtl{UUID: "snap-test"}
	if _, err := vc.CaptureSnapshot("/tmp/x.jpg"); !errors.Is(err, videoanalysis.ErrNoFrame) {
		t.Fatalf("expected ErrNoFrame got %v", err)
	}
}
