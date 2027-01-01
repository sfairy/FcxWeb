<template>

<a-card>
  <div>
    <a-form layout="horizontal">
      <div :class="advanced?null:'fold'">
        <a-row>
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
                  <a-col :md="8" :sm="24">
                    <a-form-item :label="$t('reporting.AlarmHistory.SelectDate')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
                      <template v-if="'Day'==SelectDateType">
                        <a-date-picker style="width: 100%" :defaultValue="moment()" size="default" :placeholder="$t('reporting.AlarmHistory.DateDayType')" popupClassName="operation-log-date-picker" :getPopupContainer="getCalendarContainer" @change="onDateChange">
                        </a-date-picker>
                      </template>
                      <template v-if="'Month'==SelectDateType">
                        <a-month-picker style="width: 100%" :defaultValue="moment()" size="default" :placeholder="$t('reporting.AlarmHistory.DateMonthType')" popupClassName="operation-log-date-picker" :getPopupContainer="getCalendarContainer" @change="onDateChange">
                        </a-month-picker>
                      </template>
                      <template v-if="'Weekly'==SelectDateType">
                        <a-week-picker style="width: 100%" :defaultValue="moment()" size="default" :placeholder="$t('reporting.AlarmHistory.DateWeeklyType')" popupClassName="operation-log-date-picker" :getPopupContainer="getCalendarContainer" @change="onWeeklyDateChange">
                        </a-week-picker>
                      </template>
                      <template v-if="'Diy'==SelectDateType">
                        <a-range-picker :showTime="{defaultValue:[moment('00:00:00','HH:mm:ss'),moment('23:59:59','HH:mm:ss')]}" format="YYYY-MM-DD HH:mm:ss" size="default" popupClassName="operation-log-date-picker" :getPopupContainer="getCalendarContainer" v-model:value="DiyDateValue" @change="onCustomDateChange">
                        </a-range-picker>
                      </template>
                    </a-form-item>
                  </a-col>
                  <template v-if="'Diy'==SelectDateType">
                    <a-col :md="4" :sm="24">
                      <span style="float: right; margin-top: 3px">
                        <a-button :disabled="messageShowLoad" type="primary" @click="QueryJournal">
                          {{ $t('reporting.AlarmHistory.Query') }}</a-button>
                        </span>
                      </a-col>
                    </template>
                    <template v-else>
                      <a-col :md="2" :sm="24">
                        <span style="float: right; margin-top: 3px">
                          <a-button :disabled="messageShowLoad" type="primary" @click="QueryJournal">
                            {{ $t('reporting.AlarmHistory.Query') }}</a-button>
                          </span>
                        </a-col>
                      </template>
                      <a-col :md="2" :sm="24">
                        <span style="float: left; margin-top: 3px">
                          <a-button style="margin-left: 5px" :disabled="isLoadExecl" type="default" @click="handleExport">
                            {{ $t('reporting.AlarmHistory.Export') }}</a-button>
                          </span>
                        </a-col>
                      </a-row>
                    </div>
                  </a-form>
                </div>
                <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
                  <a-table :pagination="pagination" :columns="columns" :data-source="dataSource" rowKey="Time">
                    <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
                      <template #Content="slotScope">
                        <span>
                          {{ContentSplit(slotScope, componentContext)}}</span>
                        </template>
                        <template #Time="slotScope">
                          <span>
                            {{formatDate(slotScope)}}</span>
                          </template>
                          <template #JournalLevel="slotScope">
                            <span>
                              <template v-if="1001==slotScope">
                                <span style="color: #44aaff">
                                  {{ $t('journal.JournalLevelInfo') }}</span>
                                </template>
                                <template v-else>
                                  <template v-if="1003==slotScope">
                                    <span style="color: #ed1329">
                                      {{ $t('journal.JournalLevelError') }}</span>
                                    </template>
                                    <template v-else>
                                      <template v-if="1002==slotScope">
                                        <span style="color: yellow">
                                          {{ $t('journal.JournalLevelWarning') }}</span>
                                        </template>
                                      </template>
                                    </template>
                                  </span>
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
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import * as runtimeLogApi from "@/api/services/RuntimeLogApi";
import moment from "moment";
import * as dateRangeUtils from "@/utils/modules/DateRangeUtils";
import * as dateFormat from "@/utils/modules/DateFormat";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import type { DynamicValue } from "@/types/dynamic";
import { getLocale as __getLocale } from "@/locales";
defineOptions({ name: "OperationLogger" });
const __propsDecl = defineProps({
  ShowPageCount: {
    type: Number,
    default: 5
  },
  themeName: {
    type: String,
    default: "light"
  }
});
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const computedValue: DynamicValue = moment;
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_form = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const ShowPageCount = __computed(() => __propsDecl["ShowPageCount"]);
const themeName = __computed(() => __propsDecl["themeName"]);
const __data_moment = __ref(undefined);
const pagination = __ref(undefined);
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
const messageShowLoad = __ref(undefined);
const advanced = __ref(undefined);
const componentContext = __ref(undefined);
const refIconLoading = __ref(undefined);
const columns = __ref(undefined);
const dataSource = __ref(undefined);
const conditionExpress = __ref(undefined);
const selectedRows = __ref(undefined);
function getCalendarContainer(closestValue) {
  return closestValue.closest(".operation-log-component") || document.body;
}
function chargeDateType(event) {
  var fieldValue = event.target.value;
  sfcVm.SelectDateRange = "Day" == fieldValue ? computedValue().format("YYYY-MM-DD") : "Weekly" == fieldValue ? dateRangeUtils.getWeekDateRange() : "Month" == fieldValue ? computedValue().format("YYYY-MM") : [computedValue().add(-1, "day"), computedValue()];
}
function handleExport() {
  var componentInstanceSecondary = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValue() {
    return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return componentInstanceSecondary.isLoadExecl = true, componentInstanceSecondary.loadExecl = __message.loading(componentInstanceSecondary.$t("reporting.DataHistory.LoadingExecl"), 0), prevValue.prev = 2, prevValue.next = 5, excelExportUtils.createExportDescriptor(componentInstanceSecondary.dataSource, componentInstanceSecondary.json_fields, componentInstanceSecondary.exportName.replace(".xls", ""));
        case 5:
          return prevValue.prev = 5, __message.destroy(componentInstanceSecondary.loadExecl), componentInstanceSecondary.isLoadExecl = false, prevValue.finish(5);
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
function onDateChange(rowValue, payloadValue) {
  sfcVm.SelectDateRange = payloadValue;
}
function onCustomDateChange(fieldValueSecondary) {
  sfcVm.DiyDateValue = Array.isArray(fieldValueSecondary) ? fieldValueSecondary : [];
  sfcVm.SelectDateRange = dateRangeUtils.formatDateRangeWithTimezone(sfcVm.DiyDateValue);
}
function onWeeklyDateChange(fieldValueTertiary, fieldValueQuaternary) {
  sfcVm.SelectDateRange = fieldValueTertiary ? dateRangeUtils.getWeekDateRange(fieldValueTertiary) : [];
}
function QueryJournal() {
  var componentInstanceTertiary = sfcVm;
  componentInstanceTertiary.dataSource = [];
  var dateTypeRecord: Record<string, DynamicValue> = {
    dateType: sfcVm.SelectDateType,
    dateRange: "Diy" === sfcVm.SelectDateType ? dateRangeUtils.formatDateRangeWithTimezone(sfcVm.DiyDateValue) : sfcVm.SelectDateRange
  };
  "" != dateTypeRecord.dateRange && "" != dateTypeRecord.dateRange[0] ? (sfcVm.messageShowLoad = true, runtimeLogApi.getJournal(dateTypeRecord).then(function (response?: DynamicValue) {
    response.data.code == 0 && (componentInstanceTertiary.dataSource = response.data.list);
    componentInstanceTertiary.messageShowLoad = false;
  })) : __message.error(sfcVm.$t("reporting.AlarmHistory.SelectDateError"));
}
function formatDate(cellValue) {
  return dateFormat.formatDateTimeValue(cellValue, "yyyy-MM-dd hh:mm:ss");
}
function ContentSplit(splitValueTertiary, $tValue) {
  for (var derivedListTertiary = splitValueTertiary.split("&"), textValueTertiary = "", numericValueTertiary = 0; numericValueTertiary < derivedListTertiary.length; numericValueTertiary++) textValueTertiary += numericValueTertiary % 2 == 0 ? $tValue.$t(derivedListTertiary[numericValueTertiary]) : derivedListTertiary[numericValueTertiary];
  return textValueTertiary;
}
const __state: Record<string, DynamicValue> = {
  get ShowPageCount() {return ShowPageCount.value;},
  get themeName() {return themeName.value;},
  get moment() {return __data_moment.value;},
  set moment(v: DynamicValue) {__data_moment.value = v;},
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
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get advanced() {return advanced.value;},
  set advanced(v: DynamicValue) {advanced.value = v;},
  get componentContext() {return componentContext.value;},
  set componentContext(v: DynamicValue) {componentContext.value = v;},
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
  getCalendarContainer: getCalendarContainer,
  chargeDateType: chargeDateType,
  handleExport: handleExport,
  filterOption: filterOption,
  onDateChange: onDateChange,
  onCustomDateChange: onCustomDateChange,
  onWeeklyDateChange: onWeeklyDateChange,
  QueryJournal: QueryJournal,
  formatDate: formatDate,
  ContentSplit: ContentSplit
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
pagination.value = {
  pageSize: 15,
  showSizeChanger: true
};
loadExecl.value = null;
isLoadExecl.value = false;
exportName.value = "";
json_fields_cn.value = {
  "内容": {
    field: "Content",
    callback: function (splitValue?: DynamicValue) {
      for (var derivedList = splitValue.split("&"), textValue = "", numericValue = 0; numericValue < derivedList.length; numericValue++) textValue += numericValue % 2 == 0 ? componentInstance.$t(derivedList[numericValue]) : derivedList[numericValue];
      return textValue;
    }
  },
  "时间": {
    field: "Time",
    callback: function (itemValue?: DynamicValue) {
      return dateFormat.formatDateTimeValue(itemValue, "yyyy-MM-dd hh:mm:ss");
    }
  },
  "等级": {
    field: "JournalLevel",
    callback: function (currentValue?: DynamicValue) {
      switch (currentValue) {
        case "1001":
          return componentInstance.$t("journal.JournalLevelInfo");
        case "1002":
          return componentInstance.$t("journal.JournalLevelError");
        case "1003":
          return componentInstance.$t("journal.JournalLevelWarning");
      }
    }
  },
  "操作者": {
    field: "Operator",
    callback: function (entryValue?: DynamicValue) {
      return componentInstance.$t(entryValue);
    }
  },
  "请求信息": {
    field: "ClientInfo",
    callback: function (dataValue?: DynamicValue) {
      return componentInstance.$t(dataValue);
    }
  }
};
json_fields_en.value = {
  Content: {
    field: "Content",
    callback: function (splitValueSecondary?: DynamicValue) {
      for (var derivedListSecondary = splitValueSecondary.split("&"), textValueSecondary = "", numericValueSecondary = 0; numericValueSecondary < derivedListSecondary.length; numericValueSecondary++) textValueSecondary += numericValueSecondary % 2 == 0 ? componentInstance.$t(derivedListSecondary[numericValueSecondary]) : derivedListSecondary[numericValueSecondary];
      return textValueSecondary;
    }
  },
  Time: {
    field: "Time",
    callback: function (optionValue?: DynamicValue) {
      return dateFormat.formatDateTimeValue(optionValue, "yyyy-MM-dd hh:mm:ss");
    }
  },
  Level: {
    field: "JournalLevel",
    callback: function (inputValue?: DynamicValue) {
      switch (inputValue) {
        case "1001":
          return componentInstance.$t("journal.JournalLevelInfo");
        case "1002":
          return componentInstance.$t("journal.JournalLevelError");
        case "1003":
          return componentInstance.$t("journal.JournalLevelWarning");
      }
    }
  },
  Operator: {
    field: "Operator",
    callback: function (resultValue?: DynamicValue) {
      return componentInstance.$t(resultValue);
    }
  },
  RequestInfo: {
    field: "ClientInfo",
    callback: function (selectedValue?: DynamicValue) {
      return componentInstance.$t(selectedValue);
    }
  }
};
json_fields.value = {};
json_meta.value = [[{
  " key ": " charset ",
  " value ": " utf- 8 "
}]];
SelectDateType.value = "Day";
SelectDevice.value = [];
SelectDateRange.value = computedValue().format("YYYY-MM-DD");
DiyDateValue.value = dateRangeUtils.getDayDateRange();
SelectAlarmData.value = [];
messageShowLoad.value = false;
advanced.value = true;
componentContext.value = this;
refIconLoading.value = false;
columns.value = [{
  slotName: "journal.OperationLog.content",
  width: "20%",
  scopedSlots: {
    customRender: "Content",
    title: "journal.OperationLog.content"
  },
  dataIndex: "Content"
}, {
  width: "10%",
  slotName: "journal.OperationLog.time",
  scopedSlots: {
    customRender: "Time",
    title: "journal.OperationLog.time"
  },
  dataIndex: "Time"
}, {
  width: "10%",
  slotName: "journal.OperationLog.JournalLevel",
  scopedSlots: {
    customRender: "JournalLevel",
    title: "journal.OperationLog.JournalLevel"
  },
  dataIndex: "JournalLevel"
}, {
  width: "10%",
  slotName: "journal.OperationLog.operator",
  scopedSlots: {
    customRender: "operator",
    title: "journal.OperationLog.operator"
  },
  dataIndex: "Operator"
}, {
  width: "15%",
  slotName: "journal.OperationLog.ClientInfo",
  scopedSlots: {
    customRender: "ClientInfo",
    title: "journal.OperationLog.ClientInfo"
  },
  dataIndex: "ClientInfo"
}];
dataSource.value = [];
conditionExpress.value = "";
selectedRows.value = [];
__onMounted(function () {
  "CN" == __getLocale() ? sfcVm.json_fields = sfcVm.json_fields_cn : sfcVm.json_fields = sfcVm.json_fields_en;
  sfcVm.pagination.pageSize = sfcVm.ShowPageCount;
  sfcVm.exportName = sfcVm.$t("journal.title") + "." + dateFormat.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls";
});
__onActivated(function () {

});
(() => {

})();
defineExpose(sfcVm);</script>
<style src="@/styles/views/ops/OperationJournal.css"></style>
