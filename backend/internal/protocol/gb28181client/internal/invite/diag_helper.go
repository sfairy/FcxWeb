// Package invite —— ISMServer 逆向还原（DiagHelper.go）。
//
// 依据 legacy/analysis/symbols.json：包级提供 H.264/H.265  Annex-B 转换、参数集提取、
// SSRC 生成、SDP 摘要与点播/下载参数解析。
package invite

import (
	"errors"
	"math/rand"
	"strconv"
	"strings"
	"time"
)

// H.264 / H.265 NAL 类型（Annex-B）。
const (
	nalTypeSPS   = 7
	nalTypePPS   = 8
	nalTypeIDR   = 5
	nalTypeVPS   = 0x40
	nalTypeStart = 0x01
)

// annexBStartCode 为 Annex-B 起始码（4 字节，带防竞争字节）。
var annexBStartCode = []byte{0x00, 0x00, 0x00, 0x01}

// ErrNoNAL 表示流中无 NAL 单元。
var ErrNoNAL = errors.New("invite: no nal units")

// h264NALType 返回 Annex-B NAL 头字节中的类型（H.264 低 5 位）。
func h264NALType(payloadData byte) byte {
	return payloadData & 0x1F
}

// nalStats 为一段码流的 NAL 统计结果。
type nalStats struct {
	SPS   int
	PPS   int
	IDR   int
	Total int
}

// h264NALSummary 统计一段码流中的 SPS/PPS/IDR 数量，用于码流健康判断。
func h264NALSummary(stream []byte) (sps, pps, idr, total int) {
	summaryValue := summarizeNAL(stream)
	return summaryValue.SPS, summaryValue.PPS, summaryValue.IDR, summaryValue.Total
}

// summarizeNAL 统计一段 Annex-B 码流中的 NAL 分布。
func summarizeNAL(stream []byte) nalStats {
	var currentNalStats nalStats
	offs := findNALOffsets(stream)
	for _, off := range offs {
		currentNalStats.Total++
		nal := stream[off:]
		if len(nal) == 0 {
			continue
		}
		nalItem := nal[0]
		switch {
		case nalItem == nalTypeSPS:
			currentNalStats.SPS++
		case nalItem == nalTypePPS:
			currentNalStats.PPS++
		case nalItem&0x1F == nalTypeIDR && nalItem < 0x80:
			currentNalStats.IDR++
		}
	}
	return currentNalStats
}

// findNALOffsets 返回所有起始码后的负载偏移。
func findNALOffsets(stream []byte) []int {
	var out []int
	for i := 0; i+3 < len(stream); i++ {
		if stream[i] == 0 && stream[i+1] == 0 && stream[i+2] == 1 {
			out = append(out, i+3)
			i += 2
		}
	}
	return out
}

// avccToAnnexB 将 AVCC（长度前缀）NAL 转为 Annex-B 起始码格式。
func avccToAnnexB(avcc []byte) ([]byte, error) {
	if len(avcc) < 5 {
		return nil, ErrNoNAL
	}
	var out []byte
	off := 0
	for off+4 <= len(avcc) {
		ln := int(avcc[off])<<24 | int(avcc[off+1])<<16 | int(avcc[off+2])<<8 | int(avcc[off+3])
		off += 4
		if ln <= 0 || off+ln > len(avcc) {
			break
		}
		out = append(out, annexBStartCode...)
		out = append(out, avcc[off:off+ln]...)
		off += ln
	}
	if len(out) == 0 {
		return nil, ErrNoNAL
	}
	return out, nil
}

// annexBParameterSets 从 Annex-B 码流中提取 SPS/PPS（H.264）。
func annexBParameterSets(stream []byte) (sps, pps [][]byte) {
	for _, off := range findNALOffsets(stream) {
		if off >= len(stream) {
			continue
		}
		setsItem := stream[off]
		end := off + 1
		for end < len(stream) && !(stream[end] == 0 && end+2 < len(stream) && stream[end+1] == 0 && stream[end+2] == 1) {
			end++
		}
		nal := append([]byte(nil), stream[off:end]...)
		switch setsItem & 0x1F {
		case nalTypeSPS:
			sps = append(sps, nal)
		case nalTypePPS:
			pps = append(pps, nal)
		}
	}
	return
}

// liveParameterSets 返回直播场景下的参数集字节（Annex-B）。
func liveParameterSets(stream []byte) []byte {
	sps, pps := annexBParameterSets(stream)
	var out []byte
	for _, setsValue := range sps {
		out = append(out, setsValue...)
	}
	for _, currentSetsValue := range pps {
		out = append(out, currentSetsValue...)
	}
	return out
}

// ssrcWithText 由文本生成稳定的 SSRC（FNV-1a）。
func ssrcWithText(text string) uint32 {
	const (
		offset = 2166136261
		prime  = 16777619
	)
	numberValue := uint32(offset)
	for i := 0; i < len(text); i++ {
		numberValue ^= uint32(text[i])
		numberValue *= prime
	}
	if numberValue == 0 {
		numberValue = 1
	}
	return numberValue
}

