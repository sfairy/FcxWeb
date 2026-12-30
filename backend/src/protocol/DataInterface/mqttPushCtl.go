// Package DataInterface —— MQTT 推送控制器与 URL 批量推送线程。
package DataInterface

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
func (c *MqttPushCtl) MqttClientConnect(ctx context.Context) error {
	host := strings.TrimSpace(c.Host)
	if host == "" {
		return errors.New("mqtt: broker host is empty")
	}
	port := strings.TrimSpace(c.Port)
	if port == "" {
		port = "1883"
	}
	broker := fmt.Sprintf("tcp://%s:%s", host, port)
	clientID := c.ClientID
	if clientID == "" {
		clientID = "ism_" + randomHex(6)
	}
	opts := mqtt.NewClientOptions().
		AddBroker(broker).
		SetClientID(clientID).
		SetUsername(c.User).
		SetPassword(c.Password).
		SetAutoReconnect(true).
		SetConnectTimeout(10 * time.Second).
		SetKeepAlive(30 * time.Second).
		SetOnConnectHandler(func(mqtt.Client) {
			c.onMqttConnect()
		}).
		SetConnectionLostHandler(func(_ mqtt.Client, err error) {
			c.onConnectionLost(err)
		})
	opts.OnConnect = func(cl mqtt.Client) { c.onMqttConnect() }

	c.mu.Lock()
	c.Opts = mqttPushOpts{Broker: broker, ClientID: clientID, Reconnect: 5 * time.Second}
	c.mu.Unlock()
	mqttPushRuntimeStateMu.Lock()
	mqttPushRuntimeCtl = c
	mqttPushRuntimeStateMu.Unlock()

	client := mqtt.NewClient(opts)
	if token := client.Connect(); token.Wait() && token.Error() != nil {
		c.onConnectionLost(token.Error())
		return token.Error()
	}
	c.mu.Lock()
	c.client = client
	c.Connected = true
	c.mu.Unlock()

	go func() {
		<-ctx.Done()
		client.Disconnect(250)
	}()
	return nil
}

func randomHex(n int) string {
	b := make([]byte, n)
	if _, err := rand.Read(b); err != nil {
		return "ismclient"
	}
	return hex.EncodeToString(b)
}

// MqttPushPthread 运行推送线程：循环取点、组包、发布，直至通道关闭。
func (c *MqttPushCtl) MqttPushPthread(ctx context.Context) error {
	interval := c.Interval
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
			c.publishOnce()
		}
	}
}

func (c *MqttPushCtl) publishOnce() {
	c.mu.Lock()
	client := c.client
	connected := c.Connected
	c.mu.Unlock()
	if client == nil || !connected || !client.IsConnected() {
		return
	}
	subjects := c.Subjects
	if len(subjects) == 0 {
		subjects = []string{"/ism/data"}
	}
	if len(c.Templates) == 0 {
		return
	}
	for i, tpl := range c.Templates {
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
func (c *MqttPushCtl) onMqttConnect() {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.Connected = true
	c.Retry = 0
	c.LastErr = nil
}

// onConnectionLost 连接断开回调：标记断开并按退避策略重连。
func (c *MqttPushCtl) onConnectionLost(err error) {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.Connected = false
	c.LastErr = err
	c.Retry++
}

// ErrMqttPushClosed 表示 MQTT 推送通道已关闭。
var ErrMqttPushClosed = errors.New("mqtt push: channel closed")

// UrlPushPthread 运行 URL 推送线程：按间隔取模板并 POST 至配置的 URL。
func (c *UrlPushCtl) UrlPushPthread(ctx context.Context) error {
	interval := c.Interval
	if interval <= 0 {
		if c.Batch > 0 {
			interval = time.Duration(c.Batch) * time.Millisecond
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
			c.pushOnce()
		}
	}
}

func (c *UrlPushCtl) pushOnce() {
	endpoints := c.Endpoints
	if len(endpoints) == 0 && c.URL != "" {
		endpoints = []string{c.URL}
	}
	if len(endpoints) == 0 || len(c.Templates) == 0 {
		return
	}
	for i, tpl := range c.Templates {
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
			if err := postURLPush(endpoint, c.Method, payload, c.Headers, c.Cookies); err != nil {
				log.Printf("[URLPush] post %s failed: %v", endpoint, err)
			}
		}
		_ = i
	}
}
