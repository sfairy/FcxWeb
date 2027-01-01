<template>

<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="addModel">
      {{ $t('dataModel.RESTFulData.AddModel') }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="refresh()">
        {{ $t('dataModel.refModel') }}</a-button>
      </a-space>
      <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
        <a-table rowKey="key" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
            <template #no="slotScope, slotData, slotPosition">
              {{ slotPosition+1 }}</template>
              <template #OPCUAConnectType="slotScope">
                <div>
                  <template v-if="1==slotScope">
                    <span>
                      {{ $t('dataModel.opcuaModel.connectionTcp') }}</span>
                    </template>
                    <template v-else>
                      <template v-if="2==slotScope">
                        <span>
                          {{ $t('dataModel.opcuaModel.connectionHttps') }}</span>
                        </template>
                      </template>
                    </div>
                  </template>
                  <template #OPCUAAuthModes="slotScope">
                    <div>
                      <template v-if="1==slotScope">
                        <span>
                          {{ $t('dataModel.opcuaModel.AuthenticationAnonymous') }}</span>
                        </template>
                        <template v-else>
                          <template v-if="2==slotScope">
                            <span>
                              {{ $t('dataModel.opcuaModel.AuthenticationUserPassword') }}</span>
                            </template>
                            <template v-else>
                              <template v-if="3==slotScope">
                                <span>
                                  {{ $t('dataModel.opcuaModel.AuthenticationCertificate') }}</span>
                                </template>
                              </template>
                            </template>
                          </div>
                        </template>
                        <template #action="slotScope, slotData">
                          <div>
                            <router-link style="color: #13C2C2" to="" @click="GoToEdit(slotData)">
                              <AppIcon name="edit">
                              </AppIcon>
                              {{ $t('dataModel.modelDetail') }}</router-link>
                              |
                              <router-link style="color: darkorange" :to="'/DeviceModel/VirtualDeviceData/'.concat(slotData.key)">
                                <AppIcon name="unordered-list">
                                </AppIcon>
                                {{ $t('dataModel.opcuaModel.NodeIDConfig') }}</router-link>
                                |
                                <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(slotData.key)">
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
                          <a-modal :title="IsEdit?$t('dataModel.RESTFulData.EditModel'):$t('dataModel.RESTFulData.AddModel')" v-model:open="AddVisible" @ok="onAddSubmit">
                            <a-form ref="__form_ref_RESTFulForm" :model="RESTFulForm.model"  :label-col="{span:6}" :wrapper-col="{span:15}">
                              <a-alert style="margin-bottom: 24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
                              </a-alert>
                              <a-form-item :name="'name'" :rules="[{required:true,message:$t('dataModel.static.DataName'),whitespace:true}]" :label="$t('dataModel.RESTFulData.ModelName')">
                                <a-input v-model:value="RESTFulForm.model['name']" autocomplete="autocomplete" >
                                </a-input>
                              </a-form-item>
                              <a-form-item :name="'configurationModel'" :rules="[{required:false,message:$t('device.deviceConfigurationModelName')}]" :label="$t('device.deviceConfigurationModelName')">
                                <a-select v-model:value="RESTFulForm.model['configurationModel']"  @select="GetDisplayPage">
                                  <template :key="index" v-for="(item, index) in configurationModel">
                                    <a-select-option :value="item.uuid" >
                                      {{ item.name }}</a-select-option>
                                    </template>
                                  </a-select>
                                </a-form-item>
                                <a-form-item :name="'configurationPageUUID'" :rules="[{required:false,message:$t('device.deviceConfigurationPageName')}]" :label="$t('device.deviceConfigurationPageName')">
                                  <a-select v-model:value="RESTFulForm.model['configurationPageUUID']" >
                                    <template :key="index" v-for="(item, index) in displayPageList">
                                      <a-select-option :value="item.value" >
                                        {{ item.label }}</a-select-option>
                                      </template>
                                    </a-select>
                                  </a-form-item>
                                  <a-form-item :name="'description'" :rules="[{required:true,message:$t('dataModel.static.DataDec')}]" :label="$t('dataModel.static.DataDec')">
                                    <Mtextarea v-model="RESTFulForm.model['description']" rows="4" :showWordLimit="true" :maxLength="100" :autoSize="false"  >
                                    </Mtextarea>
                                  </a-form-item>
                                </a-form>
                              </a-modal>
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
import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import * as virtualDeviceApi from "@/api/services/VirtualDeviceApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "VirtualDeviceModel" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const Mtextarea = TextareaWithCountComponent;
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_RESTFulForm = __ref(null);
const RESTFulForm = __createLegacyForm({ formRef: __form_ref_RESTFulForm }) as unknown as Record<string, DynamicValue>;
const pagination = __ref(undefined);
const AddVisible = __ref(undefined);
const messageShowLoad = __ref(undefined);
const advanced = __ref(undefined);
const refIconLoading = __ref(undefined);
const columns = __ref(undefined);
const dataSource = __ref(undefined);
const configurationModel = __ref(undefined);
const displayPageList = __ref(undefined);
const IsEdit = __ref(undefined);
const EditUuid = __ref(undefined);
const selectedRows = __ref(undefined);
const textAreValue = __ref(undefined);
const error = __ref(undefined);
function addModel() {
  sfcVm.AddVisible = true;
  sfcVm.IsEdit = false;
  sfcVm.EditUuid = "";
  sfcVm.textAreValue = "";
  sfcVm.RESTFulForm.setFieldsValue({
    name: "",
    description: "",
    configurationModel: "",
    configurationPageUUID: ""
  });
}
function GoToEdit(recordItem) {
  var componentInstance = sfcVm;
  componentInstance.AddVisible = true;
  "" != recordItem.configUid && sfcVm.GetDisplayPage(recordItem.configUid);
  setTimeout(function () {
    componentInstance.IsEdit = true;
    componentInstance.EditUuid = recordItem.key;
    componentInstance.textAreValue = recordItem.modelDec;
    componentInstance.RESTFulForm.setFieldsValue({
      name: recordItem.modelName,
      description: recordItem.modelDec,
      configurationModel: recordItem.configUid,
      configurationPageUUID: recordItem.PageUUID
    });
  }, 500);
}
function GetDisplayPage(itemValue) {
  var muidRecord: Record<string, DynamicValue> = {
      muid: itemValue
    },
    componentInstanceSecondary = sfcVm;
  displayModelApi.getDisplayModelLayerData(muidRecord).then(function (response?: DynamicValue) {
    if (componentInstanceSecondary.displayPageList = [], response.data.code == 0) {
      var layerValue = response.data.layer;
      if (layerValue.length > 0) for (var numericValue = 0; numericValue < layerValue.length; numericValue++) {
        var resultRecord: DynamicValue = {};
        resultRecord.label = layerValue[numericValue].PageName;
        resultRecord.value = layerValue[numericValue].PageId;
        resultRecord.pageType = layerValue[numericValue].PageType;
        resultRecord.pageModelUuid = layerValue[numericValue].modelId;
        componentInstanceSecondary.displayPageList.push(resultRecord);
      }
    }
  });
}
function getConfigurationModel() {
  sfcVm.configurationModel = [];
  var componentInstanceTertiary = sfcVm;
  displayModelApi.displayModelList({
    DisplayType: 1
  }).then(function (responseSecondary?: DynamicValue) {
    var resultRecordSecondary: DynamicValue = {};
    if (null != responseSecondary.data.list) {
      for (var numericValueSecondary = 0; numericValueSecondary < responseSecondary.data.list.length; numericValueSecondary++) {
        resultRecordSecondary.name = responseSecondary.data.list[numericValueSecondary].name;
        resultRecordSecondary.description = responseSecondary.data.list[numericValueSecondary].description;
        resultRecordSecondary.uuid = responseSecondary.data.list[numericValueSecondary].displayUid;
        componentInstanceTertiary.configurationModel.push(resultRecordSecondary);
        resultRecordSecondary = {};
      }
    }
  });
}
function onAddSubmit(event) {
  var componentInstanceQuaternary = sfcVm;
  event.preventDefault();
  var componentInstanceQuinary = sfcVm;
  sfcVm.IsEdit ? sfcVm.RESTFulForm.validateFields(function (currentValue?: DynamicValue) {
    if (!currentValue) {
      componentInstanceQuaternary.messageShowLoad = true;
      var uuidRecord: Record<string, DynamicValue> = {
        uuid: componentInstanceQuinary.EditUuid,
        data: {
          name: componentInstanceQuaternary.RESTFulForm.getFieldValue("name"),
          dec: componentInstanceQuaternary.RESTFulForm.getFieldValue("description"),
          configUid: componentInstanceQuaternary.RESTFulForm.getFieldValue("configurationModel"),
          PageUUID: componentInstanceQuaternary.RESTFulForm.getFieldValue("configurationPageUUID"),
          type: 480
        }
      };
      virtualDeviceApi.editVirtualDeviceModel(uuidRecord).then(function (responseTertiary?: DynamicValue) {
        componentInstanceQuinary.messageShowLoad = false;
        responseTertiary.data.code == 200 ? __message.success(componentInstanceQuinary.$t("dataModel.editSuccess"), 3) : __message.error(componentInstanceQuinary.$t("dataModel.editFailed"), 3);
        componentInstanceQuinary.getModelList();
        componentInstanceQuinary.AddVisible = false;
      }).catch(function () {
        componentInstanceQuinary.messageShowLoad = false;
        __message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
      });
    }
  }) : sfcVm.RESTFulForm.validateFields(function (fieldValue?: DynamicValue) {
    if (!fieldValue) {
      componentInstanceQuaternary.logging = true;
      var entityRecord: Record<string, DynamicValue> = {
        name: componentInstanceQuaternary.RESTFulForm.getFieldValue("name"),
        dec: componentInstanceQuaternary.RESTFulForm.getFieldValue("description"),
        configUid: componentInstanceQuaternary.RESTFulForm.getFieldValue("configurationModel"),
        PageUUID: componentInstanceQuaternary.RESTFulForm.getFieldValue("configurationPageUUID"),
        type: 480
      };
      virtualDeviceApi.addVirtualDeviceModel(entityRecord).then(function (responseQuaternary?: DynamicValue) {
        componentInstanceQuinary.messageShowLoad = false;
        responseQuaternary.data.code == 2002 && __message.success(componentInstanceQuinary.$t("dataModel.modelAddSuccess"), 3);
        componentInstanceQuinary.AddVisible = false;
        componentInstanceQuinary.getModelList();
      }).catch(function () {
        componentInstanceQuinary.messageShowLoad = false;
        __message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
      });
    }
  });
}
function refresh() {
  sfcVm.refIconLoading = true;
  sfcVm.getModelList();
}
function getModelList() {
  sfcVm.dataSource = [];
  var componentInstanceSenary = sfcVm;
  sfcVm.messageShowLoad = true;
  virtualDeviceApi.getVirtualDeviceModelList({
    type: 480
  }).then(function (responseQuinary?: DynamicValue) {
    var resultRecordTertiary: DynamicValue = {};
    if (componentInstanceSenary.refIconLoading = false, componentInstanceSenary.messageShowLoad = false, null != responseQuinary.data.list) {
      for (var numericValueTertiary = 0; numericValueTertiary < responseQuinary.data.list.length; numericValueTertiary++) {
        resultRecordTertiary.key = responseQuinary.data.list[numericValueTertiary].uuid;
        resultRecordTertiary.no = numericValueTertiary + 1;
        resultRecordTertiary.modelName = responseQuinary.data.list[numericValueTertiary].name;
        resultRecordTertiary.modelDec = responseQuinary.data.list[numericValueTertiary].dec;
        resultRecordTertiary.configUid = responseQuinary.data.list[numericValueTertiary].configUid;
        resultRecordTertiary.PageUUID = responseQuinary.data.list[numericValueTertiary].PageUUID;
        componentInstanceSenary.dataSource.push(resultRecordTertiary);
        resultRecordTertiary = {};
      }
    }
  }).catch(function () {
    componentInstanceSenary.messageShowLoad = false;
    __message.error(componentInstanceSenary.$t("loginPage.serverError"), 3);
  });
}
function deleteRecord(entryValue) {
  var uuidRecordSecondary: Record<string, DynamicValue> = {
      uuid: entryValue
    },
    componentInstanceSeptenary = sfcVm;
  virtualDeviceApi.delVirtualDeviceModel(uuidRecordSecondary).then(function (responseSenary?: DynamicValue) {
    responseSenary.data.code == 200 ? (componentInstanceSeptenary.dataSource = componentInstanceSeptenary.dataSource.filter(function (entryItem?: DynamicValue) {
      return entryItem.key !== entryValue;
    }), componentInstanceSeptenary.selectedRows = componentInstanceSeptenary.selectedRows.filter(function (entryItemSecondary?: DynamicValue) {
      return entryItemSecondary.key !== entryValue;
    })) : responseSenary.data.code == 2004 && __message.error(componentInstanceSeptenary.$t("dataModel.modelBand"));
  });
}
const __state: Record<string, DynamicValue> = {
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
  get AddVisible() {return AddVisible.value;},
  set AddVisible(v: DynamicValue) {AddVisible.value = v;},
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
  get configurationModel() {return configurationModel.value;},
  set configurationModel(v: DynamicValue) {configurationModel.value = v;},
  get displayPageList() {return displayPageList.value;},
  set displayPageList(v: DynamicValue) {displayPageList.value = v;},
  get IsEdit() {return IsEdit.value;},
  set IsEdit(v: DynamicValue) {IsEdit.value = v;},
  get EditUuid() {return EditUuid.value;},
  set EditUuid(v: DynamicValue) {EditUuid.value = v;},
  get selectedRows() {return selectedRows.value;},
  set selectedRows(v: DynamicValue) {selectedRows.value = v;},
  get textAreValue() {return textAreValue.value;},
  set textAreValue(v: DynamicValue) {textAreValue.value = v;},
  get error() {return error.value;},
  set error(v: DynamicValue) {error.value = v;},
  get RESTFulForm() {return RESTFulForm;},
  addModel: addModel,
  GoToEdit: GoToEdit,
  GetDisplayPage: GetDisplayPage,
  getConfigurationModel: getConfigurationModel,
  onAddSubmit: onAddSubmit,
  refresh: refresh,
  getModelList: getModelList,
  deleteRecord: deleteRecord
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
AddVisible.value = false;
messageShowLoad.value = false;
advanced.value = true;
refIconLoading.value = false;
columns.value = [{
  width: "10%",
  slotName: "dataModel.modelTableIndex",
  scopedSlots: {
    customRender: "no",
    title: "dataModel.modelTableIndex"
  },
  dataIndex: "no"
}, {
  width: "20%",
  slotName: "dataModel.modelName",
  scopedSlots: {
    customRender: "modelName",
    title: "dataModel.modelName"
  },
  dataIndex: "modelName"
}, {
  slotName: "dataModel.modelDec",
  width: "40%",
  scopedSlots: {
    customRender: "modelDec",
    title: "dataModel.modelDec"
  },
  dataIndex: "modelDec"
}, {
  slotName: "dataModel.modelTableOpt",
  scopedSlots: {
    customRender: "action",
    title: "dataModel.modelTableOpt"
  }
}];
dataSource.value = [];
configurationModel.value = [];
displayPageList.value = [];
IsEdit.value = false;
EditUuid.value = "";
selectedRows.value = [];
textAreValue.value = "";
error.value = "";
__onMounted(function () {

});
__onActivated(function () {
  sfcVm._hasBeenActivated && (sfcVm.dataSource = [], sfcVm.getModelList());
  sfcVm._hasBeenActivated = true;
});
(() => {
  sfcVm.getConfigurationModel();
  sfcVm.dataSource = [];
  sfcVm.getModelList();
})();
defineExpose(sfcVm);</script>
<style src="@/styles/views/device/VirtualDevice.css"></style>
