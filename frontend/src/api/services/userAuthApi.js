// Recovered webpack module 93d6 from original app bundle.
import * as request from "@/api/services/request";
import * as ROUTES from "@/constants/routes";
function getUserInfo() {
  return request.request(ROUTES.GETUSERINFO, request.httpMethods.POST);
}
export { getUserInfo };
function setUserInfo(data) {
  return request.request(ROUTES.SETUSERINFO, request.httpMethods.POST, data);
}
export { setUserInfo };
function setUserPassword(data) {
  return request.request(ROUTES.SETUSERPASSWORD, request.httpMethods.POST, data);
}
export { setUserPassword };
function systemUserAdd(data) {
  return request.request(ROUTES.SYSTEMUSERADD, request.httpMethods.POST, data);
}
export { systemUserAdd };
function systemUserDel(data) {
  return request.request(ROUTES.SYSTEMUSERDEL, request.httpMethods.POST, data);
}
export { systemUserDel };
function systemUserList() {
  return request.request(ROUTES.SYSTEMUSERLIST, request.httpMethods.POST);
}
export { systemUserList };
function systemUserDeviceBinding(data) {
  return request.request(ROUTES.SYSTEMUSERDEVICEBINDING, request.httpMethods.POST, data);
}
export { systemUserDeviceBinding };
function systemDisplayUserList() {
  return request.request(ROUTES.SYSTEMDISPLAYUSERLIST, request.httpMethods.POST);
}
export { systemDisplayUserList };
function getAccessTokenList(data) {
  return request.request(ROUTES.GETTOKENLIST, request.httpMethods.POST, data);
}
export { getAccessTokenList };
function createAccessToken(data) {
  return request.request(ROUTES.CREATETOKENLIST, request.httpMethods.POST, data);
}
export { createAccessToken };
function delAccessToken(data) {
  return request.request(ROUTES.DELTOKENLIST, request.httpMethods.POST, data);
}
export { delAccessToken };
function userUnlock(data) {
  return request.request(ROUTES.USERUNLOCK, request.httpMethods.POST, data);
}
export { userUnlock };
function login(Username, password, appid) {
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
  m: login,
  n: logout,
  e: getUserInfo,
  f: setUserInfo,
  g: setUserPassword,
  a: systemUserAdd,
  i: systemUserDel,
  k: systemUserList,
  j: systemUserDeviceBinding,
  h: systemDisplayUserList,
  d: getAccessTokenList,
  b: createAccessToken,
  c: delAccessToken,
  l: userUnlock
};