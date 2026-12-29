// API —— redundancy 业务域（对应控制器 redundancy）
import request from "@/utils/request"

// redundancy 相关接口
export function redundancyList(params) { return request({ url: "/v1/redundancy/list", method: "get", params }) }
export function redundancyAdd(data) { return request({ url: "/v1/redundancy/add", method: "post", data }) }
export function redundancyDel(params) { return request({ url: "/v1/redundancy/del", method: "delete", params }) }

