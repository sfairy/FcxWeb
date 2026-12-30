//go:build !linux || !cgo

package native

import (
	"errors"
	"sync"
)

// ErrNotSupportedOnPlatform is reported when cgo/platform bridge is unavailable.
var ErrNotSupportedOnPlatform = errors.New("native bridge unavailable on this platform/build (requires linux + cgo)")

type PluginHost struct {
	mu sync.Mutex
	id string
}

func PlugOpen(path, id, config string) (*PluginHost, error) {
	return nil, ErrNotSupportedOnPlatform
}
func (p *PluginHost) ID() string                         { return "" }
func (p *PluginHost) Describe() string                   { return "" }
func (p *PluginHost) Init(config []byte) error           { return ErrNotSupportedOnPlatform }
func (p *PluginHost) Step(in []byte) ([]byte, error)     { return nil, ErrNotSupportedOnPlatform }
func (p *PluginHost) Notify(event, payload string) error { return ErrNotSupportedOnPlatform }
func (p *PluginHost) Close() error {
	if p == nil {
		return nil
	}
	p.mu.Lock()
	p.id = ""
	p.mu.Unlock()
	return nil
}

type H264Transcoder struct{ mu sync.Mutex }

func NewH264Transcoder(width, height, fps int) (*H264Transcoder, error) {
	return nil, ErrNotSupportedOnPlatform
}
func (t *H264Transcoder) Transcode(in []byte) ([]byte, error) { return nil, ErrNotSupportedOnPlatform }
func (t *H264Transcoder) Close() {
	if t == nil {
		return
	}
	t.mu.Lock()
	t.mu.Unlock()
}

type VP8Encoder struct{ mu sync.Mutex }

func NewVP8Encoder(width, height, fps int) (*VP8Encoder, error) {
	return nil, ErrNotSupportedOnPlatform
}
func (e *VP8Encoder) Encode(i420 []byte) ([]byte, error) { return nil, ErrNotSupportedOnPlatform }
func (e *VP8Encoder) Close() {
	if e == nil {
		return
	}
	e.mu.Lock()
	e.mu.Unlock()
}
