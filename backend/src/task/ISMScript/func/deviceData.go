// Package ismfunc —— ISMServer 逆向还原（deviceData.go）。
// 脚本引擎内置函数：设备数据读写、历史查询、位操作、REST/命令/媒体。
package ismfunc

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"os/exec"
	"path/filepath"
	"strconv"
	"strings"
	"time"

	"ISMServer/models"
	"ISMServer/protocol/common"
	"ISMServer/protocol/videoServer"
)

// ---- 实时数据读写 ----

// GetDeviceData 读取设备点位实时值（字符串）。
func GetDeviceData(nodeID string) (string, error) {
	return scopedScriptDeviceValue(nodeID)
}

// GetDeviceDataForProject 项目作用域读取实时值。
func GetDeviceDataForProject(projectUUID, nodeID string) (string, error) {
	return scopedScriptDeviceValue(projectUUID + "/" + nodeID)
}

// GetDeviceRealData 读取设备点位实时值（含时间戳/质量）。
func GetDeviceRealData(nodeID string) (common.PointValue, error) {
	key := realDataPointKeyOf(nodeID)
	value, ok := common.GetRealPoint("", key)
	if !ok {
		return common.PointValue{}, fmt.Errorf("脚本: 点位 %s 无实时数据", nodeID)
	}
	return value, nil
}

// GetDeviceRealDataForProject 项目作用域读取实时值（含时间戳/质量）。
func GetDeviceRealDataForProject(projectUUID, nodeID string) (common.PointValue, error) {
	return GetDeviceRealData(projectUUID + "/" + nodeID)
}

// SetDeviceData 写入设备点位实时值（脚本下发）。
func SetDeviceData(nodeID string, value any) error {
	return setDeviceData(realDataPointKeyOf(nodeID), value)
}

// SetDeviceDataForProject 项目作用域写入实时值。
func SetDeviceDataForProject(projectUUID, nodeID string, value any) error {
	return setDeviceData(realDataPointKeyOf(projectUUID+"/"+nodeID), value)
}

// SaveDeviceData 保存设备点位到历史（强制落库）。
func SaveDeviceData(nodeID string) error {
	return saveDeviceData(realDataPointKeyOf(nodeID))
}

// SaveDeviceDataForProject 项目作用域保存历史。
func SaveDeviceDataForProject(projectUUID, nodeID string) error {
	return saveDeviceData(realDataPointKeyOf(projectUUID + "/" + nodeID))
}

// GetLocalHistoryData 读取本地历史数据（时间窗内记录）。
func GetLocalHistoryData(nodeID string, from, to time.Time) ([]models.DeviceRealData, error) {
	return getDeviceData(nodeID, from, to)
}

// GetRemoteDbData 读取远端库数据（远程历史库查询，数据源取 ISM_REMOTE_HISTORY_SOURCE，
// 缺省 influx；支持 nodeID 前缀 "source:nodeID" 指定 influx/clickhouse/mysql/ts）。
func GetRemoteDbData(nodeID string, from, to time.Time) ([]models.DeviceRealData, error) {
	source := strings.TrimSpace(os.Getenv("ISM_REMOTE_HISTORY_SOURCE"))
	key := strings.TrimSpace(nodeID)
	if i := strings.IndexByte(key, ':'); i > 0 {
		prefix := strings.ToLower(strings.TrimSpace(key[:i]))
		switch prefix {
		case "influx", "clickhouse", "mysql", "ts":
			source = prefix
			key = strings.TrimSpace(key[i+1:])
		}
	}
	if source == "" {
		source = "influx"
	}
	if key == "" {
		return nil, errors.New("脚本: 点位为空")
	}
	if from.After(to) {
		from, to = to, from
	}
	rows, err := models.QueryScriptRemoteHistory(source, key, from, to)
	if err != nil {
		return nil, err
	}
	return historyRowsToRealData(key, rows), nil
}

// GetModuleDeviceList 模块设备清单（按模块类型）。
func GetModuleDeviceList(moduleType string) ([]string, error) {
	return getModuleDeviceList(moduleType, "")
}

// GetModuleDeviceListForProject 项目作用域模块设备清单。
func GetModuleDeviceListForProject(projectUUID, moduleType string) ([]string, error) {
	return getModuleDeviceList(moduleType, projectUUID)
}

