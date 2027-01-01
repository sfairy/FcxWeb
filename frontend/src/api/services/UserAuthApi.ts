// any-boundary: restored decompiled module surface
// Recovered webpack module 93d6 from original app bundle.
import * as request from "@/api/services/Request";
import * as ROUTES from "@/constants/Routes";
function getUserInfo(_extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.GETUSERINFO, request.httpMethods.POST);
}
export { getUserInfo };
function setUserInfo(payloadData?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.SETUSERINFO, request.httpMethods.POST, payloadData);
}
export { setUserInfo };
function setUserPassword(payloadDataSecondary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.SETUSERPASSWORD, request.httpMethods.POST, payloadDataSecondary);
}
export { setUserPassword };
function systemUserAdd(payloadDataTertiary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.SYSTEMUSERADD, request.httpMethods.POST, payloadDataTertiary);
}
export { systemUserAdd };
function systemUserDel(payloadDataQuaternary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.SYSTEMUSERDEL, request.httpMethods.POST, payloadDataQuaternary);
}
export { systemUserDel };
function systemUserList(_extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.SYSTEMUSERLIST, request.httpMethods.POST);
}
export { systemUserList };
function systemUserDeviceBinding(payloadDataQuinary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.SYSTEMUSERDEVICEBINDING, request.httpMethods.POST, payloadDataQuinary);
}
export { systemUserDeviceBinding };
function systemDisplayUserList(_extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.SYSTEMDISPLAYUSERLIST, request.httpMethods.POST);
}
export { systemDisplayUserList };
function getAccessTokenList(payloadDataSenary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.GETTOKENLIST, request.httpMethods.POST, payloadDataSenary);
}
export { getAccessTokenList };
function createAccessToken(payloadDataSeptenary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.CREATETOKENLIST, request.httpMethods.POST, payloadDataSeptenary);
}
export { createAccessToken };
function delAccessToken(payloadDataOctonary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.DELTOKENLIST, request.httpMethods.POST, payloadDataOctonary);
}
export { delAccessToken };
function userUnlock(payloadDataNonary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.USERUNLOCK, request.httpMethods.POST, payloadDataNonary);
}
export { userUnlock };
function login(Username?: any, password?: any, appid?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.LOGIN, request.httpMethods.POST, {
    Username,
    password,
    appid: appid || ""
  });
}
export { login };
function logout(_extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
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