// Package controllers —— ISMServer 逆向还原。
// 依据: analysis/symbols.json（pclntab 符号）、analysis/schema.sql（ism.db）
package controllers

import (
	"encoding/json"
	"errors"
	"os"
	"path/filepath"
	"strconv"
	"strings"

	"ISMServer/models"
	"ISMServer/protocol/videoServer"
	"ISMServer/protocol/videoanalysis"
)

// ==================== 内部辅助 ====================

// videoOK 输出成功响应
func (c *VideoController) videoOK(data interface{}) {
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": data}
	c.ServeJSON()
}

// videoFail 输出失败响应
func (c *VideoController) videoFail(err error) {
	msg := "ok"
	if err != nil {
		msg = err.Error()
	}
	c.Data["json"] = map[string]interface{}{"code": 1, "msg": msg}
	c.ServeJSON()
}

// videoBody 解析 JSON 请求体
func (c *VideoController) videoBody(v interface{}) error {
	if len(c.Ctx.Input.RequestBody) == 0 {
		return errors.New("empty request body")
	}
	return json.Unmarshal(c.Ctx.Input.RequestBody, v)
}

// videoUUID 生成视频通道 uuid
func (c *VideoController) videoUUID(uuid string) string {
	if uuid == "" {
		return models.RandString(16)
	}
	return uuid
}

// videoFind 按 id 或 uuid 定位视频通道
func (c *VideoController) videoFind(id, uuid string) (*models.ProjectVideoList, error) {
	if id != "" {
		n, err := strconv.ParseUint(id, 10, 64)
		if err == nil {
			return models.GetProjectVideoList(uint(n))
		}
	}
	if uuid != "" {
		list, err := models.GetAllVideoList(c.GetString("project_uuid"))
		if err != nil {
			return nil, err
		}
		for _, v := range list {
			if v.Uuid == uuid {
				return v, nil
			}
		}
	}
	return nil, errors.New("video channel not found")
}

// videoRecordRoot 录像/抓拍根目录（与 videoServer 配置一致）
func (c *VideoController) videoRecordRoot() string {
	if root := videoServer.Config().RecordRoot; root != "" {
		return root
	}
	return "record"
}

// videoStreamURL 按格式返回对外播放地址（与 videoServer 内部规则一致）
func (c *VideoController) videoStreamURL(uuid, format string) string {
	cfg := videoServer.Config()
	port := cfg.GetWebRTCPortMin()
	if port == 0 {
		port = 8083
	}
	switch format {
	case "flv":
		return "http://127.0.0.1:" + strconv.Itoa(port) + "/" + uuid + ".flv"
	case "hls":
		return "http://127.0.0.1:" + strconv.Itoa(port) + "/" + uuid + "/hls/" + uuid + ".m3u8"
	case "ws":
		return "ws://127.0.0.1:" + strconv.Itoa(port) + "/" + uuid + ".ws.flv"
	default:
		return "webrtc://127.0.0.1:" + strconv.Itoa(port) + "/" + uuid
	}
}

// videoSnapTree 将目录中的抓拍图片按日期前缀分组
func (c *VideoController) videoSnapTree(root string) map[string][]string {
	tree := make(map[string][]string)
	entries, err := os.ReadDir(root)
	if err != nil {
		return tree
	}
	for _, e := range entries {
		if e.IsDir() {
			continue
		}
		ext := strings.ToLower(filepath.Ext(e.Name()))
		if ext != ".jpg" && ext != ".jpeg" && ext != ".png" {
			continue
		}
		stamp := strings.SplitN(e.Name(), "-", 2)[0]
		tree[stamp] = append(tree[stamp], e.Name())
	}
	return tree
}

// videoDirEntries 返回目录下的一级子目录名
func videoDirEntries(root string) []string {
	entries, err := os.ReadDir(root)
	if err != nil {
		return nil
	}
	out := make([]string, 0, len(entries))
	for _, e := range entries {
		if e.IsDir() {
			out = append(out, e.Name())
		}
	}
	return out
}

