<template>

<a-card class="view-alarm-strategy">
  <div>
    <a-form layout="horizontal">
      <div :class="advanced?null:'fold'">
        <a-row>
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DeviceList')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-tree-select class="u-width-100pct" show-search="" tree-node-filter-prop="title" tree-checkable="" allow-clear="" popup-class-name="tree-dropdown-scroll-400" :tree-data="deviceTreeData" :replace-fields="{value:'key',title:'text'}" :placeholder="$t('reporting.AlarmHistory.DeviceList')" tree-default-expand-all="" v-model:value="SelectDevice" @change="SelectTreeDevice">
              </a-tree-select>
            </a-form-item>
          </a-col>
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DataList')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-select class="u-width-100pct" allowClear="" show-search="" optionFilterProp="children" mode="multiple" :token-separators="[',']" v-model:value="SelectAlarmData" @dropdownVisibleChange="GetDeviceModelDataList" @popupScroll="handlePopupScroll" @search="handleSearch">
                <template :key="index" v-for="(item, index) in frontDataZ">
                  <a-select-option :value="item.uuid" >
                    {{ $t(item.name) }}</a-select-option>
                  </template>
                </a-select>
              </a-form-item>
            </a-col>
            <a-col :md="2" :sm="24">
              <span class="u-float-right-margin-top-3px">
                <a-button :disabled="messageShowLoad" type="primary" @click="QueryAlarmList">
                  {{ $t('reporting.AlarmHistory.Query') }}</a-button>
                </span>
              </a-col>
            </a-row>
            <a-row>
            </a-row>
          </div>
        </a-form>
      </div>
      <a-spin class="u-padding-1px" :spinning="messageShowLoad" tip="Loading...">
        <a-table :pagination="pagination" :columns="columns" :data-source="dataSource" rowKey="ID">
          <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
            <template #UpdatedAt="slotScope">
              <span>
                {{formatDate(slotScope)}}</span>
              </template>
              <template #name="slotScope">
                <span>
                  {{ $t(slotScope) }}</span>
                </template>
                <template #AlarmLevel="slotScope">
                  <span>
                    <template v-if="0==slotScope">
                      <a-tag class="u-background-color-0099ff">
                        {{ $t('dataModel.alarm.Tips') }}</a-tag>
                      </template>
                      <template v-if="1==slotScope">
                        <a-tag class="u-background-color-0099ff">
                          {{ $t('dataModel.alarm.Minor') }}</a-tag>
                        </template>
                        <template v-if="2==slotScope">
                          <a-tag class="u-background-color-yellow">
                            {{ $t('dataModel.alarm.Importance') }}</a-tag>
                          </template>
                          <template v-if="3==slotScope">
                            <a-tag class="u-background-color-orange">
                              {{ $t('dataModel.alarm.Urgency') }}</a-tag>
                            </template>
                            <template v-else>
                              <template v-if="4==slotScope">
                                <a-tag class="u-background-color-red">
                                  {{ $t('dataModel.alarm.Deadly') }}</a-tag>
                                </template>
                              </template>
                            </span>
                          </template>
                          <template #action="slotScope, slotData">
                            <div>
                              <a-popconfirm :title="$t('alarm.current.RestoreTips')" @confirm="ShieldAlarm(slotData,0)">
                                <template #icon><AppIcon class="u-color-red" name="question-circle-o" >
                                </AppIcon></template>
                                <a>
                                  <AppIcon name="alert">
                                  </AppIcon>
                                  {{ $t('alarm.current.Restore') }}</a>
                                </a-popconfirm>
                              </div>
                            </template>
                          </a-table>
                        </a-spin>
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
import * as monitorApi from "@/api/services/MonitorApi";
import * as alarmApi from "@/api/services/AlarmApi";
import type { DynamicValue } from "@/types/dynamic";
import * as dateUtils from "@/utils/date";
defineOptions({ name: "CurrentAlarm" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_form = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const dataZ = __ref(undefined);
const valueData = __ref(undefined);
const treePageSize = __ref(undefined);
const scrollPage = __ref(undefined);
const frontDataZ = __ref(undefined);
const pagination = __ref(undefined);
const SelectDateType = __ref(undefined);
const SelectDevice = __ref(undefined);
const SelectDateRange = __ref(undefined);
const SelectAlarmData = __ref(undefined);
const deviceTreeData = __ref(undefined);
const AlarmDataTree = __ref(undefined);
const messageShowLoad = __ref(undefined);
const advanced = __ref(undefined);
const refIconLoading = __ref(undefined);
const columns = __ref(undefined);
const dataSource = __ref(undefined);
const conditionExpress = __ref(undefined);
const selectedRows = __ref(undefined);
function ShieldAlarm(recordItem, itemValue) {
  var componentInstance = __state;
  componentInstance.dataSource = [];
  var entityRecord: Record<string, DynamicValue> = {
    type: 2,
    update: {
      duid: recordItem.duid,
      uuid: recordItem.uuid,
      AlarmShield: itemValue
    }
  };
  __state.messageShowLoad = true;
  alarmApi.alarmOpt(entityRecord).then(function (response?: DynamicValue) {
    response.data.code == 0 && componentInstance.QueryAlarmList();
    componentInstance.messageShowLoad = false;
  }).catch(function () {
    __message.error(componentInstance.$t("loginPage.serverError"), 3);
  });
}
function filterOption(toLowerCaseValue, componentOptionsValue) {
  return componentOptionsValue.componentOptions.children[0].text.toLowerCase().indexOf(toLowerCaseValue.toLowerCase()) >= 0;
}
function handleSearch(currentFieldValue) {
  var componentInstanceSecondary = __state;
  __state.valueData = currentFieldValue;
  currentFieldValue ? (__state.frontDataZ = [], __state.scrollPage = 1, __state.dataZ.forEach(function (entryItem?: DynamicValue) {
    entryItem.name.indexOf(currentFieldValue) >= 0 && componentInstanceSecondary.frontDataZ.push(entryItem);
  }), __state.allDataZ = __state.frontDataZ, __state.frontDataZ = __state.frontDataZ.slice(0, 100)) : __state.GetDeviceModelDataList();
}
function handlePopupScroll(event) {
  var targetValue = event.target,
    computedValue = targetValue.scrollHeight - targetValue.scrollTop,
    clientHeightValue = targetValue.clientHeight;
  if (computedValue === 0 && clientHeightValue === 0) __state.scrollPage = 1;else {
    if (computedValue < clientHeightValue + 5) {
      __state.scrollPage = __state.scrollPage + 1;
      var scrollPageValue = __state.scrollPage,
        computedValueSecondary = __state.treePageSize * (scrollPageValue || 1),
        itemList: DynamicValue[] = [],
        textPayload = "";
      textPayload = __state.dataZ.length > computedValueSecondary ? computedValueSecondary : __state.dataZ.length;
      __state.valueData ? __state.allDataZ.forEach(function (entryItemSecondary?: DynamicValue, itemIndex?: DynamicValue) {
        itemIndex < textPayload && itemList.push(entryItemSecondary);
      }) : __state.dataZ.forEach(function (entryItemTertiary?: DynamicValue, itemIndexSecondary?: DynamicValue) {
        itemIndexSecondary < textPayload && itemList.push(entryItemTertiary);
      });
      __state.frontDataZ = itemList;
    }
  }
}
function SelectTreeDevice(fieldValue, entryValue, dataValue) {
  __state.GetDeviceModelDataList();
}
function GetDeviceModelDataList() {
  var componentInstanceTertiary = __state;
  __state.AlarmDataTree = [];
  componentInstanceTertiary.dataZ = [];
  componentInstanceTertiary.frontDataZ = [];
  var selectDeviceRecord: Record<string, DynamicValue> = {
    SelectDevice: __state.SelectDevice,
    getType: 1
  };
  monitorApi.getDeviceModelDataList(selectDeviceRecord).then(function (responseSecondary?: DynamicValue) {
    if (responseSecondary.data.code == 0) {
      for (var numericValue = 0; numericValue < responseSecondary.data.list.length; numericValue++) if (void 0 !== responseSecondary.data.list[numericValue].DataList && null != responseSecondary.data.list[numericValue].DataList) {
        for (var numericValueSecondary = 0; numericValueSecondary < responseSecondary.data.list[numericValue].DataList.length; numericValueSecondary++) {
          componentInstanceTertiary.dataZ.push(responseSecondary.data.list[numericValue].DataList[numericValueSecondary]);
          componentInstanceTertiary.AlarmDataTree.push(responseSecondary.data.list[numericValue].DataList[numericValueSecondary]);
        }
      }
      componentInstanceTertiary.frontDataZ = componentInstanceTertiary.dataZ.slice(0, 100);
    }
  });
}
function getMonitorTree() {
  var componentInstanceQuaternary = __state;
  __state.deviceTreeData = [];
  monitorApi.monitorTree().then(function (responseTertiary?: DynamicValue) {
    responseTertiary.data.code == 0 && (componentInstanceQuaternary.deviceTreeData = responseTertiary.data.list);
  });
}
function QueryAlarmList() {
  var componentInstanceQuinary = __state;
  componentInstanceQuinary.dataSource = [];
  var deviceListRecord: Record<string, DynamicValue> = {
    deviceList: __state.SelectDevice,
    dataList: __state.SelectAlarmData
  };
  __state.messageShowLoad = true;
  alarmApi.alarmShieldList(deviceListRecord).then(function (responseQuaternary?: DynamicValue) {
    responseQuaternary.data.code == 0 && (componentInstanceQuinary.dataSource = responseQuaternary.data.list);
    componentInstanceQuinary.messageShowLoad = false;
  }).catch(function () {
    __message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
  });
}
function formatDate(fieldValueSecondary) {
  return dateUtils.formatDateTimeValue(fieldValueSecondary, "yyyy-MM-dd hh:mm:ss");
}
const __state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
  get dataZ() {return dataZ.value;},
  set dataZ(v: DynamicValue) {dataZ.value = v;},
  get valueData() {return valueData.value;},
  set valueData(v: DynamicValue) {valueData.value = v;},
  get treePageSize() {return treePageSize.value;},
  set treePageSize(v: DynamicValue) {treePageSize.value = v;},
  get scrollPage() {return scrollPage.value;},
  set scrollPage(v: DynamicValue) {scrollPage.value = v;},
  get frontDataZ() {return frontDataZ.value;},
  set frontDataZ(v: DynamicValue) {frontDataZ.value = v;},
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
  get SelectDateType() {return SelectDateType.value;},
  set SelectDateType(v: DynamicValue) {SelectDateType.value = v;},
  get SelectDevice() {return SelectDevice.value;},
  set SelectDevice(v: DynamicValue) {SelectDevice.value = v;},
  get SelectDateRange() {return SelectDateRange.value;},
  set SelectDateRange(v: DynamicValue) {SelectDateRange.value = v;},
  get SelectAlarmData() {return SelectAlarmData.value;},
  set SelectAlarmData(v: DynamicValue) {SelectAlarmData.value = v;},
  get deviceTreeData() {return deviceTreeData.value;},
  set deviceTreeData(v: DynamicValue) {deviceTreeData.value = v;},
  get AlarmDataTree() {return AlarmDataTree.value;},
  set AlarmDataTree(v: DynamicValue) {AlarmDataTree.value = v;},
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
  get conditionExpress() {return conditionExpress.value;},
  set conditionExpress(v: DynamicValue) {conditionExpress.value = v;},
  get selectedRows() {return selectedRows.value;},
  set selectedRows(v: DynamicValue) {selectedRows.value = v;},
  get form() {return form;},
  ShieldAlarm: ShieldAlarm,
  filterOption: filterOption,
  handleSearch: handleSearch,
  handlePopupScroll: handlePopupScroll,
  SelectTreeDevice: SelectTreeDevice,
  GetDeviceModelDataList: GetDeviceModelDataList,
  getMonitorTree: getMonitorTree,
  QueryAlarmList: QueryAlarmList,
  formatDate: formatDate
};
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
dataZ.value = [];
valueData.value = "";
treePageSize.value = 100;
scrollPage.value = 1;
frontDataZ.value = [];
pagination.value = {
  pageSize: 15,
  showSizeChanger: true
};
SelectDateType.value = "Day";
SelectDevice.value = [];
SelectDateRange.value = "";
SelectAlarmData.value = [];
deviceTreeData.value = [];
AlarmDataTree.value = [];
messageShowLoad.value = false;
advanced.value = true;
refIconLoading.value = false;
columns.value = [{
  slotName: "reporting.AlarmHistory.DeviceName",
  width: "10%",
  scopedSlots: {
    customRender: "DeviceName",
    title: "reporting.AlarmHistory.DeviceName"
  },
  dataIndex: "DeviceName"
}, {
  width: "10%",
  slotName: "reporting.AlarmHistory.AlarmName",
  scopedSlots: {
    customRender: "name",
    title: "reporting.AlarmHistory.AlarmName"
  },
  dataIndex: "name"
}, {
  width: "10%",
  slotName: "alarm.current.ShieldTime",
  scopedSlots: {
    customRender: "UpdatedAt",
    title: "alarm.current.ShieldTime"
  },
  dataIndex: "UpdatedAt"
}, {
  width: "10%",
  slotName: "reporting.AlarmHistory.AlarmLevel",
  scopedSlots: {
    customRender: "AlarmLevel",
    title: "reporting.AlarmHistory.AlarmLevel"
  },
  dataIndex: "alarmLevel"
}, {
  slotName: "dataModel.modelTableOpt",
  width: "10%",
  scopedSlots: {
    customRender: "action",
    title: "dataModel.modelTableOpt"
  }
}];
dataSource.value = [];
conditionExpress.value = "";
selectedRows.value = [];
__onMounted(function () {
  __state.getMonitorTree();
});
__onActivated(function () {
  __state._hasBeenActivated && __state.getMonitorTree();
  __state._hasBeenActivated = true;
});
(() => {
  __state.GetDeviceModelDataList();
  __state.QueryAlarmList();
})();
defineExpose(__state);</script>
<style src="@/styles/views/ops/AlarmStrategy.css"></style>
