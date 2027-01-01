// any-boundary: restored decompiled module surface
// Project API module restored from recovered call sites (views/project, views/application, views/menuManager).
import * as request from "@/api/services/Request";
import * as ROUTES from "@/constants/Routes";
function exportProject(payloadData?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.EXPORTPROJECT, request.httpMethods.POST, payloadData, {
    responseType: "blob"
  });
}
export { exportProject };
function importProject(formData?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.IMPORTPROJECT, request.httpMethods.POST, formData);
}
export { importProject };
function addProject(payloadDataSecondary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.PROJECTADD, request.httpMethods.POST, payloadDataSecondary);
}
export { addProject };
function deleteProject(payloadDataTertiary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.PROJECTDEL, request.httpMethods.POST, payloadDataTertiary);
}
export { deleteProject };
function editProject(payloadDataQuaternary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.PROJECTEDIT, request.httpMethods.POST, payloadDataQuaternary);
}
export { editProject };
function getProjectList(_extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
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