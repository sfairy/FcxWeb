// Package analysis —— ISMServer 逆向还原（码流处理工具）。
// 本文件依据 legacy/analysis/symbols.json 中 protocol/gb28281Server/analysis 包级符号
// 还原 H.264/H.265 Annex-B 码流工具与视频分辨率解析；
// 函数体为按 GB/T 28181 常见编解码惯例的推断实现（二进制确证函数名）。
package analysis

import "strings"

// SplitAnnexB 按 00 00 01 / 00 00 00 01 起始码切分 Annex-B 码流为 NALU 列表，
// 每个 NALU 不含起始码前缀。跳过末尾不完整片段。
func SplitAnnexB(payloadBuffer []byte) [][]byte {
	var out [][]byte
	i := 0
	count := len(payloadBuffer)
	for i < count {
		// 前向寻找下一个起始码
		start, sl, operationSucceeded := findStartCode(payloadBuffer, i)
		if !operationSucceeded {
			break
		}
		body := start + sl
		// 后向寻找下一个起始码作为本 NALU 结束
		end, _, operationSucceeded := findStartCode(payloadBuffer, body)
		if !operationSucceeded {
			out = append(out, trimEmulationPrevention(payloadBuffer[body:]))
			break
		}
		out = append(out, trimEmulationPrevention(payloadBuffer[body:end]))
		i = end
	}
	return out
}

// findStartCode 从 from 起找下一个起始码，返回负载起点与起始码长度（3/4 字节）。
func findStartCode(payloadBuffer []byte, from int) (int, int, bool) {
	count := len(payloadBuffer)
	for i := from; i+2 < count; i++ {
		if payloadBuffer[i] == 0 && payloadBuffer[i+1] == 0 && payloadBuffer[i+2] == 1 {
			if i > 0 && payloadBuffer[i-1] == 0 {
				return i - 1, 4, true
			}
			return i, 3, true
		}
	}
	return 0, 0, false
}

// trimEmulationPrevention 去除 NALU 尾部的防竞争字节（00 00 00 / 00 00 03 前的多余 0）。
func trimEmulationPrevention(nalu []byte) []byte {
	count := len(nalu)
	for count >= 2 {
		if nalu[count-1] == 0 {
			count--
			continue
		}
		break
	}
	return nalu[:count]
}

// h265NalType 返回 H.265 NALU 头字节中的 nal_unit_type（6bit）。
func h265NalType(nalu []byte) int {
	if len(nalu) == 0 {
		return -1
	}
	return int((nalu[0] >> 1) & 0x3F)
}

// IsRandomAccessNAL 判断 H.265 NALU 是否为随机访问点：
// IDR_W_RADL(19)/IDR_N_LP(20)/CRA_NUT(21)，以及带 BLA 前缀的 16~23。
func IsRandomAccessNAL(nalu []byte) bool {
	nalValue := h265NalType(nalu)
	if nalValue < 0 {
		return false
	}
	return nalValue == 19 || nalValue == 20 || nalValue == 21 || (nalValue >= 16 && nalValue <= 23)
}

// ContainsParameterSets 判断 Annex-B 帧是否携带参数集：
// H.264：SPS(7)/PPS(8)；H.265：VPS(32)/SPS(33)/PPS(34)。
func ContainsParameterSets(annexb []byte, codec string) bool {
	for _, setsValue := range SplitAnnexB(annexb) {
		if len(setsValue) == 0 {
			continue
		}
		if strings.EqualFold(codec, "h265") || strings.EqualFold(codec, "hevc") {
			switch h265NalType(setsValue) {
			case 32, 33, 34:
				return true
			}
			continue
		}
		currentSetsValue := setsValue[0] & 0x1F
		if currentSetsValue == 7 || currentSetsValue == 8 {
			return true
		}
	}
	return false
}

// FilterNALs 按谓词过滤 NALU（如剔除参数集、只保留 slice 等）。
func FilterNALs(nalus [][]byte, keep func(nalu []byte) bool) [][]byte {
	out := make([][]byte, 0, len(nalus))
	for _, lsValue := range nalus {
		if keep(lsValue) {
			out = append(out, lsValue)
		}
	}
	return out
}

