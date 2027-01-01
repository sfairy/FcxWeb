package videoserver

import (
	"context"
	"errors"
	"os"
	"path/filepath"
	"strings"
	"time"

	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/native"
	"fcxweb/backend/internal/protocol/videoanalysis"
)

// LatestFrame 返回最近一次采集到的视频帧副本（无帧时返回 nil）。
func (videoCtl *VideoCtl) LatestFrame() []byte {
	videoCtl.mu.Lock()
	defer videoCtl.mu.Unlock()
	if len(videoCtl.lastFrame) == 0 {
		return nil
	}
	out := make([]byte, len(videoCtl.lastFrame))
	copy(out, videoCtl.lastFrame)
	return out
}

// CurrentRecordPath 返回当前录像文件路径（未录像返回空串）。
func (videoCtl *VideoCtl) CurrentRecordPath() string { return videoCtl.path() }

// sanitizeSnapshotName 清理文件名，避免通道名/设备 ID 携带路径分隔符。
func sanitizeSnapshotName(itemName string) string {
	itemName = strings.TrimSpace(itemName)
	itemName = strings.ReplaceAll(itemName, "/", "_")
	itemName = strings.ReplaceAll(itemName, "\\", "_")
	itemName = strings.ReplaceAll(itemName, string(filepath.Separator), "_")
	if itemName == "" || itemName == "." || itemName == ".." {
		return "snap"
	}
	return itemName
}

// snapshotTarget 解析输出目录/精确文件路径，返回最终文件目标与是否精确路径。
func snapshotTarget(outPath, itemName string) (dir string, fileName string, exact bool) {
	outPath = strings.TrimSpace(outPath)
	if outPath != "" {
		lower := strings.ToLower(outPath)
		if strings.HasSuffix(lower, ".jpg") || strings.HasSuffix(lower, ".jpeg") {
			return filepath.Dir(outPath), filepath.Base(outPath), true
		}
		return outPath, "", false
	}
	return filepath.Join("record", "snap"), "", false
}

// writeSnapshotJPEG 将 JPEG 字节写入目标路径（目录则自动生成带时间戳文件名）。
func writeSnapshotJPEG(payloadBuffer []byte, outPath, itemName string) (string, error) {
	if len(payloadBuffer) == 0 {
		return "", videoanalysis.ErrNoFrame
	}
	dir, fileName, exact := snapshotTarget(outPath, itemName)
	if dir == "" {
		dir = filepath.Join("record", "snap")
	}
	if !exact {
		if fileName == "" {
			fileName = sanitizeSnapshotName(itemName) + "-" + time.Now().Format("20060102-150405.000") + ".jpg"
		}
	}
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return "", err
	}
	target := filepath.Join(dir, fileName)
	if err := os.WriteFile(target, payloadBuffer, 0o644); err != nil {
		return "", err
	}
	return target, nil
}

// captureStreamSnapshot 使用 native FFmpeg 从流地址抓取单帧 JPEG。
// baseDir 用于解析 vendorBin/ffmpeg；空值表示当前运行目录。
func captureStreamSnapshot(baseDir, streamURL, outPath, itemName string) (string, error) {
	streamURL = strings.TrimSpace(streamURL)
	if streamURL == "" {
		return "", errors.New("video: empty stream url")
	}
	if strings.TrimSpace(baseDir) == "" {
		baseDir = "."
	}
	ff := native.NewFFmpeg(baseDir)
	if ff == nil || strings.TrimSpace(ff.BinPath) == "" {
		return "", errors.New("video: ffmpeg unavailable on host")
	}
	ctx, cancel := context.WithTimeout(context.Background(), 20*time.Second)
	defer cancel()
	snapshotData, err := ff.Snapshot(ctx, streamURL, 0)
	if err != nil {
		return "", err
	}
	return writeSnapshotJPEG(snapshotData, outPath, itemName)
}

// SnapStreamToImage 从任意流地址抓取单帧保存为 JPEG（脚本/控制接口抓拍使用）。
func SnapStreamToImage(streamURL, outPath, itemName string) (string, error) {
	return captureStreamSnapshot(".", streamURL, outPath, itemName)
}

