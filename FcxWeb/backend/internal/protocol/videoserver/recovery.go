// Package videoserver —— 按职责拆分的运行时辅助实现。
package videoserver

import (
	"errors"
	"os"
	"path/filepath"
	"strings"
	"time"
)

// RecoverTempRecords 扫描并恢复上次异常退出遗留的临时录像文件。
func RecoverTempRecords() []string {
	recoverValue := Config()
	root := recoverValue.RecordRoot
	if root == "" {
		root = defaultRecordRoot
	}
	dir := filepath.Join(root, "mp4", "temp")
	entries, err := os.ReadDir(dir)
	if err != nil {
		return nil
	}
	out := make([]string, 0, len(entries))
	for _, currentRecoverValue := range entries {
		if currentRecoverValue.IsDir() || filepath.Ext(currentRecoverValue.Name()) != ".tmp" {
			continue
		}
		full := filepath.Join(dir, currentRecoverValue.Name())
		if final, err := recoverTempRecord(full); err == nil {
			out = append(out, final)
			recoverValue.ClAd(streamUUIDFromTempName(currentRecoverValue.Name()), "mp4", final)
		}
	}
	return out
}

// recoverTempRecord 将 .tmp 临时录像修复为可用的 mp4，返回最终路径。
func recoverTempRecord(tmpPath string) (string, error) {
	content, err := os.ReadFile(tmpPath)
	if err != nil {
		return "", err
	}
	final := strings.TrimSuffix(tmpPath, ".tmp") + ".mp4"
	if err = finalizeRecoveredMP4(tmpPath, final, content); err != nil {
		return "", err
	}
	return final, os.Remove(tmpPath)
}

// streamUUIDFromTempName 从临时文件名还原流 UUID
func streamUUIDFromTempName(itemName string) string {
	base := strings.TrimSuffix(itemName, ".tmp")
	parts := strings.SplitN(base, "-", 2)
	if len(parts) == 2 {
		return parts[0]
	}
	return base
}

// loadRecordIndex 读取指定录像文件的分片索引表。
func loadRecordIndex(path string) ([]RecordIndexEntry, error) {
	content, err := os.ReadFile(path)
	if err != nil {
		return nil, err
	}
	if len(content) < 4 || string(content[:4]) != recordIndexMagic {
		return nil, ErrBadRecordIndex
	}
	body := content[4:]
	rawFieldValue := len(body) / recordIndexEntry
	out := make([]RecordIndexEntry, 0, rawFieldValue)
	for i := 0; i < rawFieldValue; i++ {
		itemList := body[i*recordIndexEntry : (i+1)*recordIndexEntry]
		out = append(out, RecordIndexEntry{
			PTS:  getInt64(itemList[4:12]),
			DTS:  getInt64(itemList[12:20]),
			Size: int(getInt32(itemList[20:24])),
		})
	}
	return out, nil
}

// RecordIndexEntry 录像分片索引条目
type RecordIndexEntry struct {
	PTS  int64
	DTS  int64
	Size int
}

// parseRecordFileSpan 解析录像文件名中的时间区间，返回起止时间。
func parseRecordFileSpan(path string) (time.Time, time.Time, bool) {
	spanName := strings.TrimSuffix(filepath.Base(path), filepath.Ext(path))
	const layout = "20060102-150405"
	timestamp, err := time.ParseInLocation(layout, spanName, time.Local)
	if err != nil {
		return time.Time{}, time.Time{}, false
	}
	return timestamp, timestamp.Add(time.Second), true
}

// parseRecordCodecConf 从 mp4 avcC/hvcC box 中解析编解码参数
func parseRecordCodecConf(payload []byte) (codec string, conf []byte, operationOK bool) {
	if len(payload) < 8 {
		return "", nil, false
	}
	for _, fourcc := range []string{"avcC", "hvcC"} {
		if i := indexOf(payload, []byte(fourcc)); i > 0 {
			start := i + 4
			if start >= len(payload) {
				return "", nil, false
			}
			text := "h264"
			if fourcc == "hvcC" {
				text = "h265"
			}
			return text, payload[start:], true
		}
	}
	return "", nil, false
}

