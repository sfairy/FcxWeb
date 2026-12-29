// API —— iec61850 业务域（对应控制器 iec61850）
import request from "@/utils/request"

// iec61850 相关接口
export function iec61850List(params) { return request({ url: "/v1/iec61850/list", method: "get", params }) }
export function iec61850Add(data) { return request({ url: "/v1/iec61850/add", method: "post", data }) }
export function iec61850Del(params) { return request({ url: "/v1/iec61850/del", method: "delete", params }) }

