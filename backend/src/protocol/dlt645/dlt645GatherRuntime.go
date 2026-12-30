// Package dlt645 —— 采集运行时：TCP 服务端、设备点表加载与周期采集循环。
package dlt645

import (
	"fmt"
	"os"
	"strconv"
	"strings"
	"time"

	"ISMServer/models"
	"ISMServer/protocol/common"
)

// defaultDLT645ListenAddr 返回 DL/T645 TCP 接入监听地址（环境变量覆盖）。
func defaultDLT645ListenAddr() string {
	if a := strings.TrimSpace(os.Getenv("DLT645_LISTEN")); a != "" {
		return a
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
		select {
		case <-ch:
			return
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
	var rows []*models.Dlt645DevicesDataModel
	if err := models.DB.Find(&rows).Error; err != nil || len(rows) == 0 {
		return
	}
	byMuid := map[string][]*models.Dlt645DevicesDataModel{}
	for _, row := range rows {
		if row == nil {
			continue
		}
		byMuid[row.Muid] = append(byMuid[row.Muid], row)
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
		info := ctl.Devices[muid]
		if info == nil {
			info = &DLT645DeviceInfo{Name: muid, Addr: meterAddr, Group: muid}
			ctl.Devices[muid] = info
		}
		info.Addr = meterAddr
		info.Points = info.Points[:0]
		for _, row := range points {
			di, ok := parseDLT645DI(row.DataIdentification)
			if !ok {
				continue
			}
			scale := parseDLT645Scale(row.ConversionExpression)
			info.Points = append(info.Points, dlt645Point{DI: di, Key: row.Uuid, Scale: scale})
		}
		if len(info.Points) == 0 {
			continue
		}
		cl := &dlt645Client{Addr: meterAddr, Conn: endpoint}
		ctl.Clients[muid] = cl
		if err := ctl.GatherDlt645DeviceData(muid); err != nil {
			ctl.markOffline(muid)
			dlt645RuntimeEvent("gather", muid, err)
			continue
		}
		for _, p := range info.Points {
			v, ok := loadDlt645Real(muid + "|" + p.Key)
			if !ok {
				continue
			}
			ctl.RealData[muid+"|"+p.Key] = v
			common.SetRealPoint(muid, p.Key, strconv.FormatFloat(v, 'f', -1, 64), v, common.QualityGood, time.Now(), false, 0)
			if models.DB != nil {
				_ = models.DB.Model(&models.DeviceRealData{}).Where("uuid = ?", p.Key).
					Updates(map[string]any{"value": strconv.FormatFloat(v, 'f', -1, 64), "updated_at": time.Now()}).Error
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
func isDLT645MeterAddr(s string) bool {
	s = strings.TrimSpace(s)
	if len(s) != 12 {
		return false
	}
	for i := 0; i < len(s); i++ {
		if s[i] < '0' || s[i] > '9' {
			return false
		}
	}
	return true
}

// parseDLT645DI 解析数据标识（支持 0x 前缀与十进制/十六进制字符串）。
func parseDLT645DI(s string) ([3]byte, bool) {
	var di [3]byte
	s = strings.TrimSpace(strings.ToLower(s))
	s = strings.TrimPrefix(s, "0x")
	if s == "" {
		return di, false
	}
	base := 16
	if strings.ContainsAny(s, "abcdef") {
		base = 16
	} else if len(s) <= 8 {
		// 通常为 6 位十六进制 DI（如 020101）
		base = 16
	}
	n, err := strconv.ParseUint(s, base, 32)
	if err != nil {
		n2, err2 := strconv.ParseUint(s, 16, 32)
		if err2 != nil {
			return di, false
		}
		n = n2
	}
	di = [3]byte{byte(n >> 16), byte(n >> 8), byte(n)}
	return di, true
}

// parseDLT645Scale 解析换算系数（空/非法返回 1）。
func parseDLT645Scale(expr string) float64 {
	e := strings.TrimSpace(expr)
	if e == "" {
		return 1
	}
	f, err := strconv.ParseFloat(strings.TrimSuffix(e, "%"), 64)
	if err != nil || f == 0 {
		return 1
	}
	return f
}

// dlt645AddrText 格式化地址用于错误日志。
func dlt645AddrText(addr [3]byte) string {
	return fmt.Sprintf("%02X%02X%02X", addr[0], addr[1], addr[2])
}
