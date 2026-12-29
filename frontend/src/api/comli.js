// API —— comli 业务域（对应控制器 comli）
import request from "@/utils/request"

// comli 相关接口
export function comliList(params) { return request({ url: "/v1/comli/list", method: "get", params }) }
export function comliAdd(data) { return request({ url: "/v1/comli/add", method: "post", data }) }
export function comliDel(params) { return request({ url: "/v1/comli/del", method: "delete", params }) }

