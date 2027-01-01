// Runtime log localization messages: device domain.

export const messages: Record<string, ReturnType<typeof JSON.parse>> = {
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
  }
};
