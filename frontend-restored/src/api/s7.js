// API —— s7 业务域（对应控制器 simS7）
import request from "@/utils/request"

// simS7 相关接口
export function simS7List(params) { return request({ url: "/v1/simS7/list", method: "get", params }) }
export function simS7Add(data) { return request({ url: "/v1/simS7/add", method: "post", data }) }
export function simS7Del(params) { return request({ url: "/v1/simS7/del", method: "delete", params }) }

