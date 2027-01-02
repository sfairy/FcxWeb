<template>
  <div class="alarm-workbench view-real-time-alarm">
    <div class="aw-head">
      <div class="aw-title">
        <h2>{{ ui.title }} <span class="aw-live"><i></i>{{ ui.live }}</span></h2>
      </div>
      <div class="aw-head-r">
        <span class="aw-updated">{{ ui.updated }} {{ updateTime }}</span>
        <button type="button" class="aw-btn" :disabled="messageShowLoad" @click="QueryAlarmList">{{ ui.refresh }}</button>
        <button type="button" class="aw-btn aw-btn-pri" :disabled="isLoadExecl" @click="handleExport">{{ ui.export }}</button>
      </div>
    </div>

    <div class="aw-stats">
      <div
        v-for="card in statCards"
        :key="card.lv"
        class="aw-st"
        :class="{ on: String(levelFilter || '') === card.lv }"
        @click="clickStat(card.lv)"
      >
        <div class="aw-st-h">
          <span class="aw-st-l">{{ card.label }}</span>
          <span class="aw-st-v">{{ card.count }}<small>{{ ui.unit }}</small></span>
        </div>
        <div class="aw-st-f" v-html="card.foot"></div>
      </div>
    </div>

    <div class="aw-filter">
      <a-tree-select
        class="u-width-190px"
        show-search
        tree-node-filter-prop="title"
        tree-checkable
        allow-clear
        popup-class-name="tree-dropdown-scroll-360"
        :tree-data="deviceTreeData"
        :field-names="{ value: 'key', title: 'text' }"
        :placeholder="ui.deviceList"
        tree-default-expand-all
        v-model:value="SelectDevice"
        @change="onFilterChange"
      />
      <a-select
        class="u-width-220px"
        allow-clear
        show-search
        option-filter-prop="children"
        mode="multiple"
        :token-separators="[',']"
        :placeholder="ui.dataList"
        v-model:value="SelectAlarmData"
        @dropdown-visible-change="GetDeviceModelDataList"
        @popup-scroll="handlePopupScroll"
        @search="handleSearch"
      >
        <a-select-option v-for="(item, index) in frontDataZ" :key="index" :value="item.uuid">
          {{ $t(item.name) }}
        </a-select-option>
      </a-select>
      <a-select allow-clear :placeholder="ui.allLevel" v-model:value="levelFilter" class="u-width-130px" @change="onFilterChange">
        <a-select-option value="4">{{ ui.lvUrgency }}</a-select-option>
        <a-select-option value="3">{{ ui.lvImportant }}</a-select-option>
        <a-select-option value="2">{{ ui.lvMinor }}</a-select-option>
        <a-select-option value="1">{{ ui.lvTips }}</a-select-option>
      </a-select>
      <a-select allow-clear :placeholder="ui.allStatus" v-model:value="statusFilter" class="u-width-130px" @change="onFilterChange">
        <a-select-option value="1">{{ ui.stUnconfirmed }}</a-select-option>
        <a-select-option value="2">{{ ui.stProcessing }}</a-select-option>
        <a-select-option value="done">{{ ui.stRestored }}</a-select-option>
      </a-select>
      <a-input v-model:value="keyword" :placeholder="ui.searchPh" allow-clear class="aw-keyword" @change="onFilterChange" />
      <button type="button" class="aw-btn" @click="resetFilters">{{ ui.reset }}</button>
      <button type="button" class="aw-btn aw-btn-ok" :disabled="messageShowLoad" @click="QueryAlarmList">{{ ui.query }}</button>
    </div>

    <div class="aw-main">
      <div class="aw-card">
        <div class="aw-ch">
          <b>{{ ui.alarmList }}<span>{{ ui.total }} {{ filteredAlarms.length }} {{ ui.unit }}</span></b>
          <span>{{ rangeText }}</span>
        </div>
        <div class="aw-table">
          <table>
            <thead>
              <tr>
                <th style="width: 78px">{{ ui.colLevel }}</th>
                <th>{{ ui.colContent }}</th>
                <th style="width: 180px">{{ ui.colDevice }}</th>
                <th style="width: 110px">{{ ui.colValue }}</th>
                <th style="width: 100px">{{ ui.colTime }}</th>
                <th style="width: 110px">{{ ui.colDuration }}</th>
                <th style="width: 90px">{{ ui.colStatus }}</th>
                <th style="width: 150px">{{ ui.colAction }}</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="record in pagedAlarms"
                :key="rowKey(record, record.uuid)"
                :class="{ sel: selectedKey === rowKey(record, record.uuid) }"
                @click="selectAlarm(record, record.uuid)"
              >
                <td><span class="aw-lv" :class="levelInfo(record.AlarmLevel).cls">{{ levelInfo(record.AlarmLevel).text }}</span></td>
                <td class="aw-ct">{{ alarmText(record) }}</td>
                <td>{{ record.DeviceName || '-' }}</td>
                <td class="aw-val">{{ fieldValueText(record) }}</td>
                <td>{{ formatTime(record.HappenTime) }}</td>
                <td>{{ durationOf(record.HappenTime) }}</td>
                <td>
                  <span class="aw-stt" :class="{ done: statusOf(record) === 'done' }"><i></i>{{ statusText(record) }}</span>
                </td>
                <td @click.stop>
                  <button type="button" class="aw-btn" @click="selectAlarm(record, record.uuid)">{{ ui.detail }}</button>
                  <button type="button" class="aw-btn" @click="ShieldAlarm(record, 1)">{{ ui.shield }}</button>
                  <button v-if="isCleared(record)" type="button" class="aw-btn" disabled>{{ ui.acked }}</button>
                  <button v-else type="button" class="aw-btn aw-btn-ok" @click="quickClear(record, $event)">{{ ui.ack }}</button>
                </td>
              </tr>
              <tr v-if="!pagedAlarms.length">
                <td colspan="8" class="aw-empty-row">{{ ui.noData }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="aw-pager">
          <span>{{ ui.showing }} {{ rangeText }}</span>
          <a-pagination
            size="small"
            :current="page"
            :page-size="pageSize"
            :total="filteredAlarms.length"
            :show-size-changer="false"
            @change="onPageChange"
          />
        </div>
      </div>
    </div>

    <a-drawer :open="detailVisible" placement="right" :width="560" :title="ui.alarmDetail" @close="detailVisible = false">
      <div class="aw-det-body">
        <template v-if="selectedAlarm">
          <div class="aw-det-h">
            <span class="aw-lv" :class="levelInfo(selectedAlarm.AlarmLevel).cls">{{ levelInfo(selectedAlarm.AlarmLevel).text }}</span>
            <b>{{ alarmText(selectedAlarm) }}</b>
          </div>
          <div class="aw-sec">
            <div class="aw-dev">{{ selectedAlarm.DeviceName || '-' }}</div>
            <div class="aw-kv"><span>{{ ui.alarmNo }}</span><b>{{ selectedAlarm.ID || selectedAlarm.uuid || '-' }}</b></div>
            <div class="aw-kv"><span>{{ ui.rule }}</span><b>{{ ruleText(selectedAlarm) }}</b></div>
            <div class="aw-kv"><span>{{ ui.deviceUuid }}</span><b>{{ selectedAlarm.DeviceUuid || '-' }}</b></div>
            <div class="aw-kv"><span>{{ ui.currentValue }}</span><b>{{ fieldValueText(selectedAlarm) }}</b></div>
            <div class="aw-kv"><span>{{ ui.firstTime }}</span><b>{{ formatTime(selectedAlarm.HappenTime) }}</b></div>
            <div class="aw-kv"><span>{{ ui.duration }}</span><b>{{ durationOf(selectedAlarm.HappenTime) }}</b></div>
            <div class="aw-kv"><span>{{ ui.level }}</span><b>{{ levelText(selectedAlarm.AlarmLevel) }}</b></div>
            <div class="aw-kv"><span>{{ ui.progress }}</span><b>{{ statusText(selectedAlarm) }}</b></div>
          </div>
          <div class="aw-sec">
            <div class="aw-kv"><span>{{ ui.trend }}</span><b>{{ ui.trendTip }}</b></div>
            <div class="aw-chart" aria-hidden="true"></div>
          </div>
          <div class="aw-sec">
            <div class="aw-tl">
              <div v-for="(item, index) in timelineOf(selectedAlarm)" :key="index" class="aw-ti" :class="item.cls">
                <b>{{ item.title }}</b>
                <span>{{ item.desc }}</span>
              </div>
            </div>
          </div>
          <div class="aw-det-foot">
            <button v-if="canCreateMaintenanceOrder" type="button" class="aw-btn aw-btn-pri" @click="CreateMaintenanceRepair(selectedAlarm)">{{ ui.createOrder }}</button>
            <button type="button" class="aw-btn" @click="ShieldAlarm(selectedAlarm, 1)">{{ ui.shield }}</button>
            <button type="button" class="aw-btn aw-btn-ok" @click="detailVisible = false">{{ ui.close }}</button>
          </div>
        </template>
        <div v-else class="aw-empty-row">{{ ui.selectTip }}</div>
      </div>
    </a-drawer>
  </div>
</template>

<script setup lang="ts">
import { useOpsRealTimeAlarmLogic } from "@/features/ops/alarms/RealTimeAlarmLogic";

defineOptions({ name: "RealTimeAlarm" });
const __emitDecl = defineEmits([]);
const {
  ui,
  statCards,
  levelFilter,
  statusFilter,
  keyword,
  updateTime,
  rangeText,
  deviceTreeData,
  frontDataZ,
  SelectDevice,
  SelectAlarmData,
  messageShowLoad,
  isLoadExecl,
  pagedAlarms,
  filteredAlarms,
  page,
  pageSize,
  selectedKey,
  selectedAlarm,
  detailVisible,
  canCreateMaintenanceOrder,
  GetDeviceModelDataList,
  handlePopupScroll,
  handleSearch,
  onFilterChange,
  QueryAlarmList,
  handleExport,
  clickStat,
  resetFilters,
  rowKey,
  levelInfo,
  levelText,
  alarmText,
  ruleText,
  fieldValueText,
  formatTime,
  durationOf,
  statusOf,
  statusText,
  isCleared,
  timelineOf,
  selectAlarm,
  ShieldAlarm,
  quickClear,
  CreateMaintenanceRepair,
  onPageChange,
  state
} = useOpsRealTimeAlarmLogic(__emitDecl);

defineExpose(state);
</script>

<style src="@/styles/views/ops/RealTimeAlarm.css"></style>