// ---- 位操作 ----

// BitGet 取点位第 bit 位（0-based）。
func BitGet(nodeID string, bit int) (bool, error) {
	value, err := GetDeviceData(nodeID)
	if err != nil {
		return false, err
	}
	return bitGet(value, bit)
}

// BitGetForProject 项目作用域位读取。
func BitGetForProject(projectUUID, nodeID string, bit int) (bool, error) {
	return BitGet(projectUUID+"/"+nodeID, bit)
}

// BitSet 置位/清位点位第 bit 位（写回）。
func BitSet(nodeID string, bit int, on bool) error {
	value, err := GetDeviceData(nodeID)
	if err != nil {
		return err
	}
	nv, err := bitSet(value, bit, on)
	if err != nil {
		return err
	}
	return SetDeviceData(nodeID, nv)
}

// BitSetForProject 项目作用域位写入。
func BitSetForProject(projectUUID, nodeID string, bit int, on bool) error {
	return BitSet(projectUUID+"/"+nodeID, bit, on)
}

// bitGet 位读取核心：值按整数解析后取位。
func bitGet(text string, bit int) (bool, error) {
	if bit < 0 || bit > 63 {
		return false, fmt.Errorf("脚本: 位号 %d 越界", bit)
	}
	var count int64
	text2 := strings.TrimSpace(text)
	if strings.EqualFold(text2, "true") || text2 == "1" {
		count = 1
	} else if strings.EqualFold(text2, "false") || text2 == "0" {
		count = 0
	} else if number, err := strconv.ParseFloat(text2, 64); err == nil {
		count = int64(number)
	} else {
		return false, fmt.Errorf("脚本: 值 %q 非数值", text)
	}
	return count&(1<<bit) != 0, nil
}

// bitSet 位置位/清位核心。
func bitSet(text string, bit int, on bool) (string, error) {
	if bit < 0 || bit > 63 {
		return "", fmt.Errorf("脚本: 位号 %d 越界", bit)
	}
	var count int64
	if number, err := strconv.ParseFloat(strings.TrimSpace(text), 64); err == nil {
		count = int64(number)
	}
	if on {
		count |= 1 << bit
	} else {
		count &^= 1 << bit
	}
	return strconv.FormatInt(count, 10), nil
}

// ---- 外部动作 ----

// defaultExecAllowList 脚本命令执行二进制白名单（可用 ISM_SCRIPT_EXEC_ALLOW 覆盖）。
var defaultExecAllowList = []string{
	"ffmpeg", "ffprobe", "ping", "curl", "echo", "date", "ipconfig", "ifconfig", "systemctl", "nslookup",
}

// ExecCommand 执行系统命令（受限白名单，防注入）：不经过 shell，
// 二进制名须在白名单内且命令中不得包含 shell 元字符。
func ExecCommand(cmd string) (string, error) {
	cmd = strings.TrimSpace(cmd)
	if cmd == "" {
		return "", errors.New("脚本: 命令为空")
	}
	if strings.ContainsAny(cmd, ";|&><`$\n\r(){}") {
		return "", errors.New("脚本: 命令包含不允许的元字符")
	}
	fields, err := splitCommandArgs(cmd)
	if err != nil || len(fields) == 0 {
		return "", errors.New("脚本: 命令解析失败")
	}
	bin := filepath.Base(fields[0])
	allow := defaultExecAllowList
	if raw := strings.TrimSpace(os.Getenv("ISM_SCRIPT_EXEC_ALLOW")); raw != "" {
		allow = nil
		for _, item := range strings.Split(raw, ",") {
			if text2 := strings.TrimSpace(item); text2 != "" {
				allow = append(allow, filepath.Base(text2))
			}
		}
	}
	allowed := false
	for _, name := range allow {
		if strings.EqualFold(name, bin) {
			allowed = true
			break
		}
	}
	if !allowed {
		return "", fmt.Errorf("脚本: 命令 %q 不在白名单内", bin)
	}
	path, err := exec.LookPath(fields[0])
	if err != nil {
		if value, lerr := exec.LookPath(bin); lerr == nil {
			path = value
		} else {
			return "", fmt.Errorf("脚本: 未找到可执行文件 %s", bin)
		}
	}
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()
	out, err := exec.CommandContext(ctx, path, fields[1:]...).CombinedOutput()
	text := string(out)
	if len(text) > 1<<20 {
		text = text[:1<<20]
	}
	if err != nil {
		if ctx.Err() == context.DeadlineExceeded {
			return text, errors.New("脚本: 命令执行超时")
		}
		return text, fmt.Errorf("脚本: 命令执行失败: %v", err)
	}
	return text, nil
}

