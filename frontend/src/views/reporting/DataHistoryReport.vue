<template>

<a-card>
  <div class="hist-query-form">
    <a-form layout="horizontal">
      <div :class="advanced?null:'fold'">
        <a-row>
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DeviceList')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-tree-select style="width: 100%" show-search="" tree-node-filter-prop="title" :getPopupContainer="getPopupContainer" tree-checkable="" allow-clear="" :dropdown-style="{maxHeight:'400px',overflow:'auto'}" :tree-data="deviceTreeData" :replace-fields="{value:'key',title:'text'}" :placeholder="$t('reporting.AlarmHistory.DeviceList')" tree-default-expand-all="" v-model:value="SelectDevice" @change="SelectTreeDevice">
              </a-tree-select>
            </a-form-item>
          </a-col>
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DataList')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-select style="width: 100%" :getPopupContainer="getPopupContainer" allowClear="" show-search="" optionFilterProp="children" mode="multiple" :token-separators="[',']" v-model:value="SelectAlarmData" @dropdownVisibleChange="GetDeviceModelDataList" @popupScroll="handlePopupScroll" @search="handleSearch">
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
                          <a-date-picker style="width: 100%" :defaultValue="moment(formatChartTime(Date.now(),'YYYY-MM-DD'),'YYYY-MM-DD')" :getPopupContainer="getPopupContainer" size="default" :placeholder="$t('reporting.AlarmHistory.DateDayType')" @change="onDateChange">
                          </a-date-picker>
                        </template>
                        <template v-if="'Month'==SelectDateType">
                          <a-month-picker style="width: 100%" :defaultValue="moment(formatChartTime(Date.now(),'YYYY-MM-DD'),'YYYY-MM-DD')" :getPopupContainer="getPopupContainer" size="default" :placeholder="$t('reporting.AlarmHistory.DateMonthType')" @change="onDateChange">
                          </a-month-picker>
                        </template>
                        <template v-if="'Weekly'==SelectDateType">
                          <a-week-picker style="width: 100%" :defaultValue="moment(formatChartTime(Date.now(),'YYYY-MM-DD'),'YYYY-MM-DD')" :getPopupContainer="getPopupContainer" size="default" :placeholder="$t('reporting.AlarmHistory.DateWeeklyType')" @change="onWeeklyDateChange">
                          </a-week-picker>
                        </template>
                        <template v-if="'Diy'==SelectDateType">
                          <a-range-picker popupClassName="data-history-date-picker-dropdown" :getPopupContainer="getPopupContainer" :showTime="{defaultValue:[moment('00:00:00','HH:mm:ss'),moment('23:59:59','HH:mm:ss')]}" format="YYYY-MM-DD HH:mm:ss" size="default" v-model:value="DiyDateValue" @change="onCustomDateChange">
                          </a-range-picker>
                        </template>
                      </a-form-item>
                    </a-col>
                    <a-col style="margin-left: 10px" :md="getWindowColMd" :sm="24">
                      <a-form-item :label="$t('reporting.AlarmHistory.TimeWindows')" :labelCol="{span:6}" :wrapperCol="{span:10,offset:1}">
                        <a-input v-model:value="dataWindows">
                        </a-input>
                      </a-form-item>
                    </a-col>
                    <template v-if="'Diy'==SelectDateType">
                      <a-col :md="3" :sm="24">
                        <span style="float: right; margin-top: 3px">
                          <a-button :disabled="messageShowLoad" type="primary" @click="QueryHistoryDataList">
                            {{ $t('reporting.AlarmHistory.Query') }}</a-button>
                          </span>
                        </a-col>
                      </template>
                      <template v-else>
                        <a-col :md="2" :sm="24">
                          <span style="float: right; margin-top: 3px">
                            <a-button :disabled="messageShowLoad" type="primary" @click="QueryHistoryDataList">
                              {{ $t('reporting.AlarmHistory.Query') }}</a-button>
                            </span>
                          </a-col>
                        </template>
                        <a-col :md="2" :sm="24">
                          <span style="float: left; margin-top: 3px">
                            <a-button style="margin-left: 5px" :disabled="isLoadExecl||!dataSource.length" type="default" @click="handleExport">
                              {{ $t('reporting.AlarmHistory.Export') }}</a-button>
                            </span>
                          </a-col>
                        </a-row>
                      </div>
                    </a-form>
                  </div>
                  <a-spin style="padding: 1px" :spinning="messageShowLoad" :tip="$t('diyReport.QueryLoading')">
                    <template v-if="dataSource.length||messageShowLoad">
                      <a-table :pagination="tablePagination" :columns="columns" :data-source="dataSource" :rowKey="function(value){return value.key;}" :scroll="tableScroll" bo="">
                        <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
                          <template #MainTime="slotScope">
                            <span>
                              {{formatDate(slotScope)}}</span>
                            </template>
                          </a-table>
                        </template>
                        <template v-else>
                          <div style="text-align: center; padding: 40px; color: #999">
                            {{ $t('reporting.AlarmHistory.NoData') }}</div>
                          </template>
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
import { usePopupContainer } from "@/composables/usePopupContainer";
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import { toArray } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import * as monitorApi from "@/api/services/MonitorApi";
import * as dataHistoryApi from "@/api/services/DataHistoryApi";
import moment from "moment";
import * as dateTime from "@/utils/modules/DateTime";
import * as dateRangeUtils from "@/utils/modules/DateRangeUtils";
import * as dateFormat from "@/utils/modules/DateFormat";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import type { DynamicValue } from "@/types/dynamic";
import { getLocale as __getLocale } from "@/locales";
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
    },
    required: true
  },
  fitHeight: {
    type: Number,
    default: 0
  }
});
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const computedValue: DynamicValue = moment;
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const { getUnscaledPopupContainer } = usePopupContainer();
const __form_ref_form = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const tablePagination = __computed(() => __propsDecl["tablePagination"]);
const fitHeight = __computed(() => __propsDecl["fitHeight"]);
const __data_moment = __ref(undefined);
const dataWindows = __ref(undefined);
const pagination = __ref(undefined);
const dataZ = __ref(undefined);
const valueData = __ref(undefined);
const treePageSize = __ref(undefined);
const scrollPage = __ref(undefined);
const frontDataZ = __ref(undefined);
const fitScrollY = __ref(undefined);
const loadExecl = __ref(undefined);
const isLoadExecl = __ref(undefined);
const exportName = __ref(undefined);
const json_fields_cn = __ref(undefined);
const json_fields_en = __ref(undefined);
const json_fields = __ref(undefined);
const json_meta = __ref(undefined);
const SelectDateType = __ref(undefined);
const SelectDevice = __ref(undefined);
const SelectDateRange = __ref(undefined);
const DiyDateValue = __ref(undefined);
const SelectAlarmData = __ref(undefined);
const deviceTreeData = __ref(undefined);
const AlarmDataTree = __ref(undefined);
const messageShowLoad = __ref(undefined);
const advanced = __ref(undefined);
const refIconLoading = __ref(undefined);
const baseColumns = __ref(undefined);
const columns = __ref(undefined);
const dataSource = __ref(undefined);
const conditionExpress = __ref(undefined);
const selectedRows = __ref(undefined);
const rawApiData = __ref(undefined);
const cacheDeviceNames = __ref(undefined);
const cacheDataNames = __ref(undefined);
const tableScroll = __computed(function () {
  var selectedValue = sfcVm.fitHeight > 0 ? sfcVm.fitScrollY : 0;
  return mergeRecords(mergeRecords({
    x: "max-content"
  }, selectedValue > 0 ? {
    y: selectedValue
  } : {}), {}, {
    scrollToFirstRowOnChange: true
  });
});
const getWindowColMd = __computed(function () {
  return "Diy" === sfcVm.SelectDateType ? 10 : 8;
});
const getWindowInputWidth = __computed(function () {
  return window.innerWidth < 992 ? "100%" : "Diy" === sfcVm.SelectDateType ? "180px" : "100%";
});
const formatChartTime = dateTime.formatDateTime;
function updateFitScrollY() {
  var componentInstanceTertiary = sfcVm;
  if (sfcVm.fitHeight > 0 && sfcVm.$el && !sfcVm._fitUpdating) {
    sfcVm._fitUpdating = true;
    __nextTick(function () {
      componentInstanceTertiary._fitUpdating = false;
    });
    var $elValue = sfcVm.$el,
      querySelectorValue = $elValue.querySelector(".hist-query-form"),
      querySelectorValueSecondary = $elValue.querySelector(".ant-pagination"),
      querySelectorValueTertiary = $elValue.querySelector(".ant-card-body"),
      numericValue = 0;
    if (querySelectorValueTertiary) {
      var getComputedStyleValue = window.getComputedStyle(querySelectorValueTertiary);
      numericValue = (parseFloat(getComputedStyleValue.paddingTop) || 0) + (parseFloat(getComputedStyleValue.paddingBottom) || 0);
    }
    var selectedValueSecondary = querySelectorValue ? querySelectorValue.offsetHeight : 0,
      selectedValueTertiary = querySelectorValueSecondary ? querySelectorValueSecondary.offsetHeight : 0,
      querySelectorValueQuaternary = $elValue.querySelector(".ant-table-thead"),
      selectedValueQuaternary = querySelectorValueQuaternary ? querySelectorValueQuaternary.offsetHeight : 39,
      floorValue = Math.floor(sfcVm.fitHeight - numericValue - selectedValueSecondary - selectedValueQuaternary - selectedValueTertiary - 14),
      selectedValueQuinary = floorValue > 40 ? floorValue : 0;
    selectedValueQuinary !== sfcVm.fitScrollY && (sfcVm.fitScrollY = selectedValueQuinary);
  }
}
function getPopupContainer(resultValue) {
  return getUnscaledPopupContainer(resultValue);
}
function chargeDateType(event) {
  var fieldValue = event.target.value;
  "Day" === fieldValue ? sfcVm.SelectDateRange = dateTime.formatDateTime(Date.now(), "YYYY-MM-DD") : "Weekly" === fieldValue ? sfcVm.SelectDateRange = dateRangeUtils.getWeekDateRange() : "Month" === fieldValue ? sfcVm.SelectDateRange = dateTime.formatDateTime(Date.now(), "YYYY-MM") : (sfcVm.DiyDateValue = dateRangeUtils.getDayDateRange(), sfcVm.SelectDateRange = dateRangeUtils.formatDateRangeWithTimezone(sfcVm.DiyDateValue));
}
function SelectTreeDevice(cellValue, rowValue, payloadValue) {
  sfcVm.GetDeviceModelDataList();
}
function handleSearch(fieldValueSecondary) {
  var componentInstanceQuaternary = sfcVm;
  sfcVm.valueData = fieldValueSecondary;
  fieldValueSecondary ? (sfcVm.frontDataZ = [], sfcVm.scrollPage = 1, sfcVm.dataZ.forEach(function (entryItem?: DynamicValue) {
    entryItem.name.indexOf(fieldValueSecondary) >= 0 && componentInstanceQuaternary.frontDataZ.push(entryItem);
  }), sfcVm.allDataZ = sfcVm.frontDataZ, sfcVm.frontDataZ = sfcVm.frontDataZ.slice(0, 100)) : sfcVm.GetDeviceModelDataList();
}
function handlePopupScroll(eventInfo) {
  var targetValue = eventInfo.target,
    computedValueSecondary = targetValue.scrollHeight - targetValue.scrollTop,
    clientHeightValue = targetValue.clientHeight;
  if (computedValueSecondary === 0 && clientHeightValue === 0) sfcVm.scrollPage = 1;else {
    if (computedValueSecondary < clientHeightValue + 5) {
      sfcVm.scrollPage += 1;
      var minValue = Math.min(sfcVm.treePageSize * sfcVm.scrollPage, sfcVm.dataZ.length),
        selectedValueSenary = sfcVm.valueData ? sfcVm.allDataZ.slice(0, minValue) : sfcVm.dataZ.slice(0, minValue);
      sfcVm.frontDataZ = selectedValueSenary;
    }
  }
}
function handleExport() {
  var componentInstanceQuinary = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValue() {
    return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return componentInstanceQuinary.isLoadExecl = true, componentInstanceQuinary.loadExecl = __message.loading(componentInstanceQuinary.$t("reporting.AlarmHistory.LoadingExecl"), 0), prevValue.prev = 2, prevValue.next = 5, excelExportUtils.createExportDescriptor(componentInstanceQuinary.dataSource, componentInstanceQuinary.json_fields, componentInstanceQuinary.exportName.replace(".xls", ""));
        case 5:
          return prevValue.prev = 5, __message.destroy(componentInstanceQuinary.loadExecl), componentInstanceQuinary.isLoadExecl = false, prevValue.finish(5);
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
function GetDeviceModelDataList(fieldValueTertiary) {
  var componentInstanceSenary = sfcVm;
  sfcVm.AlarmDataTree = [];
  componentInstanceSenary.dataZ = [];
  componentInstanceSenary.frontDataZ = [];
  var selectDeviceRecord: Record<string, DynamicValue> = {
    SelectDevice: sfcVm.SelectDevice,
    getType: 2
  };
  monitorApi.getDeviceModelDataList(selectDeviceRecord).then(function (response?: DynamicValue) {
    response.data.code === 0 && (response.data.list.forEach(function (entryItemSecondary?: DynamicValue) {
      entryItemSecondary.DataList && entryItemSecondary.DataList.length && entryItemSecondary.DataList.forEach(function (entryItemTertiary?: DynamicValue) {
        componentInstanceSenary.dataZ.push(entryItemTertiary);
        componentInstanceSenary.AlarmDataTree.push(entryItemTertiary);
      });
    }), componentInstanceSenary.frontDataZ = componentInstanceSenary.dataZ.slice(0, 100));
  });
}
function onDateChange(fieldValueQuaternary, fieldValueQuinary) {
  sfcVm.SelectDateRange = fieldValueQuinary;
}
function onCustomDateChange(fieldValueSenary) {
  sfcVm.DiyDateValue = Array.isArray(fieldValueSenary) ? fieldValueSenary : [];
  sfcVm.SelectDateRange = dateRangeUtils.formatDateRangeWithTimezone(sfcVm.DiyDateValue);
}
function onWeeklyDateChange(fieldValueSeptenary, fieldValueOctonary) {
  sfcVm.SelectDateRange = fieldValueSeptenary ? dateRangeUtils.getWeekDateRange(fieldValueSeptenary) : [];
}
function getMonitorTree() {
  var componentInstanceSeptenary = sfcVm;
  sfcVm.deviceTreeData = [];
  monitorApi.monitorTree().then(function (responseSecondary?: DynamicValue) {
    responseSecondary.data.code === 0 && (componentInstanceSeptenary.deviceTreeData = responseSecondary.data.list);
  });
}
function handleApiData(lengthValue) {
  if (!lengthValue || !lengthValue.length) return {
    tableData: [],
    deviceNames: [],
    dataNames: []
  };
  var normalizedList = Array.from(new Set(lengthValue.flatMap(function (itemsValue?: DynamicValue) {
      return itemsValue.Items.map(function (entryItemQuaternary?: DynamicValue) {
        return entryItemQuaternary.DeviceName;
      });
    }))),
    sortValue = Array.from(new Set(lengthValue.flatMap(function (itemsValueSecondary?: DynamicValue) {
      return itemsValueSecondary.Items.map(function (entryItemQuinary?: DynamicValue) {
        return entryItemQuinary.DataName;
      });
    }))).sort(),
    derivedList = lengthValue.map(function (entryItemSenary?: DynamicValue, itemIndex?: DynamicValue) {
      var entityRecord: Record<string, DynamicValue> = {
        key: "row_".concat(itemIndex, "_").concat(entryItemSenary.MainTime),
        MainTime: entryItemSenary.MainTime
      };
      return normalizedList.forEach(function (entryItemSeptenary?: DynamicValue) {
        sortValue.forEach(function (entryItemOctonary?: DynamicValue) {
          var findValue = entryItemSenary.Items.find(function (entryItemNonary?: DynamicValue) {
            return entryItemNonary.DeviceName === entryItemSeptenary && entryItemNonary.DataName === entryItemOctonary;
          });
          entityRecord["".concat(entryItemSeptenary, "_").concat(entryItemOctonary)] = findValue ? findValue.DataValue : "-";
        });
      }), entityRecord;
    });
  return {
    tableData: derivedList,
    deviceNames: normalizedList,
    dataNames: sortValue
  };
}
function generateDynamicColumns(lengthValueSecondary, lengthValueTertiary) {
  return lengthValueSecondary.length && lengthValueTertiary.length ? lengthValueSecondary.flatMap(function (fieldValueNonary?: DynamicValue) {
    return lengthValueTertiary.map(function (entryItemDenary?: DynamicValue) {
      return {
        width: "".concat(88 / (lengthValueSecondary.length * lengthValueTertiary.length), "%"),
        dataIndex: "".concat(fieldValueNonary, "_").concat(entryItemDenary),
        key: "".concat(fieldValueNonary, "_").concat(entryItemDenary),
        title: "".concat(fieldValueNonary, "(").concat(entryItemDenary, ")"),
        ellipsis: true,
        tooltip: true,
        sortable: true,
        align: "center",
        sortMethod: function (fieldValueDenary?: DynamicValue, fieldValueAuxiliary?: DynamicValue) {
          return ("-" === fieldValueDenary ? 0 : Number(fieldValueDenary)) - ("-" === fieldValueAuxiliary ? 0 : Number(fieldValueAuxiliary));
        }
      };
    });
  }) : [];
}
function syncExportFields() {
  var componentInstanceOctonary = sfcVm;
  if (sfcVm.cacheDeviceNames.length && sfcVm.cacheDataNames.length) {
    var computedValueTertiary = "CN" === __getLocale();
    sfcVm.json_fields = computedValueTertiary ? mergeRecords({}, sfcVm.json_fields_cn) : mergeRecords({}, sfcVm.json_fields_en);
    sfcVm.cacheDeviceNames.forEach(function (entryItemAuxiliary?: DynamicValue) {
      componentInstanceOctonary.cacheDataNames.forEach(function (entryItemAlternate?: DynamicValue) {
        var derivedListSecondary = "".concat(entryItemAuxiliary, "_").concat(entryItemAlternate),
          derivedListTertiary = "".concat(entryItemAuxiliary, "(").concat(entryItemAlternate, ")");
        componentInstanceOctonary.json_fields[derivedListTertiary] = derivedListSecondary;
      });
    });
  }
}
function QueryHistoryDataList() {
  var componentInstanceNonary = sfcVm;
  componentInstanceNonary.dataSource = [];
  componentInstanceNonary.columns = toArray(componentInstanceNonary.baseColumns);
  var deviceListRecord: Record<string, DynamicValue> = {
    deviceList: sfcVm.SelectDevice,
    dataList: sfcVm.SelectAlarmData,
    dateType: sfcVm.SelectDateType,
    dateRange: "Diy" === sfcVm.SelectDateType ? dateRangeUtils.formatDateRangeWithTimezone(sfcVm.DiyDateValue) : sfcVm.SelectDateRange,
    dataWindows: parseInt(sfcVm.dataWindows)
  };
  "" === deviceListRecord.dateRange || Array.isArray(deviceListRecord.dateRange) && !deviceListRecord.dateRange[0] ? __message.error(sfcVm.$t("reporting.AlarmHistory.SelectDateError")) : (sfcVm.messageShowLoad = true, dataHistoryApi.getDataHistoryReport(deviceListRecord).then(function (responseTertiary?: DynamicValue) {
    if (responseTertiary.data.code === 0) {
      componentInstanceNonary.rawApiData = responseTertiary.data.list;
      var handleApiDataValue = componentInstanceNonary.handleApiData(componentInstanceNonary.rawApiData),
        tableDataValue = handleApiDataValue.tableData,
        deviceNamesValue = handleApiDataValue.deviceNames,
        dataNamesValue = handleApiDataValue.dataNames;
      componentInstanceNonary.cacheDeviceNames = deviceNamesValue;
      componentInstanceNonary.cacheDataNames = dataNamesValue;
      componentInstanceNonary.dataSource = tableDataValue;
      var generateDynamicColumnsValue = componentInstanceNonary.generateDynamicColumns(deviceNamesValue, dataNamesValue);
      componentInstanceNonary.columns = ([] as DynamicValue[]).concat(toArray(componentInstanceNonary.baseColumns), toArray(generateDynamicColumnsValue));
      componentInstanceNonary.syncExportFields();
      componentInstanceNonary.pagination.total = componentInstanceNonary.dataSource.length;
      componentInstanceNonary.exportName = "".concat(componentInstanceNonary.$t("reporting.DataHistory.exportName"), "_").concat(dateFormat.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss"), ".xls");
    } else __message.error(responseTertiary.data.msg || componentInstanceNonary.$t("reporting.AlarmHistory.QueryFail"));
    componentInstanceNonary.messageShowLoad = false;
  }).catch(function (fieldValueAlternate?: DynamicValue) {
    componentInstanceNonary.messageShowLoad = false;
    __message.error(componentInstanceNonary.$t("reporting.AlarmHistory.QueryFail"));
  }));
}
function formatDate(optionValue) {
  return dateFormat.formatDateTimeValue(optionValue, "yyyy-MM-dd hh:mm:ss");
}
const __state: Record<string, DynamicValue> = {
  get tablePagination() {return tablePagination.value;},
  get fitHeight() {return fitHeight.value;},
  get moment() {return __data_moment.value;},
  set moment(v: DynamicValue) {__data_moment.value = v;},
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
    callback: function (currentValue?: DynamicValue) {
      return dateFormat.formatDateTimeValue(currentValue, "yyyy-MM-dd hh:mm:ss");
    }
  }
};
json_fields_en.value = {
  "Record Time": {
    field: "MainTime",
    callback: function (entryValue?: DynamicValue) {
      return dateFormat.formatDateTimeValue(entryValue, "yyyy-MM-dd hh:mm:ss");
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
SelectDateRange.value = dateTime.formatDateTime(Date.now(), "YYYY-MM-DD");
DiyDateValue.value = dateRangeUtils.getDayDateRange();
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
__watch(() => sfcVm["fitHeight"], function (newValue: DynamicValue, oldValue: DynamicValue) {
  var componentInstanceSecondary = sfcVm;
  __nextTick(function () {
    return componentInstanceSecondary.updateFitScrollY();
  });
});
__watch(() => __locale.value, function (newValue: DynamicValue, oldValue: DynamicValue) {
  sfcVm.json_fields = "CN" === inputValue ? mergeRecords({}, sfcVm.json_fields_cn) : mergeRecords({}, sfcVm.json_fields_en);
  sfcVm.syncExportFields();
});
__onMounted(function () {
  var componentInstance = sfcVm;
  sfcVm.pagination.showTotal = function (dataValue?: DynamicValue) {
    return "".concat(componentInstance.$t("reporting.AlarmHistory.Total"), " ").concat(dataValue, " ").concat(componentInstance.$t("reporting.AlarmHistory.Records"));
  };
  sfcVm.json_fields = "CN" === __getLocale() ? mergeRecords({}, sfcVm.json_fields_cn) : mergeRecords({}, sfcVm.json_fields_en);
  sfcVm.exportName = "".concat(sfcVm.$t("reporting.AlarmHistory.exportName"), "_").concat(dateFormat.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss"), ".xls");
  sfcVm.fitHeight > 0 && (__nextTick(function () {
    return componentInstance.updateFitScrollY();
  }), "undefined" != typeof ResizeObserver && (sfcVm._fitResizeObserver = new ResizeObserver(function () {
    return componentInstance.updateFitScrollY();
  }), sfcVm.$el && sfcVm._fitResizeObserver.observe(sfcVm.$el)), window.addEventListener("resize", sfcVm.updateFitScrollY));
});
__onActivated(function () {
  sfcVm._hasBeenActivated && sfcVm.getMonitorTree();
  sfcVm._hasBeenActivated = true;
});
__onBeforeUnmount(function () {
  sfcVm._fitResizeObserver && (sfcVm._fitResizeObserver.disconnect(), sfcVm._fitResizeObserver = null);
  window.removeEventListener("resize", sfcVm.updateFitScrollY);
});
__onUpdated(function () {
  sfcVm.fitHeight > 0 && sfcVm.updateFitScrollY();
});
(() => {
  sfcVm.getMonitorTree();
  sfcVm.columns = toArray(sfcVm.baseColumns);
})();
defineExpose(sfcVm);</script>
<style src="@/styles/views/reporting/DataHistoryReport.css"></style>
