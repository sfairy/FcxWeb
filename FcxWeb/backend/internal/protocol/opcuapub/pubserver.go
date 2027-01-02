// Package opcuapub —— OPC UA 发布服务端真实监听与地址空间装配。
package opcuapub

import (
	"crypto/rand"
	"crypto/rsa"
	"crypto/x509"
	"crypto/x509/pkix"
	"encoding/pem"
	"fmt"
	"log"
	"math/big"
	"net"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"sync"
	"time"

	"fcxweb/backend/internal/config"
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol/common"

	"github.com/awcullen/opcua/server"
	"github.com/awcullen/opcua/ua"
)

var (
	opcRuntimeMu     sync.Mutex
	opcSrv           *server.Server
	opcStarted       bool
	opcStopCh        = make(chan struct{})
	opcVarNodes      = map[string]*server.VariableNode{}
	opcRootNodeID    = ua.NewNodeIDString(2, "FCXWEB_OPCUA_PUBLISH_ROOT")
	opcPublishedMu   sync.RWMutex
	opcPublishedDesc = ua.LocalizedText{Text: "FcxWeb OPC UA publish root", Locale: "en"}
)

// StopServer 关闭 OPC UA 发布服务端（供协议关闭或测试调用）。
func StopServer() {
	opcRuntimeMu.Lock()
	if !opcStarted {
		opcRuntimeMu.Unlock()
		return
	}
	opcStarted = false
	srv := opcSrv
	opcSrv = nil
	select {
	case <-opcStopCh:
	default:
		close(opcStopCh)
	}
	opcStopCh = make(chan struct{})
	opcRuntimeMu.Unlock()
	if srv != nil {
		_ = srv.Close()
	}
}

// startOpcuaServer 按 conf/opcuaserver.conf 启动真实 OPC UA TCP 服务。
func startOpcuaServer() {
	opcRuntimeMu.Lock()
	if opcStarted {
		opcRuntimeMu.Unlock()
		return
	}
	opcStarted = true
	opcRuntimeMu.Unlock()
	markStopped := func() {
		opcRuntimeMu.Lock()
		opcStarted = false
		opcRuntimeMu.Unlock()
	}

	cfg, err := config.OpcuaServer()
	if err != nil {
		log.Printf("[opcuapub] config load failed: %v", err)
		markStopped()
		return
	}
	if !cfg.PublishEnable {
		log.Printf("[opcuapub] publish disabled by conf/opcuaserver.conf")
		markStopped()
		return
	}
	host := strings.TrimSpace(cfg.Host)
	if host == "" {
		host = "127.0.0.1"
	}
	port := cfg.Port
	if port <= 0 {
		port = 4841
	}
	endpointURL := fmt.Sprintf("opc.tcp://%s:%d", host, port)

	certPath, keyPath, err := ensureOpcuaCert(cfg)
	if err != nil {
		log.Printf("[opcuapub] certificate prepare failed: %v", err)
		markStopped()
		return
	}
	productName := cfg.ProductName
	if productName == "" {
		productName = "FcxWeb OPC UA Publisher"
	}
	productURI := cfg.ProductUri
	if productURI == "" {
		productURI = "https://www.fcxweb.com"
	}
	appURI := productURI
	if appURI == "" {
		appURI = "urn:fcxweb:opcuapub"
	}

	desc := ua.ApplicationDescription{
		ApplicationURI: appURI,
		ProductURI:     productURI,
		ApplicationName: ua.LocalizedText{
			Text:   productName,
			Locale: "en",
		},
		ApplicationType: ua.ApplicationTypeServer,
		DiscoveryURLs:   []string{endpointURL},
	}
	opts := []server.Option{
		server.WithBuildInfo(ua.BuildInfo{
			ProductURI:       productURI,
			ManufacturerName: cfg.ManufacturerName,
			ProductName:      productName,
			SoftwareVersion:  "1.0.0",
		}),
		server.WithSecurityPolicyNone(),
		server.WithInsecureSkipVerify(),
	}
	if cfg.ServerDiagnostics {
		opts = append(opts, server.WithServerDiagnostics())
	}
	if cfg.AllowAnonymous {
		opts = append(opts, server.WithAnonymousIdentity())
	}
	if cfg.AllowUsername && cfg.Username != "" {
		user := cfg.Username
		pass := cfg.Password
		opts = append(opts, server.WithAuthenticateUserNameIdentityFunc(func(userIdentity ua.UserNameIdentity, applicationURI string, endpointURL string) error {
			if userIdentity.UserName == user && userIdentity.Password == pass {
				return nil
			}
			return ua.BadUserAccessDenied
		}))
	}
	srv, err := server.New(desc, certPath, keyPath, endpointURL, opts...)
	if err != nil {
		log.Printf("[opcuapub] build server failed: %v endpoint=%s", err, endpointURL)
		markStopped()
		return
	}
	if err := buildAndRegisterAddressSpace(srv); err != nil {
		log.Printf("[opcuapub] build address space failed: %v", err)
	}
	opcRuntimeMu.Lock()
	opcSrv = srv
	stopCh := opcStopCh
	opcRuntimeMu.Unlock()

	go func() {
		log.Printf("OPC UA publish server listening on %s", endpointURL)
		if err := srv.ListenAndServe(); err != nil && err != ua.BadServerHalted {
			log.Printf("[opcuapub] serve error: %v", err)
		}
	}()
	go opcuaRefreshLoop(srv, stopCh)
}

