// Package service —— ISMServer 业务编排层单元测试。
//
// 业务对齐补强（B1）：锁定 Task 5 下沉到 service 的纯业务逻辑行为，
// 防止后续重构引入回归。仅覆盖无 DB 依赖的确定性函数。
package service

import (
	"encoding/json"
	"os"
	"path/filepath"
	"reflect"
	"testing"

	"fcxweb/backend/internal/models"
)

// ---------- alarm_service ----------

func TestPermissionList(t *testing.T) {
	if got := PermissionList(""); got != nil {
		t.Errorf("空串应返回 nil，得到 %v", got)
	}
	if got := PermissionList("   "); got != nil {
		t.Errorf("纯空白应返回 nil，得到 %v", got)
	}
	if got := PermissionList("not-json"); got != nil {
		t.Errorf("非法 JSON 应返回 nil，得到 %v", got)
	}
	want := []string{"a", "b"}
	if got := PermissionList(`["a","b"]`); !reflect.DeepEqual(got, want) {
		t.Errorf(`["a","b"] 应解析为 %v，得到 %v`, want, got)
	}
}

func TestDevicePermissionAllows(t *testing.T) {
	if !DevicePermissionAllows("dev-1", "") {
		t.Error("空白名单应允许全部设备")
	}
	if !DevicePermissionAllows("dev-1", "[]") {
		t.Error("空数组白名单应允许全部设备")
	}
	if !DevicePermissionAllows("dev-1", `["dev-1"]`) {
		t.Error("命中白名单应允许")
	}
	if !DevicePermissionAllows("dev-1", `["*"]`) {
		t.Error("通配符应允许全部")
	}
	if DevicePermissionAllows("dev-1", `["dev-2"]`) {
		t.Error("未命中白名单应拒绝")
	}
}

func TestFilterDevicesAlarmByPermission(t *testing.T) {
	alarms := []*models.DevicesAlarmList{
		{DeviceUuid: "dev-1"},
		{DeviceUuid: "dev-2"},
	}
	got := FilterDevicesAlarmByPermission(alarms, `["dev-2"]`)
	if len(got) != 1 || got[0].DeviceUuid != "dev-2" {
		t.Errorf("应仅保留 dev-2，得到 %v", got)
	}
	if len(FilterDevicesAlarmByPermission(alarms, "")) != 2 {
		t.Error("空白名单应全部放行")
	}
}

func TestFilterVideoAlarmByProject(t *testing.T) {
	alarmRecords := []*models.VideoAlarmRecords{
		{ProjectUuid: "p1"},
		{ProjectUuid: "p2"},
	}
	if len(FilterVideoAlarmByProject(alarmRecords, "")) != 2 {
		t.Error("空项目应全部放行")
	}
	got := FilterVideoAlarmByProject(alarmRecords, "p1")
	if len(got) != 1 || got[0].ProjectUuid != "p1" {
		t.Errorf("应仅保留 p1，得到 %v", got)
	}
}

// ---------- maintenance_service ----------

func TestStatusAllowedAndTransition(t *testing.T) {
	cases := []struct {
		from, to string
		allowed  bool
	}{
		{"pending", "assigned", true},
		{"pending", "aborted", true},
		{"pending", "completed", false},
		{"assigned", "processing", true},
		{"assigned", "completed", false},
		{"processing", "completed", true},
		{"completed", "pending", false},
		{"aborted", "processing", false},
		{"unknown", "pending", false},
	}
	for _, transitionItem := range cases {
		if got := StatusAllowed(transitionItem.from, transitionItem.to); got != transitionItem.allowed {
			t.Errorf("StatusAllowed(%s,%s) = %v，期望 %v", transitionItem.from, transitionItem.to, got, transitionItem.allowed)
		}
		if transitionItem.allowed {
			next, err := StatusTransition(transitionItem.from, transitionItem.to)
			if err != nil || next != transitionItem.to {
				t.Errorf("StatusTransition(%s,%s) 应成功返回 %s，得到 (%s,%v)", transitionItem.from, transitionItem.to, transitionItem.to, next, err)
			}
		} else {
			if _, err := StatusTransition(transitionItem.from, transitionItem.to); err == nil {
				t.Errorf("StatusTransition(%s,%s) 应报错", transitionItem.from, transitionItem.to)
			}
		}
	}
	if next, err := StatusTransition("pending", "pending"); err != nil || next != "pending" {
		t.Errorf("同状态流转应原样返回，得到 (%s,%v)", next, err)
	}
}

