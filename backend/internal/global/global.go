// Package global —— 全局日志与监控指标封装。
// 逆向还原依据：
//   - legacy/analysis/symbols.json：protocol/common 埋点引用 prometheus client_golang 与
//     opentelemetry metric 系列（si/sf/ai/af 前缀指标：采集侧 si*/sf*、AI 侧 ai*/af*）。
//   - go.mod 中 github.com/prometheus/client_golang、go.opentelemetry.io/otel/metric。
//
// 日志基于 logrus 封装（go.mod 已有 sirupsen/logrus）。
package global

import (
	"context"
	"os"
	"path/filepath"
	"sync"

	"github.com/prometheus/client_golang/prometheus"
	"github.com/sirupsen/logrus"
	"go.opentelemetry.io/otel"
	"go.opentelemetry.io/otel/metric"
)

// ---------------- 日志 ----------------

var (
	loggerMu   sync.Mutex
	appLogger  *logrus.Logger
	initLogErr error
)

// GetLogger 返回全局应用日志器（懒初始化，日志写入 logs/fcxweb.log）。
func GetLogger() *logrus.Logger {
	loggerMu.Lock()
	defer loggerMu.Unlock()
	if appLogger != nil {
		return appLogger
	}
	loggerValue := logrus.New()
	loggerValue.SetFormatter(&logrus.TextFormatter{
		FullTimestamp:   true,
		TimestampFormat: "2006-01-02 15:04:05",
	})
	// 确保 logs 目录存在
	if err := os.MkdirAll("logs", 0o755); err == nil {
		if file, err := os.OpenFile(filepath.Join("logs", "fcxweb.log"),
			os.O_CREATE|os.O_WRONLY|os.O_APPEND, 0o644); err == nil {
			loggerValue.SetOutput(file)
		}
	}
	loggerValue.SetLevel(logrus.InfoLevel)
	appLogger = loggerValue
	return appLogger
}

// GetErrorHandler 返回错误级日志器（与主日志器同源，级别固定 Error 及以上）。
func GetErrorHandler() *logrus.Logger {
	handlerValue := GetLogger()
	currentHandlerValue := logrus.New()
	currentHandlerValue.SetFormatter(&logrus.TextFormatter{FullTimestamp: true, TimestampFormat: "2006-01-02 15:04:05"})
	currentHandlerValue.SetOutput(handlerValue.Out)
	currentHandlerValue.SetLevel(logrus.ErrorLevel)
	return currentHandlerValue
}

// Info 输出 info 级日志。
func Info(args ...interface{}) { GetLogger().Info(args...) }

// Infof 输出格式化 info 日志。
func Infof(format string, args ...interface{}) { GetLogger().Infof(format, args...) }

// Warn 输出 warn 级日志。
func Warn(args ...interface{}) { GetLogger().Warn(args...) }

// Warnf 输出格式化 warn 日志。
func Warnf(format string, args ...interface{}) { GetLogger().Warnf(format, args...) }

// Error 输出 error 级日志。
func Error(args ...interface{}) { GetLogger().Error(args...) }

// Errorf 输出格式化 error 日志。
func Errorf(format string, args ...interface{}) { GetLogger().Errorf(format, args...) }

// Debug 输出 debug 级日志。
func Debug(args ...interface{}) { GetLogger().Debug(args...) }

// ---------------- Prometheus 指标 ----------------

const metricsNamespace = "fcxweb"

