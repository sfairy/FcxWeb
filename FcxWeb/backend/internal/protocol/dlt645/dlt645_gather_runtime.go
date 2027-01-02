// Package dlt645 —— 采集运行时：TCP 服务端、设备点表加载与周期采集循环。
package dlt645

import (
	"fmt"
	"os"
	"strconv"
	"strings"
	"time"

	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol/common"
)

// defaultDLT645ListenAddr 返回 DL/T645 TCP 接入监听地址（环境变量覆盖）。
func defaultDLT645ListenAddr() string {
	if text := strings.TrimSpace(os.Getenv("DLT645_LISTEN")); text != "" {
		return text
	}
	return ":18802"
}

// dlt645GatherLoop 运行 DL/T645 采集主循环：拉起 TCP 服务端，周期采集设备点表。
func dlt645GatherLoop(ch chan struct{}) {
	defer func() {
		_ = recover()
		gatherMu.Lock()
		gatherRun = false
		gatherMu.Unlock()
	}()
	if err := Dlt645TcpServer(defaultDLT645ListenAddr()); err != nil && !strings.Contains(err.Error(), "already started") {
		dlt645RuntimeEvent("tcp-server", defaultDLT645ListenAddr(), err)
	}
	ctl := &DLT645Ctl{}
	_ = ctl.InitDeviceInfo()
	ticker := time.NewTicker(5 * time.Second)
	defer ticker.Stop()
	for {
		if isChanClose() {
			return
		}
		select {
		case <-ch:
			if isChanClose() {
				return
			}
			continue
		case <-ticker.C:
			dlt645PollOnce(ctl)
		}
	}
}

// dlt645PollOnce 从数据库加载设备与点表并执行一轮采集。
func dlt645PollOnce(ctl *DLT645Ctl) {
	if ctl == nil || models.DB == nil {
		return
	}
	var onceRows []*models.Dlt645DevicesDataModel
	if err := models.DB.Find(&onceRows).Error; err != nil || len(onceRows) == 0 {
		return
	}
	byMuid := map[string][]*models.Dlt645DevicesDataModel{}
	for _, onceRow := range onceRows {
		if onceRow == nil {
			continue
		}
		byMuid[onceRow.Muid] = append(byMuid[onceRow.Muid], onceRow)
	}
	for muid, points := range byMuid {
		var dev models.DevicesModel
		hasDev := models.DB.Where("uuid = ?", muid).First(&dev).Error == nil
		endpoint := ""
		if hasDev {
			endpoint = strings.TrimSpace(dev.Dlt645TcpClientIpaddress)
		}
		if endpoint == "" {
			continue
		}
		meterAddr := dlt645MeterAddress(&dev, muid)
		onceInfo := ctl.Devices[muid]
		if onceInfo == nil {
			onceInfo = &DLT645DeviceInfo{Name: muid, Addr: meterAddr, Group: muid}
			ctl.Devices[muid] = onceInfo
		}
		onceInfo.Addr = meterAddr
		onceInfo.Points = onceInfo.Points[:0]
		for _, currentOnceRow := range points {
			di, ok := parseDLT645DI(currentOnceRow.DataIdentification)
			if !ok {
				continue
			}
			scale := parseDLT645Scale(currentOnceRow.ConversionExpression)
			onceInfo.Points = append(onceInfo.Points, dlt645Point{DI: di, Key: currentOnceRow.Uuid, Scale: scale})
		}
		if len(onceInfo.Points) == 0 {
			continue
		}
		cl := &dlt645Client{Addr: meterAddr, Conn: endpoint}
		ctl.Clients[muid] = cl
		if err := ctl.GatherDlt645DeviceData(muid); err != nil {
			ctl.markOffline(muid)
			dlt645RuntimeEvent("gather", muid, err)
			continue
		}
		for _, onceValue := range onceInfo.Points {
			currentOnceValue, ok := loadDlt645Real(muid + "|" + onceValue.Key)
			if !ok {
				continue
			}
			ctl.RealData[muid+"|"+onceValue.Key] = currentOnceValue
			common.SetRealPoint(muid, onceValue.Key, strconv.FormatFloat(currentOnceValue, 'f', -1, 64), currentOnceValue, common.QualityGood, time.Now(), false, 0)
			if models.DB != nil {
				_ = models.DB.Model(&models.DeviceRealData{}).Where("uuid = ?", onceValue.Key).
					Updates(map[string]any{"value": strconv.FormatFloat(currentOnceValue, 'f', -1, 64), "updated_at": time.Now()}).Error
			}
		}
		_ = ctl.DealWithDLT645HistoryData(muid, "", time.Now(), 0)
	}
}

// dlt645MeterAddress 解析电表 12 位地址（优先设备配置/描述字段，其次 muid）。
func dlt645MeterAddress(dev *models.DevicesModel, fallback string) string {
	if dev != nil {
		for _, cand := range []string{dev.ConfigurationUid, dev.Described, dev.Name} {
			if isDLT645MeterAddr(cand) {
				return strings.TrimSpace(cand)
			}
		}
	}
	if isDLT645MeterAddr(fallback) {
		return strings.TrimSpace(fallback)
	}
	return "000000000001"
}

// isDLT645MeterAddr 判断字符串是否为 12 位十进制表号。
func isDLT645MeterAddr(text string) bool {
	text = strings.TrimSpace(text)
	if len(text) != 12 {
		return false
	}
	for i := 0; i < len(text); i++ {
		if text[i] < '0' || text[i] > '9' {
			return false
		}
	}
	return true
}

// parseDLT645DI 解析数据标识（支持 0x 前缀与十进制/十六进制字符串）。
func parseDLT645DI(text string) ([3]byte, bool) {
	var di [3]byte
	text = strings.TrimSpace(strings.ToLower(text))
	text = strings.TrimPrefix(text, "0x")
	if text == "" {
		return di, false
	}
	base := 16
	if strings.ContainsAny(text, "abcdef") {
		base = 16
	} else if len(text) <= 8 {
		// 通常为 6 位十六进制 DI（如 020101）
		base = 16
	}
	number, err := strconv.ParseUint(text, base, 32)
	if err != nil {
		numberValue, diError := strconv.ParseUint(text, 16, 32)
		if diError != nil {
			return di, false
		}
		number = numberValue
	}
	di = [3]byte{byte(number >> 16), byte(number >> 8), byte(number)}
	return di, true
}

// parseDLT645Scale 解析换算系数（空/非法返回 1）。
func parseDLT645Scale(expr string) float64 {
	text := strings.TrimSpace(expr)
	if text == "" {
		return 1
	}
	number, err := strconv.ParseFloat(strings.TrimSuffix(text, "%"), 64)
	if err != nil || number == 0 {
		return 1
	}
	return number
}

// dlt645AddrText 格式化地址用于错误日志。
func dlt645AddrText(addr [3]byte) string {
	return fmt.Sprintf("%02X%02X%02X", addr[0], addr[1], addr[2])
}