func TestFillWorkOrderDates(t *testing.T) {
	order := &models.MaintenanceWorkOrder{}
	FillWorkOrderDates(order)
	if order.ScheduledDate == "" {
		t.Error("空计划日期应回填创建日")
	}
	currentOrder := &models.MaintenanceWorkOrder{ScheduledDate: "2026-01-01"}
	FillWorkOrderDates(currentOrder)
	if currentOrder.ScheduledDate != "2026-01-01" {
		t.Error("已有计划日期不应被覆盖")
	}
	FillWorkOrderDates(nil) // 不应 panic
}

func TestFlattenDevices(t *testing.T) {
	uuids, names := FlattenDevices(`["a","b"]`, "x，y")
	if !reflect.DeepEqual(uuids, []string{"a", "b"}) {
		t.Errorf("JSON 数组应解析为 [a b]，得到 %v", uuids)
	}
	if !reflect.DeepEqual(names, []string{"x", "y"}) {
		t.Errorf("中文逗号拆分应得 [x y]，得到 %v", names)
	}
	currentUuids, _ := FlattenDevices("a,b", "")
	if !reflect.DeepEqual(currentUuids, []string{"a", "b"}) {
		t.Errorf("逗号串回退拆分应得 [a b]，得到 %v", currentUuids)
	}
	previousUuids, currentNames := FlattenDevices("", "")
	if len(previousUuids) != 0 || len(currentNames) != 0 {
		t.Error("空输入应得空结果")
	}
}

func TestStringListAndUniqueStrings(t *testing.T) {
	if got := StringList("a, b，c "); !reflect.DeepEqual(got, []string{"a", "b", "c"}) {
		t.Errorf("混合逗号拆分结果不符：%v", got)
	}
	if got := StringList(""); len(got) != 0 {
		t.Errorf("空串应得空切片，得到 %v", got)
	}
	if got := UniqueStrings([]string{"a", "b", "a", "c", "b"}); !reflect.DeepEqual(got, []string{"a", "b", "c"}) {
		t.Errorf("去重应保持顺序 [a b c]，得到 %v", got)
	}
}

func TestSafePath(t *testing.T) {
	// 与原实现逐行一致：base="." 时 filepath.Join 归一化后无 "./" 前缀，全部拒绝；
	// 实际调用点（ProjectCtl.go:109）即用 base="." 校验资产名逃逸。
	if _, err := SafePath(".", "assets/a.txt"); err == nil {
		t.Error("base=. 时相对路径也应被前缀检查拒绝（与原实现一致）")
	}
	if _, err := SafePath("/tmp", "assets/a.txt"); err != nil {
		t.Errorf("绝对 base 下相对路径应通过：%v", err)
	}
	if _, err := SafePath("/tmp", "/etc/passwd"); err == nil {
		t.Error("绝对路径应拒绝")
	}
	if _, err := SafePath("/tmp", "../escape"); err == nil {
		t.Error(".. 逃逸应拒绝")
	}
	if _, err := SafePath("/tmp", ""); err == nil {
		t.Error("空路径应拒绝")
	}
}

func TestAddCycle(t *testing.T) {
	if got := AddCycle("2026-01-31", 1, "day"); got != "2026-02-01" {
		t.Errorf("day 周期计算错误：%s", got)
	}
	// Go time.AddDate 语义：月末溢出自动归一（2026-01-31 +1 月 = 2026-03-03），与原实现一致。
	if got := AddCycle("2026-01-31", 1, "month"); got != "2026-03-03" {
		t.Errorf("month 周期计算错误：%s", got)
	}
	if got := AddCycle("2024-02-28", 1, "month"); got != "2024-03-28" {
		t.Errorf("闰年 month 周期计算错误：%s", got)
	}
	if got := AddCycle("2026-06-01", 1, "year"); got != "2027-06-01" {
		t.Errorf("year 周期计算错误：%s", got)
	}
	if got := AddCycle("", 1, "day"); got != "" {
		t.Errorf("空起始日应返回空串：%s", got)
	}
	if got := AddCycle("2026-06-01", 0, "day"); got != "" {
		t.Errorf("零值周期应返回空串：%s", got)
	}
	if got := AddCycle("2026-06-01 10:00", 1, "day"); got != "" {
		t.Errorf("非法日期应返回空串：%s", got)
	}
}