var (
	promOnce sync.Once

	// SiCollectorTotal 采集器循环计数（si 前缀系列）：labels: collector
	SiCollectorTotal = prometheus.NewCounterVec(prometheus.CounterOpts{
		Namespace: metricsNamespace,
		Subsystem: "collector",
		Name:      "loop_total",
		Help:      "采集循环执行次数",
	}, []string{"collector"})

	// SiCollectorErrors 采集错误计数（si 前缀系列）：labels: collector
	SiCollectorErrors = prometheus.NewCounterVec(prometheus.CounterOpts{
		Namespace: metricsNamespace,
		Subsystem: "collector",
		Name:      "errors_total",
		Help:      "采集错误次数",
	}, []string{"collector"})

	// SfFrameProcessed 采集帧处理计数（sf 前缀系列）：labels: device
	SfFrameProcessed = prometheus.NewCounterVec(prometheus.CounterOpts{
		Namespace: metricsNamespace,
		Subsystem: "frame",
		Name:      "processed_total",
		Help:      "设备数据帧处理总数",
	}, []string{"device"})

	// AiTaskTotal AI 任务计数（ai 前缀系列）：labels: task
	AiTaskTotal = prometheus.NewCounterVec(prometheus.CounterOpts{
		Namespace: metricsNamespace,
		Subsystem: "ai",
		Name:      "task_total",
		Help:      "AI 任务执行次数",
	}, []string{"task"})

	// AfFrameDropped AI/分析帧丢弃计数（af 前缀系列）：labels: stream
	AfFrameDropped = prometheus.NewCounterVec(prometheus.CounterOpts{
		Namespace: metricsNamespace,
		Subsystem: "frame",
		Name:      "dropped_total",
		Help:      "分析帧丢弃总数",
	}, []string{"stream"})

	// HttpRequestsTotal HTTP 请求计数：labels: path, method, code
	HttpRequestsTotal = prometheus.NewCounterVec(prometheus.CounterOpts{
		Namespace: metricsNamespace,
		Subsystem: "http",
		Name:      "requests_total",
		Help:      "HTTP 请求总数",
	}, []string{"path", "method", "code"})

	// HttpRequestDuration HTTP 请求耗时直方图：labels: path, method
	HttpRequestDuration = prometheus.NewHistogramVec(prometheus.HistogramOpts{
		Namespace: metricsNamespace,
		Subsystem: "http",
		Name:      "request_duration_seconds",
		Help:      "HTTP 请求耗时分布",
		Buckets:   prometheus.DefBuckets,
	}, []string{"path", "method"})
)

// InitMetrics 注册全部 Prometheus 业务指标（进程/Go 运行时指标由默认注册表自动提供），仅执行一次。
// 注册后初始化各向量指标的零值序列，确保 /metrics 在尚无采样时也输出业务指标名称。
func InitMetrics() {
	promOnce.Do(func() {
		prometheus.MustRegister(
			SiCollectorTotal,
			SiCollectorErrors,
			SfFrameProcessed,
			AiTaskTotal,
			AfFrameDropped,
			HttpRequestsTotal,
			HttpRequestDuration,
		)
		SiCollectorTotal.WithLabelValues("init").Add(0)
		SiCollectorErrors.WithLabelValues("init").Add(0)
		SfFrameProcessed.WithLabelValues("init").Add(0)
		AiTaskTotal.WithLabelValues("init").Add(0)
		AfFrameDropped.WithLabelValues("init").Add(0)
		HttpRequestsTotal.WithLabelValues("/", "GET", "200").Add(0)
		HttpRequestDuration.WithLabelValues("/", "GET").Observe(0)
	})
}

// ---------------- OTel 指标 ----------------

var (
	otelMu    sync.Mutex
	otelMeter metric.Meter
)

// InitOTel 初始化 OTel 全局 Meter（默认全局 Meter，导出器可选）。
func InitOTel() {
	otelMu.Lock()
	defer otelMu.Unlock()
	if otelMeter == nil {
		otelMeter = otel.Meter("FcxWeb")
	}
}

// NewOtelCounter 创建名为 name 的 OTel 同步计数器。
func NewOtelCounter(itemName, help string) (metric.Int64Counter, error) {
	InitOTel()
	return otelMeter.Int64Counter(itemName, metric.WithDescription(help))
}

// NewOtelGauge 创建名为 name 的 OTel 异步仪表（回调采集）。
func NewOtelGauge(itemName, help string, callbackFunc func(context.Context, metric.Int64Observer) error) (metric.Int64ObservableGauge, error) {
	InitOTel()
	return otelMeter.Int64ObservableGauge(itemName,
		metric.WithDescription(help),
		metric.WithInt64Callback(callbackFunc),
	)
}
