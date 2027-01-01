// Runtime log localization messages: common domain.

export const messages: Record<string, ReturnType<typeof JSON.parse>> = {
"common.history_batch_write_failed": {
    "zh-CN": "批量写入历史数据失败: {0}",
    "zh-HK": "批量寫入歷史數據失敗: {0}",
    "en-US": "Batch write history data failed: {0}"
  },
"common.history_capacity_check_failed": {
    "zh-CN": "检查历史 LevelDB 容量失败，路径：{0}，错误：{1}",
    "zh-HK": "檢查歷史 LevelDB 容量失敗，路徑：{0}，錯誤：{1}",
    "en-US": "check history LevelDB capacity failed, path:{0}:{1}"
  },
"common.history_db_capacity_recovered": {
    "zh-CN": "历史 LevelDB 容量已恢复，已用：{0}，上限：{1}",
    "zh-HK": "歷史 LevelDB 容量已恢復，已用：{0}，上限：{1}",
    "en-US": "history LevelDB capacity recovered, usage_bytes:{0}:{1}"
  },
"common.history_db_deleting": {
    "zh-CN": "删除数据目录，重启启动",
    "zh-HK": "刪除數據目錄，重啟啟動",
    "en-US": "Data directory removed, restarting"
  },
"common.history_db_open_failed": {
    "zh-CN": "打开历史数据文件出错 {0}",
    "zh-HK": "打開歷史數據文件出錯 {0}",
    "en-US": "Open history data file error {0}"
  },
"common.history_db_recover_failed": {
    "zh-CN": "修复历史数据文件失败 {0}",
    "zh-HK": "修復歷史數據文件失敗 {0}",
    "en-US": "Repair history data file failed {0}"
  },
"common.history_db_recovered": {
    "zh-CN": "修复历史数据文件完成",
    "zh-HK": "修復歷史數據文件完成",
    "en-US": "History data file repair completed"
  },
"common.history_db_recovering": {
    "zh-CN": "尝试修复摔坏的历史数据文件",
    "zh-HK": "嘗試修復摔壞的歷史數據文件",
    "en-US": "Trying to repair the corrupted history data file"
  },
"common.history_db_soft_limit": {
    "zh-CN": "历史 LevelDB 达到软水位，已用：{0}，软限制：{1}，硬限制：{2}，详情：{3}",
    "zh-HK": "歷史 LevelDB 達到軟水位，已用：{0}，軟限制：{1}，硬限制：{2}，詳情：{3}",
    "en-US": "history LevelDB soft watermark reached, usage_bytes:{0}_limit_bytes:{1}_limit_bytes:{2}:{3}"
  },
"common.history_hard_watermark": {
    "zh-CN": "历史 LevelDB 达到硬水位，已用：{0}，限制：{1}，详情：{2}；新的历史写入将被限流",
    "zh-HK": "歷史 LevelDB 達到硬水位，已用：{0}，限制：{1}，詳情：{2}；新的歷史寫入將被限流",
    "en-US": "history LevelDB hard watermark reached, usage_bytes:{0}_limit_bytes:{1}:{2}; new history writes are throttled"
  },
"common.history_serialize_failed": {
    "zh-CN": "序列化历史数据失败: {0}",
    "zh-HK": "序列化歷史數據失敗: {0}",
    "en-US": "Serialize history data failed: {0}"
  },
"controller.codecs_error": {
    "zh-CN": "编解码错误",
    "zh-HK": "編解碼錯誤",
    "en-US": "Codecs Error"
  },
"controller.comli_device_config_validation": {
    "zh-CN": "COMLI 设备配置校验失败：名称={0}，项目={1}，原因={2}",
    "zh-HK": "COMLI 設備配置校驗失敗：名稱={0}，項目={1}，原因={2}",
    "en-US": "COMLI device config validation failed: name={0}={1}={2}"
  },
"controller.copyfile": {
    "zh-CN": "复制文件失败",
    "zh-HK": "複製文件失敗",
    "en-US": "copyfile"
  },
"controller.create_gb28181_stream_request": {
    "zh-CN": "创建 GB28181 流请求失败：{0}",
    "zh-HK": "創建 GB28181 流請求失敗：{0}",
    "en-US": "create GB28181 stream request failed: {0}"
  },
"controller.ethernet_ip_device_config": {
    "zh-CN": "EtherNet/IP 设备配置校验失败：名称={0}，项目={1}，原因={2}",
    "zh-HK": "EtherNet/IP 設備配置校驗失敗：名稱={0}，項目={1}，原因={2}",
    "en-US": "EtherNet/IP device config validation failed: name={0}={1}={2}"
  },
"controller.evt_89ab69": {
    "zh-CN": "系统时间设置成功",
    "zh-HK": "系統時間設置成功",
    "en-US": "System time set successfully"
  },
"controller.evt_8cabfd": {
    "zh-CN": "解析配置数据失败:",
    "zh-HK": "解析配置數據失敗:",
    "en-US": "Parse configuration data failed:"
  },
"controller.evt_9564c9": {
    "zh-CN": "配置更新,准备重启启动...",
    "zh-HK": "配置更新,準備重啟啟動...",
    "en-US": "Configuration updated, preparing to restart..."
  },
"controller.evt_a79e44": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  },
"controller.evt_d5f62a": {
    "zh-CN": "升级下载路径",
    "zh-HK": "升級下載路徑",
    "en-US": "Upgrade download path"
  },
