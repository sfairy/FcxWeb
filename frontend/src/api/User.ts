// API —— user 业务域（原始 PascalCase 路由契约）
import type { DynamicValue } from "@/types/dynamic";
import request from "@/api/services/Request";
export function userLogin(payloadData?: DynamicValue) {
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
export function setUserInfo(payloadDataSecondary?: DynamicValue) {
  return request({
    url: "/SetUserInfo",
    method: "post",
    data: payloadDataSecondary
  });
}
export function setUserPassword(payloadDataTertiary?: DynamicValue) {
  return request({
    url: "/SetUserPassword",
    method: "post",
    data: payloadDataTertiary
  });
}
export function systemUserList(requestParams?: DynamicValue) {
  return request({
    url: "/SystemUserList",
    method: "get",
    params: requestParams
  });
}
export function systemUserAdd(payloadDataQuaternary?: DynamicValue) {
  return request({
    url: "/SystemUserAdd",
    method: "post",
    data: payloadDataQuaternary
  });
}
export function systemUserDel(payloadDataQuinary?: DynamicValue) {
  return request({
    url: "/SystemUserDel",
    method: "post",
    data: payloadDataQuinary
  });
}
export function uploadAvatar(payloadDataSenary?: DynamicValue) {
  return request({
    url: "/uploadUserAvatar",
    method: "post",
    data: payloadDataSenary
  });
}
export function getAccessTokenList(requestParamsSecondary?: DynamicValue) {
  return request({
    url: "/GetAccessTokenList",
    method: "get",
    params: requestParamsSecondary
  });
}
export function createAccessToken(payloadDataSeptenary?: DynamicValue) {
  return request({
    url: "/CreateAccessToken",
    method: "post",
    data: payloadDataSeptenary
  });
}
export function delAccessToken(payloadDataOctonary?: DynamicValue) {
  return request({
    url: "/DelAccessToken",
    method: "post",
    data: payloadDataOctonary
  });
}
export function projectMenuGet(requestParamsTertiary?: DynamicValue) {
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
export function projectMenuSave(payloadDataNonary?: DynamicValue) {
  return request({
    url: "/ProjectMenuSave",
    method: "post",
    data: payloadDataNonary
  });
}