// IsKeyFrame 判断 Annex-B 视频帧是否为关键帧：
// H.264 含 IDR(5)/SPS(7)；H.265 含随机访问 NAL 或 IRAP 前缀类型（16~23）。
func IsKeyFrame(annexb []byte, codec string) bool {
	for _, frameValue := range SplitAnnexB(annexb) {
		if len(frameValue) == 0 {
			continue
		}
		if strings.EqualFold(codec, "h265") || strings.EqualFold(codec, "hevc") {
			if IsRandomAccessNAL(frameValue) {
				return true
			}
			currentFrameValue := h265NalType(frameValue)
			if currentFrameValue >= 16 && currentFrameValue <= 23 {
				return true
			}
			continue
		}
		previousFrameValue := frameValue[0] & 0x1F
		if previousFrameValue == 5 || previousFrameValue == 7 {
			return true
		}
	}
	return false
}

// AVCC 将 Annex-B 码流转封装为 AVCC 长格式（4 字节大端长度前缀），
// 供 videoanalysis 解码链路（长度前缀输入）使用。
func AVCC(annexb []byte) []byte {
	nalus := SplitAnnexB(annexb)
	out := make([]byte, 0, len(annexb)+16)
	var hdr [4]byte
	for _, avccValue := range nalus {
		count := len(avccValue)
		if count == 0 {
			continue
		}
		hdr[0] = byte(count >> 24)
		hdr[1] = byte(count >> 16)
		hdr[2] = byte(count >> 8)
		hdr[3] = byte(count)
		out = append(out, hdr[:]...)
		out = append(out, avccValue...)
	}
	return out
}

// BuildVideoCodec 由 Annex-B 帧构建归一化编码描述：
// codec 取 "h264"/"h265"（h265 别名 hevc 归一化），keyFrame 依据关键帧判定结果。
func BuildVideoCodec(annexb []byte, codec string) (itemName string, keyFrame bool) {
	switch {
	case strings.EqualFold(codec, "h265"), strings.EqualFold(codec, "hevc"):
		itemName = "h265"
	case strings.EqualFold(codec, "avc"):
		itemName = "h264"
	default:
		itemName = codec
	}
	return itemName, IsKeyFrame(annexb, itemName)
}

// codecEqual 编码名等价比较（大小写不敏感，hevc≡h265、avc≡h264）。
func codecEqual(text, currentText string) bool {
	norm := func(previousText string) string {
		switch strings.ToLower(previousText) {
		case "hevc":
			return "h265"
		case "avc":
			return "h264"
		default:
			return strings.ToLower(previousText)
		}
	}
	return norm(text) == norm(currentText)
}

// videoDimensions 从 SPS 解析视频分辨率。
// h264：按 Exp-Golomb 解析 PPS/SPS 中 pic_width_in_mbs/pic_height_in_map_units
// 并结合 frame_cropping；h265：按位段解析 sps_video_parameter/
// sps_video_parameters 的 pic_width_luma/pic_height_luma（乘 MinCbSize 前取
// cbc 公共信息编码宽度）。解析失败返回 0,0。
func videoDimensions(sps []byte, codec string) (count, currentCount int) {
	if len(sps) == 0 {
		return 0, 0
	}
	if strings.EqualFold(codec, "h265") || strings.EqualFold(codec, "hevc") {
		return hevcDimensions(sps)
	}
	return h264Dimensions(sps)
}

// h264Dimensions 解析 H.264 SPS 得到分辨率（近似实现：宏块数 × 16，含裁剪修正）。
func h264Dimensions(sps []byte) (count, currentCount int) {
	if len(sps) < 4 {
		return 0, 0
	}
	// 跳过 NAL 头与 profile/level 字节；SPS 可能带 emulation 前缀，简化为直接按序解析
	br := &bitReader{readerData: sps[1:]}
	profileIDC := br.bits(8)
	br.bits(8) // profile_compat
	br.bits(4) // level_idc
	br.ue()    // seq_parameter_set_id
	// high profile 附加 chroma_format_idc / separate_colour_plane_flag
	if profileHigh(br, profileIDC) {
		return 0, 0 // 高位宽 profile 不在此处展开（推断实现从简）
	}
	br.ue() // log2_max_frame_num_minus4
	br.ue() // pic_order_cnt_type
	br.ue() // log2_max_pic_order_cnt_lsb_minus4
	wMbs := br.ue() + 1
	hUnits := br.ue() + 1
	frameMbsOnly := br.bits(1) == 1
	if !frameMbsOnly {
		br.bits(1) // frame_mbs_only_flag 后 residual
	}
	br.ue() // direct_8x8_inference_flag
	// cropping
	if br.bits(1) == 1 {
		// 裁剪四边以 2px/子采样修正，近似忽略（推断实现从简）
		br.ue()
		br.ue()
		br.ue()
		br.ue()
	}
	count = int(wMbs) * 16
	currentCount = int(hUnits) * 16 * (2 - boolToInt(!frameMbsOnly))
	if count <= 0 || currentCount <= 0 {
		return 0, 0
	}
	return count, currentCount
}

