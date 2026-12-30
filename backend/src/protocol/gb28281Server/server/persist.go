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

// SavePersist 将设备注册表持久化到 ism 目录。
func (server *Server) SavePersist() error {
	server.mu.RLock()
	pd := persistData{Devices: map[string]persistDevice{}}
	for id, value := range server.devices {
		pdd := persistDevice{ID: id, Name: value.Name, Account: value.Account, Addr: value.Addr, Channels: map[string]string{}}
		for cid, ch := range value.Channels {
			pdd.Channels[cid] = ch.Name
		}
		pd.Devices[id] = pdd
	}
	server.mu.RUnlock()
	path := server.persistFile()
	if err := os.MkdirAll(filepath.Dir(path), 0o755); err != nil {
		return err
	}
	data, err := json.MarshalIndent(pd, "", "  ")
	if err != nil {
		return err
	}
	return os.WriteFile(path, data, 0o644)
}

// loadPersist 启动时恢复设备注册表。
func (server *Server) loadPersist() {
	data, err := os.ReadFile(server.persistFile())
	if err != nil {
		return
	}
	var pd persistData
	if json.Unmarshal(data, &pd) != nil {
		return
	}
	server.mu.Lock()
	defer server.mu.Unlock()
	for id, pdd := range pd.Devices {
		chans := map[string]*ChannelInfo{}
		for cid, name := range pdd.Channels {
			chans[cid] = &ChannelInfo{ID: cid, Name: name, DeviceID: id, Status: "OFF"}
		}
		server.devices[id] = &DeviceInfo{ID: id, Name: pdd.Name, Account: pdd.Account,
			Addr: pdd.Addr, Channels: chans}
	}
}

func (server *Server) persistFile() string {
	if server.cfg.PersistPath != "" {
		return server.cfg.PersistPath
	}
	return filepath.Join("data", "gb28181", "devices.json")
}
