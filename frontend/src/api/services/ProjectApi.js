// Project API module restored from recovered call sites (views/project, views/application, views/menuManager).
import * as request from "@/api/services/Request";
import * as ROUTES from "@/constants/Routes";
function exportProject(payloadData) {
  return request.request(ROUTES.EXPORTPROJECT, request.httpMethods.POST, payloadData, {
    responseType: "blob"
  });
}
export { exportProject };
function importProject(formData) {
  return request.request(ROUTES.IMPORTPROJECT, request.httpMethods.POST, formData);
}
export { importProject };
function addProject(payloadDataSecondary) {
  return request.request(ROUTES.PROJECTADD, request.httpMethods.POST, payloadDataSecondary);
}
export { addProject };
function deleteProject(payloadDataTertiary) {
  return request.request(ROUTES.PROJECTDEL, request.httpMethods.POST, payloadDataTertiary);
}
export { deleteProject };
function editProject(payloadDataQuaternary) {
  return request.request(ROUTES.PROJECTEDIT, request.httpMethods.POST, payloadDataQuaternary);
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