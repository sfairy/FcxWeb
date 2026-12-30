package native

import (
	"context"
	"errors"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"sync"
	"time"
)

// Monibuca supervises the bundled Monibuca (m7s) media server process.
type Monibuca struct {
	mu      sync.Mutex
	BaseDir string
	Config  string
	cmd     *exec.Cmd
}

func NewMonibuca(baseDir, config string) *Monibuca {
	if config == "" {
		config = filepath.Join(baseDir, "conf", "MonibucaServer.yaml")
	}
	return &Monibuca{BaseDir: baseDir, Config: config}
}

func (m *Monibuca) binary() string {
	names := []string{"MonibucaServer", "MonibucaServer.exe"}
	if runtime.GOOS != "windows" {
		// 原始包仅交付 Windows PE 版本；Linux/macOS 不得尝试执行 PE 文件。
		names = []string{"MonibucaServer"}
	}
	for _, name := range names {
		p := ResolveVendorBin(m.BaseDir, name)
		if st, err := os.Stat(p); err == nil && !st.IsDir() && binaryCompatibleWithHost(p) {
			return p
		}
	}
	return ResolveVendorBin(m.BaseDir, "MonibucaServer")
}

// Start launches MonibucaServer in BaseDir using the recovered config file.
func (m *Monibuca) Start(ctx context.Context) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.cmd != nil && m.cmd.Process != nil {
		return errors.New("native: monibuca already running")
	}
	bin := m.binary()
	if _, err := os.Stat(bin); err != nil {
		return errors.New("native: MonibucaServer binary not found: " + bin)
	}
	cmd := exec.CommandContext(ctx, bin, "-c", m.Config)
	cmd.Dir = m.BaseDir
	cmd.Stdout = os.Stdout
	cmd.Stderr = os.Stderr
	if err := cmd.Start(); err != nil {
		return err
	}
	m.cmd = cmd
	return nil
}

// Stop terminates MonibucaServer and waits briefly for exit.
func (m *Monibuca) Stop() error {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.cmd == nil || m.cmd.Process == nil {
		return nil
	}
	_ = m.cmd.Process.Signal(os.Interrupt)
	done := make(chan struct{})
	go func() { _ = m.cmd.Wait(); close(done) }()
	select {
	case <-done:
	case <-time.After(3 * time.Second):
		_ = m.cmd.Process.Kill()
		<-done
	}
	m.cmd = nil
	return nil
}

// Running reports whether the supervised process is alive.
func (m *Monibuca) Running() bool {
	m.mu.Lock()
	defer m.mu.Unlock()
	return m.cmd != nil && m.cmd.Process != nil
}
