package videoServer

import (
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestWriteSnapshotJPEGDirectoryAndExact(t *testing.T) {
	dir := t.TempDir()
	writeBuffer := []byte{0xff, 0xd8, 0xff, 0xd9}
	saved, err := writeSnapshotJPEG(writeBuffer, dir, "chan/../1")
	if err != nil {
		t.Fatalf("write dir: %v", err)
	}
	if filepath.Dir(saved) != dir || !strings.HasSuffix(saved, ".jpg") {
		t.Fatalf("unexpected saved path %q", saved)
	}
	if !strings.HasPrefix(filepath.Base(saved), "chan_.._1-") {
		t.Fatalf("name not sanitized: %q", saved)
	}
	got, err := os.ReadFile(saved)
	if err != nil || len(got) != len(writeBuffer) {
		t.Fatalf("read saved: %v", err)
	}
	exact := filepath.Join(dir, "sub", "exact.jpeg")
	currentSaved, err := writeSnapshotJPEG(writeBuffer, exact, "ignored")
	if err != nil {
		t.Fatalf("write exact: %v", err)
	}
	if currentSaved != exact {
		t.Fatalf("exact path=%q want %q", currentSaved, exact)
	}
	if _, err := writeSnapshotJPEG(nil, dir, "x"); err == nil {
		t.Fatal("expected error on empty JPEG data")
	}
}

func TestCaptureStreamSnapshotRejectsUnavailable(t *testing.T) {
	base := t.TempDir()
	t.Setenv("PATH", t.TempDir())
	if _, err := captureStreamSnapshot(base, "rtsp://127.0.0.1:1/live", t.TempDir(), "x"); err == nil {
		t.Fatal("expected ffmpeg unavailable error")
	}
	if _, err := captureStreamSnapshot(base, "", t.TempDir(), "x"); err == nil {
		t.Fatal("expected empty url error")
	}
}
