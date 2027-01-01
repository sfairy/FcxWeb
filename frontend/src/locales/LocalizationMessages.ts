// Recovered webpack module 12a53 from chunk-6a3298eb.
// Extracted shared module 12a53
import type { DynamicValue } from "@/types/dynamic";
export const version = 1;
export const defaultLang = "zh-CN";
export const notes = "前端独立维护的运行日志多语言目录。占位符 {0} {1} 使用运行日志接口 contextJson.params 中的参数。";
export const messages: Record<string, DynamicValue> = {
  "alarm.alarm_notice_script_execute": {
    "zh-CN": "{0}，告警通知脚本执行错误：{1}",
    "zh-HK": "{0}，告警通知腳本執行錯誤：{1}",
    "en-US": "{0},Alarm notice script execute error: {1}"
  },
  "alarm.evt_17f2ef": {
    "zh-CN": "收件人：{0}，邮件发送失败：{1}",
    "zh-HK": "收件人：{0}，電郵傳送失敗：{1}",
    "en-US": "Email to {0} failed: {1}"
  },
  "alarm.evt_17f2ef_2": {
    "zh-CN": "邮件已成功发送给 {0}",
    "zh-HK": "電郵已成功傳送給 {0}",
    "en-US": "Email sent to {0} successfully"
  },
  "alarm.evt_f3fbdb": {
    "zh-CN": "查询告警通知脚本失败:",
    "zh-HK": "查詢告警通知腳本失敗:",
    "en-US": "Query alarm notice script failed:"
  },
  "bacnet.bacnet": {
    "zh-CN": "不支持的BACnet对象类型: {0}",
    "zh-HK": "不支持的BACnet對象類型: {0}",
    "en-US": "Unsupported BACnet object type: {0}"
  },
  "bacnet.bacnet_2": {
    "zh-CN": "创建BACnet客户端失败: {0},{1}",
    "zh-HK": "創建BACnet客户端失敗: {0},{1}",
    "en-US": "Create BACnet client failed: {0}, {1}"
  },
  "bacnet.bacnet_3": {
    "zh-CN": "BACnet d端口错误: {0},{1}",
    "zh-HK": "BACnet d連接埠錯誤: {0},{1}",
    "en-US": "BACnet port error: {0}, {1}"
  },
  "bacnet.bacnet_4": {
    "zh-CN": "设备{0}的BACnet客户端已关闭",
    "zh-HK": "設備{0}的BACnet客户端已關閉",
    "en-US": "BACnet client of device {0} has been closed"
  },
  "bacnet.bacnet_datauuid": {
    "zh-CN": "查询BACnet写数据配置失败: {0}, DataUuid: {1}",
    "zh-HK": "查詢BACnet寫數據配置失敗: {0}, DataUuid: {1}",
    "en-US": "Query BACnet write config failed: {0}, DataUuid: {1}"
  },
  "bacnet.bacnet_datauuid_device_uuid": {
    "zh-CN": "获取BACnet客户端失败: {0}, DataUuid: {1}, device_uuid: {2}",
    "zh-HK": "獲取BACnet客户端失敗: {0}, DataUuid: {1}, device_uuid: {2}",
    "en-US": "Get BACnet client failed: {0}, DataUuid: {1}, device_uuid: {2}"
  },
  "bacnet.bacnet_datauuid_value_object": {
    "zh-CN": "BACnet写数据成功: DataUuid: {0}, Value: {1}, Object: {2}",
    "zh-HK": "BACnet寫數據成功: DataUuid: {0}, Value: {1}, Object: {2}",
    "en-US": "BACnet write succeeded: DataUuid: {0}, Value: {1}, Object: {2}"
  },
  "bacnet.bacnet_device_uuid": {
    "zh-CN": "BACnet客户端缓存类型错误, device_uuid: {0}",
    "zh-HK": "BACnet客户端快取類型錯誤, device_uuid: {0}",
    "en-US": "BACnet client cache type error, device_uuid: {0}"
  },
  "bacnet.bacnet_ip": {
    "zh-CN": "BACnet IP 地址错误: {0},{1}",
    "zh-HK": "BACnet IP 地址錯誤: {0},{1}",
    "en-US": "BACnet IP address error: {0}, {1}"
  },
  "bacnet.bacnet_ip_ipv4": {
    "zh-CN": "BACnet IP地址格式错误（非合法IPv4地址）: {0},{1}",
    "zh-HK": "BACnet IP地址格式錯誤（非合法IPv4地址）: {0},{1}",
    "en-US": "Invalid BACnet IP address format (not a valid IPv4 address): {0}, {1}"
  },
  "bacnet.bacnet_ip_ipv4_2": {
    "zh-CN": "BACnet IP地址非IPv4格式: {0},{1}",
    "zh-HK": "BACnet IP地址非IPv4格式: {0},{1}",
    "en-US": "BACnet IP address is not IPv4: {0}, {1}"
  },
  "bacnet.bacnet_json": {
    "zh-CN": "解析{0}的BACnet的额外数据:{1}错误,不是标准的JSON格式",
    "zh-HK": "解析{0}的BACnet的額外數據:{1}錯誤,不是標準的JSON格式",
    "en-US": "Failed to parse extra BACnet data of {0}: {1}, not a valid JSON"
  },
  "bacnet.bacnet_object_value": {
    "zh-CN": "BACnet写属性失败: {0}, Object: {1}, Value: {2}",
    "zh-HK": "BACnet寫屬性失敗: {0}, Object: {1}, Value: {2}",
    "en-US": "BACnet write property failed: {0}, Object: {1}, Value: {2}"
  },
  "bacnet.datauuid_device_uuid_datauuid": {
    "zh-CN": "未查询到DataUuid对应的device_uuid, DataUuid: {0}",
    "zh-HK": "未查詢到DataUuid對應的device_uuid, DataUuid: {0}",
    "en-US": "No device_uuid found for DataUuid, DataUuid: {0}"
  },
  "bacnet.evt_183ec9": {
    "zh-CN": "多状态输出值必须为整数，当前值: {0}",
    "zh-HK": "多狀態輸出值必須為整數，當前值: {0}",
    "en-US": "Multi-state output value must be an integer, current value: {0}"
  },
  "bacnet.evt_9b8d49": {
    "zh-CN": "读取值失败: {0},{1},{2}",
    "zh-HK": "讀取值失敗: {0},{1},{2}",
    "en-US": "Read value failed: {0}, {1}, {2}"
  },
  "bacnet.evt_cab159": {
    "zh-CN": "开关量值只能是0或1，当前值: {0}",
    "zh-HK": "開關量值只能是0或1，當前值: {0}",
    "en-US": "Boolean value must be 0 or 1, current value: {0}"
  },
  "bacnet.mo": {
    "zh-CN": "MO值必须大于等于1，当前值: {0}",
    "zh-HK": "MO值必須大於或等於1，當前值: {0}",
    "en-US": "MO value must be at least 1, current value: {0}"
  },
  "bacnet.objid_name_err_error": {
    "zh-CN": "{0}转换表达式错误：{1}",
    "zh-HK": "{0}轉換表達式錯誤：{1}",
    "en-US": "{0} conversion expression error: {1}"
  },
  "bacnet.objid_name_exler_error": {
    "zh-CN": "{0}转换表达式执行错误：{1}",
    "zh-HK": "{0}轉換表達式執行錯誤：{1}",
    "en-US": "{0} conversion expression execution error: {1}"
  },
  "bacnet.value": {
    "zh-CN": "转换模拟量值失败: {0}, Value: {1}",
    "zh-HK": "轉換模擬量值失敗: {0}, Value: {1}",
    "en-US": "Convert analog value failed: {0}, Value: {1}"
  },
  "bacnet.value_2": {
    "zh-CN": "转换开关量值失败: {0}, Value: {1}",
    "zh-HK": "轉換開關量值失敗: {0}, Value: {1}",
    "en-US": "Convert boolean value failed: {0}, Value: {1}"
  },
  "bacnet.value_3": {
    "zh-CN": "转换多状态输出值失败: {0}, Value: {1}",
    "zh-HK": "轉換多狀態輸出值失敗: {0}, Value: {1}",
    "en-US": "Convert multi-state output value failed: {0}, Value: {1}"
  },
  "cjt188.cjt188": {
    "zh-CN": "CJT188串包重试后读取成功,设备:{0},地址:{1},数据标识:{2},重试次数:{3}",
    "zh-HK": "CJT188串包重試後讀取成功,設備:{0},地址:{1},數據標識:{2},重試次數:{3}",
    "en-US": "CJT188 read succeeded after retry, device: {0}, address: {1}, data id: {2}, retries: {3}"
  },
  "cjt188.cjt188_2": {
    "zh-CN": "CJT188检测到串包,丢弃响应并重试,设备:{0},地址:{1},数据标识:{2},重试:{3}/2,校验:{4}",
    "zh-HK": "CJT188檢測到串包,丟棄響應並重試,設備:{0},地址:{1},數據標識:{2},重試:{3}/2,校驗:{4}",
    "en-US": "CJT188 detected interleaved packet, discarding response and retrying, device: {0}, address: {1}, data id: {2}, retry: {3}/2, checksum: {4}"
  },
  "cjt188.cjt188_server_recv_id": {
    "zh-CN": "CJT188 服务端接收 ID",
    "zh-HK": "CJT188 服務端接收 ID",
    "en-US": "CJT188 Server Recv ID"
  },
  "cjt188.evt_161c49": {
    "zh-CN": "设备:{0},地址:{1},设备已连接",
    "zh-HK": "設備:{0},地址:{1},設備已連接",
    "en-US": "Device: {0}, address: {1}, device connected"
  },
  "cjt188.modbus_json": {
    "zh-CN": "解析{0}的modbus的额外数据:{1}错误,不是标准的JSON格式",
    "zh-HK": "解析{0}的modbus的額外數據:{1}錯誤,不是標準的JSON格式",
    "en-US": "Failed to parse extra Modbus data of {0}: {1}, not a valid JSON"
  },
  "cjt188.serial_connect_failed": {
    "zh-CN": "连接失败：{0}",
    "zh-HK": "連接失敗：{0}",
    "en-US": "connect failed: {0}"
  },
  "cjt188.tcp_server_start_failed": {
    "zh-CN": "CJT188 TCP 服务启动失败：{0}",
    "zh-HK": "CJT188 TCP 服務啟動失敗：{0}",
    "en-US": "CJT188 TCP server start failed: {0}"
  },
  "comli.abb_comli_collector_started": {
    "zh-CN": "ABB COMLI 采集器已启动",
    "zh-HK": "ABB COMLI 採集器已啟動",
    "en-US": "ABB COMLI collector started"
  },
  "comli.connect_failed": {
    "zh-CN": "连接 ABB COMLI 设备失败：设备={0}，错误={1}",
    "zh-HK": "連接 ABB COMLI 設備失敗：設備={0}，錯誤={1}",
    "en-US": "connect ABB COMLI device failed: device={0}={1}"
  },
  "comli.load_devices_failed": {
    "zh-CN": "加载 COMLI 设备失败：{0}",
    "zh-HK": "加載 COMLI 設備失敗：{0}",
    "en-US": "load COMLI devices failed: {0}"
  },
  "comli.load_points_failed": {
    "zh-CN": "加载 COMLI 点位失败：设备={0}，错误={1}",
    "zh-HK": "加載 COMLI 點位失敗：設備={0}，錯誤={1}",
    "en-US": "load COMLI points failed: device={0}={1}"
  },
  "comli.read_failed": {
    "zh-CN": "读取 ABB COMLI 设备失败：设备={0}，错误={1}",
    "zh-HK": "讀取 ABB COMLI 設備失敗：設備={0}，錯誤={1}",
    "en-US": "read ABB COMLI device failed: device={0}={1}"
  },
  "comli.write_failed": {
    "zh-CN": "写入 ABB COMLI 点位失败：设备={0}，点位={1}，错误={2}",
    "zh-HK": "寫入 ABB COMLI 點位失敗：設備={0}，點位={1}，錯誤={2}",
    "en-US": "write ABB COMLI point failed: device={0}={1}={2}"
  },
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
  "dealwithcustomdata.dealwithcustomdata_name_err_error": {
    "zh-CN": "{0}转换表达式错误：{1}",
    "zh-HK": "{0}轉換表達式錯誤：{1}",
    "en-US": "{0} conversion expression error: {1}"
  },
  "dealwithcustomdata.dealwithcustomdata_name_exler_error": {
    "zh-CN": "{0}转换表达式执行错误：{1}",
    "zh-HK": "{0}轉換表達式執行錯誤：{1}",
    "en-US": "{0} conversion expression execution error: {1}"
  },
  "dealwithcustomdata.evt_4e1889": {
    "zh-CN": "自定义数据数据处理已经启动",
    "zh-HK": "自定義數據數據處理已經啟動",
    "en-US": "Custom data processing started"
  },
  "dlt645.address_name_err_error": {
    "zh-CN": "{0}转换表达式错误：{1}",
    "zh-HK": "{0}轉換表達式錯誤：{1}",
    "en-US": "{0} conversion expression error: {1}"
  },
  "dlt645.address_name_exler_error": {
    "zh-CN": "{0}转换表达式执行错误：{1}",
    "zh-HK": "{0}轉換表達式執行錯誤：{1}",
    "en-US": "{0} conversion expression execution error: {1}"
  },
  "dlt645.dlt645": {
    "zh-CN": "DLT645串包重试后读取成功,设备:{0},地址:{1},数据标识:{2},重试次数:{3}",
    "zh-HK": "DLT645串包重試後讀取成功,設備:{0},地址:{1},數據標識:{2},重試次數:{3}",
    "en-US": "DLT645 read succeeded after retry, device: {0}, address: {1}, data id: {2}, retries: {3}"
  },
  "dlt645.dlt645_2": {
    "zh-CN": "DLT645检测到串包,丢弃响应并重试,设备:{0},地址:{1},数据标识:{2},重试:{3}/2,校验:{4}",
    "zh-HK": "DLT645檢測到串包,丟棄響應並重試,設備:{0},地址:{1},數據標識:{2},重試:{3}/2,校驗:{4}",
    "en-US": "DLT645 detected interleaved packet, discarding response and retrying, device: {0}, address: {1}, data id: {2}, retry: {3}/2, checksum: {4}"
  },
  "dlt645.dlt645_log_file_open": {
    "zh-CN": "DLT645 日志文件打开失败：{0}",
    "zh-HK": "DLT645 日誌文件打開失敗：{0}",
    "en-US": "DLT645 log file open failed: {0}"
  },
  "dlt645.dlt645_server_recv_id": {
    "zh-CN": "DLT645 服务端接收 ID",
    "zh-HK": "DLT645 服務端接收 ID",
    "en-US": "DLT645 Server Recv ID"
  },
  "dlt645.evt_1dfe53": {
    "zh-CN": "设备:{0},地址:{1},设备已连接",
    "zh-HK": "設備:{0},地址:{1},設備已連接",
    "en-US": "Device: {0}, address: {1}, device connected"
  },
  "dlt645.modbus_json": {
    "zh-CN": "解析{0}的modbus的额外数据:{1}错误,不是标准的JSON格式",
    "zh-HK": "解析{0}的modbus的額外數據:{1}錯誤,不是標準的JSON格式",
    "en-US": "Failed to parse extra Modbus data of {0}: {1}, not a valid JSON"
  },
  "dlt645.save_history_failed": {
    "zh-CN": "保存 DLT645 定时历史数据失败：{0}",
    "zh-HK": "保存 DLT645 定時歷史數據失敗：{0}",
    "en-US": "save DLT645 timed history failed: {0}"
  },
  "dlt645.serial_connect_failed": {
    "zh-CN": "连接失败：{0}",
    "zh-HK": "連接失敗：{0}",
    "en-US": "connect failed: {0}"
  },
  "dlt645.tcp_server_start_failed": {
    "zh-CN": "DLT645 TCP 服务启动失败：{0}",
    "zh-HK": "DLT645 TCP 服務啟動失敗：{0}",
    "en-US": "DLT645 TCP server start failed: {0}"
  },
  "dnp3.adapter_exe_not_found": {
    "zh-CN": "未找到 DNP3 适配器可执行文件：{0}",
    "zh-HK": "未找到 DNP3 適配器可執行文件：{0}",
    "en-US": "DNP3 adapter executable not found: {0}"
  },
  "dnp3.adapter_exited": {
    "zh-CN": "DNP3 适配器已退出：{0}",
    "zh-HK": "DNP3 適配器已退出：{0}",
    "en-US": "DNP3 adapter exited: {0}"
  },
  "dnp3.adapter_exited_2": {
    "zh-CN": "DNP3 适配器已退出",
    "zh-HK": "DNP3 適配器已退出",
    "en-US": "DNP3 adapter exited"
  },
  "dnp3.adapter_not_ready": {
    "zh-CN": "DNP3 适配器健康检查尚未就绪",
    "zh-HK": "DNP3 適配器健康檢查尚未就緒",
    "en-US": "DNP3 adapter health check is not ready yet"
  },
  "dnp3.adapter_start_failed": {
    "zh-CN": "DNP3 适配器启动失败：{0}",
    "zh-HK": "DNP3 適配器啟動失敗：{0}",
    "en-US": "DNP3 adapter start failed: {0}"
  },
  "dnp3.adapter_start_failed_2": {
    "zh-CN": "DNP3 {0} 启动适配器失败 {1}",
    "zh-HK": "DNP3 {0} 啟動適配器失敗 {1}",
    "en-US": "DNP3 {0} adapter start failed: {1}"
  },
  "dnp3.adapter_started": {
    "zh-CN": "DNP3 适配器已启动：{0}",
    "zh-HK": "DNP3 適配器已啟動：{0}",
    "en-US": "DNP3 adapter started: {0}"
  },
  "dnp3.dnp3": {
    "zh-CN": "DNP3采集任务已刷新",
    "zh-HK": "DNP3採集任務已刷新",
    "en-US": "DNP3 collection task refreshed"
  },
  "dnp3.dnp3_adapter_auto_start": {
    "zh-CN": "DNP3 适配器自动启动已禁用",
    "zh-HK": "DNP3 適配器自動啟動已禁用",
    "en-US": "DNP3 adapter auto start disabled"
  },
  "dnp3.log_dir_create_failed": {
    "zh-CN": "创建日志目录失败：{0}",
    "zh-HK": "創建日誌目錄失敗：{0}",
    "en-US": "create logs directory failed: {0}"
  },
  "dnp3.log_file_open_failed": {
    "zh-CN": "打开 DNP3 适配器日志失败：{0}",
    "zh-HK": "打開 DNP3 適配器日誌失敗：{0}",
    "en-US": "open DNP3 adapter log failed: {0}"
  },
  "dnp3.write_failed": {
    "zh-CN": "DNP3 写入值失败：{0}",
    "zh-HK": "DNP3 寫入值失敗：{0}",
    "en-US": "DNP3 write value failed: {0}"
  },
  "ethernetip.clear_offline_failed": {
    "zh-CN": "清理 EtherNet/IP 离线值失败：工程={0}，设备={1}，错误={2}",
    "zh-HK": "清理 EtherNet/IP 離線值失敗：工程={0}，設備={1}，錯誤={2}",
    "en-US": "clear offline EtherNet/IP values failed: project={0}={1}={2}"
  },
  "ethernetip.ethernet_ip_collector_started": {
    "zh-CN": "EtherNet/IP 采集器已启动",
    "zh-HK": "EtherNet/IP 採集器已啟動",
    "en-US": "EtherNet/IP collector started"
  },
  "ethernetip.load_devices_failed": {
    "zh-CN": "加载 EtherNet/IP 设备失败：{0}",
    "zh-HK": "加載 EtherNet/IP 設備失敗：{0}",
    "en-US": "load EtherNet/IP devices failed: {0}"
  },
  "ethernetip.load_points_failed": {
    "zh-CN": "加载 EtherNet/IP 点位失败：设备={0}，错误={1}",
    "zh-HK": "加載 EtherNet/IP 點位失敗：設備={0}，錯誤={1}",
    "en-US": "load EtherNet/IP points failed: device={0}={1}"
  },
  "fins.clear_offline_fins_values": {
    "zh-CN": "清理 FINS 离线值失败：工程={0}，设备={1}，错误={2}",
    "zh-HK": "清理 FINS 離線值失敗：工程={0}，設備={1}，錯誤={2}",
    "en-US": "clear offline FINS values failed: project={0}={1}={2}"
  },
  "fins.fins": {
    "zh-CN": "FINS采集重载: 关闭当前采集通道",
    "zh-HK": "FINS採集重載: 關閉當前採集通道",
    "en-US": "FINS collector reload: closing current collection channel"
  },
  "fins.fins_2": {
    "zh-CN": "FINS采集任务已停止，准备重新加载设备",
    "zh-HK": "FINS採集任務已停止，準備重新加載設備",
    "en-US": "FINS collection task stopped, preparing to reload devices"
  },
  "fins.fins_3": {
    "zh-CN": "FINS采集器等待数据库恢复",
    "zh-HK": "FINS採集器等待數據庫恢復",
    "en-US": "FINS collector waiting for database recovery"
  },
  "fins.fins_bit_write_failed": {
    "zh-CN": "FINS 位写入失败：",
    "zh-HK": "FINS 位寫入失敗：",
    "en-US": "FINS bit write failed:"
  },
  "fins.fins_byte_write_failed": {
    "zh-CN": "FINS 字节写入失败：",
    "zh-HK": "FINS 位元組寫入失敗：",
    "en-US": "FINS byte write failed:"
  },
  "fins.fins_collector_started": {
    "zh-CN": "FINS 采集器已启动",
    "zh-HK": "FINS 採集器已啟動",
    "en-US": "FINS collector started"
  },
  "fins.fins_count": {
    "zh-CN": "FINS采集器加载设备完成 count={0}",
    "zh-HK": "FINS採集器加載設備完成 count={0}",
    "en-US": "FINS collector loaded devices, count={0}"
  },
  "fins.fins_error": {
    "zh-CN": "FINS采集器加载设备失败 error={0}",
    "zh-HK": "FINS採集器加載設備失敗 error={0}",
    "en-US": "FINS collector load devices failed, error={0}"
  },
  "fins.fins_name_uuid_project": {
    "zh-CN": "FINS设备跳过: name={0}={1}={2}=0",
    "zh-HK": "FINS設備跳過: name={0}={1}={2}=0",
    "en-US": "FINS device skipped: name={0}, project={1}, device={2}, enabled=0"
  },
  "fins.fins_name_uuid_project_10": {
    "zh-CN": "FINS采集轮次完成: name={0}={1}={2}={3}={4}={5}={6}={7}={8}={9}={10}={11}={12}={13}",
    "zh-HK": "FINS採集輪次完成: name={0}={1}={2}={3}={4}={5}={6}={7}={8}={9}={10}={11}={12}={13}",
    "en-US": "FINS collection round completed: name={0}, {1}, {2}, {3}, {4}, {5}, {6}, {7}, {8}, {9}, {10}, {11}, {12}, {13}"
  },
  "fins.fins_name_uuid_project_2": {
    "zh-CN": "FINS设备加载点位失败: name={0}={1}={2}={3}",
    "zh-HK": "FINS設備加載點位失敗: name={0}={1}={2}={3}",
    "en-US": "FINS device load points failed: name={0}, project={1}, device={2}, error={3}"
  },
  "fins.fins_name_uuid_project_3": {
    "zh-CN": "FINS设备诊断模型点位数失败 name={0}={1}={2}={3}={4}",
    "zh-HK": "FINS設備診斷模型點位數失敗 name={0}={1}={2}={3}={4}",
    "en-US": "FINS device diagnostic model point count failed: name={0}, project={1}, device={2}, model={3}, error={4}"
  },
  "fins.fins_name_uuid_project_4": {
    "zh-CN": "FINS设备点位映射不完整 name={0}={1}={2}={3}={4}={5}; 请检查device_real_data",
    "zh-HK": "FINS設備點位映射不完整 name={0}={1}={2}={3}={4}={5}; 請檢查device_real_data",
    "en-US": "FINS device point mapping incomplete: name={0}, project={1}, device={2}, mapped={3}, total={4}, missing={5}; please check device_real_data"
  },
  "fins.fins_name_uuid_project_5": {
    "zh-CN": "FINS设备采集任务加载: name={0}={1}={2}={3}={4}={5}={6}={7}={8}={9}={10}={11}",
    "zh-HK": "FINS設備採集任務加載: name={0}={1}={2}={3}={4}={5}={6}={7}={8}={9}={10}={11}",
    "en-US": "FINS device collection task loaded: name={0}, {1}, {2}, {3}, {4}, {5}, {6}, {7}, {8}, {9}, {10}, {11}"
  },
  "fins.fins_name_uuid_project_6": {
    "zh-CN": "FINS设备采集循环启动: name={0}={1}={2}={3}={4}={5}",
    "zh-HK": "FINS設備採集循環啟動: name={0}={1}={2}={3}={4}={5}",
    "en-US": "FINS device collection loop started: name={0}, project={1}, device={2}, ip={3}, port={4}, interval={5}"
  },
  "fins.fins_name_uuid_project_7": {
    "zh-CN": "FINS设备采集循环停止: name={0}={1}={2}",
    "zh-HK": "FINS設備採集循環停止: name={0}={1}={2}",
    "en-US": "FINS device collection loop stopped: name={0}, project={1}, device={2}"
  },
  "fins.fins_name_uuid_project_8": {
    "zh-CN": "FINS设备连接成功: name={0}={1}={2}={3}={4}:{5}={6}{7}{8}={9}{10}{11}={12}",
    "zh-HK": "FINS設備連接成功: name={0}={1}={2}={3}={4}:{5}={6}{7}{8}={9}{10}{11}={12}",
    "en-US": "FINS device connected: name={0}, {1}, {2}, {3}, {4}:{5}, {6}{7}{8}, {9}{10}{11}, {12}"
  },
  "fins.fins_name_uuid_project_9": {
    "zh-CN": "FINS采集轮次已响应但无可用数据 name={0}={1}={2}={3}={4}={5}={6}={7}={8}={9}={10}={11}",
    "zh-HK": "FINS採集輪次已響應但無可用數據 name={0}={1}={2}={3}={4}={5}={6}={7}={8}={9}={10}={11}",
    "en-US": "FINS collection round responded but no data available: name={0}, {1}, {2}, {3}, {4}, {5}, {6}, {7}, {8}, {9}, {10}, {11}"
  },
  "fins.fins_workers": {
    "zh-CN": "FINS采集器已启动设备任务: workers={0}",
    "zh-HK": "FINS採集器已啟動設備任務: workers={0}",
    "en-US": "FINS collector started device tasks: workers={0}"
  },
  "fins.fins_write_failed": {
    "zh-CN": "FINS 写入失败：",
    "zh-HK": "FINS 寫入失敗：",
    "en-US": "FINS write failed:"
  },
  "fins.load_offline_fins_values": {
    "zh-CN": "加载 FINS 离线值失败：工程={0}，设备={1}，错误={2}",
    "zh-HK": "加載 FINS 離線值失敗：工程={0}，設備={1}，錯誤={2}",
    "en-US": "load offline FINS values failed: project={0}={1}={2}"
  },
  "fins.persist_fins_bit_write": {
    "zh-CN": "持久化 FINS 位写入失败：工程={0}，设备={1}，点位={2}，错误={3}",
    "zh-HK": "持久化 FINS 位寫入失敗：工程={0}，設備={1}，點位={2}，錯誤={3}",
    "en-US": "persist FINS bit write failed: project={0}={1}={2}={3}"
  },
  "fins.persist_fins_value_failed": {
    "zh-CN": "持久化 FINS 值失败：工程={0}，设备={1}，点位={2}，值={3}，错误={4}",
    "zh-HK": "持久化 FINS 值失敗：工程={0}，設備={1}，點位={2}，值={3}，錯誤={4}",
    "en-US": "persist FINS value failed: project={0}={1}={2}={3}={4}"
  },
  "fins.persist_fins_write_failed": {
    "zh-CN": "持久化 FINS 写入失败：工程={0}，设备={1}，点位={2}，错误={3}",
    "zh-HK": "持久化 FINS 寫入失敗：工程={0}，設備={1}，點位={2}，錯誤={3}",
    "en-US": "persist FINS write failed: project={0}={1}={2}={3}"
  },
  "fins.update_fins_device_offline": {
    "zh-CN": "更新 FINS 设备离线状态失败：工程={0}，设备={1}，错误={2}",
    "zh-HK": "更新 FINS 設備離線狀態失敗：工程={0}，設備={1}，錯誤={2}",
    "en-US": "update FINS device offline status failed: project={0}={1}={2}"
  },
  "fins.update_fins_device_online": {
    "zh-CN": "更新 FINS 设备在线状态失败：工程={0}，设备={1}，错误={2}",
    "zh-HK": "更新 FINS 設備在線狀態失敗：工程={0}，設備={1}，錯誤={2}",
    "en-US": "update FINS device online status failed: project={0}={1}={2}"
  },
  "flow.load_published_flow_failed": {
    "zh-CN": "加载已发布流程失败：工程={0}，流程={1}，错误={2}",
    "zh-HK": "加載已發佈流程失敗：工程={0}，流程={1}，錯誤={2}",
    "en-US": "load published flow failed: project={0}={1}={2}"
  },
  "historydata.batch_retry": {
    "zh-CN": "PG 历史批次已重新排队，队列重试：{0}/{1}，行数：{2}，重试时间：{3}，错误：{4}",
    "zh-HK": "PG 歷史批次已重新排隊，隊列重試：{0}/{1}，行數：{2}，重試時間：{3}，錯誤：{4}",
    "en-US": "PG history batch rescheduled, queue_attempt:{0}/{1}, rows:{2}, retry_at:{3}, error:{4}"
  },
  "historydata.build_history_delivery_id": {
    "zh-CN": "构建历史投递 ID 失败，键：{0}，错误：{1}",
    "zh-HK": "構建歷史投遞 ID 失敗，鍵：{0}，錯誤：{1}",
    "en-US": "build history delivery id failed, key:{0}:{1}"
  },
  "historydata.clickhouse": {
    "zh-CN": "正在连接ClickHouse 数据库连接信息",
    "zh-HK": "正在連接ClickHouse 數據庫連接信息",
    "en-US": "Connecting to ClickHouse database"
  },
  "historydata.clickhouse_2": {
    "zh-CN": "ClickHouse 数据库连接失败",
    "zh-HK": "ClickHouse 數據庫連接失敗",
    "en-US": "ClickHouse database connection failed"
  },
  "historydata.clickhouse_3": {
    "zh-CN": "ClickHouse 写数据库连接失败",
    "zh-HK": "ClickHouse 寫數據庫連接失敗",
    "en-US": "ClickHouse write database connection failed"
  },
  "historydata.clickhouse_4": {
    "zh-CN": "ClickHouse 数据库连接成功",
    "zh-HK": "ClickHouse 數據庫連接成功",
    "en-US": "ClickHouse database connected"
  },
  "historydata.clickhouse_conn_failed": {
    "zh-CN": "ClickHouse 历史写入连接失败，尝试：{0}/{1}，行数：{2}，连接池：{3}，写入错误：{4}，探活错误：{5}",
    "zh-HK": "ClickHouse 歷史寫入連接失敗，嘗試：{0}/{1}，行數：{2}，連接池：{3}，寫入錯誤：{4}，探活錯誤：{5}",
    "en-US": "ClickHouse history write connection failed, attempt:{0}/{1}, rows:{2}, pool:{3}, write_error:{4}, ping_error:{5}"
  },
  "historydata.clickhouse_history_table_migration": {
    "zh-CN": "ClickHouse 历史表迁移失败",
    "zh-HK": "ClickHouse 歷史表遷移失敗",
    "en-US": "ClickHouse history table migration failed"
  },
  "historydata.clickhouse_history_write_connection": {
    "zh-CN": "ClickHouse 历史写入连接池已重建",
    "zh-HK": "ClickHouse 歷史寫入連接池已重建",
    "en-US": "ClickHouse history write connection pool rebuilt"
  },
  "historydata.clickhouse_history_write_workers": {
    "zh-CN": "ClickHouse 历史写入并发数已从 {0} 限制为 {1}",
    "zh-HK": "ClickHouse 歷史寫入併發數已從 {0} 限制為 {1}",
    "en-US": "ClickHouse history write workers limited from {0}{1}"
  },
  "historydata.dead_letter": {
    "zh-CN": "PG 历史批次在 {0} 后转入死信队列，行数：{1}，前缀：{2}，错误：{3}",
    "zh-HK": "PG 歷史批次在 {0} 後轉入死信隊列，行數：{1}，前綴：{2}，錯誤：{3}",
    "en-US": "PG history batch moved to dead letter after {0}, rows:{1}, prefix:{2}, error:{3}"
  },
  "historydata.delete_persisted_history_leveldb": {
    "zh-CN": "删除已持久化的历史 LevelDB 批次失败，行数：{0}，错误：{1}",
    "zh-HK": "刪除已持久化的歷史 LevelDB 批次失敗，行數：{0}，錯誤：{1}",
    "en-US": "delete persisted history leveldb batch failed, rows:{0}, error:{1}"
  },
  "historydata.evt_1f0ce5": {
    "zh-CN": "创建历史数据表格",
    "zh-HK": "創建歷史數據表格",
    "en-US": "Creating history data table"
  },
  "historydata.evt_2b24ed": {
    "zh-CN": "正在连接涛思数据成功",
    "zh-HK": "正在連接濤思數據成功",
    "en-US": "Connected to TDengine"
  },
  "historydata.evt_5ca2b0": {
    "zh-CN": "历史数据变化率阈值格式错误",
    "zh-HK": "歷史數據變化率閾值格式錯誤",
    "en-US": "History data change rate threshold format error"
  },
  "historydata.evt_af517f": {
    "zh-CN": "历史数据历史值格式错误",
    "zh-HK": "歷史數據歷史值格式錯誤",
    "en-US": "History data previous value format error"
  },
  "historydata.evt_fa3078": {
    "zh-CN": "历史数据当前值格式错误",
    "zh-HK": "歷史數據當前值格式錯誤",
    "en-US": "History data current value format error"
  },
  "historydata.failed_connect_tdengine": {
    "zh-CN": "连接 TDengine 失败",
    "zh-HK": "連接 TDengine 失敗",
    "en-US": "failed to connect TDengine"
  },
  "historydata.failed_connect_tdengine_write": {
    "zh-CN": "连接 TDengine 写入库失败",
    "zh-HK": "連接 TDengine 寫入庫失敗",
    "en-US": "failed to connect TDengine write database"
  },
  "historydata.failed_create_tdengine_database": {
    "zh-CN": "创建 TDengine 数据库失败",
    "zh-HK": "創建 TDengine 數據庫失敗",
    "en-US": "failed to create TDengine database"
  },
  "historydata.failed_create_tdengine_stable": {
    "zh-CN": "创建 TDengine 超级表失败",
    "zh-HK": "創建 TDengine 超級表失敗",
    "en-US": "failed to create TDengine stable"
  },
  "historydata.failed_initialize_pg_history": {
    "zh-CN": "初始化 PG 历史表失败：{0}",
    "zh-HK": "初始化 PG 歷史表失敗：{0}",
    "en-US": "failed to initialize PG history table: {0}"
  },
  "historydata.history_write_round_failed": {
    "zh-CN": "历史写入轮次失败，批次数：{0}，连续失败轮次：{1}，重试时间：{2}",
    "zh-HK": "歷史寫入輪次失敗，批次數：{0}，連續失敗輪次：{1}，重試時間：{2}",
    "en-US": "history write round failed, batches:{0}, consecutive_failed_rounds:{1}, retry_after:{2}"
  },
  "historydata.history_write_worker_panic": {
    "zh-CN": "历史写入协程异常: {0}\n{1}",
    "zh-HK": "歷史寫入協程異常: {0}\n{1}",
    "en-US": "history write worker panic: {0}\n{1}"
  },
  "historydata.influxdb": {
    "zh-CN": "正在连接Influxdb 数据库连接信息",
    "zh-HK": "正在連接Influxdb 數據庫連接信息",
    "en-US": "Connecting to InfluxDB database"
  },
  "historydata.iterate_history_leveldb_failed": {
    "zh-CN": "遍历历史 LevelDB 失败：{0}",
    "zh-HK": "遍歷歷史 LevelDB 失敗：{0}",
    "en-US": "iterate history leveldb failed: {0}"
  },
  "historydata.logstring": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  },
  "historydata.parse_history_retry_key": {
    "zh-CN": "解析历史重试键失败，键：{0}，错误：{1}",
    "zh-HK": "解析歷史重試鍵失敗，鍵：{0}，錯誤：{1}",
    "en-US": "parse history retry key failed, key:{0}:{1}"
  },
  "historydata.pg": {
    "zh-CN": "PG历史数据{0}失败，第{1}/{2}次，表:{3}，错误:{4}",
    "zh-HK": "PG歷史數據{0}失敗，第{1}/{2}次，表:{3}，錯誤:{4}",
    "en-US": "PG history data {0} failed, attempt {1}/{2}, table: {3}, error: {4}"
  },
  "historydata.pg_2": {
    "zh-CN": "PG数据库连接失败",
    "zh-HK": "PG數據庫連接失敗",
    "en-US": "PostgreSQL database connection failed"
  },
  "historydata.pg_3": {
    "zh-CN": "PG写数据库连接失败",
    "zh-HK": "PG寫數據庫連接失敗",
    "en-US": "PostgreSQL write database connection failed"
  },
  "historydata.pg_4": {
    "zh-CN": "PG数据库连接成功",
    "zh-HK": "PG數據庫連接成功",
    "en-US": "PostgreSQL database connected"
  },
  "historydata.pg_5": {
    "zh-CN": "PG数据库连接成功",
    "zh-HK": "PG數據庫連接成功",
    "en-US": "PostgreSQL database connected"
  },
  "historydata.postgresql_history_write_connection": {
    "zh-CN": "PostgreSQL 历史写入连接池已重建",
    "zh-HK": "PostgreSQL 歷史寫入連接池已重建",
    "en-US": "PostgreSQL history write connection pool rebuilt"
  },
  "historydata.postgresql_history_write_workers": {
    "zh-CN": "PostgreSQL 历史写入并发数已从 {0} 限制为 {1}",
    "zh-HK": "PostgreSQL 歷史寫入併發數已從 {0} 限制為 {1}",
    "en-US": "PostgreSQL history write workers limited from {0}{1}"
  },
  "historydata.tdengine": {
    "zh-CN": "正在连接涛思数据,TDengine 数据库连接信息",
    "zh-HK": "正在連接濤思數據,TDengine 數據庫連接信息",
    "en-US": "Connecting to TDengine database"
  },
  "historydata.tdengine_history_write_connection": {
    "zh-CN": "TDengine 历史写入连接池已重建",
    "zh-HK": "TDengine 歷史寫入連接池已重建",
    "en-US": "TDengine history write connection pool rebuilt"
  },
  "historydata.tdengine_history_write_connection_2": {
    "zh-CN": "TDengine 历史写入连接失败，尝试：{0}/{1}，行数：{2}，连接池：{3}，写入错误：{4}，健康检查错误：{5}",
    "zh-HK": "TDengine 歷史寫入連接失敗，嘗試：{0}/{1}，行數：{2}，連接池：{3}，寫入錯誤：{4}，健康檢查錯誤：{5}",
    "en-US": "TDengine history write connection failed, attempt:{0}/{1}, rows:{2}, pool:{3}, write_error:{4}, health_error:{5}"
  },
  "historydata.tdengine_history_write_workers": {
    "zh-CN": "TDengine 历史写入并发数已从 {0} 限制为 {1}",
    "zh-HK": "TDengine 歷史寫入併發數已從 {0} 限制為 {1}",
    "en-US": "TDengine history write workers limited from {0}{1}"
  },
  "historydata.unmarshal_history_data_failed": {
    "zh-CN": "反序列化历史数据失败：{0}",
    "zh-HK": "反序列化歷史數據失敗：{0}",
    "en-US": "unmarshal history data failed: {0}"
  },
  "historydata.write_batch_failed": {
    "zh-CN": "写入历史数据批次失败，数据库类型：{0}，行数：{1}，耗时：{2}，ClickHouse 连接池：{3}，错误：{4}",
    "zh-HK": "寫入歷史數據批次失敗，數據庫類型：{0}，行數：{1}，耗時：{2}，ClickHouse 連接池：{3}，錯誤：{4}",
    "en-US": "write history data batch failed, db_type:{0}, rows:{1}, elapsed:{2}, clickhouse_pool:{3}, error:{4}"
  },
  "historydata.write_pg_history_data": {
    "zh-CN": "写入 PG 历史数据批次失败，表：{0}，行数：{1}，连接池：{2}，错误：{3}",
    "zh-HK": "寫入 PG 歷史數據批次失敗，表：{0}，行數：{1}，連接池：{2}，錯誤：{3}",
    "en-US": "write pg history data batch failed, table:{0}, rows:{1}, pool:{2}, error:{3}"
  },
  "hj212.accept_conn": {
    "zh-CN": "HJ212 TCP 服务接受连接 {0}",
    "zh-HK": "HJ212 TCP 服務接受連接 {0}",
    "en-US": "HJ212TcpServer Accept Conn {0}"
  },
  "hj212.evt_0bcdca": {
    "zh-CN": "设备:{0},连接成功",
    "zh-HK": "設備:{0},連接成功",
    "en-US": "Device: {0}, connected"
  },
  "hj212.extra_data_parse_failed": {
    "zh-CN": "{0} 的 HJ212 附加数据无效：{1}",
    "zh-HK": "{0} 的 HJ212 附加數據無效：{1}",
    "en-US": "invalid HJ212 extra data for {0}: {1}"
  },
  "hj212.hj212": {
    "zh-CN": "重新加载HJ212数据模型",
    "zh-HK": "重新加載HJ212數據模型",
    "en-US": "Reloading HJ212 data model"
  },
  "hj212.id": {
    "zh-CN": "接收的数据格式错误,设备ID:{0}",
    "zh-HK": "接收的數據格式錯誤,設備ID:{0}",
    "en-US": "Received data format error, device ID: {0}"
  },
  "hj212.id_2": {
    "zh-CN": "找不到设备ID:{0}",
    "zh-HK": "找不到設備ID:{0}",
    "en-US": "Device ID not found: {0}"
  },
  "hj212.id_3": {
    "zh-CN": "设备ID:{0}的存储的类型错误",
    "zh-HK": "設備ID:{0}的存儲的類型錯誤",
    "en-US": "Storage type error for device ID: {0}"
  },
  "hj212.id_4": {
    "zh-CN": "设备ID:{0},客户端断开连接",
    "zh-HK": "設備ID:{0},客户端斷開連接",
    "en-US": "Device ID: {0}, client disconnected"
  },
  "hj212.item_name_err_error": {
    "zh-CN": "{0}转换表达式错误：{1}",
    "zh-HK": "{0}轉換表達式錯誤：{1}",
    "en-US": "{0} conversion expression error: {1}"
  },
  "hj212.item_name_exler_error": {
    "zh-CN": "{0}转换表达式执行错误：{1}",
    "zh-HK": "{0}轉換表達式執行錯誤：{1}",
    "en-US": "{0} conversion expression execution error: {1}"
  },
  "hj212.parse_failed": {
    "zh-CN": "数据解析失败{0},错误信息:{1}",
    "zh-HK": "數據解析失敗{0},錯誤信息:{1}",
    "en-US": "Data parse failed {0}, error: {1}"
  },
  "hj212.tcp_server_start_failed": {
    "zh-CN": "HJ212 TCP 服务启动失败：{0}",
    "zh-HK": "HJ212 TCP 服務啟動失敗：{0}",
    "en-US": "HJ212 TCP server start failed: {0}"
  },
  "iec104.datapoint_name_err_error": {
    "zh-CN": "{0}转换表达式错误：{1}",
    "zh-HK": "{0}轉換表達式錯誤：{1}",
    "en-US": "{0} conversion expression error: {1}"
  },
  "iec104.datapoint_name_exler_error": {
    "zh-CN": "{0}转换表达式执行错误：{1}",
    "zh-HK": "{0}轉換表達式執行錯誤：{1}",
    "en-US": "{0} conversion expression execution error: {1}"
  },
  "iec104.device_name": {
    "zh-CN": "{0}连接成功",
    "zh-HK": "{0}連接成功",
    "en-US": "{0} connected"
  },
  "iec104.evt_8e1d9f": {
    "zh-CN": "{0}断开连接",
    "zh-HK": "{0}斷開連接",
    "en-US": "{0} disconnected"
  },
  "iec104.iec104_json": {
    "zh-CN": "解析{0}的IEC104的额外数据:{1}错误,不是标准的JSON格式",
    "zh-HK": "解析{0}的IEC104的額外數據:{1}錯誤,不是標準的JSON格式",
    "en-US": "Failed to parse extra IEC104 data of {0}: {1}, not a valid JSON"
  },
  "iec104_interface.batch_float_send_failed": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  },
  "iec104_interface.batch_normal_send_failed": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  },
  "iec104_interface.batch_scaled_send_failed": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  },
  "iec104_interface.double_point_send_failed": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  },
  "iec104_interface.float_send_failed": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  },
  "iec104_interface.normal_send_failed": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  },
  "iec104_interface.scaled_send_failed": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  },
  "iec104_interface.single_point_send_failed": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  },
  "iec61850.conversionexpression": {
    "zh-CN": "转换表达式：",
    "zh-HK": "轉換表達式：",
    "en-US": "ConversionExpression:"
  },
  "iec61850.error_connecting": {
    "zh-CN": "连接错误：",
    "zh-HK": "連接錯誤：",
    "en-US": "Error connecting:"
  },
  "iec61850.evt_44c026": {
    "zh-CN": "客服端转换失败:",
    "zh-HK": "客服端轉換失敗:",
    "en-US": "Client conversion failed:"
  },
  "iec61850.modbus_json": {
    "zh-CN": "解析{0}的modbus的额外数据:{1}错误,不是标准的JSON格式",
    "zh-HK": "解析{0}的modbus的額外數據:{1}錯誤,不是標準的JSON格式",
    "en-US": "Failed to parse extra Modbus data of {0}: {1}, not a valid JSON"
  },
  "iec61850.temp_name_err_error": {
    "zh-CN": "{0}转换表达式错误：{1}",
    "zh-HK": "{0}轉換表達式錯誤：{1}",
    "en-US": "{0} conversion expression error: {1}"
  },
  "iec61850.temp_name_exler_error": {
    "zh-CN": "{0}转换表达式执行错误：{1}",
    "zh-HK": "{0}轉換表達式執行錯誤：{1}",
    "en-US": "{0} conversion expression execution error: {1}"
  },
  "ismscript.evt_4b797c": {
    "zh-CN": "脚本主动退出",
    "zh-HK": "腳本主動退出",
    "en-US": "Script exited proactively"
  },
  "ismscript.evt_727949": {
    "zh-CN": "不能读取系统脚本目录",
    "zh-HK": "不能讀取系統腳本目錄",
    "en-US": "Cannot read system script directory"
  },
  "ismscript.execute_error": {
    "zh-CN": "{0}，执行错误：{1}",
    "zh-HK": "{0}，執行錯誤：{1}",
    "en-US": "{0},Execute error: {1}"
  },
  "modbus.data_name_err_error": {
    "zh-CN": "{0}转换表达式错误：{1}",
    "zh-HK": "{0}轉換表達式錯誤：{1}",
    "en-US": "{0} conversion expression error: {1}"
  },
  "modbus.data_name_exler_error": {
    "zh-CN": "{0}转换表达式执行错误：{1}",
    "zh-HK": "{0}轉換表達式執行錯誤：{1}",
    "en-US": "{0} conversion expression execution error: {1}"
  },
  "modbus.device_name": {
    "zh-CN": "{0}断开连接,10秒后准备重新连接",
    "zh-HK": "{0}斷開連接,10秒後準備重新連接",
    "en-US": "{0} disconnected, reconnecting in 10 seconds"
  },
  "modbus.device_name_err_error": {
    "zh-CN": "{0} {1}",
    "zh-HK": "{0} {1}",
    "en-US": "{0} {1}"
  },
  "modbus.duplicate_address": {
    "zh-CN": "Modbus TCP 从站地址重复：{0}",
    "zh-HK": "Modbus TCP 從站地址重複：{0}",
    "en-US": "duplicate Modbus TCP station address: {0}"
  },
  "modbus.evt_0380e6": {
    "zh-CN": "设备:{0},本轮无响应,通信失败{1}/{2}",
    "zh-HK": "設備:{0},本輪無響應,通信失敗{1}/{2}",
    "en-US": "Device: {0}, no response this round, communication failure {1}/{2}"
  },
  "modbus.evt_091002": {
    "zh-CN": "串口打开失败",
    "zh-HK": "串口打開失敗",
    "en-US": "Open serial port failed"
  },
  "modbus.evt_166d70": {
    "zh-CN": "设备:{0},地址:{1},设备已连接",
    "zh-HK": "設備:{0},地址:{1},設備已連接",
    "en-US": "Device: {0}, address: {1}, device connected"
  },
  "modbus.evt_3518de": {
    "zh-CN": "设备:{0}无响应,保留共享连接并继续采集其他设备",
    "zh-HK": "設備:{0}無響應,保留共享連接並繼續採集其他設備",
    "en-US": "Device: {0} no response, keeping the shared connection and continuing with other devices"
  },
  "modbus.evt_db2cb4": {
    "zh-CN": "设备:{0}无响应,保留共享串口{1},继续采集其他设备",
    "zh-HK": "設備:{0}無響應,保留共享串口{1},繼續採集其他設備",
    "en-US": "Device: {0} no response, keeping shared serial port {1} and continuing with other devices"
  },
  "modbus.extra_parse_failed": {
    "zh-CN": "{0} 的 Modbus 附加数据无效：{1}",
    "zh-HK": "{0} 的 Modbus 附加數據無效：{1}",
    "en-US": "invalid Modbus extra data for {0}: {1}"
  },
  "modbus.modbus_json": {
    "zh-CN": "解析{0}的modbus的额外数据:{1}错误,不是标准的JSON格式",
    "zh-HK": "解析{0}的modbus的額外數據:{1}錯誤,不是標準的JSON格式",
    "en-US": "Failed to parse extra Modbus data of {0}: {1}, not a valid JSON"
  },
  "modbus.modbus_log_file_open": {
    "zh-CN": "Modbus 日志文件打开失败：{0}",
    "zh-HK": "Modbus 日誌文件打開失敗：{0}",
    "en-US": "Modbus log file open failed: {0}"
  },
  "modbus.modbus_server_recv_id": {
    "zh-CN": "Modbus 服务端接收 ID",
    "zh-HK": "Modbus 服務端接收 ID",
    "en-US": "Modbus Server Recv ID"
  },
  "modbus.modbus_tcp": {
    "zh-CN": "Modbus TCP共享连接{0}已失效并从缓存移除,错误:{1}",
    "zh-HK": "Modbus TCP共享連接{0}已失效並從快取移除,錯誤:{1}",
    "en-US": "Modbus TCP shared connection {0} invalidated and removed from cache, error: {1}"
  },
  "modbus.panic": {
    "zh-CN": "Modbus 协议异常已恢复：{0}",
    "zh-HK": "Modbus 協議異常已恢復：{0}",
    "en-US": "Modbus protocol panic recovered: {0}"
  },
  "modbus.retry_discard": {
    "zh-CN": "Modbus读取到上一寄存器响应,丢弃当前响应并重发,设备:{0},从站:{1},寄存器组:{2},功能码:{3},起始地址:{4},数量:{5},尝试:{6}/{7},耗时:{8},响应校验:{9},准备重发:{10}/{11}",
    "zh-HK": "Modbus讀取到上一寄存器響應,丟棄當前響應並重發,設備:{0},從站:{1},寄存器組:{2},功能碼:{3},起始地址:{4},數量:{5},嘗試:{6}/{7},耗時:{8},響應校驗:{9},準備重發:{10}/{11}",
    "en-US": "Modbus received the response of the previous register, discarding the current response and resending, device: {0}, slave: {1}, group: {2}, function: {3}, start: {4}, count: {5}, attempt: {6}/{7}, elapsed: {8}, checksum: {9}, resend: {10}/{11}"
  },
  "modbus.retry_exhausted": {
    "zh-CN": "Modbus串包重发耗尽,设备:{0},从站:{1},寄存器组:{2},功能码:{3},起始地址:{4},数量:{5},尝试:{6}/{7},耗时:{8},错误:{9}",
    "zh-HK": "Modbus串包重發耗盡,設備:{0},從站:{1},寄存器組:{2},功能碼:{3},起始地址:{4},數量:{5},嘗試:{6}/{7},耗時:{8},錯誤:{9}",
    "en-US": "Modbus interleaved packet retries exhausted, device: {0}, slave: {1}, group: {2}, function: {3}, start: {4}, count: {5}, attempt: {6}/{7}, elapsed: {8}, error: {9}"
  },
  "modbus.retry_success": {
    "zh-CN": "Modbus串包重试后读取成功,设备:{0},从站:{1},寄存器组:{2},功能码:{3},起始地址:{4},数量:{5},尝试:{6}/{7},重发次数:{8},读取字节:{9},耗时:{10}",
    "zh-HK": "Modbus串包重試後讀取成功,設備:{0},從站:{1},寄存器組:{2},功能碼:{3},起始地址:{4},數量:{5},嘗試:{6}/{7},重發次數:{8},讀取位元組:{9},耗時:{10}",
    "en-US": "Modbus read succeeded after retry, device: {0}, slave: {1}, group: {2}, function: {3}, start: {4}, count: {5}, attempt: {6}/{7}, resend: {8}, bytes: {9}, elapsed: {10}"
  },
  "modbus.save_modbus_timed_history": {
    "zh-CN": "保存 Modbus 定时历史数据失败：",
    "zh-HK": "保存 Modbus 定時歷史數據失敗：",
    "en-US": "save Modbus timed history failed:"
  },
  "modbus.serial_connect_failed": {
    "zh-CN": "Modbus 串口连接失败：{0}",
    "zh-HK": "Modbus 串口連接失敗：{0}",
    "en-US": "Modbus serial connect failed: {0}"
  },
  "modbus.serial_connect_failed_2": {
    "zh-CN": "未找到 Modbus 串口客户端：{0}",
    "zh-HK": "未找到 Modbus 串口客户端：{0}",
    "en-US": "Modbus serial client not found: {0}"
  },
  "modbus.set_modbus_data_failed": {
    "zh-CN": "写入 Modbus 数据失败",
    "zh-HK": "寫入 Modbus 數據失敗",
    "en-US": "set modbus data failed"
  },
  "modbus.tcp": {
    "zh-CN": "设备:{0},共享TCP连接{1}已失效,下轮重新连接,错误:{2}",
    "zh-HK": "設備:{0},共享TCP連接{1}已失效,下輪重新連接,錯誤:{2}",
    "en-US": "Device: {0}, shared TCP connection {1} invalidated, will reconnect next round, error: {2}"
  },
  "modbus.tcp_2": {
    "zh-CN": "设备:{0}无响应,共享TCP连接{1}已断开,等待重连",
    "zh-HK": "設備:{0}無響應,共享TCP連接{1}已斷開,等待重連",
    "en-US": "Device: {0} no response, shared TCP connection {1} disconnected, waiting for reconnect"
  },
  "modbus.tcp_3": {
    "zh-CN": "设备:{0}无响应,保留共享TCP连接,继续采集{1}上的其他设备",
    "zh-HK": "設備:{0}無響應,保留共享TCP連接,繼續採集{1}上的其他設備",
    "en-US": "Device: {0} no response, keeping the shared TCP connection and continuing with other devices on {1}"
  },
  "modbus.tcp_server": {
    "zh-CN": "设备:{0}无响应,保留TCP Server连接,继续采集同一连接上的其他设备",
    "zh-HK": "設備:{0}無響應,保留TCP Server連接,繼續採集同一連接上的其他設備",
    "en-US": "Device: {0} no response, keeping the TCP server connection and continuing with other devices on the same connection"
  },
  "modbus.tcp_server_start_failed": {
    "zh-CN": "Modbus TCP 服务启动失败：{0}",
    "zh-HK": "Modbus TCP 服務啟動失敗：{0}",
    "en-US": "Modbus TCP server start failed: {0}"
  },
  "modbus_rtu_interface.serial_open_failed": {
    "zh-CN": "ModbusRTU Server启动失败,打开串口失败 {0}: {1}",
    "zh-HK": "ModbusRTU Server啟動失敗,打開串口失敗 {0}: {1}",
    "en-US": "ModbusRTU server start failed, open serial port failed {0}: {1}"
  },
  "modbus_rtu_interface.serial_open_success": {
    "zh-CN": "ModbusRTU Server启动成功 {0}",
    "zh-HK": "ModbusRTU Server啟動成功 {0}",
    "en-US": "ModbusRTU server started {0}"
  },
  "modbus_rtu_interface.serve_failed": {
    "zh-CN": "ModbusRTU 服务异常：{0}",
    "zh-HK": "ModbusRTU 服務異常：{0}",
    "en-US": "ModbusRTU server failed: {0}"
  },
  "modbus_rtu_interface.slave_id_invalid": {
    "zh-CN": "ModbusRTU Server启动失败: {0}",
    "zh-HK": "ModbusRTU Server啟動失敗: {0}",
    "en-US": "ModbusRTU server start failed: {0}"
  },
  "model.buildclickhouseyearlydifferencedata": {
    "zh-CN": "buildClickHouseYearlyDifferenceData: 时间解析失败",
    "zh-HK": "buildClickHouseYearlyDifferenceData: 時間解析失敗",
    "en-US": "buildClickHouseYearlyDifferenceData: time parse failed"
  },
  "model.buildhistorymonthlydifferencedata": {
    "zh-CN": "buildHistoryMonthlyDifferenceData: 时间解析失败",
    "zh-HK": "buildHistoryMonthlyDifferenceData: 時間解析失敗",
    "en-US": "buildHistoryMonthlyDifferenceData: time parse failed"
  },
  "model.buildhistoryyearlydifferencedata": {
    "zh-CN": "buildHistoryYearlyDifferenceData: 时间解析失败",
    "zh-HK": "buildHistoryYearlyDifferenceData: 時間解析失敗",
    "en-US": "buildHistoryYearlyDifferenceData: time parse failed"
  },
  "model.evt_ba60b9": {
    "zh-CN": "总条数",
    "zh-HK": "總條數",
    "en-US": "Total count"
  },
  "model.evt_d8f655": {
    "zh-CN": "加载耗时 = {0}",
    "zh-HK": "加載耗時 = {0}",
    "en-US": "Load time = {0}"
  },
  "model.evt_e2779b": {
    "zh-CN": "查询耗时 = {0}",
    "zh-HK": "查詢耗時 = {0}",
    "en-US": "Query time = {0}"
  },
  "model.init_error": {
    "zh-CN": "初始化错误：{0}",
    "zh-HK": "初始化錯誤：{0}",
    "en-US": "Init Error: {0}"
  },
  "model.json": {
    "zh-CN": "解析{0}的数据{1}列表出错,不是标准的JSON格式",
    "zh-HK": "解析{0}的數據{1}列表出錯,不是標準的JSON格式",
    "en-US": "Failed to parse data list {1} of {0}, not a valid JSON"
  },
  "model.query_err": {
    "zh-CN": "查询错误",
    "zh-HK": "查詢錯誤",
    "en-US": "query err"
  },
  "model.querysql": {
    "zh-CN": "查询 SQL：",
    "zh-HK": "查詢 SQL：",
    "en-US": "querySql:"
  },
  "mqtt.add_failed": {
    "zh-CN": "新增失败：",
    "zh-HK": "新增失敗：",
    "en-US": "add failed:"
  },
  "mqtt.api_key_missing": {
    "zh-CN": "API KEY 没有配置: {0}",
    "zh-HK": "API KEY 沒有配置: {0}",
    "en-US": "API key is not configured: {0}"
  },
  "mqtt.clientid": {
    "zh-CN": "订阅主题必须包含${ClientID}关键字，请检查，{0}",
    "zh-HK": "訂閱主題必須包含${ClientID}關鍵字，請檢查，{0}",
    "en-US": "Subscription topic must contain the ${ClientID} keyword, please check: {0}"
  },
  "mqtt.config_missing": {
    "zh-CN": "MQTT配置文件丢失",
    "zh-HK": "MQTT配置文件丟失",
    "en-US": "MQTT config file is missing"
  },
  "mqtt.connect_mqtt_broker_sucess": {
    "zh-CN": "连接 {0}",
    "zh-HK": "連接 {0}",
    "en-US": "Connect {0}"
  },
  "mqtt.data_type_bool_error": {
    "zh-CN": "{0}数据类型错误,不是有效bool类型或者1和0数据",
    "zh-HK": "{0}數據類型錯誤，不是有效的 bool 類型或 1/0 數據",
    "en-US": "{0} data type error: expected a boolean or 1/0 value"
  },
  "mqtt.data_type_json_error": {
    "zh-CN": "{0}数据类型错误,不是有效的json数据类型",
    "zh-HK": "{0}數據類型錯誤，不是有效的 JSON 數據",
    "en-US": "{0} data type error: invalid JSON data"
  },
  "mqtt.data_type_number_error": {
    "zh-CN": "{0}数据类型错误,不是有效的整型或者浮点型数据",
    "zh-HK": "{0}數據類型錯誤，不是有效的整數或浮點數",
    "en-US": "{0} data type error: expected an integer or floating-point value"
  },
  "mqtt.data_type_string_error": {
    "zh-CN": "{0}数据类型错误,不是字符串类型",
    "zh-HK": "{0}數據類型錯誤，不是字串類型",
    "en-US": "{0} data type error: expected a string"
  },
  "mqtt.device_offline": {
    "zh-CN": "{0}已经下线",
    "zh-HK": "{0}已離線",
    "en-US": "{0} is offline"
  },
  "mqtt.device_online": {
    "zh-CN": "{0}已经上线",
    "zh-HK": "{0}已上線",
    "en-US": "{0} is online"
  },
  "mqtt.err_error": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  },
  "mqtt.evt_17ec7e": {
    "zh-CN": "响应体:",
    "zh-HK": "響應體:",
    "en-US": "Response body:"
  },
  "mqtt.evt_1c22a8": {
    "zh-CN": "解析推送数据错误",
    "zh-HK": "解析推送數據錯誤",
    "en-US": "Parse push data error"
  },
  "mqtt.evt_353df1": {
    "zh-CN": "请求失败:",
    "zh-HK": "請求失敗:",
    "en-US": "Request failed:"
  },
  "mqtt.evt_396ac8": {
    "zh-CN": "读取响应失败:",
    "zh-HK": "讀取響應失敗:",
    "en-US": "Read response failed:"
  },
  "mqtt.evt_4880f8": {
    "zh-CN": "订阅{0}失败,设备名:{1}",
    "zh-HK": "訂閱{0}失敗,設備名:{1}",
    "en-US": "Subscribe {0} failed, device name: {1}"
  },
  "mqtt.evt_4ca33b": {
    "zh-CN": "请求失败,状态码:",
    "zh-HK": "請求失敗,狀態碼:",
    "en-US": "Request failed, status code:"
  },
  "mqtt.evt_4f9408": {
    "zh-CN": "获取所有在线客户端状态:",
    "zh-HK": "獲取所有在線客户端狀態:",
    "en-US": "Get all online client status:"
  },
  "mqtt.evt_54ffbd": {
    "zh-CN": "订阅{0}成功,设备名:{1}",
    "zh-HK": "訂閱{0}成功,設備名:{1}",
    "en-US": "Subscribe {0} succeeded, device name: {1}"
  },
  "mqtt.evt_69405b": {
    "zh-CN": "创建请求失败:",
    "zh-HK": "創建請求失敗:",
    "en-US": "Create request failed:"
  },
  "mqtt.evt_6d128e": {
    "zh-CN": "配置文件已经更新",
    "zh-HK": "配置文件已經更新",
    "en-US": "Configuration file updated"
  },
  "mqtt.evt_8cd68d": {
    "zh-CN": "订阅设备的上下线消息失败 {0}",
    "zh-HK": "訂閱設備的上下線消息失敗 {0}",
    "en-US": "Subscribe device online/offline message failed {0}"
  },
  "mqtt.evt_e8e01a": {
    "zh-CN": "读取证书文件出错,{0}",
    "zh-HK": "讀取證書文件出錯,{0}",
    "en-US": "Read certificate file error, {0}"
  },
  "mqtt.item_name_err_error": {
    "zh-CN": "{0}转换表达式错误：{1}",
    "zh-HK": "{0}轉換表達式錯誤：{1}",
    "en-US": "{0} conversion expression error: {1}"
  },
  "mqtt.item_name_exler_error": {
    "zh-CN": "{0}转换表达式执行错误：{1}",
    "zh-HK": "{0}轉換表達式執行錯誤：{1}",
    "en-US": "{0} conversion expression execution error: {1}"
  },
  "mqtt.json": {
    "zh-CN": "解析返回的JSON错误:",
    "zh-HK": "解析返回的JSON錯誤:",
    "en-US": "Parse response JSON error:"
  },
  "mqtt.json_template_execution_error": {
    "zh-CN": "JSON 模板执行错误",
    "zh-HK": "JSON 模板執行錯誤",
    "en-US": "JSON template execution error"
  },
  "mqtt.modbus_json": {
    "zh-CN": "解析modbus的额外数据错误,不是标准的JSON格式",
    "zh-HK": "解析modbus的額外數據錯誤,不是標準的JSON格式",
    "en-US": "Failed to parse extra Modbus data, not a valid JSON"
  },
  "mqtt.mqtt": {
    "zh-CN": "MQTT配置文件丢失",
    "zh-HK": "MQTT配置文件丟失",
    "en-US": "MQTT config file is missing"
  },
  "mqtt.mqtt_2": {
    "zh-CN": "MQTT 客服端退出,重新加载数据...",
    "zh-HK": "MQTT 客服端退出,重新加載數據...",
    "en-US": "MQTT client exited, reloading data..."
  },
  "mqtt.mqtt_connect_failed": {
    "zh-CN": "MQTT 连接失败：{0}",
    "zh-HK": "MQTT 連接失敗：{0}",
    "en-US": "MQTT connect failed: {0}"
  },
  "mqtt.mqtt_json": {
    "zh-CN": "解析{0}的mqtt的额外数据:{1}错误,不是标准的JSON格式",
    "zh-HK": "解析{0}的mqtt的額外數據:{1}錯誤,不是標準的JSON格式",
    "en-US": "Failed to parse extra MQTT data of {0}: {1}, not a valid JSON"
  },
  "mqtt.new_watcher_failed": {
    "zh-CN": "创建文件监听器失败：",
    "zh-HK": "創建文件監聽器失敗：",
    "en-US": "new watcher failed:"
  },
  "mqtt.secret_key_missing": {
    "zh-CN": "Secret Key 没有配置: {0}",
    "zh-HK": "Secret Key 沒有配置: {0}",
    "en-US": "Secret key is not configured: {0}"
  },
  "mqttbroken.config_parse_failed": {
    "zh-CN": "MQTT Broker启动失败: {0}",
    "zh-HK": "MQTT Broker啟動失敗: {0}",
    "en-US": "MQTT broker start failed: {0}"
  },
  "mqttbroken.config_read_failed": {
    "zh-CN": "MQTT Broker启动失败: {0}",
    "zh-HK": "MQTT Broker啟動失敗: {0}",
    "en-US": "MQTT broker start failed: {0}"
  },
  "mqttbroken.hook_add_failed": {
    "zh-CN": "MQTT Broker启动失败: {0}",
    "zh-HK": "MQTT Broker啟動失敗: {0}",
    "en-US": "MQTT broker start failed: {0}"
  },
  "mqttbroken.mqtt_broken": {
    "zh-CN": "启动MQTT Broken.......",
    "zh-HK": "啟動MQTT Broken.......",
    "en-US": "Starting MQTT broker......."
  },
  "mqttbroken.mqtt_broken_conf_app": {
    "zh-CN": "禁止启动 MQTT Broken,如果启用请在conf/app.conf里面添加EnableMqttBreoken=true",
    "zh-HK": "禁止啟動 MQTT Broken,如果啟用請在conf/app.conf裡面添加EnableMqttBreoken=true",
    "en-US": "MQTT broker startup is disabled; to enable it add EnableMqttBreoken=true in conf/app.conf"
  },
  "mqttbroken.serve_failed": {
    "zh-CN": "MQTT Broker启动失败: {0}",
    "zh-HK": "MQTT Broker啟動失敗: {0}",
    "en-US": "MQTT broker start failed: {0}"
  },
  "netnode.config_open_failed": {
    "zh-CN": "无法打开 ISMNodeConfig 文件",
    "zh-HK": "無法打開 ISMNodeConfig 文件",
    "en-US": "cannot open ISMNodeConfig file"
  },
  "netnode.config_read_failed": {
    "zh-CN": "无法读取 ISMNodeConfig 文件",
    "zh-HK": "無法讀取 ISMNodeConfig 文件",
    "en-US": "cannot read ISMNodeConfig file"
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
  "netnode.ism_node_connect": {
    "zh-CN": "ISM 节点连接：",
    "zh-HK": "ISM 節點連接：",
    "en-US": "ISM Node Connect:"
  },
  "netnode.ismnodeconfig": {
    "zh-CN": "不能打开ISMNodeConfig文件",
    "zh-HK": "不能打開ISMNodeConfig文件",
    "en-US": "Cannot open ISMNodeConfig file"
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
  "opcua.error_closing": {
    "zh-CN": "关闭 {0} 失败：{1}",
    "zh-HK": "關閉 {0} 失敗：{1}",
    "en-US": "error closing {0}: {1}"
  },
  "opcua.evt_eb4f5c": {
    "zh-CN": "{0} | {1} | ({2})",
    "zh-HK": "{0} | {1} | ({2})",
    "en-US": "{0}| {1}| ({2})"
  },
  "opcua.failed_create_certificate": {
    "zh-CN": "创建证书失败：{0}",
    "zh-HK": "創建證書失敗：{0}",
    "en-US": "Failed to create certificate: {0}"
  },
  "opcua.failed_generate_private_key": {
    "zh-CN": "生成私钥失败：{0}",
    "zh-HK": "生成私鑰失敗：{0}",
    "en-US": "failed to generate private key: {0}"
  },
  "opcua.failed_generate_serial_number": {
    "zh-CN": "生成序列号失败：{0}",
    "zh-HK": "生成序列號失敗：{0}",
    "en-US": "failed to generate serial number: {0}"
  },
  "opcua.failed_load_certificate": {
    "zh-CN": "加载证书失败：{0}",
    "zh-HK": "加載證書失敗：{0}",
    "en-US": "Failed to load certificate: {0}"
  },
  "opcua.failed_open_writing": {
    "zh-CN": "打开 {0} 失败：{1}",
    "zh-HK": "打開 {0} 失敗：{1}",
    "en-US": "failed to open {0}: {1}"
  },
  "opcua.failed_write_data": {
    "zh-CN": "写入数据到 {0} 失败：{1}",
    "zh-HK": "寫入數據到 {0} 失敗：{1}",
    "en-US": "failed to write data to {0}: {1}"
  },
  "opcua.invalid_private_key": {
    "zh-CN": "私钥无效",
    "zh-HK": "私鑰無效",
    "en-US": "Invalid private key"
  },
  "opcua.missing_required_host_parameter": {
    "zh-CN": "缺少必需的 host 参数",
    "zh-HK": "缺少必需的 host 參數",
    "en-US": "Missing required host parameter"
  },
  "opcua.set_expression_error": {
    "zh-CN": "转换表达式：",
    "zh-HK": "轉換表達式：",
    "en-US": "ConversionExpression:"
  },
  "opcua.set_extra_parse_failed": {
    "zh-CN": "解析{0}的OPCUA的额外数据{1}错误,不是标准的JSON格式",
    "zh-HK": "解析{0}的OPCUA的額外數據{1}錯誤,不是標準的JSON格式",
    "en-US": "Failed to parse extra OPC UA data of {0}: {1}, not a valid JSON"
  },
  "opcua.set_get_endpoints_failed": {
    "zh-CN": "错误：{0}，{1}",
    "zh-HK": "錯誤：{0}，{1}",
    "en-US": "Error: {0}, {1}"
  },
  "opcua.set_invalid_security_mode": {
    "zh-CN": "{0}，安全模式无效：{1}",
    "zh-HK": "{0}，安全模式無效：{1}",
    "en-US": "{0},Invalid security mode: {1}"
  },
  "opcua.set_invalid_security_policy": {
    "zh-CN": "{0}，安全策略无效：{1}",
    "zh-HK": "{0}，安全策略無效：{1}",
    "en-US": "{0},Invalid security policy: {1}"
  },
  "opcua.set_no_endpoint": {
    "zh-CN": "按所选安全策略和安全模式找不到合适的服务端点：{0}",
    "zh-HK": "按所選安全策略和安全模式找不到合適的服務端點：{0}",
    "en-US": "unable to find suitable server endpoint with selected sec-policy and sec-mode: {0}"
  },
  "opcua.set_result_error": {
    "zh-CN": "下发错误：{0}",
    "zh-HK": "下發錯誤：{0}",
    "en-US": "Set Error: {0}"
  },
  "opcua.set_unknown_auth": {
    "zh-CN": "{0}，未知认证模式，默认使用匿名方式",
    "zh-HK": "{0}，未知認證模式，預設使用匿名方式",
    "en-US": "{0},unknown auth-mode, defaulting to Anonymous"
  },
  "opcua.set_validate_failed": {
    "zh-CN": "输入校验失败：{0}",
    "zh-HK": "輸入校驗失敗：{0}",
    "en-US": "error validating input: {0}"
  },
  "opcua.set_write_failed": {
    "zh-CN": "OPC UA 写入失败：{0}",
    "zh-HK": "OPC UA 寫入失敗：{0}",
    "en-US": "OPC UA write failed: {0}"
  },
  "opcua.wrote": {
    "zh-CN": "已写入 {0}",
    "zh-HK": "已寫入 {0}",
    "en-US": "wrote {0}"
  },
  "opcua.wrote_2": {
    "zh-CN": "已写入 {0}",
    "zh-HK": "已寫入 {0}",
    "en-US": "wrote {0}"
  },
  "opcuapub.build_failed": {
    "zh-CN": "构建 OPC UA 发布服务失败：{0}",
    "zh-HK": "構建 OPC UA 發佈服務失敗：{0}",
    "en-US": "build OPC UA publish server failed: {0}"
  },
  "opcuapub.config_missing": {
    "zh-CN": "OPC UA 服务配置文件缺失",
    "zh-HK": "OPC UA 服務配置文件缺失",
    "en-US": "OPC UA server config file is missing"
  },
  "opcuapub.generated_opc_ua_publish": {
    "zh-CN": "已生成 OPC UA 发布证书：证书={0}，私钥={1}",
    "zh-HK": "已生成 OPC UA 發佈證書：證書={0}，私鑰={1}",
    "en-US": "generated OPC UA publish certificate: cert={0}={1}"
  },
  "opcuapub.node_update_failed": {
    "zh-CN": "更新 OPC UA 发布节点失败：UUID={0}，错误={1}",
    "zh-HK": "更新 OPC UA 發佈節點失敗：UUID={0}，錯誤={1}",
    "en-US": "update OPC UA published node failed: uuid={0}={1}"
  },
  "opcuapub.opc_ua_publish_server": {
    "zh-CN": "OPC UA 发布服务已停用",
    "zh-HK": "OPC UA 發佈服務已停用",
    "en-US": "OPC UA publish server disabled"
  },
  "opcuapub.server_listening": {
    "zh-CN": "OPC UA 发布服务监听于 {0}",
    "zh-HK": "OPC UA 發佈服務監聽於 {0}",
    "en-US": "OPC UA publish server listening on {0}"
  },
  "opcuapub.server_stopped": {
    "zh-CN": "OPC UA 发布服务已停止：{0}",
    "zh-HK": "OPC UA 發佈服務已停止：{0}",
    "en-US": "OPC UA publish server stopped: {0}"
  },
  "redundancy.arbiter_unreachable": {
    "zh-CN": "仲裁网关不可达 gateway={0}",
    "zh-HK": "仲裁網關不可達 gateway={0}",
    "en-US": "Arbitration gateway unreachable gateway={0}"
  },
  "redundancy.monitor_started": {
    "zh-CN": "冗余监测已启动：模式={0}，启用={1}，目标={2}",
    "zh-HK": "冗餘監測已啟動：模式={0}，啟用={1}，目標={2}",
    "en-US": "Redundancy monitor started: mode={0}, enabled={1}, target={2}"
  },
  "redundancy.config_applied": {
    "zh-CN": "冗余配置已生效：模式={0}，启用={1}，目标={2}",
    "zh-HK": "冗餘配置已生效：模式={0}，啟用={1}，目標={2}",
    "en-US": "Redundancy config applied: mode={0}, enabled={1}, target={2}"
  },
  "redundancy.heartbeat_success": {
    "zh-CN": "冗余心跳成功：{0}",
    "zh-HK": "冗餘心跳成功：{0}",
    "en-US": "Redundancy heartbeat succeeded: {0}"
  },
  "redundancy.primary_confirmed": {
    "zh-CN": "已确认主服务器：{0}",
    "zh-HK": "已確認主伺服器：{0}",
    "en-US": "Primary server confirmed: {0}"
  },
  "redundancy.heartbeat_recovered": {
    "zh-CN": "冗余心跳已恢复：{0}，此前连续失败 {1} 次",
    "zh-HK": "冗餘心跳已恢復：{0}，此前連續失敗 {1} 次",
    "en-US": "Redundancy heartbeat recovered: {0}, previous failures={1}"
  },
  "redundancy.heartbeat_failed_debug": {
    "zh-CN": "冗余心跳失败：{0}，连续失败={1}/{2}，错误={3}",
    "zh-HK": "冗餘心跳失敗：{0}，連續失敗={1}/{2}，錯誤={3}",
    "en-US": "Redundancy heartbeat failed: {0}, failures={1}/{2}, error={3}"
  },
  "redundancy.heartbeat_failed": {
    "zh-CN": "冗余心跳首次失败：{0}，连续失败={1}/{2}，错误={3}",
    "zh-HK": "冗餘心跳首次失敗：{0}，連續失敗={1}/{2}，錯誤={3}",
    "en-US": "First redundancy heartbeat failure: {0}, failures={1}/{2}, error={3}"
  },
  "redundancy.takeover_blocked_unconfirmed": {
    "zh-CN": "禁止自动接管：从未成功确认主服务器 {0}，请检查主服务器地址和 HTTP 端口",
    "zh-HK": "禁止自動接管：從未成功確認主伺服器 {0}，請檢查主伺服器地址和 HTTP 端口",
    "en-US": "Automatic takeover blocked: primary server {0} was never confirmed; check its address and HTTP port"
  },
  "redundancy.takeover_started": {
    "zh-CN": "开始自动接管：目标={0}，连续失败={1}，失败持续={2}ms",
    "zh-HK": "開始自動接管：目標={0}，連續失敗={1}，失敗持續={2}ms",
    "en-US": "Automatic takeover started: target={0}, failures={1}, failed duration={2}ms"
  },
  "redundancy.role_changed": {
    "zh-CN": "冗余运行状态已切换：状态={0}，固定模式={1}，原因={2}",
    "zh-HK": "冗餘運行狀態已切換：狀態={0}，固定模式={1}，原因={2}",
    "en-US": "Redundancy runtime state changed: state={0}, configured mode={1}, reason={2}"
  },
  "redundancy.backup_master": {
    "zh-CN": "角色变更: BACKUP -> MASTER",
    "zh-HK": "角色變更: BACKUP -> MASTER",
    "en-US": "Role changed: BACKUP -> MASTER"
  },
  "redundancy.backup_node_id": {
    "zh-CN": "当前节点角色: 备机(BACKUP) node_id={0}",
    "zh-HK": "當前節點角色: 備機(BACKUP) node_id={0}",
    "en-US": "Current node role: standby (BACKUP) node_id={0}"
  },
  "redundancy.config_loaded": {
    "zh-CN": "冗余配置加载完成 role={0}={1}:{2}_id={3}",
    "zh-HK": "冗餘配置加載完成 role={0}={1}:{2}_id={3}",
    "en-US": "Redundancy config loaded role={0}, peer={1}:{2}, id={3}"
  },
  "redundancy.evt_46e112": {
    "zh-CN": "开始执行接管流程...",
    "zh-HK": "開始執行接管流程...",
    "en-US": "Starting takeover procedure..."
  },
  "redundancy.evt_50170f": {
    "zh-CN": "接管流程完成",
    "zh-HK": "接管流程完成",
    "en-US": "Takeover procedure completed"
  },
  "redundancy.evt_a0409d": {
    "zh-CN": "冗余功能未启用，默认运行在主机模式",
    "zh-HK": "冗餘功能未啟用，預設運行在主機模式",
    "en-US": "Redundancy is not enabled, running in master mode by default"
  },
  "redundancy.evt_b674de": {
    "zh-CN": "冗余模块关闭...",
    "zh-HK": "冗餘模塊關閉...",
    "en-US": "Redundancy module shutting down..."
  },
  "redundancy.master_backup": {
    "zh-CN": "角色变更: MASTER -> BACKUP",
    "zh-HK": "角色變更: MASTER -> BACKUP",
    "en-US": "Role changed: MASTER -> BACKUP"
  },
  "redundancy.master_node_id": {
    "zh-CN": "当前节点角色: 主机(MASTER) node_id={0}",
    "zh-HK": "當前節點角色: 主機(MASTER) node_id={0}",
    "en-US": "Current node role: master (MASTER) node_id={0}"
  },
  "redundancy.manager_error": {
    "zh-CN": "冗余管理器错误：{0}",
    "zh-HK": "冗餘管理器錯誤：{0}",
    "en-US": "Redundancy manager error: {0}"
  },
  "redundancy.node_active": {
    "zh-CN": "节点已进入 ACTIVE，节点 ID={0}，epoch={1}",
    "zh-HK": "節點已進入 ACTIVE，節點 ID={0}，epoch={1}",
    "en-US": "Node became ACTIVE, node ID={0}, epoch={1}"
  },
  "redundancy.role": {
    "zh-CN": "心跳探测已启动 role={0}",
    "zh-HK": "心跳探測已啟動 role={0}",
    "en-US": "Heartbeat probe started role={0}"
  },
  "redundancy.standby_network_fail": {
    "zh-CN": "备机自身网络异常，放弃接管",
    "zh-HK": "備機自身網絡異常，放棄接管",
    "en-US": "Standby node network abnormal, takeover abandoned"
  },
  "redundancy.udp": {
    "zh-CN": "UDP心跳地址解析失败: {0}",
    "zh-HK": "UDP心跳地址解析失敗: {0}",
    "en-US": "UDP heartbeat address resolve failed: {0}"
  },
  "redundancy.udp_2": {
    "zh-CN": "UDP心跳连接失败: {0}",
    "zh-HK": "UDP心跳連接失敗: {0}",
    "en-US": "UDP heartbeat connection failed: {0}"
  },
  "redundancy.udp_3": {
    "zh-CN": "UDP心跳发送失败: {0}",
    "zh-HK": "UDP心跳發送失敗: {0}",
    "en-US": "UDP heartbeat send failed: {0}"
  },
  "redundancy.udp_4": {
    "zh-CN": "UDP监听地址解析失败: {0}",
    "zh-HK": "UDP監聽地址解析失敗: {0}",
    "en-US": "UDP listen address resolve failed: {0}"
  },
  "redundancy.udp_5": {
    "zh-CN": "UDP监听失败: {0}",
    "zh-HK": "UDP監聽失敗: {0}",
    "en-US": "UDP listen failed: {0}"
  },
  "redundancy.vip": {
    "zh-CN": "VIP绑定失败，接管流程中止",
    "zh-HK": "VIP綁定失敗，接管流程中止",
    "en-US": "VIP binding failed, takeover aborted"
  },
  "redundancy.vip_2": {
    "zh-CN": "VIP解绑成功 vip={0}",
    "zh-HK": "VIP解綁成功 vip={0}",
    "en-US": "VIP unbound successfully vip={0}"
  },
  "redundancy.vip_bound": {
    "zh-CN": "VIP绑定 linux interface={0}={1}",
    "zh-HK": "VIP綁定 linux interface={0}={1}",
    "en-US": "VIP binding linux interface={0}, vip={1}"
  },
  "redundancy.vip_err": {
    "zh-CN": "VIP解绑失败 vip={0}={1}",
    "zh-HK": "VIP解綁失敗 vip={0}={1}",
    "en-US": "VIP unbind failed vip={0}, error={1}"
  },
  "redundancy.vip_interface": {
    "zh-CN": "VIP配置 vip={0}={1}",
    "zh-HK": "VIP配置 vip={0}={1}",
    "en-US": "VIP config vip={0}, interface={1}"
  },
  "redundancy.vip_interface_2": {
    "zh-CN": "VIP绑定成功 vip={0}={1}",
    "zh-HK": "VIP綁定成功 vip={0}={1}",
    "en-US": "VIP bound successfully vip={0}, interface={1}"
  },
  "redundancy.vip_interface_err": {
    "zh-CN": "VIP绑定失败 vip={0}={1}={2}",
    "zh-HK": "VIP綁定失敗 vip={0}={1}={2}",
    "en-US": "VIP bind failed vip={0}, interface={1}, error={2}"
  },
  "redundancy.vip_unbound": {
    "zh-CN": "VIP解绑 linux interface={0}={1}",
    "zh-HK": "VIP解綁 linux interface={0}={1}",
    "en-US": "VIP unbind linux interface={0}, vip={1}"
  },
  "redundancy.vip_windows_interface_vip": {
    "zh-CN": "VIP绑定 windows interface={0}={1}",
    "zh-HK": "VIP綁定 windows interface={0}={1}",
    "en-US": "VIP binding windows interface={0}, vip={1}"
  },
  "redundancy.vip_windows_interface_vip_2": {
    "zh-CN": "VIP解绑 windows interface={0}={1}",
    "zh-HK": "VIP解綁 windows interface={0}={1}",
    "en-US": "VIP unbind windows interface={0}, vip={1}"
  },
  "s7.set_error": {
    "zh-CN": "写入 PLC 失败：{0}",
    "zh-HK": "寫入 PLC 失敗：{0}",
    "en-US": "set PLC error: {0}"
  },
  "snmp.device_connected": {
    "zh-CN": "设备 {0}{1}",
    "zh-HK": "設備 {0}{1}",
    "en-US": "device {0}{1}"
  },
  "staticdata.evt_032388": {
    "zh-CN": "静态数据线程更新",
    "zh-HK": "靜態數據線程更新",
    "en-US": "Static data thread updated"
  },
  "syncdata.evt_16fa16": {
    "zh-CN": "数据同步完成,耗时:{0}",
    "zh-HK": "數據同步完成,耗時:{0}",
    "en-US": "Data sync completed, elapsed: {0}"
  },
  "syncdata.evt_c9fd34": {
    "zh-CN": "正在同步设备数据到内存...",
    "zh-HK": "正在同步設備數據到記憶體...",
    "en-US": "Syncing device data to memory..."
  },
  "system.add_failed": {
    "zh-CN": "新增失败：",
    "zh-HK": "新增失敗：",
    "en-US": "add failed:"
  },
  "system.debug_server_running": {
    "zh-CN": "调试服务已运行在 28081 端口",
    "zh-HK": "調試服務已運行在 28081 連接埠",
    "en-US": "debug server is running at 28081"
  },
  "system.err_error": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  },
  "system.evt_5b0c6f": {
    "zh-CN": "软件授权已过期，请联系管理员获取正式授权",
    "zh-HK": "軟件授權已過期，請聯繫管理員獲取正式授權",
    "en-US": "Software license expired, please contact the administrator for a valid license"
  },
  "system.evt_a52476": {
    "zh-CN": "授权文件已经更新",
    "zh-HK": "授權文件已經更新",
    "en-US": "License file updated"
  },
  "system.evt_cf8ad8": {
    "zh-CN": "系统运行版本:{0},发布时期:{1}",
    "zh-HK": "系統運行版本:{0},發佈時期:{1}",
    "en-US": "System version: {0}, release date: {1}"
  },
  "system.evt_e328d6": {
    "zh-CN": "开始清理内存和缓存",
    "zh-HK": "開始清理記憶體和快取",
    "en-US": "Starting memory and cache cleanup"
  },
  "system.evt_fe1b09": {
    "zh-CN": "授权文件已经删除",
    "zh-HK": "授權文件已經刪除",
    "en-US": "License file deleted"
  },
  "system.evt_ff7f63": {
    "zh-CN": "录像目录",
    "zh-HK": "錄像目錄",
    "en-US": "Recording directory"
  },
  "system.new_watcher_failed": {
    "zh-CN": "创建文件监听器失败：",
    "zh-HK": "創建文件監聽器失敗：",
    "en-US": "new watcher failed:"
  },
  "system.system_starting": {
    "zh-CN": "系统正在启动....",
    "zh-HK": "系統正在啟動....",
    "en-US": "System is starting...."
  },
  "system.www_ismctl_com": {
    "zh-CN": "目前使用的是个人免费版本,购买企业版本，请访问 www.ismctl.com 咨询购买。",
    "zh-HK": "目前使用的是個人免費版本,購買企業版本，請訪問 www.ismctl.com 諮詢購買。",
    "en-US": "You are using the personal free edition; to purchase the enterprise edition please visit www.ismctl.com"
  },
  "system.www_ismctl_com_2": {
    "zh-CN": "您使用的可能是盗版授权,请登陆 www.ismctl.com 联系我们,获取正式版授权。",
    "zh-HK": "您使用的可能是盜版授權,請登陸 www.ismctl.com 聯繫我們,獲取正式版授權。",
    "en-US": "Your license may be pirated; please visit www.ismctl.com to obtain a genuine license"
  },
  "taskplan.evt_2fcd3a": {
    "zh-CN": "执行任务失败",
    "zh-HK": "執行任務失敗",
    "en-US": "Task execution failed"
  },
  "taskplan.evt_59eafa": {
    "zh-CN": "设置设备数据错误{0}",
    "zh-HK": "設置設備數據錯誤{0}",
    "en-US": "Set device data error {0}"
  },
  "taskplan.evt_5d3dc4": {
    "zh-CN": "查询静态设备数据错误{0}: {1}",
    "zh-HK": "查詢靜態設備數據錯誤{0}: {1}",
    "en-US": "Query static device data error {0}: {1}"
  },
  "taskplan.evt_5dd5f0": {
    "zh-CN": "设置设备数据成功{0}",
    "zh-HK": "設置設備數據成功{0}",
    "en-US": "Set device data succeeded {0}"
  },
  "taskplan.evt_9607a0": {
    "zh-CN": "设置静态设备数据错误{0}: {1}",
    "zh-HK": "設置靜態設備數據錯誤{0}: {1}",
    "en-US": "Set static device data error {0}: {1}"
  },
  "taskplan.evt_b15252": {
    "zh-CN": "{0}导出并发送成功",
    "zh-HK": "{0}導出併發送成功",
    "en-US": "{0} exported and sent successfully"
  },
  "taskplan.evt_d6ed1e": {
    "zh-CN": "发送报表附件错误 {0}",
    "zh-HK": "發送報表附件錯誤 {0}",
    "en-US": "Send report attachment error {0}"
  },
  "taskplan.evt_d755f9": {
    "zh-CN": "执行任务成功",
    "zh-HK": "執行任務成功",
    "en-US": "Task executed successfully"
  },
  "taskplan.evt_fbd15c": {
    "zh-CN": "收件人：{0}，邮件发送失败：{1}",
    "zh-HK": "收件人：{0}，電郵傳送失敗：{1}",
    "en-US": "Email to {0} failed: {1}"
  },
  "taskplan.evt_fbd15c_2": {
    "zh-CN": "邮件已成功发送给 {0}",
    "zh-HK": "電郵已成功傳送給 {0}",
    "en-US": "Email sent to {0} successfully"
  },
  "taskplan.evt_ff0512": {
    "zh-CN": "{0}发送失败",
    "zh-HK": "{0}發送失敗",
    "en-US": "{0} send failed"
  },
  "taskplan.duplicate_skipped": {
    "zh-CN": "已跳过重复任务执行：{0}",
    "zh-HK": "已略過重複任務執行：{0}",
    "en-US": "Duplicate task execution skipped: {0}"
  },
  "taskplan.execution_guard_failed": {
    "zh-CN": "任务执行幂等检查失败：任务={0}，错误={1}",
    "zh-HK": "任務執行冪等檢查失敗：任務={0}，錯誤={1}",
    "en-US": "Task execution guard failed: task={0}, error={1}"
  },
  "taskplan.not_active": {
    "zh-CN": "节点不是 ACTIVE，已跳过任务：{0}",
    "zh-HK": "節點不是 ACTIVE，已略過任務：{0}",
    "en-US": "Node is not ACTIVE; task skipped: {0}"
  },
  "taskplan.json": {
    "zh-CN": "解析{0}的数据:{1}错误,不是标准的JSON格式",
    "zh-HK": "解析{0}的數據:{1}錯誤,不是標準的JSON格式",
    "en-US": "Failed to parse data of {0}: {1}, not a valid JSON"
  },
  "triggerAlarm.linkage_recovery_write_failed": {
    "zh-CN": "触发器联动恢复写入失败: project={0}={1}={2}={3}",
    "zh-HK": "觸發器聯動恢復寫入失敗: project={0}={1}={2}={3}",
    "en-US": "Trigger linkage recovery write failed: project={0}, trigger={1}, device={2}, error={3}"
  },
  "triggerAlarm.linkage_write_failed": {
    "zh-CN": "触发器联动写入失败: project={0}={1}={2}={3}",
    "zh-HK": "觸發器聯動寫入失敗: project={0}={1}={2}={3}",
    "en-US": "Trigger linkage write failed: project={0}, trigger={1}, device={2}, error={3}"
  },
  "triggerAlarm.proactive_exit": {
    "zh-CN": "触发器主动退出",
    "zh-HK": "觸發器主動退出",
    "en-US": "Trigger exited proactively"
  },
  "upgrade.do_upgrade_failed": {
    "zh-CN": "升级处理失败: {0}",
    "zh-HK": "升級處理失敗: {0}",
    "en-US": "Upgrade processing failed: {0}"
  },
  "upgrade.errmsg": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  },
  "upgrade.errmsg_2": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  },
  "upgrade.errmsg_3": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  },
  "upgrade.errmsg_4": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  },
  "upgrade.errmsg_5": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  },
  "upgrade.errmsg_6": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  },
  "upgrade.evt_2ed2b5": {
    "zh-CN": "服务启动成功,请使用浏览器访问服务。",
    "zh-HK": "服務啟動成功,請使用瀏覽器訪問服務。",
    "en-US": "Service started successfully, please access it with a browser"
  },
  "upgrade.evt_671658": {
    "zh-CN": "检测到服务退出,正在重新启动......",
    "zh-HK": "檢測到服務退出,正在重新啟動......",
    "en-US": "Service exit detected, restarting..."
  },
  "upgrade.evt_6a1f19": {
    "zh-CN": "获取进程列表失败: {0}",
    "zh-HK": "獲取進程列表失敗: {0}",
    "en-US": "Get process list failed: {0}"
  },
  "upgrade.evt_7c6847": {
    "zh-CN": "服务启动成功......",
    "zh-HK": "服務啟動成功......",
    "en-US": "Service started successfully......"
  },
  "upgrade.evt_c6eaf9": {
    "zh-CN": "正在启动服务......",
    "zh-HK": "正在啟動服務......",
    "en-US": "Starting service......"
  },
  "upgrade.ism": {
    "zh-CN": "ISM升级完成",
    "zh-HK": "ISM升級完成",
    "en-US": "ISM upgrade completed"
  },
  "upgrade.ism_2": {
    "zh-CN": "ISM 升级完成准备重启",
    "zh-HK": "ISM 升級完成準備重啟",
    "en-US": "ISM upgrade completed, preparing to restart"
  },
  "upgrade.ism_3": {
    "zh-CN": "ISM 不支持当前系统架构",
    "zh-HK": "ISM 不支持當前系統架構",
    "en-US": "ISM does not support the current system architecture"
  },
  "upgrade.ism_4": {
    "zh-CN": "ISM 退出，准备重启启动",
    "zh-HK": "ISM 退出，準備重啟啟動",
    "en-US": "ISM exited, preparing to restart"
  },
  "upgrade.okmsg": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  },
  "upgrade.package_found": {
    "zh-CN": "发现ISM升级包: {0}",
    "zh-HK": "發現ISM升級包: {0}",
    "en-US": "ISM upgrade package found: {0}"
  },
  "upgrade.remove_package_failed": {
    "zh-CN": "删除升级包失败: {0}",
    "zh-HK": "刪除升級包失敗: {0}",
    "en-US": "Delete upgrade package failed: {0}"
  },
  "upgrade.server_exited": {
    "zh-CN": "ISMServer已正常退出，PID={0}",
    "zh-HK": "ISMServer已正常退出，PID={0}",
    "en-US": "ISMServer exited normally, PID={0}"
  },
  "upgrade.server_exited_error": {
    "zh-CN": "ISMServer已退出，PID={0}，错误={1}",
    "zh-HK": "ISMServer已退出，PID={0}，錯誤={1}",
    "en-US": "ISMServer exited, PID={0}, error={1}"
  },
  "upgrade.server_exited_restart": {
    "zh-CN": "ISMServer退出，4秒后重新启动",
    "zh-HK": "ISMServer退出，4秒後重新啟動",
    "en-US": "ISMServer exited, restarting in 4 seconds"
  },
  "upgrade.server_not_running": {
    "zh-CN": "ISMServer未运行，准备启动",
    "zh-HK": "ISMServer未運行，準備啟動",
    "en-US": "ISMServer is not running, preparing to start"
  },
  "upgrade.server_path": {
    "zh-CN": "ISMServer路径: {0}",
    "zh-HK": "ISMServer路徑: {0}",
    "en-US": "ISMServer path: {0}"
  },
  "upgrade.server_retry": {
    "zh-CN": "4秒后重新尝试启动",
    "zh-HK": "4秒後重新嘗試啟動",
    "en-US": "Retry startup in 4 seconds"
  },
  "upgrade.server_running": {
    "zh-CN": "ISMServer正在运行",
    "zh-HK": "ISMServer正在運行",
    "en-US": "ISMServer is running"
  },
  "upgrade.server_start_failed": {
    "zh-CN": "ISMServer启动失败: {0}",
    "zh-HK": "ISMServer啟動失敗: {0}",
    "en-US": "ISMServer start failed: {0}"
  },
  "upgrade.unzip_failed": {
    "zh-CN": "ISM升级失败: {0}",
    "zh-HK": "ISM升級失敗: {0}",
    "en-US": "ISM upgrade failed: {0}"
  },
  "upgrade.warnmsg": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  },
  "video.config_parse_failed": {
    "zh-CN": "解析视频配置失败：{0}",
    "zh-HK": "解析視頻配置失敗：{0}",
    "en-US": "parse video config failed: {0}"
  },
  "video.config_read_failed": {
    "zh-CN": "读取视频配置失败：{0}",
    "zh-HK": "讀取視頻配置失敗：{0}",
    "en-US": "read video config failed: {0}"
  },
  "video.gb28181_start_failed": {
    "zh-CN": "国标视频服务启动失败: {0}",
    "zh-HK": "國標視頻服務啟動失敗: {0}",
    "en-US": "GB/T video service start failed: {0}"
  },
  "video.gb28181_start_success": {
    "zh-CN": "国标视频服务启动成功",
    "zh-HK": "國標視頻服務啟動成功",
    "en-US": "GB/T video service started successfully"
  },
  "video.gb28181_starting": {
    "zh-CN": "正在启动国标视频服务...",
    "zh-HK": "正在啟動國標視頻服務...",
    "en-US": "Starting GB/T video service..."
  },
  "video.unsupported_arch": {
    "zh-CN": "GB28181Server 不支持当前系统架构",
    "zh-HK": "GB28181Server 不支持當前系統架構",
    "en-US": "GB28181Server does not support the current system architecture"
  },
  "videoserver.evt_615c6a": {
    "zh-CN": "结束录制",
    "zh-HK": "結束錄製",
    "en-US": "Recording finished"
  },
  "videoserver.evt_8f504c": {
    "zh-CN": "开始录像，文件名：",
    "zh-HK": "開始錄像，文件名：",
    "en-US": "Start recording, file name:"
  },
  "videoserver.evt_c1efb5": {
    "zh-CN": "正在启动国标视频服务...",
    "zh-HK": "正在啟動國標視頻服務...",
    "en-US": "Starting GB/T video service..."
  },
  "bacnet.connect_failed": {
    "zh-CN": "BACnet 设备连接失败",
    "zh-HK": "BACnet 設備連接失敗",
    "en-US": "BACnet device connection failed"
  },
  "bacnet.device_connected": {
    "zh-CN": "BACnet 设备已连接",
    "zh-HK": "BACnet 設備已連接",
    "en-US": "BACnet device connected"
  },
  "bacnet.manual_stop": {
    "zh-CN": "BACnet 设备已手动停止",
    "zh-HK": "BACnet 設備已手動停止",
    "en-US": "BACnet device manually stopped"
  },
  "bacnet.read_value_failed": {
    "zh-CN": "BACnet 读取值失败",
    "zh-HK": "BACnet 讀取值失敗",
    "en-US": "BACnet value read failed"
  },
  "cjt188.connect_failed": {
    "zh-CN": "CJT188 设备连接失败",
    "zh-HK": "CJT188 設備連接失敗",
    "en-US": "CJT188 device connection failed"
  },
  "cjt188.connect_lost": {
    "zh-CN": "CJT188 设备连接已断开",
    "zh-HK": "CJT188 設備連接已中斷",
    "en-US": "CJT188 device connection lost"
  },
  "cjt188.exit": {
    "zh-CN": "CJT188 设备已退出",
    "zh-HK": "CJT188 設備已退出",
    "en-US": "CJT188 device exited"
  },
  "cjt188.no_response": {
    "zh-CN": "CJT188 设备无响应",
    "zh-HK": "CJT188 設備無響應",
    "en-US": "CJT188 device is not responding"
  },
  "dlt645.connect_failed": {
    "zh-CN": "DLT645 设备连接失败",
    "zh-HK": "DLT645 設備連接失敗",
    "en-US": "DLT645 device connection failed"
  },
  "dlt645.connect_lost": {
    "zh-CN": "DLT645 设备连接已断开",
    "zh-HK": "DLT645 設備連接已中斷",
    "en-US": "DLT645 device connection lost"
  },
  "dlt645.exit": {
    "zh-CN": "DLT645 设备已退出",
    "zh-HK": "DLT645 設備已退出",
    "en-US": "DLT645 device exited"
  },
  "dlt645.no_response": {
    "zh-CN": "DLT645 设备无响应",
    "zh-HK": "DLT645 設備無響應",
    "en-US": "DLT645 device is not responding"
  },
  "dnp3.device_stopped": {
    "zh-CN": "DNP3 设备已停止",
    "zh-HK": "DNP3 設備已停止",
    "en-US": "DNP3 device stopped"
  },
  "dnp3.device_submitted": {
    "zh-CN": "DNP3 设备已提交到适配器",
    "zh-HK": "DNP3 設備已提交到適配器",
    "en-US": "DNP3 device submitted to adapter"
  },
  "fins.connect_failed": {
    "zh-CN": "FINS 设备连接失败",
    "zh-HK": "FINS 設備連接失敗",
    "en-US": "FINS device connection failed"
  },
  "fins.gather_comm_failed": {
    "zh-CN": "FINS 采集通信失败",
    "zh-HK": "FINS 採集通訊失敗",
    "en-US": "FINS collection communication failed"
  },
  "fins.health_check_failed": {
    "zh-CN": "FINS 设备健康检查失败",
    "zh-HK": "FINS 設備健康檢查失敗",
    "en-US": "FINS device health check failed"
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
  },
  "historydata.influxdb_write_failed": {
    "zh-CN": "写入 InfluxDB 历史数据失败：{0}",
    "zh-HK": "寫入 InfluxDB 歷史數據失敗：{0}",
    "en-US": "Failed to write InfluxDB history data: {0}"
  },
  "historydata.tsdb_write_failed": {
    "zh-CN": "写入 TDengine 历史数据失败：{0}",
    "zh-HK": "寫入 TDengine 歷史數據失敗：{0}",
    "en-US": "Failed to write TDengine history data: {0}"
  },
  "hj212.client_disconnected": {
    "zh-CN": "HJ212 客户端已断开连接",
    "zh-HK": "HJ212 客户端已中斷連接",
    "en-US": "HJ212 client disconnected"
  },
  "hj212.connect_lost": {
    "zh-CN": "HJ212 设备连接已断开",
    "zh-HK": "HJ212 設備連接已中斷",
    "en-US": "HJ212 device connection lost"
  },
  "iec104.connect_failed": {
    "zh-CN": "IEC104 设备连接失败",
    "zh-HK": "IEC104 設備連接失敗",
    "en-US": "IEC104 device connection failed"
  },
  "iec104.connect_success": {
    "zh-CN": "IEC104 设备连接成功",
    "zh-HK": "IEC104 設備連接成功",
    "en-US": "IEC104 device connected"
  },
  "iec104.manual_stop": {
    "zh-CN": "IEC104 设备已手动停止",
    "zh-HK": "IEC104 設備已手動停止",
    "en-US": "IEC104 device manually stopped"
  },
  "iec104.reconnect_wait": {
    "zh-CN": "IEC104 设备正在等待重连",
    "zh-HK": "IEC104 設備正在等待重新連接",
    "en-US": "IEC104 device is waiting to reconnect"
  },
  "iec61850.connect_failed": {
    "zh-CN": "IEC61850 设备连接失败",
    "zh-HK": "IEC61850 設備連接失敗",
    "en-US": "IEC61850 device connection failed"
  },
  "iec61850.device_connected": {
    "zh-CN": "IEC61850 设备已连接",
    "zh-HK": "IEC61850 設備已連接",
    "en-US": "IEC61850 device connected"
  },
  "iec61850.manual_stop": {
    "zh-CN": "IEC61850 设备已手动停止",
    "zh-HK": "IEC61850 設備已手動停止",
    "en-US": "IEC61850 device manually stopped"
  },
  "modbus.client_uninitialized": {
    "zh-CN": "Modbus 客户端未初始化",
    "zh-HK": "Modbus 客户端未初始化",
    "en-US": "Modbus client is not initialized"
  },
  "modbus.manual_stop": {
    "zh-CN": "Modbus 设备已手动停止",
    "zh-HK": "Modbus 設備已手動停止",
    "en-US": "Modbus device manually stopped"
  },
  "modbus.tcp_connect_failed": {
    "zh-CN": "Modbus TCP 连接失败",
    "zh-HK": "Modbus TCP 連接失敗",
    "en-US": "Modbus TCP connection failed"
  },
  "modbus.tcp_server_unregistered": {
    "zh-CN": "Modbus TCP 服务端连接未注册",
    "zh-HK": "Modbus TCP 服務端連接未註冊",
    "en-US": "Modbus TCP server connection is not registered"
  },
  "mqtt.connection_lost": {
    "zh-CN": "MQTT 连接已断开",
    "zh-HK": "MQTT 連接已中斷",
    "en-US": "MQTT connection lost"
  },
  "mqtt.log": {
    "zh-CN": "订阅 {0} 失败",
    "zh-HK": "訂閱 {0} 失敗",
    "en-US": "Failed to subscribe to {0}"
  },
  "mqtt.subscribe_success": {
    "zh-CN": "订阅 {0} 成功",
    "zh-HK": "訂閱 {0} 成功",
    "en-US": "Subscribed to {0} successfully"
  },
  "mqtt_push.broker_connect_failed": {
    "zh-CN": "MQTT 推送接口连接 Broker 失败",
    "zh-HK": "MQTT 推送接口連接 Broker 失敗",
    "en-US": "MQTT push interface failed to connect to broker"
  },
  "mqtt_push.connect_lost": {
    "zh-CN": "MQTT 推送接口连接已断开",
    "zh-HK": "MQTT 推送接口連接已中斷",
    "en-US": "MQTT push interface connection lost"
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
  },
  "opcua.connect_extra_parse_failed": {
    "zh-CN": "解析 OPC UA 额外数据失败",
    "zh-HK": "解析 OPC UA 額外數據失敗",
    "en-US": "Failed to parse OPC UA extra data"
  },
  "opcua.connect_failed": {
    "zh-CN": "OPC UA 设备连接失败",
    "zh-HK": "OPC UA 設備連接失敗",
    "en-US": "OPC UA device connection failed"
  },
  "opcua.connect_get_endpoints_failed": {
    "zh-CN": "获取 OPC UA 服务端端点失败",
    "zh-HK": "獲取 OPC UA 服務端端點失敗",
    "en-US": "Failed to get OPC UA server endpoints"
  },
  "opcua.connect_invalid_security_mode": {
    "zh-CN": "OPC UA 消息安全模式无效",
    "zh-HK": "OPC UA 消息安全模式無效",
    "en-US": "Invalid OPC UA message security mode"
  },
  "opcua.connect_invalid_security_policy": {
    "zh-CN": "OPC UA 安全策略无效",
    "zh-HK": "OPC UA 安全策略無效",
    "en-US": "Invalid OPC UA security policy"
  },
  "opcua.connect_no_endpoint": {
    "zh-CN": "未找到合适的 OPC UA 服务端端点",
    "zh-HK": "未找到合適的 OPC UA 服務端端點",
    "en-US": "No suitable OPC UA server endpoint found"
  },
  "opcua.connect_retry": {
    "zh-CN": "OPC UA 连接已断开，正在等待重连",
    "zh-HK": "OPC UA 連接已中斷，正在等待重新連接",
    "en-US": "OPC UA connection lost; waiting to reconnect"
  },
  "opcua.connect_unknown_auth": {
    "zh-CN": "OPC UA 认证模式未知，已使用匿名模式",
    "zh-HK": "OPC UA 認證模式未知，已使用匿名模式",
    "en-US": "Unknown OPC UA authentication mode; using Anonymous"
  },
  "opcua.connect_validate_failed": {
    "zh-CN": "OPC UA 端点验证失败",
    "zh-HK": "OPC UA 端點驗證失敗",
    "en-US": "OPC UA endpoint validation failed"
  },
  "opcua.device_connected": {
    "zh-CN": "OPC UA 设备已连接",
    "zh-HK": "OPC UA 設備已連接",
    "en-US": "OPC UA device connected"
  },
  "opcua.expression_error": {
    "zh-CN": "OPC UA 转换表达式解析失败",
    "zh-HK": "OPC UA 轉換表達式解析失敗",
    "en-US": "OPC UA conversion expression parse failed"
  },
  "opcua.expression_exec_error": {
    "zh-CN": "OPC UA 转换表达式执行失败",
    "zh-HK": "OPC UA 轉換表達式執行失敗",
    "en-US": "OPC UA conversion expression execution failed"
  },
  "opcua.manual_stop": {
    "zh-CN": "OPC UA 设备已手动停止",
    "zh-HK": "OPC UA 設備已手動停止",
    "en-US": "OPC UA device manually stopped"
  },
  "opcua.nodeid_parse_error": {
    "zh-CN": "OPC UA NodeID 解析失败",
    "zh-HK": "OPC UA NodeID 解析失敗",
    "en-US": "OPC UA NodeID parse failed"
  },
  "opcua.read_failed": {
    "zh-CN": "OPC UA 数据读取失败",
    "zh-HK": "OPC UA 數據讀取失敗",
    "en-US": "OPC UA data read failed"
  },
  "opcua.status_not_ok": {
    "zh-CN": "OPC UA 节点状态异常",
    "zh-HK": "OPC UA 節點狀態異常",
    "en-US": "OPC UA node status is not OK"
  },
  "s7.connect_failed": {
    "zh-CN": "S7 设备连接失败",
    "zh-HK": "S7 設備連接失敗",
    "en-US": "S7 device connection failed"
  },
  "s7.connect_lost": {
    "zh-CN": "S7 设备连接已断开",
    "zh-HK": "S7 設備連接已中斷",
    "en-US": "S7 device connection lost"
  },
  "s7.data_convert_error": {
    "zh-CN": "S7 数据偏移转换失败",
    "zh-HK": "S7 數據偏移轉換失敗",
    "en-US": "S7 data offset conversion failed"
  },
  "s7.device_connected": {
    "zh-CN": "S7 设备已连接",
    "zh-HK": "S7 設備已連接",
    "en-US": "S7 device connected"
  },
  "s7.expression_error": {
    "zh-CN": "S7 转换表达式解析失败",
    "zh-HK": "S7 轉換表達式解析失敗",
    "en-US": "S7 conversion expression parse failed"
  },
  "s7.expression_exec_error": {
    "zh-CN": "S7 转换表达式执行失败",
    "zh-HK": "S7 轉換表達式執行失敗",
    "en-US": "S7 conversion expression execution failed"
  },
  "s7.extra_parse_failed": {
    "zh-CN": "解析 S7 额外数据失败",
    "zh-HK": "解析 S7 額外數據失敗",
    "en-US": "Failed to parse S7 extra data"
  },
  "s7.manual_stop": {
    "zh-CN": "S7 设备已手动停止",
    "zh-HK": "S7 設備已手動停止",
    "en-US": "S7 device manually stopped"
  },
  "s7.panic": {
    "zh-CN": "S7 设备连接发生异常",
    "zh-HK": "S7 設備連接發生異常",
    "en-US": "S7 device connection panic recovered"
  },
  "snmp.auth_unsupported": {
    "zh-CN": "SNMP 认证算法不受支持",
    "zh-HK": "SNMP 認證算法不受支持",
    "en-US": "SNMP authentication algorithm is not supported"
  },
  "snmp.connect_failed": {
    "zh-CN": "SNMP 设备连接失败",
    "zh-HK": "SNMP 設備連接失敗",
    "en-US": "SNMP device connection failed"
  },
  "snmp.connect_timeout": {
    "zh-CN": "SNMP 设备连接超时",
    "zh-HK": "SNMP 設備連接逾時",
    "en-US": "SNMP device connection timed out"
  },
  "snmp.data_read_failed": {
    "zh-CN": "SNMP 数据读取失败",
    "zh-HK": "SNMP 數據讀取失敗",
    "en-US": "SNMP data read failed"
  },
  "snmp.expression_error": {
    "zh-CN": "SNMP 转换表达式解析失败",
    "zh-HK": "SNMP 轉換表達式解析失敗",
    "en-US": "SNMP conversion expression parse failed"
  },
  "snmp.expression_exec_error": {
    "zh-CN": "SNMP 转换表达式执行失败",
    "zh-HK": "SNMP 轉換表達式執行失敗",
    "en-US": "SNMP conversion expression execution failed"
  },
  "snmp.extra_parse_failed": {
    "zh-CN": "解析 SNMP 额外数据失败",
    "zh-HK": "解析 SNMP 額外數據失敗",
    "en-US": "Failed to parse SNMP extra data"
  },
  "snmp.manual_stop": {
    "zh-CN": "SNMP 设备已手动停止",
    "zh-HK": "SNMP 設備已手動停止",
    "en-US": "SNMP device manually stopped"
  },
  "snmp.privacy_unsupported": {
    "zh-CN": "SNMP 隐私算法不受支持",
    "zh-HK": "SNMP 私隱算法不受支持",
    "en-US": "SNMP privacy algorithm is not supported"
  },
  "snmp.security_unsupported": {
    "zh-CN": "SNMP 安全级别不受支持",
    "zh-HK": "SNMP 安全級別不受支持",
    "en-US": "SNMP security level is not supported"
  },
  "snmp.set_auth_unsupported": {
    "zh-CN": "SNMP 写入认证算法不受支持",
    "zh-HK": "SNMP 寫入認證算法不受支持",
    "en-US": "SNMP write authentication algorithm is not supported"
  },
  "snmp.set_extra_parse_failed": {
    "zh-CN": "解析 SNMP 写入额外数据失败",
    "zh-HK": "解析 SNMP 寫入額外數據失敗",
    "en-US": "Failed to parse SNMP write extra data"
  },
  "snmp.set_privacy_unsupported": {
    "zh-CN": "SNMP 写入隐私算法不受支持",
    "zh-HK": "SNMP 寫入私隱算法不受支持",
    "en-US": "SNMP write privacy algorithm is not supported"
  },
  "snmp.set_security_unsupported": {
    "zh-CN": "SNMP 写入安全级别不受支持",
    "zh-HK": "SNMP 寫入安全級別不受支持",
    "en-US": "SNMP write security level is not supported"
  },
  "snmp.version_unsupported": {
    "zh-CN": "SNMP 协议版本不受支持",
    "zh-HK": "SNMP 協議版本不受支持",
    "en-US": "SNMP protocol version is not supported"
  },
  "video.connect_failed": {
    "zh-CN": "视频设备连接失败",
    "zh-HK": "視頻設備連接失敗",
    "en-US": "Video device connection failed"
  },
  "video.connect_lost": {
    "zh-CN": "视频设备连接已断开",
    "zh-HK": "視頻設備連接已中斷",
    "en-US": "Video device connection lost"
  },
  "video.device_connected": {
    "zh-CN": "视频设备已连接",
    "zh-HK": "視頻設備已連接",
    "en-US": "Video device connected"
  },
  "video.manual_stop": {
    "zh-CN": "视频设备已手动停止",
    "zh-HK": "視頻設備已手動停止",
    "en-US": "Video device manually stopped"
  },
  "video.no_keyframe": {
    "zh-CN": "视频流无关键帧",
    "zh-HK": "視頻流無關鍵幀",
    "en-US": "Video stream has no keyframe"
  },
  "video.no_video_stream": {
    "zh-CN": "视频设备无视频流",
    "zh-HK": "視頻設備無視頻流",
    "en-US": "Video device has no video stream"
  },
  "video.rtsp_connect_failed": {
    "zh-CN": "RTSP 连接失败",
    "zh-HK": "RTSP 連接失敗",
    "en-US": "RTSP connection failed"
  },
  "video.rtsp_stream_stopped": {
    "zh-CN": "RTSP 视频流已中断",
    "zh-HK": "RTSP 視頻流已中斷",
    "en-US": "RTSP stream stopped"
  },
  "video.write_packet_failed": {
    "zh-CN": "视频数据包写入失败",
    "zh-HK": "視頻數據包寫入失敗",
    "en-US": "Video packet write failed"
  }
};
export default {
  "version": 1,
  "defaultLang": "zh-CN",
  "notes": "前端独立维护的运行日志多语言目录。占位符 {0} {1} 使用运行日志接口 contextJson.params 中的参数。",
  "messages": {
    "alarm.alarm_notice_script_execute": {
      "zh-CN": "{0}，告警通知脚本执行错误：{1}",
      "zh-HK": "{0}，告警通知腳本執行錯誤：{1}",
      "en-US": "{0},Alarm notice script execute error: {1}"
    },
    "alarm.evt_17f2ef": {
      "zh-CN": "收件人：{0}，邮件发送失败：{1}",
      "zh-HK": "收件人：{0}，電郵傳送失敗：{1}",
      "en-US": "Email to {0} failed: {1}"
    },
    "alarm.evt_17f2ef_2": {
      "zh-CN": "邮件已成功发送给 {0}",
      "zh-HK": "電郵已成功傳送給 {0}",
      "en-US": "Email sent to {0} successfully"
    },
    "alarm.evt_f3fbdb": {
      "zh-CN": "查询告警通知脚本失败:",
      "zh-HK": "查詢告警通知腳本失敗:",
      "en-US": "Query alarm notice script failed:"
    },
    "bacnet.bacnet": {
      "zh-CN": "不支持的BACnet对象类型: {0}",
      "zh-HK": "不支持的BACnet對象類型: {0}",
      "en-US": "Unsupported BACnet object type: {0}"
    },
    "bacnet.bacnet_2": {
      "zh-CN": "创建BACnet客户端失败: {0},{1}",
      "zh-HK": "創建BACnet客户端失敗: {0},{1}",
      "en-US": "Create BACnet client failed: {0}, {1}"
    },
    "bacnet.bacnet_3": {
      "zh-CN": "BACnet d端口错误: {0},{1}",
      "zh-HK": "BACnet d連接埠錯誤: {0},{1}",
      "en-US": "BACnet port error: {0}, {1}"
    },
    "bacnet.bacnet_4": {
      "zh-CN": "设备{0}的BACnet客户端已关闭",
      "zh-HK": "設備{0}的BACnet客户端已關閉",
      "en-US": "BACnet client of device {0} has been closed"
    },
    "bacnet.bacnet_datauuid": {
      "zh-CN": "查询BACnet写数据配置失败: {0}, DataUuid: {1}",
      "zh-HK": "查詢BACnet寫數據配置失敗: {0}, DataUuid: {1}",
      "en-US": "Query BACnet write config failed: {0}, DataUuid: {1}"
    },
    "bacnet.bacnet_datauuid_device_uuid": {
      "zh-CN": "获取BACnet客户端失败: {0}, DataUuid: {1}, device_uuid: {2}",
      "zh-HK": "獲取BACnet客户端失敗: {0}, DataUuid: {1}, device_uuid: {2}",
      "en-US": "Get BACnet client failed: {0}, DataUuid: {1}, device_uuid: {2}"
    },
    "bacnet.bacnet_datauuid_value_object": {
      "zh-CN": "BACnet写数据成功: DataUuid: {0}, Value: {1}, Object: {2}",
      "zh-HK": "BACnet寫數據成功: DataUuid: {0}, Value: {1}, Object: {2}",
      "en-US": "BACnet write succeeded: DataUuid: {0}, Value: {1}, Object: {2}"
    },
    "bacnet.bacnet_device_uuid": {
      "zh-CN": "BACnet客户端缓存类型错误, device_uuid: {0}",
      "zh-HK": "BACnet客户端快取類型錯誤, device_uuid: {0}",
      "en-US": "BACnet client cache type error, device_uuid: {0}"
    },
    "bacnet.bacnet_ip": {
      "zh-CN": "BACnet IP 地址错误: {0},{1}",
      "zh-HK": "BACnet IP 地址錯誤: {0},{1}",
      "en-US": "BACnet IP address error: {0}, {1}"
    },
    "bacnet.bacnet_ip_ipv4": {
      "zh-CN": "BACnet IP地址格式错误（非合法IPv4地址）: {0},{1}",
      "zh-HK": "BACnet IP地址格式錯誤（非合法IPv4地址）: {0},{1}",
      "en-US": "Invalid BACnet IP address format (not a valid IPv4 address): {0}, {1}"
    },
    "bacnet.bacnet_ip_ipv4_2": {
      "zh-CN": "BACnet IP地址非IPv4格式: {0},{1}",
      "zh-HK": "BACnet IP地址非IPv4格式: {0},{1}",
      "en-US": "BACnet IP address is not IPv4: {0}, {1}"
    },
    "bacnet.bacnet_json": {
      "zh-CN": "解析{0}的BACnet的额外数据:{1}错误,不是标准的JSON格式",
      "zh-HK": "解析{0}的BACnet的額外數據:{1}錯誤,不是標準的JSON格式",
      "en-US": "Failed to parse extra BACnet data of {0}: {1}, not a valid JSON"
    },
    "bacnet.bacnet_object_value": {
      "zh-CN": "BACnet写属性失败: {0}, Object: {1}, Value: {2}",
      "zh-HK": "BACnet寫屬性失敗: {0}, Object: {1}, Value: {2}",
      "en-US": "BACnet write property failed: {0}, Object: {1}, Value: {2}"
    },
    "bacnet.datauuid_device_uuid_datauuid": {
      "zh-CN": "未查询到DataUuid对应的device_uuid, DataUuid: {0}",
      "zh-HK": "未查詢到DataUuid對應的device_uuid, DataUuid: {0}",
      "en-US": "No device_uuid found for DataUuid, DataUuid: {0}"
    },
    "bacnet.evt_183ec9": {
      "zh-CN": "多状态输出值必须为整数，当前值: {0}",
      "zh-HK": "多狀態輸出值必須為整數，當前值: {0}",
      "en-US": "Multi-state output value must be an integer, current value: {0}"
    },
    "bacnet.evt_9b8d49": {
      "zh-CN": "读取值失败: {0},{1},{2}",
      "zh-HK": "讀取值失敗: {0},{1},{2}",
      "en-US": "Read value failed: {0}, {1}, {2}"
    },
    "bacnet.evt_cab159": {
      "zh-CN": "开关量值只能是0或1，当前值: {0}",
      "zh-HK": "開關量值只能是0或1，當前值: {0}",
      "en-US": "Boolean value must be 0 or 1, current value: {0}"
    },
    "bacnet.mo": {
      "zh-CN": "MO值必须大于等于1，当前值: {0}",
      "zh-HK": "MO值必須大於或等於1，當前值: {0}",
      "en-US": "MO value must be at least 1, current value: {0}"
    },
    "bacnet.objid_name_err_error": {
      "zh-CN": "{0}转换表达式错误：{1}",
      "zh-HK": "{0}轉換表達式錯誤：{1}",
      "en-US": "{0} conversion expression error: {1}"
    },
    "bacnet.objid_name_exler_error": {
      "zh-CN": "{0}转换表达式执行错误：{1}",
      "zh-HK": "{0}轉換表達式執行錯誤：{1}",
      "en-US": "{0} conversion expression execution error: {1}"
    },
    "bacnet.value": {
      "zh-CN": "转换模拟量值失败: {0}, Value: {1}",
      "zh-HK": "轉換模擬量值失敗: {0}, Value: {1}",
      "en-US": "Convert analog value failed: {0}, Value: {1}"
    },
    "bacnet.value_2": {
      "zh-CN": "转换开关量值失败: {0}, Value: {1}",
      "zh-HK": "轉換開關量值失敗: {0}, Value: {1}",
      "en-US": "Convert boolean value failed: {0}, Value: {1}"
    },
    "bacnet.value_3": {
      "zh-CN": "转换多状态输出值失败: {0}, Value: {1}",
      "zh-HK": "轉換多狀態輸出值失敗: {0}, Value: {1}",
      "en-US": "Convert multi-state output value failed: {0}, Value: {1}"
    },
    "cjt188.cjt188": {
      "zh-CN": "CJT188串包重试后读取成功,设备:{0},地址:{1},数据标识:{2},重试次数:{3}",
      "zh-HK": "CJT188串包重試後讀取成功,設備:{0},地址:{1},數據標識:{2},重試次數:{3}",
      "en-US": "CJT188 read succeeded after retry, device: {0}, address: {1}, data id: {2}, retries: {3}"
    },
    "cjt188.cjt188_2": {
      "zh-CN": "CJT188检测到串包,丢弃响应并重试,设备:{0},地址:{1},数据标识:{2},重试:{3}/2,校验:{4}",
      "zh-HK": "CJT188檢測到串包,丟棄響應並重試,設備:{0},地址:{1},數據標識:{2},重試:{3}/2,校驗:{4}",
      "en-US": "CJT188 detected interleaved packet, discarding response and retrying, device: {0}, address: {1}, data id: {2}, retry: {3}/2, checksum: {4}"
    },
    "cjt188.cjt188_server_recv_id": {
      "zh-CN": "CJT188 服务端接收 ID",
      "zh-HK": "CJT188 服務端接收 ID",
      "en-US": "CJT188 Server Recv ID"
    },
    "cjt188.evt_161c49": {
      "zh-CN": "设备:{0},地址:{1},设备已连接",
      "zh-HK": "設備:{0},地址:{1},設備已連接",
      "en-US": "Device: {0}, address: {1}, device connected"
    },
    "cjt188.modbus_json": {
      "zh-CN": "解析{0}的modbus的额外数据:{1}错误,不是标准的JSON格式",
      "zh-HK": "解析{0}的modbus的額外數據:{1}錯誤,不是標準的JSON格式",
      "en-US": "Failed to parse extra Modbus data of {0}: {1}, not a valid JSON"
    },
    "cjt188.serial_connect_failed": {
      "zh-CN": "连接失败：{0}",
      "zh-HK": "連接失敗：{0}",
      "en-US": "connect failed: {0}"
    },
    "cjt188.tcp_server_start_failed": {
      "zh-CN": "CJT188 TCP 服务启动失败：{0}",
      "zh-HK": "CJT188 TCP 服務啟動失敗：{0}",
      "en-US": "CJT188 TCP server start failed: {0}"
    },
    "comli.abb_comli_collector_started": {
      "zh-CN": "ABB COMLI 采集器已启动",
      "zh-HK": "ABB COMLI 採集器已啟動",
      "en-US": "ABB COMLI collector started"
    },
    "comli.connect_failed": {
      "zh-CN": "连接 ABB COMLI 设备失败：设备={0}，错误={1}",
      "zh-HK": "連接 ABB COMLI 設備失敗：設備={0}，錯誤={1}",
      "en-US": "connect ABB COMLI device failed: device={0}={1}"
    },
    "comli.load_devices_failed": {
      "zh-CN": "加载 COMLI 设备失败：{0}",
      "zh-HK": "加載 COMLI 設備失敗：{0}",
      "en-US": "load COMLI devices failed: {0}"
    },
    "comli.load_points_failed": {
      "zh-CN": "加载 COMLI 点位失败：设备={0}，错误={1}",
      "zh-HK": "加載 COMLI 點位失敗：設備={0}，錯誤={1}",
      "en-US": "load COMLI points failed: device={0}={1}"
    },
    "comli.read_failed": {
      "zh-CN": "读取 ABB COMLI 设备失败：设备={0}，错误={1}",
      "zh-HK": "讀取 ABB COMLI 設備失敗：設備={0}，錯誤={1}",
      "en-US": "read ABB COMLI device failed: device={0}={1}"
    },
    "comli.write_failed": {
      "zh-CN": "写入 ABB COMLI 点位失败：设备={0}，点位={1}，错误={2}",
      "zh-HK": "寫入 ABB COMLI 點位失敗：設備={0}，點位={1}，錯誤={2}",
      "en-US": "write ABB COMLI point failed: device={0}={1}={2}"
    },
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
    "dealwithcustomdata.dealwithcustomdata_name_err_error": {
      "zh-CN": "{0}转换表达式错误：{1}",
      "zh-HK": "{0}轉換表達式錯誤：{1}",
      "en-US": "{0} conversion expression error: {1}"
    },
    "dealwithcustomdata.dealwithcustomdata_name_exler_error": {
      "zh-CN": "{0}转换表达式执行错误：{1}",
      "zh-HK": "{0}轉換表達式執行錯誤：{1}",
      "en-US": "{0} conversion expression execution error: {1}"
    },
    "dealwithcustomdata.evt_4e1889": {
      "zh-CN": "自定义数据数据处理已经启动",
      "zh-HK": "自定義數據數據處理已經啟動",
      "en-US": "Custom data processing started"
    },
    "dlt645.address_name_err_error": {
      "zh-CN": "{0}转换表达式错误：{1}",
      "zh-HK": "{0}轉換表達式錯誤：{1}",
      "en-US": "{0} conversion expression error: {1}"
    },
    "dlt645.address_name_exler_error": {
      "zh-CN": "{0}转换表达式执行错误：{1}",
      "zh-HK": "{0}轉換表達式執行錯誤：{1}",
      "en-US": "{0} conversion expression execution error: {1}"
    },
    "dlt645.dlt645": {
      "zh-CN": "DLT645串包重试后读取成功,设备:{0},地址:{1},数据标识:{2},重试次数:{3}",
      "zh-HK": "DLT645串包重試後讀取成功,設備:{0},地址:{1},數據標識:{2},重試次數:{3}",
      "en-US": "DLT645 read succeeded after retry, device: {0}, address: {1}, data id: {2}, retries: {3}"
    },
    "dlt645.dlt645_2": {
      "zh-CN": "DLT645检测到串包,丢弃响应并重试,设备:{0},地址:{1},数据标识:{2},重试:{3}/2,校验:{4}",
      "zh-HK": "DLT645檢測到串包,丟棄響應並重試,設備:{0},地址:{1},數據標識:{2},重試:{3}/2,校驗:{4}",
      "en-US": "DLT645 detected interleaved packet, discarding response and retrying, device: {0}, address: {1}, data id: {2}, retry: {3}/2, checksum: {4}"
    },
    "dlt645.dlt645_log_file_open": {
      "zh-CN": "DLT645 日志文件打开失败：{0}",
      "zh-HK": "DLT645 日誌文件打開失敗：{0}",
      "en-US": "DLT645 log file open failed: {0}"
    },
    "dlt645.dlt645_server_recv_id": {
      "zh-CN": "DLT645 服务端接收 ID",
      "zh-HK": "DLT645 服務端接收 ID",
      "en-US": "DLT645 Server Recv ID"
    },
    "dlt645.evt_1dfe53": {
      "zh-CN": "设备:{0},地址:{1},设备已连接",
      "zh-HK": "設備:{0},地址:{1},設備已連接",
      "en-US": "Device: {0}, address: {1}, device connected"
    },
    "dlt645.modbus_json": {
      "zh-CN": "解析{0}的modbus的额外数据:{1}错误,不是标准的JSON格式",
      "zh-HK": "解析{0}的modbus的額外數據:{1}錯誤,不是標準的JSON格式",
      "en-US": "Failed to parse extra Modbus data of {0}: {1}, not a valid JSON"
    },
    "dlt645.save_history_failed": {
      "zh-CN": "保存 DLT645 定时历史数据失败：{0}",
      "zh-HK": "保存 DLT645 定時歷史數據失敗：{0}",
      "en-US": "save DLT645 timed history failed: {0}"
    },
    "dlt645.serial_connect_failed": {
      "zh-CN": "连接失败：{0}",
      "zh-HK": "連接失敗：{0}",
      "en-US": "connect failed: {0}"
    },
    "dlt645.tcp_server_start_failed": {
      "zh-CN": "DLT645 TCP 服务启动失败：{0}",
      "zh-HK": "DLT645 TCP 服務啟動失敗：{0}",
      "en-US": "DLT645 TCP server start failed: {0}"
    },
    "dnp3.adapter_exe_not_found": {
      "zh-CN": "未找到 DNP3 适配器可执行文件：{0}",
      "zh-HK": "未找到 DNP3 適配器可執行文件：{0}",
      "en-US": "DNP3 adapter executable not found: {0}"
    },
    "dnp3.adapter_exited": {
      "zh-CN": "DNP3 适配器已退出：{0}",
      "zh-HK": "DNP3 適配器已退出：{0}",
      "en-US": "DNP3 adapter exited: {0}"
    },
    "dnp3.adapter_exited_2": {
      "zh-CN": "DNP3 适配器已退出",
      "zh-HK": "DNP3 適配器已退出",
      "en-US": "DNP3 adapter exited"
    },
    "dnp3.adapter_not_ready": {
      "zh-CN": "DNP3 适配器健康检查尚未就绪",
      "zh-HK": "DNP3 適配器健康檢查尚未就緒",
      "en-US": "DNP3 adapter health check is not ready yet"
    },
    "dnp3.adapter_start_failed": {
      "zh-CN": "DNP3 适配器启动失败：{0}",
      "zh-HK": "DNP3 適配器啟動失敗：{0}",
      "en-US": "DNP3 adapter start failed: {0}"
    },
    "dnp3.adapter_start_failed_2": {
      "zh-CN": "DNP3 {0} 启动适配器失败 {1}",
      "zh-HK": "DNP3 {0} 啟動適配器失敗 {1}",
      "en-US": "DNP3 {0} adapter start failed: {1}"
    },
    "dnp3.adapter_started": {
      "zh-CN": "DNP3 适配器已启动：{0}",
      "zh-HK": "DNP3 適配器已啟動：{0}",
      "en-US": "DNP3 adapter started: {0}"
    },
    "dnp3.dnp3": {
      "zh-CN": "DNP3采集任务已刷新",
      "zh-HK": "DNP3採集任務已刷新",
      "en-US": "DNP3 collection task refreshed"
    },
    "dnp3.dnp3_adapter_auto_start": {
      "zh-CN": "DNP3 适配器自动启动已禁用",
      "zh-HK": "DNP3 適配器自動啟動已禁用",
      "en-US": "DNP3 adapter auto start disabled"
    },
    "dnp3.log_dir_create_failed": {
      "zh-CN": "创建日志目录失败：{0}",
      "zh-HK": "創建日誌目錄失敗：{0}",
      "en-US": "create logs directory failed: {0}"
    },
    "dnp3.log_file_open_failed": {
      "zh-CN": "打开 DNP3 适配器日志失败：{0}",
      "zh-HK": "打開 DNP3 適配器日誌失敗：{0}",
      "en-US": "open DNP3 adapter log failed: {0}"
    },
    "dnp3.write_failed": {
      "zh-CN": "DNP3 写入值失败：{0}",
      "zh-HK": "DNP3 寫入值失敗：{0}",
      "en-US": "DNP3 write value failed: {0}"
    },
    "ethernetip.clear_offline_failed": {
      "zh-CN": "清理 EtherNet/IP 离线值失败：工程={0}，设备={1}，错误={2}",
      "zh-HK": "清理 EtherNet/IP 離線值失敗：工程={0}，設備={1}，錯誤={2}",
      "en-US": "clear offline EtherNet/IP values failed: project={0}={1}={2}"
    },
    "ethernetip.ethernet_ip_collector_started": {
      "zh-CN": "EtherNet/IP 采集器已启动",
      "zh-HK": "EtherNet/IP 採集器已啟動",
      "en-US": "EtherNet/IP collector started"
    },
    "ethernetip.load_devices_failed": {
      "zh-CN": "加载 EtherNet/IP 设备失败：{0}",
      "zh-HK": "加載 EtherNet/IP 設備失敗：{0}",
      "en-US": "load EtherNet/IP devices failed: {0}"
    },
    "ethernetip.load_points_failed": {
      "zh-CN": "加载 EtherNet/IP 点位失败：设备={0}，错误={1}",
      "zh-HK": "加載 EtherNet/IP 點位失敗：設備={0}，錯誤={1}",
      "en-US": "load EtherNet/IP points failed: device={0}={1}"
    },
    "fins.clear_offline_fins_values": {
      "zh-CN": "清理 FINS 离线值失败：工程={0}，设备={1}，错误={2}",
      "zh-HK": "清理 FINS 離線值失敗：工程={0}，設備={1}，錯誤={2}",
      "en-US": "clear offline FINS values failed: project={0}={1}={2}"
    },
    "fins.fins": {
      "zh-CN": "FINS采集重载: 关闭当前采集通道",
      "zh-HK": "FINS採集重載: 關閉當前採集通道",
      "en-US": "FINS collector reload: closing current collection channel"
    },
    "fins.fins_2": {
      "zh-CN": "FINS采集任务已停止，准备重新加载设备",
      "zh-HK": "FINS採集任務已停止，準備重新加載設備",
      "en-US": "FINS collection task stopped, preparing to reload devices"
    },
    "fins.fins_3": {
      "zh-CN": "FINS采集器等待数据库恢复",
      "zh-HK": "FINS採集器等待數據庫恢復",
      "en-US": "FINS collector waiting for database recovery"
    },
    "fins.fins_bit_write_failed": {
      "zh-CN": "FINS 位写入失败：",
      "zh-HK": "FINS 位寫入失敗：",
      "en-US": "FINS bit write failed:"
    },
    "fins.fins_byte_write_failed": {
      "zh-CN": "FINS 字节写入失败：",
      "zh-HK": "FINS 位元組寫入失敗：",
      "en-US": "FINS byte write failed:"
    },
    "fins.fins_collector_started": {
      "zh-CN": "FINS 采集器已启动",
      "zh-HK": "FINS 採集器已啟動",
      "en-US": "FINS collector started"
    },
    "fins.fins_count": {
      "zh-CN": "FINS采集器加载设备完成 count={0}",
      "zh-HK": "FINS採集器加載設備完成 count={0}",
      "en-US": "FINS collector loaded devices, count={0}"
    },
    "fins.fins_error": {
      "zh-CN": "FINS采集器加载设备失败 error={0}",
      "zh-HK": "FINS採集器加載設備失敗 error={0}",
      "en-US": "FINS collector load devices failed, error={0}"
    },
    "fins.fins_name_uuid_project": {
      "zh-CN": "FINS设备跳过: name={0}={1}={2}=0",
      "zh-HK": "FINS設備跳過: name={0}={1}={2}=0",
      "en-US": "FINS device skipped: name={0}, project={1}, device={2}, enabled=0"
    },
    "fins.fins_name_uuid_project_10": {
      "zh-CN": "FINS采集轮次完成: name={0}={1}={2}={3}={4}={5}={6}={7}={8}={9}={10}={11}={12}={13}",
      "zh-HK": "FINS採集輪次完成: name={0}={1}={2}={3}={4}={5}={6}={7}={8}={9}={10}={11}={12}={13}",
      "en-US": "FINS collection round completed: name={0}, {1}, {2}, {3}, {4}, {5}, {6}, {7}, {8}, {9}, {10}, {11}, {12}, {13}"
    },
    "fins.fins_name_uuid_project_2": {
      "zh-CN": "FINS设备加载点位失败: name={0}={1}={2}={3}",
      "zh-HK": "FINS設備加載點位失敗: name={0}={1}={2}={3}",
      "en-US": "FINS device load points failed: name={0}, project={1}, device={2}, error={3}"
    },
    "fins.fins_name_uuid_project_3": {
      "zh-CN": "FINS设备诊断模型点位数失败 name={0}={1}={2}={3}={4}",
      "zh-HK": "FINS設備診斷模型點位數失敗 name={0}={1}={2}={3}={4}",
      "en-US": "FINS device diagnostic model point count failed: name={0}, project={1}, device={2}, model={3}, error={4}"
    },
    "fins.fins_name_uuid_project_4": {
      "zh-CN": "FINS设备点位映射不完整 name={0}={1}={2}={3}={4}={5}; 请检查device_real_data",
      "zh-HK": "FINS設備點位映射不完整 name={0}={1}={2}={3}={4}={5}; 請檢查device_real_data",
      "en-US": "FINS device point mapping incomplete: name={0}, project={1}, device={2}, mapped={3}, total={4}, missing={5}; please check device_real_data"
    },
    "fins.fins_name_uuid_project_5": {
      "zh-CN": "FINS设备采集任务加载: name={0}={1}={2}={3}={4}={5}={6}={7}={8}={9}={10}={11}",
      "zh-HK": "FINS設備採集任務加載: name={0}={1}={2}={3}={4}={5}={6}={7}={8}={9}={10}={11}",
      "en-US": "FINS device collection task loaded: name={0}, {1}, {2}, {3}, {4}, {5}, {6}, {7}, {8}, {9}, {10}, {11}"
    },
    "fins.fins_name_uuid_project_6": {
      "zh-CN": "FINS设备采集循环启动: name={0}={1}={2}={3}={4}={5}",
      "zh-HK": "FINS設備採集循環啟動: name={0}={1}={2}={3}={4}={5}",
      "en-US": "FINS device collection loop started: name={0}, project={1}, device={2}, ip={3}, port={4}, interval={5}"
    },
    "fins.fins_name_uuid_project_7": {
      "zh-CN": "FINS设备采集循环停止: name={0}={1}={2}",
      "zh-HK": "FINS設備採集循環停止: name={0}={1}={2}",
      "en-US": "FINS device collection loop stopped: name={0}, project={1}, device={2}"
    },
    "fins.fins_name_uuid_project_8": {
      "zh-CN": "FINS设备连接成功: name={0}={1}={2}={3}={4}:{5}={6}{7}{8}={9}{10}{11}={12}",
      "zh-HK": "FINS設備連接成功: name={0}={1}={2}={3}={4}:{5}={6}{7}{8}={9}{10}{11}={12}",
      "en-US": "FINS device connected: name={0}, {1}, {2}, {3}, {4}:{5}, {6}{7}{8}, {9}{10}{11}, {12}"
    },
    "fins.fins_name_uuid_project_9": {
      "zh-CN": "FINS采集轮次已响应但无可用数据 name={0}={1}={2}={3}={4}={5}={6}={7}={8}={9}={10}={11}",
      "zh-HK": "FINS採集輪次已響應但無可用數據 name={0}={1}={2}={3}={4}={5}={6}={7}={8}={9}={10}={11}",
      "en-US": "FINS collection round responded but no data available: name={0}, {1}, {2}, {3}, {4}, {5}, {6}, {7}, {8}, {9}, {10}, {11}"
    },
    "fins.fins_workers": {
      "zh-CN": "FINS采集器已启动设备任务: workers={0}",
      "zh-HK": "FINS採集器已啟動設備任務: workers={0}",
      "en-US": "FINS collector started device tasks: workers={0}"
    },
    "fins.fins_write_failed": {
      "zh-CN": "FINS 写入失败：",
      "zh-HK": "FINS 寫入失敗：",
      "en-US": "FINS write failed:"
    },
    "fins.load_offline_fins_values": {
      "zh-CN": "加载 FINS 离线值失败：工程={0}，设备={1}，错误={2}",
      "zh-HK": "加載 FINS 離線值失敗：工程={0}，設備={1}，錯誤={2}",
      "en-US": "load offline FINS values failed: project={0}={1}={2}"
    },
    "fins.persist_fins_bit_write": {
      "zh-CN": "持久化 FINS 位写入失败：工程={0}，设备={1}，点位={2}，错误={3}",
      "zh-HK": "持久化 FINS 位寫入失敗：工程={0}，設備={1}，點位={2}，錯誤={3}",
      "en-US": "persist FINS bit write failed: project={0}={1}={2}={3}"
    },
    "fins.persist_fins_value_failed": {
      "zh-CN": "持久化 FINS 值失败：工程={0}，设备={1}，点位={2}，值={3}，错误={4}",
      "zh-HK": "持久化 FINS 值失敗：工程={0}，設備={1}，點位={2}，值={3}，錯誤={4}",
      "en-US": "persist FINS value failed: project={0}={1}={2}={3}={4}"
    },
    "fins.persist_fins_write_failed": {
      "zh-CN": "持久化 FINS 写入失败：工程={0}，设备={1}，点位={2}，错误={3}",
      "zh-HK": "持久化 FINS 寫入失敗：工程={0}，設備={1}，點位={2}，錯誤={3}",
      "en-US": "persist FINS write failed: project={0}={1}={2}={3}"
    },
    "fins.update_fins_device_offline": {
      "zh-CN": "更新 FINS 设备离线状态失败：工程={0}，设备={1}，错误={2}",
      "zh-HK": "更新 FINS 設備離線狀態失敗：工程={0}，設備={1}，錯誤={2}",
      "en-US": "update FINS device offline status failed: project={0}={1}={2}"
    },
    "fins.update_fins_device_online": {
      "zh-CN": "更新 FINS 设备在线状态失败：工程={0}，设备={1}，错误={2}",
      "zh-HK": "更新 FINS 設備在線狀態失敗：工程={0}，設備={1}，錯誤={2}",
      "en-US": "update FINS device online status failed: project={0}={1}={2}"
    },
    "flow.load_published_flow_failed": {
      "zh-CN": "加载已发布流程失败：工程={0}，流程={1}，错误={2}",
      "zh-HK": "加載已發佈流程失敗：工程={0}，流程={1}，錯誤={2}",
      "en-US": "load published flow failed: project={0}={1}={2}"
    },
    "historydata.batch_retry": {
      "zh-CN": "PG 历史批次已重新排队，队列重试：{0}/{1}，行数：{2}，重试时间：{3}，错误：{4}",
      "zh-HK": "PG 歷史批次已重新排隊，隊列重試：{0}/{1}，行數：{2}，重試時間：{3}，錯誤：{4}",
      "en-US": "PG history batch rescheduled, queue_attempt:{0}/{1}, rows:{2}, retry_at:{3}, error:{4}"
    },
    "historydata.build_history_delivery_id": {
      "zh-CN": "构建历史投递 ID 失败，键：{0}，错误：{1}",
      "zh-HK": "構建歷史投遞 ID 失敗，鍵：{0}，錯誤：{1}",
      "en-US": "build history delivery id failed, key:{0}:{1}"
    },
    "historydata.clickhouse": {
      "zh-CN": "正在连接ClickHouse 数据库连接信息",
      "zh-HK": "正在連接ClickHouse 數據庫連接信息",
      "en-US": "Connecting to ClickHouse database"
    },
    "historydata.clickhouse_2": {
      "zh-CN": "ClickHouse 数据库连接失败",
      "zh-HK": "ClickHouse 數據庫連接失敗",
      "en-US": "ClickHouse database connection failed"
    },
    "historydata.clickhouse_3": {
      "zh-CN": "ClickHouse 写数据库连接失败",
      "zh-HK": "ClickHouse 寫數據庫連接失敗",
      "en-US": "ClickHouse write database connection failed"
    },
    "historydata.clickhouse_4": {
      "zh-CN": "ClickHouse 数据库连接成功",
      "zh-HK": "ClickHouse 數據庫連接成功",
      "en-US": "ClickHouse database connected"
    },
    "historydata.clickhouse_conn_failed": {
      "zh-CN": "ClickHouse 历史写入连接失败，尝试：{0}/{1}，行数：{2}，连接池：{3}，写入错误：{4}，探活错误：{5}",
      "zh-HK": "ClickHouse 歷史寫入連接失敗，嘗試：{0}/{1}，行數：{2}，連接池：{3}，寫入錯誤：{4}，探活錯誤：{5}",
      "en-US": "ClickHouse history write connection failed, attempt:{0}/{1}, rows:{2}, pool:{3}, write_error:{4}, ping_error:{5}"
    },
    "historydata.clickhouse_history_table_migration": {
      "zh-CN": "ClickHouse 历史表迁移失败",
      "zh-HK": "ClickHouse 歷史表遷移失敗",
      "en-US": "ClickHouse history table migration failed"
    },
    "historydata.clickhouse_history_write_connection": {
      "zh-CN": "ClickHouse 历史写入连接池已重建",
      "zh-HK": "ClickHouse 歷史寫入連接池已重建",
      "en-US": "ClickHouse history write connection pool rebuilt"
    },
    "historydata.clickhouse_history_write_workers": {
      "zh-CN": "ClickHouse 历史写入并发数已从 {0} 限制为 {1}",
      "zh-HK": "ClickHouse 歷史寫入併發數已從 {0} 限制為 {1}",
      "en-US": "ClickHouse history write workers limited from {0}{1}"
    },
    "historydata.dead_letter": {
      "zh-CN": "PG 历史批次在 {0} 后转入死信队列，行数：{1}，前缀：{2}，错误：{3}",
      "zh-HK": "PG 歷史批次在 {0} 後轉入死信隊列，行數：{1}，前綴：{2}，錯誤：{3}",
      "en-US": "PG history batch moved to dead letter after {0}, rows:{1}, prefix:{2}, error:{3}"
    },
    "historydata.delete_persisted_history_leveldb": {
      "zh-CN": "删除已持久化的历史 LevelDB 批次失败，行数：{0}，错误：{1}",
      "zh-HK": "刪除已持久化的歷史 LevelDB 批次失敗，行數：{0}，錯誤：{1}",
      "en-US": "delete persisted history leveldb batch failed, rows:{0}, error:{1}"
    },
    "historydata.evt_1f0ce5": {
      "zh-CN": "创建历史数据表格",
      "zh-HK": "創建歷史數據表格",
      "en-US": "Creating history data table"
    },
    "historydata.evt_2b24ed": {
      "zh-CN": "正在连接涛思数据成功",
      "zh-HK": "正在連接濤思數據成功",
      "en-US": "Connected to TDengine"
    },
    "historydata.evt_5ca2b0": {
      "zh-CN": "历史数据变化率阈值格式错误",
      "zh-HK": "歷史數據變化率閾值格式錯誤",
      "en-US": "History data change rate threshold format error"
    },
    "historydata.evt_af517f": {
      "zh-CN": "历史数据历史值格式错误",
      "zh-HK": "歷史數據歷史值格式錯誤",
      "en-US": "History data previous value format error"
    },
    "historydata.evt_fa3078": {
      "zh-CN": "历史数据当前值格式错误",
      "zh-HK": "歷史數據當前值格式錯誤",
      "en-US": "History data current value format error"
    },
    "historydata.failed_connect_tdengine": {
      "zh-CN": "连接 TDengine 失败",
      "zh-HK": "連接 TDengine 失敗",
      "en-US": "failed to connect TDengine"
    },
    "historydata.failed_connect_tdengine_write": {
      "zh-CN": "连接 TDengine 写入库失败",
      "zh-HK": "連接 TDengine 寫入庫失敗",
      "en-US": "failed to connect TDengine write database"
    },
    "historydata.failed_create_tdengine_database": {
      "zh-CN": "创建 TDengine 数据库失败",
      "zh-HK": "創建 TDengine 數據庫失敗",
      "en-US": "failed to create TDengine database"
    },
    "historydata.failed_create_tdengine_stable": {
      "zh-CN": "创建 TDengine 超级表失败",
      "zh-HK": "創建 TDengine 超級表失敗",
      "en-US": "failed to create TDengine stable"
    },
    "historydata.failed_initialize_pg_history": {
      "zh-CN": "初始化 PG 历史表失败：{0}",
      "zh-HK": "初始化 PG 歷史表失敗：{0}",
      "en-US": "failed to initialize PG history table: {0}"
    },
    "historydata.history_write_round_failed": {
      "zh-CN": "历史写入轮次失败，批次数：{0}，连续失败轮次：{1}，重试时间：{2}",
      "zh-HK": "歷史寫入輪次失敗，批次數：{0}，連續失敗輪次：{1}，重試時間：{2}",
      "en-US": "history write round failed, batches:{0}, consecutive_failed_rounds:{1}, retry_after:{2}"
    },
    "historydata.history_write_worker_panic": {
      "zh-CN": "历史写入协程异常: {0}\n{1}",
      "zh-HK": "歷史寫入協程異常: {0}\n{1}",
      "en-US": "history write worker panic: {0}\n{1}"
    },
    "historydata.influxdb": {
      "zh-CN": "正在连接Influxdb 数据库连接信息",
      "zh-HK": "正在連接Influxdb 數據庫連接信息",
      "en-US": "Connecting to InfluxDB database"
    },
    "historydata.iterate_history_leveldb_failed": {
      "zh-CN": "遍历历史 LevelDB 失败：{0}",
      "zh-HK": "遍歷歷史 LevelDB 失敗：{0}",
      "en-US": "iterate history leveldb failed: {0}"
    },
    "historydata.logstring": {
      "zh-CN": "{0}",
      "zh-HK": "{0}",
      "en-US": "{0}"
    },
    "historydata.parse_history_retry_key": {
      "zh-CN": "解析历史重试键失败，键：{0}，错误：{1}",
      "zh-HK": "解析歷史重試鍵失敗，鍵：{0}，錯誤：{1}",
      "en-US": "parse history retry key failed, key:{0}:{1}"
    },
    "historydata.pg": {
      "zh-CN": "PG历史数据{0}失败，第{1}/{2}次，表:{3}，错误:{4}",
      "zh-HK": "PG歷史數據{0}失敗，第{1}/{2}次，表:{3}，錯誤:{4}",
      "en-US": "PG history data {0} failed, attempt {1}/{2}, table: {3}, error: {4}"
    },
    "historydata.pg_2": {
      "zh-CN": "PG数据库连接失败",
      "zh-HK": "PG數據庫連接失敗",
      "en-US": "PostgreSQL database connection failed"
    },
    "historydata.pg_3": {
      "zh-CN": "PG写数据库连接失败",
      "zh-HK": "PG寫數據庫連接失敗",
      "en-US": "PostgreSQL write database connection failed"
    },
    "historydata.pg_4": {
      "zh-CN": "PG数据库连接成功",
      "zh-HK": "PG數據庫連接成功",
      "en-US": "PostgreSQL database connected"
    },
    "historydata.pg_5": {
      "zh-CN": "PG数据库连接成功",
      "zh-HK": "PG數據庫連接成功",
      "en-US": "PostgreSQL database connected"
    },
    "historydata.postgresql_history_write_connection": {
      "zh-CN": "PostgreSQL 历史写入连接池已重建",
      "zh-HK": "PostgreSQL 歷史寫入連接池已重建",
      "en-US": "PostgreSQL history write connection pool rebuilt"
    },
    "historydata.postgresql_history_write_workers": {
      "zh-CN": "PostgreSQL 历史写入并发数已从 {0} 限制为 {1}",
      "zh-HK": "PostgreSQL 歷史寫入併發數已從 {0} 限制為 {1}",
      "en-US": "PostgreSQL history write workers limited from {0}{1}"
    },
    "historydata.tdengine": {
      "zh-CN": "正在连接涛思数据,TDengine 数据库连接信息",
      "zh-HK": "正在連接濤思數據,TDengine 數據庫連接信息",
      "en-US": "Connecting to TDengine database"
    },
    "historydata.tdengine_history_write_connection": {
      "zh-CN": "TDengine 历史写入连接池已重建",
      "zh-HK": "TDengine 歷史寫入連接池已重建",
      "en-US": "TDengine history write connection pool rebuilt"
    },
    "historydata.tdengine_history_write_connection_2": {
      "zh-CN": "TDengine 历史写入连接失败，尝试：{0}/{1}，行数：{2}，连接池：{3}，写入错误：{4}，健康检查错误：{5}",
      "zh-HK": "TDengine 歷史寫入連接失敗，嘗試：{0}/{1}，行數：{2}，連接池：{3}，寫入錯誤：{4}，健康檢查錯誤：{5}",
      "en-US": "TDengine history write connection failed, attempt:{0}/{1}, rows:{2}, pool:{3}, write_error:{4}, health_error:{5}"
    },
    "historydata.tdengine_history_write_workers": {
      "zh-CN": "TDengine 历史写入并发数已从 {0} 限制为 {1}",
      "zh-HK": "TDengine 歷史寫入併發數已從 {0} 限制為 {1}",
      "en-US": "TDengine history write workers limited from {0}{1}"
    },
    "historydata.unmarshal_history_data_failed": {
      "zh-CN": "反序列化历史数据失败：{0}",
      "zh-HK": "反序列化歷史數據失敗：{0}",
      "en-US": "unmarshal history data failed: {0}"
    },
    "historydata.write_batch_failed": {
      "zh-CN": "写入历史数据批次失败，数据库类型：{0}，行数：{1}，耗时：{2}，ClickHouse 连接池：{3}，错误：{4}",
      "zh-HK": "寫入歷史數據批次失敗，數據庫類型：{0}，行數：{1}，耗時：{2}，ClickHouse 連接池：{3}，錯誤：{4}",
      "en-US": "write history data batch failed, db_type:{0}, rows:{1}, elapsed:{2}, clickhouse_pool:{3}, error:{4}"
    },
    "historydata.write_pg_history_data": {
      "zh-CN": "写入 PG 历史数据批次失败，表：{0}，行数：{1}，连接池：{2}，错误：{3}",
      "zh-HK": "寫入 PG 歷史數據批次失敗，表：{0}，行數：{1}，連接池：{2}，錯誤：{3}",
      "en-US": "write pg history data batch failed, table:{0}, rows:{1}, pool:{2}, error:{3}"
    },
    "hj212.accept_conn": {
      "zh-CN": "HJ212 TCP 服务接受连接 {0}",
      "zh-HK": "HJ212 TCP 服務接受連接 {0}",
      "en-US": "HJ212TcpServer Accept Conn {0}"
    },
    "hj212.evt_0bcdca": {
      "zh-CN": "设备:{0},连接成功",
      "zh-HK": "設備:{0},連接成功",
      "en-US": "Device: {0}, connected"
    },
    "hj212.extra_data_parse_failed": {
      "zh-CN": "{0} 的 HJ212 附加数据无效：{1}",
      "zh-HK": "{0} 的 HJ212 附加數據無效：{1}",
      "en-US": "invalid HJ212 extra data for {0}: {1}"
    },
    "hj212.hj212": {
      "zh-CN": "重新加载HJ212数据模型",
      "zh-HK": "重新加載HJ212數據模型",
      "en-US": "Reloading HJ212 data model"
    },
    "hj212.id": {
      "zh-CN": "接收的数据格式错误,设备ID:{0}",
      "zh-HK": "接收的數據格式錯誤,設備ID:{0}",
      "en-US": "Received data format error, device ID: {0}"
    },
    "hj212.id_2": {
      "zh-CN": "找不到设备ID:{0}",
      "zh-HK": "找不到設備ID:{0}",
      "en-US": "Device ID not found: {0}"
    },
    "hj212.id_3": {
      "zh-CN": "设备ID:{0}的存储的类型错误",
      "zh-HK": "設備ID:{0}的存儲的類型錯誤",
      "en-US": "Storage type error for device ID: {0}"
    },
    "hj212.id_4": {
      "zh-CN": "设备ID:{0},客户端断开连接",
      "zh-HK": "設備ID:{0},客户端斷開連接",
      "en-US": "Device ID: {0}, client disconnected"
    },
    "hj212.item_name_err_error": {
      "zh-CN": "{0}转换表达式错误：{1}",
      "zh-HK": "{0}轉換表達式錯誤：{1}",
      "en-US": "{0} conversion expression error: {1}"
    },
    "hj212.item_name_exler_error": {
      "zh-CN": "{0}转换表达式执行错误：{1}",
      "zh-HK": "{0}轉換表達式執行錯誤：{1}",
      "en-US": "{0} conversion expression execution error: {1}"
    },
    "hj212.parse_failed": {
      "zh-CN": "数据解析失败{0},错误信息:{1}",
      "zh-HK": "數據解析失敗{0},錯誤信息:{1}",
      "en-US": "Data parse failed {0}, error: {1}"
    },
    "hj212.tcp_server_start_failed": {
      "zh-CN": "HJ212 TCP 服务启动失败：{0}",
      "zh-HK": "HJ212 TCP 服務啟動失敗：{0}",
      "en-US": "HJ212 TCP server start failed: {0}"
    },
    "iec104.datapoint_name_err_error": {
      "zh-CN": "{0}转换表达式错误：{1}",
      "zh-HK": "{0}轉換表達式錯誤：{1}",
      "en-US": "{0} conversion expression error: {1}"
    },
    "iec104.datapoint_name_exler_error": {
      "zh-CN": "{0}转换表达式执行错误：{1}",
      "zh-HK": "{0}轉換表達式執行錯誤：{1}",
      "en-US": "{0} conversion expression execution error: {1}"
    },
    "iec104.device_name": {
      "zh-CN": "{0}连接成功",
      "zh-HK": "{0}連接成功",
      "en-US": "{0} connected"
    },
    "iec104.evt_8e1d9f": {
      "zh-CN": "{0}断开连接",
      "zh-HK": "{0}斷開連接",
      "en-US": "{0} disconnected"
    },
    "iec104.iec104_json": {
      "zh-CN": "解析{0}的IEC104的额外数据:{1}错误,不是标准的JSON格式",
      "zh-HK": "解析{0}的IEC104的額外數據:{1}錯誤,不是標準的JSON格式",
      "en-US": "Failed to parse extra IEC104 data of {0}: {1}, not a valid JSON"
    },
    "iec104_interface.batch_float_send_failed": {
      "zh-CN": "{0}",
      "zh-HK": "{0}",
      "en-US": "{0}"
    },
    "iec104_interface.batch_normal_send_failed": {
      "zh-CN": "{0}",
      "zh-HK": "{0}",
      "en-US": "{0}"
    },
    "iec104_interface.batch_scaled_send_failed": {
      "zh-CN": "{0}",
      "zh-HK": "{0}",
      "en-US": "{0}"
    },
    "iec104_interface.double_point_send_failed": {
      "zh-CN": "{0}",
      "zh-HK": "{0}",
      "en-US": "{0}"
    },
    "iec104_interface.float_send_failed": {
      "zh-CN": "{0}",
      "zh-HK": "{0}",
      "en-US": "{0}"
    },
    "iec104_interface.normal_send_failed": {
      "zh-CN": "{0}",
      "zh-HK": "{0}",
      "en-US": "{0}"
    },
    "iec104_interface.scaled_send_failed": {
      "zh-CN": "{0}",
      "zh-HK": "{0}",
      "en-US": "{0}"
    },
    "iec104_interface.single_point_send_failed": {
      "zh-CN": "{0}",
      "zh-HK": "{0}",
      "en-US": "{0}"
    },
    "iec61850.conversionexpression": {
      "zh-CN": "转换表达式：",
      "zh-HK": "轉換表達式：",
      "en-US": "ConversionExpression:"
    },
    "iec61850.error_connecting": {
      "zh-CN": "连接错误：",
      "zh-HK": "連接錯誤：",
      "en-US": "Error connecting:"
    },
    "iec61850.evt_44c026": {
      "zh-CN": "客服端转换失败:",
      "zh-HK": "客服端轉換失敗:",
      "en-US": "Client conversion failed:"
    },
    "iec61850.modbus_json": {
      "zh-CN": "解析{0}的modbus的额外数据:{1}错误,不是标准的JSON格式",
      "zh-HK": "解析{0}的modbus的額外數據:{1}錯誤,不是標準的JSON格式",
      "en-US": "Failed to parse extra Modbus data of {0}: {1}, not a valid JSON"
    },
    "iec61850.temp_name_err_error": {
      "zh-CN": "{0}转换表达式错误：{1}",
      "zh-HK": "{0}轉換表達式錯誤：{1}",
      "en-US": "{0} conversion expression error: {1}"
    },
    "iec61850.temp_name_exler_error": {
      "zh-CN": "{0}转换表达式执行错误：{1}",
      "zh-HK": "{0}轉換表達式執行錯誤：{1}",
      "en-US": "{0} conversion expression execution error: {1}"
    },
    "ismscript.evt_4b797c": {
      "zh-CN": "脚本主动退出",
      "zh-HK": "腳本主動退出",
      "en-US": "Script exited proactively"
    },
    "ismscript.evt_727949": {
      "zh-CN": "不能读取系统脚本目录",
      "zh-HK": "不能讀取系統腳本目錄",
      "en-US": "Cannot read system script directory"
    },
    "ismscript.execute_error": {
      "zh-CN": "{0}，执行错误：{1}",
      "zh-HK": "{0}，執行錯誤：{1}",
      "en-US": "{0},Execute error: {1}"
    },
    "modbus.data_name_err_error": {
      "zh-CN": "{0}转换表达式错误：{1}",
      "zh-HK": "{0}轉換表達式錯誤：{1}",
      "en-US": "{0} conversion expression error: {1}"
    },
    "modbus.data_name_exler_error": {
      "zh-CN": "{0}转换表达式执行错误：{1}",
      "zh-HK": "{0}轉換表達式執行錯誤：{1}",
      "en-US": "{0} conversion expression execution error: {1}"
    },
    "modbus.device_name": {
      "zh-CN": "{0}断开连接,10秒后准备重新连接",
      "zh-HK": "{0}斷開連接,10秒後準備重新連接",
      "en-US": "{0} disconnected, reconnecting in 10 seconds"
    },
    "modbus.device_name_err_error": {
      "zh-CN": "{0} {1}",
      "zh-HK": "{0} {1}",
      "en-US": "{0} {1}"
    },
    "modbus.duplicate_address": {
      "zh-CN": "Modbus TCP 从站地址重复：{0}",
      "zh-HK": "Modbus TCP 從站地址重複：{0}",
      "en-US": "duplicate Modbus TCP station address: {0}"
    },
    "modbus.evt_0380e6": {
      "zh-CN": "设备:{0},本轮无响应,通信失败{1}/{2}",
      "zh-HK": "設備:{0},本輪無響應,通信失敗{1}/{2}",
      "en-US": "Device: {0}, no response this round, communication failure {1}/{2}"
    },
    "modbus.evt_091002": {
      "zh-CN": "串口打开失败",
      "zh-HK": "串口打開失敗",
      "en-US": "Open serial port failed"
    },
    "modbus.evt_166d70": {
      "zh-CN": "设备:{0},地址:{1},设备已连接",
      "zh-HK": "設備:{0},地址:{1},設備已連接",
      "en-US": "Device: {0}, address: {1}, device connected"
    },
    "modbus.evt_3518de": {
      "zh-CN": "设备:{0}无响应,保留共享连接并继续采集其他设备",
      "zh-HK": "設備:{0}無響應,保留共享連接並繼續採集其他設備",
      "en-US": "Device: {0} no response, keeping the shared connection and continuing with other devices"
    },
    "modbus.evt_db2cb4": {
      "zh-CN": "设备:{0}无响应,保留共享串口{1},继续采集其他设备",
      "zh-HK": "設備:{0}無響應,保留共享串口{1},繼續採集其他設備",
      "en-US": "Device: {0} no response, keeping shared serial port {1} and continuing with other devices"
    },
    "modbus.extra_parse_failed": {
      "zh-CN": "{0} 的 Modbus 附加数据无效：{1}",
      "zh-HK": "{0} 的 Modbus 附加數據無效：{1}",
      "en-US": "invalid Modbus extra data for {0}: {1}"
    },
    "modbus.modbus_json": {
      "zh-CN": "解析{0}的modbus的额外数据:{1}错误,不是标准的JSON格式",
      "zh-HK": "解析{0}的modbus的額外數據:{1}錯誤,不是標準的JSON格式",
      "en-US": "Failed to parse extra Modbus data of {0}: {1}, not a valid JSON"
    },
    "modbus.modbus_log_file_open": {
      "zh-CN": "Modbus 日志文件打开失败：{0}",
      "zh-HK": "Modbus 日誌文件打開失敗：{0}",
      "en-US": "Modbus log file open failed: {0}"
    },
    "modbus.modbus_server_recv_id": {
      "zh-CN": "Modbus 服务端接收 ID",
      "zh-HK": "Modbus 服務端接收 ID",
      "en-US": "Modbus Server Recv ID"
    },
    "modbus.modbus_tcp": {
      "zh-CN": "Modbus TCP共享连接{0}已失效并从缓存移除,错误:{1}",
      "zh-HK": "Modbus TCP共享連接{0}已失效並從快取移除,錯誤:{1}",
      "en-US": "Modbus TCP shared connection {0} invalidated and removed from cache, error: {1}"
    },
    "modbus.panic": {
      "zh-CN": "Modbus 协议异常已恢复：{0}",
      "zh-HK": "Modbus 協議異常已恢復：{0}",
      "en-US": "Modbus protocol panic recovered: {0}"
    },
    "modbus.retry_discard": {
      "zh-CN": "Modbus读取到上一寄存器响应,丢弃当前响应并重发,设备:{0},从站:{1},寄存器组:{2},功能码:{3},起始地址:{4},数量:{5},尝试:{6}/{7},耗时:{8},响应校验:{9},准备重发:{10}/{11}",
      "zh-HK": "Modbus讀取到上一寄存器響應,丟棄當前響應並重發,設備:{0},從站:{1},寄存器組:{2},功能碼:{3},起始地址:{4},數量:{5},嘗試:{6}/{7},耗時:{8},響應校驗:{9},準備重發:{10}/{11}",
      "en-US": "Modbus received the response of the previous register, discarding the current response and resending, device: {0}, slave: {1}, group: {2}, function: {3}, start: {4}, count: {5}, attempt: {6}/{7}, elapsed: {8}, checksum: {9}, resend: {10}/{11}"
    },
    "modbus.retry_exhausted": {
      "zh-CN": "Modbus串包重发耗尽,设备:{0},从站:{1},寄存器组:{2},功能码:{3},起始地址:{4},数量:{5},尝试:{6}/{7},耗时:{8},错误:{9}",
      "zh-HK": "Modbus串包重發耗盡,設備:{0},從站:{1},寄存器組:{2},功能碼:{3},起始地址:{4},數量:{5},嘗試:{6}/{7},耗時:{8},錯誤:{9}",
      "en-US": "Modbus interleaved packet retries exhausted, device: {0}, slave: {1}, group: {2}, function: {3}, start: {4}, count: {5}, attempt: {6}/{7}, elapsed: {8}, error: {9}"
    },
    "modbus.retry_success": {
      "zh-CN": "Modbus串包重试后读取成功,设备:{0},从站:{1},寄存器组:{2},功能码:{3},起始地址:{4},数量:{5},尝试:{6}/{7},重发次数:{8},读取字节:{9},耗时:{10}",
      "zh-HK": "Modbus串包重試後讀取成功,設備:{0},從站:{1},寄存器組:{2},功能碼:{3},起始地址:{4},數量:{5},嘗試:{6}/{7},重發次數:{8},讀取位元組:{9},耗時:{10}",
      "en-US": "Modbus read succeeded after retry, device: {0}, slave: {1}, group: {2}, function: {3}, start: {4}, count: {5}, attempt: {6}/{7}, resend: {8}, bytes: {9}, elapsed: {10}"
    },
    "modbus.save_modbus_timed_history": {
      "zh-CN": "保存 Modbus 定时历史数据失败：",
      "zh-HK": "保存 Modbus 定時歷史數據失敗：",
      "en-US": "save Modbus timed history failed:"
    },
    "modbus.serial_connect_failed": {
      "zh-CN": "Modbus 串口连接失败：{0}",
      "zh-HK": "Modbus 串口連接失敗：{0}",
      "en-US": "Modbus serial connect failed: {0}"
    },
    "modbus.serial_connect_failed_2": {
      "zh-CN": "未找到 Modbus 串口客户端：{0}",
      "zh-HK": "未找到 Modbus 串口客户端：{0}",
      "en-US": "Modbus serial client not found: {0}"
    },
    "modbus.set_modbus_data_failed": {
      "zh-CN": "写入 Modbus 数据失败",
      "zh-HK": "寫入 Modbus 數據失敗",
      "en-US": "set modbus data failed"
    },
    "modbus.tcp": {
      "zh-CN": "设备:{0},共享TCP连接{1}已失效,下轮重新连接,错误:{2}",
      "zh-HK": "設備:{0},共享TCP連接{1}已失效,下輪重新連接,錯誤:{2}",
      "en-US": "Device: {0}, shared TCP connection {1} invalidated, will reconnect next round, error: {2}"
    },
    "modbus.tcp_2": {
      "zh-CN": "设备:{0}无响应,共享TCP连接{1}已断开,等待重连",
      "zh-HK": "設備:{0}無響應,共享TCP連接{1}已斷開,等待重連",
      "en-US": "Device: {0} no response, shared TCP connection {1} disconnected, waiting for reconnect"
    },
    "modbus.tcp_3": {
      "zh-CN": "设备:{0}无响应,保留共享TCP连接,继续采集{1}上的其他设备",
      "zh-HK": "設備:{0}無響應,保留共享TCP連接,繼續採集{1}上的其他設備",
      "en-US": "Device: {0} no response, keeping the shared TCP connection and continuing with other devices on {1}"
    },
    "modbus.tcp_server": {
      "zh-CN": "设备:{0}无响应,保留TCP Server连接,继续采集同一连接上的其他设备",
      "zh-HK": "設備:{0}無響應,保留TCP Server連接,繼續採集同一連接上的其他設備",
      "en-US": "Device: {0} no response, keeping the TCP server connection and continuing with other devices on the same connection"
    },
    "modbus.tcp_server_start_failed": {
      "zh-CN": "Modbus TCP 服务启动失败：{0}",
      "zh-HK": "Modbus TCP 服務啟動失敗：{0}",
      "en-US": "Modbus TCP server start failed: {0}"
    },
    "modbus_rtu_interface.serial_open_failed": {
      "zh-CN": "ModbusRTU Server启动失败,打开串口失败 {0}: {1}",
      "zh-HK": "ModbusRTU Server啟動失敗,打開串口失敗 {0}: {1}",
      "en-US": "ModbusRTU server start failed, open serial port failed {0}: {1}"
    },
    "modbus_rtu_interface.serial_open_success": {
      "zh-CN": "ModbusRTU Server启动成功 {0}",
      "zh-HK": "ModbusRTU Server啟動成功 {0}",
      "en-US": "ModbusRTU server started {0}"
    },
    "modbus_rtu_interface.serve_failed": {
      "zh-CN": "ModbusRTU 服务异常：{0}",
      "zh-HK": "ModbusRTU 服務異常：{0}",
      "en-US": "ModbusRTU server failed: {0}"
    },
    "modbus_rtu_interface.slave_id_invalid": {
      "zh-CN": "ModbusRTU Server启动失败: {0}",
      "zh-HK": "ModbusRTU Server啟動失敗: {0}",
      "en-US": "ModbusRTU server start failed: {0}"
    },
    "model.buildclickhouseyearlydifferencedata": {
      "zh-CN": "buildClickHouseYearlyDifferenceData: 时间解析失败",
      "zh-HK": "buildClickHouseYearlyDifferenceData: 時間解析失敗",
      "en-US": "buildClickHouseYearlyDifferenceData: time parse failed"
    },
    "model.buildhistorymonthlydifferencedata": {
      "zh-CN": "buildHistoryMonthlyDifferenceData: 时间解析失败",
      "zh-HK": "buildHistoryMonthlyDifferenceData: 時間解析失敗",
      "en-US": "buildHistoryMonthlyDifferenceData: time parse failed"
    },
    "model.buildhistoryyearlydifferencedata": {
      "zh-CN": "buildHistoryYearlyDifferenceData: 时间解析失败",
      "zh-HK": "buildHistoryYearlyDifferenceData: 時間解析失敗",
      "en-US": "buildHistoryYearlyDifferenceData: time parse failed"
    },
    "model.evt_ba60b9": {
      "zh-CN": "总条数",
      "zh-HK": "總條數",
      "en-US": "Total count"
    },
    "model.evt_d8f655": {
      "zh-CN": "加载耗时 = {0}",
      "zh-HK": "加載耗時 = {0}",
      "en-US": "Load time = {0}"
    },
    "model.evt_e2779b": {
      "zh-CN": "查询耗时 = {0}",
      "zh-HK": "查詢耗時 = {0}",
      "en-US": "Query time = {0}"
    },
    "model.init_error": {
      "zh-CN": "初始化错误：{0}",
      "zh-HK": "初始化錯誤：{0}",
      "en-US": "Init Error: {0}"
    },
    "model.json": {
      "zh-CN": "解析{0}的数据{1}列表出错,不是标准的JSON格式",
      "zh-HK": "解析{0}的數據{1}列表出錯,不是標準的JSON格式",
      "en-US": "Failed to parse data list {1} of {0}, not a valid JSON"
    },
    "model.query_err": {
      "zh-CN": "查询错误",
      "zh-HK": "查詢錯誤",
      "en-US": "query err"
    },
    "model.querysql": {
      "zh-CN": "查询 SQL：",
      "zh-HK": "查詢 SQL：",
      "en-US": "querySql:"
    },
    "mqtt.add_failed": {
      "zh-CN": "新增失败：",
      "zh-HK": "新增失敗：",
      "en-US": "add failed:"
    },
    "mqtt.api_key_missing": {
      "zh-CN": "API KEY 没有配置: {0}",
      "zh-HK": "API KEY 沒有配置: {0}",
      "en-US": "API key is not configured: {0}"
    },
    "mqtt.clientid": {
      "zh-CN": "订阅主题必须包含${ClientID}关键字，请检查，{0}",
      "zh-HK": "訂閱主題必須包含${ClientID}關鍵字，請檢查，{0}",
      "en-US": "Subscription topic must contain the ${ClientID} keyword, please check: {0}"
    },
    "mqtt.config_missing": {
      "zh-CN": "MQTT配置文件丢失",
      "zh-HK": "MQTT配置文件丟失",
      "en-US": "MQTT config file is missing"
    },
    "mqtt.connect_mqtt_broker_sucess": {
      "zh-CN": "连接 {0}",
      "zh-HK": "連接 {0}",
      "en-US": "Connect {0}"
    },
    "mqtt.data_type_bool_error": {
      "zh-CN": "{0}数据类型错误,不是有效bool类型或者1和0数据",
      "zh-HK": "{0}數據類型錯誤，不是有效的 bool 類型或 1/0 數據",
      "en-US": "{0} data type error: expected a boolean or 1/0 value"
    },
    "mqtt.data_type_json_error": {
      "zh-CN": "{0}数据类型错误,不是有效的json数据类型",
      "zh-HK": "{0}數據類型錯誤，不是有效的 JSON 數據",
      "en-US": "{0} data type error: invalid JSON data"
    },
    "mqtt.data_type_number_error": {
      "zh-CN": "{0}数据类型错误,不是有效的整型或者浮点型数据",
      "zh-HK": "{0}數據類型錯誤，不是有效的整數或浮點數",
      "en-US": "{0} data type error: expected an integer or floating-point value"
    },
    "mqtt.data_type_string_error": {
      "zh-CN": "{0}数据类型错误,不是字符串类型",
      "zh-HK": "{0}數據類型錯誤，不是字串類型",
      "en-US": "{0} data type error: expected a string"
    },
    "mqtt.device_offline": {
      "zh-CN": "{0}已经下线",
      "zh-HK": "{0}已離線",
      "en-US": "{0} is offline"
    },
    "mqtt.device_online": {
      "zh-CN": "{0}已经上线",
      "zh-HK": "{0}已上線",
      "en-US": "{0} is online"
    },
    "mqtt.err_error": {
      "zh-CN": "{0}",
      "zh-HK": "{0}",
      "en-US": "{0}"
    },
    "mqtt.evt_17ec7e": {
      "zh-CN": "响应体:",
      "zh-HK": "響應體:",
      "en-US": "Response body:"
    },
    "mqtt.evt_1c22a8": {
      "zh-CN": "解析推送数据错误",
      "zh-HK": "解析推送數據錯誤",
      "en-US": "Parse push data error"
    },
    "mqtt.evt_353df1": {
      "zh-CN": "请求失败:",
      "zh-HK": "請求失敗:",
      "en-US": "Request failed:"
    },
    "mqtt.evt_396ac8": {
      "zh-CN": "读取响应失败:",
      "zh-HK": "讀取響應失敗:",
      "en-US": "Read response failed:"
    },
    "mqtt.evt_4880f8": {
      "zh-CN": "订阅{0}失败,设备名:{1}",
      "zh-HK": "訂閱{0}失敗,設備名:{1}",
      "en-US": "Subscribe {0} failed, device name: {1}"
    },
    "mqtt.evt_4ca33b": {
      "zh-CN": "请求失败,状态码:",
      "zh-HK": "請求失敗,狀態碼:",
      "en-US": "Request failed, status code:"
    },
    "mqtt.evt_4f9408": {
      "zh-CN": "获取所有在线客户端状态:",
      "zh-HK": "獲取所有在線客户端狀態:",
      "en-US": "Get all online client status:"
    },
    "mqtt.evt_54ffbd": {
      "zh-CN": "订阅{0}成功,设备名:{1}",
      "zh-HK": "訂閱{0}成功,設備名:{1}",
      "en-US": "Subscribe {0} succeeded, device name: {1}"
    },
    "mqtt.evt_69405b": {
      "zh-CN": "创建请求失败:",
      "zh-HK": "創建請求失敗:",
      "en-US": "Create request failed:"
    },
    "mqtt.evt_6d128e": {
      "zh-CN": "配置文件已经更新",
      "zh-HK": "配置文件已經更新",
      "en-US": "Configuration file updated"
    },
    "mqtt.evt_8cd68d": {
      "zh-CN": "订阅设备的上下线消息失败 {0}",
      "zh-HK": "訂閱設備的上下線消息失敗 {0}",
      "en-US": "Subscribe device online/offline message failed {0}"
    },
    "mqtt.evt_e8e01a": {
      "zh-CN": "读取证书文件出错,{0}",
      "zh-HK": "讀取證書文件出錯,{0}",
      "en-US": "Read certificate file error, {0}"
    },
    "mqtt.item_name_err_error": {
      "zh-CN": "{0}转换表达式错误：{1}",
      "zh-HK": "{0}轉換表達式錯誤：{1}",
      "en-US": "{0} conversion expression error: {1}"
    },
    "mqtt.item_name_exler_error": {
      "zh-CN": "{0}转换表达式执行错误：{1}",
      "zh-HK": "{0}轉換表達式執行錯誤：{1}",
      "en-US": "{0} conversion expression execution error: {1}"
    },
    "mqtt.json": {
      "zh-CN": "解析返回的JSON错误:",
      "zh-HK": "解析返回的JSON錯誤:",
      "en-US": "Parse response JSON error:"
    },
    "mqtt.json_template_execution_error": {
      "zh-CN": "JSON 模板执行错误",
      "zh-HK": "JSON 模板執行錯誤",
      "en-US": "JSON template execution error"
    },
    "mqtt.modbus_json": {
      "zh-CN": "解析modbus的额外数据错误,不是标准的JSON格式",
      "zh-HK": "解析modbus的額外數據錯誤,不是標準的JSON格式",
      "en-US": "Failed to parse extra Modbus data, not a valid JSON"
    },
    "mqtt.mqtt": {
      "zh-CN": "MQTT配置文件丢失",
      "zh-HK": "MQTT配置文件丟失",
      "en-US": "MQTT config file is missing"
    },
    "mqtt.mqtt_2": {
      "zh-CN": "MQTT 客服端退出,重新加载数据...",
      "zh-HK": "MQTT 客服端退出,重新加載數據...",
      "en-US": "MQTT client exited, reloading data..."
    },
    "mqtt.mqtt_connect_failed": {
      "zh-CN": "MQTT 连接失败：{0}",
      "zh-HK": "MQTT 連接失敗：{0}",
      "en-US": "MQTT connect failed: {0}"
    },
    "mqtt.mqtt_json": {
      "zh-CN": "解析{0}的mqtt的额外数据:{1}错误,不是标准的JSON格式",
      "zh-HK": "解析{0}的mqtt的額外數據:{1}錯誤,不是標準的JSON格式",
      "en-US": "Failed to parse extra MQTT data of {0}: {1}, not a valid JSON"
    },
    "mqtt.new_watcher_failed": {
      "zh-CN": "创建文件监听器失败：",
      "zh-HK": "創建文件監聽器失敗：",
      "en-US": "new watcher failed:"
    },
    "mqtt.secret_key_missing": {
      "zh-CN": "Secret Key 没有配置: {0}",
      "zh-HK": "Secret Key 沒有配置: {0}",
      "en-US": "Secret key is not configured: {0}"
    },
    "mqttbroken.config_parse_failed": {
      "zh-CN": "MQTT Broker启动失败: {0}",
      "zh-HK": "MQTT Broker啟動失敗: {0}",
      "en-US": "MQTT broker start failed: {0}"
    },
    "mqttbroken.config_read_failed": {
      "zh-CN": "MQTT Broker启动失败: {0}",
      "zh-HK": "MQTT Broker啟動失敗: {0}",
      "en-US": "MQTT broker start failed: {0}"
    },
    "mqttbroken.hook_add_failed": {
      "zh-CN": "MQTT Broker启动失败: {0}",
      "zh-HK": "MQTT Broker啟動失敗: {0}",
      "en-US": "MQTT broker start failed: {0}"
    },
    "mqttbroken.mqtt_broken": {
      "zh-CN": "启动MQTT Broken.......",
      "zh-HK": "啟動MQTT Broken.......",
      "en-US": "Starting MQTT broker......."
    },
    "mqttbroken.mqtt_broken_conf_app": {
      "zh-CN": "禁止启动 MQTT Broken,如果启用请在conf/app.conf里面添加EnableMqttBreoken=true",
      "zh-HK": "禁止啟動 MQTT Broken,如果啟用請在conf/app.conf裡面添加EnableMqttBreoken=true",
      "en-US": "MQTT broker startup is disabled; to enable it add EnableMqttBreoken=true in conf/app.conf"
    },
    "mqttbroken.serve_failed": {
      "zh-CN": "MQTT Broker启动失败: {0}",
      "zh-HK": "MQTT Broker啟動失敗: {0}",
      "en-US": "MQTT broker start failed: {0}"
    },
    "netnode.config_open_failed": {
      "zh-CN": "无法打开 ISMNodeConfig 文件",
      "zh-HK": "無法打開 ISMNodeConfig 文件",
      "en-US": "cannot open ISMNodeConfig file"
    },
    "netnode.config_read_failed": {
      "zh-CN": "无法读取 ISMNodeConfig 文件",
      "zh-HK": "無法讀取 ISMNodeConfig 文件",
      "en-US": "cannot read ISMNodeConfig file"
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
    "netnode.ism_node_connect": {
      "zh-CN": "ISM 节点连接：",
      "zh-HK": "ISM 節點連接：",
      "en-US": "ISM Node Connect:"
    },
    "netnode.ismnodeconfig": {
      "zh-CN": "不能打开ISMNodeConfig文件",
      "zh-HK": "不能打開ISMNodeConfig文件",
      "en-US": "Cannot open ISMNodeConfig file"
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
    "opcua.error_closing": {
      "zh-CN": "关闭 {0} 失败：{1}",
      "zh-HK": "關閉 {0} 失敗：{1}",
      "en-US": "error closing {0}: {1}"
    },
    "opcua.evt_eb4f5c": {
      "zh-CN": "{0} | {1} | ({2})",
      "zh-HK": "{0} | {1} | ({2})",
      "en-US": "{0}| {1}| ({2})"
    },
    "opcua.failed_create_certificate": {
      "zh-CN": "创建证书失败：{0}",
      "zh-HK": "創建證書失敗：{0}",
      "en-US": "Failed to create certificate: {0}"
    },
    "opcua.failed_generate_private_key": {
      "zh-CN": "生成私钥失败：{0}",
      "zh-HK": "生成私鑰失敗：{0}",
      "en-US": "failed to generate private key: {0}"
    },
    "opcua.failed_generate_serial_number": {
      "zh-CN": "生成序列号失败：{0}",
      "zh-HK": "生成序列號失敗：{0}",
      "en-US": "failed to generate serial number: {0}"
    },
    "opcua.failed_load_certificate": {
      "zh-CN": "加载证书失败：{0}",
      "zh-HK": "加載證書失敗：{0}",
      "en-US": "Failed to load certificate: {0}"
    },
    "opcua.failed_open_writing": {
      "zh-CN": "打开 {0} 失败：{1}",
      "zh-HK": "打開 {0} 失敗：{1}",
      "en-US": "failed to open {0}: {1}"
    },
    "opcua.failed_write_data": {
      "zh-CN": "写入数据到 {0} 失败：{1}",
      "zh-HK": "寫入數據到 {0} 失敗：{1}",
      "en-US": "failed to write data to {0}: {1}"
    },
    "opcua.invalid_private_key": {
      "zh-CN": "私钥无效",
      "zh-HK": "私鑰無效",
      "en-US": "Invalid private key"
    },
    "opcua.missing_required_host_parameter": {
      "zh-CN": "缺少必需的 host 参数",
      "zh-HK": "缺少必需的 host 參數",
      "en-US": "Missing required host parameter"
    },
    "opcua.set_expression_error": {
      "zh-CN": "转换表达式：",
      "zh-HK": "轉換表達式：",
      "en-US": "ConversionExpression:"
    },
    "opcua.set_extra_parse_failed": {
      "zh-CN": "解析{0}的OPCUA的额外数据{1}错误,不是标准的JSON格式",
      "zh-HK": "解析{0}的OPCUA的額外數據{1}錯誤,不是標準的JSON格式",
      "en-US": "Failed to parse extra OPC UA data of {0}: {1}, not a valid JSON"
    },
    "opcua.set_get_endpoints_failed": {
      "zh-CN": "错误：{0}，{1}",
      "zh-HK": "錯誤：{0}，{1}",
      "en-US": "Error: {0}, {1}"
    },
    "opcua.set_invalid_security_mode": {
      "zh-CN": "{0}，安全模式无效：{1}",
      "zh-HK": "{0}，安全模式無效：{1}",
      "en-US": "{0},Invalid security mode: {1}"
    },
    "opcua.set_invalid_security_policy": {
      "zh-CN": "{0}，安全策略无效：{1}",
      "zh-HK": "{0}，安全策略無效：{1}",
      "en-US": "{0},Invalid security policy: {1}"
    },
    "opcua.set_no_endpoint": {
      "zh-CN": "按所选安全策略和安全模式找不到合适的服务端点：{0}",
      "zh-HK": "按所選安全策略和安全模式找不到合適的服務端點：{0}",
      "en-US": "unable to find suitable server endpoint with selected sec-policy and sec-mode: {0}"
    },
    "opcua.set_result_error": {
      "zh-CN": "下发错误：{0}",
      "zh-HK": "下發錯誤：{0}",
      "en-US": "Set Error: {0}"
    },
    "opcua.set_unknown_auth": {
      "zh-CN": "{0}，未知认证模式，默认使用匿名方式",
      "zh-HK": "{0}，未知認證模式，預設使用匿名方式",
      "en-US": "{0},unknown auth-mode, defaulting to Anonymous"
    },
    "opcua.set_validate_failed": {
      "zh-CN": "输入校验失败：{0}",
      "zh-HK": "輸入校驗失敗：{0}",
      "en-US": "error validating input: {0}"
    },
    "opcua.set_write_failed": {
      "zh-CN": "OPC UA 写入失败：{0}",
      "zh-HK": "OPC UA 寫入失敗：{0}",
      "en-US": "OPC UA write failed: {0}"
    },
    "opcua.wrote": {
      "zh-CN": "已写入 {0}",
      "zh-HK": "已寫入 {0}",
      "en-US": "wrote {0}"
    },
    "opcua.wrote_2": {
      "zh-CN": "已写入 {0}",
      "zh-HK": "已寫入 {0}",
      "en-US": "wrote {0}"
    },
    "opcuapub.build_failed": {
      "zh-CN": "构建 OPC UA 发布服务失败：{0}",
      "zh-HK": "構建 OPC UA 發佈服務失敗：{0}",
      "en-US": "build OPC UA publish server failed: {0}"
    },
    "opcuapub.config_missing": {
      "zh-CN": "OPC UA 服务配置文件缺失",
      "zh-HK": "OPC UA 服務配置文件缺失",
      "en-US": "OPC UA server config file is missing"
    },
    "opcuapub.generated_opc_ua_publish": {
      "zh-CN": "已生成 OPC UA 发布证书：证书={0}，私钥={1}",
      "zh-HK": "已生成 OPC UA 發佈證書：證書={0}，私鑰={1}",
      "en-US": "generated OPC UA publish certificate: cert={0}={1}"
    },
    "opcuapub.node_update_failed": {
      "zh-CN": "更新 OPC UA 发布节点失败：UUID={0}，错误={1}",
      "zh-HK": "更新 OPC UA 發佈節點失敗：UUID={0}，錯誤={1}",
      "en-US": "update OPC UA published node failed: uuid={0}={1}"
    },
    "opcuapub.opc_ua_publish_server": {
      "zh-CN": "OPC UA 发布服务已停用",
      "zh-HK": "OPC UA 發佈服務已停用",
      "en-US": "OPC UA publish server disabled"
    },
    "opcuapub.server_listening": {
      "zh-CN": "OPC UA 发布服务监听于 {0}",
      "zh-HK": "OPC UA 發佈服務監聽於 {0}",
      "en-US": "OPC UA publish server listening on {0}"
    },
    "opcuapub.server_stopped": {
      "zh-CN": "OPC UA 发布服务已停止：{0}",
      "zh-HK": "OPC UA 發佈服務已停止：{0}",
      "en-US": "OPC UA publish server stopped: {0}"
    },
    "redundancy.arbiter_unreachable": {
      "zh-CN": "仲裁网关不可达 gateway={0}",
      "zh-HK": "仲裁網關不可達 gateway={0}",
      "en-US": "Arbitration gateway unreachable gateway={0}"
    },
    "redundancy.monitor_started": {
      "zh-CN": "冗余监测已启动：模式={0}，启用={1}，目标={2}",
      "zh-HK": "冗餘監測已啟動：模式={0}，啟用={1}，目標={2}",
      "en-US": "Redundancy monitor started: mode={0}, enabled={1}, target={2}"
    },
    "redundancy.config_applied": {
      "zh-CN": "冗余配置已生效：模式={0}，启用={1}，目标={2}",
      "zh-HK": "冗餘配置已生效：模式={0}，啟用={1}，目標={2}",
      "en-US": "Redundancy config applied: mode={0}, enabled={1}, target={2}"
    },
    "redundancy.heartbeat_success": {
      "zh-CN": "冗余心跳成功：{0}",
      "zh-HK": "冗餘心跳成功：{0}",
      "en-US": "Redundancy heartbeat succeeded: {0}"
    },
    "redundancy.primary_confirmed": {
      "zh-CN": "已确认主服务器：{0}",
      "zh-HK": "已確認主伺服器：{0}",
      "en-US": "Primary server confirmed: {0}"
    },
    "redundancy.heartbeat_recovered": {
      "zh-CN": "冗余心跳已恢复：{0}，此前连续失败 {1} 次",
      "zh-HK": "冗餘心跳已恢復：{0}，此前連續失敗 {1} 次",
      "en-US": "Redundancy heartbeat recovered: {0}, previous failures={1}"
    },
    "redundancy.heartbeat_failed_debug": {
      "zh-CN": "冗余心跳失败：{0}，连续失败={1}/{2}，错误={3}",
      "zh-HK": "冗餘心跳失敗：{0}，連續失敗={1}/{2}，錯誤={3}",
      "en-US": "Redundancy heartbeat failed: {0}, failures={1}/{2}, error={3}"
    },
    "redundancy.heartbeat_failed": {
      "zh-CN": "冗余心跳首次失败：{0}，连续失败={1}/{2}，错误={3}",
      "zh-HK": "冗餘心跳首次失敗：{0}，連續失敗={1}/{2}，錯誤={3}",
      "en-US": "First redundancy heartbeat failure: {0}, failures={1}/{2}, error={3}"
    },
    "redundancy.takeover_blocked_unconfirmed": {
      "zh-CN": "禁止自动接管：从未成功确认主服务器 {0}，请检查主服务器地址和 HTTP 端口",
      "zh-HK": "禁止自動接管：從未成功確認主伺服器 {0}，請檢查主伺服器地址和 HTTP 端口",
      "en-US": "Automatic takeover blocked: primary server {0} was never confirmed; check its address and HTTP port"
    },
    "redundancy.takeover_started": {
      "zh-CN": "开始自动接管：目标={0}，连续失败={1}，失败持续={2}ms",
      "zh-HK": "開始自動接管：目標={0}，連續失敗={1}，失敗持續={2}ms",
      "en-US": "Automatic takeover started: target={0}, failures={1}, failed duration={2}ms"
    },
    "redundancy.role_changed": {
      "zh-CN": "冗余运行状态已切换：状态={0}，固定模式={1}，原因={2}",
      "zh-HK": "冗餘運行狀態已切換：狀態={0}，固定模式={1}，原因={2}",
      "en-US": "Redundancy runtime state changed: state={0}, configured mode={1}, reason={2}"
    },
    "redundancy.backup_master": {
      "zh-CN": "角色变更: BACKUP -> MASTER",
      "zh-HK": "角色變更: BACKUP -> MASTER",
      "en-US": "Role changed: BACKUP -> MASTER"
    },
    "redundancy.backup_node_id": {
      "zh-CN": "当前节点角色: 备机(BACKUP) node_id={0}",
      "zh-HK": "當前節點角色: 備機(BACKUP) node_id={0}",
      "en-US": "Current node role: standby (BACKUP) node_id={0}"
    },
    "redundancy.config_loaded": {
      "zh-CN": "冗余配置加载完成 role={0}={1}:{2}_id={3}",
      "zh-HK": "冗餘配置加載完成 role={0}={1}:{2}_id={3}",
      "en-US": "Redundancy config loaded role={0}, peer={1}:{2}, id={3}"
    },
    "redundancy.evt_46e112": {
      "zh-CN": "开始执行接管流程...",
      "zh-HK": "開始執行接管流程...",
      "en-US": "Starting takeover procedure..."
    },
    "redundancy.evt_50170f": {
      "zh-CN": "接管流程完成",
      "zh-HK": "接管流程完成",
      "en-US": "Takeover procedure completed"
    },
    "redundancy.evt_a0409d": {
      "zh-CN": "冗余功能未启用，默认运行在主机模式",
      "zh-HK": "冗餘功能未啟用，預設運行在主機模式",
      "en-US": "Redundancy is not enabled, running in master mode by default"
    },
    "redundancy.evt_b674de": {
      "zh-CN": "冗余模块关闭...",
      "zh-HK": "冗餘模塊關閉...",
      "en-US": "Redundancy module shutting down..."
    },
    "redundancy.master_backup": {
      "zh-CN": "角色变更: MASTER -> BACKUP",
      "zh-HK": "角色變更: MASTER -> BACKUP",
      "en-US": "Role changed: MASTER -> BACKUP"
    },
    "redundancy.master_node_id": {
      "zh-CN": "当前节点角色: 主机(MASTER) node_id={0}",
      "zh-HK": "當前節點角色: 主機(MASTER) node_id={0}",
      "en-US": "Current node role: master (MASTER) node_id={0}"
    },
    "redundancy.manager_error": {
      "zh-CN": "冗余管理器错误：{0}",
      "zh-HK": "冗餘管理器錯誤：{0}",
      "en-US": "Redundancy manager error: {0}"
    },
    "redundancy.node_active": {
      "zh-CN": "节点已进入 ACTIVE，节点 ID={0}，epoch={1}",
      "zh-HK": "節點已進入 ACTIVE，節點 ID={0}，epoch={1}",
      "en-US": "Node became ACTIVE, node ID={0}, epoch={1}"
    },
    "redundancy.role": {
      "zh-CN": "心跳探测已启动 role={0}",
      "zh-HK": "心跳探測已啟動 role={0}",
      "en-US": "Heartbeat probe started role={0}"
    },
    "redundancy.standby_network_fail": {
      "zh-CN": "备机自身网络异常，放弃接管",
      "zh-HK": "備機自身網絡異常，放棄接管",
      "en-US": "Standby node network abnormal, takeover abandoned"
    },
    "redundancy.udp": {
      "zh-CN": "UDP心跳地址解析失败: {0}",
      "zh-HK": "UDP心跳地址解析失敗: {0}",
      "en-US": "UDP heartbeat address resolve failed: {0}"
    },
    "redundancy.udp_2": {
      "zh-CN": "UDP心跳连接失败: {0}",
      "zh-HK": "UDP心跳連接失敗: {0}",
      "en-US": "UDP heartbeat connection failed: {0}"
    },
    "redundancy.udp_3": {
      "zh-CN": "UDP心跳发送失败: {0}",
      "zh-HK": "UDP心跳發送失敗: {0}",
      "en-US": "UDP heartbeat send failed: {0}"
    },
    "redundancy.udp_4": {
      "zh-CN": "UDP监听地址解析失败: {0}",
      "zh-HK": "UDP監聽地址解析失敗: {0}",
      "en-US": "UDP listen address resolve failed: {0}"
    },
    "redundancy.udp_5": {
      "zh-CN": "UDP监听失败: {0}",
      "zh-HK": "UDP監聽失敗: {0}",
      "en-US": "UDP listen failed: {0}"
    },
    "redundancy.vip": {
      "zh-CN": "VIP绑定失败，接管流程中止",
      "zh-HK": "VIP綁定失敗，接管流程中止",
      "en-US": "VIP binding failed, takeover aborted"
    },
    "redundancy.vip_2": {
      "zh-CN": "VIP解绑成功 vip={0}",
      "zh-HK": "VIP解綁成功 vip={0}",
      "en-US": "VIP unbound successfully vip={0}"
    },
    "redundancy.vip_bound": {
      "zh-CN": "VIP绑定 linux interface={0}={1}",
      "zh-HK": "VIP綁定 linux interface={0}={1}",
      "en-US": "VIP binding linux interface={0}, vip={1}"
    },
    "redundancy.vip_err": {
      "zh-CN": "VIP解绑失败 vip={0}={1}",
      "zh-HK": "VIP解綁失敗 vip={0}={1}",
      "en-US": "VIP unbind failed vip={0}, error={1}"
    },
    "redundancy.vip_interface": {
      "zh-CN": "VIP配置 vip={0}={1}",
      "zh-HK": "VIP配置 vip={0}={1}",
      "en-US": "VIP config vip={0}, interface={1}"
    },
    "redundancy.vip_interface_2": {
      "zh-CN": "VIP绑定成功 vip={0}={1}",
      "zh-HK": "VIP綁定成功 vip={0}={1}",
      "en-US": "VIP bound successfully vip={0}, interface={1}"
    },
    "redundancy.vip_interface_err": {
      "zh-CN": "VIP绑定失败 vip={0}={1}={2}",
      "zh-HK": "VIP綁定失敗 vip={0}={1}={2}",
      "en-US": "VIP bind failed vip={0}, interface={1}, error={2}"
    },
    "redundancy.vip_unbound": {
      "zh-CN": "VIP解绑 linux interface={0}={1}",
      "zh-HK": "VIP解綁 linux interface={0}={1}",
      "en-US": "VIP unbind linux interface={0}, vip={1}"
    },
    "redundancy.vip_windows_interface_vip": {
      "zh-CN": "VIP绑定 windows interface={0}={1}",
      "zh-HK": "VIP綁定 windows interface={0}={1}",
      "en-US": "VIP binding windows interface={0}, vip={1}"
    },
    "redundancy.vip_windows_interface_vip_2": {
      "zh-CN": "VIP解绑 windows interface={0}={1}",
      "zh-HK": "VIP解綁 windows interface={0}={1}",
      "en-US": "VIP unbind windows interface={0}, vip={1}"
    },
    "s7.set_error": {
      "zh-CN": "写入 PLC 失败：{0}",
      "zh-HK": "寫入 PLC 失敗：{0}",
      "en-US": "set PLC error: {0}"
    },
    "snmp.device_connected": {
      "zh-CN": "设备 {0}{1}",
      "zh-HK": "設備 {0}{1}",
      "en-US": "device {0}{1}"
    },
    "staticdata.evt_032388": {
      "zh-CN": "静态数据线程更新",
      "zh-HK": "靜態數據線程更新",
      "en-US": "Static data thread updated"
    },
    "syncdata.evt_16fa16": {
      "zh-CN": "数据同步完成,耗时:{0}",
      "zh-HK": "數據同步完成,耗時:{0}",
      "en-US": "Data sync completed, elapsed: {0}"
    },
    "syncdata.evt_c9fd34": {
      "zh-CN": "正在同步设备数据到内存...",
      "zh-HK": "正在同步設備數據到記憶體...",
      "en-US": "Syncing device data to memory..."
    },
    "system.add_failed": {
      "zh-CN": "新增失败：",
      "zh-HK": "新增失敗：",
      "en-US": "add failed:"
    },
    "system.debug_server_running": {
      "zh-CN": "调试服务已运行在 28081 端口",
      "zh-HK": "調試服務已運行在 28081 連接埠",
      "en-US": "debug server is running at 28081"
    },
    "system.err_error": {
      "zh-CN": "{0}",
      "zh-HK": "{0}",
      "en-US": "{0}"
    },
    "system.evt_5b0c6f": {
      "zh-CN": "软件授权已过期，请联系管理员获取正式授权",
      "zh-HK": "軟件授權已過期，請聯繫管理員獲取正式授權",
      "en-US": "Software license expired, please contact the administrator for a valid license"
    },
    "system.evt_a52476": {
      "zh-CN": "授权文件已经更新",
      "zh-HK": "授權文件已經更新",
      "en-US": "License file updated"
    },
    "system.evt_cf8ad8": {
      "zh-CN": "系统运行版本:{0},发布时期:{1}",
      "zh-HK": "系統運行版本:{0},發佈時期:{1}",
      "en-US": "System version: {0}, release date: {1}"
    },
    "system.evt_e328d6": {
      "zh-CN": "开始清理内存和缓存",
      "zh-HK": "開始清理記憶體和快取",
      "en-US": "Starting memory and cache cleanup"
    },
    "system.evt_fe1b09": {
      "zh-CN": "授权文件已经删除",
      "zh-HK": "授權文件已經刪除",
      "en-US": "License file deleted"
    },
    "system.evt_ff7f63": {
      "zh-CN": "录像目录",
      "zh-HK": "錄像目錄",
      "en-US": "Recording directory"
    },
    "system.new_watcher_failed": {
      "zh-CN": "创建文件监听器失败：",
      "zh-HK": "創建文件監聽器失敗：",
      "en-US": "new watcher failed:"
    },
    "system.system_starting": {
      "zh-CN": "系统正在启动....",
      "zh-HK": "系統正在啟動....",
      "en-US": "System is starting...."
    },
    "system.www_ismctl_com": {
      "zh-CN": "目前使用的是个人免费版本,购买企业版本，请访问 www.ismctl.com 咨询购买。",
      "zh-HK": "目前使用的是個人免費版本,購買企業版本，請訪問 www.ismctl.com 諮詢購買。",
      "en-US": "You are using the personal free edition; to purchase the enterprise edition please visit www.ismctl.com"
    },
    "system.www_ismctl_com_2": {
      "zh-CN": "您使用的可能是盗版授权,请登陆 www.ismctl.com 联系我们,获取正式版授权。",
      "zh-HK": "您使用的可能是盜版授權,請登陸 www.ismctl.com 聯繫我們,獲取正式版授權。",
      "en-US": "Your license may be pirated; please visit www.ismctl.com to obtain a genuine license"
    },
    "taskplan.evt_2fcd3a": {
      "zh-CN": "执行任务失败",
      "zh-HK": "執行任務失敗",
      "en-US": "Task execution failed"
    },
    "taskplan.evt_59eafa": {
      "zh-CN": "设置设备数据错误{0}",
      "zh-HK": "設置設備數據錯誤{0}",
      "en-US": "Set device data error {0}"
    },
    "taskplan.evt_5d3dc4": {
      "zh-CN": "查询静态设备数据错误{0}: {1}",
      "zh-HK": "查詢靜態設備數據錯誤{0}: {1}",
      "en-US": "Query static device data error {0}: {1}"
    },
    "taskplan.evt_5dd5f0": {
      "zh-CN": "设置设备数据成功{0}",
      "zh-HK": "設置設備數據成功{0}",
      "en-US": "Set device data succeeded {0}"
    },
    "taskplan.evt_9607a0": {
      "zh-CN": "设置静态设备数据错误{0}: {1}",
      "zh-HK": "設置靜態設備數據錯誤{0}: {1}",
      "en-US": "Set static device data error {0}: {1}"
    },
    "taskplan.evt_b15252": {
      "zh-CN": "{0}导出并发送成功",
      "zh-HK": "{0}導出併發送成功",
      "en-US": "{0} exported and sent successfully"
    },
    "taskplan.evt_d6ed1e": {
      "zh-CN": "发送报表附件错误 {0}",
      "zh-HK": "發送報表附件錯誤 {0}",
      "en-US": "Send report attachment error {0}"
    },
    "taskplan.evt_d755f9": {
      "zh-CN": "执行任务成功",
      "zh-HK": "執行任務成功",
      "en-US": "Task executed successfully"
    },
    "taskplan.evt_fbd15c": {
      "zh-CN": "收件人：{0}，邮件发送失败：{1}",
      "zh-HK": "收件人：{0}，電郵傳送失敗：{1}",
      "en-US": "Email to {0} failed: {1}"
    },
    "taskplan.evt_fbd15c_2": {
      "zh-CN": "邮件已成功发送给 {0}",
      "zh-HK": "電郵已成功傳送給 {0}",
      "en-US": "Email sent to {0} successfully"
    },
    "taskplan.evt_ff0512": {
      "zh-CN": "{0}发送失败",
      "zh-HK": "{0}發送失敗",
      "en-US": "{0} send failed"
    },
    "taskplan.duplicate_skipped": {
      "zh-CN": "已跳过重复任务执行：{0}",
      "zh-HK": "已略過重複任務執行：{0}",
      "en-US": "Duplicate task execution skipped: {0}"
    },
    "taskplan.execution_guard_failed": {
      "zh-CN": "任务执行幂等检查失败：任务={0}，错误={1}",
      "zh-HK": "任務執行冪等檢查失敗：任務={0}，錯誤={1}",
      "en-US": "Task execution guard failed: task={0}, error={1}"
    },
    "taskplan.not_active": {
      "zh-CN": "节点不是 ACTIVE，已跳过任务：{0}",
      "zh-HK": "節點不是 ACTIVE，已略過任務：{0}",
      "en-US": "Node is not ACTIVE; task skipped: {0}"
    },
    "taskplan.json": {
      "zh-CN": "解析{0}的数据:{1}错误,不是标准的JSON格式",
      "zh-HK": "解析{0}的數據:{1}錯誤,不是標準的JSON格式",
      "en-US": "Failed to parse data of {0}: {1}, not a valid JSON"
    },
    "triggerAlarm.linkage_recovery_write_failed": {
      "zh-CN": "触发器联动恢复写入失败: project={0}={1}={2}={3}",
      "zh-HK": "觸發器聯動恢復寫入失敗: project={0}={1}={2}={3}",
      "en-US": "Trigger linkage recovery write failed: project={0}, trigger={1}, device={2}, error={3}"
    },
    "triggerAlarm.linkage_write_failed": {
      "zh-CN": "触发器联动写入失败: project={0}={1}={2}={3}",
      "zh-HK": "觸發器聯動寫入失敗: project={0}={1}={2}={3}",
      "en-US": "Trigger linkage write failed: project={0}, trigger={1}, device={2}, error={3}"
    },
    "triggerAlarm.proactive_exit": {
      "zh-CN": "触发器主动退出",
      "zh-HK": "觸發器主動退出",
      "en-US": "Trigger exited proactively"
    },
    "upgrade.do_upgrade_failed": {
      "zh-CN": "升级处理失败: {0}",
      "zh-HK": "升級處理失敗: {0}",
      "en-US": "Upgrade processing failed: {0}"
    },
    "upgrade.errmsg": {
      "zh-CN": "{0}",
      "zh-HK": "{0}",
      "en-US": "{0}"
    },
    "upgrade.errmsg_2": {
      "zh-CN": "{0}",
      "zh-HK": "{0}",
      "en-US": "{0}"
    },
    "upgrade.errmsg_3": {
      "zh-CN": "{0}",
      "zh-HK": "{0}",
      "en-US": "{0}"
    },
    "upgrade.errmsg_4": {
      "zh-CN": "{0}",
      "zh-HK": "{0}",
      "en-US": "{0}"
    },
    "upgrade.errmsg_5": {
      "zh-CN": "{0}",
      "zh-HK": "{0}",
      "en-US": "{0}"
    },
    "upgrade.errmsg_6": {
      "zh-CN": "{0}",
      "zh-HK": "{0}",
      "en-US": "{0}"
    },
    "upgrade.evt_2ed2b5": {
      "zh-CN": "服务启动成功,请使用浏览器访问服务。",
      "zh-HK": "服務啟動成功,請使用瀏覽器訪問服務。",
      "en-US": "Service started successfully, please access it with a browser"
    },
    "upgrade.evt_671658": {
      "zh-CN": "检测到服务退出,正在重新启动......",
      "zh-HK": "檢測到服務退出,正在重新啟動......",
      "en-US": "Service exit detected, restarting..."
    },
    "upgrade.evt_6a1f19": {
      "zh-CN": "获取进程列表失败: {0}",
      "zh-HK": "獲取進程列表失敗: {0}",
      "en-US": "Get process list failed: {0}"
    },
    "upgrade.evt_7c6847": {
      "zh-CN": "服务启动成功......",
      "zh-HK": "服務啟動成功......",
      "en-US": "Service started successfully......"
    },
    "upgrade.evt_c6eaf9": {
      "zh-CN": "正在启动服务......",
      "zh-HK": "正在啟動服務......",
      "en-US": "Starting service......"
    },
    "upgrade.ism": {
      "zh-CN": "ISM升级完成",
      "zh-HK": "ISM升級完成",
      "en-US": "ISM upgrade completed"
    },
    "upgrade.ism_2": {
      "zh-CN": "ISM 升级完成准备重启",
      "zh-HK": "ISM 升級完成準備重啟",
      "en-US": "ISM upgrade completed, preparing to restart"
    },
    "upgrade.ism_3": {
      "zh-CN": "ISM 不支持当前系统架构",
      "zh-HK": "ISM 不支持當前系統架構",
      "en-US": "ISM does not support the current system architecture"
    },
    "upgrade.ism_4": {
      "zh-CN": "ISM 退出，准备重启启动",
      "zh-HK": "ISM 退出，準備重啟啟動",
      "en-US": "ISM exited, preparing to restart"
    },
    "upgrade.okmsg": {
      "zh-CN": "{0}",
      "zh-HK": "{0}",
      "en-US": "{0}"
    },
    "upgrade.package_found": {
      "zh-CN": "发现ISM升级包: {0}",
      "zh-HK": "發現ISM升級包: {0}",
      "en-US": "ISM upgrade package found: {0}"
    },
    "upgrade.remove_package_failed": {
      "zh-CN": "删除升级包失败: {0}",
      "zh-HK": "刪除升級包失敗: {0}",
      "en-US": "Delete upgrade package failed: {0}"
    },
    "upgrade.server_exited": {
      "zh-CN": "ISMServer已正常退出，PID={0}",
      "zh-HK": "ISMServer已正常退出，PID={0}",
      "en-US": "ISMServer exited normally, PID={0}"
    },
    "upgrade.server_exited_error": {
      "zh-CN": "ISMServer已退出，PID={0}，错误={1}",
      "zh-HK": "ISMServer已退出，PID={0}，錯誤={1}",
      "en-US": "ISMServer exited, PID={0}, error={1}"
    },
    "upgrade.server_exited_restart": {
      "zh-CN": "ISMServer退出，4秒后重新启动",
      "zh-HK": "ISMServer退出，4秒後重新啟動",
      "en-US": "ISMServer exited, restarting in 4 seconds"
    },
    "upgrade.server_not_running": {
      "zh-CN": "ISMServer未运行，准备启动",
      "zh-HK": "ISMServer未運行，準備啟動",
      "en-US": "ISMServer is not running, preparing to start"
    },
    "upgrade.server_path": {
      "zh-CN": "ISMServer路径: {0}",
      "zh-HK": "ISMServer路徑: {0}",
      "en-US": "ISMServer path: {0}"
    },
    "upgrade.server_retry": {
      "zh-CN": "4秒后重新尝试启动",
      "zh-HK": "4秒後重新嘗試啟動",
      "en-US": "Retry startup in 4 seconds"
    },
    "upgrade.server_running": {
      "zh-CN": "ISMServer正在运行",
      "zh-HK": "ISMServer正在運行",
      "en-US": "ISMServer is running"
    },
    "upgrade.server_start_failed": {
      "zh-CN": "ISMServer启动失败: {0}",
      "zh-HK": "ISMServer啟動失敗: {0}",
      "en-US": "ISMServer start failed: {0}"
    },
    "upgrade.unzip_failed": {
      "zh-CN": "ISM升级失败: {0}",
      "zh-HK": "ISM升級失敗: {0}",
      "en-US": "ISM upgrade failed: {0}"
    },
    "upgrade.warnmsg": {
      "zh-CN": "{0}",
      "zh-HK": "{0}",
      "en-US": "{0}"
    },
    "video.config_parse_failed": {
      "zh-CN": "解析视频配置失败：{0}",
      "zh-HK": "解析視頻配置失敗：{0}",
      "en-US": "parse video config failed: {0}"
    },
    "video.config_read_failed": {
      "zh-CN": "读取视频配置失败：{0}",
      "zh-HK": "讀取視頻配置失敗：{0}",
      "en-US": "read video config failed: {0}"
    },
    "video.gb28181_start_failed": {
      "zh-CN": "国标视频服务启动失败: {0}",
      "zh-HK": "國標視頻服務啟動失敗: {0}",
      "en-US": "GB/T video service start failed: {0}"
    },
    "video.gb28181_start_success": {
      "zh-CN": "国标视频服务启动成功",
      "zh-HK": "國標視頻服務啟動成功",
      "en-US": "GB/T video service started successfully"
    },
    "video.gb28181_starting": {
      "zh-CN": "正在启动国标视频服务...",
      "zh-HK": "正在啟動國標視頻服務...",
      "en-US": "Starting GB/T video service..."
    },
    "video.unsupported_arch": {
      "zh-CN": "GB28181Server 不支持当前系统架构",
      "zh-HK": "GB28181Server 不支持當前系統架構",
      "en-US": "GB28181Server does not support the current system architecture"
    },
    "videoserver.evt_615c6a": {
      "zh-CN": "结束录制",
      "zh-HK": "結束錄製",
      "en-US": "Recording finished"
    },
    "videoserver.evt_8f504c": {
      "zh-CN": "开始录像，文件名：",
      "zh-HK": "開始錄像，文件名：",
      "en-US": "Start recording, file name:"
    },
    "videoserver.evt_c1efb5": {
      "zh-CN": "正在启动国标视频服务...",
      "zh-HK": "正在啟動國標視頻服務...",
      "en-US": "Starting GB/T video service..."
    },
    "bacnet.connect_failed": {
      "zh-CN": "BACnet 设备连接失败",
      "zh-HK": "BACnet 設備連接失敗",
      "en-US": "BACnet device connection failed"
    },
    "bacnet.device_connected": {
      "zh-CN": "BACnet 设备已连接",
      "zh-HK": "BACnet 設備已連接",
      "en-US": "BACnet device connected"
    },
    "bacnet.manual_stop": {
      "zh-CN": "BACnet 设备已手动停止",
      "zh-HK": "BACnet 設備已手動停止",
      "en-US": "BACnet device manually stopped"
    },
    "bacnet.read_value_failed": {
      "zh-CN": "BACnet 读取值失败",
      "zh-HK": "BACnet 讀取值失敗",
      "en-US": "BACnet value read failed"
    },
    "cjt188.connect_failed": {
      "zh-CN": "CJT188 设备连接失败",
      "zh-HK": "CJT188 設備連接失敗",
      "en-US": "CJT188 device connection failed"
    },
    "cjt188.connect_lost": {
      "zh-CN": "CJT188 设备连接已断开",
      "zh-HK": "CJT188 設備連接已中斷",
      "en-US": "CJT188 device connection lost"
    },
    "cjt188.exit": {
      "zh-CN": "CJT188 设备已退出",
      "zh-HK": "CJT188 設備已退出",
      "en-US": "CJT188 device exited"
    },
    "cjt188.no_response": {
      "zh-CN": "CJT188 设备无响应",
      "zh-HK": "CJT188 設備無響應",
      "en-US": "CJT188 device is not responding"
    },
    "dlt645.connect_failed": {
      "zh-CN": "DLT645 设备连接失败",
      "zh-HK": "DLT645 設備連接失敗",
      "en-US": "DLT645 device connection failed"
    },
    "dlt645.connect_lost": {
      "zh-CN": "DLT645 设备连接已断开",
      "zh-HK": "DLT645 設備連接已中斷",
      "en-US": "DLT645 device connection lost"
    },
    "dlt645.exit": {
      "zh-CN": "DLT645 设备已退出",
      "zh-HK": "DLT645 設備已退出",
      "en-US": "DLT645 device exited"
    },
    "dlt645.no_response": {
      "zh-CN": "DLT645 设备无响应",
      "zh-HK": "DLT645 設備無響應",
      "en-US": "DLT645 device is not responding"
    },
    "dnp3.device_stopped": {
      "zh-CN": "DNP3 设备已停止",
      "zh-HK": "DNP3 設備已停止",
      "en-US": "DNP3 device stopped"
    },
    "dnp3.device_submitted": {
      "zh-CN": "DNP3 设备已提交到适配器",
      "zh-HK": "DNP3 設備已提交到適配器",
      "en-US": "DNP3 device submitted to adapter"
    },
    "fins.connect_failed": {
      "zh-CN": "FINS 设备连接失败",
      "zh-HK": "FINS 設備連接失敗",
      "en-US": "FINS device connection failed"
    },
    "fins.gather_comm_failed": {
      "zh-CN": "FINS 采集通信失败",
      "zh-HK": "FINS 採集通訊失敗",
      "en-US": "FINS collection communication failed"
    },
    "fins.health_check_failed": {
      "zh-CN": "FINS 设备健康检查失败",
      "zh-HK": "FINS 設備健康檢查失敗",
      "en-US": "FINS device health check failed"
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
    },
    "historydata.influxdb_write_failed": {
      "zh-CN": "写入 InfluxDB 历史数据失败：{0}",
      "zh-HK": "寫入 InfluxDB 歷史數據失敗：{0}",
      "en-US": "Failed to write InfluxDB history data: {0}"
    },
    "historydata.tsdb_write_failed": {
      "zh-CN": "写入 TDengine 历史数据失败：{0}",
      "zh-HK": "寫入 TDengine 歷史數據失敗：{0}",
      "en-US": "Failed to write TDengine history data: {0}"
    },
    "hj212.client_disconnected": {
      "zh-CN": "HJ212 客户端已断开连接",
      "zh-HK": "HJ212 客户端已中斷連接",
      "en-US": "HJ212 client disconnected"
    },
    "hj212.connect_lost": {
      "zh-CN": "HJ212 设备连接已断开",
      "zh-HK": "HJ212 設備連接已中斷",
      "en-US": "HJ212 device connection lost"
    },
    "iec104.connect_failed": {
      "zh-CN": "IEC104 设备连接失败",
      "zh-HK": "IEC104 設備連接失敗",
      "en-US": "IEC104 device connection failed"
    },
    "iec104.connect_success": {
      "zh-CN": "IEC104 设备连接成功",
      "zh-HK": "IEC104 設備連接成功",
      "en-US": "IEC104 device connected"
    },
    "iec104.manual_stop": {
      "zh-CN": "IEC104 设备已手动停止",
      "zh-HK": "IEC104 設備已手動停止",
      "en-US": "IEC104 device manually stopped"
    },
    "iec104.reconnect_wait": {
      "zh-CN": "IEC104 设备正在等待重连",
      "zh-HK": "IEC104 設備正在等待重新連接",
      "en-US": "IEC104 device is waiting to reconnect"
    },
    "iec61850.connect_failed": {
      "zh-CN": "IEC61850 设备连接失败",
      "zh-HK": "IEC61850 設備連接失敗",
      "en-US": "IEC61850 device connection failed"
    },
    "iec61850.device_connected": {
      "zh-CN": "IEC61850 设备已连接",
      "zh-HK": "IEC61850 設備已連接",
      "en-US": "IEC61850 device connected"
    },
    "iec61850.manual_stop": {
      "zh-CN": "IEC61850 设备已手动停止",
      "zh-HK": "IEC61850 設備已手動停止",
      "en-US": "IEC61850 device manually stopped"
    },
    "modbus.client_uninitialized": {
      "zh-CN": "Modbus 客户端未初始化",
      "zh-HK": "Modbus 客户端未初始化",
      "en-US": "Modbus client is not initialized"
    },
    "modbus.manual_stop": {
      "zh-CN": "Modbus 设备已手动停止",
      "zh-HK": "Modbus 設備已手動停止",
      "en-US": "Modbus device manually stopped"
    },
    "modbus.tcp_connect_failed": {
      "zh-CN": "Modbus TCP 连接失败",
      "zh-HK": "Modbus TCP 連接失敗",
      "en-US": "Modbus TCP connection failed"
    },
    "modbus.tcp_server_unregistered": {
      "zh-CN": "Modbus TCP 服务端连接未注册",
      "zh-HK": "Modbus TCP 服務端連接未註冊",
      "en-US": "Modbus TCP server connection is not registered"
    },
    "mqtt.connection_lost": {
      "zh-CN": "MQTT 连接已断开",
      "zh-HK": "MQTT 連接已中斷",
      "en-US": "MQTT connection lost"
    },
    "mqtt.log": {
      "zh-CN": "订阅 {0} 失败",
      "zh-HK": "訂閱 {0} 失敗",
      "en-US": "Failed to subscribe to {0}"
    },
    "mqtt.subscribe_success": {
      "zh-CN": "订阅 {0} 成功",
      "zh-HK": "訂閱 {0} 成功",
      "en-US": "Subscribed to {0} successfully"
    },
    "mqtt_push.broker_connect_failed": {
      "zh-CN": "MQTT 推送接口连接 Broker 失败",
      "zh-HK": "MQTT 推送接口連接 Broker 失敗",
      "en-US": "MQTT push interface failed to connect to broker"
    },
    "mqtt_push.connect_lost": {
      "zh-CN": "MQTT 推送接口连接已断开",
      "zh-HK": "MQTT 推送接口連接已中斷",
      "en-US": "MQTT push interface connection lost"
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
    },
    "opcua.connect_extra_parse_failed": {
      "zh-CN": "解析 OPC UA 额外数据失败",
      "zh-HK": "解析 OPC UA 額外數據失敗",
      "en-US": "Failed to parse OPC UA extra data"
    },
    "opcua.connect_failed": {
      "zh-CN": "OPC UA 设备连接失败",
      "zh-HK": "OPC UA 設備連接失敗",
      "en-US": "OPC UA device connection failed"
    },
    "opcua.connect_get_endpoints_failed": {
      "zh-CN": "获取 OPC UA 服务端端点失败",
      "zh-HK": "獲取 OPC UA 服務端端點失敗",
      "en-US": "Failed to get OPC UA server endpoints"
    },
    "opcua.connect_invalid_security_mode": {
      "zh-CN": "OPC UA 消息安全模式无效",
      "zh-HK": "OPC UA 消息安全模式無效",
      "en-US": "Invalid OPC UA message security mode"
    },
    "opcua.connect_invalid_security_policy": {
      "zh-CN": "OPC UA 安全策略无效",
      "zh-HK": "OPC UA 安全策略無效",
      "en-US": "Invalid OPC UA security policy"
    },
    "opcua.connect_no_endpoint": {
      "zh-CN": "未找到合适的 OPC UA 服务端端点",
      "zh-HK": "未找到合適的 OPC UA 服務端端點",
      "en-US": "No suitable OPC UA server endpoint found"
    },
    "opcua.connect_retry": {
      "zh-CN": "OPC UA 连接已断开，正在等待重连",
      "zh-HK": "OPC UA 連接已中斷，正在等待重新連接",
      "en-US": "OPC UA connection lost; waiting to reconnect"
    },
    "opcua.connect_unknown_auth": {
      "zh-CN": "OPC UA 认证模式未知，已使用匿名模式",
      "zh-HK": "OPC UA 認證模式未知，已使用匿名模式",
      "en-US": "Unknown OPC UA authentication mode; using Anonymous"
    },
    "opcua.connect_validate_failed": {
      "zh-CN": "OPC UA 端点验证失败",
      "zh-HK": "OPC UA 端點驗證失敗",
      "en-US": "OPC UA endpoint validation failed"
    },
    "opcua.device_connected": {
      "zh-CN": "OPC UA 设备已连接",
      "zh-HK": "OPC UA 設備已連接",
      "en-US": "OPC UA device connected"
    },
    "opcua.expression_error": {
      "zh-CN": "OPC UA 转换表达式解析失败",
      "zh-HK": "OPC UA 轉換表達式解析失敗",
      "en-US": "OPC UA conversion expression parse failed"
    },
    "opcua.expression_exec_error": {
      "zh-CN": "OPC UA 转换表达式执行失败",
      "zh-HK": "OPC UA 轉換表達式執行失敗",
      "en-US": "OPC UA conversion expression execution failed"
    },
    "opcua.manual_stop": {
      "zh-CN": "OPC UA 设备已手动停止",
      "zh-HK": "OPC UA 設備已手動停止",
      "en-US": "OPC UA device manually stopped"
    },
    "opcua.nodeid_parse_error": {
      "zh-CN": "OPC UA NodeID 解析失败",
      "zh-HK": "OPC UA NodeID 解析失敗",
      "en-US": "OPC UA NodeID parse failed"
    },
    "opcua.read_failed": {
      "zh-CN": "OPC UA 数据读取失败",
      "zh-HK": "OPC UA 數據讀取失敗",
      "en-US": "OPC UA data read failed"
    },
    "opcua.status_not_ok": {
      "zh-CN": "OPC UA 节点状态异常",
      "zh-HK": "OPC UA 節點狀態異常",
      "en-US": "OPC UA node status is not OK"
    },
    "s7.connect_failed": {
      "zh-CN": "S7 设备连接失败",
      "zh-HK": "S7 設備連接失敗",
      "en-US": "S7 device connection failed"
    },
    "s7.connect_lost": {
      "zh-CN": "S7 设备连接已断开",
      "zh-HK": "S7 設備連接已中斷",
      "en-US": "S7 device connection lost"
    },
    "s7.data_convert_error": {
      "zh-CN": "S7 数据偏移转换失败",
      "zh-HK": "S7 數據偏移轉換失敗",
      "en-US": "S7 data offset conversion failed"
    },
    "s7.device_connected": {
      "zh-CN": "S7 设备已连接",
      "zh-HK": "S7 設備已連接",
      "en-US": "S7 device connected"
    },
    "s7.expression_error": {
      "zh-CN": "S7 转换表达式解析失败",
      "zh-HK": "S7 轉換表達式解析失敗",
      "en-US": "S7 conversion expression parse failed"
    },
    "s7.expression_exec_error": {
      "zh-CN": "S7 转换表达式执行失败",
      "zh-HK": "S7 轉換表達式執行失敗",
      "en-US": "S7 conversion expression execution failed"
    },
    "s7.extra_parse_failed": {
      "zh-CN": "解析 S7 额外数据失败",
      "zh-HK": "解析 S7 額外數據失敗",
      "en-US": "Failed to parse S7 extra data"
    },
    "s7.manual_stop": {
      "zh-CN": "S7 设备已手动停止",
      "zh-HK": "S7 設備已手動停止",
      "en-US": "S7 device manually stopped"
    },
    "s7.panic": {
      "zh-CN": "S7 设备连接发生异常",
      "zh-HK": "S7 設備連接發生異常",
      "en-US": "S7 device connection panic recovered"
    },
    "snmp.auth_unsupported": {
      "zh-CN": "SNMP 认证算法不受支持",
      "zh-HK": "SNMP 認證算法不受支持",
      "en-US": "SNMP authentication algorithm is not supported"
    },
    "snmp.connect_failed": {
      "zh-CN": "SNMP 设备连接失败",
      "zh-HK": "SNMP 設備連接失敗",
      "en-US": "SNMP device connection failed"
    },
    "snmp.connect_timeout": {
      "zh-CN": "SNMP 设备连接超时",
      "zh-HK": "SNMP 設備連接逾時",
      "en-US": "SNMP device connection timed out"
    },
    "snmp.data_read_failed": {
      "zh-CN": "SNMP 数据读取失败",
      "zh-HK": "SNMP 數據讀取失敗",
      "en-US": "SNMP data read failed"
    },
    "snmp.expression_error": {
      "zh-CN": "SNMP 转换表达式解析失败",
      "zh-HK": "SNMP 轉換表達式解析失敗",
      "en-US": "SNMP conversion expression parse failed"
    },
    "snmp.expression_exec_error": {
      "zh-CN": "SNMP 转换表达式执行失败",
      "zh-HK": "SNMP 轉換表達式執行失敗",
      "en-US": "SNMP conversion expression execution failed"
    },
    "snmp.extra_parse_failed": {
      "zh-CN": "解析 SNMP 额外数据失败",
      "zh-HK": "解析 SNMP 額外數據失敗",
      "en-US": "Failed to parse SNMP extra data"
    },
    "snmp.manual_stop": {
      "zh-CN": "SNMP 设备已手动停止",
      "zh-HK": "SNMP 設備已手動停止",
      "en-US": "SNMP device manually stopped"
    },
    "snmp.privacy_unsupported": {
      "zh-CN": "SNMP 隐私算法不受支持",
      "zh-HK": "SNMP 私隱算法不受支持",
      "en-US": "SNMP privacy algorithm is not supported"
    },
    "snmp.security_unsupported": {
      "zh-CN": "SNMP 安全级别不受支持",
      "zh-HK": "SNMP 安全級別不受支持",
      "en-US": "SNMP security level is not supported"
    },
    "snmp.set_auth_unsupported": {
      "zh-CN": "SNMP 写入认证算法不受支持",
      "zh-HK": "SNMP 寫入認證算法不受支持",
      "en-US": "SNMP write authentication algorithm is not supported"
    },
    "snmp.set_extra_parse_failed": {
      "zh-CN": "解析 SNMP 写入额外数据失败",
      "zh-HK": "解析 SNMP 寫入額外數據失敗",
      "en-US": "Failed to parse SNMP write extra data"
    },
    "snmp.set_privacy_unsupported": {
      "zh-CN": "SNMP 写入隐私算法不受支持",
      "zh-HK": "SNMP 寫入私隱算法不受支持",
      "en-US": "SNMP write privacy algorithm is not supported"
    },
    "snmp.set_security_unsupported": {
      "zh-CN": "SNMP 写入安全级别不受支持",
      "zh-HK": "SNMP 寫入安全級別不受支持",
      "en-US": "SNMP write security level is not supported"
    },
    "snmp.version_unsupported": {
      "zh-CN": "SNMP 协议版本不受支持",
      "zh-HK": "SNMP 協議版本不受支持",
      "en-US": "SNMP protocol version is not supported"
    },
    "video.connect_failed": {
      "zh-CN": "视频设备连接失败",
      "zh-HK": "視頻設備連接失敗",
      "en-US": "Video device connection failed"
    },
    "video.connect_lost": {
      "zh-CN": "视频设备连接已断开",
      "zh-HK": "視頻設備連接已中斷",
      "en-US": "Video device connection lost"
    },
    "video.device_connected": {
      "zh-CN": "视频设备已连接",
      "zh-HK": "視頻設備已連接",
      "en-US": "Video device connected"
    },
    "video.manual_stop": {
      "zh-CN": "视频设备已手动停止",
      "zh-HK": "視頻設備已手動停止",
      "en-US": "Video device manually stopped"
    },
    "video.no_keyframe": {
      "zh-CN": "视频流无关键帧",
      "zh-HK": "視頻流無關鍵幀",
      "en-US": "Video stream has no keyframe"
    },
    "video.no_video_stream": {
      "zh-CN": "视频设备无视频流",
      "zh-HK": "視頻設備無視頻流",
      "en-US": "Video device has no video stream"
    },
    "video.rtsp_connect_failed": {
      "zh-CN": "RTSP 连接失败",
      "zh-HK": "RTSP 連接失敗",
      "en-US": "RTSP connection failed"
    },
    "video.rtsp_stream_stopped": {
      "zh-CN": "RTSP 视频流已中断",
      "zh-HK": "RTSP 視頻流已中斷",
      "en-US": "RTSP stream stopped"
    },
    "video.write_packet_failed": {
      "zh-CN": "视频数据包写入失败",
      "zh-HK": "視頻數據包寫入失敗",
      "en-US": "Video packet write failed"
    }
  }
};