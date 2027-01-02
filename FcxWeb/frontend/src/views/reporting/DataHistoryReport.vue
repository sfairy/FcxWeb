<template>

<a-card class="view-data-history-report">
  <div class="hist-query-form">
    <a-form layout="horizontal">
      <div :class="advanced?null:'fold'">
        <a-row>
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DeviceList')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-tree-select class="u-width-100pct" show-search="" tree-node-filter-prop="title" :getPopupContainer="getPopupContainer" tree-checkable="" allow-clear="" popup-class-name="tree-dropdown-scroll-400" :tree-data="deviceTreeData" :field-names="{value:'key',title:'text'}" :placeholder="$t('reporting.AlarmHistory.DeviceList')" tree-default-expand-all="" v-model:value="SelectDevice" @change="SelectTreeDevice">
              </a-tree-select>
            </a-form-item>
          </a-col>
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DataList')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-select class="u-width-100pct" :getPopupContainer="getPopupContainer" allowClear="" show-search="" optionFilterProp="children" mode="multiple" :token-separators="[',']" v-model:value="SelectAlarmData" @dropdownVisibleChange="GetDeviceModelDataList" @popupScroll="handlePopupScroll" @search="handleSearch">
                <template :key="index" v-for="(item, index) in frontDataZ">
                  <a-select-option :value="item.uuid" >
                    {{ $t(item.name) }}</a-select-option>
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
                          <a-date-picker class="u-width-100pct" :defaultValue="dayjs(formatChartTime(Date.now(),'YYYY-MM-DD'),'YYYY-MM-DD')" :getPopupContainer="getPopupContainer" size="default" :placeholder="$t('reporting.AlarmHistory.DateDayType')" @change="onDateChange">
                          </a-date-picker>
                        </template>
                        <template v-if="'Month'==SelectDateType">
                          <a-month-picker class="u-width-100pct" :defaultValue="dayjs(formatChartTime(Date.now(),'YYYY-MM-DD'),'YYYY-MM-DD')" :getPopupContainer="getPopupContainer" size="default" :placeholder="$t('reporting.AlarmHistory.DateMonthType')" @change="onDateChange">
                          </a-month-picker>
                        </template>
                        <template v-if="'Weekly'==SelectDateType">
                          <a-week-picker class="u-width-100pct" :defaultValue="dayjs(formatChartTime(Date.now(),'YYYY-MM-DD'),'YYYY-MM-DD')" :getPopupContainer="getPopupContainer" size="default" :placeholder="$t('reporting.AlarmHistory.DateWeeklyType')" @change="onWeeklyDateChange">
                          </a-week-picker>
                        </template>
                        <template v-if="'Diy'==SelectDateType">
                          <a-range-picker popupClassName="data-history-date-picker-dropdown" :getPopupContainer="getPopupContainer" :showTime="{defaultValue:[dayjs('00:00:00','HH:mm:ss'),dayjs('23:59:59','HH:mm:ss')]}" format="YYYY-MM-DD HH:mm:ss" size="default" v-model:value="DiyDateValue" @change="onCustomDateChange">
                          </a-range-picker>
                        </template>
                      </a-form-item>
                    </a-col>
                    <a-col class="u-margin-left-10px" :md="getWindowColMd" :sm="24">
                      <a-form-item :label="$t('reporting.AlarmHistory.TimeWindows')" :labelCol="{span:6}" :wrapperCol="{span:10,offset:1}">
                        <a-input v-model:value="dataWindows">
                        </a-input>
                      </a-form-item>
                    </a-col>
                    <template v-if="'Diy'==SelectDateType">
                      <a-col :md="3" :sm="24">
                        <span class="u-float-right-margin-top-3px">
                          <a-button :disabled="messageShowLoad" type="primary" @click="QueryHistoryDataList">
                            {{ $t('reporting.AlarmHistory.Query') }}</a-button>
                          </span>
                        </a-col>
                      </template>
                      <template v-else>
                        <a-col :md="2" :sm="24">
                          <span class="u-float-right-margin-top-3px">
                            <a-button :disabled="messageShowLoad" type="primary" @click="QueryHistoryDataList">
                              {{ $t('reporting.AlarmHistory.Query') }}</a-button>
                            </span>
                          </a-col>
                        </template>
                        <a-col :md="2" :sm="24">
                          <span class="u-float-left-margin-top-3px">
                            <a-button class="u-margin-left-5px" :disabled="isLoadExecl||!dataSource.length" type="default" @click="handleExport">
                              {{ $t('reporting.AlarmHistory.Export') }}</a-button>
                            </span>
                          </a-col>
                        </a-row>
                      </div>
                    </a-form>
                  </div>
                  <a-spin wrapper-class-name="u-padding-1px" :spinning="messageShowLoad" :tip="$t('diyReport.QueryLoading')">
                    <template v-if="dataSource.length||messageShowLoad">
                      <a-table :pagination="tablePagination" :columns="columns" :data-source="dataSource" :rowKey="function(value){return value.key;}" :scroll="tableScroll" bo="">
                        <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
                          <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;MainTime&quot;) || column.key === &quot;MainTime&quot; || column.dataIndex === &quot;MainTime&quot; || column.slotName === &quot;MainTime&quot;">
                            <span>
                              {{formatDate(text)}}</span>
                                      </template>
                          </template>
                          </a-table>
                        </template>
                        <template v-else>
                          <div class="u-text-align-center-padding-40px-color-999">
                            {{ $t('reporting.AlarmHistory.NoData') }}</div>
                          </template>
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
import { usePopupContainer } from "@/composables/usePopupContainer";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { toArray } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import * as monitorApi from "@/api/services/MonitorApi";
import * as dataHistoryApi from "@/api/services/DataHistoryApi";
import { dayjs } from "@/utils/date";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import type { DynamicValue } from "@/types/dynamic";
import { getLocale } from "@/locales";
import * as dateUtils from "@/utils/date";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "DataHistoryQueryReport" });
const __propsDecl = defineProps({
  tablePagination: {
    type: Object,
    default: function (this: DynamicValue) {
      return {
        pageSize: 15,
        showSizeChanger: true,
        showTotal: function (this: DynamicValue, itemValue?: DynamicValue) {
          return "".concat(itemValue);
        }
      };
    }
  },
  fitHeight: {
    type: Number,
    default: 0
  }
});
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const computedValue = dayjs;
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const { getUnscaledPopupContainer } = usePopupContainer();
const __form_ref_form = ref(null);
const form = createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const tablePagination = computed(() => __propsDecl["tablePagination"]);
const fitHeight = computed(() => __propsDecl["fitHeight"]);
const __data_moment = ref(undefined);
const dataWindows = ref(undefined);
const pagination = ref(undefined);
const dataZ = ref(undefined);
const valueData = ref(undefined);
const treePageSize = ref(undefined);
const scrollPage = ref(undefined);
const frontDataZ = ref(undefined);
const fitScrollY = ref(undefined);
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
const deviceTreeData = ref(undefined);
const AlarmDataTree = ref(undefined);
const messageShowLoad = ref(undefined);
const advanced = ref(undefined);
const refIconLoading = ref(undefined);
const baseColumns = ref(undefined);
const columns = ref(undefined);
const dataSource = ref(undefined);
const conditionExpress = ref(undefined);
const selectedRows = ref(undefined);
const rawApiData = ref(undefined);
const cacheDeviceNames = ref(undefined);
const cacheDataNames = ref(undefined);
const tableScroll = computed(function () {
  var selectedValue = state.fitHeight > 0 ? state.fitScrollY : 0;
  return mergeRecords(mergeRecords({
    x: "max-content"
  }, selectedValue > 0 ? {
    y: selectedValue
  } : {}), {}, {
    scrollToFirstRowOnChange: true
  });
});
const getWindowColMd = computed(function () {
  return "Diy" === state.SelectDateType ? 10 : 8;
});
const getWindowInputWidth = computed(function () {
  return window.innerWidth < 992 ? "100%" : "Diy" === state.SelectDateType ? "180px" : "100%";
});
const formatChartTime = dateUtils.formatDateTime;
function updateFitScrollY() {
  if (state.fitHeight > 0 && state.$el && !state._fitUpdating) {
    state._fitUpdating = true;
    nextTick(function () {
      state._fitUpdating = false;
    });
    var $elValue = state.$el,
      querySelectorValue = $elValue.querySelector(".hist-query-form"),
      querySelectorValue2 = $elValue.querySelector(".ant-pagination"),
      querySelectorValue3 = $elValue.querySelector(".ant-card-body"),
      numericValue = 0;
    if (querySelectorValue3) {
      var getComputedStyleValue = window.getComputedStyle(querySelectorValue3);
      numericValue = (parseFloat(getComputedStyleValue.paddingTop) || 0) + (parseFloat(getComputedStyleValue.paddingBottom) || 0);
    }
    var endpointMap = querySelectorValue ? querySelectorValue.offsetHeight : 0,
      selectedValue = querySelectorValue2 ? querySelectorValue2.offsetHeight : 0,
      querySelectorValue4 = $elValue.querySelector(".ant-table-thead"),
      selectedValue2 = querySelectorValue4 ? querySelectorValue4.offsetHeight : 39,
      floorValue = Math.floor(state.fitHeight - numericValue - endpointMap - selectedValue2 - selectedValue - 14),
      selectedValue3 = floorValue > 40 ? floorValue : 0;
    selectedValue3 !== state.fitScrollY && (state.fitScrollY = selectedValue3);
  }
}
function getPopupContainer(resultValue) {
  return getUnscaledPopupContainer(resultValue);
}
function chargeDateType(event) {
  var fieldValue = event.target.value;
  "Day" === fieldValue ? state.SelectDateRange = dateUtils.formatDateTime(Date.now(), "YYYY-MM-DD") : "Weekly" === fieldValue ? state.SelectDateRange = dateUtils.getWeekDateRange() : "Month" === fieldValue ? state.SelectDateRange = dateUtils.formatDateTime(Date.now(), "YYYY-MM") : (state.DiyDateValue = dateUtils.getDayDateRange(), state.SelectDateRange = dateUtils.formatDateRangeWithTimezone(state.DiyDateValue));
}
function SelectTreeDevice(cellValue, rowValue, payloadValue) {
  state.GetDeviceModelDataList();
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
      state.scrollPage += 1;
      var minValue = Math.min(state.treePageSize * state.scrollPage, state.dataZ.length),
        selectedValue = state.valueData ? state.allDataZ.slice(0, minValue) : state.dataZ.slice(0, minValue);
      state.frontDataZ = selectedValue;
    }
  }
}
function handleExport() {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return state.isLoadExecl = true, state.loadExecl = message.loading(state.$t("reporting.AlarmHistory.LoadingExecl"), 0), prevValue.prev = 2, prevValue.next = 5, excelExportUtils.createExportDescriptor(state.dataSource, state.json_fields, state.exportName.replace(".xls", ""));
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
function GetDeviceModelDataList(fieldValue) {
  state.AlarmDataTree = [];
  state.dataZ = [];
  state.frontDataZ = [];
  var selectDeviceRecord: Record<string, DynamicValue> = {
    SelectDevice: state.SelectDevice,
    getType: 2
  };
  monitorApi.getDeviceModelDataList(selectDeviceRecord).then(function (response?: DynamicValue) {
    isSuccessCode(response.data.code) && (response.data.list.forEach(function (entryItem) {
      entryItem.DataList && entryItem.DataList.length && entryItem.DataList.forEach(function (entryItem) {
        state.dataZ.push(entryItem);
        state.AlarmDataTree.push(entryItem);
      });
    }), state.frontDataZ = state.dataZ.slice(0, 100));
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
function handleApiData(lengthValue) {
  if (!lengthValue || !lengthValue.length) return {
    tableData: [],
    deviceNames: [],
    dataNames: []
  };
  var normalizedList = Array.from(new Set(lengthValue.flatMap(function (itemsValue?: DynamicValue) {
      return itemsValue.Items.map(function (entryItem) {
        return entryItem.DeviceName;
      });
    }))),
    sortValue = Array.from(new Set(lengthValue.flatMap(function (itemsValue) {
      return itemsValue.Items.map(function (entryItem) {
        return entryItem.DataName;
      });
    }))).sort(),
    derivedList = lengthValue.map(function (entryItem, itemIndex?: DynamicValue) {
      var entityRecord: Record<string, DynamicValue> = {
        key: "row_".concat(itemIndex, "_").concat(entryItem.MainTime),
        MainTime: entryItem.MainTime
      };
      return normalizedList.forEach(function (entryItem) {
        sortValue.forEach(function (entryItem) {
          var findValue = entryItem.Items.find(function (entryItem) {
            return entryItem.DeviceName === entryItem && entryItem.DataName === entryItem;
          });
          entityRecord["".concat(entryItem, "_").concat(entryItem)] = findValue ? findValue.DataValue : "-";
        });
      }), entityRecord;
    });
  return {
    tableData: derivedList,
    deviceNames: normalizedList,
    dataNames: sortValue
  };
}
function generateDynamicColumns(lengthValue, lengthValue2) {
  return lengthValue.length && lengthValue2.length ? lengthValue.flatMap(function (fieldValue) {
    return lengthValue2.map(function (entryItem) {
      return {
        width: "".concat(88 / (lengthValue.length * lengthValue2.length), "%"),
        dataIndex: "".concat(fieldValue, "_").concat(entryItem),
        key: "".concat(fieldValue, "_").concat(entryItem),
        title: "".concat(fieldValue, "(").concat(entryItem, ")"),
        ellipsis: true,
        tooltip: true,
        sortable: true,
        align: "center",
        sortMethod: function (fieldValue, fieldValue2) {
          return ("-" === fieldValue ? 0 : Number(fieldValue)) - ("-" === fieldValue2 ? 0 : Number(fieldValue2));
        }
      };
    });
  }) : [];
}
function syncExportFields() {
  if (state.cacheDeviceNames.length && state.cacheDataNames.length) {
    var computedValue = "CN" === getLocale();
    state.json_fields = computedValue ? mergeRecords({}, state.json_fields_cn) : mergeRecords({}, state.json_fields_en);
    state.cacheDeviceNames.forEach(function (entryItem) {
      state.cacheDataNames.forEach(function (entryItem) {
        var derivedList = "".concat(entryItem, "_").concat(entryItem),
          derivedList2 = "".concat(entryItem, "(").concat(entryItem, ")");
        state.json_fields[derivedList2] = derivedList;
      });
    });
  }
}
function QueryHistoryDataList() {
  state.dataSource = [];
  state.columns = toArray(state.baseColumns);
  var deviceListRecord: Record<string, DynamicValue> = {
    deviceList: state.SelectDevice,
    dataList: state.SelectAlarmData,
    dateType: state.SelectDateType,
    dateRange: "Diy" === state.SelectDateType ? dateUtils.formatDateRangeWithTimezone(state.DiyDateValue) : state.SelectDateRange,
    dataWindows: parseInt(state.dataWindows)
  };
  "" === deviceListRecord.dateRange || Array.isArray(deviceListRecord.dateRange) && !deviceListRecord.dateRange[0] ? message.error(state.$t("reporting.AlarmHistory.SelectDateError")) : (state.messageShowLoad = true, dataHistoryApi.getDataHistoryReport(deviceListRecord).then(function (response) {
    if (isSuccessCode(response.data.code)) {
      state.rawApiData = response.data.list;
      var handleApiDataValue = state.handleApiData(state.rawApiData),
        tableDataValue = handleApiDataValue.tableData,
        deviceNamesValue = handleApiDataValue.deviceNames,
        dataNamesValue = handleApiDataValue.dataNames;
      state.cacheDeviceNames = deviceNamesValue;
      state.cacheDataNames = dataNamesValue;
      state.dataSource = tableDataValue;
      var generateDynamicColumnsValue = state.generateDynamicColumns(deviceNamesValue, dataNamesValue);
      state.columns = ([] as DynamicValue[]).concat(toArray(state.baseColumns), toArray(generateDynamicColumnsValue));
      state.syncExportFields();
      state.pagination.total = state.dataSource.length;
      state.exportName = "".concat(state.$t("reporting.DataHistory.exportName"), "_").concat(dateUtils.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss"), ".xls");
    } else message.error(response.data.msg || state.$t("reporting.AlarmHistory.QueryFail"));
    state.messageShowLoad = false;
  }).catch(function (fieldValue) {
    state.messageShowLoad = false;
    message.error(state.$t("reporting.AlarmHistory.QueryFail"));
  }));
}
function formatDate(optionValue) {
  return dateUtils.formatDateTimeValue(optionValue, "yyyy-MM-dd hh:mm:ss");
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
  get tablePagination() {return tablePagination.value;},
  get fitHeight() {return fitHeight.value;},
  get dayjs() {return __data_moment.value;},
  set dayjs(v: DynamicValue) {__data_moment.value = v;},
  get dataWindows() {return dataWindows.value;},
  set dataWindows(v: DynamicValue) {dataWindows.value = v;},
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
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
  get fitScrollY() {return fitScrollY.value;},
  set fitScrollY(v: DynamicValue) {fitScrollY.value = v;},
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
  get baseColumns() {return baseColumns.value;},
  set baseColumns(v: DynamicValue) {baseColumns.value = v;},
  get columns() {return columns.value;},
  set columns(v: DynamicValue) {columns.value = v;},
  get dataSource() {return dataSource.value;},
  set dataSource(v: DynamicValue) {dataSource.value = v;},
  get conditionExpress() {return conditionExpress.value;},
  set conditionExpress(v: DynamicValue) {conditionExpress.value = v;},
  get selectedRows() {return selectedRows.value;},
  set selectedRows(v: DynamicValue) {selectedRows.value = v;},
  get rawApiData() {return rawApiData.value;},
  set rawApiData(v: DynamicValue) {rawApiData.value = v;},
  get cacheDeviceNames() {return cacheDeviceNames.value;},
  set cacheDeviceNames(v: DynamicValue) {cacheDeviceNames.value = v;},
  get cacheDataNames() {return cacheDataNames.value;},
  set cacheDataNames(v: DynamicValue) {cacheDataNames.value = v;},
  get form() {return form;},
  get tableScroll() {return tableScroll.value;},
  get getWindowColMd() {return getWindowColMd.value;},
  get getWindowInputWidth() {return getWindowInputWidth.value;},
  formatChartTime: formatChartTime,
  updateFitScrollY: updateFitScrollY,
  getPopupContainer: getPopupContainer,
  chargeDateType: chargeDateType,
  SelectTreeDevice: SelectTreeDevice,
  handleSearch: handleSearch,
  handlePopupScroll: handlePopupScroll,
  handleExport: handleExport,
  filterOption: filterOption,
  GetDeviceModelDataList: GetDeviceModelDataList,
  onDateChange: onDateChange,
  onCustomDateChange: onCustomDateChange,
  onWeeklyDateChange: onWeeklyDateChange,
  getMonitorTree: getMonitorTree,
  handleApiData: handleApiData,
  generateDynamicColumns: generateDynamicColumns,
  syncExportFields: syncExportFields,
  QueryHistoryDataList: QueryHistoryDataList,
  formatDate: formatDate
};
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
__data_moment.value = computedValue;
dataWindows.value = 30;
pagination.value = {
  pageSize: 15,
  showSizeChanger: true,
  showTotal: null
};
dataZ.value = [];
valueData.value = "";
treePageSize.value = 100;
scrollPage.value = 1;
frontDataZ.value = [];
fitScrollY.value = 0;
loadExecl.value = null;
isLoadExecl.value = false;
exportName.value = "";
json_fields_cn.value = {
  "记录时间": {
    field: "MainTime",
    callback: function (fieldValue) {
      return dateUtils.formatDateTimeValue(fieldValue, "yyyy-MM-dd hh:mm:ss");
    }
  }
};
json_fields_en.value = {
  "Record Time": {
    field: "MainTime",
    callback: function (entryValue?: DynamicValue) {
      return dateUtils.formatDateTimeValue(entryValue, "yyyy-MM-dd hh:mm:ss");
    }
  }
};
json_fields.value = {};
json_meta.value = [[{
  key: "charset",
  value: "utf-8"
}]];
SelectDateType.value = "Day";
SelectDevice.value = [];
SelectDateRange.value = dateUtils.formatDateTime(Date.now(), "YYYY-MM-DD");
DiyDateValue.value = dateUtils.getDayDateRange();
SelectAlarmData.value = [];
deviceTreeData.value = [];
AlarmDataTree.value = [];
messageShowLoad.value = false;
advanced.value = true;
refIconLoading.value = false;
baseColumns.value = [{
  width: "180px",
  slotName: "reporting.DataHistory.RecordTime",
  scopedSlots: {
    customRender: "MainTime",
    title: "reporting.DataHistory.RecordTime"
  },
  dataIndex: "MainTime",
  fixed: "left",
  align: "center",
  customCell: function () {
    return {
      style: {
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis"
      }
    };
  }
}];
columns.value = [];
dataSource.value = [];
conditionExpress.value = "";
selectedRows.value = [];
rawApiData.value = [];
cacheDeviceNames.value = [];
cacheDataNames.value = [];
watch(() => state["fitHeight"], function (newValue: DynamicValue, oldValue: DynamicValue) {
  nextTick(function () {
    return state.updateFitScrollY();
  });
});
watch(() => __locale.value, function (newValue: DynamicValue, oldValue: DynamicValue) {
  state.json_fields = "CN" === newValue ? mergeRecords({}, state.json_fields_cn) : mergeRecords({}, state.json_fields_en);
  state.syncExportFields();
});
onMounted(function () {
  state.pagination.showTotal = function (dataValue?: DynamicValue) {
    return "".concat(state.$t("reporting.AlarmHistory.Total"), " ").concat(dataValue, " ").concat(state.$t("reporting.AlarmHistory.Records"));
  };
  state.json_fields = "CN" === getLocale() ? mergeRecords({}, state.json_fields_cn) : mergeRecords({}, state.json_fields_en);
  state.exportName = "".concat(state.$t("reporting.AlarmHistory.exportName"), "_").concat(dateUtils.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss"), ".xls");
  state.fitHeight > 0 && (nextTick(function () {
    return state.updateFitScrollY();
  }), "undefined" != typeof ResizeObserver && (state._fitResizeObserver = new ResizeObserver(function () {
    return state.updateFitScrollY();
  }), state.$el && state._fitResizeObserver.observe(state.$el)), window.addEventListener("resize", state.updateFitScrollY));
});
onActivated(function () {
  state._hasBeenActivated && state.getMonitorTree();
  state._hasBeenActivated = true;
});
onBeforeUnmount(function () {
  state._fitResizeObserver && (state._fitResizeObserver.disconnect(), state._fitResizeObserver = null);
  window.removeEventListener("resize", state.updateFitScrollY);
});
onUpdated(function () {
  state.fitHeight > 0 && state.updateFitScrollY();
});
(() => {
  state.getMonitorTree();
  state.columns = toArray(state.baseColumns);
})();
defineExpose(state);</script>
<style src="@/styles/views/reporting/DataHistoryReport.css"></style>
