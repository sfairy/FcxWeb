<template>
  <div>
    <a-card class="protocol-node-card">
      <a-space class="operator">
        <a-button type="primary" @click="openAdd">
          <AppIcon name="plus"></AppIcon>
          {{ $t(config.toolbarAddKey) }}
        </a-button>
        <a-upload
          v-if="config.nodeImport"
          name="file"
          :multiple="false"
          :action="nodeImportUrl"
          :show-upload-list="false"
          :before-upload="beforeUpload"
          @change="nodeidImport"
        >
          <a-button type="primary">
            <AppIcon name="upload"></AppIcon>
            {{ $t(config.nodeImport.buttonKey) }}
          </a-button>
        </a-upload>
        <a-button v-if="!config.backAtEnd" :type="config.backButtonType" @click="onBlackCLK">
          <AppIcon name="backward"></AppIcon>
          {{ $t('dataModel.opcuaModel.Back') }}
        </a-button>
        <a-button v-if="config.importTool" type="link">
          <a :href="config.importTool.href">{{ $t(config.importTool.labelKey) }}</a>
        </a-button>
        <a-button type="link" @click="handleExport">
          <AppIcon name="export"></AppIcon>
          {{ $t('dataModel.export') }}
        </a-button>
        <a-upload
          name="file"
          :multiple="false"
          :action="localUpgradeUrl"
          :show-upload-list="false"
          :before-upload="beforeUpload"
          @change="localUpgradeCharge"
        >
          <a-button type="link">
            <AppIcon name="import"></AppIcon>
            {{ $t('dataModel.import') }}
          </a-button>
        </a-upload>
        <a-button v-if="config.backAtEnd" :type="config.backButtonType" @click="onBlackCLK">
          <AppIcon name="backward"></AppIcon>
          {{ $t('dataModel.opcuaModel.Back') }}
        </a-button>
      </a-space>
      <a-spin class="protocol-table-spin" :spinning="loading" tip="Loading...">
        <a-table
          class="ant-table-tbody"
          :pagination="pagination"
          row-key="uuid"
          :columns="tableColumns"
          :data-source="rows"
        >
          <template #headerCell="{ column }">
            <span>{{ column.title || $t(column.slotName) }}</span>
          </template>
          <template #customFilterDropdown="{ setSelectedKeys, selectedKeys, confirm, clearFilters, column }">
            <div class="protocol-filter-dropdown">
              <a-input
                class="protocol-filter-input"
                :placeholder="'Search '.concat(column.dataIndex)"
                :value="selectedKeys[0]"
                :ref="setSearchInput"
                @change="(event) => setSelectedKeys(event.target.value ? [event.target.value] : [])"
                @pressEnter="handleSearch(selectedKeys, confirm, column.dataIndex)"
              />
              <a-button
                class="protocol-filter-search"
                type="primary"
                icon="search"
                size="small"
                @click="handleSearch(selectedKeys, confirm, column.dataIndex)"
              >
                {{ $t('readData.Search') }}
              </a-button>
              <a-button class="protocol-filter-reset" size="small" @click="handleReset(clearFilters)">
                {{ $t('readData.Reset') }}
              </a-button>
            </div>
          </template>
          <template #customFilterIcon="{ filtered }">
            <AppIcon :class="filtered ? 'protocol-filter-icon-active' : ''" name="search"></AppIcon>
          </template>
          <template #bodyCell="{ column, text, record }">
            <template v-if="column.key === 'name'">
              <template v-if="searchText && searchedColumn === column.dataIndex">
                <span>
                  <template v-for="(part, index) in highlightParts(String(text ?? ''))" :key="index">
                    <mark v-if="part.match" class="highlight">{{ $t(part.text) }}</mark>
                    <template v-else>{{ $t(part.text) }}</template>
                  </template>
                </span>
              </template>
              <template v-else>{{ $t(String(text ?? '')) }}</template>
            </template>
            <template v-else-if="column.key === 'type'">{{ typeLabel(text) }}</template>
            <template v-else-if="column.key === 'auth'">{{ text }}</template>
            <template v-else-if="column.key === 'zone'">{{ zoneLabel(text) }}</template>
            <template v-else-if="column.key === 'action'">
              <div class="editable-row-operations">
                <span>
                  <a @click="edit(record)">
                    <AppIcon name="edit"></AppIcon>
                    {{ $t('dataModel.opcuaModel.NodeIDEdit') }}
                  </a>
                </span>
                <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(record.uuid, record.muid)">
                  <template #icon>
                    <AppIcon class="protocol-delete-icon" name="question-circle-o"></AppIcon>
                  </template>
                  <AppIcon name="delete" theme="twoTone" two-tone-color="#eb2f96"></AppIcon>
                  <a class="protocol-delete-link">{{ $t('dataModel.delete') }}</a>
                </a-popconfirm>
              </div>
            </template>
            <template v-else>{{ text }}</template>
          </template>
        </a-table>
      </a-spin>
    </a-card>
    <a-drawer
      :title="isEdit ? $t(config.drawerEditTitleKey) : $t(config.drawerAddTitleKey)"
      :width="720"
      :open="drawerVisible"
      root-class-name="protocol-drawer"
      @close="onClose"
    >
      <a-spin class="protocol-drawer-spin" :spinning="false" tip="Loading...">
        <a-form ref="formRef" :model="form" layout="vertical" @submit.prevent>
          <a-row v-for="(row, rowIndex) in config.formRows" :key="rowIndex" :gutter="16">
            <a-col
              v-for="fieldKey in row"
              :key="fieldKey"
              :span="fields[fieldKey]?.fullWidth ? 24 : 12"
            >
              <a-form-item
                v-if="fields[fieldKey] && isFieldVisible(fieldKey)"
                :name="fieldKey"
                :rules="fieldRules(fields[fieldKey])"
                :label="fieldLabel(fieldKey, fields[fieldKey])"
              >
                <ProtocolFormFieldControl
                  :field="fields[fieldKey]"
                  :value="form[fieldKey]"
                  :template-options="templateOptions"
                  @update:value="(value) => (form[fieldKey] = value)"
                  @change="(value) => handleMainFieldChange(fieldKey, value)"
                  @search="onTemplateSearch"
                  @popup-scroll="onTemplatePopupScroll"
                />
              </a-form-item>
            </a-col>
          </a-row>
          <a-row v-if="alarmStatus === 1" :gutter="16">
            <a-col v-for="fieldKey in alarmFieldKeys" :key="fieldKey" :span="12">
              <a-form-item
                v-if="fields[fieldKey]"
                :name="fieldKey"
                :rules="fieldRules(fields[fieldKey])"
                :label="fieldLabel(fieldKey, fields[fieldKey])"
              >
                <ProtocolFormFieldControl
                  :field="fields[fieldKey]"
                  :value="form[fieldKey]"
                  @update:value="(value) => (form[fieldKey] = value)"
                  @change="(value) => onFieldChange(fieldKey, fields[fieldKey], value)"
                />
              </a-form-item>
            </a-col>
          </a-row>
          <a-row v-if="recordStatus === 1" :gutter="16">
            <template v-for="fieldKey in recordFieldKeys" :key="fieldKey">
              <a-col v-if="fields[fieldKey] && isFieldVisible(fieldKey)" :span="12">
                <a-form-item
                  :name="fieldKey"
                  :rules="fieldRules(fields[fieldKey])"
                  :label="fieldLabel(fieldKey, fields[fieldKey])"
                >
                  <ProtocolFormFieldControl
                    :field="fields[fieldKey]"
                    :value="form[fieldKey]"
                    @update:value="(value) => (form[fieldKey] = value)"
                    @change="(value) => onFieldChange(fieldKey, fields[fieldKey], value)"
                  />
                </a-form-item>
              </a-col>
            </template>
          </a-row>
          <a-row v-if="fields.NodeIDDec" :gutter="16">
            <a-col :span="24">
              <a-form-item
                name="NodeIDDec"
                :rules="fieldRules(fields.NodeIDDec)"
                :label="fieldLabel('NodeIDDec', fields.NodeIDDec)"
              >
                <ProtocolFormFieldControl
                  :field="fields.NodeIDDec"
                  :value="form.NodeIDDec"
                  @update:value="(value) => (form.NodeIDDec = value)"
                />
              </a-form-item>
            </a-col>
          </a-row>
        </a-form>
      </a-spin>
      <div class="protocol-drawer-footer">
        <template v-if="isEdit">
          <a-button class="protocol-drawer-primary" type="primary" key="submit" @click="saveEdit">
            {{ $t('component.deviceDataModel.Edit') }}
          </a-button>
        </template>
        <template v-else>
          <a-button class="protocol-drawer-primary" type="primary" key="submit" @click="addNode">
            {{ $t('component.deviceDataModel.submit') }}
          </a-button>
        </template>
        <a-button key="back" @click="onClose">
          {{ $t('component.deviceDataModel.cancel') }}
        </a-button>
      </div>
    </a-drawer>
  </div>