// findRecordCodecConf 在 mp4 数据中定位 moov/trak 的 codec config 起始偏移
func findRecordCodecConf(payload []byte) (int, error) {
	i := indexOf(payload, []byte("avcC"))
	if i < 0 {
		i = indexOf(payload, []byte("hvcC"))
	}
	if i < 0 {
		return 0, ErrNoCodecConf
	}
	// 回退到所在 box 的起始位置（长度 4B + fourcc 4B）
	start := i - 4
	if start < 0 {
		return 0, ErrNoCodecConf
	}
	return start, nil
}

// readMP4CodecConf 从 mp4 文件读取编解码配置
func readMP4CodecConf(path string) (string, []byte, error) {
	content, err := os.ReadFile(path)
	if err != nil {
		return "", nil, err
	}
	codec, conf, operationOK := parseRecordCodecConf(content)
	if !operationOK {
		return "", nil, ErrNoCodecConf
	}
	return codec, conf, nil
}

// extractSPSPPS 从 avcC 配置中提取 SPS / PPS 列表
func extractSPSPPS(conf []byte) [][]byte {
	if len(conf) < 7 {
		return nil
	}
	numberValue := int(conf[5] & 0x1f)
	out := make([][]byte, 0, numberValue*2)
	i := 6
	for i < len(conf) {
		spsppsValue := int(conf[i])<<8 | int(conf[i+1])
		i += 2
		if spsppsValue <= 0 || i+spsppsValue > len(conf) {
			break
		}
		nal := conf[i : i+spsppsValue]
		if len(nal) > 0 && (nal[0]&0x1f) == 7 || (len(nal) > 0 && (nal[0]&0x1f) == 8) {
			out = append(out, nal)
		}
		i += spsppsValue
	}
	return out
}

// h264ParameterSets 返回 H.264 的 SPS/PPS Annex-B 起始码序列
func h264ParameterSets(sps, pps []byte) []byte {
	out := make([]byte, 0, len(sps)+len(pps)+8)
	out = append(out, 0, 0, 0, 1)
	out = append(out, sps...)
	out = append(out, 0, 0, 0, 1)
	out = append(out, pps...)
	return out
}

// h265ParameterSets 返回 H.265 的 VPS/SPS/PPS Annex-B 起始码序列
func h265ParameterSets(vps, sps, pps []byte) []byte {
	out := make([]byte, 0, len(vps)+len(sps)+len(pps)+12)
	for _, nal := range [][]byte{vps, sps, pps} {
		if len(nal) == 0 {
			continue
		}
		out = append(out, 0, 0, 0, 1)
		out = append(out, nal...)
	}
	return out
}

// annexbNALs 将 Annex-B 流切分为 NAL 单元列表
func annexbNALs(payload []byte) [][]byte {
	var out [][]byte
	i := 0
	for i < len(payload) {
		start, codeLen := annexbStartCode(payload, i)
		if start < 0 {
			break
		}
		i = start + codeLen
		lsValue := i
		for lsValue < len(payload) {
			if currentLsValue, _ := annexbStartCode(payload, lsValue); currentLsValue >= 0 {
				break
			}
			lsValue++
		}
		if lsValue > i {
			out = append(out, payload[i:lsValue])
		}
		i = lsValue
	}
	return out
}

// annexbStartCode 在 off 处尝试匹配 3/4 字节起始码，返回偏移与码长
func annexbStartCode(payload []byte, off int) (int, int) {
	if off+3 > len(payload) {
		return -1, 0
	}
	if payload[off] == 0 && payload[off+1] == 0 {
		if payload[off+2] == 1 {
			return off, 3
		}
		if off+4 <= len(payload) && payload[off+2] == 0 && payload[off+3] == 1 {
			return off, 4
		}
	}
	return -1, 0
}

// annexbToAVCCForMP4 将 Annex-B 流转换为 MP4 长度前缀（AVCC）格式
func annexbToAVCCForMP4(payload []byte, lenSize int) []byte {
	if lenSize <= 0 {
		lenSize = 4
	}
	var out []byte
	for _, nal := range annexbNALs(payload) {
		var raw [4]byte
		putInt32(raw[:], int32(len(nal)))
		out = append(out, raw[4-lenSize:]...)
		out = append(out, nal...)
	}
	return out
}

