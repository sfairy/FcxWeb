# 批次 E：协议模块（62 个视图）

- 范围：Modbus/SNMP/S7/FINS/EthernetIP/OPCUA/MQTT/IEC104/IEC61850/BACnet/DLT645/CJT188/SL651/COMLI/HJ212/GB28181 相关模型、详情、点位/节点、网络与数据接口视图
- 状态：aligned
- 核对项：`TreeNode value invalidate` 由 `MonitorApi.normalizeMonitorTree` 修复；协议详情页增加 `isSuccessCode` 校验避免 `configUid` 异常；`SnmpDetail` 的 `mibs` 空值兜底；`ModbusRegister` 表格筛选下拉迁移为 `customFilterDropdown`。
