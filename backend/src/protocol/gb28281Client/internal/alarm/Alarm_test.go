package alarm

import (
	"strings"
	"testing"
)

func TestMakeAndParseAlarmNotify(t *testing.T) {
	xmlData := MakeAlarmNotify("34020000001320000001", "fire", "1", "5")
	if len(xmlData) == 0 {
		t.Fatal("empty alarm xml")
	}
	notifyMessage, err := ParseAlarmNotify(xmlData)
	if err != nil {
		t.Fatal(err)
	}
	if notifyMessage.CmdType != "Alarm" || notifyMessage.DeviceID != "34020000001320000001" || notifyMessage.AlarmDescription != "fire" {
		t.Fatalf("unexpected msg %+v", notifyMessage)
	}
	if !strings.Contains(string(xmlData), "<CmdType>Alarm</CmdType>") {
		t.Fatalf("xml missing CmdType: %s", xmlData)
	}
	if _, err := ParseAlarmNotify([]byte("<Notify><CmdType>Alarm</CmdType></Notify>")); err == nil {
		t.Fatal("expected missing DeviceID error")
	}
	if _, err := ParseAlarmNotify(nil); err == nil {
		t.Fatal("expected empty error")
	}
}