func TestNormalizeAndValidatePlan(t *testing.T) {
	plan := &models.MaintenancePlan{Title: "t", ProjectUuid: "p1", StartDate: "2026-01-01", CycleValue: 7, DeviceUuids: "[\"dev-1\"]"}
	if err := ValidatePlan(plan); err != nil {
		t.Fatalf("合法计划校验失败：%v", err)
	}
	if err := NormalizePlan(plan); err != nil {
		t.Fatalf("规范化失败：%v", err)
	}
	if plan.Uuid == "" || plan.TargetType != "device_list" || plan.Status != "active" || plan.NextDate == "" {
		t.Errorf("规范化字段补齐不符：%+v", plan)
	}
	if err := ValidatePlan(&models.MaintenancePlan{ProjectUuid: "p1"}); err == nil {
		t.Error("缺标题应校验失败")
	}
	if err := ValidatePlan(&models.MaintenancePlan{Title: "t"}); err == nil {
		t.Error("缺项目应校验失败")
	}
	if err := ValidatePlan(&models.MaintenancePlan{Title: "t", ProjectUuid: "p1", CycleValue: -1}); err == nil {
		t.Error("负周期应校验失败")
	}
	if err := ValidatePlan(&models.MaintenancePlan{Title: "t", ProjectUuid: "p1", CycleValue: -1, DeviceUuids: "[\"dev-1\"]"}); err == nil {
		t.Error("负周期应校验失败")
	}
	if err := NormalizePlan(nil); err == nil {
		t.Error("空计划应报错")
	}
}

func TestNormalizeRepairAndStatusDerive(t *testing.T) {
	repair := &models.MaintenanceRepairRequest{}
	if err := NormalizeRepair(repair, nil); err != nil {
		t.Fatalf("规范化失败：%v", err)
	}
	if repair.Uuid == "" || repair.Status != "pending" || repair.Priority != "normal" || repair.TargetType != "device_list" {
		t.Errorf("规范化字段补齐不符：%+v", repair)
	}
	cases := map[string]string{"completed": "resolved", "aborted": "closed", "processing": "processing", "x": "pending"}
	for in, want := range cases {
		if got := RepairStatusForWorkOrder(in); got != want {
			t.Errorf("RepairStatusForWorkOrder(%s)=%s，期望 %s", in, got, want)
		}
	}
	if err := NormalizeRepair(nil, nil); err == nil {
		t.Error("空维修单应报错")
	}
}

func TestImageExtAndLike(t *testing.T) {
	cases := map[string]string{
		"data:image/png;base64,xxx": ".png",
		"data:image/jpeg;base64,x":  ".jpg",
		"data:xxx":                  ".png",
		"a.PNG":                     ".png",
		"a.txt":                     ".txt",
		"noext":                     ".png",
	}
	for in, want := range cases {
		if got := ImageExt(in); got != want {
			t.Errorf("ImageExt(%s)=%s，期望 %s", in, got, want)
		}
	}
	if got := Like("50%"); got != `%50\%%` {
		t.Errorf("LIKE 转义错误：%s", got)
	}
}

func TestPersistImagesEmpty(t *testing.T) {
	if got := PersistImages(nil); got != "[]" {
		t.Errorf("空图片应返回 []，得到 %s", got)
	}
}

// ---------- db_service ----------

func TestBackupFileNameAndValidateName(t *testing.T) {
	fileName := BackupFileName()
	if filepath.Dir(fileName) != BackupDir {
		t.Errorf("备份文件应位于 %s，得到 %s", BackupDir, fileName)
	}
	if filepath.Ext(fileName) != ".db" {
		t.Errorf("备份文件应为 .db：%s", fileName)
	}
	if err := ValidateBackupName("ism_backup_20260101000000.db"); err != nil {
		t.Errorf("合法备份名被拒绝：%v", err)
	}
	for _, bad := range []string{"a/b.db", `a\b.db`, "../evil.db"} {
		if err := ValidateBackupName(bad); err == nil {
			t.Errorf("非法备份名应拒绝：%s", bad)
		}
	}
}

