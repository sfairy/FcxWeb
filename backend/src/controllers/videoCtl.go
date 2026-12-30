package controllers

import (
	"ISMServer/models"
	"ISMServer/protocol/videoServer"
	"ISMServer/protocol/videoanalysis"
	"ISMServer/utils/ismtime"
	"errors"
	"fmt"
	"io"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"strings"

	"github.com/beego/beego/v2/server/web"
)

type VideoController struct {
	web.Controller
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

// GetAllRTSPStreamList 查询全部 RTSP 流通道
func (c *VideoController) GetAllRTSPStreamList() {
	list, err := models.GetAllVideoList(c.GetString("project_uuid"))
	if err != nil {
		c.videoFail(err)
		return
	}
	c.videoOK(list)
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

// SetVideoStopOrStart 启停视频通道采集
func (c *VideoController) SetVideoStopOrStart() {
	uuid := c.GetString("uuid")
	if uuid == "" {
		c.videoFail(errors.New("uuid required"))
		return
	}
	start, _ := c.GetBool("start", true)
	v, err := c.videoFind(c.GetString("id"), uuid)
	if err != nil {
		c.videoFail(err)
		return
	}
	uuid = v.Uuid
	cfg := videoServer.Config()
	if start {
		if err := videoServer.StartVideoChannel(v.Uuid, v.Name, v.StreamUrl, v.GbCodec, v.ProjectUuid); err != nil {
			cfg.UpdateState(uuid, videoServer.VideoStateError)
			c.videoFail(err)
			return
		}
		if v.IsRecord == 1 {
			if ctl := videoServer.ActiveVideoChannel(uuid); ctl != nil {
				_ = ctl.BegenRecord("mp4")
			}
		}
	} else {
		if err := videoServer.StopVideoChannel(uuid); err != nil {
			c.videoFail(err)
			return
		}
	}
	c.videoOK(map[string]interface{}{"uuid": uuid, "state": cfg.GetVideoState(uuid)})
}

// SnapRTSPStreamToJpg 抓拍指定流当前画面为 jpg
func (c *VideoController) SnapRTSPStreamToJpg() {
	uuid := c.GetString("uuid")
	if uuid == "" {
		c.videoFail(errors.New("uuid required"))
		return
	}
	dir := filepath.Join(c.videoRecordRoot(), "snap")
	var path string
	var err error
	if ctl := videoServer.ActiveVideoChannel(uuid); ctl != nil {
		path, err = ctl.CaptureSnapshot(dir)
	} else {
		var streamURL string
		if db := models.EnsureDB(); db != nil {
			var v models.ProjectVideoList
			if qerr := db.Where("uuid = ?", uuid).First(&v).Error; qerr == nil {
				streamURL = v.StreamUrl
			}
		}
		if strings.TrimSpace(streamURL) == "" {
			err = videoanalysis.ErrNoFrame
		} else {
			path, err = videoServer.SnapStreamToImage(streamURL, dir, uuid)
		}
	}
	if err != nil {
		c.videoFail(err)
		return
	}
	c.videoOK(map[string]interface{}{"uuid": uuid, "path": path})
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

// readResponse 读取 HTTP 响应体并截断到 limit 字节。
func readResponse(resp *http.Response, limit int64) ([]byte, error) {
	if resp == nil || resp.Body == nil {
		return nil, fmt.Errorf("空响应")
	}
	return io.ReadAll(io.LimitReader(resp.Body, limit))
}

// ws 返回 WebSocket 服务地址提示（实时推送端口固定 10215）。
func ws(addr string) string {
	if addr == "" {
		return "ws://127.0.0.1:10215/ws"
	}
	return "ws://" + addr + "/ws"
}
