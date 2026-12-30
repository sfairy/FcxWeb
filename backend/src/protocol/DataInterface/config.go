// Package DataInterface —— 数据接口配置装配与模板宏替换。
//
// 配置来自 system_data_interface.interface_content（JSON），关联点位来自
// interface_data_uuid 指向的 IEC104/Modbus 推送模型或 system_data_templete 模板。
package DataInterface

import (
	"bytes"
	"encoding/json"
	"fmt"
	"math"
	"regexp"
	"strconv"
	"strings"
	"time"

	"ISMServer/models"
	"ISMServer/protocol/common"
	ismfunc "ISMServer/task/ISMScript/func"
)

// ---- 兼容数字/字符串的 JSON 标量 ----

// flexInt 兼容 JSON 中数字或数字字符串（前端配置常见两种写法）。
type flexInt int

func (flexInt2 *flexInt) UnmarshalJSON(payload []byte) error {
	text := strings.TrimSpace(string(payload))
	if text == "" || text == "null" || text == `""` {
		*flexInt2 = 0
		return nil
	}
	text = strings.Trim(text, `"`)
	if text == "" {
		*flexInt2 = 0
		return nil
	}
	if number, err := strconv.ParseFloat(text, 64); err == nil {
		*flexInt2 = flexInt(int64(number))
		return nil
	}
	return fmt.Errorf("invalid integer value %q", text)
}

// flexString 兼容 JSON 中字符串或数字。
type flexString string

func (flexString2 *flexString) UnmarshalJSON(payload []byte) error {
	text := strings.TrimSpace(string(payload))
	if text == "" || text == "null" {
		*flexString2 = ""
		return nil
	}
	if len(text) >= 2 && text[0] == '"' && text[len(text)-1] == '"' {
		var out string
		if err := json.Unmarshal(payload, &out); err != nil {
			return err
		}
		*flexString2 = flexString(out)
		return nil
	}
	*flexString2 = flexString(text)
	return nil
}

func (flexString2 flexString) String() string { return string(flexString2) }

func (flexInt2 flexInt) String() string { return strconv.Itoa(int(flexInt2)) }

// ---- 六类接口配置 ----

// UrlData 对应 interface_type=1 的 URL 数据接入接口配置。
type UrlData struct {
	URL  string `json:"url"`
	Type string `json:"type"`
	// 以下为装配阶段关联的模板与接口元数据，不来自 interface_content JSON。
	Templates     []string `json:"-"`
	InterfaceUUID string   `json:"-"`
	InterfaceName string   `json:"-"`
	ProjectUUID   string   `json:"-"`
}

type urlPushDataHeader struct {
	HeaderName  string `json:"HeaderName"`
	HeaderValue string `json:"HeaderValue"`
	Name        string `json:"name"`
	Value       string `json:"value"`
}

func (urlPushDataHeader2 *urlPushDataHeader) UnmarshalJSON(payload []byte) error {
	var raw map[string]json.RawMessage
	if err := json.Unmarshal(payload, &raw); err != nil {
		return err
	}
	pick := func(keys ...string) string {
		for _, value := range keys {
			for rk, rv := range raw {
				if strings.EqualFold(rk, value) {
					var text string
					if err := json.Unmarshal(rv, &text); err == nil {
						if text != "" {
							return text
						}
					} else {
						return strings.Trim(string(rv), `"`)
					}
				}
			}
		}
		return ""
	}
	urlPushDataHeader2.HeaderName = pick("HeaderName", "name", "key")
	urlPushDataHeader2.HeaderValue = pick("HeaderValue", "value", "val")
	urlPushDataHeader2.Name = urlPushDataHeader2.HeaderName
	urlPushDataHeader2.Value = urlPushDataHeader2.HeaderValue
	return nil
}

type urlPushDataCookie struct {
	CookieName  string `json:"CookieName"`
	CookieValue string `json:"CookieValue"`
	Name        string `json:"name"`
	Value       string `json:"value"`
}

func (urlPushDataCookie2 *urlPushDataCookie) UnmarshalJSON(payload []byte) error {
	var raw map[string]json.RawMessage
	if err := json.Unmarshal(payload, &raw); err != nil {
		return err
	}
	pick := func(keys ...string) string {
		for _, value := range keys {
			for rk, rv := range raw {
				if strings.EqualFold(rk, value) {
					var text string
					if err := json.Unmarshal(rv, &text); err == nil {
						if text != "" {
							return text
						}
					} else {
						return strings.Trim(string(rv), `"`)
					}
				}
			}
		}
		return ""
	}
	urlPushDataCookie2.CookieName = pick("CookieName", "name", "key")
	urlPushDataCookie2.CookieValue = pick("CookieValue", "value", "val")
	urlPushDataCookie2.Name = urlPushDataCookie2.CookieName
	urlPushDataCookie2.Value = urlPushDataCookie2.CookieValue
	return nil
}