func TestSQLiteColumnNames(t *testing.T) {
	sql := "CREATE TABLE t (id integer primary key, name text, CONSTRAINT x CHECK (1))"
	got := SQLiteColumnNames(sql)
	if !reflect.DeepEqual(got, []string{"id", "name"}) {
		t.Errorf("列名提取错误：%v", got)
	}
	if got := SQLiteColumnNames("bad"); got != nil {
		t.Errorf("无括号 SQL 应返回 nil：%v", got)
	}
}

func TestCopyFile(t *testing.T) {
	dir := t.TempDir()
	src := filepath.Join(dir, "src.db")
	dst := filepath.Join(dir, "dst.db")
	payload := []byte("payload")
	if err := os.WriteFile(src, payload, 0o644); err != nil {
		t.Fatal(err)
	}
	if err := CopyFile(src, dst); err != nil {
		t.Fatal(err)
	}
	content, err := os.ReadFile(dst)
	if err != nil || string(content) != string(payload) {
		t.Errorf("复制内容不一致：%q %v", content, err)
	}
}

func TestWebSocketURL(t *testing.T) {
	if got := WebSocketURL(""); got != "ws://127.0.0.1:10215/ws" {
		t.Errorf("默认地址错误：%s", got)
	}
	if got := WebSocketURL("10.0.0.1:8081"); got != "ws://10.0.0.1:8081/ws" {
		t.Errorf("地址拼接错误：%s", got)
	}
}

// ---------- device_service ----------

func TestRestartDeviceProtocolGatherEmptyUUID(t *testing.T) {
	if err := RestartDeviceProtocolGather(""); err != ErrDeviceUUIDEmpty {
		t.Errorf("空 uuid 应返回 ErrDeviceUUIDEmpty，得到 %v", err)
	}
}

func TestDiscoverRuntimeDevicesMissingDir(t *testing.T) {
	cwd, _ := os.Getwd()
	scratchValue := t.TempDir()
	defer os.Chdir(cwd)
	os.Chdir(scratchValue) // data/lvgl 不存在时应安全返回空
	if got := DiscoverRuntimeDevices(); len(got) != 0 {
		t.Errorf("目录缺失应返回空，得到 %v", got)
	}
	if _, ok := RuntimeDeviceByName("x"); ok {
		t.Error("目录缺失时按名查找应失败")
	}
}

func TestFilterHistoryRowsByPermission(t *testing.T) {
	historyRows := []map[string]interface{}{
		{"device_uuid": "dev-1"},
		{"device_uuid": "dev-2"},
		{"no_uuid": true},
	}
	got := FilterHistoryRowsByPermission(historyRows, `["dev-1"]`)
	if len(got) != 1 || got[0]["device_uuid"] != "dev-1" {
		t.Errorf("应仅保留 dev-1，得到 %v", got)
	}
	if len(FilterHistoryRowsByPermission(historyRows, "")) != 3 {
		t.Error("空白名单应全部放行")
	}
}

func TestFilterRealDataByPermission(t *testing.T) {
	permissionRows := []*models.DeviceRealData{{DeviceUuid: "dev-1"}, {DeviceUuid: "dev-2"}}
	got := FilterRealDataByPermission(permissionRows, `["dev-1"]`)
	if len(got) != 1 || got[0].DeviceUuid != "dev-1" {
		t.Errorf("应仅保留 dev-1，得到 %v", got)
	}
}

// ---------- dispatch_service ----------

func TestInt64(t *testing.T) {
	cases := []struct {
		in   interface{}
		want int64
	}{
		{42, 42}, {int64(7), 7}, {3.9, 3}, {" 123 ", 123}, {"abc", 0}, {nil, 0}, {true, 0},
	}
	for _, currentItem := range cases {
		if got := Int64(currentItem.in); got != currentItem.want {
			t.Errorf("Int64(%v)=%d，期望 %d", currentItem.in, got, currentItem.want)
		}
	}
}

