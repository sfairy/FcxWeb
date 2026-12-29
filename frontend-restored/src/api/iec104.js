// API —— iec104 业务域（对应控制器 iec104）
import request from "@/utils/request"

// iec104 相关接口
export function iec104List(params) { return request({ url: "/v1/iec104/list", method: "get", params }) }
export function iec104Add(data) { return request({ url: "/v1/iec104/add", method: "post", data }) }
export function iec104Del(params) { return request({ url: "/v1/iec104/del", method: "delete", params }) }

