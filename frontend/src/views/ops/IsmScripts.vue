<template>

<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="(event) => { addVisible=true,isEdit=false; }">
      {{ $t('dataModel.newModel') }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="refresh()">
        {{ $t('dataModel.refModel') }}</a-button>
      </a-space>
      <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
        <a-table rowKey="ScriptName" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
            <template #ScriptType="slotScope">
              <div>
                <template v-if="0==slotScope">
                  <span>
                    {{ $t('ISMScripts.ScriptAuto') }}</span>
                  </template>
                  <template v-else>
                    <template v-if="1==slotScope">
                      <span>
                        {{ $t('ISMScripts.ScriptHandle') }}</span>
                      </template>
                    </template>
                  </div>
                </template>
                <template #action="slotScope, slotData">
                  <div>
                    <a style="color: #e89924" @click="doSysScript(slotData.ScriptUuid)">
                      <icon-font type="icon-gongjulan-zhihang">
                      </icon-font>
                      {{ $t('ISMScripts.ExecScript') }}</a>
                      |
                      <template v-if="0==slotData.IsDisable">
                        <a style="color: #d81e06" @click="DoDisableSysScript(slotData.ScriptUuid,slotData.IsDisable)">
                          <icon-font type="icon-jinzhitishi">
                          </icon-font>
                          <span>
                            {{ $t('ISMScripts.DisableScript') }}</span>
                          </a>
                        </template>
                        <template v-if="1==slotData.IsDisable">
                          <a style="color: #1296db" @click="DoDisableSysScript(slotData.ScriptUuid,slotData.IsDisable)">
                            <icon-font type="icon-cangpeitubiao_qiyong">
                            </icon-font>
                            <span>
                              {{ $t('ISMScripts.EnableScript') }}</span>
                            </a>
                          </template>
                          |
                          <a style="color: #13C2C2" @click="GoToEdit(slotData)">
                            <AppIcon name="edit">
                            </AppIcon>
                            {{ $t('dataModel.modelDetail') }}</a>
                            |
                            <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(slotData.ScriptUuid)">
                              <template #icon><AppIcon style="color: red" name="question-circle-o" >
                              </AppIcon></template>
                              <AppIcon name="delete" theme="twoTone" two-tone-color="#eb2f96">
                              </AppIcon>
                              <a style="color: #eb2f96">
                                {{ $t('dataModel.delete') }}</a>
                              </a-popconfirm>
                            </div>
                          </template>
                        </a-table>
                      </a-spin>
                      <a-drawer :title="isEdit?$t('ISMScripts.editScript'):$t('ISMScripts.addScript')" :width="800" :open="addVisible" :body-style="{paddingBottom:'80px'}" @close="onClose">
                        <a-form ref="__form_ref_PlanForm" :model="PlanForm.model"  layout="vertical">
                          <a-row :gutter="16">
                            <a-col :span="8">
                              <a-form-item :name="'ScriptName'" :rules="[{required:true,message:$t('ISMScripts.ScriptName'),whitespace:true}]" :label="$t('ISMScripts.ScriptName')">
                                <a-input v-model:value="PlanForm.model['ScriptName']" autocomplete="autocomplete" >
                                </a-input>
                              </a-form-item>
                            </a-col>
                            <a-col :span="8">
                              <a-form-item :name="'ScriptType'" :rules="[{type:'number',required:true,message:$t('ISMScripts.ScriptType'),whitespace:true}]" :label="$t('ISMScripts.ScriptType')">
                                <a-select v-model:value="PlanForm.model['ScriptType']" autocomplete="autocomplete"  @change="chargeScriptType">
                                  <a-select-option :value="0" :key="0">
                                    {{ $t('ISMScripts.ScriptAuto') }}</a-select-option>
                                    <a-select-option :value="1" :key="1">
                                      {{ $t('ISMScripts.ScriptHandle') }}</a-select-option>
                                    </a-select>
                                  </a-form-item>
                                </a-col>
                                <template v-if="0==ScriptType">
                                  <a-col :span="8">
                                    <a-form-item :name="'ScriptDelay'" :rules="[{required:false,message:$t('ISMScripts.ScriptDelay'),whitespace:true}]" :label="$t('ISMScripts.ScriptDelay')">
                                      <a-input v-model:value="PlanForm.model['ScriptDelay']" autocomplete="autocomplete" >
                                      </a-input>
                                    </a-form-item>
                                  </a-col>
                                </template>
                              </a-row>
                              <a-row :gutter="16">
                                <a-col :span="24">
                                  <a-form-item>
                                    <template #label><span >
                                      {{ $t('ISMScripts.ScriptContent') }}
                                      <a-tooltip :title="$t('status.tooltipFullscreen')">
                                        <AppIcon name="fullscreen" @click="toggleEditorFullscreen">
                                        </AppIcon>
                                      </a-tooltip>
                                    </span></template>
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
                                    <a-form-item :name="'ScriptDes'" :rules="[{required:true,message:$t('ISMScripts.ScriptDes'),whitespace:true}]" :label="$t('ISMScripts.ScriptDes')">
                                      <a-textarea v-model:value="PlanForm.model['ScriptDes']" autocomplete="autocomplete" >
                                      </a-textarea>
                                    </a-form-item>
                                  </a-col>
                                </a-row>
                              </a-form>
                              <div :style="{position:'absolute',right:0,bottom:0,width:'100%',borderTop:'1px solid #e9e9e9',padding:'10px 16px',background:'#fff',textAlign:'right',zIndex:1}">
                                <a-button :style="{marginRight:'8px'}" type="danger" @click="CheckScript">
                                  {{ $t('ISMScripts.ScriptCheck') }}</a-button>
                                  <template v-if="!(isEdit)">
                                    <a-button :style="{marginRight:'8px'}" type="primary" @click="AddScript()">
                                      {{ $t('TaskPlan.TaskAdd') }}</a-button>
                                    </template>
                                    <template v-if="isEdit">
                                      <a-button :style="{marginRight:'8px'}" type="primary" @click="EditScript()">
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
import { createVuexCompatible as __createVuexCompatible } from "@/stores/vuex-compat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import CommonEditorComponent from "@/components/common/CommonEditor.vue";
import * as systemApi from "@/api/services/SystemApi";
import * as dateFormat from "@/utils/modules/DateFormat";
import * as scriptApi from "@/api/services/ScriptApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "ScriptsList" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const codeEditor = CommonEditorComponent;
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createVuexCompatible();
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
  __vm.isFullscreen = !__vm.isFullscreen;
  var querySelectorValue: DynamicValue = document.querySelector(".CodeMirror");
  __vm.isFullscreen ? querySelectorValue.classList.add("editor-fullscreen") : querySelectorValue.classList.remove("editor-fullscreen");
}
function chargeScriptType(fieldValue) {
  __vm.ScriptType = fieldValue;
}
function changeTextarea(entryValue) {
  __vm.CodeContent = entryValue;
}
function onClose() {
  __vm.addVisible = false;
}
function doSysScript(dataValue) {
  var itemList: DynamicValue[] = [],
    componentInstance = __vm;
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
  var componentInstanceSecondary = __vm,
    uuidRecord: Record<string, DynamicValue> = {
      uuid: resultValue,
      disable: void 0 === (selectedValue = selectedValue ? 0 : 1) ? 1 : selectedValue
    };
  systemApi.disableScript(uuidRecord).then(function (responseSecondary?: DynamicValue) {
    componentInstanceSecondary.settingLoading = false;
    responseSecondary.data.code == 200 ? (__message.success(componentInstanceSecondary.$t("status.msgSuccess")), componentInstanceSecondary.settingVisible = false, componentInstanceSecondary.GetScriptList()) : __message.error(componentInstanceSecondary.$t(responseSecondary.data.msg));
  }).catch(function (cellValue?: DynamicValue) {
    componentInstanceSecondary.settingLoading = false;
    __message.error(componentInstanceSecondary.$t("readData.SetFailed"));
  }).finally(function () {
    componentInstanceSecondary.settingLoading = false;
  });
}
function GetScriptList() {
  var componentInstanceTertiary = __vm;
  __vm.dataSource = [];
  scriptApi.getScriptList().then(function (responseTertiary?: DynamicValue) {
    componentInstanceTertiary.refIconLoading = false;
    responseTertiary.data.code == 200 ? (componentInstanceTertiary.dataSource = responseTertiary.data.list, componentInstanceTertiary.addVisible = false) : responseTertiary.data.code == 2001 ? __message.error(componentInstanceTertiary.$t("displayModel.ModelExist"), 3) : responseTertiary.data.code == 2003 && __message.error(componentInstanceTertiary.$t("displayModel.AddModelFailed"), 3);
  });
}
function AddScript() {
  var componentInstanceQuaternary = __vm;
  __vm.PlanForm.validateFields(function (payloadValue?: DynamicValue) {
    if (!payloadValue) {
      var scriptNameRecord: Record<string, DynamicValue> = {
        ScriptName: componentInstanceQuaternary.PlanForm.getFieldValue("ScriptName"),
        Delay: parseInt(componentInstanceQuaternary.PlanForm.getFieldValue("ScriptDelay")),
        ScriptContent: componentInstanceQuaternary.CodeContent,
        ScriptType: parseInt(componentInstanceQuaternary.PlanForm.getFieldValue("ScriptType")),
        Description: componentInstanceQuaternary.PlanForm.getFieldValue("ScriptDes")
      };
      scriptApi.addScript(scriptNameRecord).then(function (responseQuaternary?: DynamicValue) {
        responseQuaternary.data.code == 2002 ? (componentInstanceQuaternary.GetScriptList(), componentInstanceQuaternary.addVisible = false, __message.success(componentInstanceQuaternary.$t("ISMScripts.ScriptAddSuccess"), 3)) : __message.error(componentInstanceQuaternary.$t("ISMScripts.ScriptAddFailed"), 3);
      });
    }
  });
}
function EditScript() {
  var componentInstanceQuinary = __vm;
  __vm.PlanForm.validateFields(function (fieldValueSecondary?: DynamicValue) {
    if (!fieldValueSecondary) {
      var uuidRecordSecondary: Record<string, DynamicValue> = {
        Uuid: componentInstanceQuinary.EditUUid,
        data: {
          ScriptName: componentInstanceQuinary.PlanForm.getFieldValue("ScriptName"),
          Delay: parseInt(componentInstanceQuinary.PlanForm.getFieldValue("ScriptDelay")),
          ScriptContent: componentInstanceQuinary.CodeContent,
          ScriptType: parseInt(componentInstanceQuinary.PlanForm.getFieldValue("ScriptType")),
          Description: componentInstanceQuinary.PlanForm.getFieldValue("ScriptDes")
        }
      };
      scriptApi.editScript(uuidRecordSecondary).then(function (responseQuinary?: DynamicValue) {
        responseQuinary.data.code == 200 ? (componentInstanceQuinary.GetScriptList(), componentInstanceQuinary.addVisible = false, __message.success(componentInstanceQuinary.$t("ISMScripts.ScriptEditSuccess"), 3)) : __message.error(componentInstanceQuinary.$t("ISMScripts.ScriptEditFailed"), 3);
      });
    }
  });
}
function GoToEdit(scriptTypeValue) {
  var componentInstanceSenary = __vm;
  componentInstanceSenary.isCharge = false;
  __vm.isEdit = true;
  __vm.ScriptType = scriptTypeValue.ScriptType;
  __vm.addVisible = true;
  componentInstanceSenary.EditUUid = scriptTypeValue.ScriptUuid;
  componentInstanceSenary.CodeContent = scriptTypeValue.ScriptContent;
  setTimeout(function () {
    componentInstanceSenary.isCharge = true;
    componentInstanceSenary.PlanForm.setFieldsValue({
      ScriptName: scriptTypeValue.ScriptName,
      ScriptDelay: scriptTypeValue.Delay.toString(),
      ScriptType: scriptTypeValue.ScriptType,
      ScriptDes: scriptTypeValue.Description
    });
  }, 200);
}
function refresh() {
  __vm.refIconLoading = true;
  __vm.GetScriptList();
}
function ChargeTaskContent(fieldValueTertiary) {
  __vm.TaskContent = fieldValueTertiary;
}
function deleteRecord(fieldValueQuaternary) {
  var componentInstanceSeptenary = __vm,
    scriptUuidRecord: Record<string, DynamicValue> = {
      ScriptUuid: fieldValueQuaternary
    };
  scriptApi.delScript(scriptUuidRecord).then(function (responseSenary?: DynamicValue) {
    responseSenary.data.code == 200 ? (componentInstanceSeptenary.GetScriptList(), componentInstanceSeptenary.addVisible = false, __message.success(componentInstanceSeptenary.$t("ISMScripts.ScriptDelSuccess"), 3)) : __message.error(componentInstanceSeptenary.$t("ISMScripts.ScriptDelFailed"), 3);
  });
}
function CheckScript() {
  var componentInstanceOctonary = __vm,
    scriptRecordSecondary: Record<string, DynamicValue> = {
      Script: componentInstanceOctonary.CodeContent
    };
  scriptApi.checkScript(scriptRecordSecondary).then(function (responseSeptenary?: DynamicValue) {
    responseSeptenary.data.code < 0 ? __message.error(responseSeptenary.data.msg, 3) : __message.success(componentInstanceOctonary.$t("ISMScripts.ScriptCheckResult") + responseSeptenary.data.msg, 3);
  });
}
function formatDate(itemValue) {
  return dateFormat.formatDateTimeValue(itemValue, "yyyy-MM-dd hh:mm:ss");
}
function TaskPlanFilters(currentValue, taskExecPlanListValue) {
  for (var localValue = currentValue, textValue = "", derivedList = (localValue = localValue.split(" "))[5].split(","), numericValue = 0; numericValue < derivedList.length; numericValue++) for (var numericValueSecondary = 0; numericValueSecondary < taskExecPlanListValue.TaskExecPlanList.length; numericValueSecondary++) parseInt(derivedList[numericValue]) == taskExecPlanListValue.TaskExecPlanList[numericValueSecondary].value && (textValue = textValue + taskExecPlanListValue.$t(taskExecPlanListValue.TaskExecPlanList[numericValueSecondary].name) + ",");
  return textValue = textValue + localValue[2] + ":" + localValue[1] + ":" + localValue[0];
}
const __state: Record<string, DynamicValue> = {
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
const __i18nProxy: DynamicValue = { get locale() {return __locale.value;}, set locale(v: DynamicValue) {__locale.value = v;}, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
const __vm: DynamicValue = new Proxy(__state, {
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
  slotName: "ISMScripts.ScriptName",
  scopedSlots: {
    customRender: "ScriptName",
    title: "ISMScripts.ScriptName"
  },
  dataIndex: "ScriptName"
}, {
  slotName: "ISMScripts.ScriptType",
  width: "10%",
  scopedSlots: {
    customRender: "ScriptType",
    title: "ISMScripts.ScriptType"
  },
  dataIndex: "ScriptType"
}, {
  slotName: "ISMScripts.ScriptDes",
  width: "30%",
  scopedSlots: {
    customRender: "Description",
    title: "ISMScripts.ScriptDes"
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
  __vm._hasBeenActivated && (__vm.dataSource = [], __vm.GetScriptList());
  __vm._hasBeenActivated = true;
});
(() => {
  __vm.dataSource = [];
  __vm.GetScriptList();
})();
defineExpose(__vm);</script>
<style src="@/styles/views/ops/IsmScripts.css"></style>