// ensureOpcuaCert 解析可用证书，缺失时生成自签名 RSA 证书。
func ensureOpcuaCert(cfg config.OpcuaServerConfig) (string, string, error) {
	cands := [][2]string{
		{cfg.Cert, cfg.Key},
		{"data/cert/opcuapub_server.pem", "data/cert/opcuapub_server.key"},
		{"cert/opcuapub_server.pem", "cert/opcuapub_server.key"},
		{"conf/opcuapub_server.pem", "conf/opcuapub_server.key"},
	}
	for _, pair := range cands {
		if pair[0] != "" && pair[1] != "" && fileExists(pair[0]) && fileExists(pair[1]) {
			return pair[0], pair[1], nil
		}
	}
	dir := "data/cert"
	_ = os.MkdirAll(dir, 0o755)
	certPath := filepath.Join(dir, "opcuapub_server.pem")
	keyPath := filepath.Join(dir, "opcuapub_server.key")
	if fileExists(certPath) && fileExists(keyPath) {
		return certPath, keyPath, nil
	}
	if err := generateSelfSignedCert(certPath, keyPath); err != nil {
		return "", "", err
	}
	return certPath, keyPath, nil
}

// generateSelfSignedCert 生成 RSA 2048 自签名服务端证书。
func generateSelfSignedCert(certPath, keyPath string) error {
	certKey, err := rsa.GenerateKey(rand.Reader, 2048)
	if err != nil {
		return err
	}
	serial, _ := rand.Int(rand.Reader, new(big.Int).Lsh(big.NewInt(1), 128))
	tmpl := &x509.Certificate{
		SerialNumber: serial,
		Subject: pkix.Name{
			CommonName:   "FcxWeb OPC UA Publisher",
			Organization: []string{"FcxWeb"},
		},
		NotBefore:             time.Now().Add(-time.Hour),
		NotAfter:              time.Now().Add(10 * 365 * 24 * time.Hour),
		KeyUsage:              x509.KeyUsageDigitalSignature | x509.KeyUsageKeyEncipherment | x509.KeyUsageCertSign,
		ExtKeyUsage:           []x509.ExtKeyUsage{x509.ExtKeyUsageServerAuth},
		BasicConstraintsValid: true,
		IsCA:                  true,
		DNSNames:              []string{"localhost"},
		IPAddresses:           []net.IP{net.ParseIP("127.0.0.1").To4()},
	}
	der, err := x509.CreateCertificate(rand.Reader, tmpl, tmpl, &certKey.PublicKey, certKey)
	if err != nil {
		return err
	}
	if err := os.WriteFile(certPath, pem.EncodeToMemory(&pem.Block{Type: "CERTIFICATE", Bytes: der}), 0o644); err != nil {
		return err
	}
	keyBytes := x509.MarshalPKCS1PrivateKey(certKey)
	return os.WriteFile(keyPath, pem.EncodeToMemory(&pem.Block{Type: "RSA PRIVATE KEY", Bytes: keyBytes}), 0o600)
}

// opcAddressRow 从 device_real_data/devices_model 读取的发布条目。
type opcAddressRow struct {
	Uuid          string
	ModelDataUuid string
	Muid          string
	DeviceUuid    string
	Name          string
	DeviceName    string
	Value         string
	Type          int
	Auth          int
}

