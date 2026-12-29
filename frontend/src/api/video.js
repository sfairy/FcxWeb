// API —— video 业务域（对应控制器 video, gb28181）
import request from "@/utils/request"

// video 相关接口
export function videoList(params) { return request({ url: "/v1/video/list", method: "get", params }) }
export function videoAdd(data) { return request({ url: "/v1/video/add", method: "post", data }) }
export function videoDel(params) { return request({ url: "/v1/video/del", method: "delete", params }) }

// gb28181 相关接口
export function gb28181List(params) { return request({ url: "/v1/gb28181/list", method: "get", params }) }
export function gb28181Add(data) { return request({ url: "/v1/gb28181/add", method: "post", data }) }
export function gb28181Del(params) { return request({ url: "/v1/gb28181/del", method: "delete", params }) }

