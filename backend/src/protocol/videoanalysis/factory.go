// Package videoanalysis —— ISMServer 逆向还原。
// 依据: analysis/symbols.json（pclntab 符号）、analysis/schema.sql（ism.db）
package videoanalysis

import (
	"errors"
	"os"
	"path/filepath"
	"runtime"
	"strings"
	"time"

	"ISMServer/models"
	"ISMServer/native"
)

// NormalizeEngine 归一化推理引擎名称。
func NormalizeEngine(engine string) string {
	switch strings.ToLower(strings.TrimSpace(engine)) {
	case "rknn", "rockchip", "npu":
		return EngineRKNN
	case "onnx", "onnxruntime", "":
		return EngineONNX
	default:
		return strings.ToLower(strings.TrimSpace(engine))
	}
}

// NormalizeConfig 补全分析配置中的缺省字段并归一化引擎。
func NormalizeConfig(cfg AnalysisConfig) AnalysisConfig {
	if cfg.Engine == "" {
		cfg.Engine = EngineONNX
	} else {
		cfg.Engine = NormalizeEngine(cfg.Engine)
	}
	if cfg.Threshold <= 0 {
		cfg.Threshold = DefaultScoreThresh
	}
	if cfg.Threshold > 1 {
		cfg.Threshold = 1
	}
	if cfg.IOU <= 0 {
		cfg.IOU = DefaultIOUThresh
	}
	if cfg.InputSize <= 0 {
		cfg.InputSize = DefaultInputSize
	}
	if cfg.MaxDet <= 0 {
		cfg.MaxDet = DefaultMaxDet
	}
	if cfg.Interval <= 0 {
		cfg.Interval = 1
	}
	if len(cfg.Classes) == 0 {
		cfg.Classes = []string{"person", "face"}
	}
	if cfg.Codec == "" {
		cfg.Codec = "h264"
	}
	if cfg.SnapshotDir == "" {
		cfg.SnapshotDir = filepath.Join("record", "ai")
	}
	out := make([]AnalysisRule, 0, len(cfg.Rules))
	for _, value := range cfg.Rules {
		value.Type = value.NormalizeType()
		if value.Threshold <= 0 {
			value.Threshold = cfg.Threshold
		}
		out = append(out, value)
	}
	cfg.Rules = out
	return cfg
}

// NewPredictorForModel 按模型文件后缀选择推理后端并构造 Predictor。
func NewPredictorForModel(path string) Predictor {
	if !fileExists(path) {
		return nil
	}
	switch strings.ToLower(filepath.Ext(path)) {
	case ".rknn":
		return &RknnPredictor{ModelPath: path, ClassCount: inferRKNNClassCount(path)}
	default:
		return &OnnxPredictor{ModelPath: path}
	}
}

// NewOnnxPredictorForModel 构造 ONNX 推理器并解析内嵌类别元数据。
func NewOnnxPredictorForModel(path string) *OnnxPredictor {
	onnxPredictor := &OnnxPredictor{ModelPath: path, InputSize: DefaultInputSize}
	if content, err := os.ReadFile(path); err == nil {
		if names := parseClassNames(findEmbeddedPyDict(content)); len(names) > 0 {
			onnxPredictor.ClassNames = names
		}
	}
	if len(onnxPredictor.ClassNames) == 0 {
		onnxPredictor.ClassNames = []string{"person", "face"}
	}
	onnxPredictor.ClassCount = len(onnxPredictor.ClassNames)
	return onnxPredictor
}

// NewMultiAnalyzerWithDetections 构造多模型分析器，附带各模型初始检测能力声明。
func NewMultiAnalyzerWithDetections(cfgs []AnalysisConfig, caps map[string][]string) *Analyzer {
	analyzer := &Analyzer{
		configs:      make([]AnalysisConfig, 0, len(cfgs)),
		predictors:   make([]Predictor, 0, len(cfgs)),
		capabilities: caps,
		packets:      newPacketQueue(),
		done:         make(chan struct{}),
		frames:       newPacketQueue(),
	}
	for _, value := range cfgs {
		value = NormalizeConfig(value)
		analyzer.configs = append(analyzer.configs, value)
		analyzer.predictors = append(analyzer.predictors, NewPredictorForModel(value.ModelPath))
	}
	return analyzer
}

