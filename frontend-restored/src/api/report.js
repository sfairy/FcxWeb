// API —— report 业务域（对应控制器 report, sqlReportTemplete, customReport）
import request from "@/utils/request"

// report 相关接口
export function reportList(params) { return request({ url: "/v1/report/list", method: "get", params }) }
export function reportAdd(data) { return request({ url: "/v1/report/add", method: "post", data }) }
export function reportDel(params) { return request({ url: "/v1/report/del", method: "delete", params }) }

// sqlReportTemplete 相关接口
export function sqlReportTempleteList(params) { return request({ url: "/v1/sqlReportTemplete/list", method: "get", params }) }
export function sqlReportTempleteAdd(data) { return request({ url: "/v1/sqlReportTemplete/add", method: "post", data }) }
export function sqlReportTempleteDel(params) { return request({ url: "/v1/sqlReportTemplete/del", method: "delete", params }) }

// customReport 相关接口
export function customReportList(params) { return request({ url: "/v1/customReport/list", method: "get", params }) }
export function customReportAdd(data) { return request({ url: "/v1/customReport/add", method: "post", data }) }
export function customReportDel(params) { return request({ url: "/v1/customReport/del", method: "delete", params }) }

