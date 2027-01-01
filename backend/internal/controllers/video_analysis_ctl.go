// Package controllers —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json（pclntab 符号）、legacy/analysis/schema.sql（ism.db）
package controllers

import (
	"encoding/json"
	"errors"
	"fcxweb/backend/internal/service"
	"os"
	"path/filepath"
	"strconv"
	"strings"

	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol/videoanalysis"
	"fcxweb/backend/internal/protocol/videoserver"
)

// ==================== 内部辅助 ====================

// videoOK 输出成功响应
func (videoController *VideoController) videoOK(payloadData interface{}) {
	videoController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": payloadData}
	videoController.ServeJSON()
}

// videoFail 输出失败响应
func (videoController *VideoController) videoFail(err error) {
	errorMessage := "ok"
	if err != nil {
		errorMessage = err.Error()
	}
	videoController.Data["json"] = map[string]interface{}{"code": 1, "msg": errorMessage}
	videoController.ServeJSON()
}

// videoBody 解析 JSON 请求体
func (videoController *VideoController) videoBody(rawFieldValue interface{}) error {
	if len(videoController.Ctx.Input.RequestBody) == 0 {
		return errors.New("empty request body")
	}
	return json.Unmarshal(videoController.Ctx.Input.RequestBody, rawFieldValue)
}

// videoUUID 生成视频通道 uuid
func (videoController *VideoController) videoUUID(uuid string) string {
	if uuid == "" {
		return service.RandString(16)
	}
	return uuid
}

// videoFind 按 id 或 uuid 定位视频通道
func (videoController *VideoController) videoFind(recordID, uuid string) (*models.ProjectVideoList, error) {
	if recordID != "" {
		number, err := strconv.ParseUint(recordID, 10, 64)
		if err == nil {
			return service.GetProjectVideoList(uint(number))
		}
	}
	if uuid != "" {
		videoList, err := service.GetAllVideoList(videoController.GetString("project_uuid"))
		if err != nil {
			return nil, err
		}
		for _, videoValue := range videoList {
			if videoValue.Uuid == uuid {
				return videoValue, nil
			}
		}
	}
	return nil, errors.New("video channel not found")
}

// videoRecordRoot 录像/抓拍根目录（与 videoServer 配置一致）
func (videoController *VideoController) videoRecordRoot() string {
	if root := videoserver.Config().RecordRoot; root != "" {
		return root
	}
	return "record"
}

// videoStreamURL 按格式返回对外播放地址（与 videoServer 内部规则一致）
func (videoController *VideoController) videoStreamURL(uuid, format string) string {
	cfg := videoserver.Config()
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
func (videoController *VideoController) videoSnapTree(root string) map[string][]string {
	tree := make(map[string][]string)
	entries, err := os.ReadDir(root)
	if err != nil {
		return tree
	}
	for _, treeValue := range entries {
		if treeValue.IsDir() {
			continue
		}
		ext := strings.ToLower(filepath.Ext(treeValue.Name()))
		if ext != ".jpg" && ext != ".jpeg" && ext != ".png" {
			continue
		}
		stamp := strings.SplitN(treeValue.Name(), "-", 2)[0]
		tree[stamp] = append(tree[stamp], treeValue.Name())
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
	for _, entriesValue := range entries {
		if entriesValue.IsDir() {
			out = append(out, entriesValue.Name())
		}
	}
	return out
}

// ==================== AI 模型管理 ====================

// AIModelList 查询 AI 分析模型列表
func (videoController *VideoController) AIModelList() {
	videoController.videoOK(videoserver.ReadAnalysisConfig())
}

// AIModelSettings 覆盖保存 AI 分析模型配置
func (videoController *VideoController) AIModelSettings() {
	var analysisModelItemList []videoserver.AnalysisModelItem
	if err := videoController.videoBody(&analysisModelItemList); err != nil {
		videoController.videoFail(err)
		return
	}
	for i := range analysisModelItemList {
		if analysisModelItemList[i].UUID == "" {
			analysisModelItemList[i].UUID = service.RandString(16)
		}
		analysisModelItemList[i].Engine = videoanalysis.NormalizeEngine(analysisModelItemList[i].Engine)
	}
	if err := videoserver.UpdateAnalysisConfig(analysisModelItemList); err != nil {
		videoController.videoFail(err)
		return
	}
	videoController.videoOK(analysisModelItemList)
}

// AIModelEnable 启用/禁用 AI 分析模型
func (videoController *VideoController) AIModelEnable() {
	uuid := videoController.GetString("uuid")
	enabled, _ := videoController.GetBool("enabled", true)
	if uuid == "" {
		videoController.videoFail(errors.New("uuid required"))
		return
	}
	enableList := videoserver.ReadAnalysisConfig()
	found := false
	for i := range enableList {
		if enableList[i].UUID == uuid {
			enableList[i].Enabled = enabled
			found = true
		}
	}
	if !found {
		videoController.videoFail(errors.New("model not found"))
		return
	}
	if err := videoserver.UpdateAnalysisConfig(enableList); err != nil {
		videoController.videoFail(err)
		return
	}
	videoController.videoOK(nil)
}

// AIModelDelete 删除 AI 分析模型配置项
func (videoController *VideoController) AIModelDelete() {
	uuid := videoController.GetString("uuid")
	if uuid == "" {
		videoController.videoFail(errors.New("uuid required"))
		return
	}
	modelList := videoserver.ReadAnalysisConfig()
	out := make([]videoserver.AnalysisModelItem, 0, len(modelList))
	found := false
	for _, it := range modelList {
		if it.UUID == uuid {
			found = true
			continue
		}
		out = append(out, it)
	}
	if !found {
		videoController.videoFail(errors.New("model not found"))
		return
	}
	if err := videoserver.UpdateAnalysisConfig(out); err != nil {
		videoController.videoFail(err)
		return
	}
	videoController.videoOK(nil)
}

// AIModelUpload 上传 AI 模型文件到分析模型目录
func (videoController *VideoController) AIModelUpload() {
	file, header, err := videoController.GetFile("file")
	if err != nil {
		videoController.videoFail(err)
		return
	}
	defer file.Close()
	dir := filepath.Join("data", "tpl", "analysis")
	if err := os.MkdirAll(dir, 0o755); err != nil {
		videoController.videoFail(err)
		return
	}
	uploadName := filepath.Base(header.Filename)
	path := filepath.Join(dir, uploadName)
	if err := videoController.SaveToFile(header.Filename, path); err != nil {
		videoController.videoFail(err)
		return
	}
	videoController.videoOK(map[string]interface{}{"name": uploadName, "path": path})
}

// ==================== 通道管理（RTSP / 本地摄像头） ====================

// ==================== 直播 / 回放 / 状态 ====================

// SetVideoAnalysisModels 设置视频通道关联的分析模型
func (videoController *VideoController) SetVideoAnalysisModels() {
	var body struct {
		Models []string `json:"models"`
	}
	if err := videoController.videoBody(&body); err != nil {
		videoController.videoFail(err)
		return
	}
	modelsValue, err := videoController.videoFind(videoController.GetString("id"), videoController.GetString("uuid"))
	if err != nil {
		videoController.videoFail(err)
		return
	}
	modelsValue.AnalysisModels = strings.Join(body.Models, ",")
	if err := service.VideoUpdate(modelsValue); err != nil {
		videoController.videoFail(err)
		return
	}
	videoController.videoOK(modelsValue)
}

// ==================== GB28181 ====================

// ==================== 录像 / 抓拍 ====================

// ==================== 命令执行 ====================