// InferYOLOClassCount 从 ONNX 模型输出契约推断 YOLO 类别数。
func InferYOLOClassCount(outShape []int) int {
	if len(outShape) == 0 {
		return 0
	}
	last := outShape[len(outShape)-1]
	if last <= 0 {
		return 0
	}
	// YOLOv8 输出 [1, 4+nc, N]，YOLOv5 输出 [1, N, 5+nc]
	if last >= 5 {
		return last - 4
	}
	if len(outShape) >= 2 && outShape[len(outShape)-2] >= 5 {
		return outShape[len(outShape)-2] - 4
	}
	return 0
}

// InferYOLOOutputContract 推断输出布局是否为通道优先（transposed）。
func InferYOLOOutputContract(outShape []int) (channelFirst bool, classCount int) {
	if len(outShape) < 2 {
		return true, 0
	}
	second := outShape[len(outShape)-2]
	last := outShape[len(outShape)-1]
	switch {
	case second >= 5 && last < 5:
		return true, second - 4
	case last >= 5 && second < 5:
		return false, last - 4
	default:
		return true, second - 4
	}
}

// InspectONNXModel 解析 ONNX 模型文件，返回类别、输入尺寸与运行时库信息。
func InspectONNXModel(path string) ModelInfo {
	info := ModelInfo{Path: path, Format: "onnx", Engine: EngineONNX}
	if !fileExists(path) {
		return info
	}
	if content, err := os.ReadFile(path); err == nil {
		info.HasMeta = true
		info.ClassNames = parseClassNames(findEmbeddedPyDict(content))
		info.InputSize = inferInputSizeFromBytes(content)
	}
	if len(info.ClassNames) == 0 {
		info.ClassNames = []string{"person", "face"}
	}
	info.ClassCount = len(info.ClassNames)
	if info.InputSize <= 0 {
		info.InputSize = DefaultInputSize
	}
	info.RuntimeLib = resolveRuntimeLibraryPath()
	return info
}

// InspectRknnForUpload 解析上传的 RKNN 安装包，返回芯片型号与类别列表。
func InspectRknnForUpload(path string) ModelInfo {
	info := ModelInfo{Path: path, Format: "rknn", Engine: EngineRKNN}
	if !fileExists(path) {
		return info
	}
	if content, err := os.ReadFile(path); err == nil {
		if checkRKNNFileMagic(content) {
			info.HasMeta = true
			info.InputSize = inferInputSizeFromBytes(content)
		}
		info.ClassNames = parseClassNames(findEmbeddedPyDict(content))
		info.Chip = inferRKNNChip(path, content)
	}
	if len(info.ClassNames) == 0 {
		info.ClassNames = []string{"person", "face"}
	}
	info.ClassCount = len(info.ClassNames)
	if info.InputSize <= 0 {
		info.InputSize = offlineRknnInputSize(path)
	}
	return info
}

// 常见错误
var (
	// ErrNoFrame 帧数据无法解码
	ErrNoFrame = errors.New("undecodable frame")
	// ErrClosed 分析器已关闭
	ErrClosed = errors.New("analyzer closed")
	// ErrModelMissing 模型文件不存在
	ErrModelMissing = errors.New("model file not found")
	// ErrInferenceUnavailable 推理运行时/解码器不可用（例如未启用 onnxruntime 构建）
	ErrInferenceUnavailable = errors.New("inference runtime unavailable")
	// ErrNoCodec 未设置码流编码
	ErrNoCodec = errors.New("codec not set")
)

// fileExists 判断文件存在且非目录
func fileExists(text string) bool {
	st, err := os.Stat(text)
	return err == nil && !st.IsDir()
}