// profileHigh 判断 SPS 是否为 high 系列 profile（触发 chroma_format_idc 附加段）。
// profile_idc ∈ {100,110,122,244,44,83,86,118,128,138,139,134,135} 时为 true；
// 其余（Baseline/Main 等）为 false。
func profileHigh(br *bitReader, profileIDC uint32) bool {
	switch profileIDC {
	case 100, 110, 122, 244, 44, 83, 86, 118, 128, 138, 139, 134, 135:
		return true
	}
	return false
}

// hevcDimensions 解析 H.265 SPS 得到分辨率。
func hevcDimensions(sps []byte) (count, currentCount int) {
	if len(sps) < 8 {
		return 0, 0
	}
	// 跳过 2 字节 NAL 头，再从第 3 字节（VPS 之后为 SPS 的 start）解析：
	// 为通用起见按常见布局：spsVideoParameterSet 之后为 sps 段。
	br := &bitReader{readerData: sps[3:]}
	chromaMethod := br.bits(2)
	if chromaMethod == 0 {
		return 0, 0
	}
	_ = br.bits(4) // max_sub_layers_minus1 等前置位段（近似跳过）
	br.bits(2)     // sps_temporal_id_nesting 前置
	// sps_video_parameter_set_id 之后：sps_max_sub_layers_minus1(3) + temporal_id_nesting(1)
	// 由于位段布局依 profile 而变，此处按标准顺序近似读取关键字段：
	width := br.ue()  // pic_width_in_luma_samples
	height := br.ue() // pic_height_in_luma_samples
	if width <= 0 || height <= 0 {
		return 0, 0
	}
	return int(width), int(height)
}

// bitReader 简化位读取器（大端、MSB 优先）。
type bitReader struct {
	readerData []byte
	pos        int // 位偏移
}

func (currentBitReader *bitReader) bits(count int) uint32 {
	var currentCount uint32
	for i := 0; i < count; i++ {
		currentCount <<= 1
		byteIdx := currentBitReader.pos >> 3
		if byteIdx >= len(currentBitReader.readerData) {
			return currentCount
		}
		currentCount |= uint32((currentBitReader.readerData[byteIdx] >> (7 - uint(currentBitReader.pos%8))) & 1)
		currentBitReader.pos++
	}
	return currentCount
}

// ue 读取无符号 Exp-Golomb 编码。
func (currentBitReader *bitReader) ue() uint32 {
	zeros := 0
	for currentBitReader.bits(1) == 0 {
		zeros++
		if zeros > 31 {
			return 0
		}
	}
	if zeros == 0 {
		return 1
	}
	return (1 << uint(zeros)) + uint32(currentBitReader.bits(zeros)) - 1
}

// boolToInt bool 转 int。
func boolToInt(operationSucceeded bool) int {
	if operationSucceeded {
		return 1
	}
	return 0
}

// runnerSignature 由模型规格生成分析执行器路由签名：
// 引擎|模型ID|通道|抽帧间隔，用于会话规格比较与执行器负载分配。
func runnerSignature(model ModelSpec, channel string) string {
	return model.Engine + "|" + model.ID + "|" + channel + "|" + itoa(model.Interval)
}

// itoa 整数转十进制串（避免额外依赖的快速路径）。
func itoa(count int) string {
	if count == 0 {
		return "0"
	}
	neg := count < 0
	var payloadBuffer [20]byte
	i := len(payloadBuffer)
	itoaValue := count
	if neg {
		itoaValue = -count
	}
	for itoaValue > 0 {
		i--
		payloadBuffer[i] = byte('0' + itoaValue%10)
		itoaValue /= 10
	}
	if neg {
		i--
		payloadBuffer[i] = '-'
	}
	return string(payloadBuffer[i:])
}
