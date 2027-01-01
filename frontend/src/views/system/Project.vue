<template>

<project-layout>
  <a-row>
    <a-col style="padding: 0px" :xl="24" :lg="24" :md="24" :sm="24" :xs="24">
      <a-card class="project-list" style="padding: 0px; min-height: 400px" :loading="loading" :bordered="false" :title="$t('project.MyProject')">
        <template #extra><a >
          <a-button style="width: 132px; height: 30px; font-size: 15px; font-weight: 500" type="primary" @click="openAddProject">
            {{ $t('project.AddProject') }}</a-button>
            <a-button style="width: 132px; height: 30px; font-size: 15px; margin-left: 20px; font-weight: 500" type="primary" :loading="importingProject" @click="selectImportProject">
              {{ $t('project.ImportProject') }}</a-button>
              <input style="display: none" type="file" accept=".proj" ref="__ref_projectImportInput" @change="ImportProject"/>
            </a></template>
            <a-row>
              <template v-if="projects.length>0">
                <div>
                  <template :key="index" v-for="(item, index) in projects">
                    <a-col style="padding-left: 10px; padding-right: 10px" :xl="12" >
                      <a-card class="project-card" :hoverable="true" :bordered="true" @click="GoProject(item.ProjectInfo.uuid)">
                        <a-card-meta>
                          <template #title><div class="projectTitle" >
                            <p>
                              {{ item.ProjectInfo.name }}</p>
                            </div></template>
                            <template #description><div class="description" >
                              <p>
                                {{ item.ProjectInfo.description }}</p>
                              </div></template>
                            </a-card-meta>
                            <div class="nav-box">
                              <div class="nav-item">
                                <div class="top">
                                  {{ $t('project.ProjectDeviceCount') }}</div>
                                  <div class="bottom">
                                    {{ item.DeviceCount }}</div>
                                  </div>
                                  <div class="nav-item">
                                    <div class="top">
                                      {{ $t('project.ProjectAppCount') }}</div>
                                      <div class="bottom">
                                        {{ item.AppCount }}</div>
                                      </div>
                                      <div class="nav-item">
                                        <div class="top">
                                          {{ $t('project.ProjectDeviceOfflineCount') }}</div>
                                          <div class="bottom">
                                            {{ item.DeviceOffCount }}</div>
                                          </div>
                                        </div>
                                        <div class="operate-box">
                                          <div class="create-time">
                                            <label for="create-time-label">
                                              {{ $t('project.ProjectCreateTime') }}:</label>
                                              <span id="create-time-label">
                                                {{formatDate(item.ProjectInfo.CreatedAt)}}</span>
                                              </div>
                                              <div class="create-time">
                                                <label for="create-time-label">
                                                  {{ $t('project.ProjectCreator') }}:</label>
                                                  <span id="creator-label">
                                                    {{ getI18nUserName(item.ProjectInfo.creator) }}</span>
                                                  </div>
                                                  <div class="operate-btn">
                                                    <a-tooltip>
                                                      <template #title>
                                                        {{ $t('project.ExportProject') }}</template>
                                                        <button type="default" @click.stop="openExportProject($event,item.ProjectInfo)">
                                                          <AppIcon name="export">
                                                          </AppIcon>
                                                        </button>
                                                      </a-tooltip>
                                                      <a-tooltip>
                                                        <template #title>
                                                          {{ $t('project.EditProject') }}</template>
                                                          <button type="primary" @click.stop="editProject($event,item.ProjectInfo)">
                                                            <AppIcon name="edit">
                                                            </AppIcon>
                                                          </button>
                                                        </a-tooltip>
                                                        <a-tooltip>
                                                          <template #title>
                                                            {{ $t('project.DelProject') }}</template>
                                                            <button type="danger" @click.stop="delProject($event,item.ProjectInfo)">
                                                              <AppIcon style="color: #ff4d4f" name="delete">
                                                              </AppIcon>
                                                            </button>
                                                          </a-tooltip>
                                                        </div>
                                                      </div>
                                                    </a-card>
                                                  </a-col>
                                                </template>
                                              </div>
                                            </template>
                                            <template v-else>
                                              <div>
                                                <a-empty>
                                                  <template #description><span >
                                                    {{ $t('project.ProjectEmpty') }}</span></template>
                                                  </a-empty>
                                                </div>
                                              </template>
                                            </a-row>
                                          </a-card>
                                          <a-card style="margin-top: 20px" :bordered="true" :title="$t('project.ProjectHelp')">
                                            <a-steps type="navigation" :current="4" direction="horizontal">
                                              <a-step status="finish">
                                                <template #title>
                                                  {{ $t('project.ProjectHelpStep1') }}</template>
                                                  <template #description><span >
                                                    {{ $t('project.ProjectHelpStep1Description') }}</span></template>
                                                  </a-step>
                                                  <a-step>
                                                    <template #title>
                                                      {{ $t('project.ProjectHelpStep2') }}</template>
                                                      <template #description><span >
                                                        {{ $t('project.ProjectHelpStep2Description') }}</span></template>
                                                      </a-step>
                                                      <a-step>
                                                        <template #title>
                                                          {{ $t('project.ProjectHelpStep3') }}</template>
                                                          <template #description><span >
                                                            {{ $t('project.ProjectHelpStep3Description') }}</span></template>
                                                          </a-step>
                                                          <a-step>
                                                            <template #title>
                                                              {{ $t('project.ProjectHelpStep4') }}</template>
                                                              <template #description><span >
                                                                {{ $t('project.ProjectHelpStep4Description') }}</span></template>
                                                              </a-step>
                                                              <a-step status="finish">
                                                                <template #title>
                                                                  {{ $t('project.ProjectHelpStep5') }}</template>
                                                                  <template #description><span >
                                                                    {{ $t('project.ProjectHelpStep5Description') }}</span></template>
                                                                  </a-step>
                                                                </a-steps>
                                                              </a-card>
                                                            </a-col>
                                                          </a-row>
                                                          <a-modal lg="" :title="isEditStatus?$t('project.EditProject'):$t('project.AddProject')" v-model:open="projectVisible">
                                                            <template #footer>
                                                              <a-button type="primary" @click="doAddProject">
                                                                {{ $t('displayModel.ModelSure') }}</a-button>
                                                                <a-button @click="(event) => { projectVisible=false; }">
                                                                  {{ $t('displayModel.ModelCancel') }}</a-button>
                                                                </template>
                                                                <a-form ref="__form_ref_AddModelForm" :model="AddModelForm.model"  :label-col="{span:5}" :wrapper-col="{span:16}">
                                                                  <a-form-item :name="'ProjectName'" :rules="[{required:true,message:$t('project.ProjectName')}]" :label="$t('project.ProjectName')">
                                                                    <a-input v-model:value="AddModelForm.model['ProjectName']" >
                                                                    </a-input>
                                                                  </a-form-item>
                                                                  <a-form-item :name="'ProjectIndustry'" :rules="[{required:true,message:$t('project.ProjectIndustry')}]" :label="$t('project.ProjectIndustry')">
                                                                    <a-select v-model:value="AddModelForm.model['ProjectIndustry']" style="width: 100%; height: 100%" :getPopupContainer="function(value){return value.parentNode||document.body;}" :allowClear="true" :dropdownStyle="{maxHeight:'500px',overflow:'auto'}" :dropdownMenuStyle="{height:'100%',maxHeight:'500px',overflow:'auto'}" >
                                                                      <template :key="item.value" v-for="item in Industry">
                                                                        <a-select-option :value="item.value" >
                                                                          {{ $t(item.label) }}</a-select-option>
                                                                        </template>
                                                                      </a-select>
                                                                    </a-form-item>
                                                                    <a-form-item :name="'description'" :rules="[{required:true,message:$t('project.ProjectDescription')}]" :label="$t('project.ProjectDescription')">
                                                                      <Mtextarea v-model="AddModelForm.model['description']" rows="4" :showWordLimit="true" :maxLength="100" :autoSize="false"  >
                                                                      </Mtextarea>
                                                                    </a-form-item>
                                                                  </a-form>
                                                                </a-modal>
                                                                <a-modal :title="$t('project.ExportProjectTitle')" :confirmLoading="exportingProject" v-model:open="exportVisible" @ok="ExportProject" @cancel="closeExportProject">
                                                                  <div class="export-password-row">
                                                                    <span class="export-password-label">
                                                                      {{ $t('project.ExportPassword') }}</span>
                                                                      <a-input-password class="export-password-input" :placeholder="$t('project.ExportPasswordPlaceholder')" v-model:value="exportOptions.password">
                                                                      </a-input-password>
                                                                    </div>
                                                                    <a-checkbox v-model:checked="exportOptions.includeHistory">
                                                                      {{ $t('project.ExportIncludeHistory') }}</a-checkbox>
                                                                      <a-checkbox style="display: block; margin-top: 12px; margin-left: 0" v-model:checked="exportOptions.includeAlarms">
                                                                        {{ $t('project.ExportIncludeAlarms') }}</a-checkbox>
                                                                        <a-checkbox style="display: block; margin-top: 12px; margin-left: 0" v-model:checked="exportOptions.includeJournals">
                                                                          {{ $t('project.ExportIncludeJournals') }}</a-checkbox>
                                                                        </a-modal>
                                                                      </project-layout>

