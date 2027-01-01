package netnode

import "context"

// NetNodeSyncDevicesDatas 批量同步设备键值到节点服务端。
func (fcxwebNetNodeClientCtl *FcxWebNetNodeClientCtl) NetNodeSyncDevicesDatas(ctx context.Context, devices map[string]string) error {
	if fcxwebNetNodeClientCtl == nil || fcxwebNetNodeClientCtl.isClosed() {
		return errNodeClosed
	}
	for datasKey, datasValue := range devices {
		if ctx != nil && ctx.Err() != nil {
			return ctx.Err()
		}
		if err := fcxwebNetNodeClientCtl.NetNodeSyncDevicesDatasSingle(ctx, datasKey, datasValue); err != nil {
			return err
		}
	}
	return nil
}