// inferRKNNChip 从文件名推断 RKNN 芯片型号
func inferRKNNChip(path string, payload []byte) string {
	name := strings.ToLower(filepath.Base(path))
	for _, chip := range []string{"rk3562", "rk3566", "rk3568", "rk3576", "rk3588", "rv1103", "rv1106"} {
		if strings.Contains(name, chip) {
			return chip
		}
	}
	return defaultRKNNChip()
}

// defaultRuntimeLibraryPath 返回当前平台默认 onnxruntime 动态库路径。
func defaultRuntimeLibraryPath() string {
	return runtimeLibraryPathFor(runtimeGOOS(), archOf())
}

// resolveRuntimeLibraryPath 依次探测可用运行时库路径（环境变量/本地 vendorBin/原项目 vendorBin）。
func resolveRuntimeLibraryPath() string {
	if value := firstExisting(runtimeLibraryEnv(), defaultRuntimeLibraryPath()); value != "" {
		return value
	}
	return native.ResolveOnnxLibrary(".")
}

// runtimeLibraryPathFor 按平台拼装运行时库路径
func runtimeLibraryPathFor(goos, arch string) string {
	lib := "libonnxruntime.so.1.30.0"
	switch goos {
	case "windows":
		lib = "onnxruntime.dll"
	case "darwin":
		lib = "libonnxruntime.dylib"
	default:
		if arch == "arm64" {
			lib = "libonnxruntime_aarch64.so.1.30.0"
		}
	}
	return filepath.Join("vendorBin", lib)
}

// isRuntimeLibraryPathForPlatform 判断运行时库路径是否与当前平台匹配
func isRuntimeLibraryPathForPlatform(text string) bool {
	return strings.Contains(strings.ToLower(text), strings.ToLower(runtimeGOOS()))
}

// archOf 返回当前 CPU 架构标识
func archOf() string { return runtime.GOARCH }

// runtimeGOOS 返回当前平台
func runtimeGOOS() string { return runtime.GOOS }

// runtimeLibraryEnv 读取环境变量指定的运行时库路径
func runtimeLibraryEnv() string { return os.Getenv("ONNXRUNTIME_LIBRARY_PATH") }

// firstExisting 返回第一个存在的路径
func firstExisting(candidates ...string) string {
	for _, value := range candidates {
		if value != "" && fileExists(value) {
			return value
		}
	}
	return ""
}

// checkRKNNFileMagic 校验 RKNN 模型文件魔数
func checkRKNNFileMagic(payload []byte) bool {
	magic := []byte{0x52, 0x4b, 0x4e, 0x4e} // "RKNN"
	return len(payload) >= 8 && string(payload[:4]) == string(magic)
}

// clamp 将浮点值限制在 [lo, hi]
func clamp(count, lo, hi float64) float64 {
	if count < lo {
		return lo
	}
	if count > hi {
		return hi
	}
	return count
}

// clampInt 将整数值限制在 [lo, hi]
func clampInt(count, lo, hi int) int {
	if count < lo {
		return lo
	}
	if count > hi {
		return hi
	}
	return count
}

// minFloat 取较小值
func minFloat(count, count2 float64) float64 {
	if count < count2 {
		return count
	}
	return count2
}

// maxFloat 取较大值
func maxFloat(count, count2 float64) float64 {
	if count > count2 {
		return count
	}
	return count2
}

// normalizeThreshold 将阈值规整到 (0, 1]
func normalizeThreshold(count float64) float64 {
	if count <= 0 {
		return DefaultScoreThresh
	}
	if count > 1 {
		return 1
	}
	return count
}

