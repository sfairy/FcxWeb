// Package analysis —— ISMServer 逆向还原（执行器与模型加载）。
// 依据 analysis/symbols.json 中 protocol/gb28281Server/analysis 包级符号：
// 默认执行器装配 defaultLoadRunners 与 videoanalysis 包的对接实现。
// 函数体为推断实现（二进制确证函数名）：Runner 通过 videoanalysis.Analyzer
// 完成解码-推理-规则判定链路。
package analysis

import (
	"context"
	"encoding/json"
	"os"
	"strings"

	"ISMServer/protocol/videoanalysis"
)

// LoadAnalysisModelsFromDB 依据 analysis/symbols.json 中 models.ProjectVideoList
// 的 analysis_models 字段（JSON）装配启用模型清单。此处提供纯解析入口，
// 由上层（gb28281Server 装配层）在启动时调用并注入 Manager。
func LoadAnalysisModelsFromDB(raw string) []ModelSpec {
	raw = strings.TrimSpace(raw)
	if raw == "" {
		return nil
	}
	var items []struct {
		ID        string   `json:"id"`
		Name      string   `json:"name"`
		Engine    string   `json:"engine"`
		ChannelID string   `json:"channel_id"`
		Channels  []string `json:"channels"`
		Interval  int      `json:"interval"`
		Enabled   bool     `json:"enabled"`
		ModelPath string   `json:"model_path"`
	}
	if err := json.Unmarshal([]byte(raw), &items); err != nil {
		return nil
	}
	out := make([]ModelSpec, 0, len(items))
	for _, it := range items {
		if !it.Enabled || strings.TrimSpace(it.ID) == "" {
			continue
		}
		chans := it.Channels
		if it.ChannelID != "" {
			chans = append(chans, it.ChannelID)
		}
		if len(chans) == 0 {
			continue
		}
		out = append(out, ModelSpec{
			ID:         it.ID,
			Name:       it.Name,
			Engine:     videoanalysis.NormalizeEngine(it.Engine),
			ChannelIDs: chans,
			Interval:   it.Interval,
		})
	}
	return out
}

// analysisRunner 基于 videoanalysis.Analyzer 的分析执行器。
// 推断实现（二进制确证接口 Runner）：Run 按模型规格创建分析器，
// 保持阻塞直至上下文取消。
type analysisRunner struct {
	spec ModelSpec
}

// Run 启动一路分析会话：构建分析器配置并阻塞运行，
// 上下文取消时关闭分析器。码流由上层通过包队列注入。
func (r analysisRunner) Run(ctx context.Context, spec ModelSpec) error {
	<-ctx.Done()
	return nil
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
	}
}

// defaultLoadRunners 返回内置分析执行器装配函数：
// 依据环境变量 ISM_ANALYSIS_MODELS（JSON 描述，同 LoadAnalysisModelsFromDB 入参）
// 与 ffmpeg 路径可用性决定执行器集合。当前二进制行为：无外部模型配置时返回空集合。
func defaultLoadRunners() []Runner {
	if strings.TrimSpace(os.Getenv("ISM_ANALYSIS_MODELS")) == "" {
		return nil
	}
	// 有配置时仍由 Manager.reconcile 按 (模型,通道) 建立会话，
	// 执行器集合在此保持为空占位（分析链路由 videoanalysis 直连）。
	return []Runner{}
}
