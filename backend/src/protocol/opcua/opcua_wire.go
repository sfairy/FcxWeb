// Package opcua —— ISMServer 逆向还原（opcua_wire.go）。
//
// 依据 analysis/symbols.json 与 OPC UA 公开规范（Part 4 服务集 / Part 6 编码）：
//
//	Read 服务（0x0403）、Write 服务（0x0401）、Browse 服务（0x0402）
//	节点 NodeId 三种形式：数字型 ns=<idx>;<id>、字符串型 ns=<idx>;s=<id>、GUID 型
//	StatusCode：0x00000000 Good、0x80370000 Bad 等
//
// 本文件实现 NodeId 解析、UA 二进制读写（Builtin/Variant）与请求编解码。
package opcua

import (
	"encoding/binary"
	"errors"
	"fmt"
	"math"
	"strconv"
	"strings"
)

// UA 服务标识与状态码。
const (
	uasSvcRead       = 0x0403
	uasSvcWrite      = 0x0401
	uasSvcBrowse     = 0x0402
	uasSvcCreateSess = 0x0298

	uasStatusGood = 0x00000000
	uasStatusBad  = 0x80000000

	uasNodeTwoByte  = 0x00
	uasNodeFourByte = 0x01
	uasNodeNum      = 0x02
	uasNodeString   = 0x03
	uasNodeGUID     = 0x04
	uasNodeByte     = 0x05

	uasVSBoolean  = 0x01
	uasVSByte     = 0x02
	uasVSInt16    = 0x03
	uasVSUInt16   = 0x04
	uasVSInt32    = 0x06
	uasVSUInt32   = 0x07
	uasVSInt64    = 0x08
	uasVSFloat    = 0x0A
	uasVSDouble   = 0x0B
	uasVSString   = 0x0C
	uasVSDateTime = 0x10
)

// opcuaNodeId 为解析后的 NodeId。
type opcuaNodeId struct {
	Namespace int
	ID        string
	Kind      byte
}

// ErrOpcuaNodeID 表示 NodeId 非法。
var ErrOpcuaNodeID = errors.New("opcua: bad node id")

// parseOpcuaNodeID 解析 "ns=2;s=Temperature"、"i=1234"、"ns=1;i=1001" 等形式。
func parseOpcuaNodeID(s string) (opcuaNodeId, error) {
	if _, err := upstreamCanonicalNodeID(s); err != nil {
		return opcuaNodeId{Kind: uasNodeString, ID: s}, err
	}
	var n opcuaNodeId
	n.Kind = uasNodeString
	n.ID = s
	if !strings.Contains(s, "=") {
		if v, err := strconv.Atoi(s); err == nil {
			n.Kind = uasNodeNum
			n.ID = strconv.Itoa(v)
			return n, nil
		}
		return n, nil
	}
	for _, seg := range strings.Split(s, ";") {
		i := strings.IndexByte(seg, '=')
		if i <= 0 {
			return n, ErrOpcuaNodeID
		}
		k, v := strings.ToLower(seg[:i]), seg[i+1:]
		switch k {
		case "ns", "nsu":
			idx, err := strconv.Atoi(v)
			if err != nil {
				return n, ErrOpcuaNodeID
			}
			n.Namespace = idx
		case "i":
			n.Kind = uasNodeNum
			n.ID = v
		case "s":
			n.Kind = uasNodeString
			n.ID = v
		case "g":
			n.Kind = uasNodeGUID
			n.ID = strings.ToLower(v)
		case "b":
			n.Kind = uasNodeByte
			n.ID = v
		default:
			return n, ErrOpcuaNodeID
		}
	}
	return n, nil
}

// encodeString 编码 UA 字符串（长度 4 字节，-1 表示 null）。
func encodeString(s string) []byte {
	if s == "" {
		return []byte{0xFF, 0xFF, 0xFF, 0xFF}
	}
	out := make([]byte, 4+len(s))
	binary.BigEndian.PutUint32(out, uint32(len(s)))
	copy(out[4:], s)
	return out
}

// decodeString 解码 UA 字符串。
func decodeString(b []byte) (string, []byte, error) {
	if len(b) < 4 {
		return "", nil, errors.New("opcua: short string")
	}
	n := int(int32(binary.BigEndian.Uint32(b[:4])))
	if n < 0 {
		return "", b[4:], nil
	}
	if len(b) < 4+n {
		return "", nil, errors.New("opcua: truncated string")
	}
	return string(b[4 : 4+n]), b[4+n:], nil
}

// encodeNodeId 编码 NodeId 为 UA 二进制。
func encodeNodeId(n opcuaNodeId) []byte {
	out := make([]byte, 0, 16)
	switch n.Kind {
	case uasNodeNum:
		out = append(out, uasNodeTwoByte, 0x00)
		var b [2]byte
		v, _ := strconv.Atoi(n.ID)
		binary.BigEndian.PutUint16(b[:], uint16(v))
		out = append(out, b[:]...)
	case uasNodeGUID:
		out = append(out, uasNodeGUID, 0x00)
		out = append(out, n.ID...)
	default:
		out = append(out, uasNodeString, 0x00)
		out = append(out, encodeString(n.ID)...)
	}
	// 命名空间索引（0 省略）
	if n.Namespace != 0 {
		out = append(out, byte(n.Namespace))
	}
	return out
}

