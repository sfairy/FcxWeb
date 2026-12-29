// API —— project 业务域（对应控制器 project）
import request from "@/utils/request"

// project 相关接口
export function projectList(params) { return request({ url: "/v1/project/list", method: "get", params }) }
export function projectAdd(data) { return request({ url: "/v1/project/add", method: "post", data }) }
export function projectDel(params) { return request({ url: "/v1/project/del", method: "delete", params }) }

