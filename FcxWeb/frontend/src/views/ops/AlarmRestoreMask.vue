<template>
  <a-card>
    <div>
      <a-form layout="horizontal">
        <a-row>
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DeviceList')" :labelCol="{ span: 5 }" :wrapperCol="{ span: 18, offset: 1 }">
              <a-tree-select class="u-width-100pct"
                show-search
                tree-node-filter-prop="title"
                tree-checkable
                allow-clear
                popup-class-name="tree-dropdown-scroll-400"
                :tree-data="deviceTreeData"
                :field-names="{ value: 'key', title: 'text' }"
                :placeholder="$t('reporting.AlarmHistory.DeviceList')"
                tree-default-expand-all
                v-model:value="SelectDevice"
                @change="handleDeviceChange"
              />
            </a-form-item>
          </a-col>
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DataList')" :labelCol="{ span: 5 }" :wrapperCol="{ span: 18, offset: 1 }">
              <a-select class="u-width-100pct"
                allow-clear
                show-search
                option-filter-prop="children"
                mode="multiple"
                :token-separators="[',']"
                popup-class-name="tree-dropdown-scroll-400"
                v-model:value="SelectAlarmData"
                @dropdown-visible-change="GetDeviceModelDataList"
                @search="handleSearch"
              >
                <a-select-option v-for="(item, index) in frontDataZ" :key="index" :value="item.uuid">
                  {{ $t(item.name) }}
                </a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :md="2" :sm="24">
            <span class="u-float-right-margin-top-3px">
              <a-button :disabled="messageShowLoad" type="primary" @click="QueryAlarmList">
                {{ $t('reporting.AlarmHistory.Query') }}
              </a-button>
            </span>
          </a-col>
        </a-row>
      </a-form>
    </div>
    <a-spin wrapper-class-name="u-padding-1px" :spinning="messageShowLoad" tip="Loading...">
      <a-table :pagination="pagination" :columns="columns" :data-source="dataSource" rowKey="ID">
        <template #headerCell="{ column }">
          <span>{{ column.title || $t(column.slotName) }}</span>
        </template>
        <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;UpdatedAt&quot;) || column.key === &quot;UpdatedAt&quot; || column.dataIndex === &quot;UpdatedAt&quot; || column.slotName === &quot;UpdatedAt&quot;">
          <span>{{ formatDate(text) }}</span>
                  </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;name&quot;) || column.key === &quot;name&quot; || column.dataIndex === &quot;name&quot; || column.slotName === &quot;name&quot;">
          <span>{{ $t(text) }}</span>
                  </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;AlarmLevel&quot;) || column.key === &quot;AlarmLevel&quot; || column.dataIndex === &quot;AlarmLevel&quot; || column.slotName === &quot;AlarmLevel&quot;">
          <span>
            <a-tag class="u-background-color-0099ff-1" v-if="0 == text">{{ $t('dataModel.alarm.Tips') }}</a-tag>
            <a-tag class="u-background-color-0099ff-1" v-if="1 == text">{{ $t('dataModel.alarm.Minor') }}</a-tag>
            <a-tag class="u-background-color-yellow" v-if="2 == text">{{ $t('dataModel.alarm.Importance') }}</a-tag>
            <a-tag class="u-background-color-orange" v-if="3 == text">{{ $t('dataModel.alarm.Urgency') }}</a-tag>
            <a-tag class="u-background-color-red" v-if="4 == text">{{ $t('dataModel.alarm.Deadly') }}</a-tag>
          </span>
                  </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;action&quot;) || column.key === &quot;action&quot; || column.dataIndex === &quot;action&quot; || column.slotName === &quot;action&quot;">
          <div>
            <a-popconfirm :title="$t('alarm.current.RestoreTips')" @confirm="ShieldAlarm(record, 0)">
              <template #icon><AppIcon class="u-color-red" name="question-circle-o" /></template>
              <a>
                <AppIcon name="alert" />
                {{ $t('alarm.current.Restore') }}
              </a>
            </a-popconfirm>
          </div>
                  </template>
        </template>
        
        
        
      </a-table>
    </a-spin>
  </a-card>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import { dayjs } from "@/utils/date";
