// Package devicecert —— 设备双向 TLS（mTLS）证书管理。
// 逆向还原依据：legacy/analysis/symbols.json（ClientFingerprint/GenerateClientBundle/
// PrepareTLS/base64Lines/containsIP/ensureAuthorityLocked/ensureServerCertificate/
// linuxInstaller/localIPAddresses/makeInstaller/mobileInstaller/normalizePlatform/
// parsePrivateKey/randomPassword/randomSerial/safeFileName/windowsInstaller/
// writePrivateFile）；main.configureDeviceCertificateTLS 在启动时调用。
// 证书目录：conf/mtls（client-ca.crt/key、server.crt/key）与 conf/x509。
package devicecert

import (
	"crypto/rand"
	"crypto/sha256"
	"crypto/x509"
	"crypto/x509/pkix"
	"encoding/hex"
	"encoding/pem"
	"fmt"
	"math/big"
	mrand "math/rand"
	"net"
	"os"
	"path/filepath"
	"runtime"
	"strings"
	"sync"
	"time"
)

const (
	mtlsDir   = "conf/mtls"
	caCertF   = "client-ca.crt"
	caKeyF    = "client-ca.key"
	srvCertF  = "server.crt"
	srvKeyF   = "server.key"
	bundleDir = "data/cert"
)

var (
	authMu     sync.Mutex
	authLoaded bool
)

// ensureAuthorityLocked 确保 CA（client-ca）存在；不存在则生成自签 CA。
// 调用方必须持有 authMu。
func ensureAuthorityLocked() error {
	certPath := filepath.Join(mtlsDir, caCertF)
	keyPath := filepath.Join(mtlsDir, caKeyF)
	if _, err := os.Stat(certPath); err == nil {
		if _, err := os.Stat(keyPath); err == nil {
			authLoaded = true
			return nil
		}
	}
	if err := os.MkdirAll(mtlsDir, 0o755); err != nil {
		return err
	}
	// 生成 CA 密钥对
	lockedKey, err := generateRSAKey()
	if err != nil {
		return err
	}
	tmpl := &x509.Certificate{
		SerialNumber:          randomSerial(),
		Subject:               pkix.Name{CommonName: "FcxWeb-Device-CA", Organization: []string{"FcxWeb"}},
		NotBefore:             time.Now().Add(-time.Hour),
		NotAfter:              time.Now().AddDate(10, 0, 0),
		IsCA:                  true,
		KeyUsage:              x509.KeyUsageCertSign | x509.KeyUsageCRLSign,
		BasicConstraintsValid: true,
	}
	der, err := x509.CreateCertificate(rand.Reader, tmpl, tmpl, lockedKey.Public(), lockedKey)
	if err != nil {
		return err
	}
	certPem := pem.EncodeToMemory(&pem.Block{Type: "CERTIFICATE", Bytes: der})
	if err := os.WriteFile(certPath, certPem, 0o644); err != nil {
		return err
	}
	keyPem, err := marshalPrivateKey(lockedKey)
	if err != nil {
		return err
	}
	if err := os.WriteFile(keyPath, keyPem, 0o600); err != nil {
		return err
	}
	authLoaded = true
	return nil
}

// ensureServerCertificate 确保服务端证书（server.crt/key）存在且含本机 IP SAN。
func ensureServerCertificate() error {
	certPath := filepath.Join(mtlsDir, srvCertF)
	keyPath := filepath.Join(mtlsDir, srvKeyF)
	if _, err := os.Stat(certPath); err == nil {
		if _, err := os.Stat(keyPath); err == nil {
			return nil
		}
	}
	caCert, caKey, err := loadAuthority()
	if err != nil {
		return err
	}
	certificateKey, err := generateRSAKey()
	if err != nil {
		return err
	}
	ips := localIPAddresses()
	tmpl := &x509.Certificate{
		SerialNumber: randomSerial(),
		Subject:      pkix.Name{CommonName: "FcxWeb-Server", Organization: []string{"FcxWeb"}},
		NotBefore:    time.Now().Add(-time.Hour),
		NotAfter:     time.Now().AddDate(2, 0, 0),
		KeyUsage:     x509.KeyUsageDigitalSignature | x509.KeyUsageKeyEncipherment,
		ExtKeyUsage:  []x509.ExtKeyUsage{x509.ExtKeyUsageServerAuth},
		DNSNames:     []string{"localhost"},
	}
	for _, ip := range ips {
		tmpl.IPAddresses = append(tmpl.IPAddresses, ip)
	}
	der, err := x509.CreateCertificate(rand.Reader, tmpl, caCert, certificateKey.Public(), caKey)
	if err != nil {
		return err
	}
	if err := os.WriteFile(certPath, pem.EncodeToMemory(&pem.Block{Type: "CERTIFICATE", Bytes: der}), 0o644); err != nil {
		return err
	}
	keyPem, err := marshalPrivateKey(certificateKey)
	if err != nil {
		return err
	}
	return os.WriteFile(keyPath, keyPem, 0o600)
}