// buildAndRegisterAddressSpace 读取实时点表并注册到 OPC UA 地址空间。
func buildAndRegisterAddressSpace(srv *server.Server) error {
	if srv == nil {
		return fmt.Errorf("nil server")
	}
	ns := srv.NamespaceManager().Add("urn:fcxweb:opcuapub")
	if ns == 0 {
		ns = 2
	}
	rootID := ua.NewNodeIDString(ns, "FCXWEB_OPCUA_PUBLISH_ROOT")
	rootNode := server.NewObjectNode(
		srv,
		rootID,
		ua.QualifiedName{NamespaceIndex: ns, Name: "FCXWEB_OPCUA_PUBLISH_ROOT"},
		opcPublishedDesc,
		ua.LocalizedText{Text: "FcxWeb OPC UA publish root", Locale: "en"},
		nil,
		[]ua.Reference{ua.NewReference(ua.ReferenceTypeIDOrganizes, true, ua.NewExpandedNodeID(ua.ObjectIDObjectsFolder))},
		0,
	)
	if err := srv.NamespaceManager().AddNodes(rootNode); err != nil {
		return err
	}
	spaceRows := loadOpcAddressRows()
	now := time.Now()
	spaceList := make([]publishedItem, 0, len(spaceRows))
	var nodes []server.Node
	opcPublishedMu.Lock()
	for i := range spaceRows {
		spaceRow := spaceRows[i]
		base := strings.TrimSpace(spaceRow.Name)
		if base == "" {
			base = strings.TrimSpace(spaceRow.ModelDataUuid)
		}
		if base == "" {
			base = strings.TrimSpace(spaceRow.Uuid)
		}
		if base == "" {
			base = fmt.Sprintf("point_%d", i)
		}
		devName := strings.TrimSpace(spaceRow.DeviceName)
		spaceKey := base
		if devName != "" {
			spaceKey = devName + "_" + base
		}
		safe := sanitizeName(spaceKey)
		if safe == "" {
			safe = "point"
		}
		nodeKey := safe
		if _, exists := publishedTree[nodeKey]; exists {
			nodeKey = safe + "_" + strconv.Itoa(i)
		}
		nodeID := fmt.Sprintf("ns=%d;s=%s", ns, nodeKey)
		spaceValue, dt := opcuaValueAndType(spaceRow.Value)
		spaceItem := publishedItem{Name: nodeKey, NodeID: nodeKey, DataType: dt}
		spaceList = append(spaceList, spaceItem)
		pn := &publishNode{nodeName: nodeKey, nodeID: nodeKey, sourceKey: spaceRow.ModelDataUuid, dataType: dt, nodeValue: spaceValue, ts: now}
		if pn.sourceKey == "" {
			pn.sourceKey = spaceRow.Uuid
		}
		publishedTree[nodeKey] = pn
		dataTypeID := opcuaDataTypeNodeID(dt)
		currentSpaceValue := ua.NewDataValue(spaceValue, ua.Good, now, 0, now, 0)
		refs := []ua.Reference{ua.NewReference(ua.ReferenceTypeIDOrganizes, true, ua.NewExpandedNodeID(rootID))}
		vn := server.NewVariableNode(
			srv,
			ua.NewNodeIDString(ns, nodeKey),
			ua.QualifiedName{NamespaceIndex: ns, Name: nodeKey},
			ua.LocalizedText{Text: nodeKey, Locale: "en"},
			ua.LocalizedText{Text: base, Locale: "en"},
			nil,
			refs,
			currentSpaceValue,
			dataTypeID,
			-1,
			nil,
			publishedAccessLevel(dt),
			0,
			false,
			nil,
		)
		pnRef := pn
		vn.SetReadValueHandler(func(session *server.Session, req ua.ReadValueID) ua.DataValue {
			previousSpaceValue := pnRef.readCurrentValue()
			currentNow := time.Now()
			return ua.NewDataValue(previousSpaceValue, ua.Good, currentNow, 0, currentNow, 0)
		})
		vn.SetWriteValueHandler(func(session *server.Session, req ua.WriteValue) (ua.DataValue, ua.StatusCode) {
			if err := writePublishedNodeValue(pnRef, req.Value.Value); err != nil {
				return ua.NilDataValue, ua.BadNotWritable
			}
			if err := updateRealValueBySource(pnRef, req.Value.Value); err != nil {
				log.Printf("[opcuapub] node_update_failed: %v", err)
			}
			return req.Value, ua.Good
		})
		nodes = append(nodes, vn)
		opcRuntimeMu.Lock()
		opcVarNodes[nodeID] = vn
		opcRuntimeMu.Unlock()
	}
	opcPublishedMu.Unlock()
	if len(nodes) > 0 {
		if err := srv.NamespaceManager().AddNodes(nodes...); err != nil {
			return err
		}
	}
	_ = spaceList
	return nil
}

