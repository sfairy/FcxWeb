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
func (videoController *VideoController) AddLocalCamera() {
	key := videoController.GetString("key")
	name := videoController.GetString("name")
	cam, ok := videoServer.LookupLocalCamera(key)
	if !ok {
		cam = videoServer.LocalCamera{
			Name:  name,
			URL:   "localcam://" + key,
			Index: len(videoServer.ListLocalCameras()),
		}
	}
	projectVideoList := &models.ProjectVideoList{
		Name:        cam.Name,
		Key:         key,
		Uuid:        videoController.videoUUID(videoController.GetString("uuid")),
		StreamUrl:   cam.URL,
		ProjectUuid: videoController.GetString("project_uuid"),
		IsUsed:      1,
	}
	if err := models.VideoAdd(projectVideoList); err != nil {
		videoController.videoFail(err)
		return
	}
	videoController.videoOK(projectVideoList)
}

// AddRTSPStream 新增 RTSP 流通道
func (videoController *VideoController) AddRTSPStream() {
	var projectVideoList models.ProjectVideoList
	if err := videoController.videoBody(&projectVideoList); err != nil {
		videoController.videoFail(err)
		return
	}
	projectVideoList.ID = 0
	projectVideoList.Uuid = videoController.videoUUID(projectVideoList.Uuid)
	if projectVideoList.GbCodec == "" {
		projectVideoList.GbCodec = "h264"
	}
	if err := models.VideoAdd(&projectVideoList); err != nil {
		videoController.videoFail(err)
		return
	}
	videoController.videoOK(projectVideoList)
}

// Codec 查询视频流编解码参数
func (videoController *VideoController) Codec() {
	uuid := videoController.GetString("uuid")
	if uuid == "" {
		videoController.videoFail(errors.New("uuid required"))
		return
	}
	cfg := videoServer.Config()
	st, ok := cfg.FindByUUID(uuid)
	if !ok {
		st, ok = cfg.FindByName(uuid)
	}
	if !ok || st == nil {
		videoController.videoFail(errors.New("stream not found"))
		return
	}
	videoController.videoOK(map[string]interface{}{
		"codec":  st.Codec,
		"width":  st.Width,
		"height": st.Height,
		"state":  st.State,
	})
}

// DelRTSPStream 删除 RTSP 流通道
func (videoController *VideoController) DelRTSPStream() {
	value, err := videoController.videoFind(videoController.GetString("id"), videoController.GetString("uuid"))
	if err != nil {
		videoController.videoFail(err)
		return
	}
	if err := models.VideoDel(value.ID); err != nil {
		videoController.videoFail(err)
		return
	}
	videoController.videoOK(nil)
}

// EditRTSPStream 编辑 RTSP 流通道
func (videoController *VideoController) EditRTSPStream() {
	var body models.ProjectVideoList
	if err := videoController.videoBody(&body); err != nil {
		videoController.videoFail(err)
		return
	}
	old, err := videoController.videoFind(videoController.GetString("id"), videoController.GetString("uuid"))
	if err != nil {
		videoController.videoFail(err)
		return
	}
	body.ID = old.ID
	body.Uuid = old.Uuid
	body.CreatedAt = old.CreatedAt
	if err := models.VideoUpdate(&body); err != nil {
		videoController.videoFail(err)
		return
	}
	videoController.videoOK(body)
}

// ExecCommand 执行视频侧命令（ffmpeg/ffprobe 探测、转码等），返回输出
func (videoController *VideoController) ExecCommand() {
	cmdline := strings.TrimSpace(videoController.GetString("cmd"))
	if cmdline == "" {
		videoController.videoFail(errors.New("cmd required"))
		return
	}
	fields := strings.Fields(cmdline)
	out, err := exec.Command(fields[0], fields[1:]...).CombinedOutput()
	videoController.Data["json"] = map[string]interface{}{
		"code":   0,
		"msg":    "ok",
		"output": string(out),
	}
	if err != nil {
		videoController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error(), "output": string(out)}
	}
	videoController.ServeJSON()
}

// GB28181HdlStream 按国标编码定位通道并返回播放地址
func (videoController *VideoController) GB28181HdlStream() {
	gbCode := videoController.GetString("gb_code")
	if gbCode == "" {
		videoController.videoFail(errors.New("gb_code required"))
		return
	}
	list, err := models.GetAllVideoList(videoController.GetString("project_uuid"))
	if err != nil {
		videoController.videoFail(err)
		return
	}
	for _, value := range list {
		if value.GbCode == gbCode {
			videoController.videoOK(map[string]interface{}{
				"video": value,
				"url":   videoController.videoStreamURL(value.Uuid, videoController.GetString("format", "hls")),
			})
			return
		}
	}
	videoController.videoFail(errors.New("channel not found"))
}

