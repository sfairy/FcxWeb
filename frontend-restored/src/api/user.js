// API —— user 业务域（对应控制器 user）
import request from "@/utils/request"

// user 相关接口
export function userList(params) { return request({ url: "/v1/user/list", method: "get", params }) }
export function userAdd(data) { return request({ url: "/v1/user/add", method: "post", data }) }
export function userDel(params) { return request({ url: "/v1/user/del", method: "delete", params }) }

