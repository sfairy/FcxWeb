//go:build !linux || !cgo

package native

import (
	"errors"
	"sync"
)

// ErrNotSupportedOnPlatform is reported when cgo/platform bridge is unavailable.
var ErrNotSupportedOnPlatform = errors.New("native bridge unavailable on this platform/build (requires linux + cgo)")

type PluginHost struct {
	mu       sync.Mutex
	recordID string
}

func PlugOpen(path, recordID, config string) (*PluginHost, error) {
	return nil, ErrNotSupportedOnPlatform
}
func (pluginHost *PluginHost) ID() string                         { return "" }
func (pluginHost *PluginHost) Describe() string                   { return "" }
func (pluginHost *PluginHost) Init(config []byte) error           { return ErrNotSupportedOnPlatform }
func (pluginHost *PluginHost) Step(in []byte) ([]byte, error)     { return nil, ErrNotSupportedOnPlatform }
func (pluginHost *PluginHost) Notify(event, payload string) error { return ErrNotSupportedOnPlatform }
func (pluginHost *PluginHost) Close() error {
	if pluginHost == nil {
		return nil
	}
	pluginHost.mu.Lock()
	pluginHost.recordID = ""
	pluginHost.mu.Unlock()
	return nil
}

type H264Transcoder struct{ mu sync.Mutex }

func NewH264Transcoder(width, height, fps int) (*H264Transcoder, error) {
	return nil, ErrNotSupportedOnPlatform
}
func (h264Transcoder *H264Transcoder) Transcode(in []byte) ([]byte, error) {
	return nil, ErrNotSupportedOnPlatform
}
func (h264Transcoder *H264Transcoder) Close() {
	if h264Transcoder == nil {
		return
	}
	h264Transcoder.mu.Lock()
	h264Transcoder.mu.Unlock()
}

type VP8Encoder struct{ mu sync.Mutex }

func NewVP8Encoder(width, height, fps int) (*VP8Encoder, error) {
	return nil, ErrNotSupportedOnPlatform
}
func (vP8Encoder *VP8Encoder) Encode(i420 []byte) ([]byte, error) {
	return nil, ErrNotSupportedOnPlatform
}
func (vP8Encoder *VP8Encoder) Close() {
	if vP8Encoder == nil {
		return
	}
	vP8Encoder.mu.Lock()
	vP8Encoder.mu.Unlock()
}
