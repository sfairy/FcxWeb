package server

import (
	"encoding/json"
	"os"
	"path/filepath"
)

// persistData 设备注册信息的落盘结构。
type persistData struct {
	Devices map[string]persistDevice `json:"devices"`
}

type persistDevice struct {
	ID       string            `json:"id"`
	Name     string            `json:"name"`
	Account  string            `json:"account"`
	Addr     string            `json:"addr"`
	Channels map[string]string `json:"channels"` // id -> name
}

// SavePersist 将设备注册表持久化到 fcxweb 目录。
func (server *Server) SavePersist() error {
	server.mu.RLock()
	pd := persistData{Devices: map[string]persistDevice{}}
	for recordID, persistValue := range server.devices {
		pdd := persistDevice{ID: recordID, Name: persistValue.Name, Account: persistValue.Account, Addr: persistValue.Addr, Channels: map[string]string{}}
		for cid, ch := range persistValue.Channels {
			pdd.Channels[cid] = ch.Name
		}
		pd.Devices[recordID] = pdd
	}
	server.mu.RUnlock()
	path := server.persistFile()
	if err := os.MkdirAll(filepath.Dir(path), 0o755); err != nil {
		return err
	}
	payloadBytes, err := json.MarshalIndent(pd, "", "  ")
	if err != nil {
		return err
	}
	return os.WriteFile(path, payloadBytes, 0o644)
}

// loadPersist 启动时恢复设备注册表。
func (server *Server) loadPersist() {
	currentPersistData, err := os.ReadFile(server.persistFile())
	if err != nil {
		return
	}
	var pd persistData
	if json.Unmarshal(currentPersistData, &pd) != nil {
		return
	}
	server.mu.Lock()
	defer server.mu.Unlock()
	for recordID, pdd := range pd.Devices {
		chans := map[string]*ChannelInfo{}
		for cid, persistName := range pdd.Channels {
			chans[cid] = &ChannelInfo{ID: cid, Name: persistName, DeviceID: recordID, Status: "OFF"}
		}
		server.devices[recordID] = &DeviceInfo{ID: recordID, Name: pdd.Name, Account: pdd.Account,
			Addr: pdd.Addr, Channels: chans}
	}
}

func (server *Server) persistFile() string {
	if server.cfg.PersistPath != "" {
		return server.cfg.PersistPath
	}
	return filepath.Join("data", "gb28181", "devices.json")
}
