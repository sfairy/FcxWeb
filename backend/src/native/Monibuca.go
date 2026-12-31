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

func (monibuca *Monibuca) binary() string {
	names := []string{"MonibucaServer", "MonibucaServer.exe"}
	if runtime.GOOS != "windows" {
		// 原始包仅交付 Windows PE 版本；Linux/macOS 不得尝试执行 PE 文件。
		names = []string{"MonibucaServer"}
	}
	for _, binaryName := range names {
		binaryValue := ResolveVendorBin(monibuca.BaseDir, binaryName)
		if st, err := os.Stat(binaryValue); err == nil && !st.IsDir() && binaryCompatibleWithHost(binaryValue) {
			return binaryValue
		}
	}
	return ResolveVendorBin(monibuca.BaseDir, "MonibucaServer")
}

// Start launches MonibucaServer in BaseDir using the recovered config file.
func (monibuca *Monibuca) Start(ctx context.Context) error {
	monibuca.mu.Lock()
	defer monibuca.mu.Unlock()
	if monibuca.cmd != nil && monibuca.cmd.Process != nil {
		return errors.New("native: monibuca already running")
	}
	bin := monibuca.binary()
	if _, err := os.Stat(bin); err != nil {
		return errors.New("native: MonibucaServer binary not found: " + bin)
	}
	cmd := exec.CommandContext(ctx, bin, "-c", monibuca.Config)
	cmd.Dir = monibuca.BaseDir
	cmd.Stdout = os.Stdout
	cmd.Stderr = os.Stderr
	if err := cmd.Start(); err != nil {
		return err
	}
	monibuca.cmd = cmd
	return nil
}

// Stop terminates MonibucaServer and waits briefly for exit.
func (monibuca *Monibuca) Stop() error {
	monibuca.mu.Lock()
	defer monibuca.mu.Unlock()
	if monibuca.cmd == nil || monibuca.cmd.Process == nil {
		return nil
	}
	_ = monibuca.cmd.Process.Signal(os.Interrupt)
	done := make(chan struct{})
	go func() { _ = monibuca.cmd.Wait(); close(done) }()
	select {
	case <-done:
	case <-time.After(3 * time.Second):
		_ = monibuca.cmd.Process.Kill()
		<-done
	}
	monibuca.cmd = nil
	return nil
}

// Running reports whether the supervised process is alive.
func (monibuca *Monibuca) Running() bool {
	monibuca.mu.Lock()
	defer monibuca.mu.Unlock()
	return monibuca.cmd != nil && monibuca.cmd.Process != nil
}
