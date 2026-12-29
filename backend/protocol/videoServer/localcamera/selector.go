// Package localcamera —— ISMServer 逆向还原（selector.go）。
package localcamera

// VP8CodecData 描述一路 VP8 编码帧的尺寸信息（供推流管线读取分辨率）。
type VP8CodecData struct {
	w, h   int
	typ    string
	closed bool
}

// Width 返回帧宽度（像素）。
func (c *VP8CodecData) Width() int {
	if c == nil {
		return 0
	}
	return c.w
}

// Height 返回帧高度（像素）。
func (c *VP8CodecData) Height() int {
	if c == nil {
		return 0
	}
	return c.h
}

// Type 返回该编码数据对应的编码类型标识。
func (c *VP8CodecData) Type() string {
	if c == nil {
		return ""
	}
	if c.typ == "" {
		return "vp8"
	}
	return c.typ
}

// setDims 设置编码数据的分辨率与类型。
func (c *VP8CodecData) setDims(w, h int, typ string) {
	c.w, c.h, c.typ = w, h, typ
}

func ListDevices() {
	// 逆向还原
}

func LookupDevice() {
	// 逆向还原
}

func OpenDevice() {
	// 逆向还原
}

func ResolveSelector() {
	// 逆向还原
}

func SelectorFor() {
	// 逆向还原
}

func _Cfunc_GoString() {
	// 逆向还原
}

func _Cfunc_GoStringN() {
	// 逆向还原
}

func _Cfunc__CMalloc() {
	// 逆向还原
}

func _Cfunc_free() {
	// 逆向还原
}

func _Cfunc_ism_mf_close() {
	// close
	return
}

func _Cfunc_ism_mf_list_devices() {
	// 逆向还原
}

func _Cfunc_ism_mf_open() {
	// 逆向还原
}

func _Cfunc_ism_mf_read() {
	// read
	// 从数据源读取
	return
}

func _cgo_cmalloc() {
	// 逆向还原
}

func platformListDevices() {
	// 逆向还原
}

func platformOpenDevice() {
	// 逆向还原
}
