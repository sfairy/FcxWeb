// Package opcua —— FcxWeb 逆向还原（opcuaPthRead.go）。
//
// 依据 legacy/analysis/symbols.json：OpcuaCtl 提供设备初始化、证书初始化、会话连接
// （ApplicationURI / SecurityFromEndpoint / AuthUsername|Certificate|Anonymous /
// RequestTimeout / SessionTimeout / DialTimeout / SessionName）、点表采集与
// 报警/历史数据处理；OPcuaDeviceSetDataWithFeedback 复用同一会话选项集合。
package opcua

import (
	"crypto/rand"
	"crypto/rsa"
	"crypto/x509"
	"crypto/x509/pkix"
	"encoding/pem"
	"errors"
	"math/big"
	"os"
	"path/filepath"
	"sync"

	gopcua "github.com/gopcua/opcua"
	"time"
)

// OpcuaCtl 为 OPC UA 协议控制器。
type OpcuaCtl struct {
	mu        sync.Mutex
	Devices   map[string]*OPCUADeviceInfo
	RealData  map[string]float64
	Sessions  map[string]*opcuaSession
	Endpoints map[string]*opcuaEndpoint
}

// OPCUADeviceInfo 为一个 OPC UA 设备（服务器）信息。
type OPCUADeviceInfo struct {
	Name     string
	URL      string
	User     string
	Password string
	Policy   string
	Mode     byte
	Group    string
	Points   []opcuaPoint
	LastAt   time.Time
	Online   bool
}

// opcuaEndpoint 为一个会话端点配置。
type opcuaEndpoint struct {
	URL            string
	SecurityMode   byte
	SecurityPolicy string
	User           string
	Password       string
	ApplicationURI string
	CertDir        string
	Timeout        time.Duration
}

// opcuaPoint 为一个节点。
type opcuaPoint struct {
	NodeID string
	Key    string
	Scale  float64
	Type   byte
}

// opcuaSession 为一条已建立的会话。
type opcuaSession struct {
	mu       sync.Mutex
	Client   *gopcua.Client
	Endpoint string
	Name     string
	Publish  int
	LastAt   time.Time
	OK       bool
}

// 安全模式与策略
const (
	secModeNone    byte = 0
	secModeSign    byte = 1
	secModeSignEnc byte = 3
)

// ErrOpcuaNoDevice 表示未找到设备。
var ErrOpcuaNoDevice = errors.New("opcua: device not found")

// InitDeviceInfo 装载 OPC UA 设备与点表。
func (opcuaCtl *OpcuaCtl) InitDeviceInfo() error {
	opcuaCtl.mu.Lock()
	defer opcuaCtl.mu.Unlock()
	if opcuaCtl.Devices == nil {
		opcuaCtl.Devices = map[string]*OPCUADeviceInfo{}
	}
	if opcuaCtl.Endpoints == nil {
		opcuaCtl.Endpoints = map[string]*opcuaEndpoint{}
	}
	if opcuaCtl.Sessions == nil {
		opcuaCtl.Sessions = map[string]*opcuaSession{}
	}
	return nil
}