// GB28181HistoryVideoList 分页查询 GB28181 报警事件（历史视频来源）
func (videoController *VideoController) GB28181HistoryVideoList() {
	page, _ := videoController.GetInt("page", 1)
	size, _ := videoController.GetInt("size", 20)
	filters := map[string]interface{}{}
	for _, key := range []string{"device_id", "channel_id", "project_uuid"} {
		if value := videoController.GetString(key); value != "" {
			filters[key] = value
		}
	}
	list, total, err := models.ListGb28181AlarmEvent(page, size, filters)
	if err != nil {
		videoController.videoFail(err)
		return
	}
	videoController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": list, "total": total}
	videoController.ServeJSON()
}

// GetAllRTSPStreamList 查询全部 RTSP 流通道
func (videoController *VideoController) GetAllRTSPStreamList() {
	list, err := models.GetAllVideoList(videoController.GetString("project_uuid"))
	if err != nil {
		videoController.videoFail(err)
		return
	}
	videoController.videoOK(list)
}

// GetGB28181VideoList 查询已启用国标接入的视频通道
func (videoController *VideoController) GetGB28181VideoList() {
	list, err := models.GetAllVideoList(videoController.GetString("project_uuid"))
	if err != nil {
		videoController.videoFail(err)
		return
	}
	out := make([]models.ProjectVideoList, 0, len(list))
	for _, value := range list {
		if value.GbEnable == 1 {
			out = append(out, *value)
		}
	}
	videoController.videoOK(out)
}

// GetRecordVideoTree 构建录像文件树：<格式>/<通道>/<分片>
func (videoController *VideoController) GetRecordVideoTree() {
	root := videoController.videoRecordRoot()
	tree := make(map[string][]string)
	for _, format := range videoDirEntries(root) {
		for _, uuid := range videoDirEntries(filepath.Join(root, format)) {
			dir := filepath.Join(root, format, uuid)
			entries, err := os.ReadDir(dir)
			if err != nil {
				continue
			}
			for _, value := range entries {
				if value.IsDir() {
					continue
				}
				tree[uuid] = append(tree[uuid], filepath.Join(format, uuid, value.Name()))
			}
		}
	}
	videoController.videoOK(tree)
}

// GetSnapTree 构建抓拍图片树
func (videoController *VideoController) GetSnapTree() {
	videoController.videoOK(videoController.videoSnapTree(filepath.Join(videoController.videoRecordRoot(), "snap")))
}

// GetSnapVideoTree 构建视频分析抓拍树
func (videoController *VideoController) GetSnapVideoTree() {
	videoController.videoOK(videoController.videoSnapTree(filepath.Join(videoController.videoRecordRoot(), "ai")))
}

// GetVideoStatus 查询视频通道/流运行状态
func (videoController *VideoController) GetVideoStatus() {
	cfg := videoServer.Config()
	if uuid := videoController.GetString("uuid"); uuid != "" {
		videoController.videoOK(map[string]interface{}{"uuid": uuid, "state": cfg.GetVideoState(uuid)})
		return
	}
	list, err := models.GetAllVideoList(videoController.GetString("project_uuid"))
	if err != nil {
		videoController.videoFail(err)
		return
	}
	out := make([]map[string]interface{}, 0, len(list))
	for _, value := range list {
		out = append(out, map[string]interface{}{
			"uuid":  value.Uuid,
			"name":  value.Name,
			"state": cfg.GetVideoState(value.Uuid),
		})
	}
	videoController.videoOK(out)
}

// ListLocalCameras 枚举本机可用摄像头
func (videoController *VideoController) ListLocalCameras() {
	cams := videoServer.ListLocalCameras()
	out := make([]map[string]interface{}, 0, len(cams))
	for _, cam := range cams {
		out = append(out, map[string]interface{}{
			"name":  cam.Name,
			"url":   cam.URL,
			"index": cam.Index,
		})
	}
	videoController.videoOK(out)
}

// Livestream 返回视频通道直播地址
func (videoController *VideoController) Livestream() {
	uuid := videoController.GetString("uuid")
	if uuid == "" {
		videoController.videoFail(errors.New("uuid required"))
		return
	}
	format := videoController.GetString("format", "hls")
	videoController.videoOK(map[string]interface{}{
		"uuid":   uuid,
		"format": format,
		"url":    videoController.videoStreamURL(uuid, format),
	})
}

// PlayVideo 返回录像回放地址
func (videoController *VideoController) PlayVideo() {
	uuid := videoController.GetString("uuid")
	if uuid == "" {
		videoController.videoFail(errors.New("uuid required"))
		return
	}
	url := videoController.videoStreamURL(uuid, videoController.GetString("format", "hls"))
	if name := videoController.GetString("name"); name != "" {
		url = url + "?file=" + name
	}
	videoController.videoOK(map[string]interface{}{"uuid": uuid, "url": url})
}

