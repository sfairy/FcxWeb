// Package report —— ISMServer 逆向还原（Reporter.go）。
package report

import (
	"encoding/json"
	"os"
	"path/filepath"
	"time"
)

// DetectionItem 一条待推送的检测结果（避免反向依赖 videoanalysis 包）。
type DetectionItem struct {
	Class     int     `json:"class"`
	ClassName string  `json:"className"`
	Score     float64 `json:"score"`
	X         float64 `json:"x"`
	Y         float64 `json:"y"`
	W         float64 `json:"w"`
	H         float64 `json:"h"`
}

// AlarmEventItem 一条待推送的告警事件。
type AlarmEventItem struct {
	AlarmName     string `json:"alarmName"`
	DeviceUuid    string `json:"deviceUuid"`
	ProjectUuid   string `json:"projectUuid"`
	DeviceName    string `json:"deviceName"`
	DataUuid      string `json:"dataUuid"`
	AlarmLevel    int    `json:"alarmLevel"`
	AlarmMessage  string `json:"alarmMessage"`
	ImagePath     string `json:"imagePath"`
	HappenTime    int64  `json:"happenTime"`
	ModelDataUuid string `json:"modelDataUuid"`
}

// Reporter 分析结果上报器：将检测结果与告警事件落地为本地 JSON 记录。
type Reporter struct {
	moduleName string
	deviceID   string
	channelID  string
}

// NewReporter 创建上报器，moduleName 为上报模块名（如 analysis 引擎名）。
func NewReporter(moduleName, deviceID, channelID string) *Reporter {
	return &Reporter{moduleName: moduleName, deviceID: deviceID, channelID: channelID}
}

// PushDetections 推送一批检测结果：逐条写入 module/recordRoot 下的记录文件。
func (reporter *Reporter) PushDetections(root string, rawMessageList []json.RawMessage) error {
	if reporter == nil || len(rawMessageList) == 0 {
		return nil
	}
	dir := filepath.Join(reporter.module(), reporter.recordRoot(root))
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return err
	}
	detectionsName := time.Now().Format("2006-01-02") + "-detections.json"
	path := filepath.Join(dir, detectionsName)
	file, err := os.OpenFile(path, os.O_CREATE|os.O_WRONLY|os.O_APPEND, 0o644)
	if err != nil {
		return err
	}
	defer file.Close()
	enc := json.NewEncoder(file)
	for _, it := range rawMessageList {
		if err := enc.Encode(it); err != nil {
			return err
		}
	}
	return nil
}

// PushEvent 推送一条告警事件（写入 module/recordRoot 下的事件记录目录）。
func (reporter *Reporter) PushEvent(ev AlarmEventItem) error {
	if reporter == nil {
		return nil
	}
	if ev.HappenTime == 0 {
		ev.HappenTime = time.Now().Unix()
	}
	dir := filepath.Join(reporter.module(), reporter.recordRoot(""))
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return err
	}
	path := filepath.Join(dir, time.Now().Format("2006-01-02")+"-events.json")
	file, err := os.OpenFile(path, os.O_CREATE|os.O_WRONLY|os.O_APPEND, 0o644)
	if err != nil {
		return err
	}
	defer file.Close()
	return json.NewEncoder(file).Encode(ev)
}

// module 返回上报器的模块名（缺省 "video-analysis"）。
func (reporter *Reporter) module() string {
	if reporter.moduleName == "" {
		return "video-analysis"
	}
	return reporter.moduleName
}

// runtimeEvent 记录一条运行时事件（告警级别 + 消息），落地为事件记录。
func (reporter *Reporter) runtimeEvent(level int, message string) error {
	if reporter == nil {
		return nil
	}
	return reporter.PushEvent(AlarmEventItem{
		AlarmName:    reporter.moduleName,
		DeviceUuid:   reporter.deviceID,
		DataUuid:     reporter.channelID,
		AlarmLevel:   level,
		AlarmMessage: message,
		HappenTime:   time.Now().Unix(),
	})
}

// recordRoot 返回记录根目录（缺省系统临时目录下的 ism-report）。
func (reporter *Reporter) recordRoot(dir string) string {
	if dir != "" {
		return dir
	}
	return filepath.Join(os.TempDir(), "ism-report")
}

// AlarmModelID 返回上报器关联的模型标识（deviceID + channelID 归一化）。
func (reporter *Reporter) AlarmModelID() string {
	if reporter == nil {
		return ""
	}
	alarmID := reporter.deviceID
	if reporter.channelID != "" {
		if alarmID != "" {
			alarmID += "/" + reporter.channelID
		} else {
			alarmID = reporter.channelID
		}
	}
	return alarmID
}

// snapshotRoute 返回告警快照图片的保存相对目录（module/device/channel）。
func (reporter *Reporter) snapshotRoute() string {
	if reporter == nil {
		return ""
	}
	parts := make([]string, 0, 3)
	for _, textValue := range []string{reporter.module(), reporter.deviceID, reporter.channelID} {
		if textValue != "" {
			parts = append(parts, textValue)
		}
	}
	return filepath.Join(parts...)
}