// InitOPCUACert 生成客户端证书与私钥（RSA 2048，有效期 10 年）。
func (opcuaCtl *OpcuaCtl) InitOPCUACert(dir, appName string) (string, string, error) {
	if dir == "" {
		dir = filepath.Join("cert", "client")
	}
	if err := os.MkdirAll(dir, 0o700); err != nil {
		return "", "", err
	}
	certKey, err := rsa.GenerateKey(rand.Reader, 2048)
	if err != nil {
		return "", "", err
	}
	if appName == "" {
		appName = "FcxWebClient"
	}
	sn, err := rand.Int(rand.Reader, new(big.Int).Lsh(big.NewInt(1), 64))
	if err != nil {
		return "", "", err
	}
	tmpl := x509.Certificate{
		SerialNumber: sn,
		Subject: pkix.Name{
			Organization: []string{"FcxWeb"},
			CommonName:   appName,
		},
		NotBefore:             time.Now().Add(-time.Hour),
		NotAfter:              time.Now().AddDate(10, 0, 0),
		KeyUsage:              x509.KeyUsageDigitalSignature | x509.KeyUsageKeyEncipherment | x509.KeyUsageDataEncipherment,
		ExtKeyUsage:           []x509.ExtKeyUsage{x509.ExtKeyUsageClientAuth, x509.ExtKeyUsageServerAuth},
		BasicConstraintsValid: true,
	}
	der, err := x509.CreateCertificate(rand.Reader, &tmpl, &tmpl, &certKey.PublicKey, certKey)
	if err != nil {
		return "", "", err
	}
	certPath := filepath.Join(dir, appName+"-cert.pem")
	keyPath := filepath.Join(dir, appName+"-key.pem")
	if err := os.WriteFile(certPath, pem.EncodeToMemory(&pem.Block{Type: "CERTIFICATE", Bytes: der}), 0o600); err != nil {
		return "", "", err
	}
	if err := os.WriteFile(keyPath, pem.EncodeToMemory(&pem.Block{
		Type: "RSA PRIVATE KEY", Bytes: x509.MarshalPKCS1PrivateKey(certKey),
	}), 0o600); err != nil {
		return "", "", err
	}
	opcuaCtl.mu.Lock()
	if opcuaCtl.Endpoints == nil {
		opcuaCtl.Endpoints = map[string]*opcuaEndpoint{}
	}
	opcuaCtl.mu.Unlock()
	return certPath, keyPath, nil
}

// OPcuaDeviceConnect 连接一台 OPC UA 设备。
func (opcuaCtl *OpcuaCtl) OPcuaDeviceConnect(itemName string) error {
	opcuaCtl.mu.Lock()
	dev, ok := opcuaCtl.Devices[itemName]
	opcuaCtl.mu.Unlock()
	if !ok {
		return ErrOpcuaNoDevice
	}
	ep := &opcuaEndpoint{
		URL:            dev.URL,
		SecurityPolicy: dev.Policy,
		User:           dev.User,
		Password:       dev.Password,
		SecurityMode:   dev.Mode,
		Timeout:        defaultTimeout,
	}
	if err := validateEndpointConfig(ep); err != nil {
		return err
	}
	client, err := upstreamConnect(itemName, ep)
	if err != nil {
		return err
	}
	sess := &opcuaSession{Client: client, Endpoint: ep.URL, Name: itemName, Publish: 0, LastAt: time.Now(), OK: true}
	opcuaCtl.mu.Lock()
	if opcuaCtl.Sessions == nil {
		opcuaCtl.Sessions = map[string]*opcuaSession{}
	}
	opcuaCtl.Sessions[itemName] = sess
	dev.Online = true
	dev.LastAt = time.Now()
	opcuaCtl.mu.Unlock()
	opcuaRuntimeEvent(itemName, "connect", nil)
	return nil
}

// defaultTimeout 为会话默认超时。
const defaultTimeout = 10 * time.Second

// GatherOPcuaDeviceData 采集一台设备的全部节点并刷新实时缓存。
func (opcuaCtl *OpcuaCtl) GatherOPcuaDeviceData(itemName string) error {
	opcuaCtl.mu.Lock()
	dev, ok := opcuaCtl.Devices[itemName]
	sess := opcuaCtl.Sessions[itemName]
	opcuaCtl.mu.Unlock()
	if !ok {
		return ErrOpcuaNoDevice
	}
	if len(dev.Points) == 0 {
		return nil
	}
	// 分批读取，避免单次请求超出服务器上限
	for _, batch := range splitArray(dev.Points, opcuaBatchSize) {
		vals, err := upstreamReadNodes(itemName, batch)
		if err != nil {
			opcuaCtl.DealWithDeviceOff(itemName)
			return err
		}
		for i, deviceValue := range batch {
			if i >= len(vals) {
				break
			}
			opcuaStoreReal(itemName+"|"+deviceValue.Key, vals[i]*deviceValue.Scale)
		}
	}
	opcuaCtl.mu.Lock()
	dev.Online = true
	dev.LastAt = time.Now()
	if sess != nil {
		sess.mu.Lock()
		sess.LastAt = time.Now()
		sess.mu.Unlock()
	}
	opcuaCtl.mu.Unlock()
	return nil
}

// opcuaBatchSize 为单批读取节点上限。
const opcuaBatchSize = 64