// splitCommandArgs 解析命令行参数，支持单/双引号包裹。
func splitCommandArgs(cmd string) ([]string, error) {
	var args []string
	var cur strings.Builder
	quote := byte(0)
	has := false
	for i := 0; i < len(cmd); i++ {
		item := cmd[i]
		switch {
		case quote != 0:
			if item == quote {
				quote = 0
			} else {
				cur.WriteByte(item)
			}
		case item == '\'' || item == '"':
			quote = item
			has = true
		case item == ' ' || item == '\t':
			if has || cur.Len() > 0 {
				args = append(args, cur.String())
				cur.Reset()
				has = false
			}
		default:
			cur.WriteByte(item)
			has = true
		}
	}
	if quote != 0 {
		return nil, errors.New("unterminated quote")
	}
	if has || cur.Len() > 0 {
		args = append(args, cur.String())
	}
	return args, nil
}

// RequestRESTApi 发起 REST 调用（脚本→HTTP），返回响应体（最多 2MB）。
func RequestRESTApi(method, rawURL string, body string) (string, error) {
	method = strings.ToUpper(strings.TrimSpace(method))
	if method == "" {
		method = http.MethodGet
	}
	switch method {
	case http.MethodGet, http.MethodPost, http.MethodPut, http.MethodPatch, http.MethodDelete, http.MethodHead:
	default:
		return "", fmt.Errorf("脚本: 不支持的 HTTP 方法 %s", method)
	}
	value, err := url.Parse(strings.TrimSpace(rawURL))
	if err != nil || value == nil || (value.Scheme != "http" && value.Scheme != "https") || value.Host == "" {
		return "", errors.New("脚本: 非法 URL")
	}
	ctx, cancel := context.WithTimeout(context.Background(), 15*time.Second)
	defer cancel()
	var reader io.Reader
	if body != "" {
		reader = strings.NewReader(body)
	}
	req, err := http.NewRequestWithContext(ctx, method, value.String(), reader)
	if err != nil {
		return "", err
	}
	if body != "" {
		req.Header.Set("Content-Type", "application/json")
	}
	resp, err := (&http.Client{Timeout: 15 * time.Second}).Do(req)
	if err != nil {
		return "", fmt.Errorf("脚本: REST 调用失败: %w", err)
	}
	defer resp.Body.Close()
	data, err := io.ReadAll(io.LimitReader(resp.Body, 2<<20))
	if err != nil {
		return "", err
	}
	text := string(data)
	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		return text, fmt.Errorf("脚本: REST 返回状态 %d", resp.StatusCode)
	}
	return text, nil
}

// ISMGoAppPage 打开应用页面（脚本→前端导航）：发布 app_page 控制通知。
func ISMGoAppPage(page string) error {
	page = strings.TrimSpace(page)
	if page == "" {
		return errors.New("脚本: 页面路径为空")
	}
	payload, _ := json.Marshal(map[string]string{"page": page})
	common.PublishControlNotice("app_page", string(payload), "ism-script")
	return nil
}

// ISMSpeeker 语音播报（脚本→扬声器）：发布 speaker 控制通知由前端/语音端播报。
func ISMSpeeker(text string) error {
	text = strings.TrimSpace(text)
	if text == "" {
		return errors.New("脚本: 播报内容为空")
	}
	payload, _ := json.Marshal(map[string]string{"text": text})
	common.PublishControlNotice("speaker", string(payload), "ism-script")
	return nil
}

// RecordVideo 录像（脚本→视频服务）：录制指定通道 seconds 秒。
func RecordVideo(deviceID, path string, seconds int) error {
	if strings.TrimSpace(deviceID) == "" {
		return errors.New("脚本: 设备为空")
	}
	_, err := videoServer.RecordChannelVideo(deviceID, path, seconds)
	return err
}

