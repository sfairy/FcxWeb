// Package videoanalysis —— ISMServer 逆向还原（ffmpeg.go）。
package videoanalysis

import (
	"os"
	"sync"
)

// ffmpegDecoder 视频包解码器（优先外部 ffmpeg，退化为内置裸流解析）
type ffmpegDecoder struct {
	mu      sync.Mutex
	cmd     *os.File
	stderr  chan string
	pending []Packet
	codec   string
	closed  bool
}
