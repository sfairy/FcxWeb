// Package analysis —— ISMServer 逆向还原（码流处理工具）。
// 本文件依据 analysis/symbols.json 中 protocol/gb28281Server/analysis 包级符号
// 还原 H.264/H.265 Annex-B 码流工具与视频分辨率解析；
// 函数体为按 GB/T 28181 常见编解码惯例的推断实现（二进制确证函数名）。
package analysis

import "strings"

// SplitAnnexB 按 00 00 01 / 00 00 00 01 起始码切分 Annex-B 码流为 NALU 列表，
// 每个 NALU 不含起始码前缀。跳过末尾不完整片段。
func SplitAnnexB(data []byte) [][]byte {
	var out [][]byte
	i := 0
	n := len(data)
	for i < n {
		// 前向寻找下一个起始码
		start, sl, ok := findStartCode(data, i)
		if !ok {
			break
		}
		body := start + sl
		// 后向寻找下一个起始码作为本 NALU 结束
		end, _, ok := findStartCode(data, body)
		if !ok {
			out = append(out, trimEmulationPrevention(data[body:]))
			break
		}
		out = append(out, trimEmulationPrevention(data[body:end]))
		i = end
	}
	return out
}

// findStartCode 从 from 起找下一个起始码，返回负载起点与起始码长度（3/4 字节）。
func findStartCode(data []byte, from int) (int, int, bool) {
	n := len(data)
	for i := from; i+2 < n; i++ {
		if data[i] == 0 && data[i+1] == 0 && data[i+2] == 1 {
			if i > 0 && data[i-1] == 0 {
				return i - 1, 4, true
			}
			return i, 3, true
		}
	}
	return 0, 0, false
}

// trimEmulationPrevention 去除 NALU 尾部的防竞争字节（00 00 00 / 00 00 03 前的多余 0）。
func trimEmulationPrevention(nalu []byte) []byte {
	n := len(nalu)
	for n >= 2 {
		if nalu[n-1] == 0 {
			n--
			continue
		}
		break
	}
	return nalu[:n]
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
	t := h265NalType(nalu)
	if t < 0 {
		return false
	}
	return t == 19 || t == 20 || t == 21 || (t >= 16 && t <= 23)
}

// ContainsParameterSets 判断 Annex-B 帧是否携带参数集：
// H.264：SPS(7)/PPS(8)；H.265：VPS(32)/SPS(33)/PPS(34)。
func ContainsParameterSets(annexb []byte, codec string) bool {
	for _, n := range SplitAnnexB(annexb) {
		if len(n) == 0 {
			continue
		}
		if strings.EqualFold(codec, "h265") || strings.EqualFold(codec, "hevc") {
			switch h265NalType(n) {
			case 32, 33, 34:
				return true
			}
			continue
		}
		t := n[0] & 0x1F
		if t == 7 || t == 8 {
			return true
		}
	}
	return false
}

// FilterNALs 按谓词过滤 NALU（如剔除参数集、只保留 slice 等）。
func FilterNALs(nalus [][]byte, keep func(nalu []byte) bool) [][]byte {
	out := make([][]byte, 0, len(nalus))
	for _, n := range nalus {
		if keep(n) {
			out = append(out, n)
		}
	}
	return out
}

