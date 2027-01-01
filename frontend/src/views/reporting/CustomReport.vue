<template>
  <div class="custom-report-page custom-report-list">
    <div class="report-list-toolbar">
      <div class="report-list-heading">
        <h2 class="custom-report-title">{{ $t('customReport.reportList') }}</h2>
        <div class="report-list-subtitle">{{ $t('customReport.reportListDesc') }}</div>
      </div>
      <div class="report-list-actions">
        <a-button icon="folder" @click="groupModalVisible = true">
          {{ $t('customReport.groups') }}
        </a-button>
        <a-button icon="database" @click="dataSourceModalVisible = true">
          {{ $t('customReport.dataSources') }}
        </a-button>
        <a-button type="primary" icon="plus" @click="openCreateModal">
          {{ $t('customReport.newReport') }}
        </a-button>
      </div>
      <div class="report-list-meta">
        <div class="report-search">
          <a-input-search v-model:value="searchKeyword" allow-clear :placeholder="$t('customReport.searchReport')" />
        </div>
        <div class="report-filter-row">
          <a-select
            v-model:value="activeGroup"
            class="group-filter"
            allow-clear
            :placeholder="$t('customReport.allGroups')"
          >
            <a-select-option value="">{{ $t('customReport.allGroups') }}</a-select-option>
            <a-select-option v-for="group in groupList" :key="group.uuid" :value="group.uuid">
              {{ group.name }}
            </a-select-option>
          </a-select>
          <span class="muted report-summary">{{ $t('customReport.recordCount', { total: reports.length }) }}</span>
          <span class="muted">{{ reports.length }} {{ $t('customReport.reportCount', { count: reports.length }) }}</span>
          <span class="status-item">
            <span class="status-dot is-published"></span>
            {{ $t('customReport.publishedCount', { count: publishedCount }) }}
          </span>
          <span class="status-item">
            <span class="status-dot is-draft"></span>
            {{ $t('customReport.draftCount', { count: draftCount }) }}
          </span>
        </div>
      </div>
    </div>

    <a-table
      class="custom-report-table report-list-table"
      bordered
      :loading="loading"
      :columns="columns"
      :data-source="filteredReports"
      :row-key="(record: ReportRow) => record.uuid || record.templateUuid || record.id"
      :pagination="{ pageSize: 10, hideOnSinglePage: true }"
      :locale="{ emptyText: loading ? $t('customReport.loading') : $t('customReport.noData') }"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'name'">
          <a class="custom-report-name-link" @click="openDesigner(record)">
            {{ record.name || $t('customReport.untitledReport') }}
          </a>
        </template>
        <template v-else-if="column.key === 'description'">
          <span>{{ record.description || '' }}</span>
        </template>
        <template v-else-if="column.key === 'status'">
          <a-tag :color="record.status === 'published' ? 'green' : 'default'">
            {{ record.status === 'published' ? $t('customReport.designerPublished') : $t('customReport.designerDraft') }}
          </a-tag>
        </template>
        <template v-else-if="column.key === 'version'">
          <span>{{ record.version ?? record.publishedVersion ?? 1 }}</span>
        </template>
        <template v-else-if="column.key === 'updatedAt'">
          <span>{{ formatTime(record.updatedAt || record.updated_at || record.createdAt || record.created_at) }}</span>
        </template>
        <template v-else-if="column.key === 'action'">
          <div class="report-actions-cell">
            <a-space>
              <a-button type="link" size="small" @click="openDesigner(record)">{{ $t('customReport.edit') }}</a-button>
              <a-button type="link" size="small" @click="publishReport(record)">{{ $t('customReport.publish') }}</a-button>
              <a-button type="link" size="small" danger @click="removeReport(record)">{{ $t('customReport.delete') }}</a-button>
            </a-space>
          </div>
        </template>
      </template>
    </a-table>

    <a-modal
      v-model:open="createModalVisible"
      :title="form.uuid ? $t('customReport.modalEditReport') : $t('customReport.modalCreateReport')"
      :confirm-loading="saving"
      @ok="saveReport"
    >
      <a-form layout="vertical">
        <a-form-item :label="$t('customReport.reportName')" required>
          <a-input v-model:value="form.name" :placeholder="$t('customReport.reportNamePlaceholder')" />
        </a-form-item>
        <a-form-item :label="$t('customReport.groupColumn')">
          <a-select v-model:value="form.groupUuid" allow-clear :placeholder="$t('customReport.selectGroup')">
            <a-select-option value="">{{ $t('customReport.groupRoot') }}</a-select-option>
            <a-select-option v-for="group in groupList" :key="group.uuid" :value="group.uuid">{{ group.name }}</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item :label="$t('customReport.designerReportDesc')">
          <a-textarea v-model:value="form.description" :placeholder="$t('customReport.reportDescPlaceholder')" />
        </a-form-item>
      </a-form>
    </a-modal>

    <a-modal v-model:open="groupModalVisible" :title="$t('customReport.groupManager')" :footer="null">
      <a-table
        size="small"
        :columns="groupColumns"
        :data-source="groupList"
        :row-key="(record: GroupRow) => record.uuid || record.id || record.name"
        :pagination="false"
        :locale="{ emptyText: $t('customReport.noData') }"
      />
    </a-modal>

    <a-modal v-model:open="dataSourceModalVisible" :title="$t('customReport.dataSources')" :footer="null">
      <a-table
        size="small"
        :columns="dataSourceColumns"
        :data-source="dataSources"
        :row-key="(record: DataSourceRow) => record.uuid || record.id || record.name"
        :pagination="false"
        :locale="{ emptyText: $t('customReport.dataSourceEmpty') }"
      />
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { message, confirm } from "@/utils/feedback";
import { useI18nLocale } from "@/composables/useI18nLocale";
import {
  customReportTemplates,
  customReportTemplate,
  customReportTemplateTertiary as updateCustomReportTemplate,
  customReportTemplateDelete,
  customReportTemplateQuaternary as publishCustomReportTemplate,
  customReportGroups,
  customReportDataSources
} from "@/api/services/CustomReportApi";
import type { DynamicValue } from "@/types/dynamic";

