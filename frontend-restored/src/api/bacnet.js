// API —— bacnet 业务域（对应控制器 bacnet）
import request from "@/utils/request"

// bacnet 相关接口
export function bacnetList(params) { return request({ url: "/v1/bacnet/list", method: "get", params }) }
export function bacnetAdd(data) { return request({ url: "/v1/bacnet/add", method: "post", data }) }
export function bacnetDel(params) { return request({ url: "/v1/bacnet/del", method: "delete", params }) }

