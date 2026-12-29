// API —— mqtt 业务域（对应控制器 mqtt）
import request from "@/utils/request"

// mqtt 相关接口
export function mqttList(params) { return request({ url: "/v1/mqtt/list", method: "get", params }) }
export function mqttAdd(data) { return request({ url: "/v1/mqtt/add", method: "post", data }) }
export function mqttDel(params) { return request({ url: "/v1/mqtt/del", method: "delete", params }) }

