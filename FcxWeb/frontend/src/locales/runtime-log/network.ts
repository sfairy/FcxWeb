// Runtime log localization messages: network domain.

export const messages: Record<string, ReturnType<typeof JSON.parse>> = {
"datainterface.api": {
    "zh-CN": "重新加载API接口",
    "zh-HK": "重新加載API接口",
    "en-US": "Reloading API interface"
  },
"datainterface.evt_ea4584": {
    "zh-CN": "请求{0}出错,{1}",
    "zh-HK": "請求{0}出錯,{1}",
    "en-US": "Request {0} error, {1}"
  },
"datainterface.iec104_server": {
    "zh-CN": "重新加载IEC104 Server接口",
    "zh-HK": "重新加載IEC104 Server接口",
    "en-US": "Reloading IEC104 server interface"
  },
"datainterface.modbus_rtu_server": {
    "zh-CN": "重新加载Modbus RTU Server接口",
    "zh-HK": "重新加載Modbus RTU Server接口",
    "en-US": "Reloading Modbus RTU server interface"
  },
"datainterface.modbus_tcp_server": {
    "zh-CN": "重新加载Modbus TCP Server接口",
    "zh-HK": "重新加載Modbus TCP Server接口",
    "en-US": "Reloading Modbus TCP server interface"
  },
"datainterface.mqtt": {
    "zh-CN": "MQTT 接口{0},连接成功",
    "zh-HK": "MQTT 接口{0},連接成功",
    "en-US": "MQTT interface {0}, connected"
  },
"datainterface.pusb_mqtt_connect_mqtt": {
    "zh-CN": "推送 MQTT 连接 {0}",
    "zh-HK": "推送 MQTT 連接 {0}",
    "en-US": "Pusb Mqtt Connect {0}"
  },
"netnode.config_open_failed": {
    "zh-CN": "无法打开 FcxWebNodeConfig 文件",
    "zh-HK": "無法打開 FcxWebNodeConfig 文件",
    "en-US": "cannot open FcxWebNodeConfig file"
  },
"netnode.config_read_failed": {
    "zh-CN": "无法读取 FcxWebNodeConfig 文件",
    "zh-HK": "無法讀取 FcxWebNodeConfig 文件",
    "en-US": "cannot read FcxWebNodeConfig file"
  },
"netnode.evt_95c482": {
    "zh-CN": "获取项目节点名称出错",
    "zh-HK": "獲取項目節點名稱出錯",
    "en-US": "Get project node name error"
  },
"netnode.evt_a5508c": {
    "zh-CN": "节点 {0}成功注册到远程服务器",
    "zh-HK": "節點 {0}成功註冊到遠程服務器",
    "en-US": "Node {0} registered to the remote server successfully"
  },
"netnode.evt_d570e3": {
    "zh-CN": "节点主动退出,重新加载...",
    "zh-HK": "節點主動退出,重新加載...",
    "en-US": "Node exited proactively, reloading..."
  },
"netnode.fcxweb_node_connect": {
    "zh-CN": "FcxWeb 节点连接：",
    "zh-HK": "FcxWeb 節點連接：",
    "en-US": "FcxWeb Node Connect:"
  },
"netnode.fcxwebnodeconfig": {
    "zh-CN": "不能打开FcxWebNodeConfig文件",
    "zh-HK": "不能打開FcxWebNodeConfig文件",
    "en-US": "Cannot open FcxWebNodeConfig file"
  },
"netnode.no_node_name": {
    "zh-CN": "没有配置项目节点名称 {0}",
    "zh-HK": "沒有配置項目節點名稱 {0}",
    "en-US": "Project node name is not configured {0}"
  },
"netnode.no_ping_interval": {
    "zh-CN": "工程 {0} 未配置心跳间隔",
    "zh-HK": "工程 {0} 未配置心跳間隔",
    "en-US": "ping interval is not configured for project {0}"
  },
"netnode.no_ping_timeout": {
    "zh-CN": "工程 {0} 未配置心跳超时",
    "zh-HK": "工程 {0} 未配置心跳超時",
    "en-US": "ping timeout is not configured for project {0}"
  },
"netnode.no_ping_timeout_count": {
    "zh-CN": "工程 {0} 未配置心跳超时次数",
    "zh-HK": "工程 {0} 未配置心跳超時次數",
    "en-US": "ping timeout count is not configured for project {0}"
  },
"netnode.query_static_data_failed": {
    "zh-CN": "查询静态数据失败：工程={0}，数据={1}，错误={2}",
    "zh-HK": "查詢靜態數據失敗：工程={0}，數據={1}，錯誤={2}",
    "en-US": "query static data failed: project={0}={1}={2}"
  },
"netnode.register_response_resmsg": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  },
"netnode.update_static_data_failed": {
    "zh-CN": "更新静态数据失败：工程={0}，数据={1}，值={2}，错误={3}",
    "zh-HK": "更新靜態數據失敗：工程={0}，數據={1}，值={2}，錯誤={3}",
    "en-US": "update static data failed: project={0}={1}={2}={3}"
  },
