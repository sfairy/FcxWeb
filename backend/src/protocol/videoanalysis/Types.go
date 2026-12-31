// Package videoanalysis —— ISMServer 逆向还原（Types.go）。
package videoanalysis

import (
	"image"
	"image/color"
	"time"
)

// Engine 推理引擎类型
const (
	EngineONNX = "onnx"
	EngineRKNN = "rknn"
)

// 默认推理参数
const (
	DefaultInputSize    = 640
	DefaultScoreThresh  = 0.25
	DefaultIOUThresh    = 0.45
	DefaultMaxDet       = 100
	MaxPacketQueueDepth = 8
)

// 检测框类型
const (
	DetClassPerson = 0
	DetClassFace   = 1
)

// FrameRect 画面区域（归一化坐标 0~1）
type FrameRect struct {
	X      float64
	Y      float64
	W      float64
	H      float64
	Enable bool
}

// Contains 判断点 (x, y) 是否落在区域内
func (frameRect FrameRect) Contains(count, currentCount float64) bool {
	return count >= frameRect.X && count <= frameRect.X+frameRect.W && currentCount >= frameRect.Y && currentCount <= frameRect.Y+frameRect.H
}

// Detection 单个检测框
type Detection struct {
	Class      int
	ClassName  string
	Score      float64
	X, Y       float64 // 归一化左上角
	W, H       float64 // 归一化宽高
	TrackID    int
	Tracked    bool
	DurationMS int64
}

// FrameInput 送入推理引擎的一帧
type FrameInput struct {
	Data     []byte // 预处理后的张量数据
	Width    int
	Height   int
	Size     int
	Channels int
	Format   string // NCHW / NHWCU8
	Source   image.Rectangle
	PTS      int64
}

// AnalysisRule 单条分析规则（移动侦测 / 区域入侵 等）
type AnalysisRule struct {
	Name      string      `json:"name"`
	Type      string      `json:"type"` // motion / intrusion / region / loiter
	Class     int         `json:"class"`
	Threshold float64     `json:"threshold"`
	Regions   []FrameRect `json:"regions"`
	Duration  int         `json:"duration"`
	Enabled   bool        `json:"enabled"`
}

// NormalizeType 归一化规则类型
func (analysisRule *AnalysisRule) NormalizeType() string {
	switch analysisRule.Type {
	case "motion", "移动侦测", "":
		return "motion"
	case "intrusion", "区域入侵":
		return "intrusion"
	case "region", "区域":
		return "region"
	case "loiter", "滞留":
		return "loiter"
	default:
		return analysisRule.Type
	}
}

// AnalysisConfig 分析器配置
type AnalysisConfig struct {
	ModelPath   string         `json:"model_path"`
	Engine      string         `json:"engine"`
	Classes     []string       `json:"classes"`
	Threshold   float64        `json:"threshold"`
	IOU         float64        `json:"iou"`
	InputSize   int            `json:"input_size"`
	Interval    int            `json:"interval"`
	MaxDet      int            `json:"max_det"`
	Rules       []AnalysisRule `json:"rules"`
	Device      string         `json:"device"`
	ProjectUUID string         `json:"project_uuid"`
	DeviceID    string         `json:"device_id"`
	ChannelID   string         `json:"channel_id"`
	DeviceName  string         `json:"device_name"`
	SnapshotDir string         `json:"snapshot_dir"`
	Enabled     bool           `json:"enabled"`
	FixedFrame  bool           `json:"fixed_frame"`
	Codec       string         `json:"codec"`
}

// Packet 一路 ES/PS 视频包
type Packet struct {
	Data     []byte
	Codec    string
	PTS      int64
	DTS      int64
	KeyFrame bool
	Seq      uint64
}

// ModelInfo 模型描述
type ModelInfo struct {
	Path       string
	Format     string
	Engine     string
	ClassNames []string
	InputSize  int
	ClassCount int
	HasMeta    bool
	RuntimeLib string
	Chip       string
}

// Prediction 推理输出
type Prediction struct {
	Detections []Detection
	Elapsed    time.Duration
	ModelPath  string
	FrameW     int
	FrameH     int
}

// 颜色表（绘制检测框）
var detectionColors = []color.RGBA{
	{R: 0, G: 220, B: 255, A: 255},
	{R: 255, G: 160, B: 0, A: 255},
	{R: 60, G: 220, B: 100, A: 255},
	{R: 240, G: 70, B: 70, A: 255},
	{R: 200, G: 120, B: 255, A: 255},
}

// colorForClass 按类别取颜色
func colorForClass(class int) color.RGBA {
	if len(detectionColors) == 0 {
		return color.RGBA{R: 255, G: 255, B: 255, A: 255}
	}
	return detectionColors[class%len(detectionColors)]
}