// loadOpcAddressRows 查询 device_real_data 并关联 devices_model 设备名。
func loadOpcAddressRows() []opcAddressRow {
	if models.DB == nil {
		return nil
	}
	var addressRows []opcAddressRow
	textContent := models.DB.Table("device_real_data AS r").
		Select("r.uuid AS uuid, r.model_data_uuid AS model_data_uuid, r.muid AS muid, r.device_uuid AS device_uuid, r.name AS name, COALESCE(d.name, '') AS device_name, r.value AS value, r.type AS type, r.auth AS auth").
		Joins("LEFT JOIN devices_model AS d ON d.uuid = r.muid AND d.project_uuid = r.project_uuid")
	if err := textContent.Scan(&addressRows).Error; err != nil {
		log.Printf("[opcuapub] load points failed: %v", err)
		return nil
	}
	return addressRows
}

// opcuaValueAndType 根据当前字符串值推断 OPC UA 值类型。
func opcuaValueAndType(raw string) (any, string) {
	text := strings.TrimSpace(raw)
	if text == "" {
		return "", "String"
	}
	if number, err := strconv.ParseFloat(text, 64); err == nil {
		return number, "Double"
	}
	if strings.EqualFold(text, "true") {
		return true, "Boolean"
	}
	if strings.EqualFold(text, "false") {
		return false, "Boolean"
	}
	return text, "String"
}

// opcuaDataTypeNodeID 将数据类型名映射到 UA DataType 节点 ID。
func opcuaDataTypeNodeID(dt string) ua.NodeID {
	switch dt {
	case "Boolean":
		return ua.DataTypeIDBoolean
	case "Float":
		return ua.DataTypeIDFloat
	case "Double":
		return ua.DataTypeIDDouble
	case "Int16":
		return ua.DataTypeIDInt16
	case "Int32":
		return ua.DataTypeIDInt32
	case "Int64":
		return ua.DataTypeIDInt64
	case "UInt16":
		return ua.DataTypeIDUInt16
	case "UInt32":
		return ua.DataTypeIDUInt32
	case "UInt64":
		return ua.DataTypeIDUInt64
	default:
		return ua.DataTypeIDString
	}
}

// updateRealValueBySource 将 OPC UA 写入值同步回 device_real_data 与实时总线。
func updateRealValueBySource(node *publishNode, rawFieldValue any) error {
	if node == nil {
		return nil
	}
	textContent := anyToString(rawFieldValue)
	if models.DB != nil && node.sourceKey != "" {
		now := time.Now()
		if err := models.DB.Model(&models.DeviceRealData{}).
			Where("model_data_uuid = ? OR uuid = ?", node.sourceKey, node.sourceKey).
			Updates(map[string]any{"value": textContent, "updated_at": now}).Error; err != nil {
			return err
		}
	}
	common.SetRealPoint("", node.sourceKey, textContent, numericAsFloat64(rawFieldValue), common.QualityGood, time.Now(), false, 0)
	return nil
}

// opcuaRefreshLoop 周期把实时总线值同步到 OPC UA 节点值。
func opcuaRefreshLoop(srv *server.Server, stopCh <-chan struct{}) {
	ticker := time.NewTicker(time.Second)
	defer ticker.Stop()
	for {
		select {
		case <-stopCh:
			return
		case <-ticker.C:
			RefreshPublishedNodes()
			opcPublishedMu.RLock()
			nodes := make([]*publishNode, 0, len(publishedTree))
			for _, loopValue := range publishedTree {
				nodes = append(nodes, loopValue)
			}
			opcPublishedMu.RUnlock()
			for _, currentLoopValue := range nodes {
				previousLoopValue := currentLoopValue.readCurrentValue()
				opcRuntimeMu.Lock()
				vn := opcVarNodes[fmt.Sprintf("ns=2;s=%s", currentLoopValue.nodeID)]
				opcRuntimeMu.Unlock()
				if vn != nil {
					now := time.Now()
					vn.SetValue(ua.NewDataValue(previousLoopValue, ua.Good, now, 0, now, 0))
				}
			}
			_ = srv
		}
	}
}