</template>

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
import * as request from "@/api/services/ViewApi";
import ProjectLayoutComponent from "@/components/common/ProjectLayout.vue";
import * as dateFormat from "@/utils/modules/DateFormat";
import md5 from "js-md5";
import * as projectApi from "@/api/services/ProjectApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "Project" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const computedValue: DynamicValue = md5;
var textValue = "updatable";
const ProjectLayout = ProjectLayoutComponent;
const Mtextarea = TextareaWithCountComponent;
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_AddModelForm = __ref(null);
const __form_ref_form = __ref(null);
const AddModelForm = __createLegacyForm({ formRef: __form_ref_AddModelForm }) as unknown as Record<string, DynamicValue>;
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const __ref_projectImportInput = __ref(null);
const loading = __ref(undefined);
const importingProject = __ref(undefined);
const exportingProject = __ref(undefined);
const exportVisible = __ref(undefined);
const exportProjectItem = __ref(undefined);
const exportOptions = __ref(undefined);
const textAreValue = __ref(undefined);
const OptLoading = __ref(undefined);
const isEditStatus = __ref(undefined);
const editProjectUUid = __ref(undefined);
const Industry = __ref(undefined);
const projectVisible = __ref(undefined);
const projects = __ref(undefined);
const SystemDynamicUrl = __computed(function () {
  return sfcVm.$store.state.setting.SystemDynamicUrl;
});
function getI18nUserName(currentValue) {
  var itemRecord: Record<string, DynamicValue> = {
    "超级管理员": "project.SuperAdmin",
    "超級管理員": "project.SuperAdmin",
    "Super Administrator": "project.SuperAdmin",
    "Super Admin": "project.SuperAdmin"
  };
  return itemRecord[currentValue] ? sfcVm.$t(itemRecord[currentValue]) : currentValue;
}
function openAddProject() {
  var componentInstance = sfcVm;
  sfcVm.projectVisible = true;
  sfcVm.isEditStatus = 0;
  sfcVm.editProjectUUid = "";
  sfcVm.textAreValue = "";
  __nextTick(function () {
    componentInstance.AddModelForm.resetFields();
  });
}
function selectImportProject() {
  sfcVm.$refs.projectImportInput && (sfcVm.$refs.projectImportInput.value = "", sfcVm.$refs.projectImportInput.click());
}
function ImportProject(event) {
  var componentInstanceSecondary = sfcVm,
    selectedValue = event.target.files && event.target.files[0];
  if (selectedValue) {
    if (/\.proj$/i.test(selectedValue.name)) {
      var formData = new FormData();
      formData.append("file", selectedValue);
      sfcVm.importingProject = true;
      projectApi.importProject(formData).then(function (response?: DynamicValue) {
        response.data && response.data.code === 0 ? (__message.success(componentInstanceSecondary.$t("project.ImportProject") + " success", 3), componentInstanceSecondary.GetProjectList()) : response.data && response.data.code === 4001 ? __message.warning("项目已存在，请不要重复导入", 3) : __message.error(componentInstanceSecondary.$t("project.ImportProject") + " failed", 3);
      }).catch(function () {
        __message.error(componentInstanceSecondary.$t("project.ImportProject") + " failed", 3);
      }).finally(function () {
        componentInstanceSecondary.importingProject = false;
      });
    } else __message.error(sfcVm.$t("project.ImportProject") + " failed");
  }
}
function GoProject(fieldValue) {
  request.setAuthToken({
    token: fieldValue
  }, request.authModes.AUTH1);
  sfcVm.$router.push("/dashboard");
}
function editProject(entryValue, recordItem) {
  sfcVm.projectVisible = true;
  sfcVm.isEditStatus = 1;
  var componentInstanceTertiary = sfcVm;
  sfcVm.editProjectUUid = recordItem.uuid;
  __nextTick(function () {
    componentInstanceTertiary.textAreValue = recordItem.description;
    componentInstanceTertiary.AddModelForm.setFieldsValue({
      ProjectName: recordItem.name,
      ProjectIndustry: recordItem.industry,
      description: recordItem.description
    });
  });
}
function openExportProject(dataValue, optionValue) {
  sfcVm.exportProjectItem = optionValue;
  sfcVm.exportOptions = {
    password: "",
    includeHistory: true,
    includeAlarms: true,
    includeJournals: true
  };
  sfcVm.exportVisible = true;
}
function closeExportProject() {
  sfcVm.exportVisible = false;
  sfcVm.exportProjectItem = null;
}
function ExportProject(_extraArg1, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  var exportProjectItemValue = sfcVm.exportProjectItem;
  if (exportProjectItemValue) {
    if (sfcVm.exportOptions.password) {
      var componentInstanceQuaternary = sfcVm,
        uuidRecord: Record<string, DynamicValue> = {
          uuid: exportProjectItemValue.uuid,
          password: computedValue(sfcVm.exportOptions.password),
          includeHistory: sfcVm.exportOptions.includeHistory,
          includeAlarms: sfcVm.exportOptions.includeAlarms,
          includeJournals: sfcVm.exportOptions.includeJournals
        };
      sfcVm.exportingProject = true;
      __message.loading({
        content: "Loading...",
        key: textValue,
        duration: 0
      });
      projectApi.exportProject(uuidRecord).then(function (_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
        var resolvedValue = runAsync(getAsyncRuntime().mark(function resolveValue(responseSecondary?: DynamicValue) {
          var localValue: DynamicValue, currentValueSecondary: DynamicValue, currentValueTertiary: DynamicValue, currentValueQuaternary: DynamicValue, currentValueQuinary: DynamicValue;
          return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
            for (;;) switch (prevValue.prev = prevValue.next) {
              case 0:
                if (!(responseSecondary.data && responseSecondary.data.type && responseSecondary.data.type.indexOf("application/json") > -1)) {
                  prevValue.next = 8;
                  break;
                }
                return prevValue.next = 3, responseSecondary.data.text();
              case 3:
                localValue = prevValue.sent;
                currentValueSecondary = {};
                try {
                  currentValueSecondary = JSON.parse(localValue);
                } catch (currentValueSenary: DynamicValue) {
                  currentValueSecondary = {};
                }
                return -10 === currentValueSecondary.code ? __message.error({
                  content: componentInstanceQuaternary.$t("project.ExportPasswordError"),
                  key: textValue,
                  duration: 3
                }) : __message.error({
                  content: componentInstanceQuaternary.$t("project.ExportProject") + " failed",
                  key: textValue,
                  duration: 3
                }), prevValue.abrupt("return");
              case 8:
                if ((currentValueTertiary = new Blob([responseSecondary.data], {
                  type: "application/octet-stream"
                })).size !== 0) {
                  prevValue.next = 12;
                  break;
                }
                return __message.error({
                  content: componentInstanceQuaternary.$t("project.ExportProject") + " failed",
                  key: textValue,
                  duration: 3
                }), prevValue.abrupt("return");
              case 12:
                currentValueQuaternary = window.URL.createObjectURL(currentValueTertiary);
                (currentValueQuinary = document.createElement("a")).href = currentValueQuaternary;
                currentValueQuinary.download = "".concat(exportProjectItemValue.name || "project", ".proj");
                document.body.appendChild(currentValueQuinary);
                currentValueQuinary.click();
                document.body.removeChild(currentValueQuinary);
                window.URL.revokeObjectURL(currentValueQuaternary);
                componentInstanceQuaternary.exportVisible = false;
                __message.success({
                  content: componentInstanceQuaternary.$t("project.ExportProject") + " success",
                  key: textValue,
                  duration: 3
                });
              case 22:
              case "end":
                return prevValue.stop();
            }
          }, resolveValue);
        }));
        return function (inputValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
          return resolvedValue.apply(sfcVm, arguments as DynamicValue);
        };
      }()).catch(function () {
        __message.error({
          content: componentInstanceQuaternary.$t("project.ExportProject") + " failed",
          key: textValue,
          duration: 3
        });
      }).finally(function () {
        componentInstanceQuaternary.exportingProject = false;
      });
    } else __message.warning(sfcVm.$t("project.ExportPasswordRequired"), 3);
  }
}
function delProject(resultValue, recordData) {
  var componentInstanceQuinary = sfcVm;
  __confirm({
    title: recordData.name,
    content: componentInstanceQuinary.$t("project.DelProjectTips"),
    okText: componentInstanceQuinary.$t("displayModel.ConfirmOk"),
    onOk: function () {
      __message.loading({
        content: "Loading...",
        loadingKey: textValue,
        duration: 0
      });
      var uuidRecordSecondary: Record<string, DynamicValue> = {
        uuid: recordData.uuid
      };
      projectApi.deleteProject(uuidRecordSecondary).then(function (responseTertiary?: DynamicValue) {
        responseTertiary.data.code == 200 ? (componentInstanceQuinary.GetProjectList(), __message.success(componentInstanceQuinary.$t("project.ProjectDelSuccess"), 3), setTimeout(function () {
          __message.destroy();
        }, 300)) : (__message.error(componentInstanceQuinary.$t("project.ProjectDelFailed"), 3), setTimeout(function () {
          __message.destroy();
        }, 300));
      });
    },
    cancelText: componentInstanceQuinary.$t("displayModel.ConfirmCancel"),
    onCancel: function () {}
  });
}
function doAddProject(cellValue) {
  sfcVm.isEditStatus == 0 ? sfcVm.addProjectModel(cellValue) : sfcVm.editProjectModel(cellValue);
}
function editProjectModel(eventInfo) {
  var componentInstanceSenary = sfcVm,
    componentInstanceSeptenary = sfcVm;
  eventInfo.preventDefault();
  sfcVm.AddModelForm.validateFields(function (rowValue?: DynamicValue) {
    if (!rowValue) {
      componentInstanceSeptenary.OptLoading = true;
      var uuidRecordTertiary: Record<string, DynamicValue> = {
        uuid: componentInstanceSeptenary.editProjectUUid,
        data: {
          name: componentInstanceSenary.AddModelForm.getFieldValue("ProjectName"),
          industry: parseInt(componentInstanceSenary.AddModelForm.getFieldValue("ProjectIndustry")),
          description: componentInstanceSenary.AddModelForm.getFieldValue("description")
        }
      };
      projectApi.editProject(uuidRecordTertiary).then(function (responseQuaternary?: DynamicValue) {
        componentInstanceSeptenary.OptLoading = false;
        responseQuaternary.data.code == 200 ? (componentInstanceSeptenary.GetProjectList(), componentInstanceSeptenary.projectVisible = false, __message.success(componentInstanceSeptenary.$t("project.ProjectEditSuccess"), 3)) : __message.error(componentInstanceSeptenary.$t("project.ProjectEditFailed"), 3);
      });
    }
  });
}
function addProjectModel(eventPayload) {
  var componentInstanceOctonary = sfcVm,
    componentInstanceNonary = sfcVm;
  eventPayload.preventDefault();
  sfcVm.AddModelForm.validateFields(function (payloadValue?: DynamicValue) {
    if (!payloadValue) {
      componentInstanceNonary.OptLoading = true;
      var entityRecord: Record<string, DynamicValue> = {
        name: componentInstanceOctonary.AddModelForm.getFieldValue("ProjectName"),
        industry: parseInt(componentInstanceOctonary.AddModelForm.getFieldValue("ProjectIndustry")),
        description: componentInstanceOctonary.AddModelForm.getFieldValue("description")
      };
      projectApi.addProject(entityRecord).then(function (responseQuinary?: DynamicValue) {
        componentInstanceNonary.OptLoading = false;
        responseQuinary.data.code == 4002 ? (componentInstanceNonary.GetProjectList(), componentInstanceNonary.projectVisible = false, __message.success(componentInstanceNonary.$t("project.ProjectAddSuccess"), 3)) : __message.error(componentInstanceNonary.$t("project.ProjectAddFailed"), 3);
      });
    }
  });
}
function GetProjectList() {
  var componentInstanceDenary = sfcVm;
  componentInstanceDenary.loading = true;
  sfcVm.projects = [];
  projectApi.getProjectList().then(function (responseSenary?: DynamicValue) {
    componentInstanceDenary.loading = false;
    responseSenary.data.code == 0 && (null == responseSenary.data.list ? componentInstanceDenary.projects = [] : componentInstanceDenary.projects = responseSenary.data.list);
  }).finally(function () {
    componentInstanceDenary.loading = false;
  });
}
function formatDate(itemValue) {
  return dateFormat.formatDateTimeValue(itemValue, "yyyy-MM-dd hh:mm:ss");
}
const __state: Record<string, DynamicValue> = {
  get loading() {return loading.value;},
  set loading(v: DynamicValue) {loading.value = v;},
  get importingProject() {return importingProject.value;},
  set importingProject(v: DynamicValue) {importingProject.value = v;},
  get exportingProject() {return exportingProject.value;},
  set exportingProject(v: DynamicValue) {exportingProject.value = v;},
  get exportVisible() {return exportVisible.value;},
  set exportVisible(v: DynamicValue) {exportVisible.value = v;},
  get exportProjectItem() {return exportProjectItem.value;},
  set exportProjectItem(v: DynamicValue) {exportProjectItem.value = v;},
  get exportOptions() {return exportOptions.value;},
  set exportOptions(v: DynamicValue) {exportOptions.value = v;},
  get textAreValue() {return textAreValue.value;},
  set textAreValue(v: DynamicValue) {textAreValue.value = v;},
  get OptLoading() {return OptLoading.value;},
  set OptLoading(v: DynamicValue) {OptLoading.value = v;},
  get isEditStatus() {return isEditStatus.value;},
  set isEditStatus(v: DynamicValue) {isEditStatus.value = v;},
  get editProjectUUid() {return editProjectUUid.value;},
  set editProjectUUid(v: DynamicValue) {editProjectUUid.value = v;},
  get Industry() {return Industry.value;},
  set Industry(v: DynamicValue) {Industry.value = v;},
  get projectVisible() {return projectVisible.value;},
  set projectVisible(v: DynamicValue) {projectVisible.value = v;},
  get projects() {return projects.value;},
  set projects(v: DynamicValue) {projects.value = v;},
  get AddModelForm() {return AddModelForm;},
  get form() {return form;},
  get SystemDynamicUrl() {return SystemDynamicUrl.value;},
  getI18nUserName: getI18nUserName,
  openAddProject: openAddProject,
  selectImportProject: selectImportProject,
  ImportProject: ImportProject,
  GoProject: GoProject,
  editProject: editProject,
  openExportProject: openExportProject,
  closeExportProject: closeExportProject,
  ExportProject: ExportProject,
  delProject: delProject,
  doAddProject: doAddProject,
  editProjectModel: editProjectModel,
  addProjectModel: addProjectModel,
  GetProjectList: GetProjectList,
  formatDate: formatDate
};
const __refsList: Record<string, DynamicValue> = { "projectImportInput": __ref_projectImportInput };
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
const __i18nProxy: DynamicValue = { get locale() {return __locale.value;}, set locale(v: DynamicValue) {__locale.value = v;}, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
const sfcVm: DynamicValue = new Proxy(__state, {
  get(target, key) {
    if (typeof key !== "string") return undefined;
    if (key in target) return target[key];
    if (key === "$route") return __route;
    if (key === "$router") return __router;
    if (key === "$store") return __vuex.store;
    if (key === "$refs") return __refs;
    if (key === "$t") return __t;
    if (key === "$te") return __te;
    if (key === "$tc") return __t;
    if (key === "$i18n") return __i18nProxy;
    if (key === "$EventBus") return __eventBus;
    if (key === "$emit") return __emitDecl;
    if (key === "$form") return { createForm: () => __createLegacyForm() };
    return undefined;
  },
  set(target, key, value) {
    if (typeof key === "string") {
      const desc = Object.getOwnPropertyDescriptor(target, key);
      if (desc && desc.set) {(target as DynamicValue)[key] = value;return true;}
      if (!(key in target)) {target[key] = value;return true;}
    }
    return true;
  }
});
loading.value = false;
importingProject.value = false;
exportingProject.value = false;
exportVisible.value = false;
exportProjectItem.value = null;
exportOptions.value = {
  password: "",
  includeHistory: true,
  includeAlarms: true,
  includeJournals: true
};
textAreValue.value = "";
OptLoading.value = false;
isEditStatus.value = 0;
editProjectUUid.value = "";
Industry.value = [{
  value: 1,
  label: "project.IndustrialInternet"
}, {
  value: 2,
  label: "project.SmartAgriculture"
}, {
  value: 3,
  label: "project.Education"
}, {
  value: 4,
  label: "project.NewEnergy"
}, {
  value: 5,
  label: "project.IntelligentManufacturing"
}, {
  value: 6,
  label: "project.SmartCity"
}, {
  value: 7,
  label: "project.IntelligentMedicalTreatment"
}, {
  value: 8,
  label: "project.OtherIndustry"
}];
projectVisible.value = false;
projects.value = [];
(() => {
  sfcVm.GetProjectList();
})();
defineExpose(sfcVm);</script>
<style src="@/styles/views/system/Project.css"></style>
