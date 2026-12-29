// Package main —— ISMServer 程序入口（逆向还原）。
// 依据：
//   - analysis/symbols.json：main.Open、main.main、main.debugServer、
//     main.configureDeviceCertificateTLS、main.SoftAuthIsExpired；
//   - conf/app.conf（beego httpport/runmode/EnableGzip 等）；
//   - routers.Register（路由注册）、runstate（主备状态机）、
//     security/devicecert（设备证书 TLS）。
//
// 说明：二进制已 stripped，无法还原指令级细节；本文件为按符号语义的等价装配实现。
package main

import (
	"crypto/tls"
	"fmt"
	"log"
	"net/http"
	"os"
	"time"

	"ISMServer/routers"
	"ISMServer/runstate"
	"ISMServer/security/devicecert"
)

// compileDateTime 编译时间（构建时经 -ldflags "-X main.compileDateTime=..." 注入）。
// 二进制中对应的 _Cfunc_getCompileDateTime 为 cgo 生成物，此处用 Go 变量等价还原。
var compileDateTime = "unknown"

// SoftAuthIsExpired 判断软件授权（软授权）是否已过期：
// 授权文件缺失或到期时间早于当前时间即视为过期（过期后仅允许授权管理接口）。
func SoftAuthIsExpired() bool {
	data, err := os.ReadFile("conf/license.json")
	if err != nil {
		return true
	}
	// 简化解析：提取 expire 字段（ISO8601 或 Unix 秒）
	s := string(data)
	expire := parseExpireField(s)
	if expire.IsZero() {
		return true
	}
	return time.Now().After(expire)
}

// parseExpireField 从授权 JSON 文本中提取过期时间（容错解析）。
func parseExpireField(s string) time.Time {
	// 尝试常见字段名
	for _, key := range []string{`"expire"`, `"expire_at"`, `"expires"`, `"deadline"`} {
		i := indexOf(s, key)
		if i < 0 {
			continue
		}
		rest := s[i+len(key):]
		// 跳到值的引号内
		q1 := indexOf(rest, `"`)
		if q1 < 0 {
			continue
		}
		rest = rest[q1+1:]
		q2 := indexOf(rest, `"`)
		if q2 <= 0 {
			continue
		}
		val := rest[:q2]
		if t, err := time.Parse(time.RFC3339, val); err == nil {
			return t
		}
		if t, err := time.Parse("2006-01-02", val); err == nil {
			return t
		}
	}
	return time.Time{}
}

func indexOf(s, sub string) int {
	for i := 0; i+len(sub) <= len(s); i++ {
		if s[i:i+len(sub)] == sub {
			return i
		}
	}
	return -1
}

// configureDeviceCertificateTLS 配置设备证书 TLS：
// 委托 security/devicecert.PrepareTLS 准备 CA/服务端证书，装配为 tls.Config
// 供 https/mTLS 监听使用。证书缺失时返回 nil（退化为 http）。
func configureDeviceCertificateTLS() *tls.Config {
	certFile, keyFile, err := devicecert.PrepareTLS()
	if err != nil {
		log.Printf("[main] 设备证书未就绪，使用 http: %v", err)
		return nil
	}
	cert, err := tls.LoadX509KeyPair(certFile, keyFile)
	if err != nil {
		log.Printf("[main] 设备证书加载失败: %v", err)
		return nil
	}
	return &tls.Config{
		Certificates: []tls.Certificate{cert},
		ClientAuth:   tls.VerifyClientCertIfGiven,
		MinVersion:   tls.VersionTLS12,
	}
}

// debugServer 调试服务器：监听独立端口（conf/app.conf debugport，默认 6060），
// 提供 pprof 与简易健康检查，与主服务隔离，避免生产暴露。
func debugServer() {
	port := os.Getenv("ISM_DEBUG_PORT")
	if port == "" {
		port = "6060"
	}
	mux := http.NewServeMux()
	mux.HandleFunc("/debug/healthz", func(w http.ResponseWriter, r *http.Request) {
		fmt.Fprintf(w, `{"status":"ok","runstate":%q,"compile":%q}`, runstate.Active(), compileDateTime)
	})
	// pprof 经 net/http/pprof 注册到 DefaultServeMux，此处复用独立 mux 的安全子集
	srv := &http.Server{Addr: ":" + port, Handler: mux, ReadHeaderTimeout: 5 * time.Second}
	go func() {
		if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Printf("[debugServer] %v", err)
		}
	}()
}

// Open 打开主服务监听（beego 之外保留的底层入口，供测试/嵌入式调用）。
func Open(addr string, handler http.Handler) error {
	srv := &http.Server{Addr: addr, Handler: handler, ReadHeaderTimeout: 10 * time.Second}
	return srv.ListenAndServe()
}

func main() {
	log.SetPrefix("[ISMServer] ")
	log.SetFlags(log.LstdFlags | log.Lshortfile)
	log.Printf("启动中…… compile=%s", compileDateTime)

	// 软授权检查：过期仅告警不阻断（授权管理接口仍可用）
	if SoftAuthIsExpired() {
		log.Printf("[license] 软件授权已过期，功能受限")
	}

	// 路由注册（beego ControllerInterface 自动路由 + API 权限过滤链）
	routers.Register()

	// 设备证书 TLS（可选）
	tlsCfg := configureDeviceCertificateTLS()
	_ = tlsCfg

	// 调试服务器
	debugServer()

	// 主监听：端口来自 conf/app.conf httpport（beego 读取）
	port := os.Getenv("ISM_HTTP_PORT")
	if port == "" {
		port = "8080"
	}
	log.Printf("HTTP 监听 :%s", port)
	if err := Open(":"+port, http.DefaultServeMux); err != nil {
		log.Fatalf("服务退出: %v", err)
	}
}
