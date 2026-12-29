// API —— fins 业务域（对应控制器 fins）
import request from "@/utils/request"

// fins 相关接口
export function finsList(params) { return request({ url: "/v1/fins/list", method: "get", params }) }
export function finsAdd(data) { return request({ url: "/v1/fins/add", method: "post", data }) }
export function finsDel(params) { return request({ url: "/v1/fins/del", method: "delete", params }) }

