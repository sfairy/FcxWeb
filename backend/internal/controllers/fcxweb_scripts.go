// Package controllers —— FcxWeb 逆向还原（FcxWebScripts.go）。
package controllers

import (
	"bytes"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"os"
	"strings"
	"time"

	fcxwebscript "fcxweb/backend/internal/task/fcxwebscript"
)

// CallAiScriptGenerateAPI 调用配置的大模型接口生成 FcxWeb 脚本文本。
// 接口地址取环境变量 FCXWEB_AI_API_URL，密钥取 FCXWEB_AI_API_KEY，模型取 FCXWEB_AI_MODEL；
// 响应兼容 OpenAI Chat Completions 与通用 {content|text|script} JSON 结构。
func CallAiScriptGenerateAPI(prompt string) (string, error) {
	prompt = strings.TrimSpace(prompt)
	if prompt == "" {
		return "", errors.New("FcxWebScripts: prompt required")
	}
	endpoint := strings.TrimSpace(os.Getenv("FCXWEB_AI_API_URL"))
	if endpoint == "" {
		return "", errors.New("FcxWebScripts: FCXWEB_AI_API_URL not configured")
	}
	model := os.Getenv("FCXWEB_AI_MODEL")
	if model == "" {
		model = "gpt-4o-mini"
	}
	body, _ := json.Marshal(map[string]any{
		"model": model,
		"messages": []map[string]string{
			{"role": "system", "content": "你是 FcxWeb 脚本生成器，只输出可执行 JavaScript 脚本，不要输出解释。"},
			{"role": "user", "content": prompt},
		},
		"temperature": 0.2,
	})
	req, err := http.NewRequest(http.MethodPost, endpoint, bytes.NewReader(body))
	if err != nil {
		return "", err
	}
	req.Header.Set("Content-Type", "application/json")
	if apiKey := os.Getenv("FCXWEB_AI_API_KEY"); apiKey != "" {
		req.Header.Set("Authorization", "Bearer "+apiKey)
	}
	client := &http.Client{Timeout: 60 * time.Second}
	resp, err := client.Do(req)
	if err != nil {
		return "", err
	}
	defer resp.Body.Close()
	raw, err := io.ReadAll(io.LimitReader(resp.Body, 2<<20))
	if err != nil {
		return "", err
	}
	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		return "", fmt.Errorf("FcxWebScripts: AI API status %d: %s", resp.StatusCode, strings.TrimSpace(string(raw)))
	}
	var parsed struct {
		Content string `json:"content"`
		Text    string `json:"text"`
		Script  string `json:"script"`
		Choices []struct {
			Message struct {
				Content string `json:"content"`
			} `json:"message"`
		} `json:"choices"`
	}
	if err := json.Unmarshal(raw, &parsed); err != nil {
		return "", fmt.Errorf("FcxWebScripts: decode AI response: %w", err)
	}
	out := parsed.Script
	if out == "" {
		out = parsed.Content
	}
	if out == "" {
		out = parsed.Text
	}
	if out == "" && len(parsed.Choices) > 0 {
		out = parsed.Choices[0].Message.Content
	}
	return normalizeGeneratedScript(out), nil
}

// ExecuteFcxWebScript 在 FcxWeb 脚本引擎中执行脚本并返回执行结果。
func ExecuteFcxWebScript(projectUUID, script string, extra map[string]interface{}) (fcxwebscript.ScriptResult, error) {
	if strings.TrimSpace(script) == "" {
		return fcxwebscript.ScriptResult{}, errors.New("FcxWebScripts: empty script")
	}
	return fcxwebscript.ExecuteScript(projectUUID, normalizeGeneratedScript(script), extra), nil
}

// normalizeGeneratedScript 清理模型输出的 Markdown 代码围栏与首尾空白。
func normalizeGeneratedScript(text string) string {
	text = strings.TrimSpace(text)
	if strings.HasPrefix(text, "```") {
		if scriptIndex := strings.IndexByte(text, '\n'); scriptIndex >= 0 {
			text = text[scriptIndex+1:]
		} else {
			text = strings.TrimPrefix(text, "```")
		}
	}
	text = strings.TrimSpace(text)
	text = strings.TrimSuffix(text, "```")
	return strings.TrimSpace(text)
}