// urlPushData 对应 interface_type=2 的 URL 推送接口配置。
type urlPushData struct {
	URL           string              `json:"url"`
	Type          flexString          `json:"type"`
	Method        flexInt             `json:"method"`
	Interval      flexInt             `json:"interval"`
	Header        []urlPushDataHeader `json:"header"`
	Cookie        []urlPushDataCookie `json:"cookie"`
	Templates     []string            `json:"-"`
	InterfaceUUID string              `json:"-"`
	InterfaceName string              `json:"-"`
	ProjectUUID   string              `json:"-"`
}

// mqttPushData 对应 interface_type=3 的 MQTT 推送接口配置。
type mqttPushData struct {
	Host          string     `json:"host"`
	Port          flexString `json:"port"`
	ID            string     `json:"id"`
	User          string     `json:"user"`
	Password      string     `json:"password"`
	Interval      flexInt    `json:"interval"`
	Subject       string     `json:"subject"`
	Subjects      []string   `json:"-"`
	Templates     []string   `json:"-"`
	InterfaceUUID string     `json:"-"`
	InterfaceName string     `json:"-"`
	ProjectUUID   string     `json:"-"`
}

// iec104Data 对应 interface_type=4 的 IEC104 推送接口配置。
type iec104Data struct {
	Port          flexInt `json:"port"`
	Addr          flexInt `json:"addr"`
	InterfaceUUID string  `json:"-"`
	InterfaceName string  `json:"-"`
	ProjectUUID   string  `json:"-"`
}

// modbustcpData 对应 interface_type=5 的 Modbus TCP 推送接口配置。
type modbustcpData struct {
	Port          flexInt `json:"port"`
	Addr          flexInt `json:"addr"`
	InterfaceUUID string  `json:"-"`
	InterfaceName string  `json:"-"`
	ProjectUUID   string  `json:"-"`
}

// modbusrtuData 对应 interface_type=6 的 Modbus RTU 推送接口配置。
type modbusrtuData struct {
	SerialPort          string     `json:"SerialPort"`
	SerialPortBaud      flexInt    `json:"SerialPortBaud"`
	SerialPortDataBit   flexInt    `json:"SerialPortDataBit"`
	SerialPortStopBit   flexInt    `json:"SerialPortStopBit"`
	SerialPortVerifyBit flexString `json:"SerialPortVerifyBit"`
	Addr                flexInt    `json:"addr"`
	InterfaceUUID       string     `json:"-"`
	InterfaceName       string     `json:"-"`
	ProjectUUID         string     `json:"-"`
}

// ---- 配置读取 ----

func loadInterfaceRows(ifaceType int) []models.SystemDataInterface {
	db := models.EnsureDB()
	if db == nil {
		return nil
	}
	var rows []models.SystemDataInterface
	if err := db.Where("interface_type = ?", ifaceType).Find(&rows).Error; err != nil {
		return nil
	}
	return rows
}

func splitCSV(text string) []string {
	if strings.TrimSpace(text) == "" {
		return nil
	}
	parts := strings.Split(text, ",")
	out := make([]string, 0, len(parts))
	for _, value := range parts {
		value = strings.TrimSpace(value)
		if value != "" {
			out = append(out, value)
		}
	}
	return out
}

// loadTemplates 按 templete_uuid 逐条读取 system_data_templete.templete_content。
func loadTemplates(ids []string) []string {
	if len(ids) == 0 {
		return nil
	}
	db := models.EnsureDB()
	if db == nil {
		return nil
	}
	out := make([]string, 0, len(ids))
	for _, id := range ids {
		var row models.SystemDataTemplete
		if err := db.Where("templete_uuid = ?", id).Select("templete_content").Find(&row).Error; err != nil {
			continue
		}
		if row.TempleteContent != "" {
			out = append(out, row.TempleteContent)
		}
	}
	return out
}

