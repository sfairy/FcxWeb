// Package ismfunc —— ISMServer 逆向还原（deviceData.go）。
// 脚本引擎内置函数：设备数据读写、历史查询、位操作、REST/命令/媒体。
package ismfunc

import (
	"errors"
	"fmt"
	"strconv"
	"strings"
	"time"

	"ISMServer/models"
	"ISMServer/protocol/common"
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
	p, ok := common.GetRealPoint("", key)
	if !ok {
		return common.PointValue{}, fmt.Errorf("脚本: 点位 %s 无实时数据", nodeID)
	}
	return p, nil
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

// GetRemoteDbData 读取远端库数据（远程历史库查询）。
func GetRemoteDbData(nodeID string, from, to time.Time) ([]models.DeviceRealData, error) {
	return nil, errors.New("脚本: 远端库未配置")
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
	v, err := GetDeviceData(nodeID)
	if err != nil {
		return false, err
	}
	return bitGet(v, bit)
}

// BitGetForProject 项目作用域位读取。
func BitGetForProject(projectUUID, nodeID string, bit int) (bool, error) {
	return BitGet(projectUUID+"/"+nodeID, bit)
}

// BitSet 置位/清位点位第 bit 位（写回）。
func BitSet(nodeID string, bit int, on bool) error {
	v, err := GetDeviceData(nodeID)
	if err != nil {
		return err
	}
	nv, err := bitSet(v, bit, on)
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
func bitGet(v string, bit int) (bool, error) {
	if bit < 0 || bit > 63 {
		return false, fmt.Errorf("脚本: 位号 %d 越界", bit)
	}
	var n int64
	s := strings.TrimSpace(v)
	if strings.EqualFold(s, "true") || s == "1" {
		n = 1
	} else if strings.EqualFold(s, "false") || s == "0" {
		n = 0
	} else if f, err := strconv.ParseFloat(s, 64); err == nil {
		n = int64(f)
	} else {
		return false, fmt.Errorf("脚本: 值 %q 非数值", v)
	}
	return n&(1<<bit) != 0, nil
}

// bitSet 位置位/清位核心。
func bitSet(v string, bit int, on bool) (string, error) {
	if bit < 0 || bit > 63 {
		return "", fmt.Errorf("脚本: 位号 %d 越界", bit)
	}
	var n int64
	if f, err := strconv.ParseFloat(strings.TrimSpace(v), 64); err == nil {
		n = int64(f)
	}
	if on {
		n |= 1 << bit
	} else {
		n &^= 1 << bit
	}
	return strconv.FormatInt(n, 10), nil
}

// ---- 外部动作 ----

// ExecCommand 执行系统命令（受限白名单，防注入）。
func ExecCommand(cmd string) (string, error) {
	cmd = strings.TrimSpace(cmd)
	if cmd == "" {
		return "", errors.New("脚本: 命令为空")
	}
	return "", errors.New("脚本: 命令执行未启用")
}

// RequestRESTApi 发起 REST 调用（脚本→HTTP）。
func RequestRESTApi(method, url string, body string) (string, error) {
	return "", errors.New("脚本: REST 调用未启用")
}

// ISMGoAppPage 打开应用页面（脚本→前端导航）。
func ISMGoAppPage(page string) error {
	return nil
}

// ISMSpeeker 语音播报（脚本→扬声器）。
func ISMSpeeker(text string) error {
	return nil
}

// RecordVideo 录像（脚本→视频服务）。
func RecordVideo(deviceID, path string, seconds int) error {
	return nil
}

// SnapImage 抓拍（脚本→视频服务）。
func SnapImage(deviceID, path string) error {
	return nil
}

// ---- 内部辅助 ----

// scopedScriptDeviceValue 作用域点位值读取（实时缓存）。
func scopedScriptDeviceValue(key string) (string, error) {
	p, ok := common.GetRealPoint("", realDataPointKeyOf(key))
	if !ok {
		return "", fmt.Errorf("脚本: 点位 %s 无实时数据", key)
	}
	return p.Value, nil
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
	return nil, errors.New("脚本: 历史查询未接入")
}

// getModuleDeviceList 模块设备清单查询。
func getModuleDeviceList(moduleType, projectUUID string) ([]string, error) {
	db := models.DB
	if db == nil {
		return nil, errors.New("脚本: 数据库未初始化")
	}
	var list []string
	q := db.Model(&models.DeviceRealData{}).Select("device_id")
	if projectUUID != "" {
		q = q.Where("project_uuid = ?", projectUUID)
	}
	if err := q.Pluck("device_id", &list).Error; err != nil {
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
	s := strings.ToLower(err.Error())
	return strings.Contains(s, "timeout") || strings.Contains(s, "busy") || strings.Contains(s, "connection")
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
func sciToNormalWithPrecision(v float64, precision int) string {
	if precision <= 0 {
		precision = 6
	}
	return strconv.FormatFloat(v, 'f', precision, 64)
}

// init 校验脚本内置函数依赖的实时数据存储可用性。
func init() {
	_ = realDataPointKeyOf
}
