// Project API module restored from recovered call sites (views/project, views/application, views/menuManager).
import type { DynamicValue } from "@/types/dynamic";
import * as request from "@/api/client";
import * as ROUTES from "@/constants/Routes";
function exportProject(payloadData?: DynamicValue) {
  return request.request(ROUTES.EXPORTPROJECT, request.httpMethods.POST, payloadData, {
    responseType: "blob"
  });
}
export { exportProject };
function importProject(formData?: DynamicValue) {
  return request.request(ROUTES.IMPORTPROJECT, request.httpMethods.POST, formData);
}
export { importProject };
function addProject(payloadData?: DynamicValue) {
  return request.request(ROUTES.PROJECTADD, request.httpMethods.POST, payloadData);
}
export { addProject };
function deleteProject(payloadData?: DynamicValue) {
  return request.request(ROUTES.PROJECTDEL, request.httpMethods.POST, payloadData);
}
export { deleteProject };
function editProject(payloadData?: DynamicValue) {
  return request.request(ROUTES.PROJECTEDIT, request.httpMethods.POST, payloadData);
}
export { editProject };
function getProjectList() {
  return request.request(ROUTES.PROJECTLIST, request.httpMethods.POST, {});
}
export { getProjectList };
export default {
  exportProject,
  importProject,
  addProject,
  deleteProject,
  editProject,
  getProjectList
};