// CaptureSnapshot 抓取当前通道画面为 JPEG：优先调用 FFmpeg 直接抓流，
// 不可用或失败时回退到最近一次采集帧；outPath 为目录或 .jpg/.jpeg 文件路径。
func (videoCtl *VideoCtl) CaptureSnapshot(outPath string) (string, error) {
	if strings.TrimSpace(videoCtl.URL) != "" {
		if saved, err := captureStreamSnapshot(".", videoCtl.URL, outPath, videoCtl.UUID); err == nil {
			return saved, nil
		}
	}
	frame := videoCtl.LatestFrame()
	if len(frame) == 0 {
		return "", videoanalysis.ErrNoFrame
	}
	dir := outPath
	snapshotName := videoCtl.UUID
	exact := false
	if strings.TrimSpace(outPath) != "" {
		lower := strings.ToLower(outPath)
		if strings.HasSuffix(lower, ".jpg") || strings.HasSuffix(lower, ".jpeg") {
			dir = filepath.Dir(outPath)
			snapshotName = strings.TrimSuffix(filepath.Base(outPath), filepath.Ext(outPath))
			exact = true
		}
	}
	if dir == "" {
		dir = filepath.Join("record", "snap")
	}
	saved, err := videoanalysis.SaveSnapshot(dir, snapshotName, frame, nil)
	if err != nil {
		return "", err
	}
	if exact {
		if err := os.MkdirAll(filepath.Dir(outPath), 0o755); err != nil {
			return saved, err
		}
		if err := os.Rename(saved, outPath); err != nil {
			return saved, err
		}
		saved = outPath
	}
	return saved, nil
}

// findChannelForScript 按 uuid / name / key / gb_code 查找视频通道。
func findChannelForScript(deviceID string) (*models.ProjectVideoList, error) {
	deviceID = strings.TrimSpace(deviceID)
	if deviceID == "" {
		return nil, errors.New("video: deviceID required")
	}
	db := models.EnsureDB()
	if db == nil {
		return nil, errors.New("video: database not initialized")
	}
	var projectVideoList models.ProjectVideoList
	if err := db.Where("uuid = ? OR name = ? OR `key` = ? OR gb_code = ?", deviceID, deviceID, deviceID, deviceID).First(&projectVideoList).Error; err != nil {
		return nil, err
	}
	return &projectVideoList, nil
}

// RecordChannelVideo 按脚本请求录制指定通道 seconds 秒；outPath 非空时落盘到指定文件。
func RecordChannelVideo(deviceID, outPath string, seconds int) (string, error) {
	videoValue, err := findChannelForScript(deviceID)
	if err != nil {
		return "", err
	}
	if seconds <= 0 {
		seconds = 10
	}
	if seconds > 3600 {
		seconds = 3600
	}
	wasActive := ActiveVideoChannel(videoValue.Uuid) != nil
	if err := StartVideoChannel(videoValue.Uuid, videoValue.Name, videoValue.StreamUrl, videoValue.GbCodec, videoValue.ProjectUuid); err != nil {
		return "", err
	}
	ctl := ActiveVideoChannel(videoValue.Uuid)
	if ctl == nil {
		return "", errors.New("video: channel not active")
	}
	if err := ctl.BegenRecord("mp4"); err != nil {
		if !wasActive {
			_ = StopVideoChannel(videoValue.Uuid)
		}
		return "", err
	}
	timer := time.NewTimer(time.Duration(seconds) * time.Second)
	select {
	case <-closeChan:
		timer.Stop()
	case <-ctl.done:
		timer.Stop()
	case <-timer.C:
	}
	path := ctl.CurrentRecordPath()
	_ = ctl.EndRecord()
	if !wasActive {
		_ = StopVideoChannel(videoValue.Uuid)
	}
	if strings.TrimSpace(outPath) != "" && path != "" && path != outPath {
		if dir := filepath.Dir(outPath); dir != "" && dir != "." {
			_ = os.MkdirAll(dir, 0o755)
		}
		if err := os.Rename(path, outPath); err == nil {
			path = outPath
		}
	}
	if path == "" {
		return "", errors.New("video: record produced no file")
	}
	return path, nil
}

// SnapChannelImage 抓取指定通道当前画面为 JPEG 图片；outPath 为目录或图片文件路径。
func SnapChannelImage(deviceID, outPath string) (string, error) {
	imageValue, err := findChannelForScript(deviceID)
	if err != nil {
		return "", err
	}
	wasActive := ActiveVideoChannel(imageValue.Uuid) != nil
	if err := StartVideoChannel(imageValue.Uuid, imageValue.Name, imageValue.StreamUrl, imageValue.GbCodec, imageValue.ProjectUuid); err != nil {
		return "", err
	}
	ctl := ActiveVideoChannel(imageValue.Uuid)
	if ctl == nil {
		return "", errors.New("video: channel not active")
	}
	if saved, err := captureStreamSnapshot(".", imageValue.StreamUrl, outPath, imageValue.Uuid); err == nil {
		if !wasActive {
			_ = StopVideoChannel(imageValue.Uuid)
		}
		return saved, nil
	}
	deadline := time.Now().Add(5 * time.Second)
	for time.Now().Before(deadline) {
		if len(ctl.LatestFrame()) > 0 {
			break
		}
		select {
		case <-closeChan:
			deadline = time.Time{}
		case <-ctl.done:
			deadline = time.Time{}
		case <-time.After(100 * time.Millisecond):
		}
	}
	saved, err := ctl.CaptureSnapshot(outPath)
	if !wasActive {
		_ = StopVideoChannel(imageValue.Uuid)
	}
	return saved, err
}
