<template>
<a-card class="video-alarm-page">
  <div class="video-alarm-filters">
    <a-select show-search="" allow-clear="" mode="multiple" option-filter-prop="children" :placeholder="$t('VideoAlarm.deviceList')" v-model="deviceList" class="video-alarm-device-select">
    </a-select>
    <a-range-picker show-time="" format="YYYY-MM-DD HH:mm:ss" :placeholder="[$t('VideoAlarm.startTime'),$t('VideoAlarm.endTime')]" v-model="dateRange" class="video-alarm-date-range">
    </a-range-picker>
    <a-button type="primary" icon="search" :loading="loading" @click="queryAlarms">
      {{ " "+$t("VideoAlarm.query")+" " }}</a-button>
      <a-button icon="reload" :disabled="loading" @click="resetQuery">
        {{ " "+$t("VideoAlarm.reset")+" " }}</a-button>
      </div>
      <a-table row-key="ID" :columns="columns" :data-source="dataSource" :loading="loading" :pagination="pagination" :scroll="{x:980}">
        <template #AlarmName="slotScope">
          {{ " "+translateClass(slotScope)+" " }}</template>
          <template #AlarmMessage="slotScope">
            {{ " "+translateMessage(slotScope)+" " }}</template>
            <template #AlarmLevel="slotScope">
              <a-tag :color="alarmLevelColor(slotScope)">
                {{ " "+alarmLevelText(slotScope)+" " }}</a-tag>
              </template>
              <template #HappenTime="slotScope">
                {{ " "+formatTime(slotScope)+" " }}</template>
                <template #ImagePath="slotScope">
                  <template v-if="slotScope">
                    <button type="button" :title="$t('VideoAlarm.preview')" class="video-alarm-thumbnail-button" @click="(clickEvent) => (openPreview(slotScope,slotData))">
                      <img :src="resolveImageUrl(slotScope)" :alt="slotData.DeviceName||''" class="video-alarm-thumbnail"/>
                      <a-icon type="zoom-in" class="video-alarm-thumbnail-icon">
                      </a-icon>
                    </button>
                  </template>
                  <template v-else>
                    <span class="video-alarm-no-image">
                      -</span>
                    </template>
                  </template>
                </a-table>
                <a-modal :title="previewTitle" footer="" v-model="previewVisible" class="video-alarm-preview-modal" @cancel="closePreview">
                  <template v-if="previewUrl">
                    <img :src="previewUrl" :alt="previewTitle" class="video-alarm-preview-image"/>
                  </template>
                  <template v-else>
                  </template>
                </a-modal>
              </a-card>
</template>

<script>import { interopDefault } from "@/utils/runtime.js";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as moment2 from "@/constants/modules/moment.js";
import * as videoApi from "@/api/services/videoApi.js";
import * as dataHistoryApi from "@/api/services/dataHistoryApi.js";
import * as filePathUtils from "@/utils/modules/filePathUtils.js";
import * as i18nMessageUtils from "@/utils/modules/i18nMessageUtils.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
const computedValue = interopDefault(moment2);
export default {
  name: "VideoAlarms",
  data: function () {
    var componentInstance = this;
    return {
      moment: computedValue.a,
      loading: false,
      dataSource: [],
      deviceList: [],
      videoDevices: [],
      dateRange: [computedValue.a().startOf("day"), computedValue.a().endOf("day")],
      previewVisible: false,
      previewUrl: "",
      previewTitle: "",
      pagination: {
        pageSize: 15,
        showSizeChanger: true,
        showTotal: function (value) {
          return "".concat(value, " ").concat(componentInstance.$t("VideoAlarm.records"));
        }
      },
      columnDefinitions: [{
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
      }]
    };
  },
  computed: {
    columns: function () {
      var componentInstance2 = this;
      return this.columnDefinitions.map(function (item) {
        return extendsHelper(extendsHelper({}, item), {}, {
          title: componentInstance2.$t(item.titleKey)
        });
      });
    }
  },
  created: function () {
    this.loadVideoDevices();
    this.queryAlarms();
  },
  methods: {
    loadVideoDevices: function () {
      var componentInstance3 = this;
      videoApi.getVideoList().then(function (response) {
        response.data && response.data.code === 0 && (componentInstance3.videoDevices = response.data.list || []);
      });
    },
    getVideoUuid: function (record) {
      return record.Uuid || record.uuid;
    },
    getVideoName: function (recordData) {
      return recordData.Name || recordData.name || this.getVideoUuid(recordData);
    },
    queryAlarms: function () {
      var componentInstance4 = this;
      if (this.dateRange && this.dateRange.length === 2) {
        this.loading = true;
        var startTimeRecord = {
          startTime: this.dateRange[0].format("YYYY-MM-DD HH:mm:ss"),
          endTime: this.dateRange[1].format("YYYY-MM-DD HH:mm:ss"),
          deviceList: this.deviceList
        };
        dataHistoryApi.getVideoAlarmHistoryList(startTimeRecord).then(function (response2) {
          response2.data && response2.data.code === 0 ? componentInstance4.dataSource = response2.data.list || [] : (componentInstance4.dataSource = [], componentInstance4.$message.error(componentInstance4.$t("VideoAlarm.queryFailed")));
        }).catch(function () {
          componentInstance4.dataSource = [];
          componentInstance4.$message.error(componentInstance4.$t("VideoAlarm.queryFailed"));
        }).finally(function () {
          componentInstance4.loading = false;
        });
      } else this.$message.warning(this.$t("VideoAlarm.selectDate"));
    },
    resetQuery: function () {
      this.deviceList = [];
      this.dateRange = [computedValue.a().startOf("day"), computedValue.a().endOf("day")];
      this.queryAlarms();
    },
    formatTime: function (itemValue) {
      return itemValue ? computedValue.a(itemValue).format("YYYY-MM-DD HH:mm:ss") : "-";
    },
    translateClass: function (currentValue) {
      return i18nMessageUtils.translateLocalizedMessage(currentValue, this.$i18n.locale);
    },
    translateMessage: function (fieldValue) {
      return i18nMessageUtils.formatLocalizedMessage(fieldValue, this.$i18n.locale);
    },
    alarmLevelText: function (entryValue) {
      return this.$t(["dataModel.alarm.Tips", "dataModel.alarm.Minor", "dataModel.alarm.Importance", "dataModel.alarm.Urgency", "dataModel.alarm.Deadly"][Number(entryValue)] || "dataModel.alarm.Importance");
    },
    alarmLevelColor: function (dataValue) {
      return ["blue", "blue", "gold", "orange", "red"][Number(dataValue)] || "gold";
    },
    resolveImageUrl: function (optionValue) {
      return filePathUtils.normalizeFilePath(optionValue);
    },
    openPreview: function (inputValue, deviceNameValue) {
      this.previewUrl = this.resolveImageUrl(inputValue);
      this.previewTitle = "".concat(deviceNameValue.DeviceName || "", " ").concat(this.formatTime(deviceNameValue.HappenTime)).trim();
      this.previewVisible = true;
    },
    closePreview: function () {
      this.previewVisible = false;
      this.previewUrl = "";
    }
  }
};</script>
<style src="@/styles/chunks/chunk-1a3d0350.css"></style>