"controller.fins_devicetype": {
    "zh-CN": "FINS采集重载请求: deviceType={0}",
    "zh-HK": "FINS採集重載請求: deviceType={0}",
    "en-US": "FINS collector reload request: deviceType={0}"
  },
"controller.fins_name_project_devicetype": {
    "zh-CN": "FINS后台设备新增成功: name={0}={1}={2}={3}={4}={5}",
    "zh-HK": "FINS後台設備新增成功: name={0}={1}={2}={3}={4}={5}",
    "en-US": "FINS backend device added: name={0}, project={1}, device={2}, ip={3}, port={4}, id={5}"
  },
"controller.fins_name_project_muid": {
    "zh-CN": "FINS后台设备配置校验失败: name={0}={1}={2}={3}",
    "zh-HK": "FINS後台設備配置校驗失敗: name={0}={1}={2}={3}",
    "en-US": "FINS backend device config validation failed: name={0}, project={1}, device={2}, reason={3}"
  },
"controller.get_network_addr_failed": {
    "zh-CN": "获取网络地址失败：{0}",
    "zh-HK": "獲取網絡地址失敗：{0}",
    "en-US": "get network addr failed: {0}"
  },
"controller.get_network_info_failed": {
    "zh-CN": "获取网络信息失败：{0}",
    "zh-HK": "獲取網絡信息失敗：{0}",
    "en-US": "get network info failed: {0}"
  },
"controller.invalid_gb28181server_address": {
    "zh-CN": "GB28181Server 地址无效：{0}",
    "zh-HK": "GB28181Server 地址無效：{0}",
    "en-US": "invalid GB28181Server address: {0}"
  },
"controller.muxer_writeheader": {
    "zh-CN": "混流器写入头部失败",
    "zh-HK": "混流器寫入頭部失敗",
    "en-US": "muxer.WriteHeader"
  },
"controller.novideo": {
    "zh-CN": "无视频流",
    "zh-HK": "無視頻流",
    "en-US": "noVideo"
  },
"controller.opc_ua_server": {
    "zh-CN": "OPC UA Server配置文件丢失",
    "zh-HK": "OPC UA Server配置文件丟失",
    "en-US": "OPC UA server config file is missing"
  },
"controller.opcua": {
    "zh-CN": "保存OPCUA配置文件失败:",
    "zh-HK": "保存OPCUA配置文件失敗:",
    "en-US": "Save OPC UA config file failed:"
  },
"controller.opcua_2": {
    "zh-CN": "OPCUA配置更新,准备重启...",
    "zh-HK": "OPCUA配置更新,準備重啟...",
    "en-US": "OPC UA configuration updated, preparing to restart..."
  },
