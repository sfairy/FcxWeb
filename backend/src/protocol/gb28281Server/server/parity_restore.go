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
func (info SDPInfo) Audio() bool {
	return info.HasAudio
}

func paginate[T any](items []T, page, pageSize int) ([]T, int) {
	total := len(items)
	if page <= 0 {
		page = 1
	}
	if pageSize <= 0 {
		pageSize = 20
	}
	start := (page - 1) * pageSize
	if start >= total {
		return []T{}, total
	}
	end := start + pageSize
	if end > total {
		end = total
	}
	out := make([]T, end-start)
	copy(out, items[start:end])
	return out, total
}
