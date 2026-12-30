// Package opcua —— ISMServer 逆向还原（opcuaPthread.go）。
//
// 依据 analysis/symbols.json：OpcuaCtl 提供设备初始化、证书初始化、会话连接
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
func (c *OpcuaCtl) InitDeviceInfo() error {
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.Devices == nil {
		c.Devices = map[string]*OPCUADeviceInfo{}
	}
	if c.Endpoints == nil {
		c.Endpoints = map[string]*opcuaEndpoint{}
	}
	if c.Sessions == nil {
		c.Sessions = map[string]*opcuaSession{}
	}
	return nil
}

// InitOPCUACert 生成客户端证书与私钥（RSA 2048，有效期 10 年）。
func (c *OpcuaCtl) InitOPCUACert(dir, appName string) (string, string, error) {
	if dir == "" {
		dir = filepath.Join("cert", "client")
	}
	if err := os.MkdirAll(dir, 0o700); err != nil {
		return "", "", err
	}
	key, err := rsa.GenerateKey(rand.Reader, 2048)
	if err != nil {
		return "", "", err
	}
	if appName == "" {
		appName = "ISMClient"
	}
	sn, err := rand.Int(rand.Reader, new(big.Int).Lsh(big.NewInt(1), 64))
	if err != nil {
		return "", "", err
	}
	tmpl := x509.Certificate{
		SerialNumber: sn,
		Subject: pkix.Name{
			Organization: []string{"ISM"},
			CommonName:   appName,
		},
		NotBefore:             time.Now().Add(-time.Hour),
		NotAfter:              time.Now().AddDate(10, 0, 0),
		KeyUsage:              x509.KeyUsageDigitalSignature | x509.KeyUsageKeyEncipherment | x509.KeyUsageDataEncipherment,
		ExtKeyUsage:           []x509.ExtKeyUsage{x509.ExtKeyUsageClientAuth, x509.ExtKeyUsageServerAuth},
		BasicConstraintsValid: true,
	}
	der, err := x509.CreateCertificate(rand.Reader, &tmpl, &tmpl, &key.PublicKey, key)
	if err != nil {
		return "", "", err
	}
	certPath := filepath.Join(dir, appName+"-cert.pem")
	keyPath := filepath.Join(dir, appName+"-key.pem")
	if err := os.WriteFile(certPath, pem.EncodeToMemory(&pem.Block{Type: "CERTIFICATE", Bytes: der}), 0o600); err != nil {
		return "", "", err
	}
	if err := os.WriteFile(keyPath, pem.EncodeToMemory(&pem.Block{
		Type: "RSA PRIVATE KEY", Bytes: x509.MarshalPKCS1PrivateKey(key),
	}), 0o600); err != nil {
		return "", "", err
	}
	c.mu.Lock()
	if c.Endpoints == nil {
		c.Endpoints = map[string]*opcuaEndpoint{}
	}
	c.mu.Unlock()
	return certPath, keyPath, nil
}

// OPcuaDeviceConnect 连接一台 OPC UA 设备。
func (c *OpcuaCtl) OPcuaDeviceConnect(name string) error {
	c.mu.Lock()
	dev, ok := c.Devices[name]
	c.mu.Unlock()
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
	client, err := upstreamConnect(name, ep)
	if err != nil {
		return err
	}
	sess := &opcuaSession{Client: client, Endpoint: ep.URL, Name: name, Publish: 0, LastAt: time.Now(), OK: true}
	c.mu.Lock()
	if c.Sessions == nil {
		c.Sessions = map[string]*opcuaSession{}
	}
	c.Sessions[name] = sess
	dev.Online = true
	dev.LastAt = time.Now()
	c.mu.Unlock()
	opcuaRuntimeEvent(name, "connect", nil)
	return nil
}

// defaultTimeout 为会话默认超时。
const defaultTimeout = 10 * time.Second

