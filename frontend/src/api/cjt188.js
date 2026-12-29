// API —— cjt188 业务域（对应控制器 cjt188）
import request from "@/utils/request"

// cjt188 相关接口
export function cjt188List(params) { return request({ url: "/v1/cjt188/list", method: "get", params }) }
export function cjt188Add(data) { return request({ url: "/v1/cjt188/add", method: "post", data }) }
export function cjt188Del(params) { return request({ url: "/v1/cjt188/del", method: "delete", params }) }

