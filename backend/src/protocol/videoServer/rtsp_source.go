package videoServer

import (
	"strings"
	"time"

	"github.com/deepch/vdk/av"
	"github.com/deepch/vdk/format/rtsp"
)

// rtspGather 使用 deepch/vdk RTSP 客户端拉取远端摄像头码流，
// 按帧写入录像器并投递给视频分析器，直到服务关闭或连接断开。
func (v *VideoCtl) rtspGather() error {
	v.mu.Lock()
	url := strings.TrimSpace(v.URL)
	closed := v.closed
	v.mu.Unlock()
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
		if name := codecName(codecs); name != "" {
			v.updateAnalysisCodec(name)
		}
	}
	var idx int64
	for {
		select {
		case <-closeChan:
			return nil
		case <-v.done:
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
			idx++
			pts = idx * 40
		}
		v.mu.Lock()
		v.lastFrame = append(v.lastFrame[:0], pkt.Data...)
		v.mu.Unlock()
		if _, err := v.RecordWrite(pkt.Data, pts, pts, pkt.IsKeyFrame); err != nil {
			return err
		}
		v.mu.Lock()
		sink := v.analyzer
		v.mu.Unlock()
		if sink != nil {
			sink.Submit(pkt.Data, pts)
		}
	}
}

// codecName 从 vdk 解码参数提取标准编码名（h264/h265/aac）。
func codecName(codecs []av.CodecData) string {
	for _, c := range codecs {
		if c == nil {
			continue
		}
		if c.Type().IsVideo() {
			return strings.ToLower(c.Type().String())
		}
	}
	if len(codecs) > 0 && codecs[0] != nil {
		return strings.ToLower(codecs[0].Type().String())
	}
	return ""
}
