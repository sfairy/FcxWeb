// API —— snmp 业务域（对应控制器 snmp）
import request from "@/utils/request"

// snmp 相关接口
export function snmpList(params) { return request({ url: "/v1/snmp/list", method: "get", params }) }
export function snmpAdd(data) { return request({ url: "/v1/snmp/add", method: "post", data }) }
export function snmpDel(params) { return request({ url: "/v1/snmp/del", method: "delete", params }) }

