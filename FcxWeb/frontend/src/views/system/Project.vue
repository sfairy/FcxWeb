<template>
  <project-layout class="view-project">
    <a-card class="project-list" :loading="loading" :bordered="false">
      <template #title>
        <div class="project-list-title">
          <span class="project-list-title-text">{{ $t('project.MyProject') }}</span>
          <span v-if="projects && projects.length" class="project-count">{{ projects.length }}</span>
        </div>
      </template>
      <template #extra>
        <div class="project-toolbar">
          <a-button type="primary" class="project-toolbar-btn" @click="openAddProject">
            <AppIcon name="plus" />
            <span>{{ $t('project.AddProject') }}</span>
          </a-button>
          <a-button class="project-toolbar-btn project-toolbar-btn-secondary" :loading="importingProject" @click="selectImportProject">
            <AppIcon name="import" />
            <span>{{ $t('project.ImportProject') }}</span>
          </a-button>
          <input class="u-display-none" type="file" accept=".proj" ref="__ref_projectImportInput" @change="ImportProject"/>
        </div>
      </template>

      <div v-if="projects && projects.length > 0" class="project-grid">
        <div v-for="(item, index) in projects" :key="item?.ProjectInfo?.uuid || index" class="project-grid-item">
          <div
            class="project-card"
            role="button"
            tabindex="0"
            @click="GoProject(item.ProjectInfo.uuid)"
            @keydown.enter="GoProject(item.ProjectInfo.uuid)"
          >
            <div class="project-card-head">
              <div class="project-card-main">
                <h3 class="projectTitle" :title="item.ProjectInfo.name">{{ item.ProjectInfo.name }}</h3>
                <p class="description" :title="item.ProjectInfo.description">{{ item.ProjectInfo.description || '-' }}</p>
              </div>
              <div class="operate-btn">
                <a-tooltip :title="$t('project.ExportProject')">
                  <button type="button" class="operate-icon-btn" @click.stop="openExportProject($event, item.ProjectInfo)">
                    <AppIcon name="export" />
                  </button>
                </a-tooltip>
                <a-tooltip :title="$t('project.EditProject')">
                  <button type="button" class="operate-icon-btn" @click.stop="editProject($event, item.ProjectInfo)">
                    <AppIcon name="edit" />
                  </button>
                </a-tooltip>
                <a-tooltip :title="$t('project.DelProject')">
                  <button type="button" class="operate-icon-btn operate-icon-btn-danger" @click.stop="delProject($event, item.ProjectInfo)">
                    <AppIcon name="delete" />
                  </button>
                </a-tooltip>
              </div>
            </div>

            <div class="nav-box">
              <div class="nav-item">
                <div class="top">{{ $t('project.ProjectDeviceCount') }}</div>
                <div class="bottom">{{ item.DeviceCount ?? 0 }}</div>
              </div>
              <div class="nav-item">
                <div class="top">{{ $t('project.ProjectAppCount') }}</div>
                <div class="bottom">{{ item.AppCount ?? 0 }}</div>
              </div>
              <div class="nav-item">
                <div class="top">{{ $t('project.ProjectDeviceOfflineCount') }}</div>
                <div class="bottom">{{ item.DeviceOffCount ?? 0 }}</div>
              </div>
            </div>

            <div class="operate-box">
              <div class="project-meta-item">
                <span class="meta-label">{{ $t('project.ProjectCreateTime') }}</span>
                <span class="meta-value" :title="formatDate(item.ProjectInfo.CreatedAt)">{{ formatDate(item.ProjectInfo.CreatedAt) }}</span>
              </div>
              <div class="project-meta-item">
                <span class="meta-label">{{ $t('project.ProjectCreator') }}</span>
                <span class="meta-value" :title="getI18nUserName(item.ProjectInfo.creator)">{{ getI18nUserName(item.ProjectInfo.creator) }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="project-empty">
        <a-empty :description="$t('project.ProjectEmpty')" />
        <a-button type="primary" class="project-empty-btn" @click="openAddProject">
          <AppIcon name="plus" />
          <span>{{ $t('project.AddProject') }}</span>
        </a-button>
      </div>
    </a-card>

    <a-card class="project-flow-card" :bordered="false">
      <template #title>{{ $t('project.ProjectHelp') }}</template>
      <div class="project-flow">
        <div v-for="(step, index) in flowSteps" :key="step.title" class="project-flow-step">
          <div class="project-flow-step-head">
            <span class="project-flow-index">{{ index + 1 }}</span>
            <span class="project-flow-title">{{ $t(step.title) }}</span>
          </div>
          <div class="project-flow-desc">{{ $t(step.desc) }}</div>
        </div>
      </div>
    </a-card>

    <a-modal
      :title="isEditStatus ? $t('project.EditProject') : $t('project.AddProject')"
      v-model:open="projectVisible"
      wrap-class-name="project-modal"
      :width="560"
      :maskClosable="false"
      :keyboard="!OptLoading"
      @cancel="closeProjectModal"
    >
      <template #footer>
        <a-button :disabled="OptLoading" @click="closeProjectModal">
          {{ $t('displayModel.ModelCancel') }}
        </a-button>
        <a-button type="primary" :loading="OptLoading" :disabled="OptLoading" @click="doAddProject">
          {{ $t('displayModel.ModelSure') }}
        </a-button>
      </template>
      <a-form
        ref="__form_ref_AddModelForm"
        :model="AddModelForm.model"
        :label-col="{ xs: 24, sm: 6 }"
        :wrapper-col="{ xs: 24, sm: 18 }"
      >
        <a-form-item :name="'ProjectName'" :rules="[{ required: true, message: $t('project.ProjectName') }]" :label="$t('project.ProjectName')">
          <a-input v-model:value="AddModelForm.model['ProjectName']" :placeholder="$t('project.ProjectName')" :maxlength="100" allow-clear />
        </a-form-item>
        <a-form-item :name="'ProjectIndustry'" :rules="[{ required: true, message: $t('project.ProjectIndustry') }]" :label="$t('project.ProjectIndustry')">
          <a-select v-model:value="AddModelForm.model['ProjectIndustry']" :allowClear="true" :placeholder="$t('project.ProjectIndustry')">
            <a-select-option v-for="item in Industry" :key="item.value" :value="item.value">
              {{ $t(item.label) }}
            </a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item :name="'description'" :rules="[{ required: true, message: $t('project.ProjectDescription') }]" :label="$t('project.ProjectDescription')">
          <Mtextarea v-model="AddModelForm.model['description']" :rows="4" :showWordLimit="true" :maxLength="100" :autoSize="false" />
        </a-form-item>
      </a-form>
    </a-modal>

    <a-modal
      :title="$t('project.ExportProjectTitle')"
      :confirmLoading="exportingProject"
      v-model:open="exportVisible"
      :width="460"
      @ok="ExportProject"
      @cancel="closeExportProject"
    >
      <div class="export-password-row">
        <span class="export-password-label">{{ $t('project.ExportPassword') }}</span>
        <a-input-password class="export-password-input" :placeholder="$t('project.ExportPasswordPlaceholder')" v-model:value="exportOptions.password" />
      </div>
      <div class="export-options">
        <a-checkbox v-model:checked="exportOptions.includeHistory">
          {{ $t('project.ExportIncludeHistory') }}
        </a-checkbox>
        <a-checkbox v-model:checked="exportOptions.includeAlarms">
          {{ $t('project.ExportIncludeAlarms') }}
        </a-checkbox>
        <a-checkbox v-model:checked="exportOptions.includeJournals">
          {{ $t('project.ExportIncludeJournals') }}
        </a-checkbox>
      </div>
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
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
import * as request from "@/api/services/ViewApi";
import ProjectLayoutComponent from "@/components/common/ProjectLayout.vue";
import * as projectApi from "@/api/services/ProjectApi";
import type { DynamicValue } from "@/types/dynamic";
import * as dateUtils from "@/utils/date";
defineOptions({ name: "Project" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
var textPayload = "updatable";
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
const flowSteps = [
  { title: "project.ProjectHelpStep1", desc: "project.ProjectHelpStep1Description" },
  { title: "project.ProjectHelpStep2", desc: "project.ProjectHelpStep2Description" },
  { title: "project.ProjectHelpStep3", desc: "project.ProjectHelpStep3Description" },
  { title: "project.ProjectHelpStep4", desc: "project.ProjectHelpStep4Description" },
  { title: "project.ProjectHelpStep5", desc: "project.ProjectHelpStep5Description" }
];
const editProjectUUid = __ref(undefined);
const Industry = __ref(undefined);
const projectVisible = __ref(undefined);
const projects = __ref(undefined);
const SystemDynamicUrl = __computed(function () {
  return __state.$store.state.setting.SystemDynamicUrl;
});
function getI18nUserName(fieldValue) {
  var itemRecord: Record<string, DynamicValue> = {
    "超级管理员": "project.SuperAdmin",
    "超級管理員": "project.SuperAdmin",
    "Super Administrator": "project.SuperAdmin",
    "Super Admin": "project.SuperAdmin"
  };
  return itemRecord[fieldValue] ? __state.$t(itemRecord[fieldValue]) : fieldValue;
}
function openAddProject() {
  var componentInstance = __state;
  __state.OptLoading = false;
  __state.projectVisible = true;
  __state.isEditStatus = 0;
  __state.editProjectUUid = "";
  __state.textAreValue = "";
  __nextTick(function () {
    componentInstance.AddModelForm.resetFields();
  });
}
function selectImportProject() {
  __state.$refs.projectImportInput && (__state.$refs.projectImportInput.value = "", __state.$refs.projectImportInput.click());
}
function ImportProject(event) {
  var componentInstance = __state,
    selectedValue = event.target.files && event.target.files[0];
  if (selectedValue) {
    if (/\.proj$/i.test(selectedValue.name)) {
      var formData = new FormData();
      formData.append("file", selectedValue);
      __state.importingProject = true;
      projectApi.importProject(formData).then(function (response?: DynamicValue) {
        response.data && response.data.code === 0 ? (__message.success(componentInstance.$t("project.ImportProject") + " success", 3), componentInstance.GetProjectList()) : response.data && response.data.code === 4001 ? __message.warning("项目已存在，请不要重复导入", 3) : __message.error(componentInstance.$t("project.ImportProject") + " failed", 3);
      }).catch(function () {
        __message.error(componentInstance.$t("project.ImportProject") + " failed", 3);
      }).finally(function () {
        componentInstance.importingProject = false;
      });
    } else __message.error(__state.$t("project.ImportProject") + " failed");
  }
}
function GoProject(fieldValue) {
  request.setAuthToken({
    token: fieldValue
  }, request.authModes.AUTH1);
  __state.$router.push("/dashboard");
}
function editProject(entryValue, recordItem) {
  __state.OptLoading = false;
  __state.projectVisible = true;
  __state.isEditStatus = 1;
  var componentInstance = __state;
  __state.editProjectUUid = recordItem.uuid;
  __nextTick(function () {
    componentInstance.textAreValue = recordItem.description;
    componentInstance.AddModelForm.setFieldsValue({
      ProjectName: recordItem.name,
      ProjectIndustry: recordItem.industry,
      description: recordItem.description
    });
  });
}
function openExportProject(dataValue, optionValue) {
  __state.exportProjectItem = optionValue;
  __state.exportOptions = {
    password: "",
    includeHistory: true,
    includeAlarms: true,
    includeJournals: true
  };
  __state.exportVisible = true;
}
function closeExportProject() {
  __state.exportVisible = false;
  __state.exportProjectItem = null;
}
function ExportProject() {
  var exportProjectItemValue = __state.exportProjectItem;
  if (exportProjectItemValue) {
    if (__state.exportOptions.password) {
      var componentInstance = __state,
        uuidRecord: Record<string, DynamicValue> = {
          uuid: exportProjectItemValue.uuid,
          password: String(__state.exportOptions.password || ""),
          includeHistory: __state.exportOptions.includeHistory,
          includeAlarms: __state.exportOptions.includeAlarms,
          includeJournals: __state.exportOptions.includeJournals
        };
      __state.exportingProject = true;
      __message.loading({
        content: "Loading...",
        key: textPayload,
        duration: 0
      });
      projectApi.exportProject(uuidRecord).then(function () {
        var resolvedValue = runTask(getTaskRuntime().mark(function resolveValue(response) {
          var localValue: DynamicValue, fieldValue, fieldValue2, fieldValue3, fieldValue4;
          return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
            for (;;) switch (prevValue.prev = prevValue.next) {
              case 0:
                if (!(response.data && response.data.type && response.data.type.indexOf("application/json") > -1)) {
                  prevValue.next = 8;
                  break;
                }
                return prevValue.next = 3, response.data.text();
              case 3:
                localValue = prevValue.sent;
                fieldValue = {};
                try {
                  fieldValue = JSON.parse(localValue);
                } catch (fieldValue) {
                  fieldValue = {};
                }
                return -10 === fieldValue.code ? __message.error({
                  content: componentInstance.$t("project.ExportPasswordError"),
                  key: textPayload,
                  duration: 3
                }) : __message.error({
                  content: componentInstance.$t("project.ExportProject") + " failed",
                  key: textPayload,
                  duration: 3
                }), prevValue.abrupt("return");
              case 8:
                if ((fieldValue2 = new Blob([response.data], {
                  type: "application/octet-stream"
                })).size !== 0) {
                  prevValue.next = 12;
                  break;
                }
                return __message.error({
                  content: componentInstance.$t("project.ExportProject") + " failed",
                  key: textPayload,
                  duration: 3
                }), prevValue.abrupt("return");
              case 12:
                fieldValue3 = window.URL.createObjectURL(fieldValue2);
                (fieldValue4 = document.createElement("a")).href = fieldValue3;
                fieldValue4.download = "".concat(exportProjectItemValue.name || "project", ".proj");
                document.body.appendChild(fieldValue4);
                fieldValue4.click();
                document.body.removeChild(fieldValue4);
                window.URL.revokeObjectURL(fieldValue3);
                componentInstance.exportVisible = false;
                __message.success({
                  content: componentInstance.$t("project.ExportProject") + " success",
                  key: textPayload,
                  duration: 3
                });
              case 22:
              case "end":
                return prevValue.stop();
            }
          }, resolveValue);
        }));
        return function (inputValue?: DynamicValue) {
          return resolvedValue.apply(__state, arguments as DynamicValue);
        };
      }()).catch(function () {
        __message.error({
          content: componentInstance.$t("project.ExportProject") + " failed",
          key: textPayload,
          duration: 3
        });
      }).finally(function () {
        componentInstance.exportingProject = false;
      });
    } else __message.warning(__state.$t("project.ExportPasswordRequired"), 3);
  }
}
function delProject(resultValue, recordData) {
  var componentInstance = __state;
  __confirm({
    title: recordData.name,
    content: componentInstance.$t("project.DelProjectTips"),
    okText: componentInstance.$t("displayModel.ConfirmOk"),
    onOk: function () {
      __message.loading({
        content: "Loading...",
        loadingKey: textPayload,
        duration: 0
      });
      var uuidRecord = {
        uuid: recordData.uuid
      };
      projectApi.deleteProject(uuidRecord).then(function (response) {
        response.data.code == 200 ? (componentInstance.GetProjectList(), __message.success(componentInstance.$t("project.ProjectDelSuccess"), 3), setTimeout(function () {
          __message.destroy();
        }, 300)) : (__message.error(componentInstance.$t("project.ProjectDelFailed"), 3), setTimeout(function () {
          __message.destroy();
        }, 300));
      });
    },
    cancelText: componentInstance.$t("displayModel.ConfirmCancel"),
    onCancel: function () {}
  });
}
function doAddProject(cellValue) {
  if (__state.OptLoading) return;
  __state.isEditStatus == 0 ? __state.addProjectModel(cellValue) : __state.editProjectModel(cellValue);
}
function closeProjectModal() {
  if (__state.OptLoading) return;
  __state.projectVisible = false;
}
function resolveApiErrorMessage(errorValue: DynamicValue, fallback: string) {
  var responseData: DynamicValue = errorValue && errorValue.response ? errorValue.response.data : null;
  if (responseData && typeof responseData === "object") {
    return responseData.msg || responseData.message || fallback;
  }
  if (typeof responseData === "string" && responseData.trim()) return responseData;
  return fallback;
}
function projectSubmitFailed(messageText: string) {
  __message.error({
    content: messageText,
    key: textPayload,
    duration: 3
  });
}
function editProjectModel(eventInfo) {
  var componentInstance = __state,
    componentInstance2 = __state;
  if (componentInstance2.OptLoading) return;
  eventInfo && eventInfo.preventDefault && eventInfo.preventDefault();
  __state.AddModelForm.validateFields(function (rowValue?: DynamicValue) {
    if (rowValue) return;
    componentInstance2.OptLoading = true;
    var uuidRecord = {
      uuid: componentInstance2.editProjectUUid,
      data: {
        name: componentInstance.AddModelForm.getFieldValue("ProjectName"),
        industry: parseInt(componentInstance.AddModelForm.getFieldValue("ProjectIndustry")),
        description: componentInstance.AddModelForm.getFieldValue("description")
      }
    };
    projectApi.editProject(uuidRecord).then(function (response) {
      var responseBody: DynamicValue = response && response.data ? response.data : {};
      if (responseBody.code == 200 || responseBody.code == 0) {
        componentInstance2.GetProjectList();
        componentInstance2.projectVisible = false;
        __message.success({
          content: componentInstance2.$t("project.ProjectEditSuccess"),
          key: textPayload,
          duration: 3
        });
      } else {
        projectSubmitFailed(responseBody.msg || componentInstance2.$t("project.ProjectEditFailed"));
      }
    }).catch(function (errorValue) {
      projectSubmitFailed(resolveApiErrorMessage(errorValue, componentInstance2.$t("project.ProjectEditFailed")));
    }).finally(function () {
      componentInstance2.OptLoading = false;
    });
  });
}
function addProjectModel(eventPayload) {
  var componentInstance = __state,
    componentInstance2 = __state;
  if (componentInstance2.OptLoading) return;
  eventPayload && eventPayload.preventDefault && eventPayload.preventDefault();
  __state.AddModelForm.validateFields(function (payloadValue?: DynamicValue) {
    if (payloadValue) return;
    componentInstance2.OptLoading = true;
    var entityRecord: Record<string, DynamicValue> = {
      name: componentInstance.AddModelForm.getFieldValue("ProjectName"),
      industry: parseInt(componentInstance.AddModelForm.getFieldValue("ProjectIndustry")),
      description: componentInstance.AddModelForm.getFieldValue("description")
    };
    projectApi.addProject(entityRecord).then(function (response) {
      var responseBody: DynamicValue = response && response.data ? response.data : {};
      if (responseBody.code == 4002 || responseBody.code == 0) {
        componentInstance2.GetProjectList();
        componentInstance2.projectVisible = false;
        __message.success({
          content: componentInstance2.$t("project.ProjectAddSuccess"),
          key: textPayload,
          duration: 3
        });
      } else {
        projectSubmitFailed(responseBody.msg || componentInstance2.$t("project.ProjectAddFailed"));
      }
    }).catch(function (errorValue) {
      projectSubmitFailed(resolveApiErrorMessage(errorValue, componentInstance2.$t("project.ProjectAddFailed")));
    }).finally(function () {
      componentInstance2.OptLoading = false;
    });
  });
}
function GetProjectList() {
  var componentInstance = __state;
  componentInstance.loading = true;
  __state.projects = [];
  projectApi.getProjectList().then(function (response) {
    componentInstance.loading = false;
    response.data.code == 0 && (null == response.data.list ? componentInstance.projects = [] : componentInstance.projects = response.data.list);
  }).finally(function () {
    componentInstance.loading = false;
  });
}
function formatDate(itemValue) {
  return dateUtils.formatDateTimeValue(itemValue, "yyyy-MM-dd hh:mm:ss");
}
const __state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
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
  closeProjectModal: closeProjectModal,
  projectSubmitFailed: projectSubmitFailed,
  resolveApiErrorMessage: resolveApiErrorMessage,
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
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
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
  __state.GetProjectList();
})();
defineExpose(__state);</script>
<style src="@/styles/views/system/Project.css"></style>
