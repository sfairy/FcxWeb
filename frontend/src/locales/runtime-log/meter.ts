// Runtime log localization messages: meter domain.

export const messages: Record<string, ReturnType<typeof JSON.parse>> = {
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
  }
};
