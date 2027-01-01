// Recovered webpack module 93d6 from original app bundle.
import type { DynamicValue } from "@/types/dynamic";
import * as request from "@/api/services/Request";
import * as ROUTES from "@/constants/Routes";
function getUserInfo(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GETUSERINFO, request.httpMethods.POST);
}
export { getUserInfo };
function setUserInfo(payloadData?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SETUSERINFO, request.httpMethods.POST, payloadData);
}
export { setUserInfo };
function setUserPassword(payloadDataSecondary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SETUSERPASSWORD, request.httpMethods.POST, payloadDataSecondary);
}
export { setUserPassword };
function systemUserAdd(payloadDataTertiary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SYSTEMUSERADD, request.httpMethods.POST, payloadDataTertiary);
}
export { systemUserAdd };
function systemUserDel(payloadDataQuaternary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SYSTEMUSERDEL, request.httpMethods.POST, payloadDataQuaternary);
}
export { systemUserDel };
function systemUserList(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SYSTEMUSERLIST, request.httpMethods.POST);
}
export { systemUserList };
function systemUserDeviceBinding(payloadDataQuinary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SYSTEMUSERDEVICEBINDING, request.httpMethods.POST, payloadDataQuinary);
}
export { systemUserDeviceBinding };
function systemDisplayUserList(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SYSTEMDISPLAYUSERLIST, request.httpMethods.POST);
}
export { systemDisplayUserList };
function getAccessTokenList(payloadDataSenary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GETTOKENLIST, request.httpMethods.POST, payloadDataSenary);
}
export { getAccessTokenList };
function createAccessToken(payloadDataSeptenary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.CREATETOKENLIST, request.httpMethods.POST, payloadDataSeptenary);
}
export { createAccessToken };
function delAccessToken(payloadDataOctonary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.DELTOKENLIST, request.httpMethods.POST, payloadDataOctonary);
}
export { delAccessToken };
function userUnlock(payloadDataNonary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.USERUNLOCK, request.httpMethods.POST, payloadDataNonary);
}
export { userUnlock };
function login(Username?: DynamicValue, password?: DynamicValue, appid?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.LOGIN, request.httpMethods.POST, {
    Username,
    password,
    appid: appid || ""
  });
}
export { login };
function logout(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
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