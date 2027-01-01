// 按业务域拆分为同包多文件，保持全部对外符号与行为不变。
// Package models —— ISMServer 逆向还原。
// 本文件还原各工业协议设备的「数据模型 / 节点（点表）/ 数据类型 / 认证」CRUD 族，
// 依据 legacy/analysis/symbols.json（pclntab 符号名；函数名与包名二进制确证）。
//
// 实现要点：
//   - 用泛型 + protoPointCfg 协议元数据表统一各协议的点位增删改查，避免上百份重复；
//   - 各协议真实语义（Modbus 寄存器/功能码/字节序、IEC104 ASDU、IEC61850 LD/LN/DO、
//     国标 CN/COD/R 数据项、BACnet Object/Instance、OPC UA NodeId 命名空间、
//     Fins/EthernetIP/COMLI/SimS7 字位寻址与占用字数）由描述符与专用辅助函数体现；
//   - 设备与分区（zone）相关写入统一走 GORM 事务，保证 devices_model /
//     monitor_list / device_real_data 多表一致。
package models
