<template>

<a-card class="view-virtual-device">
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="addModel">
      {{ $t('dataModel.RESTFulData.AddModel') }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="refresh()">
        {{ $t('dataModel.refModel') }}</a-button>
      </a-space>
      <a-spin wrapper-class-name="u-padding-1px" :spinning="messageShowLoad" tip="Loading...">
        <a-table rowKey="key" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
            <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;no&quot;) || column.key === &quot;no&quot; || column.dataIndex === &quot;no&quot; || column.slotName === &quot;no&quot;">
              {{ index+1 }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;OPCUAConnectType&quot;) || column.key === &quot;OPCUAConnectType&quot; || column.dataIndex === &quot;OPCUAConnectType&quot; || column.slotName === &quot;OPCUAConnectType&quot;">
                <div>
                  <template v-if="1==text">
                    <span>
                      {{ $t('dataModel.opcuaModel.connectionTcp') }}</span>
                    </template>
                    <template v-else>
                      <template v-if="2==text">
                        <span>
                          {{ $t('dataModel.opcuaModel.connectionHttps') }}</span>
                        </template>
                      </template>
                    </div>
                            </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;OPCUAAuthModes&quot;) || column.key === &quot;OPCUAAuthModes&quot; || column.dataIndex === &quot;OPCUAAuthModes&quot; || column.slotName === &quot;OPCUAAuthModes&quot;">
                    <div>
                      <template v-if="1==text">
                        <span>
                          {{ $t('dataModel.opcuaModel.AuthenticationAnonymous') }}</span>
                        </template>
                        <template v-else>
                          <template v-if="2==text">
                            <span>
                              {{ $t('dataModel.opcuaModel.AuthenticationUserPassword') }}</span>
                            </template>
                            <template v-else>
                              <template v-if="3==text">
                                <span>
                                  {{ $t('dataModel.opcuaModel.AuthenticationCertificate') }}</span>
                                </template>
                              </template>
                            </template>
                          </div>
                                  </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;action&quot;) || column.key === &quot;action&quot; || column.dataIndex === &quot;action&quot; || column.slotName === &quot;action&quot;">
                          <div>
                            <router-link class="u-color-13c2c2" to="" @click="GoToEdit(record)">
                              <AppIcon name="edit">
                              </AppIcon>
                              {{ $t('dataModel.modelDetail') }}</router-link>
                              |
                              <router-link class="u-color-darkorange" :to="'/DeviceModel/VirtualDeviceData/'.concat(record.key)">
                                <AppIcon name="unordered-list">
                                </AppIcon>
                                {{ $t('dataModel.opcuaModel.NodeIDConfig') }}</router-link>
                                |
                                <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(record.key)">
                                  <template #icon><AppIcon class="u-color-red" name="question-circle-o" >
                                  </AppIcon></template>
                                  <AppIcon name="delete" theme="twoTone" two-tone-color="#eb2f96">
                                  </AppIcon>
                                  <a class="u-color-eb2f96">
                                    {{ $t('dataModel.delete') }}</a>
                                  </a-popconfirm>
                                </div>
                                        </template>
            </template>
              
                  
                        
                            </a-table>
                          </a-spin>
                          <a-modal :title="IsEdit?$t('dataModel.RESTFulData.EditModel'):$t('dataModel.RESTFulData.AddModel')" v-model:open="AddVisible" @ok="onAddSubmit">
                            <a-form ref="__form_ref_RESTFulForm" :model="RESTFulForm.model"  :label-col="{span:6}" :wrapper-col="{span:15}">
                              <a-alert class="u-margin-bottom-24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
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
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import * as virtualDeviceApi from "@/api/services/VirtualDeviceApi";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "VirtualDeviceModel" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const Mtextarea = TextareaWithCountComponent;
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_RESTFulForm = ref(null);
const RESTFulForm = createLegacyForm({ formRef: __form_ref_RESTFulForm }) as unknown as Record<string, DynamicValue>;
const pagination = ref(undefined);
const AddVisible = ref(undefined);
const messageShowLoad = ref(undefined);
const advanced = ref(undefined);
const refIconLoading = ref(undefined);
const columns = ref(undefined);
const dataSource = ref(undefined);
const configurationModel = ref(undefined);
const displayPageList = ref(undefined);
const IsEdit = ref(undefined);
const EditUuid = ref(undefined);
const selectedRows = ref(undefined);
const textAreValue = ref(undefined);
const error = ref(undefined);
function addModel() {
  state.AddVisible = true;
  state.IsEdit = false;
  state.EditUuid = "";
  state.textAreValue = "";
  state.RESTFulForm.setFieldsValue({
    name: "",
    description: "",
    configurationModel: "",
    configurationPageUUID: ""
  });
}
function GoToEdit(recordItem) {
  state.AddVisible = true;
  "" != recordItem.configUid && state.GetDisplayPage(recordItem.configUid);
  setTimeout(function () {
    state.IsEdit = true;
    state.EditUuid = recordItem.key;
    state.textAreValue = recordItem.modelDec;
    state.RESTFulForm.setFieldsValue({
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
    };
  displayModelApi.getDisplayModelLayerData(muidRecord).then(function (response?: DynamicValue) {
    if (state.displayPageList = [], isSuccessCode(response.data.code)) {
      var layerValue = response.data.layer;
      if (layerValue.length > 0) for (var numericValue = 0; numericValue < layerValue.length; numericValue++) {
        var resultRecord: DynamicValue = {};
        resultRecord.label = layerValue[numericValue].PageName;
        resultRecord.value = layerValue[numericValue].PageId;
        resultRecord.pageType = layerValue[numericValue].PageType;
        resultRecord.pageModelUuid = layerValue[numericValue].modelId;
        state.displayPageList.push(resultRecord);
      }
    }
  });
}
function getConfigurationModel() {
  state.configurationModel = [];
  displayModelApi.displayModelList({
    DisplayType: 1
  }).then(function (response) {
    var resultRecord = {};
    if (null != response.data.list) {
      for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) {
        resultRecord.name = response.data.list[numericValue].name;
        resultRecord.description = response.data.list[numericValue].description;
        resultRecord.uuid = response.data.list[numericValue].displayUid;
        state.configurationModel.push(resultRecord);
        resultRecord = {};
      }
    }
  });
}
function onAddSubmit(event) {
  event.preventDefault();
  state.IsEdit ? state.RESTFulForm.validateFields(function (fieldValue) {
    if (!fieldValue) {
      state.messageShowLoad = true;
      var uuidRecord: Record<string, DynamicValue> = {
        uuid: state.EditUuid,
        data: {
          name: state.RESTFulForm.getFieldValue("name"),
          dec: state.RESTFulForm.getFieldValue("description"),
          configUid: state.RESTFulForm.getFieldValue("configurationModel"),
          PageUUID: state.RESTFulForm.getFieldValue("configurationPageUUID"),
          type: 480
        }
      };
      virtualDeviceApi.editVirtualDeviceModel(uuidRecord).then(function (response) {
        state.messageShowLoad = false;
        isSuccessCode(response.data.code) ? message.success(state.$t("dataModel.editSuccess"), 3) : message.error(state.$t("dataModel.editFailed"), 3);
        state.getModelList();
        state.AddVisible = false;
      }).catch(function () {
        state.messageShowLoad = false;
        message.error(state.$t("loginPage.serverError"), 3);
      });
    }
  }) : state.RESTFulForm.validateFields(function (fieldValue?: DynamicValue) {
    if (!fieldValue) {
      state.logging = true;
      var entityRecord: Record<string, DynamicValue> = {
        name: state.RESTFulForm.getFieldValue("name"),
        dec: state.RESTFulForm.getFieldValue("description"),
        configUid: state.RESTFulForm.getFieldValue("configurationModel"),
        PageUUID: state.RESTFulForm.getFieldValue("configurationPageUUID"),
        type: 480
      };
      virtualDeviceApi.addVirtualDeviceModel(entityRecord).then(function (response) {
        state.messageShowLoad = false;
        response.data.code == 2002 && message.success(state.$t("dataModel.modelAddSuccess"), 3);
        state.AddVisible = false;
        state.getModelList();
      }).catch(function () {
        state.messageShowLoad = false;
        message.error(state.$t("loginPage.serverError"), 3);
      });
    }
  });
}
function refresh() {
  state.refIconLoading = true;
  state.getModelList();
}
function getModelList() {
  state.dataSource = [];
  state.messageShowLoad = true;
  virtualDeviceApi.getVirtualDeviceModelList({
    type: 480
  }).then(function (response) {
    var resultRecord = {};
    if (state.refIconLoading = false, state.messageShowLoad = false, null != response.data.list) {
      for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) {
        resultRecord.key = response.data.list[numericValue].uuid;
        resultRecord.no = numericValue + 1;
        resultRecord.modelName = response.data.list[numericValue].name;
        resultRecord.modelDec = response.data.list[numericValue].dec;
        resultRecord.configUid = response.data.list[numericValue].configUid;
        resultRecord.PageUUID = response.data.list[numericValue].PageUUID;
        state.dataSource.push(resultRecord);
        resultRecord = {};
      }
    }
  }).catch(function () {
    state.messageShowLoad = false;
    message.error(state.$t("loginPage.serverError"), 3);
  });
}
function deleteRecord(entryValue) {
  var uuidRecord = {
      uuid: entryValue
    };
  virtualDeviceApi.delVirtualDeviceModel(uuidRecord).then(function (response) {
    isSuccessCode(response.data.code) ? (state.dataSource = state.dataSource.filter(function (entryItem?: DynamicValue) {
      return entryItem.key !== entryValue;
    }), state.selectedRows = state.selectedRows.filter(function (entryItem) {
      return entryItem.key !== entryValue;
    })) : response.data.code == 2004 && message.error(state.$t("dataModel.modelBand"));
  });
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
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
onMounted(function () {

});
onActivated(function () {
  state._hasBeenActivated && (state.dataSource = [], state.getModelList());
  state._hasBeenActivated = true;
});
(() => {
  state.getConfigurationModel();
  state.dataSource = [];
  state.getModelList();
})();
defineExpose(state);</script>
<style src="@/styles/views/device/VirtualDevice.css"></style>
