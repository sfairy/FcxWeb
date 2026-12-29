// API —— dlt645 业务域（对应控制器 dlt645）
import request from "@/utils/request"

// dlt645 相关接口
export function dlt645List(params) { return request({ url: "/v1/dlt645/list", method: "get", params }) }
export function dlt645Add(data) { return request({ url: "/v1/dlt645/add", method: "post", data }) }
export function dlt645Del(params) { return request({ url: "/v1/dlt645/del", method: "delete", params }) }

