<template>
<a-card class="video-alarm-page">
  <div class="video-alarm-filters">
    <a-select show-search="" allow-clear="" mode="multiple" option-filter-prop="children" :placeholder="$t(&quot;VideoAlarm.deviceList&quot;)" v-model="deviceList" class="video-alarm-device-select">
    </a-select>
    <a-range-picker show-time="" format="YYYY-MM-DD HH:mm:ss" :placeholder="[$t(&quot;VideoAlarm.startTime&quot;),$t(&quot;VideoAlarm.endTime&quot;)]" v-model="dateRange" class="video-alarm-date-range">
    </a-range-picker>
    <a-button type="primary" icon="search" :loading="loading" @click="queryAlarms">
      {{ " "+$t("VideoAlarm.query")+" " }}</a-button>
      <a-button icon="reload" :disabled="loading" @click="resetQuery">
        {{ " "+$t("VideoAlarm.reset")+" " }}</a-button>
      </div>
      <a-table row-key="ID" :columns="columns" :data-source="dataSource" :loading="loading" :pagination="pagination" :scroll="{x:980}">
        <template #AlarmName="slotProps">
          {{ " "+translateClass(slotProps)+" " }}</template>
          <template #AlarmMessage="slotProps">
            {{ " "+translateMessage(slotProps)+" " }}</template>
            <template #AlarmLevel="slotProps">
              <a-tag :color="alarmLevelColor(slotProps)">
                {{ " "+alarmLevelText(slotProps)+" " }}</a-tag>
              </template>
              <template #HappenTime="slotProps">
                {{ " "+formatTime(slotProps)+" " }}</template>
                <template #ImagePath="slotProps">
                  <template v-if="slotProps">
                    <button type="button" :title="$t(&quot;VideoAlarm.preview&quot;)" class="video-alarm-thumbnail-button" @click="(event339) => (openPreview(slotProps,slotIndex))">
                      <img :src="resolveImageUrl(slotProps)" :alt="slotIndex.DeviceName||&quot;&quot;" class="video-alarm-thumbnail"/>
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

<script>import { interopDefault as __interopDefault } from "@/utils/runtime.js";
import * as module_256 from "@/constants/modules/5530.js";
import * as module_257 from "@/constants/modules/c1df.js";
import * as module_259 from "@/api/services/2a48.js";
import * as module_260 from "@/api/services/c2ec.js";
import * as module_261 from "@/utils/modules/d4d9.js";
import * as module_262 from "@/utils/modules/3266.js";
import * as module_264 from "@/utils/modules/2877.js";
import * as __inline_2a48 from "@/api/services/2a48.js";
import * as __inline_c2ec from "@/api/services/c2ec.js";
import * as __inline_d4d9 from "@/utils/modules/d4d9.js";
import * as __inline_c032 from "@/constants/modules/c032.js";
const local258 = __interopDefault(module_257);
export default {
  name: "VideoAlarms",
  data: function () {
    var vm279 = this;
    return {
      moment: local258.a,
      loading: false,
      dataSource: [],
      deviceList: [],
      videoDevices: [],
      dateRange: [local258()().startOf("day"), local258()().endOf("day")],
      previewVisible: false,
      previewUrl: "",
      previewTitle: "",
      pagination: {
        pageSize: 15,
        showSizeChanger: true,
        showTotal: function (param281) {
          return "".concat(param281, " ").concat(vm279.$t("VideoAlarm.records"));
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
      var vm283 = this;
      return this.columnDefinitions.map(function (param285) {
        return module_256.a(module_256.a({}, param285), {}, {
          title: vm283.$t(param285.titleKey)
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
      var vm287 = this;
      module_259.s().then(function (param289) {
        param289.data && param289.data.code === 0 && (vm287.videoDevices = param289.data.list || []);
      });
    },
    getVideoUuid: function (param291) {
      return param291.Uuid || param291.uuid;
    },
    getVideoName: function (param293) {
      return param293.Name || param293.name || this.getVideoUuid(param293);
    },
    queryAlarms: function () {
      var vm295 = this;
      if (this.dateRange && this.dateRange.length === 2) {
        this.loading = true;
        var record296 = {
          startTime: this.dateRange[0].format("YYYY-MM-DD HH:mm:ss"),
          endTime: this.dateRange[1].format("YYYY-MM-DD HH:mm:ss"),
          deviceList: this.deviceList
        };
        module_260.p(record296).then(function (param299) {
          param299.data && param299.data.code === 0 ? vm295.dataSource = param299.data.list || [] : (vm295.dataSource = [], vm295.$message.error(vm295.$t("VideoAlarm.queryFailed")));
        }).catch(function () {
          vm295.dataSource = [];
          vm295.$message.error(vm295.$t("VideoAlarm.queryFailed"));
        }).finally(function () {
          vm295.loading = false;
        });
      } else this.$message.warning(this.$t("VideoAlarm.selectDate"));
    },
    resetQuery: function () {
      this.deviceList = [];
      this.dateRange = [local258()().startOf("day"), local258()().endOf("day")];
      this.queryAlarms();
    },
    formatTime: function (param301) {
      return param301 ? local258()(param301).format("YYYY-MM-DD HH:mm:ss") : "-";
    },
    translateClass: function (param303) {
      return module_262.b(param303, this.$i18n.locale);
    },
    translateMessage: function (param305) {
      return module_262.a(param305, this.$i18n.locale);
    },
    alarmLevelText: function (param307) {
      return this.$t(["dataModel.alarm.Tips", "dataModel.alarm.Minor", "dataModel.alarm.Importance", "dataModel.alarm.Urgency", "dataModel.alarm.Deadly"][Number(param307)] || "dataModel.alarm.Importance");
    },
    alarmLevelColor: function (param309) {
      return ["blue", "blue", "gold", "orange", "red"][Number(param309)] || "gold";
    },
    resolveImageUrl: function (param311) {
      return module_261.a(param311);
    },
    openPreview: function (param313, param314) {
      this.previewUrl = this.resolveImageUrl(param313);
      this.previewTitle = "".concat(param314.DeviceName || "", " ").concat(this.formatTime(param314.HappenTime)).trim();
      this.previewVisible = true;
    },
    closePreview: function () {
      this.previewVisible = false;
      this.previewUrl = "";
    }
  }
};</script>
<style src="@/styles/chunks/chunk-1a3d0350.css"></style>