// PtzControl 下发云台控制指令并记录云台位置
func (videoController *VideoController) PtzControl() {
	uuid := videoController.GetString("uuid")
	cmd := videoController.GetString("cmd")
	if uuid == "" || cmd == "" {
		videoController.videoFail(errors.New("uuid and cmd required"))
		return
	}
	now := ismtime.Now()
	rec := &models.Gb28181PtzPosition{
		DeviceId:     videoController.GetString("device_id"),
		ChannelId:    videoController.GetString("channel_id"),
		Result:       cmd,
		PositionTime: now.Format("2006-01-02 15:04:05"),
		HappenTime:   now,
		ProjectUuid:  videoController.GetString("project_uuid"),
	}
	if err := rec.Create(); err != nil {
		videoController.videoFail(err)
		return
	}
	videoController.videoOK(map[string]interface{}{"uuid": uuid, "cmd": cmd})
}

// SetVideoRecord 设置视频通道录像参数
func (videoController *VideoController) SetVideoRecord() {
	value, err := videoController.videoFind(videoController.GetString("id"), videoController.GetString("uuid"))
	if err != nil {
		videoController.videoFail(err)
		return
	}
	if enable, err2 := videoController.GetBool("is_record"); err2 == nil {
		if enable {
			value.IsRecord = 1
		} else {
			value.IsRecord = 0
		}
	}
	if interval, err2 := videoController.GetInt("record_inter", value.RecordInter); err2 == nil {
		value.RecordInter = interval
	}
	if err := models.VideoUpdate(value); err != nil {
		videoController.videoFail(err)
		return
	}
	videoController.videoOK(value)
}

// SetVideoStopOrStart 启停视频通道采集
func (videoController *VideoController) SetVideoStopOrStart() {
	uuid := videoController.GetString("uuid")
	if uuid == "" {
		videoController.videoFail(errors.New("uuid required"))
		return
	}
	start, _ := videoController.GetBool("start", true)
	value, err := videoController.videoFind(videoController.GetString("id"), uuid)
	if err != nil {
		videoController.videoFail(err)
		return
	}
	uuid = value.Uuid
	cfg := videoServer.Config()
	if start {
		if err := videoServer.StartVideoChannel(value.Uuid, value.Name, value.StreamUrl, value.GbCodec, value.ProjectUuid); err != nil {
			cfg.UpdateState(uuid, videoServer.VideoStateError)
			videoController.videoFail(err)
			return
		}
		if value.IsRecord == 1 {
			if ctl := videoServer.ActiveVideoChannel(uuid); ctl != nil {
				_ = ctl.BegenRecord("mp4")
			}
		}
	} else {
		if err := videoServer.StopVideoChannel(uuid); err != nil {
			videoController.videoFail(err)
			return
		}
	}
	videoController.videoOK(map[string]interface{}{"uuid": uuid, "state": cfg.GetVideoState(uuid)})
}

// SnapRTSPStreamToJpg 抓拍指定流当前画面为 jpg
func (videoController *VideoController) SnapRTSPStreamToJpg() {
	uuid := videoController.GetString("uuid")
	if uuid == "" {
		videoController.videoFail(errors.New("uuid required"))
		return
	}
	dir := filepath.Join(videoController.videoRecordRoot(), "snap")
	var path string
	var err error
	if ctl := videoServer.ActiveVideoChannel(uuid); ctl != nil {
		path, err = ctl.CaptureSnapshot(dir)
	} else {
		var streamURL string
		if db := models.EnsureDB(); db != nil {
			var projectVideoList models.ProjectVideoList
			if qerr := db.Where("uuid = ?", uuid).First(&projectVideoList).Error; qerr == nil {
				streamURL = projectVideoList.StreamUrl
			}
		}
		if strings.TrimSpace(streamURL) == "" {
			err = videoanalysis.ErrNoFrame
		} else {
			path, err = videoServer.SnapStreamToImage(streamURL, dir, uuid)
		}
	}
	if err != nil {
		videoController.videoFail(err)
		return
	}
	videoController.videoOK(map[string]interface{}{"uuid": uuid, "path": path})
}

// WEBRTCLivestream 返回 WebRTC 直播地址与 ICE 配置
func (videoController *VideoController) WEBRTCLivestream() {
	uuid := videoController.GetString("uuid")
	if uuid == "" {
		videoController.videoFail(errors.New("uuid required"))
		return
	}
	cfg := videoServer.Config()
	videoController.videoOK(map[string]interface{}{
		"uuid":     uuid,
		"url":      videoController.videoStreamURL(uuid, "webrtc"),
		"ice":      cfg.GetICEServers(),
		"username": cfg.GetICEUsername(),
	})
}

// WSLivestream 返回 WebSocket-FLV 直播地址
func (videoController *VideoController) WSLivestream() {
	uuid := videoController.GetString("uuid")
	if uuid == "" {
		videoController.videoFail(errors.New("uuid required"))
		return
	}
	videoController.videoOK(map[string]interface{}{"uuid": uuid, "url": videoController.videoStreamURL(uuid, "ws")})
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
