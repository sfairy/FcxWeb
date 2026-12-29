// API —— maintenance 业务域（对应控制器 maintenance）
import request from "@/utils/request"

// maintenance 相关接口
export function maintenanceList(params) { return request({ url: "/v1/maintenance/list", method: "get", params }) }
export function maintenanceAdd(data) { return request({ url: "/v1/maintenance/add", method: "post", data }) }
export function maintenanceDel(params) { return request({ url: "/v1/maintenance/del", method: "delete", params }) }

