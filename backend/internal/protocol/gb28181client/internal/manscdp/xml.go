// Package manscdp —— ISMServer 逆向还原（Xml.go）。
// GB/T 28181 MANSCDP (Application/MANSCDP+xml) 报文解码与校验。
package manscdp

import (
	"encoding/xml"
	"errors"
	"strings"
)

// Envelope MANSCDP 报文公共信封。
type Envelope struct {
	XMLName    xml.Name `xml:"-"`
	CmdType    string   `xml:"CmdType"`
	SN         string   `xml:"SN"`
	DeviceID   string   `xml:"DeviceID"`
	SumNum     string   `xml:"SumNum,omitempty"`
	Time       string   `xml:"Time,omitempty"`
	Result     string   `xml:"Result,omitempty"`
	Query      *Query   `xml:"Query,omitempty"`
	DeviceList *struct {
		Num  string `xml:"Num,attr,omitempty"`
		Item []struct {
			DeviceID string `xml:"DeviceID"`
			Name     string `xml:"Name"`
			Status   string `xml:"Status"`
		} `xml:"Item"`
	} `xml:"DeviceList,omitempty"`
}

// Query 目录/信息查询条件。
type Query struct {
	Catalog *struct {
		Name string `xml:"Name,omitempty"`
	} `xml:"Catalog,omitempty"`
	DeviceInfo *struct {
		DeviceID string `xml:"DeviceID,omitempty"`
	} `xml:"DeviceInfo,omitempty"`
}

// Decode 解码 MANSCDP XML 字节流：校验格式并返回规范化 XML 字符串。
// 支持 Decode(raw []byte) 与无参 Decode()（返回错误）。
func Decode(payloadData ...[]byte) (string, error) {
	if len(payloadData) == 0 || len(strings.TrimSpace(string(payloadData[0]))) == 0 {
		return "", errors.New("manscdp: empty xml")
	}
	env, err := DecodeEnvelope(payloadData[0])
	if err != nil {
		return "", err
	}
	payloadBuffer, err := xml.Marshal(env)
	if err != nil {
		return "", err
	}
	return string(payloadBuffer), nil
}

// DecodeEnvelope 解析为 Envelope 结构。
func DecodeEnvelope(payloadBuffer []byte) (*Envelope, error) {
	if len(strings.TrimSpace(string(payloadBuffer))) == 0 {
		return nil, errors.New("manscdp: empty xml")
	}
	var env Envelope
	if err := xml.Unmarshal(payloadBuffer, &env); err != nil {
		return nil, err
	}
	if env.CmdType == "" {
		return nil, errors.New("manscdp: missing CmdType")
	}
	return &env, nil
}

// Validate 校验报文合法性（非空且可解析、含 CmdType）。
func Validate(payloadBuffer []byte) error {
	_, err := DecodeEnvelope(payloadBuffer)
	return err
}