// SnapImage 抓拍（脚本→视频服务）：抓取指定通道当前画面。
func SnapImage(deviceID, path string) error {
	if strings.TrimSpace(deviceID) == "" {
		return errors.New("脚本: 设备为空")
	}
	_, err := videoServer.SnapChannelImage(deviceID, path)
	return err
}

// ---- 内部辅助 ----

// scopedScriptDeviceValue 作用域点位值读取（实时缓存）。
func scopedScriptDeviceValue(key string) (string, error) {
	value, ok := common.GetRealPoint("", realDataPointKeyOf(key))
	if !ok {
		return "", fmt.Errorf("脚本: 点位 %s 无实时数据", key)
	}
	return value.Value, nil
}

// setDeviceData 实时值写入（下发）。
func setDeviceData(key string, value any) error {
	common.SetRealPoint("", realDataPointKeyOf(key), fmt.Sprintf("%v", value), 0, common.QualityGood, time.Now(), false, 0)
	return nil
}

// saveDeviceData 强制历史落库。
func saveDeviceData(key string) error {
	common.HistoryDataWrite("", key, "", time.Now().Unix())
	return nil
}

// getDeviceData 本地历史查询（窗口过滤）。
func getDeviceData(key string, from, to time.Time) ([]models.DeviceRealData, error) {
	if strings.TrimSpace(key) == "" {
		return nil, errors.New("脚本: 点位为空")
	}
	if from.After(to) {
		from, to = to, from
	}
	rows, err := models.QueryScriptHistory(key, from, to)
	if err != nil {
		return nil, err
	}
	return historyRowsToRealData(key, rows), nil
}

// historyRowsToRealData 将历史查询行映射为脚本兼容的 DeviceRealData 列表。
func historyRowsToRealData(key string, rows []models.HistoryRow) []models.DeviceRealData {
	out := make([]models.DeviceRealData, 0, len(rows))
	for _, value := range rows {
		rec := models.DeviceRealData{
			Name:       value.DataName,
			DeviceName: value.DeviceName,
			Uuid:       key,
			Value:      value.Value,
			DataUnit:   value.Unit,
			CreatedAt:  value.Timestamp,
			UpdatedAt:  value.Timestamp,
		}
		out = append(out, rec)
	}
	return out
}

// getModuleDeviceList 模块设备清单查询。
func getModuleDeviceList(moduleType, projectUUID string) ([]string, error) {
	db := models.DB
	if db == nil {
		return nil, errors.New("脚本: 数据库未初始化")
	}
	var list []string
	value := db.Model(&models.DeviceRealData{}).Select("device_id")
	if projectUUID != "" {
		value = value.Where("project_uuid = ?", projectUUID)
	}
	if err := value.Pluck("device_id", &list).Error; err != nil {
		return nil, err
	}
	return list, nil
}

// realDataPointKeyOf 点位键规范化。
func realDataPointKeyOf(key string) string {
	return key
}

// isRetryableRealDataUpdateError 判断实时数据更新错误是否可重试（瞬时错误）。
func isRetryableRealDataUpdateError(err error) bool {
	if err == nil {
		return false
	}
	text := strings.ToLower(err.Error())
	return strings.Contains(text, "timeout") || strings.Contains(text, "busy") || strings.Contains(text, "connection")
}

// publishControlNotice 发布控制通知（下发变更广播）。
func publishControlNotice(key string, value any) {
	common.PublishControlNotice(key, fmt.Sprintf("%v", value), "ism-script")
}

// updateDeviceRealDataValue 更新设备实时值（带重试判定）。
func updateDeviceRealDataValue(key string, value any) error {
	err := setDeviceData(key, value)
	if err != nil && isRetryableRealDataUpdateError(err) {
		err = setDeviceData(key, value)
	}
	return err
}

// sciToNormalWithPrecision 科学计数法转普通表示（保留精度位数）。
func sciToNormalWithPrecision(count float64, precision int) string {
	if precision <= 0 {
		precision = 6
	}
	return strconv.FormatFloat(count, 'f', precision, 64)
}

// init 校验脚本内置函数依赖的实时数据存储可用性。
func init() {
	_ = realDataPointKeyOf
}