interface ReportRow {
  uuid?: string;
  templateUuid?: string;
  id?: DynamicValue;
  name?: string;
  description?: string;
  groupUuid?: string;
  group_uuid?: string;
  status?: string;
  version?: number;
  publishedVersion?: number;
  updatedAt?: string;
  updated_at?: string;
  createdAt?: string;
  created_at?: string;
  [key: string]: DynamicValue;
}

interface GroupRow {
  uuid?: string;
  id?: DynamicValue;
  name?: string;
  parentUuid?: string;
  [key: string]: DynamicValue;
}

interface DataSourceRow {
  uuid?: string;
  id?: DynamicValue;
  name?: string;
  type?: string;
  url?: string;
  [key: string]: DynamicValue;
}

defineOptions({ name: "CustomReport" });

const router = useRouter();
const { t } = useI18nLocale();
const loading = ref(false);
const saving = ref(false);
const reports = ref<ReportRow[]>([]);
const groupList = ref<GroupRow[]>([]);
const dataSources = ref<DataSourceRow[]>([]);
const searchKeyword = ref("");
const activeGroup = ref("");
const createModalVisible = ref(false);
const groupModalVisible = ref(false);
const dataSourceModalVisible = ref(false);
const form = reactive({ uuid: "", name: "", groupUuid: "", description: "" });

const columns = computed(() => [
  { title: t("customReport.reportName"), key: "name", dataIndex: "name" },
  { title: t("customReport.description"), key: "description", dataIndex: "description" },
  { title: t("customReport.status"), key: "status", dataIndex: "status", align: "center", width: 100 },
  { title: t("customReport.version"), key: "version", dataIndex: "version", width: 90 },
  { title: t("customReport.updatedAt"), key: "updatedAt", dataIndex: "updatedAt", width: 180 },
  { title: t("customReport.action"), key: "action", width: 220 }
]);

const groupColumns = computed(() => [
  { title: t("customReport.groupName"), key: "name", dataIndex: "name" },
  { title: t("customReport.reportCount"), key: "count", dataIndex: "count" }
]);

const dataSourceColumns = computed(() => [
  { title: t("customReport.dataSourceName"), key: "name", dataIndex: "name" },
  { title: t("customReport.dataSourceType"), key: "type", dataIndex: "type" },
  { title: t("customReport.dataSourceEndpoint"), key: "url", dataIndex: "url" }
]);

const publishedCount = computed(() => reports.value.filter((item) => item.status === "published").length);
const draftCount = computed(() => reports.value.filter((item) => item.status !== "published").length);

