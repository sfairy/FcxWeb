<template>
  <a-card>
    <div>
      <a-form layout="horizontal">
        <a-row>
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DeviceList')" :labelCol="{ span: 5 }" :wrapperCol="{ span: 18, offset: 1 }">
              <a-tree-select
                style="width: 100%"
                show-search
                tree-node-filter-prop="title"
                tree-checkable
                allow-clear
                :dropdown-style="{ maxHeight: '400px', overflow: 'auto' }"
                :tree-data="deviceTreeData"
                :replace-fields="{ value: 'key', title: 'text' }"
                :placeholder="$t('reporting.AlarmHistory.DeviceList')"
                tree-default-expand-all
                v-model:value="SelectDevice"
                @change="handleDeviceChange"
              />
            </a-form-item>
          </a-col>
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DataList')" :labelCol="{ span: 5 }" :wrapperCol="{ span: 18, offset: 1 }">
              <a-select
                style="width: 100%"
                allow-clear
                show-search
                option-filter-prop="children"
                mode="multiple"
                :token-separators="[',']"
                :dropdown-style="{ maxHeight: '400px', overflow: 'auto' }"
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
            <span style="float: right; margin-top: 3px">
              <a-button :disabled="messageShowLoad" type="primary" @click="QueryAlarmList">
                {{ $t('reporting.AlarmHistory.Query') }}
              </a-button>
            </span>
          </a-col>
        </a-row>
      </a-form>
    </div>
    <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
      <a-table :pagination="pagination" :columns="columns" :data-source="dataSource" rowKey="ID">
        <template #headerCell="{ column }">
          <span>{{ column.title || $t(column.slotName) }}</span>
        </template>
        <template #UpdatedAt="slotScope">
          <span>{{ formatDate(slotScope) }}</span>
        </template>
        <template #name="slotScope">
          <span>{{ $t(slotScope) }}</span>
        </template>
        <template #AlarmLevel="slotScope">
          <span>
            <a-tag v-if="0 == slotScope" style="background-color: #0099ff">{{ $t('dataModel.alarm.Tips') }}</a-tag>
            <a-tag v-if="1 == slotScope" style="background-color: #0099ff">{{ $t('dataModel.alarm.Minor') }}</a-tag>
            <a-tag v-if="2 == slotScope" style="background-color: yellow">{{ $t('dataModel.alarm.Importance') }}</a-tag>
            <a-tag v-if="3 == slotScope" style="background-color: orange">{{ $t('dataModel.alarm.Urgency') }}</a-tag>
            <a-tag v-if="4 == slotScope" style="background-color: red">{{ $t('dataModel.alarm.Deadly') }}</a-tag>
          </span>
        </template>
        <template #action="slotScope, slotData">
          <div>
            <a-popconfirm :title="$t('alarm.current.RestoreTips')" @confirm="ShieldAlarm(slotData, 0)">
              <template #icon><AppIcon style="color: red" name="question-circle-o" /></template>
              <a>
                <AppIcon name="alert" />
                {{ $t('alarm.current.Restore') }}
              </a>
            </a-popconfirm>
          </div>
        </template>
      </a-table>
    </a-spin>
  </a-card>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import moment from "moment";
import { message } from "@/utils/feedback";
import { useI18nLocale } from "@/composables/useI18nLocale";
import * as monitorApi from "@/api/services/MonitorApi";
import * as alarmApi from "@/api/services/AlarmApi";
import type { DynamicValue } from "@/types/dynamic";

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
  return value ? moment(value).format("YYYY-MM-DD HH:mm:ss") : "";
}

function getMonitorTree() {
  deviceTreeData.value = [];
  monitorApi.monitorTree().then((response: DynamicValue) => {
    if (response.data.code == 0) deviceTreeData.value = response.data.list || [];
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
    if (response.data.code == 0) {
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
      if (response.data.code == 0) dataSource.value = response.data.list || [];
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
      if (response.data.code == 0) QueryAlarmList();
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
