<template>
  <div class="alarm-page">
    <a-card :bordered="false">
      <a-form layout="inline" class="alarm-filter">
        <a-form-item label="选择设备">
          <a-tree-select
            style="width: 190px"
            show-search
            tree-node-filter-prop="title"
            tree-checkable
            allow-clear
            :dropdown-style="{ maxHeight: '360px', overflow: 'auto' }"
            :tree-data="deviceTreeData"
            :replace-fields="{ value: 'key', title: 'text' }"
            placeholder="选择设备"
            tree-default-expand-all
            v-model:value="SelectDevice"
            @change="onFilterChange"
          />
        </a-form-item>
        <a-form-item label="选择数据">
          <a-select
            style="width: 190px"
            allow-clear
            show-search
            option-filter-prop="children"
            mode="multiple"
            :token-separators="[',']"
            placeholder="选择数据"
            v-model:value="SelectAlarmData"
            @dropdown-visible-change="GetDeviceModelDataList"
            @popup-scroll="handlePopupScroll"
            @search="handleSearch"
          >
            <a-select-option v-for="(item, index) in frontDataZ" :key="index" :value="item.uuid">
              {{ $t(item.name) }}
            </a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item>
          <a-button type="primary" :loading="messageShowLoad" @click="QueryAlarmList">查询</a-button>
          <a-button :loading="isLoadExecl" @click="handleExport">导出</a-button>
        </a-form-item>
      </a-form>

      <a-table
        row-key="uuid"
        style="margin-top: 12px"
        :loading="messageShowLoad"
        :columns="alarmColumns"
        :data-source="filteredAlarms"
        :pagination="false"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'device'">{{ record.DeviceName || '-' }}</template>
          <template v-else-if="column.key === 'name'">{{ record.AlarmName || alarmText(record) }}</template>
          <template v-else-if="column.key === 'message'">{{ record.AlarmMessage || alarmText(record) }}</template>
          <template v-else-if="column.key === 'time'">{{ formatTime(record.HappenTime) }}</template>
          <template v-else-if="column.key === 'level'">{{ levelInfo(record.AlarmLevel).text }}</template>
          <template v-else-if="column.key === 'order'">{{ record.WorkOrderNo || record.OrderNo || '-' }}</template>
          <template v-else-if="column.key === 'action'">
            <a @click="selectAlarm(record, 0)">详情</a>
            <a-divider type="vertical" />
            <a-popconfirm title="确认屏蔽" @confirm="ShieldAlarm(record, 1)">
              <a>屏蔽</a>
            </a-popconfirm>
          </template>
        </template>
      </a-table>
    </a-card>
  </div>
</template>

<script setup lang="ts">
import { useOpsRealTimeAlarmLogic } from "@/composables/legacy/ops/RealTimeAlarmLogic";

defineOptions({ name: "RealTimeAlarm" });
const __emitDecl = defineEmits([]);
const { alarmText, formatTime, levelInfo, handleExport, QueryAlarmList, GetDeviceModelDataList, handlePopupScroll, handleSearch, onFilterChange, selectAlarm, ShieldAlarm, SelectDevice, SelectAlarmData, deviceTreeData, frontDataZ, messageShowLoad, isLoadExecl, filteredAlarms, sfcVm } = useOpsRealTimeAlarmLogic(__emitDecl);

const alarmColumns = [
  { title: "设备名称", key: "device", dataIndex: "DeviceName" },
  { title: "告警名称", key: "name", dataIndex: "AlarmName" },
  { title: "告警显示信息", key: "message", dataIndex: "AlarmMessage" },
  { title: "发生时间", key: "time", dataIndex: "HappenTime" },
  { title: "等级", key: "level", dataIndex: "AlarmLevel" },
  { title: "关联工单", key: "order", dataIndex: "WorkOrderNo" },
  { title: "操作", key: "action" }
];
defineExpose(sfcVm);
</script>

<style src="@/styles/views/ops/RealTimeAlarm.css"></style>
