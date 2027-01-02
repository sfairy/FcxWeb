<template>

<a-card class="view-alarm-strategy">
  <div>
    <a-form layout="horizontal">
      <div :class="advanced?null:'fold'">
        <a-row>
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DeviceList')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-tree-select class="u-width-100pct" show-search="" tree-node-filter-prop="title" tree-checkable="" allow-clear="" popup-class-name="tree-dropdown-scroll-400" :tree-data="deviceTreeData" :field-names="{value:'key',title:'text'}" :placeholder="$t('reporting.AlarmHistory.DeviceList')" tree-default-expand-all="" v-model:value="SelectDevice" @change="SelectTreeDevice">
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
      <a-spin wrapper-class-name="u-padding-1px" :spinning="messageShowLoad" tip="Loading...">
        <a-table :pagination="pagination" :columns="columns" :data-source="dataSource" rowKey="ID">
          <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
            <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;UpdatedAt&quot;) || column.key === &quot;UpdatedAt&quot; || column.dataIndex === &quot;UpdatedAt&quot; || column.slotName === &quot;UpdatedAt&quot;">
              <span>
                {{formatDate(text)}}</span>
                        </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;name&quot;) || column.key === &quot;name&quot; || column.dataIndex === &quot;name&quot; || column.slotName === &quot;name&quot;">
                <span>
                  {{ $t(text) }}</span>
                          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;AlarmLevel&quot;) || column.key === &quot;AlarmLevel&quot; || column.dataIndex === &quot;AlarmLevel&quot; || column.slotName === &quot;AlarmLevel&quot;">
                  <span>
                    <template v-if="0==text">
                      <a-tag class="u-background-color-0099ff">
                        {{ $t('dataModel.alarm.Tips') }}</a-tag>
                      </template>
                      <template v-if="1==text">
                        <a-tag class="u-background-color-0099ff">
                          {{ $t('dataModel.alarm.Minor') }}</a-tag>
                        </template>
                        <template v-if="2==text">
                          <a-tag class="u-background-color-yellow">
                            {{ $t('dataModel.alarm.Importance') }}</a-tag>
                          </template>
                          <template v-if="3==text">
                            <a-tag class="u-background-color-orange">
                              {{ $t('dataModel.alarm.Urgency') }}</a-tag>
                            </template>
                            <template v-else>
                              <template v-if="4==text">
                                <a-tag class="u-background-color-red">
                                  {{ $t('dataModel.alarm.Deadly') }}</a-tag>
                                </template>
                              </template>
                            </span>
                                    </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;action&quot;) || column.key === &quot;action&quot; || column.dataIndex === &quot;action&quot; || column.slotName === &quot;action&quot;">
                            <div>
                              <a-popconfirm :title="$t('alarm.current.RestoreTips')" @confirm="ShieldAlarm(record,0)">
                                <template #icon><AppIcon class="u-color-red" name="question-circle-o" >
                                </AppIcon></template>
                                <a>
                                  <AppIcon name="alert">
                                  </AppIcon>
                                  {{ $t('alarm.current.Restore') }}</a>
                                </a-popconfirm>
                              </div>
                                      </template>
            </template>
              
                
                          
                          </a-table>
                        </a-spin>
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
import * as monitorApi from "@/api/services/MonitorApi";
import * as alarmApi from "@/api/services/AlarmApi";
import type { DynamicValue } from "@/types/dynamic";
import * as dateUtils from "@/utils/date";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "CurrentAlarm" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_form = ref(null);
const form = createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const dataZ = ref(undefined);
const valueData = ref(undefined);
const treePageSize = ref(undefined);
const scrollPage = ref(undefined);
const frontDataZ = ref(undefined);
const pagination = ref(undefined);
const SelectDateType = ref(undefined);
const SelectDevice = ref(undefined);
const SelectDateRange = ref(undefined);
const SelectAlarmData = ref(undefined);
const deviceTreeData = ref(undefined);
const AlarmDataTree = ref(undefined);
const messageShowLoad = ref(undefined);
const advanced = ref(undefined);
const refIconLoading = ref(undefined);
const columns = ref(undefined);
const dataSource = ref(undefined);
const conditionExpress = ref(undefined);
const selectedRows = ref(undefined);
function ShieldAlarm(recordItem, itemValue) {
  state.dataSource = [];
  var entityRecord: Record<string, DynamicValue> = {
    type: 2,
    update: {
      duid: recordItem.duid,
      uuid: recordItem.uuid,
      AlarmShield: itemValue
    }
  };
  state.messageShowLoad = true;
  alarmApi.alarmOpt(entityRecord).then(function (response?: DynamicValue) {
    isSuccessCode(response.data.code) && state.QueryAlarmList();
    state.messageShowLoad = false;
  }).catch(function () {
    message.error(state.$t("loginPage.serverError"), 3);
  });
}
function filterOption(toLowerCaseValue, componentOptionsValue) {
  return componentOptionsValue.componentOptions.children[0].text.toLowerCase().indexOf(toLowerCaseValue.toLowerCase()) >= 0;
}
function handleSearch(fieldValue) {
  state.valueData = fieldValue;
  fieldValue ? (state.frontDataZ = [], state.scrollPage = 1, state.dataZ.forEach(function (entryItem?: DynamicValue) {
    entryItem.name.indexOf(fieldValue) >= 0 && state.frontDataZ.push(entryItem);
  }), state.allDataZ = state.frontDataZ, state.frontDataZ = state.frontDataZ.slice(0, 100)) : state.GetDeviceModelDataList();
}
function handlePopupScroll(event) {
  var targetValue = event.target,
    computedValue = targetValue.scrollHeight - targetValue.scrollTop,
    clientHeightValue = targetValue.clientHeight;
  if (computedValue === 0 && clientHeightValue === 0) state.scrollPage = 1;else {
    if (computedValue < clientHeightValue + 5) {
      state.scrollPage = state.scrollPage + 1;
      var scrollPageValue = state.scrollPage,
        computedValue2 = state.treePageSize * (scrollPageValue || 1),
        itemList: DynamicValue[] = [],
        textPayload = "";
      textPayload = state.dataZ.length > computedValue2 ? computedValue2 : state.dataZ.length;
      state.valueData ? state.allDataZ.forEach(function (entryItem, itemIndex?: DynamicValue) {
        itemIndex < textPayload && itemList.push(entryItem);
      }) : state.dataZ.forEach(function (entryItem, itemIndex) {
        itemIndex < textPayload && itemList.push(entryItem);
      });
      state.frontDataZ = itemList;
    }
  }
}
function SelectTreeDevice(fieldValue, entryValue, dataValue) {
  state.GetDeviceModelDataList();
}
function GetDeviceModelDataList() {
  state.AlarmDataTree = [];
  state.dataZ = [];
  state.frontDataZ = [];
  var selectDeviceRecord: Record<string, DynamicValue> = {
    SelectDevice: state.SelectDevice,
    getType: 1
  };
  monitorApi.getDeviceModelDataList(selectDeviceRecord).then(function (response) {
    if (isSuccessCode(response.data.code)) {
      for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) if (void 0 !== response.data.list[numericValue].DataList && null != response.data.list[numericValue].DataList) {
        for (var numericValue2 = 0; numericValue2 < response.data.list[numericValue].DataList.length; numericValue2++) {
          state.dataZ.push(response.data.list[numericValue].DataList[numericValue2]);
          state.AlarmDataTree.push(response.data.list[numericValue].DataList[numericValue2]);
        }
      }
      state.frontDataZ = state.dataZ.slice(0, 100);
    }
  });
}
function getMonitorTree() {
  state.deviceTreeData = [];
  monitorApi.monitorTree().then(function (response) {
    isSuccessCode(response.data.code) && (state.deviceTreeData = response.data.list);
  });
}
function QueryAlarmList() {
  state.dataSource = [];
  var deviceListRecord: Record<string, DynamicValue> = {
    deviceList: state.SelectDevice,
    dataList: state.SelectAlarmData
  };
  state.messageShowLoad = true;
  alarmApi.alarmShieldList(deviceListRecord).then(function (response) {
    isSuccessCode(response.data.code) && (state.dataSource = response.data.list);
    state.messageShowLoad = false;
  }).catch(function () {
    message.error(state.$t("loginPage.serverError"), 3);
  });
}
function formatDate(fieldValue) {
  return dateUtils.formatDateTimeValue(fieldValue, "yyyy-MM-dd hh:mm:ss");
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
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
onMounted(function () {
  state.getMonitorTree();
});
onActivated(function () {
  state._hasBeenActivated && state.getMonitorTree();
  state._hasBeenActivated = true;
});
(() => {
  state.GetDeviceModelDataList();
  state.QueryAlarmList();
})();
defineExpose(state);</script>
<style src="@/styles/views/ops/AlarmStrategy.css"></style>
