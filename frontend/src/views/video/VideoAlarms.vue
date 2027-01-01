<template>

<a-card class="video-alarm-page">
  <div class="video-alarm-filters">
    <a-select class="video-alarm-device-select" show-search="" allow-clear="" mode="multiple" option-filter-prop="children" :placeholder="$t('VideoAlarm.deviceList')" v-model:value="deviceList">
      <template :key="getVideoUuid(item)" v-for="item in videoDevices">
        <a-select-option :value="getVideoUuid(item)" >
          {{ getVideoName(item) }}</a-select-option>
        </template>
      </a-select>
      <a-range-picker class="video-alarm-date-range" show-time="" format="YYYY-MM-DD HH:mm:ss" :placeholder="[$t('VideoAlarm.startTime'),$t('VideoAlarm.endTime')]" v-model:value="dateRange">
      </a-range-picker>
      <a-button type="primary" icon="search" :loading="loading" @click="queryAlarms">
        {{ $t('VideoAlarm.query') }}</a-button>
        <a-button icon="reload" :disabled="loading" @click="resetQuery">
          {{ $t('VideoAlarm.reset') }}</a-button>
        </div>
        <a-table row-key="ID" :columns="columns" :data-source="dataSource" :loading="loading" :pagination="pagination" :scroll="{x:980}">
          <template #AlarmName="slotScope">
            {{ translateClass(slotScope) }}</template>
            <template #AlarmMessage="slotScope">
              {{ translateMessage(slotScope) }}</template>
              <template #AlarmLevel="slotScope">
                <a-tag :color="alarmLevelColor(slotScope)">
                  {{ alarmLevelText(slotScope) }}</a-tag>
                </template>
                <template #HappenTime="slotScope">
                  {{ formatTime(slotScope) }}</template>
                  <template #ImagePath="slotScope, slotData">
                    <template v-if="slotScope">
                      <button class="video-alarm-thumbnail-button" type="button" :title="$t('VideoAlarm.preview')" @click="openPreview(slotScope,slotData)">
                        <img class="video-alarm-thumbnail" :src="resolveImageUrl(slotScope)" :alt="slotData.DeviceName||''"/>
                        <AppIcon class="video-alarm-thumbnail-icon" name="zoom-in">
                        </AppIcon>
                      </button>
                    </template>
                    <template v-else>
                      <span class="video-alarm-no-image">
                        -</span>
                      </template>
                    </template>
                  </a-table>
                  <a-modal class="video-alarm-preview-modal" :title="previewTitle" :footer="null" v-model:open="previewVisible" @cancel="closePreview">
                    <template v-if="previewUrl">
                      <img class="video-alarm-preview-image" :src="previewUrl" :alt="previewTitle"/>
                    </template>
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
import { mergeRecords } from "@/utils/common/collection";
import moment from "moment";
import * as videoApi from "@/api/services/VideoApi";
import * as dataHistoryApi from "@/api/services/DataHistoryApi";
import * as filePathUtils from "@/utils/modules/FilePathUtils";
import * as i18nMessageUtils from "@/utils/modules/I18nMessageUtils";
import type { DynamicValue } from "@/types/dynamic";
import { getLocale as __getLocale } from "@/locales";
defineOptions({ name: "VideoAlarms" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const computedValue: DynamicValue = moment;
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __data_moment = __ref(undefined);
const loading = __ref(undefined);
const dataSource = __ref(undefined);
const deviceList = __ref(undefined);
const videoDevices = __ref(undefined);
const dateRange = __ref(undefined);
const previewVisible = __ref(undefined);
const previewUrl = __ref(undefined);
const previewTitle = __ref(undefined);
const pagination = __ref(undefined);
const columnDefinitions = __ref(undefined);
const columns = __computed(function () {
  var componentInstanceSecondary = sfcVm;
  return sfcVm.columnDefinitions.map(function (entryItem?: DynamicValue) {
    return mergeRecords(mergeRecords({}, entryItem), {}, {
      title: componentInstanceSecondary.$t(entryItem.titleKey)
    });
  });
});
function loadVideoDevices() {
  var componentInstanceTertiary = sfcVm;
  videoApi.getVideoList().then(function (response?: DynamicValue) {
    response.data && response.data.code === 0 && (componentInstanceTertiary.videoDevices = response.data.list || []);
  });
}
function getVideoUuid(recordItem) {
  return recordItem.Uuid || recordItem.uuid;
}
function getVideoName(recordData) {
  return recordData.Name || recordData.name || sfcVm.getVideoUuid(recordData);
}
function queryAlarms() {
  var componentInstanceQuaternary = sfcVm;
  if (sfcVm.dateRange && sfcVm.dateRange.length === 2) {
    sfcVm.loading = true;
    var startTimeRecord: Record<string, DynamicValue> = {
      startTime: sfcVm.dateRange[0].format("YYYY-MM-DD HH:mm:ss"),
      endTime: sfcVm.dateRange[1].format("YYYY-MM-DD HH:mm:ss"),
      deviceList: sfcVm.deviceList
    };
    dataHistoryApi.getVideoAlarmHistoryList(startTimeRecord).then(function (responseSecondary?: DynamicValue) {
      responseSecondary.data && responseSecondary.data.code === 0 ? componentInstanceQuaternary.dataSource = responseSecondary.data.list || [] : (componentInstanceQuaternary.dataSource = [], __message.error(componentInstanceQuaternary.$t("VideoAlarm.queryFailed")));
    }).catch(function () {
      componentInstanceQuaternary.dataSource = [];
      __message.error(componentInstanceQuaternary.$t("VideoAlarm.queryFailed"));
    }).finally(function () {
      componentInstanceQuaternary.loading = false;
    });
  } else __message.warning(sfcVm.$t("VideoAlarm.selectDate"));
}
function resetQuery() {
  sfcVm.deviceList = [];
  sfcVm.dateRange = [computedValue().startOf("day"), computedValue().endOf("day")];
  sfcVm.queryAlarms();
}
function formatTime(itemValue) {
  return itemValue ? computedValue(itemValue).format("YYYY-MM-DD HH:mm:ss") : "-";
}
function translateClass(currentValue) {
  return i18nMessageUtils.translateLocalizedMessage(currentValue, __getLocale());
}
function translateMessage(fieldValue) {
  return i18nMessageUtils.formatLocalizedMessage(fieldValue, __getLocale());
}
function alarmLevelText(entryValue) {
  return sfcVm.$t(["dataModel.alarm.Tips", "dataModel.alarm.Minor", "dataModel.alarm.Importance", "dataModel.alarm.Urgency", "dataModel.alarm.Deadly"][Number(entryValue)] || "dataModel.alarm.Importance");
}
function alarmLevelColor(dataValue) {
  return ["blue", "blue", "gold", "orange", "red"][Number(dataValue)] || "gold";
}
function resolveImageUrl(optionValue) {
  return filePathUtils.normalizeFilePath(optionValue);
}
function openPreview(inputValue, deviceNameValue) {
  sfcVm.previewUrl = sfcVm.resolveImageUrl(inputValue);
  sfcVm.previewTitle = "".concat(deviceNameValue.DeviceName || "", " ").concat(sfcVm.formatTime(deviceNameValue.HappenTime)).trim();
  sfcVm.previewVisible = true;
}
function closePreview() {
  sfcVm.previewVisible = false;
  sfcVm.previewUrl = "";
}
const __state: Record<string, DynamicValue> = {
  get moment() {return __data_moment.value;},
  set moment(v: DynamicValue) {__data_moment.value = v;},
  get loading() {return loading.value;},
  set loading(v: DynamicValue) {loading.value = v;},
  get dataSource() {return dataSource.value;},
  set dataSource(v: DynamicValue) {dataSource.value = v;},
  get deviceList() {return deviceList.value;},
  set deviceList(v: DynamicValue) {deviceList.value = v;},
  get videoDevices() {return videoDevices.value;},
  set videoDevices(v: DynamicValue) {videoDevices.value = v;},
  get dateRange() {return dateRange.value;},
  set dateRange(v: DynamicValue) {dateRange.value = v;},
  get previewVisible() {return previewVisible.value;},
  set previewVisible(v: DynamicValue) {previewVisible.value = v;},
  get previewUrl() {return previewUrl.value;},
  set previewUrl(v: DynamicValue) {previewUrl.value = v;},
  get previewTitle() {return previewTitle.value;},
  set previewTitle(v: DynamicValue) {previewTitle.value = v;},
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
  get columnDefinitions() {return columnDefinitions.value;},
  set columnDefinitions(v: DynamicValue) {columnDefinitions.value = v;},
  get columns() {return columns.value;},
  loadVideoDevices: loadVideoDevices,
  getVideoUuid: getVideoUuid,
  getVideoName: getVideoName,
  queryAlarms: queryAlarms,
  resetQuery: resetQuery,
  formatTime: formatTime,
  translateClass: translateClass,
  translateMessage: translateMessage,
  alarmLevelText: alarmLevelText,
  alarmLevelColor: alarmLevelColor,
  resolveImageUrl: resolveImageUrl,
  openPreview: openPreview,
  closePreview: closePreview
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
loading.value = false;
dataSource.value = [];
deviceList.value = [];
videoDevices.value = [];
dateRange.value = [computedValue().startOf("day"), computedValue().endOf("day")];
previewVisible.value = false;
previewUrl.value = "";
previewTitle.value = "";
pagination.value = {
  pageSize: 15,
  showSizeChanger: true,
  showTotal: function (fieldValueSecondary?: DynamicValue) {
    return "".concat(fieldValueSecondary, " ").concat(componentInstance.$t("VideoAlarm.records"));
  }
};
columnDefinitions.value = [{
  titleKey: "VideoAlarm.deviceName",
  dataIndex: "DeviceName",
  width: 170
}, {
  titleKey: "VideoAlarm.alarmName",
  dataIndex: "AlarmName",
  scopedSlots: {
    customRender: "AlarmName"
  },
  width: 130
}, {
  titleKey: "VideoAlarm.message",
  dataIndex: "AlarmMessage",
  scopedSlots: {
    customRender: "AlarmMessage"
  },
  width: 260
}, {
  titleKey: "VideoAlarm.level",
  dataIndex: "AlarmLevel",
  scopedSlots: {
    customRender: "AlarmLevel"
  },
  width: 100
}, {
  titleKey: "VideoAlarm.happenTime",
  dataIndex: "HappenTime",
  scopedSlots: {
    customRender: "HappenTime"
  },
  width: 180
}, {
  titleKey: "VideoAlarm.image",
  dataIndex: "ImagePath",
  scopedSlots: {
    customRender: "ImagePath"
  },
  width: 150
}];
(() => {
  sfcVm.loadVideoDevices();
  sfcVm.queryAlarms();
})();
defineExpose(sfcVm);</script>
<style src="@/styles/views/video/VideoAlarms.css"></style>
