<template>

<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="(event) => { addVisible=true,isEdit=false; }">
      {{ $t('dataModel.newModel') }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="refresh()">
        {{ $t('dataModel.refModel') }}</a-button>
      </a-space>
      <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
        <a-table rowKey="TempleteName" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
            <template #TempleteContent="slotScope">
              <div>
                <span>
                  {{ truncateString(slotScope,0,120) }}
                  <template v-if="slotScope.length>120">
                    <span>
                      .....</span>
                    </template>
                  </span>
                </div>
              </template>
              <template #action="slotScope, slotData">
                <div>
                  <a style="color: #13C2C2" @click="GoToEdit(slotData)">
                    <AppIcon name="edit">
                    </AppIcon>
                    {{ $t('dataModel.modelDetail') }}</a>
                    |
                    <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(slotData.TempleteUuid)">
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
              <a-drawer :title="isEdit?$t('ISMDataTemplete.editData'):$t('ISMDataTemplete.addData')" :width="800" :open="addVisible" :body-style="{paddingBottom:'80px'}" @close="onClose">
                <a-form ref="__form_ref_PlanForm" :model="PlanForm.model"  layout="vertical">
                  <a-row :gutter="16">
                    <a-col :span="24">
                      <a-form-item :name="'TempleteName'" :rules="[{required:true,message:$t('ISMDataTemplete.TempleteName'),whitespace:true}]" :label="$t('ISMDataTemplete.TempleteName')">
                        <a-input v-model:value="PlanForm.model['TempleteName']" autocomplete="autocomplete" >
                        </a-input>
                      </a-form-item>
                    </a-col>
                  </a-row>
                  <a-row :gutter="16">
                    <a-col :span="24">
                      <a-form-item :label="$t('ISMDataTemplete.TempleteContent')">
                        <template v-if="isCharge">
                          <code-editor :dHeight="500" :editorValue="CodeContent" language="javascript" @input="changeTextarea">
                          </code-editor>
                        </template>
                      </a-form-item>
                    </a-col>
                  </a-row>
                </a-form>
                <div :style="{position:'absolute',right:0,bottom:0,width:'100%',borderTop:'1px solid #e9e9e9',padding:'10px 16px',background:'#fff',textAlign:'right',zIndex:1}">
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
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import CommonEditorComponent from "@/components/common/CommonEditor.vue";
import * as dateFormat from "@/utils/modules/DateFormat";
import * as dataTemplateApi from "@/api/services/DataTemplateApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "DataTemplete" });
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
function truncateString(substringValue, currentValue, fieldValue) {
  return substringValue.substring(currentValue, fieldValue);
}
function changeTextarea(entryValue) {
  sfcVm.CodeContent = entryValue;
}
function onClose() {
  sfcVm.addVisible = false;
}
function GetTempleteList() {
  var componentInstance = sfcVm;
  sfcVm.dataSource = [];
  dataTemplateApi.getSystemDataTemplete().then(function (response?: DynamicValue) {
    if (componentInstance.refIconLoading = false, response.data.code == 200) {
      for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) response.data.list[numericValue].TempleteType != 1 && response.data.list[numericValue].TempleteType != 0 || componentInstance.dataSource.push(response.data.list[numericValue]);
      componentInstance.addVisible = false;
    } else response.data.code == 2001 ? __message.error(componentInstance.$t("displayModel.ModelExist"), 3) : response.data.code == 2003 && __message.error(componentInstance.$t("displayModel.AddModelFailed"), 3);
  });
}
function AddScript() {
  var componentInstanceSecondary = sfcVm;
  sfcVm.PlanForm.validateFields(function (dataValue?: DynamicValue) {
    if (!dataValue) {
      var templeteNameRecord: Record<string, DynamicValue> = {
        TempleteName: componentInstanceSecondary.PlanForm.getFieldValue("TempleteName"),
        TempleteContent: componentInstanceSecondary.CodeContent,
        TempleteType: 1
      };
      dataTemplateApi.addSystemDataTemplete(templeteNameRecord).then(function (responseSecondary?: DynamicValue) {
        responseSecondary.data.code == 2002 ? (componentInstanceSecondary.GetTempleteList(), componentInstanceSecondary.addVisible = false, __message.success(componentInstanceSecondary.$t("ISMDataTemplete.AddSuccess"), 3)) : __message.error(componentInstanceSecondary.$t("ISMDataTemplete.AddFailed"), 3);
      });
    }
  });
}
function EditScript() {
  var componentInstanceTertiary = sfcVm;
  sfcVm.PlanForm.validateFields(function (optionValue?: DynamicValue) {
    if (!optionValue) {
      var uuidRecord: Record<string, DynamicValue> = {
        Uuid: componentInstanceTertiary.EditUUid,
        data: {
          TempleteName: componentInstanceTertiary.PlanForm.getFieldValue("TempleteName"),
          TempleteContent: componentInstanceTertiary.CodeContent
        }
      };
      dataTemplateApi.editSystemDataTemplete(uuidRecord).then(function (responseTertiary?: DynamicValue) {
        responseTertiary.data.code == 200 ? (componentInstanceTertiary.GetTempleteList(), componentInstanceTertiary.addVisible = false, __message.success(componentInstanceTertiary.$t("ISMDataTemplete.EditSuccess"), 3)) : __message.error(componentInstanceTertiary.$t("ISMDataTemplete.EditFailed"), 3);
      });
    }
  });
}
function GoToEdit(templeteUuidValue) {
  var componentInstanceQuaternary = sfcVm;
  componentInstanceQuaternary.isCharge = false;
  sfcVm.isEdit = true;
  sfcVm.addVisible = true;
  componentInstanceQuaternary.EditUUid = templeteUuidValue.TempleteUuid;
  componentInstanceQuaternary.CodeContent = templeteUuidValue.TempleteContent;
  setTimeout(function () {
    componentInstanceQuaternary.isCharge = true;
    componentInstanceQuaternary.PlanForm.setFieldsValue({
      TempleteName: templeteUuidValue.TempleteName
    });
  }, 200);
}
function refresh() {
  sfcVm.refIconLoading = true;
  sfcVm.GetTempleteList();
}
function deleteRecord(inputValue) {
  var componentInstanceQuinary = sfcVm,
    templeteUuidRecord: Record<string, DynamicValue> = {
      TempleteUuid: inputValue
    };
  dataTemplateApi.delSystemDataTemplete(templeteUuidRecord).then(function (responseQuaternary?: DynamicValue) {
    responseQuaternary.data.code == 200 ? (componentInstanceQuinary.GetTempleteList(), componentInstanceQuinary.addVisible = false, __message.success(componentInstanceQuinary.$t("ISMDataTemplete.DelSuccess"), 3)) : __message.error(componentInstanceQuinary.$t("ISMDataTemplete.DelFailed"), 3);
  });
}
function formatDate(itemValue) {
  return dateFormat.formatDateTimeValue(itemValue, "yyyy-MM-dd hh:mm:ss");
}
const __state: Record<string, DynamicValue> = {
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
  truncateString: truncateString,
  changeTextarea: changeTextarea,
  onClose: onClose,
  GetTempleteList: GetTempleteList,
  AddScript: AddScript,
  EditScript: EditScript,
  GoToEdit: GoToEdit,
  refresh: refresh,
  deleteRecord: deleteRecord,
  formatDate: formatDate
};
const __refsList: Record<string, DynamicValue> = {};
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
  slotName: "ISMDataTemplete.TempleteName",
  scopedSlots: {
    customRender: "TempleteName",
    title: "ISMDataTemplete.TempleteName"
  },
  dataIndex: "TempleteName"
}, {
  slotName: "ISMDataTemplete.TempleteContent",
  width: "40%",
  scopedSlots: {
    customRender: "TempleteContent",
    title: "ISMDataTemplete.TempleteContent"
  },
  dataIndex: "TempleteContent"
}, {
  width: "10%",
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
__onMounted(function () {
  sfcVm.GetTempleteList();
});
__onActivated(function () {
  sfcVm._hasBeenActivated && sfcVm.GetTempleteList();
  sfcVm._hasBeenActivated = true;
});
(() => {

})();
defineExpose(sfcVm);</script>
<style src="@/styles/views/device/DataTemplate.css"></style>
