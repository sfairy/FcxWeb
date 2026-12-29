// API —— flow 业务域（对应控制器 flow）
import request from "@/utils/request"

// flow 相关接口
export function flowList(params) { return request({ url: "/v1/flow/list", method: "get", params }) }
export function flowAdd(data) { return request({ url: "/v1/flow/add", method: "post", data }) }
export function flowDel(params) { return request({ url: "/v1/flow/del", method: "delete", params }) }