import { message } from "@/utils/feedback";
import { useI18nLocale } from "@/composables/useI18nLocale";
import * as monitorApi from "@/api/services/MonitorApi";
import * as alarmApi from "@/api/services/AlarmApi";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";

defineOptions({ name: "AlarmRestoreMask" });

const { t } = useI18nLocale();
const deviceTreeData = ref<DynamicValue[]>([]);
const dataZ = ref<DynamicValue[]>([]);
const frontDataZ = ref<DynamicValue[]>([]);
const SelectDevice = ref<DynamicValue[]>([]);
const SelectAlarmData = ref<DynamicValue[]>([]);
const dataSource = ref<DynamicValue[]>([]);
const messageShowLoad = ref(false);
const pagination = { pageSize: 15, showSizeChanger: true };

const columns = [
  { slotName: "reporting.AlarmHistory.DeviceName", dataIndex: "DeviceName", width: "10%", scopedSlots: { customRender: "DeviceName", title: "reporting.AlarmHistory.DeviceName" } },
  { slotName: "reporting.AlarmHistory.AlarmName", dataIndex: "name", width: "10%", scopedSlots: { customRender: "name", title: "reporting.AlarmHistory.AlarmName" } },
  { slotName: "alarm.current.ShieldTime", dataIndex: "UpdatedAt", width: "10%", scopedSlots: { customRender: "UpdatedAt", title: "alarm.current.ShieldTime" } },
  { slotName: "reporting.AlarmHistory.AlarmLevel", dataIndex: "alarmLevel", width: "10%", scopedSlots: { customRender: "AlarmLevel", title: "reporting.AlarmHistory.AlarmLevel" } },
  { slotName: "dataModel.modelTableOpt", width: "10%", scopedSlots: { customRender: "action", title: "dataModel.modelTableOpt" } }
];

function formatDate(value: DynamicValue) {
  return value ? dayjs(value).format("YYYY-MM-DD HH:mm:ss") : "";
}

function getMonitorTree() {
  deviceTreeData.value = [];
  monitorApi.monitorTree().then((response: DynamicValue) => {
    if (isSuccessCode(response.data.code)) deviceTreeData.value = response.data.list || [];
  });
}

function handleSearch(keyword: string) {
  if (keyword) {
    frontDataZ.value = dataZ.value.filter((item: DynamicValue) => String(item.name || "").indexOf(keyword) >= 0).slice(0, 100);
  } else {
    frontDataZ.value = dataZ.value.slice(0, 100);
  }
}

function GetDeviceModelDataList() {
  dataZ.value = [];
  frontDataZ.value = [];
  monitorApi.getDeviceModelDataList({ SelectDevice: SelectDevice.value, getType: 1 }).then((response: DynamicValue) => {
    if (isSuccessCode(response.data.code)) {
      const list = response.data.list || [];
      for (const device of list) {
        if (Array.isArray(device.DataList)) dataZ.value.push(...device.DataList);
      }
      frontDataZ.value = dataZ.value.slice(0, 100);
    }
  });
}

function handleDeviceChange() {
  GetDeviceModelDataList();
}

function QueryAlarmList() {
  dataSource.value = [];
  messageShowLoad.value = true;
  alarmApi.alarmShieldList({ deviceList: SelectDevice.value, dataList: SelectAlarmData.value })
    .then((response: DynamicValue) => {
      if (isSuccessCode(response.data.code)) dataSource.value = response.data.list || [];
      messageShowLoad.value = false;
    })
    .catch(() => {
      messageShowLoad.value = false;
      message.error(t("loginPage.serverError"));
    });
}

function ShieldAlarm(record: DynamicValue, shield: number) {
  dataSource.value = [];
  messageShowLoad.value = true;
  alarmApi.alarmOpt({ type: 2, update: { duid: record.duid, uuid: record.uuid, AlarmShield: shield } })
    .then((response: DynamicValue) => {
      if (isSuccessCode(response.data.code)) QueryAlarmList();
      messageShowLoad.value = false;
    })
    .catch(() => {
      messageShowLoad.value = false;
      message.error(t("loginPage.serverError"));
    });
}

onMounted(() => {
  getMonitorTree();
  GetDeviceModelDataList();
  QueryAlarmList();
});
</script>