// loadIEC104Points 按 muid 列表读取 iec104_data_push_model。
func loadIEC104Points(muids []string) []models.Iec104DataPushModel {
	if len(muids) == 0 {
		return nil
	}
	db := models.EnsureDB()
	if db == nil {
		return nil
	}
	var out []models.Iec104DataPushModel
	for _, muid := range muids {
		var rows []models.Iec104DataPushModel
		if err := db.Where("muid = ?", muid).Find(&rows).Error; err != nil {
			continue
		}
		out = append(out, rows...)
	}
	return out
}

// loadModbusTcpPoints 按 muid 列表读取 modbus_tcp_data_push_model。
func loadModbusTcpPoints(muids []string) []models.ModbusTcpDataPushModel {
	if len(muids) == 0 {
		return nil
	}
	db := models.EnsureDB()
	if db == nil {
		return nil
	}
	var out []models.ModbusTcpDataPushModel
	for _, muid := range muids {
		var rows []models.ModbusTcpDataPushModel
		if err := db.Where("muid = ?", muid).Find(&rows).Error; err != nil {
			continue
		}
		out = append(out, rows...)
	}
	return out
}

func parseFlexibleStringJSON(content string, dst interface{}) error {
	dec := json.NewDecoder(bytes.NewBufferString(content))
	dec.UseNumber()
	return dec.Decode(dst)
}

// ---- 模板宏替换 ----

var templateMacroRE = regexp.MustCompile(`\{\{(.*?)\}\}`)

// resolvePointRaw 从实时总线/脚本数据源读取点位值。
func resolvePointRaw(key string) (string, bool) {
	key = strings.TrimSpace(key)
	if key == "" {
		return "", false
	}
	if value, err := ismfunc.GetDeviceData(key); err == nil {
		return value, true
	}
	if value2, ok := common.GetRealPoint("", key); ok {
		return value2.Value, true
	}
	// 兼容 key 形如 "device/point" 的实时总线键
	if value3, ok := common.GetRealPoint("", strings.Trim(key, "/")); ok {
		return value3.Value, true
	}
	// 兼容脚本变量/全局变量占位
	return "", false
}

// resolvePointNumeric 读取点位数值与是否存在。
func resolvePointNumeric(key string) (float64, string, bool) {
	raw, ok := resolvePointRaw(key)
	if !ok {
		return 0, "", false
	}
	text := strings.TrimSpace(raw)
	if text == "" {
		return 0, raw, true
	}
	if strings.EqualFold(text, "true") {
		return 1, text, true
	}
	if strings.EqualFold(text, "false") {
		return 0, text, true
	}
	number, err := strconv.ParseFloat(text, 64)
	if err != nil {
		return 0, raw, true
	}
	return number, raw, true
}

// formatTemplateValue 对齐原二进制脚本 getDeviceData：整数用 %d，小数用 %.5f。
func formatTemplateValue(key string) string {
	value, raw, ok := resolvePointNumeric(key)
	if !ok {
		return ""
	}
	if raw == "" {
		return ""
	}
	if _, err := strconv.ParseFloat(strings.TrimSpace(raw), 64); err != nil {
		if strings.EqualFold(strings.TrimSpace(raw), "true") {
			return "1"
		}
		if strings.EqualFold(strings.TrimSpace(raw), "false") {
			return "0"
		}
		return raw
	}
	if math.Abs(value-math.Trunc(value)) <= 1e-9 {
		return fmt.Sprintf("%d", int64(value))
	}
	return fmt.Sprintf("%.5f", value)
}

// renderTemplate 将 {{key}} 宏替换为点位实时值。
func renderTemplate(tpl string) string {
	return templateMacroRE.ReplaceAllStringFunc(tpl, func(text string) string {
		key := strings.TrimSpace(strings.TrimSuffix(strings.TrimPrefix(text, "{{"), "}}"))
		return formatTemplateValue(key)
	})
}

// renderTemplateWithValues 先用请求参数覆盖宏值，再回退到实时点位。
func renderTemplateWithValues(tpl string, values map[string]string) string {
	return templateMacroRE.ReplaceAllStringFunc(tpl, func(text string) string {
		key := strings.TrimSpace(strings.TrimSuffix(strings.TrimPrefix(text, "{{"), "}}"))
		if item, ok := values[key]; ok {
			return item
		}
		return formatTemplateValue(key)
	})
}

// durationFromIntervalMs interval 单位为毫秒（原始实现为 interval * time.Millisecond）。
func durationFromIntervalMs(ms int) time.Duration {
	if ms <= 0 {
		return time.Second
	}
	return time.Duration(ms) * time.Millisecond
}
