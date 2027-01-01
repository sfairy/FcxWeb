// Package models —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（fcxweb.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// DevicesModel 对应表 devices_model
type DevicesModel struct {
	ID                       uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt                time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt                time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt                gorm.DeletedAt `gorm:"index"`
	Name                     string         `gorm:"column:name;type:varchar;not null"`
	Described                string         `gorm:"column:described;type:varchar;not null"`
	Uuid                     string         `gorm:"column:uuid;type:varchar;not null"`
	Type                     int            `gorm:"column:type;type:integer;default:1"`
	GatherNumber             int            `gorm:"column:gather_number;type:integer;not null;default:30"`
	ProjectUuid              string         `gorm:"column:project_uuid;type:varchar;not null"`
	ConfigurationUid         string         `gorm:"column:configuration_uid;type:varchar"`
	PageUuid                 string         `gorm:"column:page_uuid;type:varchar"`
	Version                  int            `gorm:"column:version;type:integer;default:2"`
	Port                     int            `gorm:"column:port;type:integer;default:161"`
	Writecomm                string         `gorm:"column:writecomm;type:varchar"`
	Readcomm                 string         `gorm:"column:readcomm;type:varchar"`
	SnmpUserName             string         `gorm:"column:snmp_user_name;type:varchar"`
	SnmpSecurityLevel        int            `gorm:"column:snmp_security_level;type:integer"`
	SnmpAuthAlgorithm        int            `gorm:"column:snmp_auth_algorithm;type:integer"`
	SnmpUserPassword         string         `gorm:"column:snmp_user_password;type:varchar"`
	SnmpPrivacyAlgorithm     int            `gorm:"column:snmp_privacy_algorithm;type:integer"`
	SnmpPrivacyPassword      string         `gorm:"column:snmp_privacy_password;type:varchar"`
	ModbusConnectType        string         `gorm:"column:modbus_connect_type;type:varchar;not null;default:"`
	ModbusConnectMode        string         `gorm:"column:modbus_connect_mode;type:varchar;not null;default:"`
	ModbusConnectComName     string         `gorm:"column:modbus_connect_com_name;type:varchar"`
	ModbusSerialBaud         int            `gorm:"column:modbus_serial_baud;type:integer;default:9600"`
	ModbusSerialBits         int            `gorm:"column:modbus_serial_bits;type:integer"`
	ModbusSerialParity       string         `gorm:"column:modbus_serial_parity;type:varchar"`
	ModbusSerialStopBits     string         `gorm:"column:modbus_serial_stop_bits;type:varchar"`
	ModbusSerialFlow         string         `gorm:"column:modbus_serial_flow;type:varchar"`
	Timeout                  int            `gorm:"column:timeout;type:integer"`
	DataFormat               string         `gorm:"column:data_format;type:varchar"`
	ModbusTcpClientIpaddress string         `gorm:"column:modbus_tcp_client_ipaddress;type:varchar"`
	OpcuaConnectType         int            `gorm:"column:opcua_connect_type;type:integer;not null;default:1"`
	OpcuaSecurityPolicies    int            `gorm:"column:opcua_security_policies;type:integer;default:1"`
	OpcuaSecurityModes       int            `gorm:"column:opcua_security_modes;type:integer;not null;default:1"`
	OpcuaAuthModes           int            `gorm:"column:opcua_auth_modes;type:integer;not null;default:1"`
	OpcuaTlsPolicies         int            `gorm:"column:opcua_tls_policies;type:integer;default:0"`
	OpcuaConnectUserName     string         `gorm:"column:opcua_connect_user_name;type:varchar"`
	OpcuaConnectPassword     string         `gorm:"column:opcua_connect_password;type:varchar"`
	OpcuaCertificatePath     string         `gorm:"column:opcua_certificate_path;type:varchar"`
	OpcuaPrivateKeyPath      string         `gorm:"column:opcua_private_key_path;type:varchar"`
	Dlt645ConnectMode        string         `gorm:"column:dlt645_connect_mode;type:varchar;not null;default:"`
	Dlt645SerialParity       string         `gorm:"column:dlt645_serial_parity;type:varchar"`
	Dlt645ConnectType        string         `gorm:"column:dlt645_connect_type;type:varchar;not null;default:"`
	Dlt645TcpClientIpaddress string         `gorm:"column:dlt645_tcp_client_ipaddress;type:varchar"`
	Dlt645SerialFlow         string         `gorm:"column:dlt645_serial_flow;type:varchar"`
	Dlt645DataFormat         string         `gorm:"column:dlt645_data_format;type:varchar"`
	Dlt645ConnectComName     string         `gorm:"column:dlt645_connect_com_name;type:varchar"`
	Dlt645Timeout            int            `gorm:"column:dlt645_timeout;type:integer"`
	Dlt645SerialStopBits     string         `gorm:"column:dlt645_serial_stop_bits;type:varchar"`
	Dlt645SerialBaud         int            `gorm:"column:dlt645_serial_baud;type:integer;default:9600"`
	Dlt645SerialBits         int            `gorm:"column:dlt645_serial_bits;type:integer"`
	MqttSetDataFormat        string         `gorm:"column:mqtt_set_data_format;type:text"`
	Hj212ConnectType         string         `gorm:"column:hj212_connect_type;type:text"`
	Cjt188ConnectType        string         `gorm:"column:cjt188_connect_type;type:varchar;not null;default:"`
	Cjt188ConnectMode        string         `gorm:"column:cjt188_connect_mode;type:varchar;not null;default:"`
	Cjt188ConnectComName     string         `gorm:"column:cjt188_connect_com_name;type:varchar"`
	Cjt188SerialBaud         int            `gorm:"column:cjt188_serial_baud;type:integer;default:9600"`
	Cjt188SerialBits         int            `gorm:"column:cjt188_serial_bits;type:integer"`
	Cjt188SerialParity       string         `gorm:"column:cjt188_serial_parity;type:varchar"`
	Cjt188SerialStopBits     string         `gorm:"column:cjt188_serial_stop_bits;type:varchar"`
	Cjt188SerialFlow         string         `gorm:"column:cjt188_serial_flow;type:varchar"`
	Cjt188Timeout            int            `gorm:"column:cjt188_timeout;type:integer"`
	Cjt188DataFormat         string         `gorm:"column:cjt188_data_format;type:varchar"`
	Cjt188TcpClientIpaddress string         `gorm:"column:cjt188_tcp_client_ipaddress;type:varchar"`
	Sl651Mode                string         `gorm:"column:sl651_mode;type:varchar;default:M2"`
}

// TableName 返回表名
func (DevicesModel) TableName() string {
	return "devices_model"
}

// DevicesSupportList 对应表 devices_support_list
type DevicesSupportList struct {
	ID        uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt gorm.DeletedAt `gorm:"index"`
	Name      string         `gorm:"column:name;type:varchar;not null"`
	Described string         `gorm:"column:described;type:varchar;not null"`
	Type      int            `gorm:"column:type;type:integer;default:1"`
}

// TableName 返回表名
func (DevicesSupportList) TableName() string {
	return "devices_support_list"
}
