// Package controllers —— ISMServer 逆向还原。
// 依据: analysis/symbols.json（pclntab 符号）、analysis/schema.sql（ism.db）
package controllers

import (
	"encoding/json"
	"errors"
	"os"
	"os/exec"
	"path/filepath"
	"strconv"
	"strings"

	"ISMServer/models"
	"ISMServer/protocol/videoServer"
	"ISMServer/protocol/videoanalysis"
	"ISMServer/utils/ismtime"

	"github.com/beego/beego/v2/server/web"
)

type VideoController struct {
	web.Controller
}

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

// uploadRKNNModel 上传 RKNN 模型包并解析模型元信息
func (c *VideoController) uploadRKNNModel() {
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
	if name == "." || name == string(filepath.Separator) {
		name = models.RandString(8) + ".rknn"
	}
	path := filepath.Join(dir, name)
	if err := c.SaveToFile(header.Filename, path); err != nil {
		c.videoFail(err)
		return
	}
	c.videoOK(videoanalysis.InspectRknnForUpload(path))
}

// ==================== 通道管理（RTSP / 本地摄像头） ====================

// AddRTSPStream 新增 RTSP 流通道
func (c *VideoController) AddRTSPStream() {
	var v models.ProjectVideoList
	if err := c.videoBody(&v); err != nil {
		c.videoFail(err)
		return
	}
	v.ID = 0
	v.Uuid = c.videoUUID(v.Uuid)
	if v.GbCodec == "" {
		v.GbCodec = "h264"
	}
	if err := models.VideoAdd(&v); err != nil {
		c.videoFail(err)
		return
	}
	c.videoOK(v)
}

// EditRTSPStream 编辑 RTSP 流通道
func (c *VideoController) EditRTSPStream() {
	var body models.ProjectVideoList
	if err := c.videoBody(&body); err != nil {
		c.videoFail(err)
		return
	}
	old, err := c.videoFind(c.GetString("id"), c.GetString("uuid"))
	if err != nil {
		c.videoFail(err)
		return
	}
	body.ID = old.ID
	body.Uuid = old.Uuid
	body.CreatedAt = old.CreatedAt
	if err := models.VideoUpdate(&body); err != nil {
		c.videoFail(err)
		return
	}
	c.videoOK(body)
}

// DelRTSPStream 删除 RTSP 流通道
func (c *VideoController) DelRTSPStream() {
	v, err := c.videoFind(c.GetString("id"), c.GetString("uuid"))
	if err != nil {
		c.videoFail(err)
		return
	}
	if err := models.VideoDel(v.ID); err != nil {
		c.videoFail(err)
		return
	}
	c.videoOK(nil)
}

// GetAllRTSPStreamList 查询全部 RTSP 流通道
func (c *VideoController) GetAllRTSPStreamList() {
	list, err := models.GetAllVideoList(c.GetString("project_uuid"))
	if err != nil {
		c.videoFail(err)
		return
	}
	c.videoOK(list)
}

// ListLocalCameras 枚举本机可用摄像头
func (c *VideoController) ListLocalCameras() {
	cams := videoServer.ListLocalCameras()
	out := make([]map[string]interface{}, 0, len(cams))
	for _, cam := range cams {
		out = append(out, map[string]interface{}{
			"name":  cam.Name,
			"url":   cam.URL,
			"index": cam.Index,
		})
	}
	c.videoOK(out)
}

// AddLocalCamera 新增本地摄像头通道并落库
func (c *VideoController) AddLocalCamera() {
	key := c.GetString("key")
	name := c.GetString("name")
	cam, ok := videoServer.LookupLocalCamera(key)
	if !ok {
		cam = videoServer.LocalCamera{
			Name:  name,
			URL:   "localcam://" + key,
			Index: len(videoServer.ListLocalCameras()),
		}
	}
	v := &models.ProjectVideoList{
		Name:        cam.Name,
		Key:         key,
		Uuid:        c.videoUUID(c.GetString("uuid")),
		StreamUrl:   cam.URL,
		ProjectUuid: c.GetString("project_uuid"),
		IsUsed:      1,
	}
	if err := models.VideoAdd(v); err != nil {
		c.videoFail(err)
		return
	}
	c.videoOK(v)
}

// ==================== 直播 / 回放 / 状态 ====================

// Livestream 返回视频通道直播地址
func (c *VideoController) Livestream() {
	uuid := c.GetString("uuid")
	if uuid == "" {
		c.videoFail(errors.New("uuid required"))
		return
	}
	format := c.GetString("format", "hls")
	c.videoOK(map[string]interface{}{
		"uuid":   uuid,
		"format": format,
		"url":    c.videoStreamURL(uuid, format),
	})
}