"network.error_output": {
    "zh-CN": "停止网口 error: {0}, output: {1}",
    "zh-HK": "停止網口 error: {0}, output: {1}",
    "en-US": "Stop network interface error: {0}, output: {1}"
  },
"network.error_output_2": {
    "zh-CN": "启动网卡错误 error: {0}, output: {1}",
    "zh-HK": "啟動網卡錯誤 error: {0}, output: {1}",
    "en-US": "Start network interface error: {0}, output: {1}"
  },
"network.error_output_3": {
    "zh-CN": "设置网关错误 error: {0}, output: {1}",
    "zh-HK": "設置網關錯誤 error: {0}, output: {1}",
    "en-US": "Set gateway error: {0}, output: {1}"
  },
"network.evt_7f4d0b": {
    "zh-CN": "开始初始化网络...",
    "zh-HK": "開始初始化網絡...",
    "en-US": "Initializing network..."
  },
"network.evt_f6e623": {
    "zh-CN": "设置{0}的网关地址:{1}",
    "zh-HK": "設置{0}的網關地址:{1}",
    "en-US": "Set gateway address of {0}: {1}"
  },
"network.ip_error_output": {
    "zh-CN": "设置IP地址 error: {0}, output: {1}",
    "zh-HK": "設置IP地址 error: {0}, output: {1}",
    "en-US": "Set IP address error: {0}, output: {1}"
  },
"network.ip_mask": {
    "zh-CN": "设置{0}的IP地址:{1},Mask:{2}",
    "zh-HK": "設置{0}的IP地址:{1},Mask:{2}",
    "en-US": "Set IP address of {0}: {1}, mask: {2}"
  },
"network.mac": {
    "zh-CN": "设置{0}的MAC地址:{1}",
    "zh-HK": "設置{0}的MAC地址:{1}",
    "en-US": "Set MAC address of {0}: {1}"
  },
"network.mac_error_output": {
    "zh-CN": "设置MAC地址错误 error: {0}, output: {1}",
    "zh-HK": "設置MAC地址錯誤 error: {0}, output: {1}",
    "en-US": "Set MAC address error: {0}, output: {1}"
  },
"netnode_client.connect_failed": {
    "zh-CN": "网络节点客户端连接失败",
    "zh-HK": "網絡節點客户端連接失敗",
    "en-US": "Network node client connection failed"
  },
"netnode_client.manual_exit": {
    "zh-CN": "网络节点客户端已主动退出",
    "zh-HK": "網絡節點客户端已主動退出",
    "en-US": "Network node client exited manually"
  },
"netnode_client.ping_timeout": {
    "zh-CN": "网络节点客户端心跳超时",
    "zh-HK": "網絡節點客户端心跳逾時",
    "en-US": "Network node client heartbeat timed out"
  },
"netnode_server.ping_timeout": {
    "zh-CN": "网络节点服务端心跳超时，连接已断开",
    "zh-HK": "網絡節點服務端心跳逾時，連接已中斷",
    "en-US": "Network node server heartbeat timed out; connection lost"
  }
};