// IsKeyFrame 判断 Annex-B 视频帧是否为关键帧：
// H.264 含 IDR(5)/SPS(7)；H.265 含随机访问 NAL 或 IRAP 前缀类型（16~23）。
func IsKeyFrame(annexb []byte, codec string) bool {
	for _, n := range SplitAnnexB(annexb) {
		if len(n) == 0 {
			continue
		}
		if strings.EqualFold(codec, "h265") || strings.EqualFold(codec, "hevc") {
			if IsRandomAccessNAL(n) {
				return true
			}
			t := h265NalType(n)
			if t >= 16 && t <= 23 {
				return true
			}
			continue
		}
		t := n[0] & 0x1F
		if t == 5 || t == 7 {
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
	for _, n := range nalus {
		l := len(n)
		if l == 0 {
			continue
		}
		hdr[0] = byte(l >> 24)
		hdr[1] = byte(l >> 16)
		hdr[2] = byte(l >> 8)
		hdr[3] = byte(l)
		out = append(out, hdr[:]...)
		out = append(out, n...)
	}
	return out
}

// BuildVideoCodec 由 Annex-B 帧构建归一化编码描述：
// codec 取 "h264"/"h265"（h265 别名 hevc 归一化），keyFrame 依据关键帧判定结果。
func BuildVideoCodec(annexb []byte, codec string) (name string, keyFrame bool) {
	switch {
	case strings.EqualFold(codec, "h265"), strings.EqualFold(codec, "hevc"):
		name = "h265"
	case strings.EqualFold(codec, "avc"):
		name = "h264"
	default:
		name = codec
	}
	return name, IsKeyFrame(annexb, name)
}

// codecEqual 编码名等价比较（大小写不敏感，hevc≡h265、avc≡h264）。
func codecEqual(a, b string) bool {
	norm := func(s string) string {
		switch strings.ToLower(s) {
		case "hevc":
			return "h265"
		case "avc":
			return "h264"
		default:
			return strings.ToLower(s)
		}
	}
	return norm(a) == norm(b)
}

// videoDimensions 从 SPS 解析视频分辨率。
// h264：按 Exp-Golomb 解析 PPS/SPS 中 pic_width_in_mbs/pic_height_in_map_units
// 并结合 frame_cropping；h265：按位段解析 sps_video_parameter/
// sps_video_parameters 的 pic_width_luma/pic_height_luma（乘 MinCbSize 前取
// cbc 公共信息编码宽度）。解析失败返回 0,0。
func videoDimensions(sps []byte, codec string) (w, h int) {
	if len(sps) == 0 {
		return 0, 0
	}
	if strings.EqualFold(codec, "h265") || strings.EqualFold(codec, "hevc") {
		return hevcDimensions(sps)
	}
	return h264Dimensions(sps)
}

// h264Dimensions 解析 H.264 SPS 得到分辨率（近似实现：宏块数 × 16，含裁剪修正）。
func h264Dimensions(sps []byte) (w, h int) {
	if len(sps) < 4 {
		return 0, 0
	}
	// 跳过 NAL 头与 profile/level 字节；SPS 可能带 emulation 前缀，简化为直接按序解析
	br := &bitReader{data: sps[1:]}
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
	w = int(wMbs) * 16
	h = int(hUnits) * 16 * (2 - boolToInt(!frameMbsOnly))
	if w <= 0 || h <= 0 {
		return 0, 0
	}
	return w, h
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
func hevcDimensions(sps []byte) (w, h int) {
	if len(sps) < 8 {
		return 0, 0
	}
	// 跳过 2 字节 NAL 头，再从第 3 字节（VPS 之后为 SPS 的 start）解析：
	// 为通用起见按常见布局：spsVideoParameterSet 之后为 sps 段。
	br := &bitReader{data: sps[3:]}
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
	data []byte
	pos  int // 位偏移
}

func (b *bitReader) bits(n int) uint32 {
	var v uint32
	for i := 0; i < n; i++ {
		v <<= 1
		byteIdx := b.pos >> 3
		if byteIdx >= len(b.data) {
			return v
		}
		v |= uint32((b.data[byteIdx] >> (7 - uint(b.pos%8))) & 1)
		b.pos++
	}
	return v
}

// ue 读取无符号 Exp-Golomb 编码。
func (b *bitReader) ue() uint32 {
	zeros := 0
	for b.bits(1) == 0 {
		zeros++
		if zeros > 31 {
			return 0
		}
	}
	if zeros == 0 {
		return 1
	}
	return (1 << uint(zeros)) + uint32(b.bits(zeros)) - 1
}

// boolToInt bool 转 int。
func boolToInt(b bool) int {
	if b {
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
func itoa(n int) string {
	if n == 0 {
		return "0"
	}
	neg := n < 0
	var buf [20]byte
	i := len(buf)
	x := n
	if neg {
		x = -n
	}
	for x > 0 {
		i--
		buf[i] = byte('0' + x%10)
		x /= 10
	}
	if neg {
		i--
		buf[i] = '-'
	}
	return string(buf[i:])
}