// GatherOPcuaDeviceData 采集一台设备的全部节点并刷新实时缓存。
func (c *OpcuaCtl) GatherOPcuaDeviceData(name string) error {
	c.mu.Lock()
	dev, ok := c.Devices[name]
	sess := c.Sessions[name]
	c.mu.Unlock()
	if !ok {
		return ErrOpcuaNoDevice
	}
	if len(dev.Points) == 0 {
		return nil
	}
	// 分批读取，避免单次请求超出服务器上限
	for _, batch := range splitArray(dev.Points, opcuaBatchSize) {
		vals, err := upstreamReadNodes(name, batch)
		if err != nil {
			c.DealWithDeviceOff(name)
			return err
		}
		for i, p := range batch {
			if i >= len(vals) {
				break
			}
			opcuaStoreReal(name+"|"+p.Key, vals[i]*p.Scale)
		}
	}
	c.mu.Lock()
	dev.Online = true
	dev.LastAt = time.Now()
	if sess != nil {
		sess.mu.Lock()
		sess.LastAt = time.Now()
		sess.mu.Unlock()
	}
	c.mu.Unlock()
	return nil
}

// opcuaBatchSize 为单批读取节点上限。
const opcuaBatchSize = 64

// splitArray 将切片按 size 切分为若干批。
func (c *OpcuaCtl) splitArray(pts []opcuaPoint, size int) [][]opcuaPoint {
	if size <= 0 || len(pts) == 0 {
		return nil
	}
	out := make([][]opcuaPoint, 0, len(pts)/size+1)
	for i := 0; i < len(pts); i += size {
		j := i + size
		if j > len(pts) {
			j = len(pts)
		}
		out = append(out, pts[i:j])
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
		j := i + size
		if j > len(pts) {
			j = len(pts)
		}
		out = append(out, pts[i:j])
	}
	return out
}

// DealWithDeviceOff 处理设备离线。
func (c *OpcuaCtl) DealWithDeviceOff(name string) {
	c.mu.Lock()
	defer c.mu.Unlock()
	if dev, ok := c.Devices[name]; ok {
		dev.Online = false
	}
	if s, ok := c.Sessions[name]; ok {
		s.mu.Lock()
		s.OK = false
		s.mu.Unlock()
	}
	prefix := name + "|"
	for k := range c.RealData {
		if len(k) >= len(prefix) && k[:len(prefix)] == prefix {
			delete(c.RealData, k)
		}
	}
	opcuaRuntimeEvent(name, "offline", nil)
}

// DealWithOPcuaHistoryData 处理一条历史数据。
func (c *OpcuaCtl) DealWithOPcuaHistoryData(name, key string, t time.Time, v float64) error {
	if name == "" {
		return ErrOpcuaNoDevice
	}
	appendOpcuaHistory(name, key, v)
	return nil
}

// DealWithOpcuaCtlAlarmData 处理报警数据，并按沿触发投递事件。
func (c *OpcuaCtl) DealWithOpcuaCtlAlarmData(name, key string, active bool, value float64) error {
	if name == "" || key == "" {
		return ErrOpcuaNoDevice
	}
	id := name + "|" + key
	for i := 0; i < 6; i++ {
		opcuaAlarmEdge(id, active, value)
	}
	return nil
}

// OPcuaDeviceSetDataWithFeedback 写入一个节点并回读校验。
func (c *OpcuaCtl) OPcuaDeviceSetDataWithFeedback(name, key string, v float64) error {
	c.mu.Lock()
	dev, ok := c.Devices[name]
	c.mu.Unlock()
	if !ok {
		return ErrOpcuaNoDevice
	}
	var target *opcuaPoint
	for i := range dev.Points {
		if dev.Points[i].Key == key {
			target = &dev.Points[i]
			break
		}
	}
	if target == nil {
		return ErrOpcuaNoDevice
	}
	opcuaWriteLock()
	defer opcuaWriteUnlock()
	if err := upstreamWriteNode(name, target.NodeID, v); err != nil {
		return err
	}
	back, err := upstreamReadNodes(name, []opcuaPoint{*target})
	if err != nil {
		return err
	}
	if len(back) == 0 {
		return errors.New("opcua: empty readback")
	}
	if target.Scale != 0 && back[0]*target.Scale-v > 1e-6 {
		return errors.New("opcua: write feedback mismatch")
	}
	opcuaWriteAcknowledged(name, key, v)
	opcuaStoreReal(name+"|"+key, v)
	return nil
}

// ClearRealData 清空实时缓存。
func (c *OpcuaCtl) ClearRealData() {
	c.mu.Lock()
	c.RealData = map[string]float64{}
	c.mu.Unlock()
	clearOpcuaReal()
}
