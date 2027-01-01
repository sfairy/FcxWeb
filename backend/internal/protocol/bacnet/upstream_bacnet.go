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
		if clientList, err := net.Interfaces(); err == nil {
			for _, it := range clientList {
				if it.Flags&net.FlagUp == 0 {
					continue
				}
				if as, err := it.Addrs(); err == nil {
					for _, clientValue := range as {
						if ipn, ok := clientValue.(*net.IPNet); ok && ipn.IP.To4() != nil {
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
	currentClientValue, err := bacip.NewClient(iface, 0)
	if err != nil {
		return nil, err
	}
	upstreamBacnet.client = currentClientValue
	upstreamBacnet.iface = iface
	return currentClientValue, nil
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
func upstreamReadPresentValue(dev *BacnetDeviceInfo, bacnetPoint BacnetPoint) (float64, error) {
	presentValue, err := upstreamBacnetClient()
	if err != nil {
		return 0, err
	}
	currentPresentValue, err := upstreamBacnetDevice(dev)
	if err != nil {
		return 0, err
	}
	prop := bacnet.PropertyIdentifier{Type: bacnet.PropertyType(bacnetPoint.Prop)}
	if bacnetPoint.Prop == 0 {
		prop.Type = bacnet.PresentValue
	}
	ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
	defer cancel()
	previousPresentValue, err := presentValue.ReadProperty(ctx, currentPresentValue, bacip.ReadProperty{
		ObjectID: bacnet.ObjectID{Type: bacnet.ObjectType(bacnetPoint.Object), Instance: bacnet.ObjectInstance(bacnetPoint.Instance)},
		Property: prop,
	})
	if err != nil {
		return 0, err
	}
	return bacnetValueToFloat(previousPresentValue)
}

// upstreamWritePresentValue 通过上游 BACnet 客户端写入 Present_Value。
func upstreamWritePresentValue(dev *BacnetDeviceInfo, bacnetPoint BacnetPoint, count float64) error {
	presentValue, err := upstreamBacnetClient()
	if err != nil {
		return err
	}
	currentPresentValue, err := upstreamBacnetDevice(dev)
	if err != nil {
		return err
	}
	prop := bacnet.PropertyIdentifier{Type: bacnet.PropertyType(bacnetPoint.Prop)}
	if bacnetPoint.Prop == 0 {
		prop.Type = bacnet.PresentValue
	}
	ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
	defer cancel()
	return presentValue.WriteProperty(ctx, currentPresentValue, bacip.WriteProperty{
		ObjectID:      bacnet.ObjectID{Type: bacnet.ObjectType(bacnetPoint.Object), Instance: bacnet.ObjectInstance(bacnetPoint.Instance)},
		Property:      prop,
		PropertyValue: bacnet.PropertyValue{Type: bacnet.TypeReal, Value: float32(count)},
	})
}

func bacnetValueToFloat(rawFieldValue interface{}) (float64, error) {
	switch bacnetValue := rawFieldValue.(type) {
	case float32:
		return float64(bacnetValue), nil
	case float64:
		return bacnetValue, nil
	case uint16:
		return float64(bacnetValue), nil
	case uint32:
		return float64(bacnetValue), nil
	case int16:
		return float64(bacnetValue), nil
	case int32:
		return float64(bacnetValue), nil
	case uint8:
		return float64(bacnetValue), nil
	case bool:
		if bacnetValue {
			return 1, nil
		}
		return 0, nil
	default:
		return 0, fmt.Errorf("bacnet: unsupported value type %T", rawFieldValue)
	}
}
