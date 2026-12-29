// API —— ai 业务域（对应控制器 ai）
import request from "@/utils/request"

// ai 相关接口
export function aiList(params) { return request({ url: "/v1/ai/list", method: "get", params }) }
export function aiAdd(data) { return request({ url: "/v1/ai/add", method: "post", data }) }
export function aiDel(params) { return request({ url: "/v1/ai/del", method: "delete", params }) }

