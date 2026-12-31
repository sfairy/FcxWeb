package videoanalysis

import "strings"

// Config 视频分析输入配置（兼容原二进制中的 Config 类型）。
type Config struct {
	Enabled     bool
	ModelPath   string
	ChannelID   string
	DeviceID    string
	Classes     []string
	Confidence  float64
	Iou         float64
	InputWidth  int
	InputHeight int
	FrameRate   int
}

// normalized 归一化配置默认值与字段范围。
func (cfg Config) normalized() Config {
	out := cfg
	out.ModelPath = strings.TrimSpace(out.ModelPath)
	out.ChannelID = strings.TrimSpace(out.ChannelID)
	out.DeviceID = strings.TrimSpace(out.DeviceID)
	if out.Confidence <= 0 || out.Confidence > 1 {
		out.Confidence = 0.5
	}
	if out.Iou <= 0 || out.Iou > 1 {
		out.Iou = 0.45
	}
	if out.InputWidth <= 0 {
		out.InputWidth = 640
	}
	if out.InputHeight <= 0 {
		out.InputHeight = 640
	}
	if out.FrameRate <= 0 {
		out.FrameRate = 10
	}
	if len(out.Classes) > 0 {
		cleaned := make([]string, 0, len(out.Classes))
		for _, normalizedName := range out.Classes {
			if normalizedName = strings.TrimSpace(normalizedName); normalizedName != "" {
				cleaned = append(cleaned, normalizedName)
			}
		}
		out.Classes = cleaned
	}
	return out
}

// InputSpec 推理输入规格描述。
type InputSpec struct {
	ModelPath   string
	InputNames  []string
	OutputNames []string
	InputShape  []int
	Width       int
	Height      int
}

// valid 判断输入规格是否可用于推理。
func (spec InputSpec) valid() bool {
	if strings.TrimSpace(spec.ModelPath) == "" {
		return false
	}
	width := spec.Width
	height := spec.Height
	if len(spec.InputShape) >= 4 {
		if width == 0 {
			width = spec.InputShape[2]
		}
		if height == 0 {
			height = spec.InputShape[3]
		}
	}
	return width > 0 && height > 0
}
