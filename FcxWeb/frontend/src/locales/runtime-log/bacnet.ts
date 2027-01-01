// Runtime log localization messages: bacnet domain.

export const messages: Record<string, ReturnType<typeof JSON.parse>> = {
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
  }
};
