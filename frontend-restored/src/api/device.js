// API —— device 业务域（对应控制器 deviceLibrary, display, virtualDevice）
import request from "@/utils/request"

// deviceLibrary 相关接口
export function deviceLibraryList(params) { return request({ url: "/v1/deviceLibrary/list", method: "get", params }) }
export function deviceLibraryAdd(data) { return request({ url: "/v1/deviceLibrary/add", method: "post", data }) }
export function deviceLibraryDel(params) { return request({ url: "/v1/deviceLibrary/del", method: "delete", params }) }

// display 相关接口
export function displayList(params) { return request({ url: "/v1/display/list", method: "get", params }) }
export function displayAdd(data) { return request({ url: "/v1/display/add", method: "post", data }) }
export function displayDel(params) { return request({ url: "/v1/display/del", method: "delete", params }) }

// virtualDevice 相关接口
export function virtualDeviceList(params) { return request({ url: "/v1/virtualDevice/list", method: "get", params }) }
export function virtualDeviceAdd(data) { return request({ url: "/v1/virtualDevice/add", method: "post", data }) }
export function virtualDeviceDel(params) { return request({ url: "/v1/virtualDevice/del", method: "delete", params }) }