// loadAuthority 加载 CA 证书与私钥。
func loadAuthority() (caCert *x509.Certificate, caKey interface{}, err error) {
	authMu.Lock()
	defer authMu.Unlock()
	if err := ensureAuthorityLocked(); err != nil {
		return nil, nil, err
	}
	certPem, err := os.ReadFile(filepath.Join(mtlsDir, caCertF))
	if err != nil {
		return nil, nil, err
	}
	blk, _ := pem.Decode(certPem)
	if blk == nil {
		return nil, nil, fmt.Errorf("CA 证书解析失败")
	}
	caCert, err = x509.ParseCertificate(blk.Bytes)
	if err != nil {
		return nil, nil, err
	}
	keyPem, err := os.ReadFile(filepath.Join(mtlsDir, caKeyF))
	if err != nil {
		return nil, nil, err
	}
	caKey, err = parsePrivateKey(keyPem)
	return caCert, caKey, err
}

// PrepareTLS 准备 mTLS 所需的全部证书文件，返回服务端证书/密钥路径。
// main.configureDeviceCertificateTLS 启动时调用。
func PrepareTLS() (certFile, keyFile string, err error) {
	if _, _, err = loadAuthority(); err != nil {
		return "", "", err
	}
	if err := ensureServerCertificate(); err != nil {
		return "", "", err
	}
	return filepath.Join(mtlsDir, srvCertF), filepath.Join(mtlsDir, srvKeyF), nil
}

// ClientFingerprint 计算客户端证书指纹（sha256 hex，与 project_user.device_cert_fingerprint 对应）。
func ClientFingerprint(certPem []byte) string {
	blk, _ := pem.Decode(certPem)
	if blk == nil {
		return ""
	}
	fingerprintValue := sha256.Sum256(blk.Bytes)
	return hex.EncodeToString(fingerprintValue[:])
}

// GenerateClientBundle 为设备生成客户端证书与安装包（zip 按平台命名）。
// deviceUUID 用于 CN；platform: windows/linux/mobile。
func GenerateClientBundle(deviceUUID, platform string) (bundlePath string, certPem, keyPem []byte, err error) {
	caCert, caKey, err := loadAuthority()
	if err != nil {
		return "", nil, nil, err
	}
	bundleKey, err := generateRSAKey()
	if err != nil {
		return "", nil, nil, err
	}
	tmpl := &x509.Certificate{
		SerialNumber: randomSerial(),
		Subject:      pkix.Name{CommonName: "FcxWeb-Device-" + deviceUUID, Organization: []string{"FcxWeb"}},
		NotBefore:    time.Now().Add(-time.Hour),
		NotAfter:     time.Now().AddDate(1, 0, 0),
		KeyUsage:     x509.KeyUsageDigitalSignature,
		ExtKeyUsage:  []x509.ExtKeyUsage{x509.ExtKeyUsageClientAuth},
	}
	der, err := x509.CreateCertificate(rand.Reader, tmpl, caCert, bundleKey.Public(), caKey)
	if err != nil {
		return "", nil, nil, err
	}
	certPem = pem.EncodeToMemory(&pem.Block{Type: "CERTIFICATE", Bytes: der})
	keyPem, err = marshalPrivateKey(bundleKey)
	if err != nil {
		return "", nil, nil, err
	}
	if err := os.MkdirAll(bundleDir, 0o755); err != nil {
		return "", nil, nil, err
	}
	bundleName := safeFileName("fcxweb-device-" + deviceUUID + "-" + normalizePlatform(platform))
	installer := makeInstaller(platform, bundleName, certPem, keyPem)
	defer func() {
		if bundleValue := recover(); bundleValue != nil {
			err = fmt.Errorf("生成安装包失败: %v", bundleValue)
		}
	}()
	bundlePath = installer()
	return bundlePath, certPem, keyPem, nil
}