// sdpBrief 生成 SDP 摘要（媒体行 + y= + 方向），用于日志。
func sdpBrief(sdp string) string {
	tracks := parseTracks(sdp)
	parts := make([]string, 0, 4)
	for _, briefValue := range tracks {
		parts = append(parts, briefValue.Media+":"+strconv.Itoa(briefValue.Port)+":"+strconv.Itoa(int(briefValue.RTPMap)))
	}
	if currentBriefValue := parseSDPY(sdp); currentBriefValue != "" {
		parts = append(parts, "y="+currentBriefValue)
	}
	parts = append(parts, parseSDPDirection(sdp))
	if previousBriefValue := parseSDPTime(sdp); !previousBriefValue.Start.IsZero() {
		parts = append(parts, previousBriefValue.Start.Format(time.RFC3339))
	}
	return strings.Join(parts, " ")
}

// parseTracks 解析 SDP 媒体行为媒体描述列表。
func parseTracks(sdp string) []sdpTrack { return parseSDPTracks(sdp) }

// tagOf 从 SIP 头（From/To）中取 tag 参数。
func tagOf(text string) string { return sipTag(text) }

// localSSRC 由本地 IP 与设备号生成 SSRC。
func localSSRC(localIP, deviceID string) uint32 { return ssrcWithText(localIP + ":" + deviceID) }

// downloadSDPInfo 为下载会话的 SDP 解析结果。
type downloadSDPInfo struct {
	Channel string
	Speed   float64
	Dir     string
}

// parseDownloadSDP 解析下载会话 SDP，取国标码与方向。
func parseDownloadSDP(sdp string) downloadSDPInfo {
	return downloadSDPInfo{
		Channel: parseSDPY(sdp),
		Speed:   parseDownloadSpeed(sdp),
		Dir:     parseSDPDirection(sdp),
	}
}

// parseDownloadSpeed 解析 a=downloadspeed= 行（单位 Mbps），缺省 1。
func parseDownloadSpeed(sdp string) float64 {
	speedValue, ok := sdpAttr(sdp, "downloadspeed")
	if !ok {
		return 1
	}
	number, err := strconv.ParseFloat(strings.TrimSpace(speedValue), 64)
	if err != nil || number <= 0 {
		return 1
	}
	return number
}

// parsePlaybackSDP 解析回放 SDP，返回国标码与起止时间。
func parsePlaybackSDP(sdp string) (channel string, start, stop time.Time) {
	return parseSDPY(sdp), parseSDPTime(sdp).Start, parseSDPTime(sdp).Stop
}

// parsePlaybackTime 解析 SDP t= 行的起止时间。
func parsePlaybackTime(sdp string) (start, stop time.Time) {
	timeValue := parseSDPTime(sdp)
	return timeValue.Start, timeValue.Stop
}

// parseTalkSDP 解析语音广播 SDP，返回国标码与端口。
func parseTalkSDP(sdp string) (channel string, port int) {
	for _, sdpValue := range parseSDPTracks(sdp) {
		if sdpValue.Media == "audio" {
			return parseSDPY(sdp), sdpValue.Port
		}
	}
	return parseSDPY(sdp), 0
}

// pickRecordFile 在候选录制文件中按时间挑选最接近的一个。
func pickRecordFile(files []string, at time.Time) string {
	if len(files) == 0 {
		return ""
	}
	best := files[0]
	bestDiff := absDuration(at.Sub(time.Unix(0, 0)))
	for _, fileValue := range files[1:] {
		if ts := parseFileNameTime(fileValue); !ts.IsZero() {
			if currentFileValue := absDuration(at.Sub(ts)); currentFileValue < bestDiff {
				bestDiff = currentFileValue
				best = fileValue
			}
		}
	}
	return best
}

// parseFileNameTime 从文件名中提取时间戳（yyyyMMddHHmmss）。
func parseFileNameTime(itemName string) time.Time {
	base := itemName
	if i := strings.LastIndexByte(base, '/'); i >= 0 {
		base = base[i+1:]
	}
	for i := 0; i+14 <= len(base); i++ {
		timeList := base[i : i+14]
		if !isAllDigits(timeList) {
			continue
		}
		if timestamp, err := time.ParseInLocation("20060102150405", timeList, time.Local); err == nil {
			return timestamp
		}
	}
	return time.Time{}
}

// isAllDigits 判断字符串是否全为数字。
func isAllDigits(text string) bool {
	for i := 0; i < len(text); i++ {
		if text[i] < '0' || text[i] > '9' {
			return false
		}
	}
	return len(text) > 0
}

// absDuration 返回时长的绝对值。
func absDuration(duration time.Duration) time.Duration {
	if duration < 0 {
		return -duration
	}
	return duration
}

// randomFromStartEnd 在 [start, stop) 内取一个时间，stop 不晚于 start 时返回 start。
func randomFromStartEnd(start, stop time.Time, currentRand *rand.Rand) time.Time {
	if !stop.After(start) {
		return start
	}
	span := stop.Sub(start)
	return start.Add(time.Duration(currentRand.Int63n(int64(span))))
}
