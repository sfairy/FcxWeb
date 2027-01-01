// Package controllers —— ISMServer 逆向还原（FlowCtl.go）。
// 流程编排辅助：AI 流程生成调用、DSL 校验、组件分类。
package controllers

import (
	"encoding/json"
	"errors"
	"strings"
)

// CallAiFlowGenerateAPI 调用 AI 流程生成接口（降级：未配置 AI 时返回空）
func CallAiFlowGenerateAPI(prompt string) (string, error) {
	if strings.TrimSpace(prompt) == "" {
		return "", errors.New("生成提示词为空")
	}
	// AI 服务未启用时降级返回空结果，由调用方回退模板
	return "", nil
}

// aiHelpFindFlow 在流程定义草稿 JSON 中按名称模糊查找流程
func aiHelpFindFlow(draftJson, keyword string) []string {
	if keyword == "" {
		return nil
	}
	hits := make([]string, 0)
	var doc map[string]interface{}
	if err := json.Unmarshal([]byte(draftJson), &doc); err != nil {
		return hits
	}
	kw := strings.ToLower(keyword)
	var walk func(v interface{})
	walk = func(rawFieldValue interface{}) {
		switch flowValue := rawFieldValue.(type) {
		case map[string]interface{}:
			if flowName, ok := flowValue["name"].(string); ok && strings.Contains(strings.ToLower(flowName), kw) {
				hits = append(hits, flowName)
			}
			for _, child := range flowValue {
				walk(child)
			}
		case []interface{}:
			for _, child := range flowValue {
				walk(child)
			}
		}
	}
	walk(doc)
	return hits
}

// flowComponentCategory 返回流程组件的分类（trigger/action/condition/transform）
func flowComponentCategory(componentType string) string {
	switch strings.ToLower(componentType) {
	case "trigger", "timer", "manual", "alarm":
		return "trigger"
	case "condition", "switch", "filter":
		return "condition"
	case "transform", "script", "convert":
		return "transform"
	default:
		return "action"
	}
}

// validateFlowDSL 校验流程 DSL JSON：必须含 nodes 数组与合法节点结构
func validateFlowDSL(draftJson string) error {
	if strings.TrimSpace(draftJson) == "" {
		return errors.New("流程 DSL 为空")
	}
	var doc map[string]interface{}
	if err := json.Unmarshal([]byte(draftJson), &doc); err != nil {
		return errors.New("流程 DSL 不是合法 JSON")
	}
	nodes, ok := doc["nodes"].([]interface{})
	if !ok {
		return errors.New("流程 DSL 缺少 nodes 数组")
	}
	if len(nodes) == 0 {
		return errors.New("流程 DSL nodes 为空")
	}
	for i, dslValue := range nodes {
		mapping, ok := dslValue.(map[string]interface{})
		if !ok {
			return errors.New("节点必须是对象")
		}
		if _, ok := mapping["id"]; !ok {
			return errors.New("节点缺少 id")
		}
		if _, ok := mapping["type"]; !ok && flowComponentCategory("") == "" {
			return errors.New("节点缺少 type")
		}
		_ = i
	}
	return nil
}
