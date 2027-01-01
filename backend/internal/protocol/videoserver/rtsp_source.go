package videoserver

import (
	"strings"
	"time"

	"github.com/deepch/vdk/av"
	"github.com/deepch/vdk/format/rtsp"
)

// rtspGather 使用 deepch/vdk RTSP 客户端拉取远端摄像头码流，
// 按帧写入录像器并投递给视频分析器，直到服务关闭或连接断开。
func (videoCtl *VideoCtl) rtspGather() error {
	videoCtl.mu.Lock()
	url := strings.TrimSpace(videoCtl.URL)
	closed := videoCtl.closed
	videoCtl.mu.Unlock()
	if closed {
		return nil
	}
	if url == "" || !strings.HasPrefix(strings.ToLower(url), "rtsp://") {
		return nil
	}
	cli, err := rtsp.DialTimeout(url, 5*time.Second)
	if err != nil {
		return err
	}
	defer cli.Close()
	if err := cli.SetupAll(); err != nil {
		return err
	}
	if err := cli.Play(); err != nil {
		return err
	}
	// 读取 SDP 编解码参数并同步到控制块。
	if codecs, cerr := cli.Streams(); cerr == nil && len(codecs) > 0 {
		if gatherName := codecName(codecs); gatherName != "" {
			videoCtl.updateAnalysisCodec(gatherName)
		}
	}
	var gatherIndex int64
	for {
		select {
		case <-closeChan:
			return nil
		case <-videoCtl.done:
			return nil
		default:
		}
		pkt, err := cli.ReadPacket()
		if err != nil {
			return err
		}
		if len(pkt.Data) == 0 {
			continue
		}
		pts := pkt.Time.Milliseconds()
		if pts == 0 {
			gatherIndex++
			pts = gatherIndex * 40
		}
		videoCtl.mu.Lock()
		videoCtl.lastFrame = append(videoCtl.lastFrame[:0], pkt.Data...)
		videoCtl.mu.Unlock()
		if _, err := videoCtl.RecordWrite(pkt.Data, pts, pts, pkt.IsKeyFrame); err != nil {
			return err
		}
		videoCtl.mu.Lock()
		sink := videoCtl.analyzer
		videoCtl.mu.Unlock()
		if sink != nil {
			sink.Submit(pkt.Data, pts)
		}
	}
}

// codecName 从 vdk 解码参数提取标准编码名（h264/h265/aac）。
func codecName(codecs []av.CodecData) string {
	for _, codecValue := range codecs {
		if codecValue == nil {
			continue
		}
		if codecValue.Type().IsVideo() {
			return strings.ToLower(codecValue.Type().String())
		}
	}
	if len(codecs) > 0 && codecs[0] != nil {
		return strings.ToLower(codecs[0].Type().String())
	}
	return ""
}
