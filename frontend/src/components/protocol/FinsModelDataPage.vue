<template>
  <a-card class="view-fins-model-data-page" :title="$t('fins.pointList')">
    <a-space class="operator">
      <a-button type="primary" icon="plus" v-auth:role="'add'" @click="openNew">
        {{ $t('fins.addPoint') }}
      </a-button>
      <a-button icon="export" @click="exportPoints">
        {{ $t('fins.export') }}
      </a-button>
      <a-upload
        accept=".xlsx"
        :multiple="false"
        :show-upload-list="false"
        :custom-request="importPoints"
        v-auth:role="'add'"
      >
        <a-button icon="import" :loading="importing">
          {{ $t('fins.import') }}
        </a-button>
      </a-upload>
      <a-button icon="sync" :loading="loading" @click="load">
        {{ $t('fins.refresh') }}
      </a-button>
      <a-button icon="arrow-left" @click="back">
        {{ $t('fins.back') }}
      </a-button>
    </a-space>
    <a-table
      row-key="uuid"
      :loading="loading"
      :data-source="tableRows"
      :columns="columns"
      :pagination="pagination"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'address'">{{ formatAddress(record) }}</template>
        <template v-else-if="column.key === 'type'">{{ types[record.type] || record.type }}</template>
        <template v-else-if="column.key === 'auth'">{{ authName(record.auth) }}</template>
        <template v-else-if="column.key === 'action'">
          <a v-auth:role="'edit'" @click="openEdit(record)">
            {{ $t('fins.edit') }}
          </a>
          <a-divider type="vertical" />
          <a-popconfirm
            :title="$t('fins.confirmPointDelete')"
            v-auth:role="'delete'"
            @confirm="remove(record.uuid)"
          >
            <a>{{ $t('fins.delete') }}</a>
          </a-popconfirm>
        </template>
        <template v-else>{{ record[column.dataIndex] }}</template>
      </template>
    </a-table>
    <a-drawer
      :open="visible"
      :title="editing ? $t('fins.editPoint') : $t('fins.addPoint')"
      :width="720"
      class="fins-drawer"
      @close="close"
    >
      <a-form layout="vertical">
        <a-row :gutter="16">
          <a-col :span="12">
            <a-form-item
              :label="$t('fins.name')"
              :validate-status="errors.name ? 'error' : ''"
              :help="errors.name"
            >
              <a-input :maxlength="250" v-model:value="form.name" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :label="$t('fins.area')"
              :validate-status="errors.area ? 'error' : ''"
              :help="errors.area"
            >
              <a-select v-model:value="form.area">
                <a-select-option v-for="item in areas" :key="item" :value="item">
                  {{ item }}
                </a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row :gutter="16">
          <template v-if="'EM' === form.area">
            <a-col :span="'0' === form.type ? 6 : 8">
              <a-form-item
                :label="$t('fins.emBank')"
                :validate-status="errors.emBank ? 'error' : ''"
                :help="errors.emBank"
              >
                <a-select v-model:value="form.emBank">
                  <a-select-option v-for="item in emBanks" :key="item.value" :value="item.value">
                    {{ item.label }}
                  </a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
          </template>
          <a-col :span="'EM' === form.area ? ('0' === form.type ? 6 : 8) : ('0' === form.type ? 8 : 12)">
            <a-form-item
              :label="$t('fins.address')"
              :validate-status="errors.address ? 'error' : ''"
              :help="errors.address"
            >
              <a-input-number class="full-width" :min="0" :max="65535" v-model:value="form.address" />
            </a-form-item>
          </a-col>
          <template v-if="'0' === form.type">
            <a-col :span="'EM' === form.area ? 6 : 8">
              <a-form-item
                :label="$t('fins.bit')"
                :validate-status="errors.bit ? 'error' : ''"
                :help="errors.bit"
              >
                <a-input-number class="full-width" :min="0" :max="15" v-model:value="form.bit" />
              </a-form-item>
            </a-col>
          </template>
          <a-col :span="'EM' === form.area ? ('0' === form.type ? 6 : 8) : ('0' === form.type ? 8 : 12)">
            <a-form-item
              :label="$t('fins.dataType')"
              :validate-status="errors.type ? 'error' : ''"
              :help="errors.type"
            >
              <a-select v-model:value="form.type" @change="changeDataType">
                <a-select-option v-for="(item, index) in types" :key="index" :value="index">
                  {{ item }}
                </a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="12">
            <a-form-item
              :label="$t('fins.auth')"
              :validate-status="errors.auth ? 'error' : ''"
              :help="errors.auth"
            >
              <a-select v-model:value="form.auth">
                <a-select-option value="ReadOnly">{{ $t('fins.readOnly') }}</a-select-option>
                <a-select-option value="ReadWrite">{{ $t('fins.readWrite') }}</a-select-option>
                <a-select-option value="WriteOnly">{{ $t('fins.writeOnly') }}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :label="$t('fins.unit')"
              :validate-status="errors.unit ? 'error' : ''"
              :help="errors.unit"
            >
              <a-input :maxlength="250" v-model:value="form.unit" />
            </a-form-item>
          </a-col>
        </a-row>
        <template v-if="stringTypes.includes(form.type)">
          <a-row :gutter="16">
            <a-col :span="12">
              <a-form-item
                :label="$t('fins.wordCount')"
                :validate-status="errors.wordCount ? 'error' : ''"
                :help="errors.wordCount"
              >
                <a-input-number class="full-width" :min="1" :max="65535" v-model:value="form.wordCount" />
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item
                :label="$t('fins.stringLength')"
                :validate-status="errors.stringMaxLength ? 'error' : ''"
                :help="errors.stringMaxLength"
              >
                <a-input-number
                  class="full-width"
                  :min="1"
                  :max="maxStoredStringLength"
                  v-model:value="form.stringMaxLength"
                />
              </a-form-item>
            </a-col>
          </a-row>
        </template>
        <template v-if="multiWordTypes.includes(form.type) || '1' === form.type || byteTypes.includes(form.type)">
          <a-row :gutter="16">
            <template v-if="multiWordTypes.includes(form.type)">
              <a-col :span="12">
                <a-form-item
                  :label="$t('fins.wordOrder')"
                  :validate-status="errors.wordOrder ? 'error' : ''"
                  :help="errors.wordOrder"
                >
                  <a-select v-model:value="form.wordOrder">
                    <a-select-option value="low">{{ $t('fins.lowWordFirst') }}</a-select-option>
                    <a-select-option value="high">{{ $t('fins.highWordFirst') }}</a-select-option>
                  </a-select>
                </a-form-item>
              </a-col>
            </template>
            <template v-if="'1' === form.type">
              <a-col :span="12">
                <a-form-item
                  :label="$t('fins.byteMode')"
                  :validate-status="errors.isHaveUnsigned ? 'error' : ''"
                  :help="errors.isHaveUnsigned"
                >
                  <a-select v-model:value="form.isHaveUnsigned">
                    <a-select-option :value="0">{{ $t('fins.signed') }}</a-select-option>
                    <a-select-option :value="1">{{ $t('fins.unsigned') }}</a-select-option>
                  </a-select>
                </a-form-item>
              </a-col>
            </template>
            <template v-if="byteTypes.includes(form.type)">
              <a-col :span="12">
                <a-form-item
                  :label="$t('fins.bytePosition')"
                  :validate-status="errors.bytePosition ? 'error' : ''"
                  :help="errors.bytePosition"
                >
                  <a-select v-model:value="form.bytePosition">
                    <a-select-option value="low">{{ $t('fins.lowByte') }}</a-select-option>
                    <a-select-option value="high">{{ $t('fins.highByte') }}</a-select-option>
                  </a-select>
                </a-form-item>
              </a-col>
            </template>
          </a-row>
        </template>
        <template v-if="numericTypes.includes(form.type)">
          <a-row :gutter="16">
            <a-col :span="12">
              <a-form-item
                :label="$t('fins.conversion')"
                :validate-status="errors.conversionExpression ? 'error' : ''"
                :help="errors.conversionExpression"
              >
                <a-input
                  :maxlength="250"
                  :placeholder="$t('fins.conversionPlaceholder')"
                  v-model:value="form.conversionExpression"
                />
              </a-form-item>
            </a-col>
          </a-row>
        </template>
        <a-row :gutter="16">
          <a-col :span="12">
            <a-form-item :label="$t('dataModel.editData.dataAlarm')">
              <a-tooltip placement="top" :title="$t('dataModel.editData.dataAlarmTips')">
                <a-select v-model:value="alarmStatus" @change="alarmCharge">
                  <a-select-option :value="1">{{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                  <a-select-option :value="0">{{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                </a-select>
              </a-tooltip>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item :label="$t('dataModel.editData.dataRecord')">
              <a-select v-model:value="recordStatus" @change="recordCharge">
                <a-select-option :value="1">{{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                <a-select-option :value="0">{{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>
        <template v-if="alarmStatus">
          <a-row :gutter="16">
            <a-col :span="12">
              <a-form-item
                :label="$t('dataModel.AlarmLevel')"
                :validate-status="errors.alarmLevel ? 'error' : ''"
                :help="errors.alarmLevel"
              >
                <a-select v-model:value="form.alarmLevel">
                  <a-select-option :value="0">{{ $t('dataModel.alarm.Tips') }}</a-select-option>
                  <a-select-option :value="1">{{ $t('dataModel.alarm.Minor') }}</a-select-option>
                  <a-select-option :value="2">{{ $t('dataModel.alarm.Importance') }}</a-select-option>
                  <a-select-option :value="3">{{ $t('dataModel.alarm.Urgency') }}</a-select-option>
                  <a-select-option :value="4">{{ $t('dataModel.alarm.Deadly') }}</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item
                :label="$t('dataModel.editData.AlarmMessage')"
                :validate-status="errors.AlarmMessage ? 'error' : ''"
                :help="errors.AlarmMessage"
              >
                <a-input :maxlength="250" v-model:value="form.AlarmMessage" />
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item
                :label="$t('dataModel.editData.AlarmClearMessage')"
                :validate-status="errors.AlarmClearMessage ? 'error' : ''"
                :help="errors.AlarmClearMessage"
              >
                <a-input :maxlength="250" v-model:value="form.AlarmClearMessage" />
              </a-form-item>
            </a-col>
          </a-row>
        </template>
        <template v-if="recordStatus">
          <a-row :gutter="16">
            <a-col :span="12">
              <a-form-item
                :label="$t('dataModel.dataRecordType')"
                :validate-status="errors.RecordType ? 'error' : ''"
                :help="errors.RecordType"
              >
                <a-select v-model:value="form.RecordType">
                  <a-select-option :value="1">{{ $t('dataModel.dataRecordTimely') }}</a-select-option>
                  <a-select-option :value="0">{{ $t('dataModel.dataRecordCharge') }}</a-select-option>
                  <a-select-option :value="2">{{ $t('dataModel.dataRecordNow') }}</a-select-option>
                  <a-select-option :value="3">{{ $t('dataModel.dataRecordChangeRate') }}</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
            <template v-if="0 === form.RecordType || 3 === form.RecordType">
              <a-col :span="12">
                <a-form-item
                  :label="0 === form.RecordType ? $t('dataModel.dataRecordChargeValue') : $t('dataModel.dataRecordChangeRateValue')"
                  :validate-status="errors.RecordDataCharge ? 'error' : ''"
                  :help="errors.RecordDataCharge"
                >
                  <a-input :maxlength="250" v-model:value="form.RecordDataCharge" />
                </a-form-item>
              </a-col>
            </template>
            <template v-if="1 === form.RecordType">
              <a-col :span="12">
                <a-form-item
                  :label="$t('dataModel.editData.dataRecordTime')"
                  :validate-status="errors.recordInterval ? 'error' : ''"
                  :help="errors.recordInterval"
                >
                  <a-input-number class="full-width" :min="1" v-model:value="form.recordInterval" />
                </a-form-item>
              </a-col>
            </template>
          </a-row>
        </template>
        <a-row :gutter="16">
          <a-col :span="24">
            <a-form-item
              :label="$t('fins.description')"
              :validate-status="errors.Description ? 'error' : ''"
              :help="errors.Description"
            >
              <a-textarea :rows="3" :maxlength="250" v-model:value="form.Description" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
      <div class="drawer-footer">
        <a-button class="footer-action" type="primary" :loading="submitting" @click="save">
          {{ $t('fins.save') }}
        </a-button>
        <a-button :disabled="submitting" @click="close">
          {{ $t('fins.cancel') }}
        </a-button>
      </div>
    </a-drawer>
  </a-card>
</template>

<script setup lang="ts">
import { useFinsModelDataPage } from "@/features/protocol/fins/FinsModelDataLogic";

const {
  form,
  tableRows,
  loading,
  importing,
  submitting,
  visible,
  editing,
  recordStatus,
  alarmStatus,
  errors,
  pagination,
  columns,
  areas,
  emBanks,
  stringTypes,
  maxStoredStringLength,
  byteTypes,
  multiWordTypes,
  numericTypes,
  types,
  authName,
  formatAddress,
  load,
  exportPoints,
  importPoints,
  openNew,
  openEdit,
  changeDataType,
  close,
  save,
  remove,
  back,
  alarmCharge,
  recordCharge
} = useFinsModelDataPage();
</script>

<style src="@/styles/views/protocol/FinsModelData.css"></style>
