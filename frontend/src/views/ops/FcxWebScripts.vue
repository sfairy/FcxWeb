<template>

<a-card class="view-fcxweb-scripts">
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="(event) => { addVisible=true,isEdit=false; }">
      {{ $t('dataModel.newModel') }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="refresh()">
        {{ $t('dataModel.refModel') }}</a-button>
      </a-space>
      <a-spin class="u-padding-1px" :spinning="messageShowLoad" tip="Loading...">
        <a-table rowKey="ScriptName" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
            <template #ScriptType="slotScope">
              <div>
                <template v-if="0==slotScope">
                  <span>
                    {{ $t('FcxWebScripts.ScriptAuto') }}</span>
                  </template>
                  <template v-else>
                    <template v-if="1==slotScope">
                      <span>
                        {{ $t('FcxWebScripts.ScriptHandle') }}</span>
                      </template>
                    </template>
                  </div>
                </template>
                <template #action="slotScope, slotData">
                  <div>
                    <a class="u-color-e89924" @click="doSysScript(slotData.ScriptUuid)">
                      <icon-font type="icon-gongjulan-zhihang">
                      </icon-font>
                      {{ $t('FcxWebScripts.ExecScript') }}</a>
                      |
                      <template v-if="0==slotData.IsDisable">
                        <a class="u-color-d81e06" @click="DoDisableSysScript(slotData.ScriptUuid,slotData.IsDisable)">
                          <icon-font type="icon-jinzhitishi">
                          </icon-font>
                          <span>
                            {{ $t('FcxWebScripts.DisableScript') }}</span>
                          </a>
                        </template>
                        <template v-if="1==slotData.IsDisable">
                          <a class="u-color-1296db" @click="DoDisableSysScript(slotData.ScriptUuid,slotData.IsDisable)">
                            <icon-font type="icon-cangpeitubiao_qiyong">
                            </icon-font>
                            <span>
                              {{ $t('FcxWebScripts.EnableScript') }}</span>
                            </a>
                          </template>
                          |
                          <a class="u-color-13c2c2" @click="GoToEdit(slotData)">
                            <AppIcon name="edit">
                            </AppIcon>
                            {{ $t('dataModel.modelDetail') }}</a>
                            |
                            <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(slotData.ScriptUuid)">
                              <template #icon><AppIcon class="u-color-red" name="question-circle-o" >
                              </AppIcon></template>
                              <AppIcon name="delete" theme="twoTone" two-tone-color="#eb2f96">
                              </AppIcon>
                              <a class="u-color-eb2f96">
                                {{ $t('dataModel.delete') }}</a>
                              </a-popconfirm>
                            </div>
                          </template>
                        </a-table>
                      </a-spin>
                      <a-drawer :title="isEdit?$t('FcxWebScripts.editScript'):$t('FcxWebScripts.addScript')" :width="800" :open="addVisible" root-class-name="drawer-body-bottom-80" @close="onClose">
                        <a-form ref="__form_ref_PlanForm" :model="PlanForm.model"  layout="vertical">
                          <a-row :gutter="16">
                            <a-col :span="8">
                              <a-form-item :name="'ScriptName'" :rules="[{required:true,message:$t('FcxWebScripts.ScriptName'),whitespace:true}]" :label="$t('FcxWebScripts.ScriptName')">
                                <a-input v-model:value="PlanForm.model['ScriptName']" autocomplete="autocomplete" >
                                </a-input>
                              </a-form-item>
                            </a-col>
                            <a-col :span="8">
                              <a-form-item :name="'ScriptType'" :rules="[{type:'number',required:true,message:$t('FcxWebScripts.ScriptType'),whitespace:true}]" :label="$t('FcxWebScripts.ScriptType')">
                                <a-select v-model:value="PlanForm.model['ScriptType']" autocomplete="autocomplete"  @change="chargeScriptType">
                                  <a-select-option :value="0" :key="0">
                                    {{ $t('FcxWebScripts.ScriptAuto') }}</a-select-option>
                                    <a-select-option :value="1" :key="1">
                                      {{ $t('FcxWebScripts.ScriptHandle') }}</a-select-option>
                                    </a-select>
                                  </a-form-item>
                                </a-col>
                                <template v-if="0==ScriptType">
                                  <a-col :span="8">
                                    <a-form-item :name="'ScriptDelay'" :rules="[{required:false,message:$t('FcxWebScripts.ScriptDelay'),whitespace:true}]" :label="$t('FcxWebScripts.ScriptDelay')">
                                      <a-input v-model:value="PlanForm.model['ScriptDelay']" autocomplete="autocomplete" >
                                      </a-input>
                                    </a-form-item>
                                  </a-col>
                                </template>
                              </a-row>
                              <a-row :gutter="16">
                                <a-col :span="24">
                                  <a-form-item :label="$t('FcxWebScripts.ScriptContent')" :tooltip="$t('status.tooltipFullscreen')">
                                    <template v-if="isCharge">
                                      <code-editor :editorValue="CodeContent" language="javascript" @input="changeTextarea">
                                      </code-editor>
                                    </template>
                                    <template v-if="isFullscreen">
                                      <a-button class="fullscreen-btn" @click="toggleEditorFullscreen">
                                        退出全屏</a-button>
                                      </template>
                                    </a-form-item>
                                  </a-col>
                                </a-row>
                                <a-row :gutter="16">
                                  <a-col :span="24">
                                    <a-form-item :name="'ScriptDes'" :rules="[{required:true,message:$t('FcxWebScripts.ScriptDes'),whitespace:true}]" :label="$t('FcxWebScripts.ScriptDes')">
                                      <a-textarea v-model:value="PlanForm.model['ScriptDes']" autocomplete="autocomplete" >
                                      </a-textarea>
                                    </a-form-item>
                                  </a-col>
                                </a-row>
                              </a-form>
                              <div class="drawer-footer-bar">
                                <a-button class="u-margin-right-8px" type="danger" @click="CheckScript">
                                  {{ $t('FcxWebScripts.ScriptCheck') }}</a-button>
                                  <template v-if="!(isEdit)">
                                    <a-button class="u-margin-right-8px" type="primary" @click="AddScript()">
                                      {{ $t('TaskPlan.TaskAdd') }}</a-button>
                                    </template>
                                    <template v-if="isEdit">
                                      <a-button class="u-margin-right-8px" type="primary" @click="EditScript()">
                                        {{ $t('TaskPlan.TaskEdit') }}</a-button>
                                      </template>
                                      <a-button @click="onClose">
                                        {{ $t('device.CancelButton') }}</a-button>
                                      </div>
                                    </a-drawer>
                                  </a-card>

</template>

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import CommonEditorComponent from "@/components/common/CommonEditor.vue";
import * as systemApi from "@/api/services/SystemApi";
import * as scriptApi from "@/api/services/ScriptApi";
import type { DynamicValue } from "@/types/dynamic";
import * as dateUtils from "@/utils/date";
defineOptions({ name: "ScriptsList" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const codeEditor = CommonEditorComponent;
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_PlanForm = __ref(null);
const __form_ref_editForm = __ref(null);
const PlanForm = __createLegacyForm({ formRef: __form_ref_PlanForm }) as unknown as Record<string, DynamicValue>;
const editForm = __createLegacyForm({ formRef: __form_ref_editForm }) as unknown as Record<string, DynamicValue>;
const isFullscreen = __ref(undefined);
const pagination = __ref(undefined);
const ScriptType = __ref(undefined);
const isCharge = __ref(undefined);
const CodeContent = __ref(undefined);
const isEdit = __ref(undefined);
const messageShowLoad = __ref(undefined);
const advanced = __ref(undefined);
const refIconLoading = __ref(undefined);
const columns = __ref(undefined);
const dataSource = __ref(undefined);
const addVisible = __ref(undefined);
const error = __ref(undefined);
const editUuid = __ref(undefined);
const editVisible = __ref(undefined);
const textAreValue = __ref(undefined);
const componentContext = __ref(undefined);
const fieldValue = __ref(undefined);
function toggleEditorFullscreen() {
  __state.isFullscreen = !__state.isFullscreen;
  var querySelectorValue: DynamicValue = document.querySelector(".CodeMirror");
  __state.isFullscreen ? querySelectorValue.classList.add("editor-fullscreen") : querySelectorValue.classList.remove("editor-fullscreen");
}
function chargeScriptType(fieldValue) {
  __state.ScriptType = fieldValue;
}
function changeTextarea(entryValue) {
  __state.CodeContent = entryValue;
}
function onClose() {
  __state.addVisible = false;
}
function doSysScript(dataValue) {
  var itemList: DynamicValue[] = [],
    componentInstance = __state;
  itemList.push(dataValue);
  var scriptRecord: Record<string, DynamicValue> = {
    Script: itemList
  };
  systemApi.execSysScript(scriptRecord).then(function (response?: DynamicValue) {
    componentInstance.settingLoading = false;
    response.data.code == 0 ? (__message.success(componentInstance.$t(response.data.msg)), componentInstance.settingVisible = false) : __message.error(componentInstance.$t(response.data.msg));
  }).catch(function (optionValue?: DynamicValue) {
    componentInstance.settingLoading = false;
    __message.error(componentInstance.$t("readData.SetFailed"));
  }).finally(function () {
    componentInstance.settingLoading = false;
  });
}
function DoDisableSysScript(resultValue, selectedValue) {
  var componentInstance = __state,
    uuidRecord: Record<string, DynamicValue> = {
      uuid: resultValue,
      disable: void 0 === (selectedValue = selectedValue ? 0 : 1) ? 1 : selectedValue
    };
  systemApi.disableScript(uuidRecord).then(function (response) {
    componentInstance.settingLoading = false;
    response.data.code == 200 ? (__message.success(componentInstance.$t("status.msgSuccess")), componentInstance.settingVisible = false, componentInstance.GetScriptList()) : __message.error(componentInstance.$t(response.data.msg));
  }).catch(function (cellValue?: DynamicValue) {
    componentInstance.settingLoading = false;
    __message.error(componentInstance.$t("readData.SetFailed"));
  }).finally(function () {
    componentInstance.settingLoading = false;
  });
}
function GetScriptList() {
  var componentInstance = __state;
  __state.dataSource = [];
  scriptApi.getScriptList().then(function (response) {
    componentInstance.refIconLoading = false;
    response.data.code == 200 ? (componentInstance.dataSource = response.data.list, componentInstance.addVisible = false) : response.data.code == 2001 ? __message.error(componentInstance.$t("displayModel.ModelExist"), 3) : response.data.code == 2003 && __message.error(componentInstance.$t("displayModel.AddModelFailed"), 3);
  });
}
function AddScript() {
  var componentInstance = __state;
  __state.PlanForm.validateFields(function (payloadValue?: DynamicValue) {
    if (!payloadValue) {
      var scriptNameRecord: Record<string, DynamicValue> = {
        ScriptName: componentInstance.PlanForm.getFieldValue("ScriptName"),
        Delay: parseInt(componentInstance.PlanForm.getFieldValue("ScriptDelay")),
        ScriptContent: componentInstance.CodeContent,
        ScriptType: parseInt(componentInstance.PlanForm.getFieldValue("ScriptType")),
        Description: componentInstance.PlanForm.getFieldValue("ScriptDes")
      };
      scriptApi.addScript(scriptNameRecord).then(function (response) {
        response.data.code == 2002 ? (componentInstance.GetScriptList(), componentInstance.addVisible = false, __message.success(componentInstance.$t("FcxWebScripts.ScriptAddSuccess"), 3)) : __message.error(componentInstance.$t("FcxWebScripts.ScriptAddFailed"), 3);
      });
    }
  });
}
function EditScript() {
  var componentInstance = __state;
  __state.PlanForm.validateFields(function (fieldValue) {
    if (!fieldValue) {
      var uuidRecord = {
        Uuid: componentInstance.EditUUid,
        data: {
          ScriptName: componentInstance.PlanForm.getFieldValue("ScriptName"),
          Delay: parseInt(componentInstance.PlanForm.getFieldValue("ScriptDelay")),
          ScriptContent: componentInstance.CodeContent,
          ScriptType: parseInt(componentInstance.PlanForm.getFieldValue("ScriptType")),
          Description: componentInstance.PlanForm.getFieldValue("ScriptDes")
        }
      };
      scriptApi.editScript(uuidRecord).then(function (response) {
        response.data.code == 200 ? (componentInstance.GetScriptList(), componentInstance.addVisible = false, __message.success(componentInstance.$t("FcxWebScripts.ScriptEditSuccess"), 3)) : __message.error(componentInstance.$t("FcxWebScripts.ScriptEditFailed"), 3);
      });
    }
  });
}
function GoToEdit(scriptTypeValue) {
  var componentInstance = __state;
  componentInstance.isCharge = false;
  __state.isEdit = true;
  __state.ScriptType = scriptTypeValue.ScriptType;
  __state.addVisible = true;
  componentInstance.EditUUid = scriptTypeValue.ScriptUuid;
  componentInstance.CodeContent = scriptTypeValue.ScriptContent;
  setTimeout(function () {
    componentInstance.isCharge = true;
    componentInstance.PlanForm.setFieldsValue({
      ScriptName: scriptTypeValue.ScriptName,
      ScriptDelay: scriptTypeValue.Delay.toString(),
      ScriptType: scriptTypeValue.ScriptType,
      ScriptDes: scriptTypeValue.Description
    });
  }, 200);
}
function refresh() {
  __state.refIconLoading = true;
  __state.GetScriptList();
}
function ChargeTaskContent(fieldValue) {
  __state.TaskContent = fieldValue;
}
function deleteRecord(fieldValue) {
  var componentInstance = __state,
    scriptUuidRecord: Record<string, DynamicValue> = {
      ScriptUuid: fieldValue
    };
  scriptApi.delScript(scriptUuidRecord).then(function (response) {
    response.data.code == 200 ? (componentInstance.GetScriptList(), componentInstance.addVisible = false, __message.success(componentInstance.$t("FcxWebScripts.ScriptDelSuccess"), 3)) : __message.error(componentInstance.$t("FcxWebScripts.ScriptDelFailed"), 3);
  });
}
function CheckScript() {
  var componentInstance = __state,
    scriptRecord = {
      Script: componentInstance.CodeContent
    };
  scriptApi.checkScript(scriptRecord).then(function (response) {
    response.data.code < 0 ? __message.error(response.data.msg, 3) : __message.success(componentInstance.$t("FcxWebScripts.ScriptCheckResult") + response.data.msg, 3);
  });
}
function formatDate(itemValue) {
  return dateUtils.formatDateTimeValue(itemValue, "yyyy-MM-dd hh:mm:ss");
}
function TaskPlanFilters(fieldValue, taskExecPlanListValue) {
  for (var localValue = fieldValue, textPayload = "", derivedList = (localValue = localValue.split(" "))[5].split(","), numericValue = 0; numericValue < derivedList.length; numericValue++) for (var numericValue2 = 0; numericValue2 < taskExecPlanListValue.TaskExecPlanList.length; numericValue2++) parseInt(derivedList[numericValue]) == taskExecPlanListValue.TaskExecPlanList[numericValue2].value && (textPayload = textPayload + taskExecPlanListValue.$t(taskExecPlanListValue.TaskExecPlanList[numericValue2].name) + ",");
  return textPayload = textPayload + localValue[2] + ":" + localValue[1] + ":" + localValue[0];
}
const __state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
  get isFullscreen() {return isFullscreen.value;},
  set isFullscreen(v: DynamicValue) {isFullscreen.value = v;},
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
  get ScriptType() {return ScriptType.value;},
  set ScriptType(v: DynamicValue) {ScriptType.value = v;},
  get isCharge() {return isCharge.value;},
  set isCharge(v: DynamicValue) {isCharge.value = v;},
  get CodeContent() {return CodeContent.value;},
  set CodeContent(v: DynamicValue) {CodeContent.value = v;},
  get isEdit() {return isEdit.value;},
  set isEdit(v: DynamicValue) {isEdit.value = v;},
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get advanced() {return advanced.value;},
  set advanced(v: DynamicValue) {advanced.value = v;},
  get refIconLoading() {return refIconLoading.value;},
  set refIconLoading(v: DynamicValue) {refIconLoading.value = v;},
  get columns() {return columns.value;},
  set columns(v: DynamicValue) {columns.value = v;},
  get dataSource() {return dataSource.value;},
  set dataSource(v: DynamicValue) {dataSource.value = v;},
  get addVisible() {return addVisible.value;},
  set addVisible(v: DynamicValue) {addVisible.value = v;},
  get error() {return error.value;},
  set error(v: DynamicValue) {error.value = v;},
  get editUuid() {return editUuid.value;},
  set editUuid(v: DynamicValue) {editUuid.value = v;},
  get editVisible() {return editVisible.value;},
  set editVisible(v: DynamicValue) {editVisible.value = v;},
  get textAreValue() {return textAreValue.value;},
  set textAreValue(v: DynamicValue) {textAreValue.value = v;},
  get componentContext() {return componentContext.value;},
  set componentContext(v: DynamicValue) {componentContext.value = v;},
  get fieldValue() {return fieldValue.value;},
  set fieldValue(v: DynamicValue) {fieldValue.value = v;},
  get PlanForm() {return PlanForm;},
  get editForm() {return editForm;},
  toggleEditorFullscreen: toggleEditorFullscreen,
  chargeScriptType: chargeScriptType,
  changeTextarea: changeTextarea,
  onClose: onClose,
  doSysScript: doSysScript,
  DoDisableSysScript: DoDisableSysScript,
  GetScriptList: GetScriptList,
  AddScript: AddScript,
  EditScript: EditScript,
  GoToEdit: GoToEdit,
  refresh: refresh,
  ChargeTaskContent: ChargeTaskContent,
  deleteRecord: deleteRecord,
  CheckScript: CheckScript,
  formatDate: formatDate,
  TaskPlanFilters: TaskPlanFilters
};
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
isFullscreen.value = false;
pagination.value = {
  pageSize: 15,
  showSizeChanger: true
};
ScriptType.value = 0;
isCharge.value = true;
CodeContent.value = "";
isEdit.value = false;
messageShowLoad.value = false;
advanced.value = true;
refIconLoading.value = false;
columns.value = [{
  width: "10%",
  slotName: "FcxWebScripts.ScriptName",
  scopedSlots: {
    customRender: "ScriptName",
    title: "FcxWebScripts.ScriptName"
  },
  dataIndex: "ScriptName"
}, {
  slotName: "FcxWebScripts.ScriptType",
  width: "10%",
  scopedSlots: {
    customRender: "ScriptType",
    title: "FcxWebScripts.ScriptType"
  },
  dataIndex: "ScriptType"
}, {
  slotName: "FcxWebScripts.ScriptDes",
  width: "30%",
  scopedSlots: {
    customRender: "Description",
    title: "FcxWebScripts.ScriptDes"
  },
  dataIndex: "Description"
}, {
  width: "15%",
  slotName: "dataModel.modelTableOpt",
  scopedSlots: {
    customRender: "action",
    title: "dataModel.modelTableOpt"
  }
}];
dataSource.value = [];
addVisible.value = false;
error.value = "";
editUuid.value = "";
editVisible.value = false;
textAreValue.value = "";
componentContext.value = this;
fieldValue.value = 1;
(PlanForm as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "ScriptType": 0 });
__onMounted(function () {

});
__onActivated(function () {
  __state._hasBeenActivated && (__state.dataSource = [], __state.GetScriptList());
  __state._hasBeenActivated = true;
});
(() => {
  __state.dataSource = [];
  __state.GetScriptList();
})();
defineExpose(__state);</script>
<style src="@/styles/views/ops/FcxWebScripts.css"></style>