// buildAVCConfRecord 构造 AVCDecoderConfigurationRecord
func buildAVCConfRecord(sps, pps []byte) []byte {
	out := make([]byte, 0, 11+len(sps)+len(pps))
	out = append(out, 1) // configurationVersion
	if len(sps) >= 4 {
		out = append(out, sps[1], sps[2], sps[3])
	} else {
		out = append(out, 0, 0, 0)
	}
	out = append(out, 0xfc|1, 0xe0) // lengthSizeMinusOne=4, 单 SPS
	spsLen := []byte{byte(len(sps) >> 8), byte(len(sps))}
	out = append(out, byte(len(sps)))
	out = append(out, spsLen...)
	out = append(out, sps...)
	out = append(out, 1) // numberOfPPS
	out = append(out, byte(len(pps)>>8), byte(len(pps)))
	out = append(out, pps...)
	return out
}

// buildHEVCConfRecord 构造标准 23 字节 HEVCDecoderConfigurationRecord 头部（Main Profile/Level 3.1）。
func buildHEVCConfRecord(numArrays int) []byte {
	out := make([]byte, 0, 23)
	out = append(out, 0x01)                               // configurationVersion
	out = append(out, 0x01)                               // general_profile_space=0 tier=0 profile_idc=1(Main)
	out = append(out, 0x60, 0x00, 0x00, 0x00)             // general_profile_compatibility_flags (Main)
	out = append(out, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00) // general_constraint_indicator_flags
	out = append(out, 93)                                 // general_level_idc = Level 3.1
	out = append(out, 0xF0, 0x00)                         // min_spatial_segmentation_idc (reserved 1111 + 0)
	out = append(out, 0xFC)                               // parallelismType (reserved 111111 + 0)
	out = append(out, 0xFD)                               // chromaFormat (reserved 111111 + 1 = 4:2:0)
	out = append(out, 0xF8)                               // bitDepthLumaMinus8 (reserved 11111 + 0 = 8bit)
	out = append(out, 0xF8)                               // bitDepthChromaMinus8 (reserved 11111 + 0 = 8bit)
	out = append(out, 0x00, 0x00)                         // avgFrameRate
	out = append(out, 0x0F)                               // constantFrameRate=0 numTemporalLayers=0 temporalIdNested=0 lengthSizeMinusOne=3
	out = append(out, byte(numArrays))
	return out
}

// finalizeRecoveredMP4 修复临时录像：补齐 moov box 并写出最终文件。
func finalizeRecoveredMP4(tmpPath, finalPath string, payloadBytes []byte) error {
	if dir := filepath.Dir(finalPath); dir != "" && dir != "." {
		if err := os.MkdirAll(dir, 0o755); err != nil {
			return err
		}
	}
	if len(payloadBytes) >= 8 && string(payloadBytes[:4]) == "ftyp" {
		return os.WriteFile(finalPath, payloadBytes, 0o644)
	}
	// 非标准头：包装为裸流 mp4 容器（仅保留 mdat 载荷）
	out := make([]byte, 0, len(payloadBytes)+8)
	out = append(out, 0, 0, 0, 8)
	out = append(out, []byte("ftypmp42")...)
	head := []byte{0, 0, 0, 0}
	putInt32(head, int32(len(payloadBytes)+8))
	body := append([]byte("mdat"), payloadBytes...)
	out = append(out, head...)
	out = append(out, body...)
	return os.WriteFile(finalPath, out, 0o644)
}

// recoverTempRecordFromMDat 从 mdat box 中抽取裸流数据恢复录像
func recoverTempRecordFromMDat(path string) ([]byte, error) {
	content, err := os.ReadFile(path)
	if err != nil {
		return nil, err
	}
	i := indexOf(content, []byte("mdat"))
	if i < 4 {
		return nil, ErrNoMDat
	}
	size := int(getInt32(content[i-4 : i]))
	start := i + 4
	if size > 0 && start+size <= len(content) {
		return content[start : start+size], nil
	}
	return content[start:], nil
}

// indexOf 在 b 中查找子串首次出现的位置
func indexOf(payload, sub []byte) int {
	count := len(sub)
	if count == 0 || len(payload) < count {
		return -1
	}
	for i := 0; i+count <= len(payload); i++ {
		match := true
		for number := 0; number < count; number++ {
			if payload[i+number] != sub[number] {
				match = false
				break
			}
		}
		if match {
			return i
		}
	}
	return -1
}

// ErrBadRecordIndex 分片索引文件损坏
var ErrBadRecordIndex = errors.New("bad record index")

// ErrNoCodecConf 录像文件中未找到编解码配置
var ErrNoCodecConf = errors.New("codec conf not found")

// ErrNoMDat 录像文件中未找到 mdat box
var ErrNoMDat = errors.New("mdat box not found")
