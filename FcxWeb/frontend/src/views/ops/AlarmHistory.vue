<template>

<a-card class="view-alarm-history">
  <div>
    <a-form layout="horizontal">
      <div :class="advanced?null:'fold'">
        <a-row>
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DeviceList')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-tree-select class="u-width-100pct" tree-node-filter-prop="title" show-search="" tree-checkable="" allow-clear="" popup-class-name="tree-dropdown-scroll-400" :tree-data="deviceTreeData" :field-names="{value:'key',title:'text'}" :placeholder="$t('reporting.AlarmHistory.DeviceList')" tree-default-expand-all="" v-model:value="SelectDevice" @change="SelectTreeDevice">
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
                  <template #dropdownRender="{ menu }">
                    <div>
                      <div class="data-query-scheme-bar" @mousedown="(event) => { event.stopPropagation(); }" @click="(event) => { event.stopPropagation(); }">
                        <span class="data-query-scheme-label">
                          {{ $t('dataHistoryReport.queryScheme') }}</span>
                          <a-button class="data-query-scheme-action" size="small" type="default" icon="save" @click="(event) => { event.stopPropagation(); }">
                          </a-button>
                          <a-dropdown>
                            <a-button class="data-query-scheme-more" size="small" type="default" icon="more" @click="(event) => { event.stopPropagation(); }">
                            </a-button>
                            <template #overlay><a-menu >
                              <a-menu-item @click="openSaveQuerySchemeModal(true)">
                                {{ $t('dataHistoryReport.saveAs') }}</a-menu-item>
                                <a-menu-item :disabled="!selectedQuerySchemeUuid" @click="deleteQueryScheme">
                                  {{ $t('dataHistoryReport.deleteScheme') }}</a-menu-item>
                                </a-menu></template>
                              </a-dropdown>
                            </div>
                            <template v-if="querySchemes.length>0">
                              <div class="data-query-scheme-list" @mousedown="(event) => { event.stopPropagation(); }" @click="(event) => { event.stopPropagation(); }">
                                <template :key="item.uuid" v-for="item in querySchemes">
                                  <div :class="['data-query-scheme-option',selectedQuerySchemeUuid===item.uuid?'active':'']"  @mousedown="(event) => { event.preventDefault(),event.stopPropagation(); }" @click.stop="applyQueryScheme(item.uuid)">
                                    <AppIcon name="profile">
                                    </AppIcon>
                                    <span>
                                      {{ item.name }}</span>
                                    </div>
                                  </template>
                                </div>
                              </template>
                              <template v-else>
                                <div class="data-query-scheme-empty" @mousedown="(event) => { event.preventDefault(),event.stopPropagation(); }">
                                  {{ $t('dataHistoryReport.noQueryScheme') }}</div>
                                </template>
                                <a-divider class="data-query-scheme-divider">
                                </a-divider>
                                <v-nodes :vnodes="menu">
                                </v-nodes>
                              </div>
                            </template>
                          </a-select>
                        </a-form-item>
                      </a-col>
                      <a-col :md="8" :sm="24">
                        <a-form-item :label="$t('reporting.AlarmHistory.DateType')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
                          <a-radio-group v-model:value="SelectDateType" @change="chargeDateType">
                            <a-radio-button value="Day">
                              {{ $t('reporting.AlarmHistory.DateDayType') }}</a-radio-button>
                              <a-radio-button value="Weekly">
                                {{ $t('reporting.AlarmHistory.DateWeeklyType') }}</a-radio-button>
                                <a-radio-button value="Month">
                                  {{ $t('reporting.AlarmHistory.DateMonthType') }}</a-radio-button>
                                  <a-radio-button value="Diy">
                                    {{ $t('reporting.AlarmHistory.DateDiyType') }}</a-radio-button>
                                  </a-radio-group>
                                </a-form-item>
                              </a-col>
                            </a-row>
                            <a-row>
                              <a-col :md="8" :sm="24">
                                <a-form-item :label="$t('reporting.AlarmHistory.SelectDate')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
                                  <template v-if="'Day'==SelectDateType">
                                    <a-date-picker class="u-width-100pct" :defaultValue="dayjs(formatChartTime(Date.now(),'YYYY-MM-DD'),'YYYY-MM-DD')" size="default" :placeholder="$t('reporting.AlarmHistory.DateDayType')" @change="onDateChange">
                                    </a-date-picker>
                                  </template>
                                  <template v-if="'Month'==SelectDateType">
                                    <a-month-picker class="u-width-100pct" :defaultValue="dayjs(formatChartTime(Date.now(),'YYYY-MM-DD'),'YYYY-MM-DD')" size="default" :placeholder="$t('reporting.AlarmHistory.DateMonthType')" @change="onDateChange">
                                    </a-month-picker>
                                  </template>
                                  <template v-if="'Weekly'==SelectDateType">
                                    <a-week-picker class="u-width-100pct" :defaultValue="dayjs(formatChartTime(Date.now(),'YYYY-MM-DD'),'YYYY-MM-DD')" size="default" :placeholder="$t('reporting.AlarmHistory.DateWeeklyType')" @change="onWeeklyDateChange">
                                    </a-week-picker>
                                  </template>
                                  <template v-if="'Diy'==SelectDateType">
                                    <a-range-picker popupClassName="report-date-picker-dropdown" :showTime="{defaultValue:[dayjs('00:00:00','HH:mm:ss'),dayjs('23:59:59','HH:mm:ss')]}" format="YYYY-MM-DD HH:mm:ss" size="default" v-model:value="DiyDateValue" @change="onCustomDateChange">
                                    </a-range-picker>
                                  </template>
                                </a-form-item>
                              </a-col>
                              <template v-if="'Diy'==SelectDateType">
                                <a-col :md="3" :sm="24">
                                  <span class="u-float-right-margin-top-3px">
                                    <a-button :disabled="messageShowLoad" type="primary" @click="QueryAlarmList">
                                      {{ $t('reporting.AlarmHistory.Query') }}</a-button>
                                    </span>
                                  </a-col>
                                </template>
                                <template v-else>
                                  <a-col :md="2" :sm="24">
                                    <span class="u-float-right-margin-top-3px">
                                      <a-button :disabled="messageShowLoad" type="primary" @click="QueryAlarmList">
                                        {{ $t('reporting.AlarmHistory.Query') }}</a-button>
                                      </span>
                                    </a-col>
                                  </template>
                                  <a-col :md="2" :sm="24">
                                    <span class="u-float-left-margin-top-3px">
                                      <a-button class="u-margin-left-5px" :disabled="isLoadExecl" type="default" @click="handleExport">
                                        {{ $t('reporting.AlarmHistory.Export') }}</a-button>
                                      </span>
                                    </a-col>
                                  </a-row>
                                </div>
                              </a-form>
                            </div>
                            <a-spin wrapper-class-name="u-padding-1px" :spinning="messageShowLoad" tip="Loading...">
                              <a-table :pagination="pagination" :columns="columns" :data-source="dataSource" rowKey="ID">
                                <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
                                  <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;AlarmName&quot;) || column.key === &quot;AlarmName&quot; || column.dataIndex === &quot;AlarmName&quot; || column.slotName === &quot;AlarmName&quot;">
                                    <span>
                                      {{ $t(text) }}</span>
                                              </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;HappenTime&quot;) || column.key === &quot;HappenTime&quot; || column.dataIndex === &quot;HappenTime&quot; || column.slotName === &quot;HappenTime&quot;">
                                      <span>
                                        {{formatDate(text)}}</span>
                                                </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;ClearTime&quot;) || column.key === &quot;ClearTime&quot; || column.dataIndex === &quot;ClearTime&quot; || column.slotName === &quot;ClearTime&quot;">
                                        <span>
                                          {{formatDate(text)}}</span>
                                                  </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;AlarmMessage&quot;) || column.key === &quot;AlarmMessage&quot; || column.dataIndex === &quot;AlarmMessage&quot; || column.slotName === &quot;AlarmMessage&quot;">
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
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;WorkOrder&quot;) || column.key === &quot;WorkOrder&quot; || column.dataIndex === &quot;WorkOrder&quot; || column.slotName === &quot;WorkOrder&quot;">
                                                      <span>
                                                        {{ record.work_order_title||text||'-' }}</span>
                                                                </template>
                                  </template>
                                    
                                      
                                        
                                          
                                                    
                                                    </a-table>
                                                  </a-spin>
                                                  <a-modal :title="$t('dataHistoryReport.saveQueryScheme')" :confirmLoading="querySchemeSaving" v-model:open="querySchemeModalVisible" @ok="saveQueryScheme">
                                                    <a-input :placeholder="$t('dataHistoryReport.inputSchemeName')" v-model:value="querySchemeName">
                                                    </a-input>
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
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as monitorApi from "@/api/services/MonitorApi";
import * as dataHistoryApi from "@/api/services/DataHistoryApi";
import { dayjs } from "@/utils/date";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import type { DynamicValue } from "@/types/dynamic";
import { getLocale } from "@/locales";
import * as dateUtils from "@/utils/date";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "AlarmHistory" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const computedValue = dayjs;
const VNodes = {
  functional: true,
  render: function (this: DynamicValue, itemValue?: DynamicValue, propsValue?: DynamicValue) {
    return propsValue.props.vnodes;
  }
};
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_form = ref(null);
const form = createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const __data_moment = ref(undefined);
const dataZ = ref(undefined);
const valueData = ref(undefined);
const treePageSize = ref(undefined);
const scrollPage = ref(undefined);
const frontDataZ = ref(undefined);
const pagination = ref(undefined);
const loadExecl = ref(undefined);
const isLoadExecl = ref(undefined);
const exportName = ref(undefined);
const json_fields_cn = ref(undefined);
const json_fields_en = ref(undefined);
const json_fields = ref(undefined);
const json_meta = ref(undefined);
const SelectDateType = ref(undefined);
const SelectDevice = ref(undefined);
const SelectDateRange = ref(undefined);
const DiyDateValue = ref(undefined);
const SelectAlarmData = ref(undefined);
const selectedQuerySchemeUuid = ref(undefined);
const querySchemes = ref(undefined);
const querySchemeModalVisible = ref(undefined);
const querySchemeSaving = ref(undefined);
const querySchemeName = ref(undefined);
const querySchemeSaveAs = ref(undefined);
const deviceTreeData = ref(undefined);
const AlarmDataTree = ref(undefined);
const messageShowLoad = ref(undefined);
const advanced = ref(undefined);
const refIconLoading = ref(undefined);
const columns = ref(undefined);
const dataSource = ref(undefined);
const conditionExpress = ref(undefined);
const selectedRows = ref(undefined);
const formatChartTime = dateUtils.formatDateTime;
function chargeDateType(event) {
  var fieldValue = event.target.value;
  if ("Day" == fieldValue) state.SelectDateRange = dateUtils.formatDateTime(Date.now(), "YYYY-MM-DD");else {
    if ("Weekly" == fieldValue) state.SelectDateRange = dateUtils.getWeekDateRange();else {
      if ("Month" == fieldValue) state.SelectDateRange = dateUtils.formatDateTime(Date.now(), "YYYY-MM");else {
        var getCurrentTimezoneMomentValue = dateUtils.getCurrentTimezoneMoment();
        state.SelectDateRange = [getCurrentTimezoneMomentValue.clone().subtract(1, "day"), getCurrentTimezoneMomentValue];
      }
    }
  }
}
function handleSearch(fieldValue) {
  state.valueData = fieldValue;
  fieldValue ? (state.frontDataZ = [], state.scrollPage = 1, state.dataZ.forEach(function (entryItem?: DynamicValue) {
    entryItem.name.indexOf(fieldValue) >= 0 && state.frontDataZ.push(entryItem);
  }), state.allDataZ = state.frontDataZ, state.frontDataZ = state.frontDataZ.slice(0, 100)) : state.GetDeviceModelDataList();
}
function handlePopupScroll(eventInfo) {
  var targetValue = eventInfo.target,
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
function handleExport() {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return state.isLoadExecl = true, state.loadExecl = message.loading(state.$t("reporting.DataHistory.LoadingExecl"), 0), prevValue.prev = 2, prevValue.next = 5, excelExportUtils.createExportDescriptor(state.dataSource, state.json_fields, state.exportName.replace(".xls", ""));
        case 5:
          return prevValue.prev = 5, message.destroy(state.loadExecl), state.isLoadExecl = false, prevValue.finish(5);
        case 9:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue, null, [[2,, 5, 9]]);
  }))();
}
function filterOption(toLowerCaseValue, componentOptionsValue) {
  return componentOptionsValue.componentOptions.children[0].text.toLowerCase().indexOf(toLowerCaseValue.toLowerCase()) >= 0;
}
function parseSchemeList(fieldValue) {
  if (Array.isArray(fieldValue)) return fieldValue;
  if ("string" != typeof fieldValue || "" === fieldValue) return [];
  try {
    var parsedData = JSON.parse(fieldValue);
    return Array.isArray(parsedData) ? parsedData : [];
  } catch (localValue: DynamicValue) {
    return [];
  }
}
function getQuerySchemeList() {
  dataHistoryApi.getReportQuerySchemeList({
    reportType: "alarm_history"
  }).then(function (response?: DynamicValue) {
    isSuccessCode(response.data.code) && (state.querySchemes = response.data.list || []);
  });
}
function getSelectedQueryScheme() {
  return state.querySchemes.find(function (entryItem) {
    return entryItem.uuid === state.selectedQuerySchemeUuid;
  });
}
function applyQueryScheme(fieldValue) {
  state.selectedQuerySchemeUuid = fieldValue;
  state.handleQuerySchemeChange(fieldValue);
}
function handleQuerySchemeChange(fieldValue) {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue;
    return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (fieldValue) {
            loopCursor.next = 2;
            break;
          }
          return loopCursor.abrupt("return");
        case 2:
          if (fieldValue = state.getSelectedQueryScheme()) {
            loopCursor.next = 5;
            break;
          }
          return loopCursor.abrupt("return");
        case 5:
          return state.SelectDevice = state.parseSchemeList(fieldValue.deviceList), state.SelectDateType = fieldValue.dateType || state.SelectDateType, loopCursor.next = 9, state.GetDeviceModelDataList(true);
        case 9:
          state.SelectAlarmData = state.parseSchemeList(fieldValue.dataList);
        case 10:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue);
  }))();
}
function cleanSelectedAlarmData() {
  if (Array.isArray(state.SelectAlarmData) && state.SelectAlarmData.length !== 0) {
    var valueSet = new Set(state.dataZ.map(function (entryItem) {
      return entryItem.uuid;
    }));
    state.SelectAlarmData = state.SelectAlarmData.filter(function (entryItem) {
      return valueSet.has(entryItem);
    });
  }
}
function openSaveQuerySchemeModal(fieldValue) {
  if (state.SelectAlarmData && state.SelectAlarmData.length !== 0) {
    var selectedValue = fieldValue ? null : state.getSelectedQueryScheme();
    state.querySchemeSaveAs = fieldValue;
    state.querySchemeName = selectedValue ? selectedValue.name : "";
    state.querySchemeModalVisible = true;
  } else message.error(state.$t("status.msgPleaseSelectData"));
}
function saveQueryScheme() {
  if (state.querySchemeName && "" !== state.querySchemeName.trim()) {
    var endpointMap = state.querySchemeSaveAs ? null : state.getSelectedQueryScheme(),
      entityRecord: Record<string, DynamicValue> = {
        uuid: endpointMap ? endpointMap.uuid : "",
        name: state.querySchemeName.trim(),
        reportType: "alarm_history",
        deviceList: state.SelectDevice,
        dataList: state.SelectAlarmData,
        dateType: state.SelectDateType
      };
    state.querySchemeSaving = true;
    dataHistoryApi.saveReportQueryScheme(entityRecord).then(function (response) {
      isSuccessCode(response.data.code) ? (message.success(state.$t("status.msgSaveSuccess")), state.querySchemeModalVisible = false, state.selectedQuerySchemeUuid = response.data.data.uuid, state.getQuerySchemeList()) : message.error(state.$t("status.msgSaveFailed"));
    }).finally(function () {
      state.querySchemeSaving = false;
    });
  } else message.error(state.$t("status.msgPleaseInputSchemeName"));
}
function deleteQueryScheme() {
  var getSelectedQuerySchemeValue = state.getSelectedQueryScheme();
  if (getSelectedQuerySchemeValue) {
    confirm({
      title: state.$t("dataHistoryReport.confirmDeleteScheme"),
      onOk: function () {
        return dataHistoryApi.deleteReportQueryScheme({
          uuid: getSelectedQuerySchemeValue.uuid
        }).then(function (response) {
          isSuccessCode(response.data.code) ? (message.success(state.$t("dataModel.deleteSuccess")), state.selectedQuerySchemeUuid = void 0, state.getQuerySchemeList()) : message.error(state.$t("status.msgDeleteFailed"));
        });
      }
    });
  }
}
function SelectTreeDevice(fieldValue, fieldValue2, fieldValue3) {
  state.GetDeviceModelDataList();
}
function GetDeviceModelDataList(fieldValue) {
  state.AlarmDataTree = [];
  state.dataZ = [];
  state.frontDataZ = [];
  var selectDeviceRecord: Record<string, DynamicValue> = {
    SelectDevice: state.SelectDevice,
    getType: 1
  };
  return monitorApi.getDeviceModelDataList(selectDeviceRecord).then(function (response) {
    if (isSuccessCode(response.data.code)) {
      for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) if (void 0 !== response.data.list[numericValue].DataList && null != response.data.list[numericValue].DataList) {
        for (var numericValue2 = 0; numericValue2 < response.data.list[numericValue].DataList.length; numericValue2++) {
          state.dataZ.push(response.data.list[numericValue].DataList[numericValue2]);
          state.AlarmDataTree.push(response.data.list[numericValue].DataList[numericValue2]);
        }
      }
      state.frontDataZ = state.dataZ.slice(0, 100);
      fieldValue || state.cleanSelectedAlarmData();
    }
  });
}
function onDateChange(fieldValue, fieldValue2) {
  state.SelectDateRange = fieldValue2;
}
function onCustomDateChange(fieldValue) {
  state.DiyDateValue = Array.isArray(fieldValue) ? fieldValue : [];
  state.SelectDateRange = dateUtils.formatDateRangeWithTimezone(state.DiyDateValue);
}
function onWeeklyDateChange(fieldValue, fieldValue2) {
  state.SelectDateRange = fieldValue ? dateUtils.getWeekDateRange(fieldValue) : [];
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
    dataList: state.SelectAlarmData,
    dateType: state.SelectDateType,
    dateRange: "Diy" === state.SelectDateType ? dateUtils.formatDateRangeWithTimezone(state.DiyDateValue) : state.SelectDateRange
  };
  "" != deviceListRecord.dateRange && "" != deviceListRecord.dateRange[0] ? (state.messageShowLoad = true, dataHistoryApi.getAlarmHistoryList(deviceListRecord).then(function (response) {
    isSuccessCode(response.data.code) && (state.dataSource = response.data.list);
    state.messageShowLoad = false;
  })) : message.error(state.$t("reporting.AlarmHistory.SelectDateError"));
}
function formatDate(fieldValue) {
  return dateUtils.formatDateTimeValue(fieldValue, "yyyy-MM-dd hh:mm:ss");
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
  get dayjs() {return __data_moment.value;},
  set dayjs(v: DynamicValue) {__data_moment.value = v;},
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
  get loadExecl() {return loadExecl.value;},
  set loadExecl(v: DynamicValue) {loadExecl.value = v;},
  get isLoadExecl() {return isLoadExecl.value;},
  set isLoadExecl(v: DynamicValue) {isLoadExecl.value = v;},
  get exportName() {return exportName.value;},
  set exportName(v: DynamicValue) {exportName.value = v;},
  get json_fields_cn() {return json_fields_cn.value;},
  set json_fields_cn(v: DynamicValue) {json_fields_cn.value = v;},
  get json_fields_en() {return json_fields_en.value;},
  set json_fields_en(v: DynamicValue) {json_fields_en.value = v;},
  get json_fields() {return json_fields.value;},
  set json_fields(v: DynamicValue) {json_fields.value = v;},
  get json_meta() {return json_meta.value;},
  set json_meta(v: DynamicValue) {json_meta.value = v;},
  get SelectDateType() {return SelectDateType.value;},
  set SelectDateType(v: DynamicValue) {SelectDateType.value = v;},
  get SelectDevice() {return SelectDevice.value;},
  set SelectDevice(v: DynamicValue) {SelectDevice.value = v;},
  get SelectDateRange() {return SelectDateRange.value;},
  set SelectDateRange(v: DynamicValue) {SelectDateRange.value = v;},
  get DiyDateValue() {return DiyDateValue.value;},
  set DiyDateValue(v: DynamicValue) {DiyDateValue.value = v;},
  get SelectAlarmData() {return SelectAlarmData.value;},
  set SelectAlarmData(v: DynamicValue) {SelectAlarmData.value = v;},
  get selectedQuerySchemeUuid() {return selectedQuerySchemeUuid.value;},
  set selectedQuerySchemeUuid(v: DynamicValue) {selectedQuerySchemeUuid.value = v;},
  get querySchemes() {return querySchemes.value;},
  set querySchemes(v: DynamicValue) {querySchemes.value = v;},
  get querySchemeModalVisible() {return querySchemeModalVisible.value;},
  set querySchemeModalVisible(v: DynamicValue) {querySchemeModalVisible.value = v;},
  get querySchemeSaving() {return querySchemeSaving.value;},
  set querySchemeSaving(v: DynamicValue) {querySchemeSaving.value = v;},
  get querySchemeName() {return querySchemeName.value;},
  set querySchemeName(v: DynamicValue) {querySchemeName.value = v;},
  get querySchemeSaveAs() {return querySchemeSaveAs.value;},
  set querySchemeSaveAs(v: DynamicValue) {querySchemeSaveAs.value = v;},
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
  formatChartTime: formatChartTime,
  chargeDateType: chargeDateType,
  handleSearch: handleSearch,
  handlePopupScroll: handlePopupScroll,
  handleExport: handleExport,
  filterOption: filterOption,
  parseSchemeList: parseSchemeList,
  getQuerySchemeList: getQuerySchemeList,
  getSelectedQueryScheme: getSelectedQueryScheme,
  applyQueryScheme: applyQueryScheme,
  handleQuerySchemeChange: handleQuerySchemeChange,
  cleanSelectedAlarmData: cleanSelectedAlarmData,
  openSaveQuerySchemeModal: openSaveQuerySchemeModal,
  saveQueryScheme: saveQueryScheme,
  deleteQueryScheme: deleteQueryScheme,
  SelectTreeDevice: SelectTreeDevice,
  GetDeviceModelDataList: GetDeviceModelDataList,
  onDateChange: onDateChange,
  onCustomDateChange: onCustomDateChange,
  onWeeklyDateChange: onWeeklyDateChange,
  getMonitorTree: getMonitorTree,
  QueryAlarmList: QueryAlarmList,
  formatDate: formatDate
};
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
__data_moment.value = computedValue;
dataZ.value = [];
valueData.value = "";
treePageSize.value = 100;
scrollPage.value = 1;
frontDataZ.value = [];
pagination.value = {
  pageSize: 15,
  showSizeChanger: true
};
loadExecl.value = null;
isLoadExecl.value = false;
exportName.value = "";
json_fields_cn.value = {
  "名称": {
    field: "AlarmName",
    callback: function (fieldValue) {
      return state.$t(fieldValue);
    }
  },
  "设备": "DeviceName",
  "告警时间": {
    field: "HappenTime",
    callback: function (entryValue?: DynamicValue) {
      return dateUtils.formatDateTimeValue(entryValue, "yyyy-MM-dd hh:mm:ss");
    }
  },
  "告警信息": {
    field: "AlarmMessage",
    callback: function (dataValue?: DynamicValue) {
      return state.$t(dataValue);
    }
  },
  "清除时间": {
    field: "ClearTime",
    callback: function (optionValue?: DynamicValue) {
      return dateUtils.formatDateTimeValue(optionValue, "yyyy-MM-dd hh:mm:ss");
    }
  },
  "告警等级": {
    field: "alarmLevel",
    callback: function (inputValue?: DynamicValue) {
      switch (inputValue) {
        case 0:
          return state.$t("dataModel.alarm.Tips");
        case 1:
          return state.$t("dataModel.alarm.Minor");
        case 2:
          return state.$t("dataModel.alarm.Importance");
        case 3:
          return state.$t("dataModel.alarm.Urgency");
        case 4:
          return state.$t("dataModel.alarm.Deadly");
      }
    }
  },
  "保持时间": "KeepTime"
};
json_fields_en.value = {
  AlarmName: {
    field: "AlarmName",
    callback: function (resultValue?: DynamicValue) {
      return state.$t(resultValue);
    }
  },
  DeviceName: "DeviceName",
  AlarmMessage: {
    field: "AlarmMessage",
    callback: function (cellValue?: DynamicValue) {
      return state.$t(cellValue);
    }
  },
  HappenTime: {
    field: "HappenTime",
    callback: function (rowValue?: DynamicValue) {
      return dateUtils.formatDateTimeValue(rowValue, "yyyy-MM-dd hh:mm:ss");
    }
  },
  ClearTime: {
    field: "ClearTime",
    callback: function (payloadValue?: DynamicValue) {
      return dateUtils.formatDateTimeValue(payloadValue, "yyyy-MM-dd hh:mm:ss");
    }
  },
  AlarmLevel: {
    field: "alarmLevel",
    callback: function (fieldValue) {
      switch (fieldValue) {
        case 0:
          return state.$t("dataModel.alarm.Tips");
        case 1:
          return state.$t("dataModel.alarm.Minor");
        case 2:
          return state.$t("dataModel.alarm.Importance");
        case 3:
          return state.$t("dataModel.alarm.Urgency");
        case 4:
          return state.$t("dataModel.alarm.Deadly");
      }
    }
  },
  KeepTime: "KeepTime"
};
json_fields.value = {};
json_meta.value = [[{
  " key ": " charset ",
  " value ": " utf- 8 "
}]];
SelectDateType.value = "Day";
SelectDevice.value = [];
SelectDateRange.value = dateUtils.formatDateTime(Date.now(), "YYYY-MM-DD");
DiyDateValue.value = dateUtils.getDayDateRange();
SelectAlarmData.value = [];
selectedQuerySchemeUuid.value = void 0;
querySchemes.value = [];
querySchemeModalVisible.value = false;
querySchemeSaving.value = false;
querySchemeName.value = "";
querySchemeSaveAs.value = false;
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
    customRender: "AlarmName",
    title: "reporting.AlarmHistory.AlarmName"
  },
  dataIndex: "AlarmName"
}, {
  width: "10%",
  slotName: "dataModel.editData.AlarmMessage",
  scopedSlots: {
    customRender: "AlarmMessage",
    title: "dataModel.editData.AlarmMessage"
  },
  dataIndex: "AlarmMessage"
}, {
  width: "10%",
  slotName: "reporting.AlarmHistory.HappenTime",
  scopedSlots: {
    customRender: "HappenTime",
    title: "reporting.AlarmHistory.HappenTime"
  },
  dataIndex: "HappenTime"
}, {
  width: "10%",
  slotName: "reporting.AlarmHistory.ClearTime",
  scopedSlots: {
    customRender: "ClearTime",
    title: "reporting.AlarmHistory.ClearTime"
  },
  dataIndex: "ClearTime"
}, {
  width: "7%",
  slotName: "reporting.AlarmHistory.AlarmLevel",
  scopedSlots: {
    customRender: "AlarmLevel",
    title: "reporting.AlarmHistory.AlarmLevel"
  },
  dataIndex: "AlarmLevel"
}, {
  width: "7%",
  slotName: "reporting.AlarmHistory.KeepTime",
  scopedSlots: {
    customRender: "KeepTime",
    title: "reporting.AlarmHistory.KeepTime"
  },
  dataIndex: "KeepTime"
}, {
  width: "12%",
  slotName: "maintenance.fields.workOrder",
  scopedSlots: {
    customRender: "WorkOrder",
    title: "maintenance.fields.workOrder"
  },
  dataIndex: "work_order_uuid"
}];
dataSource.value = [];
conditionExpress.value = "";
selectedRows.value = [];
onMounted(function () {
  "CN" == getLocale() ? state.json_fields = state.json_fields_cn : state.json_fields = state.json_fields_en;
  state.exportName = state.$t("reporting.AlarmHistory.exportName") + "." + dateUtils.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls";
});
onActivated(function () {
  state._hasBeenActivated && state.getMonitorTree();
  state._hasBeenActivated = true;
});
(() => {
  state.getMonitorTree();
  state.GetDeviceModelDataList();
  state.getQuerySchemeList();
})();
defineExpose(state);</script>
<style src="@/styles/views/ops/AlarmHistory.css"></style>
