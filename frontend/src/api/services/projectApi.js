// Project API module restored from recovered call sites (views/project, views/application, views/menuManager).
import * as request from "@/api/services/request";
import * as ROUTES from "@/constants/routes";
function exportProject(data) {
  return request.request(ROUTES.EXPORTPROJECT, request.httpMethods.POST, data, {
    responseType: "blob"
  });
}
export { exportProject };
function importProject(formData) {
  return request.request(ROUTES.IMPORTPROJECT, request.httpMethods.POST, formData);
}
export { importProject };
function addProject(data) {
  return request.request(ROUTES.PROJECTADD, request.httpMethods.POST, data);
}
export { addProject };
function deleteProject(data) {
  return request.request(ROUTES.PROJECTDEL, request.httpMethods.POST, data);
}
export { deleteProject };
function editProject(data) {
  return request.request(ROUTES.PROJECTEDIT, request.httpMethods.POST, data);
}
export { editProject };
function getProjectList() {
  return request.request(ROUTES.PROJECTLIST, request.httpMethods.POST, {});
}
export { getProjectList };
export default {
  a: exportProject,
  b: importProject,
  c: addProject,
  d: deleteProject,
  e: editProject,
  f: getProjectList
};