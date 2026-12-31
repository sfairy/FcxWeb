<template>
<a-card class="video-alarm-page">
  <div class="video-alarm-filters">
    <a-select class="video-alarm-device-select" show-search="" allow-clear="" mode="multiple" option-filter-prop="children" :placeholder="$t('VideoAlarm.deviceList')" v-model="deviceList">
      <template v-for="item in videoDevices">
        <a-select-option :value="getVideoUuid(item)" :key="getVideoUuid(item)">
          {{ getVideoName(item) }}</a-select-option>
        </template>
      </a-select>
      <a-range-picker class="video-alarm-date-range" show-time="" format="YYYY-MM-DD HH:mm:ss" :placeholder="[$t('VideoAlarm.startTime'),$t('VideoAlarm.endTime')]" v-model="dateRange">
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
                        <a-icon class="video-alarm-thumbnail-icon" type="zoom-in">
                        </a-icon>
                      </button>
                    </template>
                    <template v-else>
                      <span class="video-alarm-no-image">
                        -</span>
                      </template>
                    </template>
                  </a-table>
                  <a-modal class="video-alarm-preview-modal" :title="previewTitle" :footer="null" v-model="previewVisible" @cancel="closePreview">
                    <template v-if="previewUrl">
                      <img class="video-alarm-preview-image" :src="previewUrl" :alt="previewTitle"/>
                    </template>
                  </a-modal>
                </a-card>
</template>

<script>import extendsHelper from "@babel/runtime/helpers/esm/extends";
import moment2 from "moment";
import * as videoApi from "@/api/services/videoApi.js";
import * as dataHistoryApi from "@/api/services/dataHistoryApi.js";
import * as filePathUtils from "@/utils/modules/filePathUtils.js";
import * as i18nMessageUtils from "@/utils/modules/i18nMessageUtils.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
const computedValue = moment2;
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
<style>
/* 反编译自原项目编译样式 chunk-1a3d0350.css */
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
  pointer-events: none;
}
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner-41aa2498 0.4s linear infinite;
  animation: nprogress-spinner-41aa2498 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-41aa2498 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-41aa2498 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.video-alarm-filters {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 16px;
}
.video-alarm-device-select {
  min-width: 260px;
  -webkit-box-flex: 1;
  -ms-flex: 1 1 280px;
  flex: 1 1 280px;
}
.video-alarm-date-range {
  -webkit-box-flex: 0;
  -ms-flex: 0 1 390px;
  flex: 0 1 390px;
}
.video-alarm-thumbnail-button {
  position: relative;
  display: block;
  width: 112px;
  height: 68px;
  padding: 0;
  overflow: hidden;
  border: 1px solid #d9d9d9;
  background: #f5f5f5;
  cursor: -webkit-zoom-in;
  cursor: zoom-in;
}
.video-alarm-thumbnail {
  display: block;
  width: 100%;
  height: 100%;
  -o-object-fit: cover;
  object-fit: cover;
}
.video-alarm-thumbnail-icon {
  position: absolute;
  right: 5px;
  bottom: 4px;
  color: #fff;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.7);
}
.video-alarm-no-image {
  color: rgba(0, 0, 0, 0.45);
}
.video-alarm-preview-image {
  display: block;
  max-width: 100%;
  max-height: 70vh;
  margin: 0 auto;
  -o-object-fit: contain;
  object-fit: contain;
}
</style>
