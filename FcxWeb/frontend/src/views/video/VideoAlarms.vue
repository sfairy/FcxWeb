<template>

<a-card class="video-alarm-page view-video-alarms">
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
          <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;AlarmName&quot;) || column.key === &quot;AlarmName&quot; || column.dataIndex === &quot;AlarmName&quot; || column.slotName === &quot;AlarmName&quot;">
            {{ translateClass(text) }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;AlarmMessage&quot;) || column.key === &quot;AlarmMessage&quot; || column.dataIndex === &quot;AlarmMessage&quot; || column.slotName === &quot;AlarmMessage&quot;">
              {{ translateMessage(text) }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;AlarmLevel&quot;) || column.key === &quot;AlarmLevel&quot; || column.dataIndex === &quot;AlarmLevel&quot; || column.slotName === &quot;AlarmLevel&quot;">
                <a-tag :color="alarmLevelColor(text)">
                  {{ alarmLevelText(text) }}</a-tag>
                          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;HappenTime&quot;) || column.key === &quot;HappenTime&quot; || column.dataIndex === &quot;HappenTime&quot; || column.slotName === &quot;HappenTime&quot;">
                  {{ formatTime(text) }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;ImagePath&quot;) || column.key === &quot;ImagePath&quot; || column.dataIndex === &quot;ImagePath&quot; || column.slotName === &quot;ImagePath&quot;">
                    <template v-if="text">
                      <button class="video-alarm-thumbnail-button" type="button" :title="$t('VideoAlarm.preview')" @click="openPreview(text,record)">
                        <img class="video-alarm-thumbnail" :src="resolveImageUrl(text)" :alt="record.DeviceName||''"/>
                        <AppIcon class="video-alarm-thumbnail-icon" name="zoom-in">
                        </AppIcon>
                      </button>
                    </template>
                    <template v-else>
                      <span class="video-alarm-no-image">
                        -</span>
                      </template>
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
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { mergeRecords } from "@/utils/common/collection";
import { dayjs } from "@/utils/date";
import * as videoApi from "@/api/services/VideoApi";
import * as dataHistoryApi from "@/api/services/DataHistoryApi";
import * as filePathUtils from "@/utils/modules/FilePathUtils";
import * as i18nMessageUtils from "@/utils/modules/I18nMessageUtils";
import type { DynamicValue } from "@/types/dynamic";
import { getLocale } from "@/locales";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "VideoAlarms" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const computedValue = dayjs;
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __data_moment = ref(undefined);
const loading = ref(undefined);
const dataSource = ref(undefined);
const deviceList = ref(undefined);
const videoDevices = ref(undefined);
const dateRange = ref(undefined);
const previewVisible = ref(undefined);
const previewUrl = ref(undefined);
const previewTitle = ref(undefined);
const pagination = ref(undefined);
const columnDefinitions = ref(undefined);
const columns = computed(function () {
  return state.columnDefinitions.map(function (entryItem?: DynamicValue) {
    return mergeRecords(mergeRecords({}, entryItem), {}, {
      title: state.$t(entryItem.titleKey)
    });
  });
});
function loadVideoDevices() {
  videoApi.getVideoList().then(function (response?: DynamicValue) {
    response.data && isSuccessCode(response.data.code) && (state.videoDevices = response.data.list || []);
  });
}
function getVideoUuid(recordItem) {
  return recordItem.Uuid || recordItem.uuid;
}
function getVideoName(recordData) {
  return recordData.Name || recordData.name || state.getVideoUuid(recordData);
}
function queryAlarms() {
  if (state.dateRange && state.dateRange.length === 2) {
    state.loading = true;
    var startTimeRecord: Record<string, DynamicValue> = {
      startTime: state.dateRange[0].format("YYYY-MM-DD HH:mm:ss"),
      endTime: state.dateRange[1].format("YYYY-MM-DD HH:mm:ss"),
      deviceList: state.deviceList
    };
    dataHistoryApi.getVideoAlarmHistoryList(startTimeRecord).then(function (response) {
      response.data && isSuccessCode(response.data.code) ? state.dataSource = response.data.list || [] : (state.dataSource = [], message.error(state.$t("VideoAlarm.queryFailed")));
    }).catch(function () {
      state.dataSource = [];
      message.error(state.$t("VideoAlarm.queryFailed"));
    }).finally(function () {
      state.loading = false;
    });
  } else message.warning(state.$t("VideoAlarm.selectDate"));
}
function resetQuery() {
  state.deviceList = [];
  state.dateRange = [computedValue().startOf("day"), computedValue().endOf("day")];
  state.queryAlarms();
}
function formatTime(itemValue) {
  return itemValue ? computedValue(itemValue).format("YYYY-MM-DD HH:mm:ss") : "-";
}
function translateClass(fieldValue) {
  return i18nMessageUtils.translateLocalizedMessage(fieldValue, getLocale());
}
function translateMessage(fieldValue) {
  return i18nMessageUtils.formatLocalizedMessage(fieldValue, getLocale());
}
function alarmLevelText(entryValue) {
  return state.$t(["dataModel.alarm.Tips", "dataModel.alarm.Minor", "dataModel.alarm.Importance", "dataModel.alarm.Urgency", "dataModel.alarm.Deadly"][Number(entryValue)] || "dataModel.alarm.Importance");
}
function alarmLevelColor(dataValue) {
  return ["blue", "blue", "gold", "orange", "red"][Number(dataValue)] || "gold";
}
function resolveImageUrl(optionValue) {
  return filePathUtils.normalizeFilePath(optionValue);
}
function openPreview(inputValue, deviceNameValue) {
  state.previewUrl = state.resolveImageUrl(inputValue);
  state.previewTitle = "".concat(deviceNameValue.DeviceName || "", " ").concat(state.formatTime(deviceNameValue.HappenTime)).trim();
  state.previewVisible = true;
}
function closePreview() {
  state.previewVisible = false;
  state.previewUrl = "";
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
  get dayjs() {return __data_moment.value;},
  set dayjs(v: DynamicValue) {__data_moment.value = v;},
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
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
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
  showTotal: function (fieldValue) {
    return "".concat(fieldValue, " ").concat(state.$t("VideoAlarm.records"));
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
  state.loadVideoDevices();
  state.queryAlarms();
})();
defineExpose(state);</script>
<style src="@/styles/views/video/VideoAlarms.css"></style>
