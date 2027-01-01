package datainterface

import (
	"encoding/json"
	"testing"
	"time"

	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol/common"
)

func TestRenderTemplateIntegerAndDecimal(t *testing.T) {
	common.SetRealPoint("", "p_int", "12", 12, common.QualityGood, time.Now(), false, 0)
	common.SetRealPoint("", "p_dec", "3.5", 3.5, common.QualityGood, time.Now(), false, 0)
	got := renderTemplate(`{"a":{{p_int}},"b":{{p_dec}},"c":"{{missing}}"}`)
	want := `{"a":12,"b":3.50000,"c":""}`
	if got != want {
		t.Fatalf("renderTemplate = %s, want %s", got, want)
	}
}

func TestParseURLPushConfig(t *testing.T) {
	raw := `{"url":"http://127.0.0.1/x","type":"application/json","method":2,"interval":500,"header":[{"HeaderName":"X-A","HeaderValue":"1"}],"cookie":[{"CookieName":"sid","CookieValue":"abc"}]}`
	var conf urlPushData
	if err := json.Unmarshal([]byte(raw), &conf); err != nil {
		t.Fatal(err)
	}
	if conf.Method != 2 || conf.Interval != 500 || conf.Header[0].HeaderName != "X-A" || conf.Cookie[0].CookieName != "sid" {
		t.Fatalf("unexpected config: %+v", conf)
	}
}

func TestParseIEC104AndMQTTFlexibleNumbers(t *testing.T) {
	var iec iec104Data
	if err := json.Unmarshal([]byte(`{"addr":"2","port":"2404"}`), &iec); err != nil {
		t.Fatal(err)
	}
	if iec.Addr != 2 || iec.Port != 2404 {
		t.Fatalf("iec104 flex parse failed: %+v", iec)
	}
	var mq mqttPushData
	if err := json.Unmarshal([]byte(`{"host":"h","port":1883,"interval":"1000","subject":"/a,/b"}`), &mq); err != nil {
		t.Fatal(err)
	}
	if mq.Port.String() != "1883" || mq.Interval != 1000 || len(splitCSV(mq.Subject)) != 2 {
		t.Fatalf("mqtt flex parse failed: %+v", mq)
	}
}

func TestModbusEncodeDecodeRoundTrip(t *testing.T) {
	modbusTcpDataPushModel := models.ModbusTcpDataPushModel{FunctionCode: 3, Type: "float32", ByteOrder: "CDAB"}
	words := encodeModbusWords(modbusTcpDataPushModel, 123.5)
	if len(words) != 2 {
		t.Fatalf("words = %d", len(words))
	}
	if got := decodeModbusWords(modbusTcpDataPushModel, words); got < 123.499 || got > 123.501 {
		t.Fatalf("roundtrip float32 = %v", got)
	}
	currentModbusTcpDataPushModel := models.ModbusTcpDataPushModel{FunctionCode: 3, Type: "int16", ByteOrder: "ABCD"}
	widthValue := encodeModbusWords(currentModbusTcpDataPushModel, 4321)
	if decodeModbusWords(currentModbusTcpDataPushModel, widthValue) != 4321 {
		t.Fatalf("roundtrip int16 failed")
	}
}

func TestModbusRTUFrameCRC(t *testing.T) {
	frame := modbusAppendCRC([]byte{1, 3, 0, 0, 0, 1})
	if len(frame) != 8 {
		t.Fatalf("frame len = %d", len(frame))
	}
	unit, fc, crcData, operationSucceeded := modbusParseRTUFrame(frame)
	if !operationSucceeded || unit != 1 || fc != 3 || len(crcData) != 4 {
		t.Fatalf("parse failed: %v %v %x %v", unit, fc, crcData, operationSucceeded)
	}
}
