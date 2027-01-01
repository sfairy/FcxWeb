// Recovered webpack module 93d6 from original app bundle.
import type { DynamicValue } from "@/types/dynamic";
import * as request from "@/api/client";
import * as ROUTES from "@/constants/Routes";
function getUserInfo() {
  return request.request(ROUTES.GETUSERINFO, request.httpMethods.POST);
}
export { getUserInfo };
function setUserInfo(payloadData?: DynamicValue) {
  return request.request(ROUTES.SETUSERINFO, request.httpMethods.POST, payloadData);
}
export { setUserInfo };
function setUserPassword(payloadData?: DynamicValue) {
  return request.request(ROUTES.SETUSERPASSWORD, request.httpMethods.POST, payloadData);
}
export { setUserPassword };
function systemUserAdd(payloadData?: DynamicValue) {
  return request.request(ROUTES.SYSTEMUSERADD, request.httpMethods.POST, payloadData);
}
export { systemUserAdd };
function systemUserDel(payloadData?: DynamicValue) {
  return request.request(ROUTES.SYSTEMUSERDEL, request.httpMethods.POST, payloadData);
}
export { systemUserDel };
function systemUserList() {
  return request.request(ROUTES.SYSTEMUSERLIST, request.httpMethods.POST);
}
export { systemUserList };
function systemUserDeviceBinding(payloadData?: DynamicValue) {
  return request.request(ROUTES.SYSTEMUSERDEVICEBINDING, request.httpMethods.POST, payloadData);
}
export { systemUserDeviceBinding };
function systemDisplayUserList() {
  return request.request(ROUTES.SYSTEMDISPLAYUSERLIST, request.httpMethods.POST);
}
export { systemDisplayUserList };
function getAccessTokenList(payloadData?: DynamicValue) {
  return request.request(ROUTES.GETTOKENLIST, request.httpMethods.POST, payloadData);
}
export { getAccessTokenList };
function createAccessToken(payloadData?: DynamicValue) {
  return request.request(ROUTES.CREATETOKENLIST, request.httpMethods.POST, payloadData);
}
export { createAccessToken };
function delAccessToken(payloadData?: DynamicValue) {
  return request.request(ROUTES.DELTOKENLIST, request.httpMethods.POST, payloadData);
}
export { delAccessToken };
function userUnlock(payloadData?: DynamicValue) {
  return request.request(ROUTES.USERUNLOCK, request.httpMethods.POST, payloadData);
}
export { userUnlock };
function login(Username?: DynamicValue, password?: DynamicValue, appid?: DynamicValue) {
  return request.request(ROUTES.LOGIN, request.httpMethods.POST, {
    Username,
    password,
    appid: appid || ""
  });
}
export { login };
function logout() {
  localStorage.removeItem("admin.routes");
  localStorage.removeItem("admin.permissions");
  localStorage.removeItem("admin.roles");
  localStorage.removeItem("admin.user");
  localStorage.removeItem("phoneUser");
  localStorage.removeItem("phonePassword");
  localStorage.removeItem("autologin");
  localStorage.removeItem("User");
  localStorage.removeItem("Password");
  request.clearAuthTokens();
}
export { logout };
export default {
  login,
  logout,
  getUserInfo,
  setUserInfo,
  setUserPassword,
  systemUserAdd,
  systemUserDel,
  systemUserList,
  systemUserDeviceBinding,
  systemDisplayUserList,
  getAccessTokenList,
  createAccessToken,
  delAccessToken,
  userUnlock
};