</template>

<script setup lang="ts">
import ProtocolFormFieldControl from "@/components/protocol/ProtocolFormFieldControl.vue";
import { useProtocolNodeIdPage } from "@/composables/protocol/useProtocolNodeIdPage";
import type { LegacyProtocolConfig } from "@/features/protocol/types";

const props = defineProps<{
  config: LegacyProtocolConfig;
}>();

const {
  formRef,
  form,
  rows,
  loading,
  drawerVisible,
  isEdit,
  alarmStatus,
  recordStatus,
  searchText,
  searchedColumn,
  pagination,
  tableColumns,
  templateOptions,
  localUpgradeUrl,
  nodeImportUrl,
  fields,
  config,
  fieldRules,
  fieldLabel,
  isFieldVisible,
  highlightParts,
  handleSearch,
  handleReset,
  handleExport,
  beforeUpload,
  nodeidImport,
  localUpgradeCharge,
  openAdd,
  onClose,
  edit,
  addNode,
  saveEdit,
  deleteRecord,
  onBlackCLK,
  typeLabel,
  zoneLabel,
  onFieldChange,
  onTemplateNameChange,
  onTemplateSearch,
  onTemplatePopupScroll,
  setSearchInput
} = useProtocolNodeIdPage(props.config);

const alarmFieldKeys = ["AlarmLevel", "AlarmMessage", "AlarmClearMessage"];
const recordFieldKeys = [
  "dataRecordType",
  "dataRecordChargeValue",
  "dataRecordTime",
  "dataRecordExactlyInterval"
];

function handleMainFieldChange(fieldKey: string, value: unknown) {
  const field = fields[fieldKey];
  if (!field) return;
  if (field.kind === "templateSelect") {
    onTemplateNameChange(value);
  }
  onFieldChange(fieldKey, field, value);
}
</script>

<style src="@/styles/components/protocol-node-page.css"></style>