const filteredReports = computed(() => {
  const keyword = searchKeyword.value.trim().toLowerCase();
  return reports.value.filter((item) => {
    if (activeGroup.value && (item.groupUuid || item.group_uuid) !== activeGroup.value) return false;
    if (!keyword) return true;
    return [item.name, item.description].filter(Boolean).some((value) => String(value).toLowerCase().includes(keyword));
  });
});

function extractList(response: unknown): DynamicValue[] {
  if (Array.isArray(response)) return response;
  if (!response || typeof response !== "object") return [];
  const payload = response as Record<string, DynamicValue>;
  const data = payload.data && typeof payload.data === "object" ? (payload.data as Record<string, DynamicValue>) : payload;
  if (Array.isArray(data)) return data;
  for (const key of ["list", "items", "rows", "records", "templates", "groups", "data"]) {
    if (Array.isArray(data[key])) return data[key] as DynamicValue[];
  }
  return [];
}

async function loadReports() {
  loading.value = true;
  try {
    reports.value = extractList(await customReportTemplates()) as ReportRow[];
  } catch {
    message.error(t("customReport.loadFailed"));
    reports.value = [];
  } finally {
    loading.value = false;
  }
}

async function loadGroups() {
  try {
    groupList.value = extractList(await customReportGroups()) as GroupRow[];
  } catch {
    groupList.value = [];
  }
}

async function loadDataSources() {
  try {
    dataSources.value = extractList(await customReportDataSources()) as DataSourceRow[];
  } catch {
    dataSources.value = [];
  }
}

function formatTime(value?: string) {
  if (!value) return "-";
  return String(value).replace("T", " ").slice(0, 19);
}

function openCreateModal() {
  form.uuid = "";
  form.name = "";
  form.groupUuid = "";
  form.description = "";
  createModalVisible.value = true;
}

function openDesigner(record: ReportRow) {
  const uuid = record.uuid || record.templateUuid;
  if (!uuid) return;
  router.push(`/CustomReportDesigner/${uuid}`);
}

async function saveReport() {
  if (!form.name.trim()) {
    message.warning(t("customReport.reportNamePlaceholder"));
    return;
  }
  saving.value = true;
  try {
    const payload: DynamicValue = {
      name: form.name.trim(),
      groupUuid: form.groupUuid || "00000000-0000-0000-0000-000000000000",
      description: form.description
    };
    if (form.uuid) {
      await updateCustomReportTemplate(form.uuid, payload);
    } else {
      await customReportTemplate(payload);
    }
    message.success(t("customReport.reportName"));
    createModalVisible.value = false;
    await loadReports();
  } catch {
    message.error(t("customReport.groupSaveFailed"));
  } finally {
    saving.value = false;
  }
}

async function publishReport(record: ReportRow) {
  const uuid = record.uuid || record.templateUuid;
  if (!uuid) return;
  try {
    await publishCustomReportTemplate(uuid);
    message.success(t("customReport.publishedCount", { count: 1 }));
    await loadReports();
  } catch {
    message.error(t("customReport.loadFailed"));
  }
}

function removeReport(record: ReportRow) {
  const uuid = record.uuid || record.templateUuid;
  if (!uuid) return;
  confirm({
    title: t("customReport.confirmDelete"),
    onOk: async () => {
      try {
        await customReportTemplateDelete(uuid);
        message.success(t("customReport.delete"));
        await loadReports();
      } catch {
        message.error(t("customReport.deleteFailed"));
      }
    }
  });
}

onMounted(() => {
  void loadReports();
  void loadGroups();
  void loadDataSources();
});
</script>

<style scoped>
.custom-report-page {
  padding: 16px 20px;
  background: #fff;
}

.report-list-toolbar {
  margin-bottom: 16px;
}

.report-list-heading {
  display: inline-block;
  vertical-align: top;
  margin-right: 24px;
}

.custom-report-title {
  margin: 0 0 4px;
  font-size: 18px;
  font-weight: 600;
  color: rgb(31, 41, 51);
}

.report-list-subtitle {
  color: #8c8c8c;
  font-size: 13px;
}

.report-list-actions {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.report-list-meta {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 12px;
}

.report-search {
  width: 220px;
}

.report-filter-row {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.group-filter {
  min-width: 140px;
}

.report-summary,
.muted {
  color: #8c8c8c;
  font-size: 13px;
}

.status-item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: #8c8c8c;
  font-size: 13px;
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  display: inline-block;
}

.status-dot.is-published {
  background: #52c41a;
}

.status-dot.is-draft {
  background: #d9d9d9;
}

.custom-report-name-link {
  color: #13c2c2;
}
</style>
