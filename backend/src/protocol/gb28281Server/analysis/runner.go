// Package analysis —— ISMServer 逆向还原（执行器与模型加载）。
// 依据 analysis/symbols.json 中 protocol/gb28281Server/analysis 包级符号：
// 默认执行器装配 defaultLoadRunners 与 videoanalysis 包的对接实现。
package analysis

import (
	"context"
	"encoding/json"
	"os"
	"strings"

	"ISMServer/models"
	"ISMServer/protocol/videoanalysis"
)

// analysisModelJSON 分析模型配置项（project_video_list.analysis_models /
// gb28181_channel_analysis.models 的 JSON 项；兼容仅模型 ID 的字符串数组）。
type analysisModelJSON struct {
	ID        string   `json:"id"`
	UUID      string   `json:"uuid"`
	Name      string   `json:"name"`
	Engine    string   `json:"engine"`
	ModelPath string   `json:"model_path"`
	Classes   string   `json:"classes"`
	Threshold float64  `json:"threshold"`
	Rules     string   `json:"rules"`
	ChannelID string   `json:"channel_id"`
	Channels  []string `json:"channels"`
	Interval  int      `json:"interval"`
	Enabled   *bool    `json:"enabled"`
}

// LoadAnalysisModelsFromDB 装载启用的分析模型清单：
//   - raw 非空：解析传入的 JSON（同 analysis_models 格式）；
//   - raw 为空：从 DB 读取 gb28181_channel_analysis（通道级）与
//     project_video_list.analysis_models（通道级，按 gb_code 落通道）。
func LoadAnalysisModelsFromDB(raw string) []ModelSpec {
	raw = strings.TrimSpace(raw)
	if raw != "" {
		return parseAnalysisModels(raw, "")
	}
	out := make([]ModelSpec, 0, 8)
	seen := map[string]bool{}
	add := func(list []ModelSpec, channel string) {
		for _, value := range list {
			if channel != "" {
				value.ChannelIDs = []string{channel}
			}
			if strings.TrimSpace(value.ID) == "" || len(value.ChannelIDs) == 0 {
				continue
			}
			for _, ch := range value.ChannelIDs {
				key := value.ID + "|" + ch
				if seen[key] {
					continue
				}
				seen[key] = true
				cp := value
				cp.ChannelIDs = []string{ch}
				out = append(out, cp)
			}
		}
	}
	db := models.EnsureDB()
	if db == nil {
		return out
	}
	var channelConfigs []models.Gb28181ChannelAnalysis
	if err := db.Where("enabled = ? AND models IS NOT NULL AND models <> ''", true).
		Find(&channelConfigs).Error; err == nil {
		for _, cfg := range channelConfigs {
			if strings.TrimSpace(cfg.ChannelId) == "" {
				continue
			}
			for _, value2 := range parseAnalysisModels(cfg.Models, cfg.ChannelId) {
				value2.DeviceID = cfg.DeviceId
				value2.DeviceName = cfg.ChannelName
				value2.ProjectUUID = cfg.ProjectUuid
				add([]ModelSpec{value2}, cfg.ChannelId)
			}
		}
	}
	var videos []models.ProjectVideoList
	if err := db.Where("analysis_models IS NOT NULL AND analysis_models <> '' AND analysis_models <> '[]'").
		Find(&videos).Error; err == nil {
		for _, value3 := range videos {
			if strings.TrimSpace(value3.GbCode) == "" {
				continue
			}
			for _, value4 := range parseAnalysisModels(value3.AnalysisModels, value3.GbCode) {
				value4.DeviceID = value3.GbCode
				value4.DeviceName = value3.Name
				value4.ProjectUUID = value3.ProjectUuid
				add([]ModelSpec{value4}, value3.GbCode)
			}
		}
	}
	if len(out) == 0 && strings.TrimSpace(os.Getenv("ISM_ANALYSIS_MODELS")) != "" {
		return parseAnalysisModels(os.Getenv("ISM_ANALYSIS_MODELS"), "")
	}
	return out
}

