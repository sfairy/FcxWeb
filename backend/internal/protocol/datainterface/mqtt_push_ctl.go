// Package DataInterface —— MQTT 推送控制器与 URL 批量推送线程。
package datainterface

import (
	"context"
	"crypto/rand"
	"encoding/hex"
	"errors"
	"fmt"
	"log"
	"net/url"
	"strings"
	"sync"
	"time"

	mqtt "github.com/eclipse/paho.mqtt.golang"
)

// mqttPushOpts 为 MQTT 推送侧的运行参数。
type mqttPushOpts struct {
	Broker    string
	ClientID  string
	Topic     string
	QoS       byte
	Retain    bool
	Reconnect time.Duration
}

// MqttPushCtl 为 MQTT 推送控制器。
type MqttPushCtl struct {
	mu        sync.Mutex
	Opts      mqttPushOpts
	Connected bool
	LastErr   error
	Retry     int

	Host          string
	Port          string
	ClientID      string
	User          string
	Password      string
	Interval      time.Duration
	Subjects      []string
	Templates     []string
	InterfaceUUID string
	InterfaceName string

	client mqtt.Client
}

// MqttClientConnect 建立到 Broker 的连接（失败时按重试间隔退避）。
func (mqttPushCtl *MqttPushCtl) MqttClientConnect(ctx context.Context) error {
	host := strings.TrimSpace(mqttPushCtl.Host)
	if host == "" {
		return errors.New("mqtt: broker host is empty")
	}
	port := strings.TrimSpace(mqttPushCtl.Port)
	if port == "" {
		port = "1883"
	}
	broker := fmt.Sprintf("tcp://%s:%s", host, port)
	clientID := mqttPushCtl.ClientID
	if clientID == "" {
		clientID = "fcxweb_" + randomHex(6)
	}
	opts := mqtt.NewClientOptions().
		AddBroker(broker).
		SetClientID(clientID).
		SetUsername(mqttPushCtl.User).
		SetPassword(mqttPushCtl.Password).
		SetAutoReconnect(true).
		SetConnectTimeout(10 * time.Second).
		SetKeepAlive(30 * time.Second).
		SetOnConnectHandler(func(mqtt.Client) {
			mqttPushCtl.onMqttConnect()
		}).
		SetConnectionLostHandler(func(_ mqtt.Client, err error) {
			mqttPushCtl.onConnectionLost(err)
		})
	opts.OnConnect = func(cl mqtt.Client) { mqttPushCtl.onMqttConnect() }

	mqttPushCtl.mu.Lock()
	mqttPushCtl.Opts = mqttPushOpts{Broker: broker, ClientID: clientID, Reconnect: 5 * time.Second}
	mqttPushCtl.mu.Unlock()
	mqttPushRuntimeStateMu.Lock()
	mqttPushRuntimeCtl = mqttPushCtl
	mqttPushRuntimeStateMu.Unlock()

	client := mqtt.NewClient(opts)
	if token := client.Connect(); token.Wait() && token.Error() != nil {
		mqttPushCtl.onConnectionLost(token.Error())
		return token.Error()
	}
	mqttPushCtl.mu.Lock()
	mqttPushCtl.client = client
	mqttPushCtl.Connected = true
	mqttPushCtl.mu.Unlock()

	go func() {
		<-ctx.Done()
		client.Disconnect(250)
	}()
	return nil
}

func randomHex(count int) string {
	hexList := make([]byte, count)
	if _, err := rand.Read(hexList); err != nil {
		return "fcxwebclient"
	}
	return hex.EncodeToString(hexList)
}

// MqttPushPthread 运行推送线程：循环取点、组包、发布，直至通道关闭。
func (mqttPushCtl *MqttPushCtl) MqttPushPthread(ctx context.Context) error {
	interval := mqttPushCtl.Interval
	if interval <= 0 {
		interval = time.Second
	}
	ticker := time.NewTicker(interval)
	defer ticker.Stop()
	for {
		select {
		case <-ctx.Done():
			return nil
		case <-ticker.C:
			mqttPushCtl.publishOnce()
		}
	}
}

func (mqttPushCtl *MqttPushCtl) publishOnce() {
	mqttPushCtl.mu.Lock()
	client := mqttPushCtl.client
	connected := mqttPushCtl.Connected
	mqttPushCtl.mu.Unlock()
	if client == nil || !connected || !client.IsConnected() {
		return
	}
	subjects := mqttPushCtl.Subjects
	if len(subjects) == 0 {
		subjects = []string{"/fcxweb/data"}
	}
	if len(mqttPushCtl.Templates) == 0 {
		return
	}
	for i, tpl := range mqttPushCtl.Templates {
		payload := renderTemplate(tpl)
		topic := subjects[i%len(subjects)]
		token := client.Publish(topic, 0, false, payload)
		if !token.WaitTimeout(5 * time.Second) {
			log.Printf("[MQTT] publish %s timeout", topic)
			continue
		}
		if err := token.Error(); err != nil {
			log.Printf("[MQTT] publish %s failed: %v", topic, err)
		}
	}
}

// onMqttConnect 连接成功回调：重置重试计数并记录状态。
func (mqttPushCtl *MqttPushCtl) onMqttConnect() {
	mqttPushCtl.mu.Lock()
	defer mqttPushCtl.mu.Unlock()
	mqttPushCtl.Connected = true
	mqttPushCtl.Retry = 0
	mqttPushCtl.LastErr = nil
}

// onConnectionLost 连接断开回调：标记断开并按退避策略重连。
func (mqttPushCtl *MqttPushCtl) onConnectionLost(err error) {
	mqttPushCtl.mu.Lock()
	defer mqttPushCtl.mu.Unlock()
	mqttPushCtl.Connected = false
	mqttPushCtl.LastErr = err
	mqttPushCtl.Retry++
}

// ErrMqttPushClosed 表示 MQTT 推送通道已关闭。
var ErrMqttPushClosed = errors.New("mqtt push: channel closed")

// UrlPushPthread 运行 URL 推送线程：按间隔取模板并 POST 至配置的 URL。
func (urlPushCtl *UrlPushCtl) UrlPushPthread(ctx context.Context) error {
	interval := urlPushCtl.Interval
	if interval <= 0 {
		if urlPushCtl.Batch > 0 {
			interval = time.Duration(urlPushCtl.Batch) * time.Millisecond
		} else {
			interval = time.Second
		}
	}
	ticker := time.NewTicker(interval)
	defer ticker.Stop()
	for {
		select {
		case <-ctx.Done():
			return nil
		case <-ticker.C:
			urlPushCtl.pushOnce()
		}
	}
}

func (urlPushCtl *UrlPushCtl) pushOnce() {
	endpoints := urlPushCtl.Endpoints
	if len(endpoints) == 0 && urlPushCtl.URL != "" {
		endpoints = []string{urlPushCtl.URL}
	}
	if len(endpoints) == 0 || len(urlPushCtl.Templates) == 0 {
		return
	}
	for i, tpl := range urlPushCtl.Templates {
		payload := renderTemplate(tpl)
		for _, ep := range endpoints {
			endpoint := ep
			if endpoint == "" {
				continue
			}
			if _, err := url.Parse(endpoint); err != nil {
				log.Printf("[URLPush] invalid endpoint %q: %v", endpoint, err)
				continue
			}
			if err := postURLPush(endpoint, urlPushCtl.Method, payload, urlPushCtl.Headers, urlPushCtl.Cookies); err != nil {
				log.Printf("[URLPush] post %s failed: %v", endpoint, err)
			}
		}
		_ = i
	}
}
