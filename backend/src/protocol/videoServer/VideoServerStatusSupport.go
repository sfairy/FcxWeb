package videoServer

import (
	"errors"
	"strings"
)

// getPthreadStatus 返回指定流的采集线程状态。
func (configST *ConfigST) getPthreadStatus(uuid string) int {
	if configST == nil {
		return 0
	}
	configST.streamsMu.Lock()
	defer configST.streamsMu.Unlock()
	if st, ok := configST.streams[uuid]; ok && st != nil {
		return st.PthreadSt
	}
	return 0
}

// list 返回全部视频流状态快照。
func (configST *ConfigST) list() []*StreamST {
	if configST == nil {
		return nil
	}
	configST.streamsMu.Lock()
	defer configST.streamsMu.Unlock()
	out := make([]*StreamST, 0, len(configST.streams))
	for _, st := range configST.streams {
		if st != nil {
			cp := *st
			out = append(out, &cp)
		}
	}
	return out
}

// InitVideoWebRTC 初始化一路 WebRTC 转发流。
func (videoCtl *VideoCtl) InitVideoWebRTC(uuid, itemName, url string) error {
	if videoCtl == nil {
		return errors.New("videoServer: nil ctl")
	}
	if strings.TrimSpace(uuid) == "" {
		return errors.New("videoServer: empty uuid")
	}
	videoCtl.UUID, videoCtl.Name, videoCtl.URL = uuid, itemName, url
	cfg := Config()
	if cfg != nil {
		cfg.AddLocalStream(itemName, url, "vp8")
	}
	return nil
}
