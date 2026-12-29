// API —— sl651 业务域（对应控制器 sl651）
import request from "@/utils/request"

// sl651 相关接口
export function sl651List(params) { return request({ url: "/v1/sl651/list", method: "get", params }) }
export function sl651Add(data) { return request({ url: "/v1/sl651/add", method: "post", data }) }
export function sl651Del(params) { return request({ url: "/v1/sl651/del", method: "delete", params }) }