"controller.proxy_gb28181_stream_failed": {
    "zh-CN": "代理 GB28181 流失败：{0}",
    "zh-HK": "代理 GB28181 流失敗：{0}",
    "en-US": "proxy GB28181 stream failed: {0}"
  },
"controller.refresh_opc_ua_published": {
    "zh-CN": "导入工程后刷新 OPC UA 发布节点失败：工程={0}，错误={1}",
    "zh-HK": "導入工程後刷新 OPC UA 發佈節點失敗：工程={0}，錯誤={1}",
    "en-US": "refresh OPC UA published nodes after project import failed: project={0}={1}"
  },
"controller.register_imported_project_task": {
    "zh-CN": "注册导入工程的任务计划失败：工程={0}，错误={1}",
    "zh-HK": "註冊導入工程的任務計劃失敗：工程={0}，錯誤={1}",
    "en-US": "register imported project task plans failed: project={0}={1}"
  },
"controller.request_gb28181_stream_failed": {
    "zh-CN": "请求 GB28181 流失败：{0}",
    "zh-HK": "請求 GB28181 流失敗：{0}",
    "en-US": "request GB28181 stream failed: {0}"
  },
"controller.stream_not_found": {
    "zh-CN": "未找到视频流",
    "zh-HK": "未找到視頻流",
    "en-US": "Stream Not Found"
  },
"controller.suuid_stream_codec_not": {
    "zh-CN": "{0} 未找到流编解码器",
    "zh-HK": "{0} 未找到流編解碼器",
    "en-US": "{0} Stream Codec Not Found"
  },
"controller.suuid_stream_not_found": {
    "zh-CN": "{0} 未找到视频流",
    "zh-HK": "{0} 未找到視頻流",
    "en-US": "{0} Stream Not Found"
  },
"controller.suuid_write": {
    "zh-CN": "{0}：{1}",
    "zh-HK": "{0}：{1}",
    "en-US": "{0}: {1}"
  },
"controller.suuid_write_2": {
    "zh-CN": "{0} 写入失败：{1}",
    "zh-HK": "{0} 寫入失敗：{1}",
    "en-US": "{0} write failed: {1}"
  },
"controller.suuid_writeheader": {
    "zh-CN": "{0}：{1}",
    "zh-HK": "{0}：{1}",
    "en-US": "{0}: {1}"
  },
"controller.suuid_writeheader_2": {
    "zh-CN": "{0} 写入头信息失败：{1}",
    "zh-HK": "{0} 寫入標頭資訊失敗：{1}",
    "en-US": "{0} write header failed: {1}"
  },
"controller.suuid_writepacket": {
    "zh-CN": "{0}：{1}",
    "zh-HK": "{0}：{1}",
    "en-US": "{0}: {1}"
  },
"controller.track": {
    "zh-CN": "视频轨道",
    "zh-HK": "視頻軌道",
    "en-US": "Track"
  },
"controller.websocket_message_send": {
    "zh-CN": "WebSocket 消息发送失败",
    "zh-HK": "WebSocket 消息發送失敗",
    "en-US": "websocket.Message.Send"
  },
"controller.writing_file_failed": {
    "zh-CN": "写入文件失败：{0}",
    "zh-HK": "寫入文件失敗：{0}",
    "en-US": "Writing to file failed: {0}"
  },
"flow.load_published_flow_failed": {
    "zh-CN": "加载已发布流程失败：工程={0}，流程={1}，错误={2}",
    "zh-HK": "加載已發佈流程失敗：工程={0}，流程={1}，錯誤={2}",
    "en-US": "load published flow failed: project={0}={1}={2}"
  },
"flow.alarm_input_failed": {
    "zh-CN": "流程告警输入执行失败",
    "zh-HK": "流程告警輸入執行失敗",
    "en-US": "Flow alarm input failed"
  },
"flow.device_input_failed": {
    "zh-CN": "流程设备输入执行失败",
    "zh-HK": "流程設備輸入執行失敗",
    "en-US": "Flow device input failed"
  },
"flow.monitor_input_failed": {
    "zh-CN": "流程监测输入执行失败",
    "zh-HK": "流程監測輸入執行失敗",
    "en-US": "Flow monitor input failed"
  }
};
