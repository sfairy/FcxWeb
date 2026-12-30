// Package bacnet —— 上游 github.com/chen-Leo/bacnet 接入。
package bacnet

import (
	"context"
	"fmt"
	"net"
	"sync"
	"time"

	"github.com/chen-Leo/bacnet"
	"github.com/chen-Leo/bacnet/bacip"
)

var upstreamBacnet = struct {
	mu     sync.Mutex
	client *bacip.Client
	iface  string
}{}

func upstreamBacnetClient() (*bacip.Client, error) {
	upstreamBacnet.mu.Lock()
	defer upstreamBacnet.mu.Unlock()
	if upstreamBacnet.client != nil {
		return upstreamBacnet.client, nil
	}
	iface := upstreamBacnet.iface
	if iface == "" {
		// 选取第一个具备 IPv4 地址的接口，回退到回环接口。
		if list, err := net.Interfaces(); err == nil {
			for _, it := range list {
				if it.Flags&net.FlagUp == 0 {
					continue
				}
				if as, err := it.Addrs(); err == nil {
					for _, a := range as {
						if ipn, ok := a.(*net.IPNet); ok && ipn.IP.To4() != nil {
							iface = it.Name
							break
						}
					}
				}
				if iface != "" {
					break
				}
			}
		}
	}
	if iface == "" {
		iface = "lo0"
	}
	c, err := bacip.NewClient(iface, 0)
	if err != nil {
		return nil, err
	}
	upstreamBacnet.client = c
	upstreamBacnet.iface = iface
	return c, nil
}

func upstreamBacnetDevice(dev *BacnetDeviceInfo) (bacnet.Device, error) {
	if dev == nil {
		return bacnet.Device{}, ErrBacnetNoDevice
	}
	addr, err := net.ResolveUDPAddr("udp4", dev.Addr)
	if err != nil {
		return bacnet.Device{}, err
	}
	return bacnet.Device{
		ID:   bacnet.ObjectID{Type: bacnet.BacnetDevice, Instance: bacnet.ObjectInstance(dev.Instance)},
		Addr: *bacnet.AddressFromUDP(*addr),
	}, nil
}

// upstreamReadPresentValue 通过上游 BACnet 客户端读取 Present_Value。
func upstreamReadPresentValue(dev *BacnetDeviceInfo, p BacnetPoint) (float64, error) {
	c, err := upstreamBacnetClient()
	if err != nil {
		return 0, err
	}
	d, err := upstreamBacnetDevice(dev)
	if err != nil {
		return 0, err
	}
	prop := bacnet.PropertyIdentifier{Type: bacnet.PropertyType(p.Prop)}
	if p.Prop == 0 {
		prop.Type = bacnet.PresentValue
	}
	ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
	defer cancel()
	val, err := c.ReadProperty(ctx, d, bacip.ReadProperty{
		ObjectID: bacnet.ObjectID{Type: bacnet.ObjectType(p.Object), Instance: bacnet.ObjectInstance(p.Instance)},
		Property: prop,
	})
	if err != nil {
		return 0, err
	}
	return bacnetValueToFloat(val)
}

// upstreamWritePresentValue 通过上游 BACnet 客户端写入 Present_Value。
func upstreamWritePresentValue(dev *BacnetDeviceInfo, p BacnetPoint, v float64) error {
	c, err := upstreamBacnetClient()
	if err != nil {
		return err
	}
	d, err := upstreamBacnetDevice(dev)
	if err != nil {
		return err
	}
	prop := bacnet.PropertyIdentifier{Type: bacnet.PropertyType(p.Prop)}
	if p.Prop == 0 {
		prop.Type = bacnet.PresentValue
	}
	ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
	defer cancel()
	return c.WriteProperty(ctx, d, bacip.WriteProperty{
		ObjectID:      bacnet.ObjectID{Type: bacnet.ObjectType(p.Object), Instance: bacnet.ObjectInstance(p.Instance)},
		Property:      prop,
		PropertyValue: bacnet.PropertyValue{Type: bacnet.TypeReal, Value: float32(v)},
	})
}

func bacnetValueToFloat(val interface{}) (float64, error) {
	switch x := val.(type) {
	case float32:
		return float64(x), nil
	case float64:
		return x, nil
	case uint16:
		return float64(x), nil
	case uint32:
		return float64(x), nil
	case int16:
		return float64(x), nil
	case int32:
		return float64(x), nil
	case uint8:
		return float64(x), nil
	case bool:
		if x {
			return 1, nil
		}
		return 0, nil
	default:
		return 0, fmt.Errorf("bacnet: unsupported value type %T", val)
	}
}
