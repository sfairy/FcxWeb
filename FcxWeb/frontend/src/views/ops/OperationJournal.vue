<template>

<a-card class="view-operation-journal">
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
                        <a-date-picker class="u-width-100pct" :defaultValue="dayjs()" size="default" :placeholder="$t('reporting.AlarmHistory.DateDayType')" popupClassName="operation-log-date-picker" :getPopupContainer="getCalendarContainer" @change="onDateChange">
                        </a-date-picker>
                      </template>
                      <template v-if="'Month'==SelectDateType">
                        <a-month-picker class="u-width-100pct" :defaultValue="dayjs()" size="default" :placeholder="$t('reporting.AlarmHistory.DateMonthType')" popupClassName="operation-log-date-picker" :getPopupContainer="getCalendarContainer" @change="onDateChange">
                        </a-month-picker>
                      </template>
                      <template v-if="'Weekly'==SelectDateType">
                        <a-week-picker class="u-width-100pct" :defaultValue="dayjs()" size="default" :placeholder="$t('reporting.AlarmHistory.DateWeeklyType')" popupClassName="operation-log-date-picker" :getPopupContainer="getCalendarContainer" @change="onWeeklyDateChange">
                        </a-week-picker>
                      </template>
                      <template v-if="'Diy'==SelectDateType">
                        <a-range-picker :showTime="{defaultValue:[dayjs('00:00:00','HH:mm:ss'),dayjs('23:59:59','HH:mm:ss')]}" format="YYYY-MM-DD HH:mm:ss" size="default" popupClassName="operation-log-date-picker" :getPopupContainer="getCalendarContainer" v-model:value="DiyDateValue" @change="onCustomDateChange">
                        </a-range-picker>
                      </template>
                    </a-form-item>
                  </a-col>
                  <template v-if="'Diy'==SelectDateType">
                    <a-col :md="4" :sm="24">
                      <span class="u-float-right-margin-top-3px">
                        <a-button :disabled="messageShowLoad" type="primary" @click="QueryJournal">
                          {{ $t('reporting.AlarmHistory.Query') }}</a-button>
                        </span>
                      </a-col>
                    </template>
                    <template v-else>
                      <a-col :md="2" :sm="24">
                        <span class="u-float-right-margin-top-3px">
                          <a-button :disabled="messageShowLoad" type="primary" @click="QueryJournal">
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
                  <a-table :pagination="pagination" :columns="columns" :data-source="dataSource" rowKey="Time">
                    <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
                      <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;Content&quot;) || column.key === &quot;Content&quot; || column.dataIndex === &quot;Content&quot; || column.slotName === &quot;Content&quot;">
                        <span>
                          {{ContentSplit(text, componentContext)}}</span>
                                  </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;Time&quot;) || column.key === &quot;Time&quot; || column.dataIndex === &quot;Time&quot; || column.slotName === &quot;Time&quot;">
                          <span>
                            {{formatDate(text)}}</span>
                                    </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;JournalLevel&quot;) || column.key === &quot;JournalLevel&quot; || column.dataIndex === &quot;JournalLevel&quot; || column.slotName === &quot;JournalLevel&quot;">
                            <span>
                              <template v-if="1001==text">
                                <span class="u-color-44aaff">
                                  {{ $t('journal.JournalLevelInfo') }}</span>
                                </template>
                                <template v-else>
                                  <template v-if="1003==text">
                                    <span class="u-color-ed1329">
                                      {{ $t('journal.JournalLevelError') }}</span>
                                    </template>
                                    <template v-else>
                                      <template v-if="1002==text">
                                        <span class="u-color-yellow">
                                          {{ $t('journal.JournalLevelWarning') }}</span>
                                        </template>
                                      </template>
                                    </template>
                                  </span>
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
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as runtimeLogApi from "@/api/services/RuntimeLogApi";
import { dayjs } from "@/utils/date";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import type { DynamicValue } from "@/types/dynamic";
import { getLocale } from "@/locales";
import * as dateUtils from "@/utils/date";
import { isSuccessCode } from "@/utils/response";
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
const computedValue = dayjs;
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_form = ref(null);
const form = createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const ShowPageCount = computed(() => __propsDecl["ShowPageCount"]);
const themeName = computed(() => __propsDecl["themeName"]);
const __data_moment = ref(undefined);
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
const messageShowLoad = ref(undefined);
const advanced = ref(undefined);
const componentContext = ref(undefined);
const refIconLoading = ref(undefined);
const columns = ref(undefined);
const dataSource = ref(undefined);
const conditionExpress = ref(undefined);
const selectedRows = ref(undefined);
function getCalendarContainer(closestValue) {
  return closestValue.closest(".operation-log-component") || document.body;
}
function chargeDateType(event) {
  var fieldValue = event.target.value;
  state.SelectDateRange = "Day" == fieldValue ? computedValue().format("YYYY-MM-DD") : "Weekly" == fieldValue ? dateUtils.getWeekDateRange() : "Month" == fieldValue ? computedValue().format("YYYY-MM") : [computedValue().add(-1, "day"), computedValue()];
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
function onDateChange(rowValue, payloadValue) {
  state.SelectDateRange = payloadValue;
}
function onCustomDateChange(fieldValue) {
  state.DiyDateValue = Array.isArray(fieldValue) ? fieldValue : [];
  state.SelectDateRange = dateUtils.formatDateRangeWithTimezone(state.DiyDateValue);
}
function onWeeklyDateChange(fieldValue, fieldValue2) {
  state.SelectDateRange = fieldValue ? dateUtils.getWeekDateRange(fieldValue) : [];
}
function QueryJournal() {
  state.dataSource = [];
  var dateTypeRecord: Record<string, DynamicValue> = {
    dateType: state.SelectDateType,
    dateRange: "Diy" === state.SelectDateType ? dateUtils.formatDateRangeWithTimezone(state.DiyDateValue) : state.SelectDateRange
  };
  "" != dateTypeRecord.dateRange && "" != dateTypeRecord.dateRange[0] ? (state.messageShowLoad = true, runtimeLogApi.getJournal(dateTypeRecord).then(function (response?: DynamicValue) {
    isSuccessCode(response.data.code) && (state.dataSource = response.data.list);
    state.messageShowLoad = false;
  })) : message.error(state.$t("reporting.AlarmHistory.SelectDateError"));
}
function formatDate(cellValue) {
  return dateUtils.formatDateTimeValue(cellValue, "yyyy-MM-dd hh:mm:ss");
}
function ContentSplit(splitValue, $tValue) {
  for (var derivedList = splitValue.split("&"), textPayload = "", numericValue = 0; numericValue < derivedList.length; numericValue++) textPayload += numericValue % 2 == 0 ? $tValue.$t(derivedList[numericValue]) : derivedList[numericValue];
  return textPayload;
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
  get ShowPageCount() {return ShowPageCount.value;},
  get themeName() {return themeName.value;},
  get dayjs() {return __data_moment.value;},
  set dayjs(v: DynamicValue) {__data_moment.value = v;},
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
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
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
      for (var derivedList = splitValue.split("&"), textPayload = "", numericValue = 0; numericValue < derivedList.length; numericValue++) textPayload += numericValue % 2 == 0 ? state.$t(derivedList[numericValue]) : derivedList[numericValue];
      return textPayload;
    }
  },
  "时间": {
    field: "Time",
    callback: function (itemValue?: DynamicValue) {
      return dateUtils.formatDateTimeValue(itemValue, "yyyy-MM-dd hh:mm:ss");
    }
  },
  "等级": {
    field: "JournalLevel",
    callback: function (fieldValue) {
      switch (fieldValue) {
        case "1001":
          return state.$t("journal.JournalLevelInfo");
        case "1002":
          return state.$t("journal.JournalLevelError");
        case "1003":
          return state.$t("journal.JournalLevelWarning");
      }
    }
  },
  "操作者": {
    field: "Operator",
    callback: function (entryValue?: DynamicValue) {
      return state.$t(entryValue);
    }
  },
  "请求信息": {
    field: "ClientInfo",
    callback: function (dataValue?: DynamicValue) {
      return state.$t(dataValue);
    }
  }
};
json_fields_en.value = {
  Content: {
    field: "Content",
    callback: function (splitValue) {
      for (var derivedList = splitValue.split("&"), textPayload = "", numericValue = 0; numericValue < derivedList.length; numericValue++) textPayload += numericValue % 2 == 0 ? state.$t(derivedList[numericValue]) : derivedList[numericValue];
      return textPayload;
    }
  },
  Time: {
    field: "Time",
    callback: function (optionValue?: DynamicValue) {
      return dateUtils.formatDateTimeValue(optionValue, "yyyy-MM-dd hh:mm:ss");
    }
  },
  Level: {
    field: "JournalLevel",
    callback: function (inputValue?: DynamicValue) {
      switch (inputValue) {
        case "1001":
          return state.$t("journal.JournalLevelInfo");
        case "1002":
          return state.$t("journal.JournalLevelError");
        case "1003":
          return state.$t("journal.JournalLevelWarning");
      }
    }
  },
  Operator: {
    field: "Operator",
    callback: function (resultValue?: DynamicValue) {
      return state.$t(resultValue);
    }
  },
  RequestInfo: {
    field: "ClientInfo",
    callback: function (selectedValue?: DynamicValue) {
      return state.$t(selectedValue);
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
DiyDateValue.value = dateUtils.getDayDateRange();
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
onMounted(function () {
  "CN" == getLocale() ? state.json_fields = state.json_fields_cn : state.json_fields = state.json_fields_en;
  state.pagination.pageSize = state.ShowPageCount;
  state.exportName = state.$t("journal.title") + "." + dateUtils.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls";
});
onActivated(function () {

});
(() => {

})();
defineExpose(state);</script>
<style src="@/styles/views/ops/OperationJournal.css"></style>
