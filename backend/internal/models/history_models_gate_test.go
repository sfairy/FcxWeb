package models

import (
	"net/http"
	"net/http/httptest"
	"testing"
	"time"
)

// TestHistoryQueryNonEmptyProbe exercises the remote Influx query path end-to-end
// and asserts non-empty rows are decoded into the unified HistoryRow shape.
func TestHistoryQueryNonEmptyProbe(t *testing.T) {
	ts := httptest.NewServer(http.HandlerFunc(func(writer http.ResponseWriter, request *http.Request) {
		if request.URL.Path == "/api/v2/query" {
			writer.Header().Set("Content-Type", "text/csv")
			_, _ = writer.Write([]byte("#datatype,string,long,dateTime:RFC3339,double,string,string\n" +
				"#group,false,false,false,false,true,true\n" +
				"#default,_result,,,,,\n" +
				",result,table,_time,_value,device_name,data_name\n" +
				",_result,0,2026-12-30T10:00:00Z,9.75,gate-dev,gate-point\n"))
			return
		}
		http.NotFound(writer, request)
	}))
	defer ts.Close()
	t.Setenv("INFLUX_ADDR", ts.URL)
	t.Setenv("INFLUX_ORG", "gate")
	t.Setenv("INFLUX_BUCKET", "ismData")
	t.Setenv("INFLUX_TOKEN", "gate-token")
	historyRows, err := newHistoryStore("influx").QuerySeries(&historyQuery{Start: time.Unix(0, 0), End: time.Now(), Limit: 5})
	if err != nil {
		t.Fatalf("history query: %v", err)
	}
	if len(historyRows) == 0 || historyRows[0].Value != "9.75" || historyRows[0].DeviceName != "gate-dev" {
		t.Fatalf("expected non-empty history rows, got %+v", historyRows)
	}
}
