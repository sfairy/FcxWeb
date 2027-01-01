// Project API module restored from recovered call sites (views/project, views/application, views/menuManager).
import type { DynamicValue } from "@/types/dynamic";
import * as request from "@/api/services/Request";
import * as ROUTES from "@/constants/Routes";
function exportProject(payloadData?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.EXPORTPROJECT, request.httpMethods.POST, payloadData, {
    responseType: "blob"
  });
}
export { exportProject };
function importProject(formData?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.IMPORTPROJECT, request.httpMethods.POST, formData);
}
export { importProject };
function addProject(payloadDataSecondary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.PROJECTADD, request.httpMethods.POST, payloadDataSecondary);
}
export { addProject };
function deleteProject(payloadDataTertiary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.PROJECTDEL, request.httpMethods.POST, payloadDataTertiary);
}
export { deleteProject };
function editProject(payloadDataQuaternary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.PROJECTEDIT, request.httpMethods.POST, payloadDataQuaternary);
}
export { editProject };
function getProjectList(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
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