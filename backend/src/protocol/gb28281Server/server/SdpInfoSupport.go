package server

// SDPInfo 解析后的 SDP 媒体描述信息。
type SDPInfo struct {
	Address   string
	Port      int
	SSRC      uint32
	Transport string
	HasVideo  bool
	HasAudio  bool
}

// Audio 判断 SDP 是否包含音频媒体描述。
func (sdpInfo SDPInfo) Audio() bool {
	return sdpInfo.HasAudio
}

func paginate[genericType any](tList []genericType, page, pageSize int) ([]genericType, int) {
	total := len(tList)
	if page <= 0 {
		page = 1
	}
	if pageSize <= 0 {
		pageSize = 20
	}
	start := (page - 1) * pageSize
	if start >= total {
		return []genericType{}, total
	}
	end := start + pageSize
	if end > total {
		end = total
	}
	out := make([]genericType, end-start)
	copy(out, tList[start:end])
	return out, total
}
