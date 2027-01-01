package app

import (
	"log"
	"os"

	"github.com/beego/beego/v2/server/web"
	bctx "github.com/beego/beego/v2/server/web/context"
	"github.com/prometheus/client_golang/prometheus"
	"github.com/prometheus/client_golang/prometheus/collectors"
	"github.com/prometheus/client_golang/prometheus/promhttp"
)

// setupMetrics 注册 /metrics Prometheus 指标端点（Go 运行时 + 进程指标）。
// beego 无导出 mux 变量，经 web.InsertFilter 无法挂外部 handler，
// 故以 web.Get 注册（beego 内部 router 直接服务该路径，不经业务过滤器）。
func setupMetrics() {
	reg := prometheus.NewRegistry()
	reg.MustRegister(
		collectors.NewGoCollector(),
		collectors.NewProcessCollector(collectors.ProcessCollectorOpts{}),
	)
	metricsValue := promhttp.HandlerFor(reg, promhttp.HandlerOpts{ErrorLog: log.New(os.Stderr, "[metrics] ", log.LstdFlags)})
	web.Get("/metrics", func(ctx *bctx.Context) {
		metricsValue.ServeHTTP(ctx.ResponseWriter, ctx.Request)
	})
}
