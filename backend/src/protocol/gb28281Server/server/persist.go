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
func (s *Server) SavePersist() error {
	s.mu.RLock()
	pd := persistData{Devices: map[string]persistDevice{}}
	for id, d := range s.devices {
		pdd := persistDevice{ID: id, Name: d.Name, Account: d.Account, Addr: d.Addr, Channels: map[string]string{}}
		for cid, ch := range d.Channels {
			pdd.Channels[cid] = ch.Name
		}
		pd.Devices[id] = pdd
	}
	s.mu.RUnlock()
	path := s.persistFile()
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
func (s *Server) loadPersist() {
	data, err := os.ReadFile(s.persistFile())
	if err != nil {
		return
	}
	var pd persistData
	if json.Unmarshal(data, &pd) != nil {
		return
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	for id, pdd := range pd.Devices {
		chans := map[string]*ChannelInfo{}
		for cid, name := range pdd.Channels {
			chans[cid] = &ChannelInfo{ID: cid, Name: name, DeviceID: id, Status: "OFF"}
		}
		s.devices[id] = &DeviceInfo{ID: id, Name: pdd.Name, Account: pdd.Account,
			Addr: pdd.Addr, Channels: chans}
	}
}

func (s *Server) persistFile() string {
	if s.cfg.PersistPath != "" {
		return s.cfg.PersistPath
	}
	return filepath.Join("data", "gb28181", "devices.json")
}
