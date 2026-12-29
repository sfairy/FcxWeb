// API —— ethernetip 业务域（对应控制器 ethernetip）
import request from "@/utils/request"

// ethernetip 相关接口
export function ethernetipList(params) { return request({ url: "/v1/ethernetip/list", method: "get", params }) }
export function ethernetipAdd(data) { return request({ url: "/v1/ethernetip/add", method: "post", data }) }
export function ethernetipDel(params) { return request({ url: "/v1/ethernetip/del", method: "delete", params }) }

