package controllers

import (
	"errors"
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol/videoanalysis"
	"fcxweb/backend/internal/protocol/videoserver"
	"fcxweb/backend/internal/service"
	"fcxweb/backend/internal/utils/fcxwebtime"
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
	cameraKey := videoController.GetString("key")
	cameraName := videoController.GetString("name")
	cam, ok := videoserver.LookupLocalCamera(cameraKey)
	if !ok {
		cam = videoserver.LocalCamera{
			Name:  cameraName,
			URL:   "localcam://" + cameraKey,
			Index: len(videoserver.ListLocalCameras()),
		}
	}
	projectVideoList := &models.ProjectVideoList{
		Name:        cam.Name,
		Key:         cameraKey,
		Uuid:        videoController.videoUUID(videoController.GetString("uuid")),
		StreamUrl:   cam.URL,
		ProjectUuid: videoController.GetString("project_uuid"),
		IsUsed:      1,
	}
	if err := service.VideoAdd(projectVideoList); err != nil {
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
	if err := service.VideoAdd(&projectVideoList); err != nil {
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
	cfg := videoserver.Config()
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
	streamValue, err := videoController.videoFind(videoController.GetString("id"), videoController.GetString("uuid"))
	if err != nil {
		videoController.videoFail(err)
		return
	}
	if err := service.VideoDel(streamValue.ID); err != nil {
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
	if err := service.VideoUpdate(&body); err != nil {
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
	streamList, err := service.GetAllVideoList(videoController.GetString("project_uuid"))
	if err != nil {
		videoController.videoFail(err)
		return
	}
	for _, streamValue := range streamList {
		if streamValue.GbCode == gbCode {
			videoController.videoOK(map[string]interface{}{
				"video": streamValue,
				"url":   videoController.videoStreamURL(streamValue.Uuid, videoController.GetString("format", "hls")),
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
	for _, videoKey := range []string{"device_id", "channel_id", "project_uuid"} {
		if textContent := videoController.GetString(videoKey); textContent != "" {
			filters[videoKey] = textContent
		}
	}
	videoList, total, err := service.ListGb28181AlarmEvent(page, size, filters)
	if err != nil {
		videoController.videoFail(err)
		return
	}
	videoController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": videoList, "total": total}
	videoController.ServeJSON()
}

// GetAllRTSPStreamList 查询全部 RTSP 流通道
func (videoController *VideoController) GetAllRTSPStreamList() {
	streamList, err := service.GetAllVideoList(videoController.GetString("project_uuid"))
	if err != nil {
		videoController.videoFail(err)
		return
	}
	videoController.videoOK(streamList)
}

// GetMonibucaVideoList 查询 Monibuca 网关的 GB28181 设备/通道列表。
// 演示前端 GB28281List 页面调用；外层沿用统一 code/data 信封，内层为 Monibuca 契约。
func (videoController *VideoController) GetMonibucaVideoList() {
	requestHost := ""
	if videoController.Ctx != nil && videoController.Ctx.Request != nil {
		requestHost = videoController.Ctx.Request.Host
	}
	server, dataJSON := service.MonibucaVideoList(requestHost)
	inner := map[string]interface{}{
		"code":           0,
		"MonibucaServer": server,
		"data":           dataJSON,
	}
	videoController.Data["json"] = map[string]interface{}{
		"code":           0,
		"msg":            "ok",
		"MonibucaServer": server,
		"data":           inner,
	}
	_ = videoController.ServeJSON()
}

// GetGB28181VideoList 查询已启用国标接入的视频通道
func (videoController *VideoController) GetGB28181VideoList() {
	videoList, err := service.GetAllVideoList(videoController.GetString("project_uuid"))
	if err != nil {
		videoController.videoFail(err)
		return
	}
	out := make([]models.ProjectVideoList, 0, len(videoList))
	for _, videoValue := range videoList {
		if videoValue.GbEnable == 1 {
			out = append(out, *videoValue)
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
			for _, treeValue := range entries {
				if treeValue.IsDir() {
					continue
				}
				tree[uuid] = append(tree[uuid], filepath.Join(format, uuid, treeValue.Name()))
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
	cfg := videoserver.Config()
	if uuid := videoController.GetString("uuid"); uuid != "" {
		videoController.videoOK(map[string]interface{}{"uuid": uuid, "state": cfg.GetVideoState(uuid)})
		return
	}
	videoList, err := service.GetAllVideoList(videoController.GetString("project_uuid"))
	if err != nil {
		videoController.videoFail(err)
		return
	}
	out := make([]map[string]interface{}, 0, len(videoList))
	for _, videoValue := range videoList {
		out = append(out, map[string]interface{}{
			"uuid":  videoValue.Uuid,
			"name":  videoValue.Name,
			"state": cfg.GetVideoState(videoValue.Uuid),
		})
	}
	videoController.videoOK(out)
}

// ListLocalCameras 枚举本机可用摄像头
func (videoController *VideoController) ListLocalCameras() {
	cams := videoserver.ListLocalCameras()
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
	if videoName := videoController.GetString("name"); videoName != "" {
		url = url + "?file=" + videoName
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
	now := fcxwebtime.Now()
	rec := &models.Gb28181PtzPosition{
		DeviceId:     videoController.GetString("device_id"),
		ChannelId:    videoController.GetString("channel_id"),
		Result:       cmd,
		PositionTime: now.Format("2006-01-02 15:04:05"),
		HappenTime:   now,
		ProjectUuid:  videoController.GetString("project_uuid"),
	}
	if err := service.CreateRecord(rec); err != nil {
		videoController.videoFail(err)
		return
	}
	videoController.videoOK(map[string]interface{}{"uuid": uuid, "cmd": cmd})
}

// SetVideoRecord 设置视频通道录像参数
func (videoController *VideoController) SetVideoRecord() {
	videoValue, err := videoController.videoFind(videoController.GetString("id"), videoController.GetString("uuid"))
	if err != nil {
		videoController.videoFail(err)
		return
	}
	if enable, videoError := videoController.GetBool("is_record"); videoError == nil {
		if enable {
			videoValue.IsRecord = 1
		} else {
			videoValue.IsRecord = 0
		}
	}
	if interval, currentVideoError := videoController.GetInt("record_inter", videoValue.RecordInter); currentVideoError == nil {
		videoValue.RecordInter = interval
	}
	if err := service.VideoUpdate(videoValue); err != nil {
		videoController.videoFail(err)
		return
	}
	videoController.videoOK(videoValue)
}

// SetVideoStopOrStart 启停视频通道采集
func (videoController *VideoController) SetVideoStopOrStart() {
	uuid := videoController.GetString("uuid")
	if uuid == "" {
		videoController.videoFail(errors.New("uuid required"))
		return
	}
	start, _ := videoController.GetBool("start", true)
	videoValue, err := videoController.videoFind(videoController.GetString("id"), uuid)
	if err != nil {
		videoController.videoFail(err)
		return
	}
	uuid = videoValue.Uuid
	cfg := videoserver.Config()
	if start {
		if err := videoserver.StartVideoChannel(videoValue.Uuid, videoValue.Name, videoValue.StreamUrl, videoValue.GbCodec, videoValue.ProjectUuid); err != nil {
			cfg.UpdateState(uuid, videoserver.VideoStateError)
			videoController.videoFail(err)
			return
		}
		if videoValue.IsRecord == 1 {
			if ctl := videoserver.ActiveVideoChannel(uuid); ctl != nil {
				_ = ctl.BegenRecord("mp4")
			}
		}
	} else {
		if err := videoserver.StopVideoChannel(uuid); err != nil {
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
	if ctl := videoserver.ActiveVideoChannel(uuid); ctl != nil {
		path, err = ctl.CaptureSnapshot(dir)
	} else {
		var streamURL string
		streamURL = service.LookupStreamURLByUuid(uuid)
		if strings.TrimSpace(streamURL) == "" {
			err = videoanalysis.ErrNoFrame
		} else {
			path, err = videoserver.SnapStreamToImage(streamURL, dir, uuid)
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
	cfg := videoserver.Config()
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
	return service.ReadResponse(resp, limit)
}

// ws 返回 WebSocket 服务地址提示（实时推送端口固定 10215）。
func ws(addr string) string {
	return service.WebSocketURL(addr)
}