// intersectionOverUnion 计算两个归一化框的 IoU
func intersectionOverUnion(detection, detection2 Detection) float64 {
	x1 := maxFloat(detection.X, detection2.X)
	y1 := maxFloat(detection.Y, detection2.Y)
	x2 := minFloat(detection.X+detection.W, detection2.X+detection2.W)
	y2 := minFloat(detection.Y+detection.H, detection2.Y+detection2.H)
	iw := x2 - x1
	ih := y2 - y1
	if iw <= 0 || ih <= 0 {
		return 0
	}
	inter := iw * ih
	union := detection.W*detection.H + detection2.W*detection2.H - inter
	if union <= 0 {
		return 0
	}
	return inter / union
}

// nonMaximumSuppression 对检测框做非极大值抑制
func nonMaximumSuppression(dets []Detection, iouThresh float64) []Detection {
	if len(dets) == 0 {
		return nil
	}
	sorted := make([]Detection, len(dets))
	copy(sorted, dets)
	sortDetections(sorted)
	kept := make([]Detection, 0, len(sorted))
	for _, value := range sorted {
		suppressed := false
		for _, value2 := range kept {
			if value2.Class == value.Class && intersectionOverUnion(value2, value) > iouThresh {
				suppressed = true
				break
			}
		}
		if !suppressed {
			kept = append(kept, value)
		}
	}
	return kept
}

// sortDetections 按置信度降序排序
func sortDetections(dets []Detection) {
	for i := 1; i < len(dets); i++ {
		for value := i; value > 0 && dets[value].Score > dets[value-1].Score; value-- {
			dets[value], dets[value-1] = dets[value-1], dets[value]
		}
	}
}

// safePathComponent 清理文件名中的非法字符
func safePathComponent(name string) string {
	var sb strings.Builder
	for _, value := range name {
		switch {
		case value >= 'a' && value <= 'z', value >= 'A' && value <= 'Z', value >= '0' && value <= '9',
			value == '-', value == '_', value == '.':
			sb.WriteRune(value)
		default:
			sb.WriteByte('_')
		}
	}
	out := sb.String()
	if out == "" {
		return "snapshot"
	}
	return out
}

// itoa 十进制整数字符串
func itoa(count int) string {
	if count == 0 {
		return "0"
	}
	neg := count < 0
	if neg {
		count = -count
	}
	var buf [20]byte
	i := len(buf)
	for count > 0 {
		i--
		buf[i] = byte('0' + count%10)
		count /= 10
	}
	if neg {
		i--
		buf[i] = '-'
	}
	return string(buf[i:])
}

// reportAnalysisAlarm 将分析告警写入 models 告警表
func reportAnalysisAlarm(cfg AnalysisConfig, detection Detection, imagePath string) error {
	rec := &models.VideoAlarmRecords{
		AlarmName:     cfg.DeviceName + "-" + cfg.Engine,
		DeviceUuid:    cfg.DeviceID,
		ProjectUuid:   cfg.ProjectUUID,
		DeviceName:    cfg.DeviceName,
		DataUuid:      cfg.ChannelID,
		ModelDataUuid: cfg.ModelPath,
		HappenTime:    time.Now(),
		AlarmLevel:    alarmLevelFor(detection.Score),
		AlarmMessage:  detection.ClassName + " " + itoa(int(detection.Score*100)) + "%",
		ImagePath:     imagePath,
	}
	if err := rec.Create(); err != nil {
		return err
	}
	ev := &models.Gb28181AlarmEvent{
		DeviceId:         cfg.DeviceID,
		ChannelId:        cfg.ChannelID,
		AlarmPriority:    alarmLevelFor(detection.Score),
		AlarmMethod:      "video-analysis",
		AlarmTime:        time.Now().Format("2006-01-02 15:04:05"),
		AlarmDescription: detection.ClassName + " " + itoa(int(detection.Score*100)) + "%",
		AlarmType:        "ai-analysis",
		HappenTime:       time.Now(),
		ProjectUuid:      cfg.ProjectUUID,
	}
	return ev.Create()
}

// alarmLevelFor 按置信度映射告警级别 1~3
func alarmLevelFor(score float64) int {
	switch {
	case score >= 0.85:
		return 1
	case score >= 0.6:
		return 2
	default:
		return 3
	}
}
