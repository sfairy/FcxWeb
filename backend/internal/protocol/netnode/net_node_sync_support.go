package netnode

import "context"

// NetNodeSyncDevicesDatas 批量同步设备键值到节点服务端。
func (iSMNetNodeClientCtl *ISMNetNodeClientCtl) NetNodeSyncDevicesDatas(ctx context.Context, devices map[string]string) error {
	if iSMNetNodeClientCtl == nil || iSMNetNodeClientCtl.isClosed() {
		return errNodeClosed
	}
	for datasKey, datasValue := range devices {
		if ctx != nil && ctx.Err() != nil {
			return ctx.Err()
		}
		if err := iSMNetNodeClientCtl.NetNodeSyncDevicesDatasSingle(ctx, datasKey, datasValue); err != nil {
			return err
		}
	}
	return nil
}
