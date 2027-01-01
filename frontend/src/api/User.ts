// any-boundary: restored decompiled module surface
// API —— user 业务域（原始 PascalCase 路由契约）
import request from "@/utils/Request";
export function userLogin(payloadData?: any) {
  return request({
    url: "/login",
    method: "post",
    data: payloadData
  });
}
export function userRoutes() {
  return request({
    url: "/routes",
    method: "get"
  });
}
export function getUserInfo() {
  return request({
    url: "/GetUserInfo",
    method: "get"
  });
}
export function setUserInfo(payloadDataSecondary?: any) {
  return request({
    url: "/SetUserInfo",
    method: "post",
    data: payloadDataSecondary
  });
}
export function setUserPassword(payloadDataTertiary?: any) {
  return request({
    url: "/SetUserPassword",
    method: "post",
    data: payloadDataTertiary
  });
}
export function systemUserList(requestParams?: any) {
  return request({
    url: "/SystemUserList",
    method: "get",
    params: requestParams
  });
}
export function systemUserAdd(payloadDataQuaternary?: any) {
  return request({
    url: "/SystemUserAdd",
    method: "post",
    data: payloadDataQuaternary
  });
}
export function systemUserDel(payloadDataQuinary?: any) {
  return request({
    url: "/SystemUserDel",
    method: "post",
    data: payloadDataQuinary
  });
}
export function uploadAvatar(payloadDataSenary?: any) {
  return request({
    url: "/uploadUserAvatar",
    method: "post",
    data: payloadDataSenary
  });
}
export function getAccessTokenList(requestParamsSecondary?: any) {
  return request({
    url: "/GetAccessTokenList",
    method: "get",
    params: requestParamsSecondary
  });
}
export function createAccessToken(payloadDataSeptenary?: any) {
  return request({
    url: "/CreateAccessToken",
    method: "post",
    data: payloadDataSeptenary
  });
}
export function delAccessToken(payloadDataOctonary?: any) {
  return request({
    url: "/DelAccessToken",
    method: "post",
    data: payloadDataOctonary
  });
}
export function projectMenuGet(requestParamsTertiary?: any) {
  return request({
    url: "/ProjectMenuGet",
    method: "get",
    params: requestParamsTertiary
  });
}
export function projectMenuGetPool() {
  return request({
    url: "/ProjectMenuGetPool",
    method: "get"
  });
}
export function projectMenuSave(payloadDataNonary?: any) {
  return request({
    url: "/ProjectMenuSave",
    method: "post",
    data: payloadDataNonary
  });
}
