// API —— alarm 业务域（对应控制器 alarm, alarmNotice）
import request from "@/utils/request"

// alarm 相关接口
export function alarmList(params) { return request({ url: "/v1/alarm/list", method: "get", params }) }
export function alarmAdd(data) { return request({ url: "/v1/alarm/add", method: "post", data }) }
export function alarmDel(params) { return request({ url: "/v1/alarm/del", method: "delete", params }) }

// alarmNotice 相关接口
export function alarmNoticeList(params) { return request({ url: "/v1/alarmNotice/list", method: "get", params }) }
export function alarmNoticeAdd(data) { return request({ url: "/v1/alarmNotice/add", method: "post", data }) }
export function alarmNoticeDel(params) { return request({ url: "/v1/alarmNotice/del", method: "delete", params }) }

