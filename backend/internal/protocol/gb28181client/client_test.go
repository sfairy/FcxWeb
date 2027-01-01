package gb28181client

import (
	"strings"
	"testing"
)

func TestRaiseAlarmBuildsXMLAndUsesSender(t *testing.T) {
	var sent []byte
	SetAlarmSender(func(deviceID string, alarmXML []byte) error {
		sent = append([]byte(nil), alarmXML...)
		return nil
	})
	defer SetAlarmSender(nil)
	if err := RaiseAlarm("34020000001320000001", "fire"); err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(string(sent), "<CmdType>Alarm</CmdType>") {
		t.Fatalf("unexpected alarm xml %s", sent)
	}
	found := false
	for _, st := range GetGB28181Status() {
		if st.DeviceID == "34020000001320000001" {
			found = true
			if !st.Online || !strings.Contains(st.LastAlarm, "fire") {
				t.Fatalf("bad status %+v", st)
			}
		}
	}
	if !found {
		t.Fatal("device not registered in status")
	}
	if err := RaiseAlarm("", "fire"); err == nil {
		t.Fatal("expected validation error")
	}
}
