// Project API module restored from recovered call sites (views/project, views/application, views/menuManager).
import * as request from "@/api/services/b775";
import * as ROUTES from "@/constants/routes";

export function a(data) {
  return request.g(ROUTES.EXPORTPROJECT, request.b.POST, data, { responseType: "blob" });
}
export function b(formData) {
  return request.g(ROUTES.IMPORTPROJECT, request.b.POST, formData);
}
export function c(data) {
  return request.g(ROUTES.PROJECTADD, request.b.POST, data);
}
export function d(data) {
  return request.g(ROUTES.PROJECTDEL, request.b.POST, data);
}
export function e(data) {
  return request.g(ROUTES.PROJECTEDIT, request.b.POST, data);
}
export function f() {
  return request.g(ROUTES.PROJECTLIST, request.b.POST, {});
}
export default { a, b, c, d, e, f };