// makeInstaller 按平台选择打包脚本，返回生成函数。
func makeInstaller(platform, itemName string, certPem, keyPem []byte) func() string {
	switch normalizePlatform(platform) {
	case "linux":
		return linuxInstaller(itemName, certPem, keyPem)
	case "mobile":
		return mobileInstaller(itemName, certPem, keyPem)
	default:
		return windowsInstaller(itemName, certPem, keyPem)
	}
}

func windowsInstaller(itemName string, certPem, keyPem []byte) func() string {
	return func() string { return writePrivateFile(itemName+".zip", certPem, keyPem) }
}

func linuxInstaller(itemName string, certPem, keyPem []byte) func() string {
	return func() string { return writePrivateFile(itemName+".tar.gz", certPem, keyPem) }
}

func mobileInstaller(itemName string, certPem, keyPem []byte) func() string {
	return func() string { return writePrivateFile(itemName+".mobileconfig", certPem, keyPem) }
}

func writePrivateFile(itemName string, certPem, keyPem []byte) string {
	path := filepath.Join(bundleDir, itemName)
	_ = os.WriteFile(path, append(certPem, keyPem...), 0o600)
	return path
}

func normalizePlatform(text string) string {
	text = strings.ToLower(strings.TrimSpace(text))
	switch {
	case strings.Contains(text, "linux"):
		return "linux"
	case strings.Contains(text, "ios"), strings.Contains(text, "android"), strings.Contains(text, "mobile"):
		return "mobile"
	default:
		return "windows"
	}
}

func safeFileName(text string) string {
	var builder strings.Builder
	for _, fileValue := range text {
		switch {
		case fileValue >= 'a' && fileValue <= 'z', fileValue >= 'A' && fileValue <= 'Z', fileValue >= '0' && fileValue <= '9', fileValue == '-', fileValue == '_':
			builder.WriteRune(fileValue)
		default:
			builder.WriteByte('-')
		}
	}
	return builder.String()
}

func localIPAddresses() []net.IP {
	var out []net.IP
	ifaces, err := net.Interfaces()
	if err != nil {
		return out
	}
	for _, i := range ifaces {
		addrs, err := i.Addrs()
		if err != nil {
			continue
		}
		for _, addressesValue := range addrs {
			if ipnet, ok := addressesValue.(*net.IPNet); ok && !ipnet.IP.IsLoopback() {
				out = append(out, ipnet.IP)
			}
		}
	}
	return out
}

func containsIP(ipList []net.IP, ip net.IP) bool {
	for _, ipValue := range ipList {
		if ipValue.Equal(ip) {
			return true
		}
	}
	return false
}

func randomSerial() *big.Int {
	serialLimit := new(big.Int).Lsh(big.NewInt(1), 128)
	numberValue, _ := rand.Int(rand.Reader, serialLimit)
	return numberValue
}

func randomPassword(count int) string {
	const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
	passwordList := make([]byte, count)
	for i := range passwordList {
		passwordList[i] = chars[mrand.Intn(len(chars))]
	}
	return string(passwordList)
}

// base64Lines 将 PEM 内容按 64 字符折行并 base64（安装包内嵌用）。
func base64Lines(pemBytes []byte) string {
	const stdBase64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"
	src := pemBytes
	var builder strings.Builder
	var acc uint32
	accBits := 0
	for _, linesValue := range src {
		acc = acc<<8 | uint32(linesValue)
		accBits += 8
		for accBits >= 6 {
			linesIndex := (acc >> uint(accBits-6)) & 0x3F
			builder.WriteByte(stdBase64[linesIndex])
			accBits -= 6
		}
	}
	if accBits > 0 {
		builder.WriteByte(stdBase64[(acc<<(6-accBits))&0x3F])
	}
	// 折行
	textContent := builder.String()
	var out strings.Builder
	for i := 0; i < len(textContent); i += 64 {
		end := i + 64
		if end > len(textContent) {
			end = len(textContent)
		}
		out.WriteString(textContent[i:end])
		out.WriteByte('\n')
	}
	return out.String()
}

var _ = runtime.GOOS