// parseAnalysisModels 解析 JSON 模型数组（兼容字符串 ID 数组）。
func parseAnalysisModels(raw string, channel string) []ModelSpec {
	raw = strings.TrimSpace(raw)
	if raw == "" {
		return nil
	}
	var mixed []json.RawMessage
	if err := json.Unmarshal([]byte(raw), &mixed); err != nil {
		return nil
	}
	out := make([]ModelSpec, 0, len(mixed))
	for _, item := range mixed {
		var id string
		if err := json.Unmarshal(item, &id); err == nil {
			id = strings.TrimSpace(id)
			if id == "" {
				continue
			}
			chans := nonEmptyChannels(nil, channel)
			if len(chans) == 0 {
				continue
			}
			out = append(out, ModelSpec{ID: id, Name: id, ChannelIDs: chans})
			continue
		}
		var it analysisModelJSON
		if err := json.Unmarshal(item, &it); err != nil {
			continue
		}
		id = strings.TrimSpace(it.ID)
		if id == "" {
			id = strings.TrimSpace(it.UUID)
		}
		if id == "" {
			continue
		}
		if it.Enabled != nil && !*it.Enabled {
			continue
		}
		chans := make([]string, 0, len(it.Channels)+2)
		for _, value := range it.Channels {
			if strings.TrimSpace(value) != "" {
				chans = append(chans, strings.TrimSpace(value))
			}
		}
		if strings.TrimSpace(it.ChannelID) != "" {
			chans = append(chans, strings.TrimSpace(it.ChannelID))
		}
		if channel != "" {
			chans = append(chans, channel)
		}
		chans = uniqueStrings(chans)
		if len(chans) == 0 {
			continue
		}
		name := it.Name
		if name == "" {
			name = id
		}
		out = append(out, ModelSpec{
			ID:         id,
			Name:       name,
			Engine:     videoanalysis.NormalizeEngine(it.Engine),
			ChannelIDs: chans,
			Interval:   it.Interval,
			ModelPath:  it.ModelPath,
			Classes:    it.Classes,
			Threshold:  it.Threshold,
			Rules:      it.Rules,
		})
	}
	return out
}

func nonEmptyChannels(chans []string, extra string) []string {
	out := make([]string, 0, len(chans)+1)
	for _, value := range chans {
		if strings.TrimSpace(value) != "" {
			out = append(out, strings.TrimSpace(value))
		}
	}
	if strings.TrimSpace(extra) != "" {
		out = append(out, strings.TrimSpace(extra))
	}
	return uniqueStrings(out)
}

func uniqueStrings(in []string) []string {
	seen := make(map[string]bool, len(in))
	out := make([]string, 0, len(in))
	for _, value := range in {
		if value == "" || seen[value] {
			continue
		}
		seen[value] = true
		out = append(out, value)
	}
	return out
}

// analysisRunner 基于 videoanalysis.Analyzer 的分析执行器。
type analysisRunner struct{}

// Run 启动一路分析会话：创建 videoanalysis.Analyzer，注入码流包并阻塞运行，
// 上下文取消时关闭分析器。码流由 PacketSource（GB28181 媒体 Hub）提供。
func (analysisRunner2 analysisRunner) Run(ctx context.Context, spec ModelSpec) error {
	channel := firstChannel(spec.ChannelIDs)
	cfg := analysisConfigFor(spec, channel)
	cfg.ModelPath = spec.ModelPath
	cfg.Classes = splitModelClasses(spec.Classes)
	if spec.Threshold > 0 {
		cfg.Threshold = spec.Threshold
	}
	cfg.DeviceID = spec.DeviceID
	cfg.Device = spec.DeviceID
	cfg.DeviceName = spec.DeviceName
	cfg.ProjectUUID = spec.ProjectUUID
	if cfg.Rules == nil {
		cfg.Rules = []videoanalysis.AnalysisRule{}
	}

	analyzer := videoanalysis.NewMultiAnalyzer(cfg)
	if analyzer == nil {
		<-ctx.Done()
		return nil
	}
	defer analyzer.Close()

	src := currentPacketSource()
	if src == nil {
		<-ctx.Done()
		return nil
	}
	packets, cancel, err := src.SubscribePackets(ctx, channel, spec.DeviceID)
	if cancel != nil {
		defer cancel()
	}
	if err != nil || packets == nil {
		<-ctx.Done()
		return nil
	}
	for {
		select {
		case <-ctx.Done():
			return nil
		case value, ok := <-packets:
			if !ok {
				return nil
			}
			analyzer.Submit(value)
		}
	}
}

// splitModelClasses 把类别配置（JSON 数组或逗号分隔串）拆成字符串切片。
func splitModelClasses(raw string) []string {
	raw = strings.TrimSpace(raw)
	if raw == "" {
		return nil
	}
	var list []string
	if err := json.Unmarshal([]byte(raw), &list); err == nil {
		return list
	}
	parts := strings.Split(raw, ",")
	out := make([]string, 0, len(parts))
	for _, value := range parts {
		if value = strings.TrimSpace(value); value != "" {
			out = append(out, value)
		}
	}
	return out
}

// analysisConfigFor 由模型规格生成 videoanalysis 分析配置。
func analysisConfigFor(model ModelSpec, channel string) videoanalysis.AnalysisConfig {
	interval := model.Interval
	if interval <= 0 {
		interval = 1000
	}
	return videoanalysis.AnalysisConfig{
		Engine:    model.Engine,
		ChannelID: channel,
		Interval:  interval,
		Enabled:   true,
		Codec:     "h264",
		Classes:   splitModelClasses(model.Classes),
		Threshold: model.Threshold,
		DeviceID:  model.DeviceID,
		Device:    model.DeviceID,
	}
}

// defaultLoadRunners 返回内置分析执行器装配函数。
func defaultLoadRunners() []Runner {
	return []Runner{analysisRunner{}}
}
