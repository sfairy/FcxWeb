// API —— opcua 业务域（对应控制器 opcua）
import request from "@/utils/request"

// opcua 相关接口
export function opcuaList(params) { return request({ url: "/v1/opcua/list", method: "get", params }) }
export function opcuaAdd(data) { return request({ url: "/v1/opcua/add", method: "post", data }) }
export function opcuaDel(params) { return request({ url: "/v1/opcua/del", method: "delete", params }) }

