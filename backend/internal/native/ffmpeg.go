package native

import (
	"bytes"
	"context"
	"errors"
	"os"
	"os/exec"
	"runtime"
	"time"
)

// FFmpeg wraps the bundled vendorBin/ffmpeg binary for decode/transcode.
type FFmpeg struct {
	BinPath string
	Timeout time.Duration
}

// binaryCompatibleWithHost 拒绝明显属于其他平台的二进制（ELF 只在 Linux 运行，
// PE 只在 Windows 运行，Mach-O 只在 macOS 运行）；未知/脚本格式放行便于测试与自定义封装。
func binaryCompatibleWithHost(path string) bool {
	file, err := os.Open(path)
	if err != nil {
		return false
	}
	defer file.Close()
	var head [4]byte
	hostValue, _ := file.Read(head[:])
	if hostValue < 4 {
		return false
	}
	isELF := head[0] == 0x7f && head[1] == 'E' && head[2] == 'L' && head[3] == 'F'
	isPE := head[0] == 'M' && head[1] == 'Z'
	isMachO := (head[0] == 0xfe && head[1] == 0xed && head[2] == 0xfa) ||
		(head[0] == 0xcf && head[1] == 0xfa && head[2] == 0xed && head[3] == 0xfe) ||
		(head[0] == 0xca && head[1] == 0xfe && head[2] == 0xba && head[3] == 0xbe)
	switch runtime.GOOS {
	case "linux":
		return !isPE && !isMachO
	case "windows":
		return !isELF && !isMachO
	case "darwin":
		return !isELF && !isPE
	default:
		return !isELF && !isPE && !isMachO
	}
}

// NewFFmpeg locates a host-compatible vendorBin/ffmpeg(.exe) relative to baseDir (or PATH).
func NewFFmpeg(baseDir string) *FFmpeg {
	names := []string{"ffmpeg"}
	if runtime.GOOS == "windows" {
		names = []string{"ffmpeg.exe", "ffmpeg"}
	}
	for _, fmpegName := range names {
		bundled := ResolveVendorBin(baseDir, fmpegName)
		if st, err := os.Stat(bundled); err == nil && !st.IsDir() && binaryCompatibleWithHost(bundled) {
			return &FFmpeg{BinPath: bundled, Timeout: 60 * time.Second}
		}
	}
	if fmpegValue, err := exec.LookPath("ffmpeg"); err == nil && binaryCompatibleWithHost(fmpegValue) {
		return &FFmpeg{BinPath: fmpegValue, Timeout: 60 * time.Second}
	}
	return &FFmpeg{BinPath: "", Timeout: 60 * time.Second}
}

func (fFmpeg *FFmpeg) run(ctx context.Context, args ...string) ([]byte, error) {
	if fFmpeg == nil || fFmpeg.BinPath == "" {
		return nil, errors.New("native: ffmpeg binary not configured")
	}
	if _, err := os.Stat(fFmpeg.BinPath); err != nil {
		if _, lerr := exec.LookPath(fFmpeg.BinPath); lerr != nil {
			return nil, errors.New("native: ffmpeg binary not found: " + fFmpeg.BinPath)
		}
	}
	if !binaryCompatibleWithHost(fFmpeg.BinPath) {
		return nil, errors.New("native: ffmpeg binary incompatible with host platform: " + fFmpeg.BinPath)
	}
	if fFmpeg.Timeout > 0 {
		var cancel context.CancelFunc
		ctx, cancel = context.WithTimeout(ctx, fFmpeg.Timeout)
		defer cancel()
	}
	cmd := exec.CommandContext(ctx, fFmpeg.BinPath, args...)
	var out, stderr bytes.Buffer
	cmd.Stdout = &out
	cmd.Stderr = &stderr
	if err := cmd.Run(); err != nil {
		return out.Bytes(), errors.New("native: ffmpeg failed: " + err.Error() + ": " + stderr.String())
	}
	return out.Bytes(), nil
}

// Probe runs ffprobe-style metadata extraction via `ffmpeg -i`.
func (fFmpeg *FFmpeg) Probe(ctx context.Context, input string) ([]byte, error) {
	return fFmpeg.run(ctx, "-hide_banner", "-i", input, "-f", "null", "-")
}

// TranscodeH264 transcodes input to raw H.264 Annex-B.
func (fFmpeg *FFmpeg) TranscodeH264(ctx context.Context, input, output string, fps int) error {
	if fps <= 0 {
		fps = 25
	}
	_, err := fFmpeg.run(ctx, "-hide_banner", "-y", "-i", input, "-an", "-c:v", "libx264",
		"-preset", "veryfast", "-tune", "zerolatency", "-r", itoa(fps), "-f", "h264", output)
	return err
}

// Snapshot extracts one JPEG frame at the given offset.
func (fFmpeg *FFmpeg) Snapshot(ctx context.Context, input string, offset time.Duration) ([]byte, error) {
	return fFmpeg.run(ctx, "-hide_banner", "-y", "-ss", offset.String(), "-i", input,
		"-frames:v", "1", "-f", "image2pipe", "-vcodec", "mjpeg", "-")
}

func itoa(count int) string {
	if count == 0 {
		return "0"
	}
	neg := count < 0
	if neg {
		count = -count
	}
	var itoaList [20]byte
	i := len(itoaList)
	for count > 0 {
		i--
		itoaList[i] = byte('0' + count%10)
		count /= 10
	}
	if neg {
		i--
		itoaList[i] = '-'
	}
	return string(itoaList[i:])
}