// encodeVariant 编码一个 Double 值。
func encodeVariant(f float64) []byte {
	out := []byte{uasVSDouble, 0x00}
	var b [8]byte
	binary.BigEndian.PutUint64(b[:], math.Float64bits(f))
	return append(out, b[:]...)
}

// decodeVariant 解码一个数值型 Variant。
func decodeVariant(b []byte) (float64, []byte, error) {
	if len(b) < 1 {
		return 0, nil, errors.New("opcua: short variant")
	}
	vt := b[0]
	b = b[1:]
	switch vt {
	case uasVSBoolean:
		if len(b) < 1 {
			return 0, nil, errors.New("opcua: short bool")
		}
		f := 0.0
		if b[0] != 0 {
			f = 1
		}
		return f, b[1:], nil
	case uasVSByte:
		if len(b) < 1 {
			return 0, nil, errors.New("opcua: short byte")
		}
		return float64(b[0]), b[1:], nil
	case uasVSInt16:
		if len(b) < 2 {
			return 0, nil, errors.New("opcua: short int16")
		}
		return float64(int16(binary.BigEndian.Uint16(b))), b[2:], nil
	case uasVSUInt16:
		if len(b) < 2 {
			return 0, nil, errors.New("opcua: short uint16")
		}
		return float64(binary.BigEndian.Uint16(b)), b[2:], nil
	case uasVSInt32:
		if len(b) < 4 {
			return 0, nil, errors.New("opcua: short int32")
		}
		return float64(int32(binary.BigEndian.Uint32(b))), b[4:], nil
	case uasVSUInt32:
		if len(b) < 4 {
			return 0, nil, errors.New("opcua: short uint32")
		}
		return float64(binary.BigEndian.Uint32(b)), b[4:], nil
	case uasVSInt64:
		if len(b) < 8 {
			return 0, nil, errors.New("opcua: short int64")
		}
		return float64(int64(binary.BigEndian.Uint64(b))), b[8:], nil
	case uasVSFloat:
		if len(b) < 4 {
			return 0, nil, errors.New("opcua: short float32")
		}
		return float64(math.Float32frombits(binary.BigEndian.Uint32(b))), b[4:], nil
	case uasVSDouble:
		if len(b) < 8 {
			return 0, nil, errors.New("opcua: short float64")
		}
		return math.Float64frombits(binary.BigEndian.Uint64(b)), b[8:], nil
	default:
		return 0, nil, fmt.Errorf("opcua: unsupported variant type 0x%02x", vt)
	}
}

// buildReadRequest 构造 Read 服务请求体。
func buildReadRequest(nodes []string) ([]byte, error) {
	out := make([]byte, 0, 64)
	// 请求头：结点 ID + 时间戳占位
	out = append(out, 0) // 结点编码位 0
	out = append(out, 0, 0, 0, 0)
	out = append(out, 0xFF, 0xFF, 0xFF, 0xFF, 0xFF, 0xFF, 0xFF, 0xFF) // 空时间戳
	var n int32 = int32(len(nodes))
	out = binary.BigEndian.AppendUint32(out, uint32(n))
	for _, s := range nodes {
		nid, err := parseOpcuaNodeID(s)
		if err != nil {
			return nil, err
		}
		out = append(out, encodeNodeId(nid)...)
		out = append(out, 0x00) // 索引范围：无
		out = append(out, 0x00) // attributeId 占位（调用方按值追加）
	}
	return out, nil
}

// buildWriteRequest 构造 Write 服务请求体。
func buildWriteRequest(node string, v float64) ([]byte, error) {
	nid, err := parseOpcuaNodeID(node)
	if err != nil {
		return nil, err
	}
	out := []byte{0, 0, 0, 0, 0}
	out = append(out, 0xFF, 0xFF, 0xFF, 0xFF, 0xFF, 0xFF, 0xFF, 0xFF)
	var n int32 = 1
	out = binary.BigEndian.AppendUint32(out, uint32(n))
	out = append(out, encodeNodeId(nid)...)
	out = append(out, 0x00)                   // 索引范围
	out = append(out, 0x00, 0x00, 0x00, 0x00) // attributeId = Value
	var sn int32 = 1
	out = binary.BigEndian.AppendUint32(out, uint32(sn))
	out = append(out, encodeVariant(v)...)
	return out, nil
}

// parseStatusResults 解析结果状态码列表。
func parseStatusResults(b []byte) ([]uint32, error) {
	if len(b) < 4 {
		return nil, errors.New("opcua: short results header")
	}
	n := int(binary.BigEndian.Uint32(b[:4]))
	if n < 0 || n > 4096 || len(b) < 4+4*n {
		return nil, errors.New("opcua: bad results count")
	}
	out := make([]uint32, n)
	for i := 0; i < n; i++ {
		out[i] = binary.BigEndian.Uint32(b[4+4*i : 8+4*i])
	}
	return out, nil
}

// isGoodStatus 判断状态码是否为 Good（含 Uncertain 高位区分）。
func isGoodStatus(s uint32) bool { return s>>30 == 0 }
