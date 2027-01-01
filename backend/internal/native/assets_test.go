package native

import (
	"os"
	"path/filepath"
	"runtime"
	"testing"
)

func TestResolveVendorBinPrecedence(t *testing.T) {
	base := t.TempDir()
	want := filepath.Join(base, "vendorBin", "ffmpeg")
	if err := os.MkdirAll(filepath.Dir(want), 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(want, []byte("x"), 0o755); err != nil {
		t.Fatal(err)
	}
	if got := ResolveVendorBin(base, "ffmpeg"); got != want {
		t.Fatalf("ResolveVendorBin=%q want %q", got, want)
	}
	wantFallback := filepath.Join(base, "..", "..", "原项目", "vendorBin", "missing")
	if got := ResolveVendorBin(base, "missing"); got != wantFallback {
		t.Fatalf("fallback=%q want %q", got, wantFallback)
	}
}

func TestNewFFmpegSkipsForeignPlatformBinary(t *testing.T) {
	base := t.TempDir()
	dir := filepath.Join(base, "vendorBin")
	if err := os.MkdirAll(dir, 0o755); err != nil {
		t.Fatal(err)
	}
	var foreign []byte
	if runtime.GOOS == "linux" {
		foreign = []byte{'M', 'Z', 0x90, 0x00} // PE 二进制不能在 Linux 执行
	} else {
		foreign = []byte{0x7f, 'E', 'L', 'F'} // ELF 二进制不能在非 Linux 执行
	}
	bin := filepath.Join(dir, "ffmpeg")
	if runtime.GOOS == "windows" {
		bin = filepath.Join(dir, "ffmpeg.exe")
	}
	if err := os.WriteFile(bin, foreign, 0o755); err != nil {
		t.Fatal(err)
	}
	t.Setenv("PATH", t.TempDir())
	ff := NewFFmpeg(base)
	if ff.BinPath != "" {
		t.Fatalf("expected foreign binary rejected, got %q", ff.BinPath)
	}
}

func TestBinaryCompatibleWithHost(t *testing.T) {
	base := t.TempDir()
	elf := filepath.Join(base, "elf")
	pe := filepath.Join(base, "pe")
	macho := filepath.Join(base, "macho")
	_ = os.WriteFile(elf, []byte{0x7f, 'E', 'L', 'F', 2}, 0o755)
	_ = os.WriteFile(pe, []byte{'M', 'Z', 0x90, 0x00}, 0o755)
	_ = os.WriteFile(macho, []byte{0xcf, 0xfa, 0xed, 0xfe, 7}, 0o755)
	if runtime.GOOS == "linux" {
		if !binaryCompatibleWithHost(elf) || binaryCompatibleWithHost(pe) || binaryCompatibleWithHost(macho) {
			t.Fatal("linux compatibility mismatch")
		}
	}
	if runtime.GOOS == "windows" {
		if !binaryCompatibleWithHost(pe) || binaryCompatibleWithHost(elf) {
			t.Fatal("windows compatibility mismatch")
		}
	}
	if runtime.GOOS == "darwin" {
		if !binaryCompatibleWithHost(macho) || binaryCompatibleWithHost(elf) || binaryCompatibleWithHost(pe) {
			t.Fatal("darwin compatibility mismatch")
		}
	}
}
