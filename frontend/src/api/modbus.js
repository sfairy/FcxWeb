// API —— modbus 业务域（对应控制器 modbus）
import request from "@/utils/request"

// modbus 相关接口
export function modbusList(params) { return request({ url: "/v1/modbus/list", method: "get", params }) }
export function modbusAdd(data) { return request({ url: "/v1/modbus/add", method: "post", data }) }
export function modbusDel(params) { return request({ url: "/v1/modbus/del", method: "delete", params }) }

