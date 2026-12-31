package models

import (
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"
)

func TestNewHistoryStoreBackends(t *testing.T) {
	if got := newHistoryStore("clickhouse").Name(); got != "clickhouse" {
		t.Fatalf("clickhouse backend = %s", got)
	}
	if got := newHistoryStore("mysql").Name(); got != "mysql" {
		t.Fatalf("mysql backend = %s", got)
	}
	if got := newHistoryStore("influx").Name(); got != "influx" {
		t.Fatalf("influx backend = %s", got)
	}
	if got := newHistoryStore("").Name(); got != "ts" {
		t.Fatalf("default backend = %s", got)
	}
}

func TestBuildRemoteHistorySQL(t *testing.T) {
	sqlValue := (&historyQuery{
		ProjectUuid: "p1", DeviceUuid: "d1", DataUuid: "x1",
		Start: time.Unix(100, 0), End: time.Unix(200, 0), Limit: 50,
	}).normalize()
	stmt, args := buildRemoteHistorySQL(sqlValue)
	if !strings.Contains(stmt, "FROM devices_history_data_list") || !strings.HasSuffix(stmt, "LIMIT 50") {
		t.Fatalf("unexpected sql: %s", stmt)
	}
	if strings.Count(stmt, "?") != 5 || len(args) != 5 {
		t.Fatalf("unexpected placeholders: %s %v", stmt, args)
	}
}

func TestInfluxFluxCSVQuery(t *testing.T) {
	ts := httptest.NewServer(http.HandlerFunc(func(writer http.ResponseWriter, request *http.Request) {
		if !strings.HasSuffix(request.URL.Path, "/api/v2/query") {
			http.NotFound(writer, request)
			return
		}
		writer.Header().Set("Content-Type", "text/csv")
		_, _ = writer.Write([]byte("#datatype,string,long,dateTime:RFC3339,double,string,string\n" +
			"#group,false,false,false,false,true,true\n" +
			"#default,_result,,,,,\n" +
			",result,table,_time,_value,device_name,data_name\n" +
			",_result,0,2026-12-30T10:00:00Z,12.5,冷机,温度\n" +
			",_result,0,2026-12-30T10:01:00Z,13.5,冷机,温度\n"))
	}))
	defer ts.Close()
	t.Setenv("INFLUX_ADDR", ts.URL)
	t.Setenv("INFLUX_ORG", "org")
	t.Setenv("INFLUX_BUCKET", "ismData")
	t.Setenv("INFLUX_TOKEN", "tok")

	store := newHistoryStore("influx")
	csvRows, err := store.QuerySeries(&historyQuery{Start: time.Unix(0, 0), End: time.Now(), Limit: 10})
	if err != nil {
		t.Fatalf("query failed: %v", err)
	}
	if len(csvRows) != 2 {
		t.Fatalf("rows = %d", len(csvRows))
	}
	if csvRows[0].Value != "12.5" || csvRows[0].DeviceName != "冷机" || csvRows[0].DataName != "温度" {
		t.Fatalf("unexpected row: %+v", csvRows[0])
	}
	if csvRows[0].Timestamp.UTC().Format(time.RFC3339) != "2026-12-30T10:00:00Z" {
		t.Fatalf("unexpected time: %v", csvRows[0].Timestamp)
	}
}

func TestInfluxInfluxQLFallback(t *testing.T) {
	ts := httptest.NewServer(http.HandlerFunc(func(writer http.ResponseWriter, request *http.Request) {
		switch {
		case strings.HasSuffix(request.URL.Path, "/query"):
			writer.Header().Set("Content-Type", "application/json")
			_, _ = writer.Write([]byte(`{"results":[{"series":[{"tags":{"device_name":"泵"},"columns":["time","value"],"values":[[1700000000000000000,7.5]]}]}]}`))
		default:
			http.Error(writer, "flux not supported", http.StatusNotFound)
		}
	}))
	defer ts.Close()
	t.Setenv("INFLUX_ADDR", ts.URL)
	t.Setenv("INFLUX_BUCKET", "ismData")

	remote := newInfluxRemote().(*influxHTTPRemote)
	fallbackRows, err := remote.queryHistory(&historyQuery{Start: time.Unix(0, 0), End: time.Now()})
	if err != nil {
		t.Fatalf("queryHistory failed: %v", err)
	}
	if len(fallbackRows) != 1 || fallbackRows[0].Value != "7.5" || fallbackRows[0].DeviceName != "泵" {
		t.Fatalf("unexpected rows: %+v", fallbackRows)
	}
	if fallbackRows[0].Timestamp.UnixNano() != 1700000000000000000 {
		t.Fatalf("unexpected timestamp: %d", fallbackRows[0].Timestamp.UnixNano())
	}
}