func TestBool(t *testing.T) {
	cases := []struct {
		in   interface{}
		want bool
	}{
		{true, true}, {"1", true}, {"TRUE", true}, {"Yes", true}, {"0", false}, {"no", false},
		{1.5, true}, {0.0, false}, {nil, false},
	}
	for _, testItem := range cases {
		if got := Bool(testItem.in); got != testItem.want {
			t.Errorf("Bool(%v)=%v，期望 %v", testItem.in, got, testItem.want)
		}
	}
}

func TestLookupParam(t *testing.T) {
	mapping := map[string]interface{}{"ProjectUuid": "p1", "size": 10}
	if paramValue, ok := LookupParam(mapping, "ProjectUuid"); !ok || paramValue != "p1" {
		t.Errorf("精确键查找失败：%v %v", paramValue, ok)
	}
	if currentParamValue, ok := LookupParam(mapping, "projectuuid"); !ok || currentParamValue != "p1" {
		t.Errorf("大小写不敏感查找失败：%v %v", currentParamValue, ok)
	}
	if _, ok := LookupParam(mapping, "missing"); ok {
		t.Error("缺失键应返回 false")
	}
}

func TestSanitizeUser(t *testing.T) {
	userRow := map[string]interface{}{"username": "u", "password": "p", "Password": "P"}
	got := SanitizeUser(userRow)
	if _, ok := got["password"]; ok {
		t.Error("password 字段应被删除")
	}
	if _, ok := got["Password"]; ok {
		t.Error("Password 字段应被删除")
	}
	if got["username"] != "u" {
		t.Error("其余字段应保留")
	}
}

func TestBuildMonitorTree(t *testing.T) {
	treeRows := []map[string]interface{}{
		{"uuid": "root", "parent_uuid": ""},
		{"uuid": "child", "parent_uuid": "root"},
		{"uuid": "orphan", "parent_uuid": "missing"},
	}
	tree := BuildMonitorTree(treeRows)
	if len(tree) != 2 { // root 与 orphan（orphan 的父不在集合内，视为根）
		t.Errorf("应得 2 个根节点，得到 %d", len(tree))
	}
	for _, node := range tree {
		if node["_id"] == "root" {
			children, _ := node["children"].([]map[string]interface{})
			if len(children) != 1 || children[0]["_id"] != "child" {
				t.Errorf("root 应含 1 个子节点 child，得到 %v", children)
			}
		}
	}
	if got := BuildMonitorTree(nil); got == nil || len(got) != 0 {
		t.Errorf("空输入应返回空切片，得到 %v", got)
	}
}

// ---------- user_service ----------

func TestParseCasUserInfo(t *testing.T) {
	parseSucceeded, _ := json.Marshal(map[string]interface{}{
		"serviceValidateResponse": map[string]interface{}{
			"authenticationSuccess": map[string]interface{}{"user": "alice"},
		},
	})
	user, err := ParseCasUserInfo(parseSucceeded)
	if err != nil || user != "alice" {
		t.Errorf("应解析出 alice，得到 (%s,%v)", user, err)
	}
	fallback, _ := json.Marshal(map[string]interface{}{
		"serviceValidateResponse": map[string]interface{}{
			"authenticationSuccess": map[string]interface{}{
				"user": "", "attributes": map[string]interface{}{"name": "bob"},
			},
		},
	})
	currentUser, err := ParseCasUserInfo(fallback)
	if err != nil || currentUser != "bob" {
		t.Errorf("应回退 attributes.name 得 bob，得到 (%s,%v)", currentUser, err)
	}
	empty, _ := json.Marshal(map[string]interface{}{
		"serviceValidateResponse": map[string]interface{}{"authenticationSuccess": map[string]interface{}{}},
	})
	if _, err := ParseCasUserInfo(empty); err != ErrCASUserEmpty {
		t.Errorf("缺用户名应返回 ErrCASUserEmpty，得到 %v", err)
	}
	if _, err := ParseCasUserInfo([]byte("bad")); err == nil {
		t.Error("非法 JSON 应报错")
	}
}