// ==================== AI 模型管理 ====================

// AIModelList 查询 AI 分析模型列表
func (c *VideoController) AIModelList() {
	c.videoOK(videoServer.ReadAnalysisConfig())
}

// AIModelSettings 覆盖保存 AI 分析模型配置
func (c *VideoController) AIModelSettings() {
	var items []videoServer.AnalysisModelItem
	if err := c.videoBody(&items); err != nil {
		c.videoFail(err)
		return
	}
	for i := range items {
		if items[i].UUID == "" {
			items[i].UUID = models.RandString(16)
		}
		items[i].Engine = videoanalysis.NormalizeEngine(items[i].Engine)
	}
	if err := videoServer.UpdateAnalysisConfig(items); err != nil {
		c.videoFail(err)
		return
	}
	c.videoOK(items)
}

// AIModelEnable 启用/禁用 AI 分析模型
func (c *VideoController) AIModelEnable() {
	uuid := c.GetString("uuid")
	enabled, _ := c.GetBool("enabled", true)
	if uuid == "" {
		c.videoFail(errors.New("uuid required"))
		return
	}
	items := videoServer.ReadAnalysisConfig()
	found := false
	for i := range items {
		if items[i].UUID == uuid {
			items[i].Enabled = enabled
			found = true
		}
	}
	if !found {
		c.videoFail(errors.New("model not found"))
		return
	}
	if err := videoServer.UpdateAnalysisConfig(items); err != nil {
		c.videoFail(err)
		return
	}
	c.videoOK(nil)
}

// AIModelDelete 删除 AI 分析模型配置项
func (c *VideoController) AIModelDelete() {
	uuid := c.GetString("uuid")
	if uuid == "" {
		c.videoFail(errors.New("uuid required"))
		return
	}
	items := videoServer.ReadAnalysisConfig()
	out := make([]videoServer.AnalysisModelItem, 0, len(items))
	found := false
	for _, it := range items {
		if it.UUID == uuid {
			found = true
			continue
		}
		out = append(out, it)
	}
	if !found {
		c.videoFail(errors.New("model not found"))
		return
	}
	if err := videoServer.UpdateAnalysisConfig(out); err != nil {
		c.videoFail(err)
		return
	}
	c.videoOK(nil)
}

// AIModelUpload 上传 AI 模型文件到分析模型目录
func (c *VideoController) AIModelUpload() {
	file, header, err := c.GetFile("file")
	if err != nil {
		c.videoFail(err)
		return
	}
	defer file.Close()
	dir := filepath.Join("data", "tpl", "analysis")
	if err := os.MkdirAll(dir, 0o755); err != nil {
		c.videoFail(err)
		return
	}
	name := filepath.Base(header.Filename)
	path := filepath.Join(dir, name)
	if err := c.SaveToFile(header.Filename, path); err != nil {
		c.videoFail(err)
		return
	}
	c.videoOK(map[string]interface{}{"name": name, "path": path})
}

// ==================== 通道管理（RTSP / 本地摄像头） ====================

// ==================== 直播 / 回放 / 状态 ====================

// SetVideoAnalysisModels 设置视频通道关联的分析模型
func (c *VideoController) SetVideoAnalysisModels() {
	var body struct {
		Models []string `json:"models"`
	}
	if err := c.videoBody(&body); err != nil {
		c.videoFail(err)
		return
	}
	v, err := c.videoFind(c.GetString("id"), c.GetString("uuid"))
	if err != nil {
		c.videoFail(err)
		return
	}
	v.AnalysisModels = strings.Join(body.Models, ",")
	if err := models.VideoUpdate(v); err != nil {
		c.videoFail(err)
		return
	}
	c.videoOK(v)
}

// ==================== GB28181 ====================

// ==================== 录像 / 抓拍 ====================

// ==================== 命令执行 ====================
