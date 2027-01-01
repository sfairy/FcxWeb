// Package controllers —— ISMServer 逆向还原（AiHelpCtl.go）。
//
// 依据 legacy/analysis/symbols.json：AI 帮助助手编排（知识库加载、两遍问答、
// 数据查询执行入口）。本文件只含帮助聊天编排辅助；
// 底层模型调用在 AiModels.go，提示词索引在 controllers/aihelpprompt。
package controllers

import (
	"encoding/json"
	"strings"

	"fcxweb/backend/internal/controllers/aihelpprompt"
)

// aiHelpKnowledge 帮助知识上下文（系统提示词 + 裁剪预算）。
type aiHelpKnowledge struct {
	// systemPrompt 完整系统提示词（AIHelpPrompt.md）
	systemPrompt string
	// budget 提示词预算（0 = 不裁剪）
	budget int
}

// loadHelpKnowledge 加载帮助助手知识：读取 conf/skill/AIHelpPrompt.md，
// 按 ai.conf helppromptbudget 决定是否裁剪。
func loadHelpKnowledge() aiHelpKnowledge {
	currentAiHelpKnowledge := aiHelpKnowledge{}
	cfg, err := loadAIConfig()
	if err == nil {
		currentAiHelpKnowledge.budget = cfg.HelpPromptBudge
	}
	currentAiHelpKnowledge.systemPrompt = loadSkillPrompt("AIHelpPrompt.md")
	if currentAiHelpKnowledge.budget > 0 && len([]rune(currentAiHelpKnowledge.systemPrompt)) > currentAiHelpKnowledge.budget {
		// 超预算：用索引按提问裁剪（由调用方 aiHelpSecondPass 传入 query）
		currentAiHelpKnowledge.systemPrompt = currentAiHelpKnowledge.systemPrompt[:currentAiHelpKnowledge.budget] + "\n…（内容超预算已截断）"
	}
	return currentAiHelpKnowledge
}

// aiHelpSecondPass 两遍问答第二遍：把第一遍提取的数据查询结果注入上下文后重新提问。
// 返回最终回答文本；无查询块时直接返回第一遍结果。
func aiHelpSecondPass(question string, firstAnswer string, images []string) (string, error) {
	queries := aiHelpExtractDataQueries(firstAnswer)
	if len(queries) == 0 {
		return firstAnswer, nil
	}
	cfg, _ := loadAIConfig()
	lim := aiHelpLimitsForBudget(cfg.HelpPromptBudge)
	var results []string
	for _, passValue := range queries {
		passRows, err := aiHelpExecuteDataQuery(passValue, lim)
		if err != nil {
			results = append(results, "查询失败: "+err.Error())
			continue
		}
		payload, _ := json.Marshal(passRows)
		results = append(results, string(payload))
	}
	knowledge := loadHelpKnowledge()
	messages := buildAIHelpMessages(
		knowledge.systemPrompt,
		[]map[string]string{
			{"role": "user", "content": question},
			{"role": "assistant", "content": firstAnswer},
		},
		"数据查询结果如下，请依据结果用简体中文回答用户问题：\n"+strings.Join(results, "\n"),
		nil,
	)
	return callAIHelpMessages(messages)
}

// aiHelpRunDataQuery 执行助手响应中的数据查询并把结果表格化为文本。
func aiHelpRunDataQuery(answer string) string {
	queries := aiHelpExtractDataQueries(answer)
	if len(queries) == 0 {
		return ""
	}
	cfg, _ := loadAIConfig()
	lim := aiHelpLimitsForBudget(cfg.HelpPromptBudge)
	var sb strings.Builder
	for _, helpValue := range queries {
		helpRows, err := aiHelpExecuteDataQuery(helpValue, lim)
		if err != nil {
			sb.WriteString("查询失败: " + err.Error() + "\n")
			continue
		}
		for _, currentHelpValue := range helpRows {
			payload, _ := json.Marshal(currentHelpValue)
			sb.Write(append(payload, '\n'))
		}
	}
	return sb.String()
}

// aiHelpSelectKnowledge 按提问从提示词索引挑选知识片段（预算内）。
func aiHelpSelectKnowledge(query string, limit int) []string {
	ix := aihelpprompt.BuildIndex()
	ids := ix.Select(query, limit)
	out := make([]string, 0, len(ids))
	for _, recordID := range ids {
		if text := ix.Get(recordID); text != "" {
			out = append(out, text)
		}
	}
	return out
}
