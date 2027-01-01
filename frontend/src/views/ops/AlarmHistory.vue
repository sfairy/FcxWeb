<template>

<a-card>
  <div>
    <a-form layout="horizontal">
      <div :class="advanced?null:'fold'">
        <a-row>
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DeviceList')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-tree-select style="width: 100%" tree-node-filter-prop="title" show-search="" tree-checkable="" allow-clear="" :dropdown-style="{maxHeight:'400px',overflow:'auto'}" :tree-data="deviceTreeData" :replace-fields="{value:'key',title:'text'}" :placeholder="$t('reporting.AlarmHistory.DeviceList')" tree-default-expand-all="" v-model:value="SelectDevice" @change="SelectTreeDevice">
              </a-tree-select>
            </a-form-item>
          </a-col>
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DataList')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-select style="width: 100%" allowClear="" show-search="" optionFilterProp="children" mode="multiple" :token-separators="[',']" v-model:value="SelectAlarmData" @dropdownVisibleChange="GetDeviceModelDataList" @popupScroll="handlePopupScroll" @search="handleSearch">
                <template :key="index" v-for="(item, index) in frontDataZ">
                  <a-select-option :value="item.uuid" >
                    {{ $t(item.name) }}</a-select-option>
                  </template>
                  <template #dropdownRender="slotScope">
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
                                <v-nodes :vnodes="slotScope">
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
                                    <a-date-picker style="width: 100%" :defaultValue="moment(formatChartTime(Date.now(),'YYYY-MM-DD'),'YYYY-MM-DD')" size="default" :placeholder="$t('reporting.AlarmHistory.DateDayType')" @change="onDateChange">
                                    </a-date-picker>
                                  </template>
                                  <template v-if="'Month'==SelectDateType">
                                    <a-month-picker style="width: 100%" :defaultValue="moment(formatChartTime(Date.now(),'YYYY-MM-DD'),'YYYY-MM-DD')" size="default" :placeholder="$t('reporting.AlarmHistory.DateMonthType')" @change="onDateChange">
                                    </a-month-picker>
                                  </template>
                                  <template v-if="'Weekly'==SelectDateType">
                                    <a-week-picker style="width: 100%" :defaultValue="moment(formatChartTime(Date.now(),'YYYY-MM-DD'),'YYYY-MM-DD')" size="default" :placeholder="$t('reporting.AlarmHistory.DateWeeklyType')" @change="onWeeklyDateChange">
                                    </a-week-picker>
                                  </template>
                                  <template v-if="'Diy'==SelectDateType">
                                    <a-range-picker popupClassName="report-date-picker-dropdown" :showTime="{defaultValue:[moment('00:00:00','HH:mm:ss'),moment('23:59:59','HH:mm:ss')]}" format="YYYY-MM-DD HH:mm:ss" size="default" v-model:value="DiyDateValue" @change="onCustomDateChange">
                                    </a-range-picker>
                                  </template>
                                </a-form-item>
                              </a-col>
                              <template v-if="'Diy'==SelectDateType">
                                <a-col :md="3" :sm="24">
                                  <span style="float: right; margin-top: 3px">
                                    <a-button :disabled="messageShowLoad" type="primary" @click="QueryAlarmList">
                                      {{ $t('reporting.AlarmHistory.Query') }}</a-button>
                                    </span>
                                  </a-col>
                                </template>
                                <template v-else>
                                  <a-col :md="2" :sm="24">
                                    <span style="float: right; margin-top: 3px">
                                      <a-button :disabled="messageShowLoad" type="primary" @click="QueryAlarmList">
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
                              <a-table :pagination="pagination" :columns="columns" :data-source="dataSource" rowKey="ID">
                                <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
                                  <template #AlarmName="slotScope">
                                    <span>
                                      {{ $t(slotScope) }}</span>
                                    </template>
                                    <template #HappenTime="slotScope">
                                      <span>
                                        {{formatDate(slotScope)}}</span>
                                      </template>
                                      <template #ClearTime="slotScope">
                                        <span>
                                          {{formatDate(slotScope)}}</span>
                                        </template>
                                        <template #AlarmMessage="slotScope">
                                          <span>
                                            {{ $t(slotScope) }}</span>
                                          </template>
                                          <template #AlarmLevel="slotScope">
                                            <span>
                                              <template v-if="0==slotScope">
                                                <a-tag style="background-color: #0099FF">
                                                  {{ $t('dataModel.alarm.Tips') }}</a-tag>
                                                </template>
                                                <template v-if="1==slotScope">
                                                  <a-tag style="background-color: #0099FF">
                                                    {{ $t('dataModel.alarm.Minor') }}</a-tag>
                                                  </template>
                                                  <template v-if="2==slotScope">
                                                    <a-tag style="background-color: yellow">
                                                      {{ $t('dataModel.alarm.Importance') }}</a-tag>
                                                    </template>
                                                    <template v-if="3==slotScope">
                                                      <a-tag style="background-color: orange">
                                                        {{ $t('dataModel.alarm.Urgency') }}</a-tag>
                                                      </template>
                                                      <template v-else>
                                                        <template v-if="4==slotScope">
                                                          <a-tag style="background-color: red">
                                                            {{ $t('dataModel.alarm.Deadly') }}</a-tag>
                                                          </template>
                                                        </template>
                                                      </span>
                                                    </template>
                                                    <template #WorkOrder="slotScope, slotData">
                                                      <span>
                                                        {{ slotData.work_order_title||slotScope||'-' }}</span>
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
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import * as monitorApi from "@/api/services/MonitorApi";
import * as dataHistoryApi from "@/api/services/DataHistoryApi";
import moment from "moment";
import * as dateTime from "@/utils/modules/DateTime";
import * as dateRangeUtils from "@/utils/modules/DateRangeUtils";
import * as dateFormat from "@/utils/modules/DateFormat";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import type { DynamicValue } from "@/types/dynamic";
import { getLocale as __getLocale } from "@/locales";
defineOptions({ name: "AlarmHistory" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const computedValue: DynamicValue = moment;
const VNodes = {
  functional: true,
  render: function (this: DynamicValue, itemValue?: DynamicValue, propsValue?: DynamicValue) {
    return propsValue.props.vnodes;
  }
};
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_form = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const __data_moment = __ref(undefined);
const dataZ = __ref(undefined);
const valueData = __ref(undefined);
const treePageSize = __ref(undefined);
const scrollPage = __ref(undefined);
const frontDataZ = __ref(undefined);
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
const selectedQuerySchemeUuid = __ref(undefined);
const querySchemes = __ref(undefined);
const querySchemeModalVisible = __ref(undefined);
const querySchemeSaving = __ref(undefined);
const querySchemeName = __ref(undefined);
const querySchemeSaveAs = __ref(undefined);
const deviceTreeData = __ref(undefined);
const AlarmDataTree = __ref(undefined);
const messageShowLoad = __ref(undefined);
const advanced = __ref(undefined);
const refIconLoading = __ref(undefined);
const columns = __ref(undefined);
const dataSource = __ref(undefined);
const conditionExpress = __ref(undefined);
const selectedRows = __ref(undefined);
const formatChartTime = dateTime.formatDateTime;
function chargeDateType(event) {
  var fieldValue = event.target.value;
  if ("Day" == fieldValue) sfcVm.SelectDateRange = dateTime.formatDateTime(Date.now(), "YYYY-MM-DD");else {
    if ("Weekly" == fieldValue) sfcVm.SelectDateRange = dateRangeUtils.getWeekDateRange();else {
      if ("Month" == fieldValue) sfcVm.SelectDateRange = dateTime.formatDateTime(Date.now(), "YYYY-MM");else {
        var getCurrentTimezoneMomentValue = dateRangeUtils.getCurrentTimezoneMoment();
        sfcVm.SelectDateRange = [getCurrentTimezoneMomentValue.clone().subtract(1, "day"), getCurrentTimezoneMomentValue];
      }
    }
  }
}
function handleSearch(fieldValueQuaternary) {
  var componentInstanceSecondary = sfcVm;
  sfcVm.valueData = fieldValueQuaternary;
  fieldValueQuaternary ? (sfcVm.frontDataZ = [], sfcVm.scrollPage = 1, sfcVm.dataZ.forEach(function (entryItem?: DynamicValue) {
    entryItem.name.indexOf(fieldValueQuaternary) >= 0 && componentInstanceSecondary.frontDataZ.push(entryItem);
  }), sfcVm.allDataZ = sfcVm.frontDataZ, sfcVm.frontDataZ = sfcVm.frontDataZ.slice(0, 100)) : sfcVm.GetDeviceModelDataList();
}
function handlePopupScroll(eventInfo) {
  var targetValue = eventInfo.target,
    computedValueSecondary = targetValue.scrollHeight - targetValue.scrollTop,
    clientHeightValue = targetValue.clientHeight;
  if (computedValueSecondary === 0 && clientHeightValue === 0) sfcVm.scrollPage = 1;else {
    if (computedValueSecondary < clientHeightValue + 5) {
      sfcVm.scrollPage = sfcVm.scrollPage + 1;
      var scrollPageValue = sfcVm.scrollPage,
        computedValueTertiary = sfcVm.treePageSize * (scrollPageValue || 1),
        itemList: DynamicValue[] = [],
        textValue = "";
      textValue = sfcVm.dataZ.length > computedValueTertiary ? computedValueTertiary : sfcVm.dataZ.length;
      sfcVm.valueData ? sfcVm.allDataZ.forEach(function (entryItemSecondary?: DynamicValue, itemIndex?: DynamicValue) {
        itemIndex < textValue && itemList.push(entryItemSecondary);
      }) : sfcVm.dataZ.forEach(function (entryItemTertiary?: DynamicValue, itemIndexSecondary?: DynamicValue) {
        itemIndexSecondary < textValue && itemList.push(entryItemTertiary);
      });
      sfcVm.frontDataZ = itemList;
    }
  }
}
function handleExport() {
  var componentInstanceTertiary = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValue() {
    return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return componentInstanceTertiary.isLoadExecl = true, componentInstanceTertiary.loadExecl = __message.loading(componentInstanceTertiary.$t("reporting.DataHistory.LoadingExecl"), 0), prevValue.prev = 2, prevValue.next = 5, excelExportUtils.createExportDescriptor(componentInstanceTertiary.dataSource, componentInstanceTertiary.json_fields, componentInstanceTertiary.exportName.replace(".xls", ""));
        case 5:
          return prevValue.prev = 5, __message.destroy(componentInstanceTertiary.loadExecl), componentInstanceTertiary.isLoadExecl = false, prevValue.finish(5);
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
function parseSchemeList(fieldValueQuinary) {
  if (Array.isArray(fieldValueQuinary)) return fieldValueQuinary;
  if ("string" != typeof fieldValueQuinary || "" === fieldValueQuinary) return [];
  try {
    var parsedData = JSON.parse(fieldValueQuinary);
    return Array.isArray(parsedData) ? parsedData : [];
  } catch (localValue: DynamicValue) {
    return [];
  }
}
function getQuerySchemeList() {
  var componentInstanceQuaternary = sfcVm;
  dataHistoryApi.getReportQuerySchemeList({
    reportType: "alarm_history"
  }).then(function (response?: DynamicValue) {
    response.data.code === 0 && (componentInstanceQuaternary.querySchemes = response.data.list || []);
  });
}
function getSelectedQueryScheme() {
  var componentInstanceQuinary = sfcVm;
  return sfcVm.querySchemes.find(function (entryItemQuaternary?: DynamicValue) {
    return entryItemQuaternary.uuid === componentInstanceQuinary.selectedQuerySchemeUuid;
  });
}
function applyQueryScheme(fieldValueSenary) {
  sfcVm.selectedQuerySchemeUuid = fieldValueSenary;
  sfcVm.handleQuerySchemeChange(fieldValueSenary);
}
function handleQuerySchemeChange(fieldValueSeptenary) {
  var componentInstanceSenary = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValueSecondary() {
    var currentValueSecondary: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorState?: DynamicValue) {
      for (;;) switch (iteratorState.prev = iteratorState.next) {
        case 0:
          if (fieldValueSeptenary) {
            iteratorState.next = 2;
            break;
          }
          return iteratorState.abrupt("return");
        case 2:
          if (currentValueSecondary = componentInstanceSenary.getSelectedQueryScheme()) {
            iteratorState.next = 5;
            break;
          }
          return iteratorState.abrupt("return");
        case 5:
          return componentInstanceSenary.SelectDevice = componentInstanceSenary.parseSchemeList(currentValueSecondary.deviceList), componentInstanceSenary.SelectDateType = currentValueSecondary.dateType || componentInstanceSenary.SelectDateType, iteratorState.next = 9, componentInstanceSenary.GetDeviceModelDataList(true);
        case 9:
          componentInstanceSenary.SelectAlarmData = componentInstanceSenary.parseSchemeList(currentValueSecondary.dataList);
        case 10:
        case "end":
          return iteratorState.stop();
      }
    }, resolveValueSecondary);
  }))();
}
function cleanSelectedAlarmData() {
  if (Array.isArray(sfcVm.SelectAlarmData) && sfcVm.SelectAlarmData.length !== 0) {
    var valueSet = new Set(sfcVm.dataZ.map(function (entryItemQuinary?: DynamicValue) {
      return entryItemQuinary.uuid;
    }));
    sfcVm.SelectAlarmData = sfcVm.SelectAlarmData.filter(function (entryItemSenary?: DynamicValue) {
      return valueSet.has(entryItemSenary);
    });
  }
}
function openSaveQuerySchemeModal(fieldValueOctonary) {
  if (sfcVm.SelectAlarmData && sfcVm.SelectAlarmData.length !== 0) {
    var selectedValue = fieldValueOctonary ? null : sfcVm.getSelectedQueryScheme();
    sfcVm.querySchemeSaveAs = fieldValueOctonary;
    sfcVm.querySchemeName = selectedValue ? selectedValue.name : "";
    sfcVm.querySchemeModalVisible = true;
  } else __message.error(sfcVm.$t("status.msgPleaseSelectData"));
}
function saveQueryScheme() {
  if (sfcVm.querySchemeName && "" !== sfcVm.querySchemeName.trim()) {
    var selectedValueSecondary = sfcVm.querySchemeSaveAs ? null : sfcVm.getSelectedQueryScheme(),
      entityRecord: Record<string, DynamicValue> = {
        uuid: selectedValueSecondary ? selectedValueSecondary.uuid : "",
        name: sfcVm.querySchemeName.trim(),
        reportType: "alarm_history",
        deviceList: sfcVm.SelectDevice,
        dataList: sfcVm.SelectAlarmData,
        dateType: sfcVm.SelectDateType
      },
      componentInstanceSeptenary = sfcVm;
    sfcVm.querySchemeSaving = true;
    dataHistoryApi.saveReportQueryScheme(entityRecord).then(function (responseSecondary?: DynamicValue) {
      responseSecondary.data.code === 0 ? (__message.success(componentInstanceSeptenary.$t("status.msgSaveSuccess")), componentInstanceSeptenary.querySchemeModalVisible = false, componentInstanceSeptenary.selectedQuerySchemeUuid = responseSecondary.data.data.uuid, componentInstanceSeptenary.getQuerySchemeList()) : __message.error(componentInstanceSeptenary.$t("status.msgSaveFailed"));
    }).finally(function () {
      componentInstanceSeptenary.querySchemeSaving = false;
    });
  } else __message.error(sfcVm.$t("status.msgPleaseInputSchemeName"));
}
function deleteQueryScheme() {
  var getSelectedQuerySchemeValue = sfcVm.getSelectedQueryScheme();
  if (getSelectedQuerySchemeValue) {
    var componentInstanceOctonary = sfcVm;
    __confirm({
      title: componentInstanceOctonary.$t("dataHistoryReport.confirmDeleteScheme"),
      onOk: function () {
        return dataHistoryApi.deleteReportQueryScheme({
          uuid: getSelectedQuerySchemeValue.uuid
        }).then(function (responseTertiary?: DynamicValue) {
          responseTertiary.data.code === 0 ? (__message.success(componentInstanceOctonary.$t("dataModel.deleteSuccess")), componentInstanceOctonary.selectedQuerySchemeUuid = void 0, componentInstanceOctonary.getQuerySchemeList()) : __message.error(componentInstanceOctonary.$t("status.msgDeleteFailed"));
        });
      }
    });
  }
}
function SelectTreeDevice(fieldValueNonary, fieldValueDenary, fieldValueAuxiliary) {
  sfcVm.GetDeviceModelDataList();
}
function GetDeviceModelDataList(fieldValueAlternate) {
  var componentInstanceNonary = sfcVm;
  sfcVm.AlarmDataTree = [];
  componentInstanceNonary.dataZ = [];
  componentInstanceNonary.frontDataZ = [];
  var selectDeviceRecord: Record<string, DynamicValue> = {
    SelectDevice: sfcVm.SelectDevice,
    getType: 1
  };
  return monitorApi.getDeviceModelDataList(selectDeviceRecord).then(function (responseQuaternary?: DynamicValue) {
    if (responseQuaternary.data.code == 0) {
      for (var numericValue = 0; numericValue < responseQuaternary.data.list.length; numericValue++) if (void 0 !== responseQuaternary.data.list[numericValue].DataList && null != responseQuaternary.data.list[numericValue].DataList) {
        for (var numericValueSecondary = 0; numericValueSecondary < responseQuaternary.data.list[numericValue].DataList.length; numericValueSecondary++) {
          componentInstanceNonary.dataZ.push(responseQuaternary.data.list[numericValue].DataList[numericValueSecondary]);
          componentInstanceNonary.AlarmDataTree.push(responseQuaternary.data.list[numericValue].DataList[numericValueSecondary]);
        }
      }
      componentInstanceNonary.frontDataZ = componentInstanceNonary.dataZ.slice(0, 100);
      fieldValueAlternate || componentInstanceNonary.cleanSelectedAlarmData();
    }
  });
}
function onDateChange(fieldValueBackup, fieldValueCached) {
  sfcVm.SelectDateRange = fieldValueCached;
}
function onCustomDateChange(fieldValueCandidate) {
  sfcVm.DiyDateValue = Array.isArray(fieldValueCandidate) ? fieldValueCandidate : [];
  sfcVm.SelectDateRange = dateRangeUtils.formatDateRangeWithTimezone(sfcVm.DiyDateValue);
}
function onWeeklyDateChange(fieldValueCaptured, fieldValueCombined) {
  sfcVm.SelectDateRange = fieldValueCaptured ? dateRangeUtils.getWeekDateRange(fieldValueCaptured) : [];
}
function getMonitorTree() {
  var componentInstanceDenary = sfcVm;
  sfcVm.deviceTreeData = [];
  monitorApi.monitorTree().then(function (responseQuinary?: DynamicValue) {
    responseQuinary.data.code == 0 && (componentInstanceDenary.deviceTreeData = responseQuinary.data.list);
  });
}
function QueryAlarmList() {
  var componentInstanceAuxiliary = sfcVm;
  componentInstanceAuxiliary.dataSource = [];
  var deviceListRecord: Record<string, DynamicValue> = {
    deviceList: sfcVm.SelectDevice,
    dataList: sfcVm.SelectAlarmData,
    dateType: sfcVm.SelectDateType,
    dateRange: "Diy" === sfcVm.SelectDateType ? dateRangeUtils.formatDateRangeWithTimezone(sfcVm.DiyDateValue) : sfcVm.SelectDateRange
  };
  "" != deviceListRecord.dateRange && "" != deviceListRecord.dateRange[0] ? (sfcVm.messageShowLoad = true, dataHistoryApi.getAlarmHistoryList(deviceListRecord).then(function (responseSenary?: DynamicValue) {
    responseSenary.data.code == 0 && (componentInstanceAuxiliary.dataSource = responseSenary.data.list);
    componentInstanceAuxiliary.messageShowLoad = false;
  })) : __message.error(sfcVm.$t("reporting.AlarmHistory.SelectDateError"));
}
function formatDate(fieldValueTertiary) {
  return dateFormat.formatDateTimeValue(fieldValueTertiary, "yyyy-MM-dd hh:mm:ss");
}
const __state: Record<string, DynamicValue> = {
  get moment() {return __data_moment.value;},
  set moment(v: DynamicValue) {__data_moment.value = v;},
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
    callback: function (currentValue?: DynamicValue) {
      return componentInstance.$t(currentValue);
    }
  },
  "设备": "DeviceName",
  "告警时间": {
    field: "HappenTime",
    callback: function (entryValue?: DynamicValue) {
      return dateFormat.formatDateTimeValue(entryValue, "yyyy-MM-dd hh:mm:ss");
    }
  },
  "告警信息": {
    field: "AlarmMessage",
    callback: function (dataValue?: DynamicValue) {
      return componentInstance.$t(dataValue);
    }
  },
  "清除时间": {
    field: "ClearTime",
    callback: function (optionValue?: DynamicValue) {
      return dateFormat.formatDateTimeValue(optionValue, "yyyy-MM-dd hh:mm:ss");
    }
  },
  "告警等级": {
    field: "alarmLevel",
    callback: function (inputValue?: DynamicValue) {
      switch (inputValue) {
        case 0:
          return componentInstance.$t("dataModel.alarm.Tips");
        case 1:
          return componentInstance.$t("dataModel.alarm.Minor");
        case 2:
          return componentInstance.$t("dataModel.alarm.Importance");
        case 3:
          return componentInstance.$t("dataModel.alarm.Urgency");
        case 4:
          return componentInstance.$t("dataModel.alarm.Deadly");
      }
    }
  },
  "保持时间": "KeepTime"
};
json_fields_en.value = {
  AlarmName: {
    field: "AlarmName",
    callback: function (resultValue?: DynamicValue) {
      return componentInstance.$t(resultValue);
    }
  },
  DeviceName: "DeviceName",
  AlarmMessage: {
    field: "AlarmMessage",
    callback: function (cellValue?: DynamicValue) {
      return componentInstance.$t(cellValue);
    }
  },
  HappenTime: {
    field: "HappenTime",
    callback: function (rowValue?: DynamicValue) {
      return dateFormat.formatDateTimeValue(rowValue, "yyyy-MM-dd hh:mm:ss");
    }
  },
  ClearTime: {
    field: "ClearTime",
    callback: function (payloadValue?: DynamicValue) {
      return dateFormat.formatDateTimeValue(payloadValue, "yyyy-MM-dd hh:mm:ss");
    }
  },
  AlarmLevel: {
    field: "alarmLevel",
    callback: function (fieldValueSecondary?: DynamicValue) {
      switch (fieldValueSecondary) {
        case 0:
          return componentInstance.$t("dataModel.alarm.Tips");
        case 1:
          return componentInstance.$t("dataModel.alarm.Minor");
        case 2:
          return componentInstance.$t("dataModel.alarm.Importance");
        case 3:
          return componentInstance.$t("dataModel.alarm.Urgency");
        case 4:
          return componentInstance.$t("dataModel.alarm.Deadly");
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
SelectDateRange.value = dateTime.formatDateTime(Date.now(), "YYYY-MM-DD");
DiyDateValue.value = dateRangeUtils.getDayDateRange();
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
__onMounted(function () {
  "CN" == __getLocale() ? sfcVm.json_fields = sfcVm.json_fields_cn : sfcVm.json_fields = sfcVm.json_fields_en;
  sfcVm.exportName = sfcVm.$t("reporting.AlarmHistory.exportName") + "." + dateFormat.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls";
});
__onActivated(function () {
  sfcVm._hasBeenActivated && sfcVm.getMonitorTree();
  sfcVm._hasBeenActivated = true;
});
(() => {
  sfcVm.getMonitorTree();
  sfcVm.GetDeviceModelDataList();
  sfcVm.getQuerySchemeList();
})();
defineExpose(sfcVm);</script>
<style src="@/styles/views/ops/AlarmHistory.css"></style>
