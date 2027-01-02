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
import { ref as __ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
import * as request from "@/api/services/ViewApi";
import ProjectLayoutComponent from "@/components/common/ProjectLayout.vue";
import * as projectApi from "@/api/services/ProjectApi";
import type { DynamicValue } from "@/types/dynamic";
import * as dateUtils from "@/utils/date";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "Project" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
var textPayload = "updatable";
const ProjectLayout = ProjectLayoutComponent;
const Mtextarea = TextareaWithCountComponent;
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_AddModelForm = __ref(null);
const __form_ref_form = __ref(null);
const AddModelForm = createLegacyForm({ formRef: __form_ref_AddModelForm }) as unknown as Record<string, DynamicValue>;
const form = createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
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
const SystemDynamicUrl = computed(function () {
  return state.$store.state.setting.SystemDynamicUrl;
});
function getI18nUserName(fieldValue) {
  var itemRecord: Record<string, DynamicValue> = {
    "超级管理员": "project.SuperAdmin",
    "超級管理員": "project.SuperAdmin",
    "Super Administrator": "project.SuperAdmin",
    "Super Admin": "project.SuperAdmin"
  };
  return itemRecord[fieldValue] ? state.$t(itemRecord[fieldValue]) : fieldValue;
}
function openAddProject() {
  state.OptLoading = false;
  state.projectVisible = true;
  state.isEditStatus = 0;
  state.editProjectUUid = "";
  state.textAreValue = "";
  nextTick(function () {
    state.AddModelForm.resetFields();
  });
}
function selectImportProject() {
  state.$refs.projectImportInput && (state.$refs.projectImportInput.value = "", state.$refs.projectImportInput.click());
}
function ImportProject(event) {
    var selectedValue = event.target.files && event.target.files[0];
  if (selectedValue) {
    if (/\.proj$/i.test(selectedValue.name)) {
      var formData = new FormData();
      formData.append("file", selectedValue);
      state.importingProject = true;
      projectApi.importProject(formData).then(function (response?: DynamicValue) {
        response.data && isSuccessCode(response.data.code) ? (__message.success(state.$t("project.ImportProject") + " success", 3), state.GetProjectList()) : response.data && response.data.code === 4001 ? __message.warning("项目已存在，请不要重复导入", 3) : __message.error(state.$t("project.ImportProject") + " failed", 3);
      }).catch(function () {
        __message.error(state.$t("project.ImportProject") + " failed", 3);
      }).finally(function () {
        state.importingProject = false;
      });
    } else __message.error(state.$t("project.ImportProject") + " failed");
  }
}
function GoProject(fieldValue) {
  request.setAuthToken({
    token: fieldValue
  }, request.authModes.AUTH1);
  state.$router.push("/dashboard");
}
function editProject(entryValue, recordItem) {
  state.OptLoading = false;
  state.projectVisible = true;
  state.isEditStatus = 1;
  state.editProjectUUid = recordItem.uuid;
  nextTick(function () {
    state.textAreValue = recordItem.description;
    state.AddModelForm.setFieldsValue({
      ProjectName: recordItem.name,
      ProjectIndustry: recordItem.industry,
      description: recordItem.description
    });
  });
}
function openExportProject(dataValue, optionValue) {
  state.exportProjectItem = optionValue;
  state.exportOptions = {
    password: "",
    includeHistory: true,
    includeAlarms: true,
    includeJournals: true
  };
  state.exportVisible = true;
}
function closeExportProject() {
  state.exportVisible = false;
  state.exportProjectItem = null;
}
function ExportProject() {
  var exportProjectItemValue = state.exportProjectItem;
  if (exportProjectItemValue) {
    if (state.exportOptions.password) {
        var uuidRecord: Record<string, DynamicValue> = {
          uuid: exportProjectItemValue.uuid,
          password: String(state.exportOptions.password || ""),
          includeHistory: state.exportOptions.includeHistory,
          includeAlarms: state.exportOptions.includeAlarms,
          includeJournals: state.exportOptions.includeJournals
        };
      state.exportingProject = true;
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
                  content: state.$t("project.ExportPasswordError"),
                  key: textPayload,
                  duration: 3
                }) : __message.error({
                  content: state.$t("project.ExportProject") + " failed",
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
                  content: state.$t("project.ExportProject") + " failed",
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
                state.exportVisible = false;
                __message.success({
                  content: state.$t("project.ExportProject") + " success",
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
          return resolvedValue.apply(state, arguments as DynamicValue);
        };
      }()).catch(function () {
        __message.error({
          content: state.$t("project.ExportProject") + " failed",
          key: textPayload,
          duration: 3
        });
      }).finally(function () {
        state.exportingProject = false;
      });
    } else __message.warning(state.$t("project.ExportPasswordRequired"), 3);
  }
}
function delProject(resultValue, recordData) {
  confirm({
    title: recordData.name,
    content: state.$t("project.DelProjectTips"),
    okText: state.$t("displayModel.ConfirmOk"),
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
        isSuccessCode(response.data.code) ? (state.GetProjectList(), __message.success(state.$t("project.ProjectDelSuccess"), 3), setTimeout(function () {
          __message.destroy();
        }, 300)) : (__message.error(state.$t("project.ProjectDelFailed"), 3), setTimeout(function () {
          __message.destroy();
        }, 300));
      });
    },
    cancelText: state.$t("displayModel.ConfirmCancel"),
    onCancel: function () {}
  });
}
function doAddProject(cellValue) {
  if (state.OptLoading) return;
  state.isEditStatus == 0 ? state.addProjectModel(cellValue) : state.editProjectModel(cellValue);
}
function closeProjectModal() {
  if (state.OptLoading) return;
  state.projectVisible = false;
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
  if (state.OptLoading) return;
  eventInfo && eventInfo.preventDefault && eventInfo.preventDefault();
  state.AddModelForm.validateFields(function (rowValue?: DynamicValue) {
    if (rowValue) return;
    state.OptLoading = true;
    var uuidRecord = {
      uuid: state.editProjectUUid,
      data: {
        name: state.AddModelForm.getFieldValue("ProjectName"),
        industry: parseInt(state.AddModelForm.getFieldValue("ProjectIndustry")),
        description: state.AddModelForm.getFieldValue("description")
      }
    };
    projectApi.editProject(uuidRecord).then(function (response) {
      var responseBody: DynamicValue = response && response.data ? response.data : {};
      if (isSuccessCode(responseBody.code) || isSuccessCode(responseBody.code)) {
        state.GetProjectList();
        state.projectVisible = false;
        __message.success({
          content: state.$t("project.ProjectEditSuccess"),
          key: textPayload,
          duration: 3
        });
      } else {
        projectSubmitFailed(responseBody.msg || state.$t("project.ProjectEditFailed"));
      }
    }).catch(function (errorValue) {
      projectSubmitFailed(resolveApiErrorMessage(errorValue, state.$t("project.ProjectEditFailed")));
    }).finally(function () {
      state.OptLoading = false;
    });
  });
}
function addProjectModel(eventPayload) {
  if (state.OptLoading) return;
  eventPayload && eventPayload.preventDefault && eventPayload.preventDefault();
  state.AddModelForm.validateFields(function (payloadValue?: DynamicValue) {
    if (payloadValue) return;
    state.OptLoading = true;
    var entityRecord: Record<string, DynamicValue> = {
      name: state.AddModelForm.getFieldValue("ProjectName"),
      industry: parseInt(state.AddModelForm.getFieldValue("ProjectIndustry")),
      description: state.AddModelForm.getFieldValue("description")
    };
    projectApi.addProject(entityRecord).then(function (response) {
      var responseBody: DynamicValue = response && response.data ? response.data : {};
      if (responseBody.code == 4002 || isSuccessCode(responseBody.code)) {
        state.GetProjectList();
        state.projectVisible = false;
        __message.success({
          content: state.$t("project.ProjectAddSuccess"),
          key: textPayload,
          duration: 3
        });
      } else {
        projectSubmitFailed(responseBody.msg || state.$t("project.ProjectAddFailed"));
      }
    }).catch(function (errorValue) {
      projectSubmitFailed(resolveApiErrorMessage(errorValue, state.$t("project.ProjectAddFailed")));
    }).finally(function () {
      state.OptLoading = false;
    });
  });
}
function GetProjectList() {
  state.loading = true;
  state.projects = [];
  projectApi.getProjectList().then(function (response) {
    state.loading = false;
    isSuccessCode(response.data.code) && (null == response.data.list ? state.projects = [] : state.projects = response.data.list);
  }).finally(function () {
    state.loading = false;
  });
}
function formatDate(itemValue) {
  return dateUtils.formatDateTimeValue(itemValue, "yyyy-MM-dd hh:mm:ss");
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
const refsList: Record<string, DynamicValue> = { "projectImportInput": __ref_projectImportInput };
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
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
  state.GetProjectList();
})();
defineExpose(state);</script>
<style src="@/styles/views/system/Project.css"></style>
