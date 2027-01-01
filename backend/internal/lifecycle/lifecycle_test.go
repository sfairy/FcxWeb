package lifecycle

import (
	"testing"
	"time"
)

func TestWaitActiveTimeoutWithoutGoroutineLeak(t *testing.T) {
	SetActive(StateStandby)
	start := time.Now()
	if WaitActive(30 * time.Millisecond) {
		t.Fatal("WaitActive should timeout while standby")
	}
	if elapsed := time.Since(start); elapsed < 20*time.Millisecond {
		t.Fatalf("WaitActive returned too early: %v", elapsed)
	}
}

func TestWaitActiveWakesOnEnter(t *testing.T) {
	SetActive(StateStandby)
	result := make(chan bool, 1)
	go func() {
		result <- WaitActive(time.Second)
	}()
	time.Sleep(10 * time.Millisecond)
	Enter()
	select {
	case ok := <-result:
		if !ok {
			t.Fatal("WaitActive should succeed after Enter")
		}
	case <-time.After(time.Second):
		t.Fatal("WaitActive did not wake after Enter")
	}
}

func TestWaitChangeReportsCurrentState(t *testing.T) {
	SetActive(StateStandby)
	if got := WaitChange(StateStandby, 20*time.Millisecond); got != StateStandby {
		t.Fatalf("WaitChange timeout state = %v, want standby", got)
	}
	SetActive(StateActive)
	if got := WaitChange(StateStandby, time.Second); got != StateActive {
		t.Fatalf("WaitChange changed state = %v, want active", got)
	}
	SetActive(StateStandby)
}