// splitArray 将切片按 size 切分为若干批。
func (opcuaCtl *OpcuaCtl) splitArray(pts []opcuaPoint, size int) [][]opcuaPoint {
	if size <= 0 || len(pts) == 0 {
		return nil
	}
	out := make([][]opcuaPoint, 0, len(pts)/size+1)
	for i := 0; i < len(pts); i += size {
		arrayValue := i + size
		if arrayValue > len(pts) {
			arrayValue = len(pts)
		}
		out = append(out, pts[i:arrayValue])
	}
	return out
}

// splitArray 将点位切片按 size 切分为若干批。
func splitArray(pts []opcuaPoint, size int) [][]opcuaPoint {
	if size <= 0 || len(pts) == 0 {
		return [][]opcuaPoint{pts}
	}
	out := make([][]opcuaPoint, 0, len(pts)/size+1)
	for i := 0; i < len(pts); i += size {
		arrayValue := i + size
		if arrayValue > len(pts) {
			arrayValue = len(pts)
		}
		out = append(out, pts[i:arrayValue])
	}
	return out
}

// DealWithDeviceOff 处理设备离线。
func (opcuaCtl *OpcuaCtl) DealWithDeviceOff(itemName string) {
	opcuaCtl.mu.Lock()
	defer opcuaCtl.mu.Unlock()
	if dev, ok := opcuaCtl.Devices[itemName]; ok {
		dev.Online = false
	}
	if offItem, ok := opcuaCtl.Sessions[itemName]; ok {
		offItem.mu.Lock()
		offItem.OK = false
		offItem.mu.Unlock()
	}
	prefix := itemName + "|"
	for offKey := range opcuaCtl.RealData {
		if len(offKey) >= len(prefix) && offKey[:len(prefix)] == prefix {
			delete(opcuaCtl.RealData, offKey)
		}
	}
	opcuaRuntimeEvent(itemName, "offline", nil)
}

// DealWithOPcuaHistoryData 处理一条历史数据。
func (opcuaCtl *OpcuaCtl) DealWithOPcuaHistoryData(itemName, lookupKey string, timestamp time.Time, count float64) error {
	if itemName == "" {
		return ErrOpcuaNoDevice
	}
	appendOpcuaHistory(itemName, lookupKey, count)
	return nil
}

// DealWithOpcuaCtlAlarmData 处理报警数据，并按沿触发投递事件。
func (opcuaCtl *OpcuaCtl) DealWithOpcuaCtlAlarmData(itemName, lookupKey string, active bool, numericValue float64) error {
	if itemName == "" || lookupKey == "" {
		return ErrOpcuaNoDevice
	}
	alarmID := itemName + "|" + lookupKey
	for i := 0; i < 6; i++ {
		opcuaAlarmEdge(alarmID, active, numericValue)
	}
	return nil
}

// OPcuaDeviceSetDataWithFeedback 写入一个节点并回读校验。
func (opcuaCtl *OpcuaCtl) OPcuaDeviceSetDataWithFeedback(itemName, lookupKey string, count float64) error {
	opcuaCtl.mu.Lock()
	dev, ok := opcuaCtl.Devices[itemName]
	opcuaCtl.mu.Unlock()
	if !ok {
		return ErrOpcuaNoDevice
	}
	var target *opcuaPoint
	for i := range dev.Points {
		if dev.Points[i].Key == lookupKey {
			target = &dev.Points[i]
			break
		}
	}
	if target == nil {
		return ErrOpcuaNoDevice
	}
	opcuaWriteLock()
	defer opcuaWriteUnlock()
	if err := upstreamWriteNode(itemName, target.NodeID, count); err != nil {
		return err
	}
	back, err := upstreamReadNodes(itemName, []opcuaPoint{*target})
	if err != nil {
		return err
	}
	if len(back) == 0 {
		return errors.New("opcua: empty readback")
	}
	if target.Scale != 0 && back[0]*target.Scale-count > 1e-6 {
		return errors.New("opcua: write feedback mismatch")
	}
	opcuaWriteAcknowledged(itemName, lookupKey, count)
	opcuaStoreReal(itemName+"|"+lookupKey, count)
	return nil
}

// ClearRealData 清空实时缓存。
func (opcuaCtl *OpcuaCtl) ClearRealData() {
	opcuaCtl.mu.Lock()
	opcuaCtl.RealData = map[string]float64{}
	opcuaCtl.mu.Unlock()
	clearOpcuaReal()
}
