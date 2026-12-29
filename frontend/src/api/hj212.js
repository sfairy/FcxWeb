// API —— hj212 业务域（对应控制器 hj212）
import request from "@/utils/request"

// hj212 相关接口
export function hj212List(params) { return request({ url: "/v1/hj212/list", method: "get", params }) }
export function hj212Add(data) { return request({ url: "/v1/hj212/add", method: "post", data }) }
export function hj212Del(params) { return request({ url: "/v1/hj212/del", method: "delete", params }) }

