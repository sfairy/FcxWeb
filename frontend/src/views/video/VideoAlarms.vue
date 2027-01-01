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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import moment from "moment";
import * as videoApi from "@/api/services/VideoApi";
import * as dataHistoryApi from "@/api/services/DataHistoryApi";
import * as filePathUtils from "@/utils/modules/FilePathUtils";
import * as i18nMessageUtils from "@/utils/modules/I18nMessageUtils";
const computedValue: any = moment;
export default defineLooseComponent({
  name: "VideoAlarms",
  data: function(this: any) {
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
        showTotal: function(this: any, fieldValueSecondary?: any) {
          return "".concat(fieldValueSecondary, " ").concat(componentInstance.$t("VideoAlarm.records"));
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
    columns: function(this: any) {
      var componentInstanceSecondary = this;
      return this.columnDefinitions.map(function(this: any, entryItem?: any) {
        return extendsHelper(extendsHelper({}, entryItem), {}, {
          title: componentInstanceSecondary.$t(entryItem.titleKey)
        });
      });
    }
  },
  created: function(this: any) {
    this.loadVideoDevices();
    this.queryAlarms();
  },
  methods: {
    loadVideoDevices: function(this: any) {
      var componentInstanceTertiary = this;
      videoApi.getVideoList().then(function(this: any, response?: any) {
        response.data && response.data.code === 0 && (componentInstanceTertiary.videoDevices = response.data.list || []);
      });
    },
    getVideoUuid: function(this: any, recordItem?: any) {
      return recordItem.Uuid || recordItem.uuid;
    },
    getVideoName: function(this: any, recordData?: any) {
      return recordData.Name || recordData.name || this.getVideoUuid(recordData);
    },
    queryAlarms: function(this: any) {
      var componentInstanceQuaternary = this;
      if (this.dateRange && this.dateRange.length === 2) {
        this.loading = true;
        var startTimeRecord: Record<string, any> = {
          startTime: this.dateRange[0].format("YYYY-MM-DD HH:mm:ss"),
          endTime: this.dateRange[1].format("YYYY-MM-DD HH:mm:ss"),
          deviceList: this.deviceList
        };
        dataHistoryApi.getVideoAlarmHistoryList(startTimeRecord).then(function(this: any, responseSecondary?: any) {
          responseSecondary.data && responseSecondary.data.code === 0 ? componentInstanceQuaternary.dataSource = responseSecondary.data.list || [] : (componentInstanceQuaternary.dataSource = [], componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("VideoAlarm.queryFailed")));
        }).catch(function(this: any) {
          componentInstanceQuaternary.dataSource = [];
          componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("VideoAlarm.queryFailed"));
        }).finally(function(this: any) {
          componentInstanceQuaternary.loading = false;
        });
      } else this.$message.warning(this.$t("VideoAlarm.selectDate"));
    },
    resetQuery: function(this: any) {
      this.deviceList = [];
      this.dateRange = [computedValue.a().startOf("day"), computedValue.a().endOf("day")];
      this.queryAlarms();
    },
    formatTime: function(this: any, itemValue?: any) {
      return itemValue ? computedValue.a(itemValue).format("YYYY-MM-DD HH:mm:ss") : "-";
    },
    translateClass: function(this: any, currentValue?: any) {
      return i18nMessageUtils.translateLocalizedMessage(currentValue, this.$i18n.locale);
    },
    translateMessage: function(this: any, fieldValue?: any) {
      return i18nMessageUtils.formatLocalizedMessage(fieldValue, this.$i18n.locale);
    },
    alarmLevelText: function(this: any, entryValue?: any) {
      return this.$t(["dataModel.alarm.Tips", "dataModel.alarm.Minor", "dataModel.alarm.Importance", "dataModel.alarm.Urgency", "dataModel.alarm.Deadly"][Number(entryValue)] || "dataModel.alarm.Importance");
    },
    alarmLevelColor: function(this: any, dataValue?: any) {
      return ["blue", "blue", "gold", "orange", "red"][Number(dataValue)] || "gold";
    },
    resolveImageUrl: function(this: any, optionValue?: any) {
      return filePathUtils.normalizeFilePath(optionValue);
    },
    openPreview: function(this: any, inputValue?: any, deviceNameValue?: any) {
      this.previewUrl = this.resolveImageUrl(inputValue);
      this.previewTitle = "".concat(deviceNameValue.DeviceName || "", " ").concat(this.formatTime(deviceNameValue.HappenTime)).trim();
      this.previewVisible = true;
    },
    closePreview: function(this: any) {
      this.previewVisible = false;
      this.previewUrl = "";
    }
  }
});
</script>
<style src="@/styles/views/video/VideoAlarms.css"></style>
