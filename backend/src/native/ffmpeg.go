package native

import (
	"bytes"
	"context"
	"errors"
	"os"
	"os/exec"
	"time"
)

// FFmpeg wraps the bundled vendorBin/ffmpeg binary for decode/transcode.
type FFmpeg struct {
	BinPath string
	Timeout time.Duration
}

// NewFFmpeg locates vendorBin/ffmpeg(.exe) relative to baseDir (or PATH).
func NewFFmpeg(baseDir string) *FFmpeg {
	bundled := ResolveVendorBin(baseDir, "ffmpeg")
	if st, err := os.Stat(bundled); err != nil || st.IsDir() {
		bundled = ResolveVendorBin(baseDir, "ffmpeg.exe")
	}
	if st, err := os.Stat(bundled); err == nil && !st.IsDir() {
		return &FFmpeg{BinPath: bundled, Timeout: 60 * time.Second}
	}
	if p, err := exec.LookPath("ffmpeg"); err == nil {
		return &FFmpeg{BinPath: p, Timeout: 60 * time.Second}
	}
	return &FFmpeg{BinPath: bundled, Timeout: 60 * time.Second}
}

func (f *FFmpeg) run(ctx context.Context, args ...string) ([]byte, error) {
	if f == nil || f.BinPath == "" {
		return nil, errors.New("native: ffmpeg binary not configured")
	}
	if _, err := os.Stat(f.BinPath); err != nil {
		if _, lerr := exec.LookPath(f.BinPath); lerr != nil {
			return nil, errors.New("native: ffmpeg binary not found: " + f.BinPath)
		}
	}
	if f.Timeout > 0 {
		var cancel context.CancelFunc
		ctx, cancel = context.WithTimeout(ctx, f.Timeout)
		defer cancel()
	}
	cmd := exec.CommandContext(ctx, f.BinPath, args...)
	var out, stderr bytes.Buffer
	cmd.Stdout = &out
	cmd.Stderr = &stderr
	if err := cmd.Run(); err != nil {
		return out.Bytes(), errors.New("native: ffmpeg failed: " + err.Error() + ": " + stderr.String())
	}
	return out.Bytes(), nil
}

// Probe runs ffprobe-style metadata extraction via `ffmpeg -i`.
func (f *FFmpeg) Probe(ctx context.Context, input string) ([]byte, error) {
	return f.run(ctx, "-hide_banner", "-i", input, "-f", "null", "-")
}

// TranscodeH264 transcodes input to raw H.264 Annex-B.
func (f *FFmpeg) TranscodeH264(ctx context.Context, input, output string, fps int) error {
	if fps <= 0 {
		fps = 25
	}
	_, err := f.run(ctx, "-hide_banner", "-y", "-i", input, "-an", "-c:v", "libx264",
		"-preset", "veryfast", "-tune", "zerolatency", "-r", itoa(fps), "-f", "h264", output)
	return err
}

// Snapshot extracts one JPEG frame at the given offset.
func (f *FFmpeg) Snapshot(ctx context.Context, input string, offset time.Duration) ([]byte, error) {
	return f.run(ctx, "-hide_banner", "-y", "-ss", offset.String(), "-i", input,
		"-frames:v", "1", "-f", "image2pipe", "-vcodec", "mjpeg", "-")
}

func itoa(v int) string {
	if v == 0 {
		return "0"
	}
	neg := v < 0
	if neg {
		v = -v
	}
	var b [20]byte
	i := len(b)
	for v > 0 {
		i--
		b[i] = byte('0' + v%10)
		v /= 10
	}
	if neg {
		i--
		b[i] = '-'
	}
	return string(b[i:])
}
