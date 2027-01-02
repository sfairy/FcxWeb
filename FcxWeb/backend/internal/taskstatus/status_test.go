package taskstatus

import (
	"errors"
	"testing"
	"time"
)

func TestTaskStatusLifecycleAndPanic(t *testing.T) {
	Register("test.task", time.Second)
	MarkStart("test.task")
	MarkSuccess("test.task")
	MarkFailure("test.task", errors.New("boom"))
	MarkPanic("test.task", "broken")
	MarkStopped("test.task")

	status, ok := Get("test.task")
	if !ok {
		t.Fatal("task status not registered")
	}
	if status.Name != "test.task" || status.Interval != "1s" || status.IntervalMs != 1000 {
		t.Fatalf("unexpected interval metadata: %+v", status)
	}
	if status.LastSuccess.IsZero() || status.LastFailure.IsZero() {
		t.Fatalf("success/failure timestamps not recorded: %+v", status)
	}
	if status.Panics != 1 || status.LastError == "" {
		t.Fatalf("panic not recorded: %+v", status)
	}
	if status.Running || !status.Stopped || status.StoppedAt.IsZero() {
		t.Fatalf("stopped state not recorded: %+v", status)
	}

	snapshot := Snapshot()
	found := false
	for _, item := range snapshot {
		if item.Name == "test.task" {
			found = true
			break
		}
	}
	if !found {
		t.Fatal("task missing from snapshot")
	}
}