// WEBRTCLivestream 返回 WebRTC 直播地址与 ICE 配置
func (c *VideoController) WEBRTCLivestream() {
	uuid := c.GetString("uuid")
	if uuid == "" {
		c.videoFail(errors.New("uuid required"))
		return
	}
	cfg := videoServer.Config()
	c.videoOK(map[string]interface{}{
		"uuid":     uuid,
		"url":      c.videoStreamURL(uuid, "webrtc"),
		"ice":      cfg.GetICEServers(),
		"username": cfg.GetICEUsername(),
	})
}

// WSLivestream 返回 WebSocket-FLV 直播地址
func (c *VideoController) WSLivestream() {
	uuid := c.GetString("uuid")
	if uuid == "" {
		c.videoFail(errors.New("uuid required"))
		return
	}
	c.videoOK(map[string]interface{}{"uuid": uuid, "url": c.videoStreamURL(uuid, "ws")})
}

// PlayVideo 返回录像回放地址
func (c *VideoController) PlayVideo() {
	uuid := c.GetString("uuid")
	if uuid == "" {
		c.videoFail(errors.New("uuid required"))
		return
	}
	url := c.videoStreamURL(uuid, c.GetString("format", "hls"))
	if name := c.GetString("name"); name != "" {
		url = url + "?file=" + name
	}
	c.videoOK(map[string]interface{}{"uuid": uuid, "url": url})
}

// GetVideoStatus 查询视频通道/流运行状态
func (c *VideoController) GetVideoStatus() {
	cfg := videoServer.Config()
	if uuid := c.GetString("uuid"); uuid != "" {
		c.videoOK(map[string]interface{}{"uuid": uuid, "state": cfg.GetVideoState(uuid)})
		return
	}
	list, err := models.GetAllVideoList(c.GetString("project_uuid"))
	if err != nil {
		c.videoFail(err)
		return
	}
	out := make([]map[string]interface{}, 0, len(list))
	for _, v := range list {
		out = append(out, map[string]interface{}{
			"uuid":  v.Uuid,
			"name":  v.Name,
			"state": cfg.GetVideoState(v.Uuid),
		})
	}
	c.videoOK(out)
}

// Codec 查询视频流编解码参数
func (c *VideoController) Codec() {
	uuid := c.GetString("uuid")
	if uuid == "" {
		c.videoFail(errors.New("uuid required"))
		return
	}
	cfg := videoServer.Config()
	st, ok := cfg.FindByUUID(uuid)
	if !ok {
		st, ok = cfg.FindByName(uuid)
	}
	if !ok || st == nil {
		c.videoFail(errors.New("stream not found"))
		return
	}
	c.videoOK(map[string]interface{}{
		"codec":  st.Codec,
		"width":  st.Width,
		"height": st.Height,
		"state":  st.State,
	})
}

// SetVideoStopOrStart 启停视频通道采集
func (c *VideoController) SetVideoStopOrStart() {
	uuid := c.GetString("uuid")
	if uuid == "" {
		c.videoFail(errors.New("uuid required"))
		return
	}
	start, _ := c.GetBool("start", true)
	cfg := videoServer.Config()
	if start {
		cfg.UpdateState(uuid, videoServer.VideoStateRunning)
	} else {
		cfg.UpdateState(uuid, videoServer.VideoStateClosed)
	}
	c.videoOK(map[string]interface{}{"uuid": uuid, "state": cfg.GetVideoState(uuid)})
}

// SetVideoRecord 设置视频通道录像参数
func (c *VideoController) SetVideoRecord() {
	v, err := c.videoFind(c.GetString("id"), c.GetString("uuid"))
	if err != nil {
		c.videoFail(err)
		return
	}
	if enable, err2 := c.GetBool("is_record"); err2 == nil {
		if enable {
			v.IsRecord = 1
		} else {
			v.IsRecord = 0
		}
	}
	if interval, err2 := c.GetInt("record_inter", v.RecordInter); err2 == nil {
		v.RecordInter = interval
	}
	if err := models.VideoUpdate(v); err != nil {
		c.videoFail(err)
		return
	}
	c.videoOK(v)
}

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

// GB28181HdlStream 按国标编码定位通道并返回播放地址
func (c *VideoController) GB28181HdlStream() {
	gbCode := c.GetString("gb_code")
	if gbCode == "" {
		c.videoFail(errors.New("gb_code required"))
		return
	}
	list, err := models.GetAllVideoList(c.GetString("project_uuid"))
	if err != nil {
		c.videoFail(err)
		return
	}
	for _, v := range list {
		if v.GbCode == gbCode {
			c.videoOK(map[string]interface{}{
				"video": v,
				"url":   c.videoStreamURL(v.Uuid, c.GetString("format", "hls")),
			})
			return
		}
	}
	c.videoFail(errors.New("channel not found"))
}

