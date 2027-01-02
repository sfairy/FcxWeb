package service

import "testing"

func TestAddCycleHourPreservesTimestamp(t *testing.T) {
	got := AddCycle("2026-01-02 10:30:15", 2, "hour")
	if got != "2026-01-02 12:30:15" {
		t.Fatalf("hour cycle must keep full timestamp, got %q", got)
	}
	got = AddCycle("2026-01-02 10:30:15", 3, "day")
	if got != "2026-01-05" {
		t.Fatalf("day cycle mismatch: got %q", got)
	}
	if got := AddCycle("bad-date", 1, "day"); got != "" {
		t.Fatalf("invalid date must return empty, got %q", got)
	}
}
