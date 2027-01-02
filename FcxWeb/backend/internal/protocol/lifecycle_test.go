package protocol

import (
	"errors"
	"sync/atomic"
	"testing"
)

func TestLifecycleManagerReentrantStartStopReload(t *testing.T) {
	manager := NewLifecycleManager()
	var starts int32
	var stops int32
	var failStart int32
	if err := manager.Register(ProtocolSpec{
		Name:  "fake:dev1",
		Group: "fake",
		Start: func() error {
			if atomic.LoadInt32(&failStart) == 1 {
				return errors.New("start failed")
			}
			atomic.AddInt32(&starts, 1)
			return nil
		},
		Stop: func() error {
			atomic.AddInt32(&stops, 1)
			return nil
		},
	}); err != nil {
		t.Fatalf("register failed: %v", err)
	}
	if err := manager.Start(); err != nil {
		t.Fatalf("start failed: %v", err)
	}
	if err := manager.Start(); err != nil {
		t.Fatalf("reentrant start failed: %v", err)
	}
	if state, ok := manager.State("fake:dev1"); !ok || state != StateRunning {
		t.Fatalf("expected running state, got %v ok=%v", state, ok)
	}
	if atomic.LoadInt32(&starts) != 1 {
		t.Fatalf("reentrant start must not restart running instance, starts=%d", starts)
	}
	if err := manager.Reload("fake"); err != nil {
		t.Fatalf("reload failed: %v", err)
	}
	if atomic.LoadInt32(&starts) != 2 || atomic.LoadInt32(&stops) != 1 {
		t.Fatalf("reload must stop+start once: starts=%d stops=%d", starts, stops)
	}
	if err := manager.Stop(); err != nil {
		t.Fatalf("stop failed: %v", err)
	}
	if state, _ := manager.State("fake:dev1"); state != StateStopped {
		t.Fatalf("expected stopped state, got %v", state)
	}
	if err := manager.Start(); err != nil {
		t.Fatalf("restart failed: %v", err)
	}
	if atomic.LoadInt32(&starts) != 3 {
		t.Fatalf("restart after stop must start again: starts=%d", starts)
	}
	atomic.StoreInt32(&failStart, 1)
	if err := manager.StopOne("fake:dev1"); err != nil {
		t.Fatalf("stop one failed: %v", err)
	}
	if err := manager.StartOne("fake:dev1"); err == nil {
		t.Fatal("expected start error")
	}
	if state, _ := manager.State("fake:dev1"); state != StateError {
		t.Fatalf("expected error state, got %v", state)
	}
}
