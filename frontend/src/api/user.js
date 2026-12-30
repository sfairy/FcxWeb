// API —— user 业务域（原始 PascalCase 路由契约）
import request from "@/utils/request"

export function userLogin(data) {
  return request({ url: "/login", method: "post", data })
}
export function userRoutes() {
  return request({ url: "/routes", method: "get" })
}
export function getUserInfo() {
  return request({ url: "/GetUserInfo", method: "get" })
}
export function setUserInfo(data) {
  return request({ url: "/SetUserInfo", method: "post", data })
}
export function setUserPassword(data) {
  return request({ url: "/SetUserPassword", method: "post", data })
}
export function systemUserList(params) {
  return request({ url: "/SystemUserList", method: "get", params })
}
export function systemUserAdd(data) {
  return request({ url: "/SystemUserAdd", method: "post", data })
}
export function systemUserDel(data) {
  return request({ url: "/SystemUserDel", method: "post", data })
}
export function uploadAvatar(data) {
  return request({ url: "/uploadUserAvatar", method: "post", data })
}
export function getAccessTokenList(params) {
  return request({ url: "/GetAccessTokenList", method: "get", params })
}
export function createAccessToken(data) {
  return request({ url: "/CreateAccessToken", method: "post", data })
}
export function delAccessToken(data) {
  return request({ url: "/DelAccessToken", method: "post", data })
}
export function projectMenuGet(params) {
  return request({ url: "/ProjectMenuGet", method: "get", params })
}
export function projectMenuGetPool() {
  return request({ url: "/ProjectMenuGetPool", method: "get" })
}
export function projectMenuSave(data) {
  return request({ url: "/ProjectMenuSave", method: "post", data })
}
