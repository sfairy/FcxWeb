// API —— system 业务域（对应控制器 system, dbOpt, journal, staticData）
import request from "@/utils/request"

// system 相关接口
export function systemList(params) { return request({ url: "/v1/system/list", method: "get", params }) }
export function systemAdd(data) { return request({ url: "/v1/system/add", method: "post", data }) }
export function systemDel(params) { return request({ url: "/v1/system/del", method: "delete", params }) }

// dbOpt 相关接口
export function dbOptList(params) { return request({ url: "/v1/dbOpt/list", method: "get", params }) }
export function dbOptAdd(data) { return request({ url: "/v1/dbOpt/add", method: "post", data }) }
export function dbOptDel(params) { return request({ url: "/v1/dbOpt/del", method: "delete", params }) }

// journal 相关接口
export function journalList(params) { return request({ url: "/v1/journal/list", method: "get", params }) }
export function journalAdd(data) { return request({ url: "/v1/journal/add", method: "post", data }) }
export function journalDel(params) { return request({ url: "/v1/journal/del", method: "delete", params }) }

// staticData 相关接口
export function staticDataList(params) { return request({ url: "/v1/staticData/list", method: "get", params }) }
export function staticDataAdd(data) { return request({ url: "/v1/staticData/add", method: "post", data }) }
export function staticDataDel(params) { return request({ url: "/v1/staticData/del", method: "delete", params }) }

