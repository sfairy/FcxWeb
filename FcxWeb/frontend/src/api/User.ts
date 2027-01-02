// API —— user 业务域（原始 PascalCase 路由契约）
import type { DynamicValue } from "@/types/dynamic";
import request from "@/api/client";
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
export function setUserInfo(payloadData?: DynamicValue) {
  return request({
    url: "/SetUserInfo",
    method: "post",
    data: payloadData
  });
}
export function setUserPassword(payloadData?: DynamicValue) {
  return request({
    url: "/SetUserPassword",
    method: "post",
    data: payloadData
  });
}
export function systemUserList(requestParams?: DynamicValue) {
  return request({
    url: "/SystemUserList",
    method: "get",
    params: requestParams
  });
}
export function systemUserAdd(payloadData?: DynamicValue) {
  return request({
    url: "/SystemUserAdd",
    method: "post",
    data: payloadData
  });
}
export function systemUserDel(payloadData?: DynamicValue) {
  return request({
    url: "/SystemUserDel",
    method: "post",
    data: payloadData
  });
}
export function uploadAvatar(payloadData?: DynamicValue) {
  return request({
    url: "/uploadUserAvatar",
    method: "post",
    data: payloadData
  });
}
export function getAccessTokenList(requestParams?: DynamicValue) {
  return request({
    url: "/GetAccessTokenList",
    method: "get",
    params: requestParams
  });
}
export function createAccessToken(payloadData?: DynamicValue) {
  return request({
    url: "/CreateAccessToken",
    method: "post",
    data: payloadData
  });
}
export function delAccessToken(payloadData?: DynamicValue) {
  return request({
    url: "/DelAccessToken",
    method: "post",
    data: payloadData
  });
}
export function projectMenuGet(requestParams?: DynamicValue) {
  return request({
    url: "/ProjectMenuGet",
    method: "get",
    params: requestParams
  });
}
export function projectMenuGetPool() {
  return request({
    url: "/ProjectMenuGetPool",
    method: "get"
  });
}
export function projectMenuSave(payloadData?: DynamicValue) {
  return request({
    url: "/ProjectMenuSave",
    method: "post",
    data: payloadData
  });
}
export function userLogout() {
  return request({
    url: "/logout",
    method: "post"
  });
}
