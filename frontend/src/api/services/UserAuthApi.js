// Recovered webpack module 93d6 from original app bundle.
import * as request from "@/api/services/Request";
import * as ROUTES from "@/constants/Routes";
function getUserInfo() {
  return request.request(ROUTES.GETUSERINFO, request.httpMethods.POST);
}
export { getUserInfo };
function setUserInfo(payloadData) {
  return request.request(ROUTES.SETUSERINFO, request.httpMethods.POST, payloadData);
}
export { setUserInfo };
function setUserPassword(payloadDataSecondary) {
  return request.request(ROUTES.SETUSERPASSWORD, request.httpMethods.POST, payloadDataSecondary);
}
export { setUserPassword };
function systemUserAdd(payloadDataTertiary) {
  return request.request(ROUTES.SYSTEMUSERADD, request.httpMethods.POST, payloadDataTertiary);
}
export { systemUserAdd };
function systemUserDel(payloadDataQuaternary) {
  return request.request(ROUTES.SYSTEMUSERDEL, request.httpMethods.POST, payloadDataQuaternary);
}
export { systemUserDel };
function systemUserList() {
  return request.request(ROUTES.SYSTEMUSERLIST, request.httpMethods.POST);
}
export { systemUserList };
function systemUserDeviceBinding(payloadDataQuinary) {
  return request.request(ROUTES.SYSTEMUSERDEVICEBINDING, request.httpMethods.POST, payloadDataQuinary);
}
export { systemUserDeviceBinding };
function systemDisplayUserList() {
  return request.request(ROUTES.SYSTEMDISPLAYUSERLIST, request.httpMethods.POST);
}
export { systemDisplayUserList };
function getAccessTokenList(payloadDataSenary) {
  return request.request(ROUTES.GETTOKENLIST, request.httpMethods.POST, payloadDataSenary);
}
export { getAccessTokenList };
function createAccessToken(payloadDataSeptenary) {
  return request.request(ROUTES.CREATETOKENLIST, request.httpMethods.POST, payloadDataSeptenary);
}
export { createAccessToken };
function delAccessToken(payloadDataOctonary) {
  return request.request(ROUTES.DELTOKENLIST, request.httpMethods.POST, payloadDataOctonary);
}
export { delAccessToken };
function userUnlock(payloadDataNonary) {
  return request.request(ROUTES.USERUNLOCK, request.httpMethods.POST, payloadDataNonary);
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