// GetGB28181VideoList 查询已启用国标接入的视频通道
func (c *VideoController) GetGB28181VideoList() {
	list, err := models.GetAllVideoList(c.GetString("project_uuid"))
	if err != nil {
		c.videoFail(err)
		return
	}
	out := make([]models.ProjectVideoList, 0, len(list))
	for _, v := range list {
		if v.GbEnable == 1 {
			out = append(out, *v)
		}
	}
	c.videoOK(out)
}

// GB28181HistoryVideoList 分页查询 GB28181 报警事件（历史视频来源）
func (c *VideoController) GB28181HistoryVideoList() {
	page, _ := c.GetInt("page", 1)
	size, _ := c.GetInt("size", 20)
	filters := map[string]interface{}{}
	for _, key := range []string{"device_id", "channel_id", "project_uuid"} {
		if v := c.GetString(key); v != "" {
			filters[key] = v
		}
	}
	list, total, err := models.ListGb28181AlarmEvent(page, size, filters)
	if err != nil {
		c.videoFail(err)
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": list, "total": total}
	c.ServeJSON()
}

// PtzControl 下发云台控制指令并记录云台位置
func (c *VideoController) PtzControl() {
	uuid := c.GetString("uuid")
	cmd := c.GetString("cmd")
	if uuid == "" || cmd == "" {
		c.videoFail(errors.New("uuid and cmd required"))
		return
	}
	now := ismtime.Now()
	rec := &models.Gb28181PtzPosition{
		DeviceId:     c.GetString("device_id"),
		ChannelId:    c.GetString("channel_id"),
		Result:       cmd,
		PositionTime: now.Format("2006-01-02 15:04:05"),
		HappenTime:   now,
		ProjectUuid:  c.GetString("project_uuid"),
	}
	if err := rec.Create(); err != nil {
		c.videoFail(err)
		return
	}
	c.videoOK(map[string]interface{}{"uuid": uuid, "cmd": cmd})
}

// ==================== 录像 / 抓拍 ====================

// GetRecordVideoTree 构建录像文件树：<格式>/<通道>/<分片>
func (c *VideoController) GetRecordVideoTree() {
	root := c.videoRecordRoot()
	tree := make(map[string][]string)
	for _, format := range videoDirEntries(root) {
		for _, uuid := range videoDirEntries(filepath.Join(root, format)) {
			dir := filepath.Join(root, format, uuid)
			entries, err := os.ReadDir(dir)
			if err != nil {
				continue
			}
			for _, e := range entries {
				if e.IsDir() {
					continue
				}
				tree[uuid] = append(tree[uuid], filepath.Join(format, uuid, e.Name()))
			}
		}
	}
	c.videoOK(tree)
}

// GetSnapTree 构建抓拍图片树
func (c *VideoController) GetSnapTree() {
	c.videoOK(c.videoSnapTree(filepath.Join(c.videoRecordRoot(), "snap")))
}

// GetSnapVideoTree 构建视频分析抓拍树
func (c *VideoController) GetSnapVideoTree() {
	c.videoOK(c.videoSnapTree(filepath.Join(c.videoRecordRoot(), "ai")))
}

// SnapRTSPStreamToJpg 抓拍指定流当前画面为 jpg
func (c *VideoController) SnapRTSPStreamToJpg() {
	uuid := c.GetString("uuid")
	if uuid == "" {
		c.videoFail(errors.New("uuid required"))
		return
	}
	dir := filepath.Join(c.videoRecordRoot(), "snap")
	path, err := videoanalysis.SaveSnapshot(dir, uuid, nil, nil)
	if err != nil {
		c.videoFail(err)
		return
	}
	c.videoOK(map[string]interface{}{"uuid": uuid, "path": path})
}

// ==================== 命令执行 ====================

// ExecCommand 执行视频侧命令（ffmpeg/ffprobe 探测、转码等），返回输出
func (c *VideoController) ExecCommand() {
	cmdline := strings.TrimSpace(c.GetString("cmd"))
	if cmdline == "" {
		c.videoFail(errors.New("cmd required"))
		return
	}
	fields := strings.Fields(cmdline)
	out, err := exec.Command(fields[0], fields[1:]...).CombinedOutput()
	c.Data["json"] = map[string]interface{}{
		"code":   0,
		"msg":    "ok",
		"output": string(out),
	}
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error(), "output": string(out)}
	}
	c.ServeJSON()
}
