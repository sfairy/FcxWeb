<template>
  <div class="page-wrap">
    <div class="page-heading">
      <div>
        <h1>授权码管理</h1>
        <p>为 FcxWeb 机器码生成、编辑与管理授权码（AuthCode），可直接复制或下载 .dat 文件。</p>
      </div>
      <a-space>
        <a-button :loading="loading" @click="loadList">
          <template #icon><ReloadOutlined /></template>
          刷新
        </a-button>
        <a-button type="primary" @click="openAdd">
          <template #icon><PlusOutlined /></template>
          新增授权码
        </a-button>
      </a-space>
    </div>

    <div class="stat-cards">
      <div class="stat-card">
        <div class="stat-icon blue"><KeyOutlined /></div>
        <div>
          <div class="stat-label">已生成授权码</div>
          <div class="stat-value">{{ records.length }}</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon cyan"><SafetyCertificateOutlined /></div>
        <div>
          <div class="stat-label">账号授权码额度</div>
          <div class="stat-value">{{ authStore.user?.CodeCount ?? records.length }}</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon green"><CloudUploadOutlined /></div>
        <div>
          <div class="stat-label">OEM 授权发布次数</div>
          <div class="stat-value">{{ authStore.user?.LicenseCount ?? 0 }}</div>
        </div>
      </div>
    </div>

    <a-card :bordered="false" class="table-card">
      <a-table
        :columns="columns"
        :data-source="records"
        :loading="loading"
        :pagination="pagination"
        row-key="ID"
        size="middle"
        :scroll="{ x: 1180 }"
      >
        <template #emptyText>
          <a-empty description="暂无授权码，点击右上角“新增授权码”为机器码生成授权" />
        </template>
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'Code'">
            <div class="mono-cell">
              <span>{{ record.Code }}</span>
              <a-tooltip title="复制机器码">
                <a-button type="link" size="small" @click="handleCopy(record.Code)">
                  <CopyOutlined />
                </a-button>
              </a-tooltip>
            </div>
          </template>
          <template v-else-if="column.key === 'AuthCode'">
            <div class="authcode-cell">
              <span class="mono-ellipsis">{{ record.AuthCode }}</span>
              <a-tooltip title="复制授权码">
                <a-button type="link" size="small" @click="handleCopy(record.AuthCode)">
                  <CopyOutlined />
                </a-button>
              </a-tooltip>
              <a-tooltip title="下载 .dat">
                <a-button type="link" size="small" @click="handleDownload(record)">
                  <DownloadOutlined />
                </a-button>
              </a-tooltip>
            </div>
          </template>
          <template v-else-if="column.key === 'IsAuthLimit'">
            <a-tag :color="record.IsAuthLimit === 1 ? 'orange' : 'green'">
              {{ record.IsAuthLimit === 1 ? "限时授权" : "不限期" }}
            </a-tag>
          </template>
          <template v-else-if="column.key === 'AuthorizationDays'">
            {{ record.IsAuthLimit === 1 ? `${record.AuthorizationDays} 天` : "-" }}
          </template>
          <template v-else-if="column.key === 'UpdatedAt'">
            {{ formatDateTime(record.UpdatedAt || record.CreatedAt) }}
          </template>
          <template v-else-if="column.key === 'action'">
            <a-space>
              <a-button size="small" type="link" @click="openEdit(record)">
                <EditOutlined /> 编辑
              </a-button>
              <a-button danger size="small" type="link" @click="handleDelete(record)">
                <DeleteOutlined /> 删除
              </a-button>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <a-modal
      v-model:open="modalOpen"
      :confirm-loading="saving"
      :title="modalTitle"
      cancel-text="取消"
      destroy-on-close
      ok-text="保存"
      @cancel="closeModal"
      @ok="handleSave"
    >
      <a-form :model="form" layout="vertical">
        <a-form-item label="机器码" required>
          <a-input
            v-model:value="form.Code"
            placeholder="请输入 FcxWeb 授权页显示的 16 位机器码"
            size="large"
          />
        </a-form-item>
        <a-form-item label="项目名称">
          <a-input v-model:value="form.Project" placeholder="例如：FcxWeb" size="large" />
        </a-form-item>
        <a-form-item label="授权限制">
          <a-radio-group v-model:value="form.IsAuthLimit">
            <a-radio :value="0">不限期授权</a-radio>
            <a-radio :value="1">限时授权</a-radio>
          </a-radio-group>
        </a-form-item>
        <a-form-item v-if="form.IsAuthLimit === 1" label="授权天数" required>
          <a-input-number v-model:value="form.AuthorizationDays" :min="1" :max="36500" style="width: 100%" />
        </a-form-item>
        <a-alert
          v-if="editingId === null || form.IsAuthLimit === 1"
          :message="form.IsAuthLimit === 1 ? '授权码自创建时间起按天数计算到期时间' : '不限期授权不会过期，但仅对填写的机器码生效'"
          show-icon
          type="info"
        />
      </a-form>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from "vue";
import { message, Modal } from "ant-design-vue";
import {
  CloudUploadOutlined,
  CopyOutlined,
  DeleteOutlined,
  DownloadOutlined,
  EditOutlined,
  KeyOutlined,
  PlusOutlined,
  ReloadOutlined,
  SafetyCertificateOutlined
} from "@ant-design/icons-vue";
import {
  addSystemAuthCode,
  deleteSystemAuthCode,
  editSystemAuthCode,
  getSystemAuthCodes,
  getUserInfo
} from "@/api/store";
import type { AuthCodeItem } from "@/api/types";
import { useAuthStore } from "@/stores/auth";
import { copyText, formatDateTime } from "@/utils/clipboard";
import { errorMessage } from "@/utils/error";

const authStore = useAuthStore();
const records = ref<AuthCodeItem[]>([]);
const loading = ref(false);
const saving = ref(false);
const modalOpen = ref(false);
const editingId = ref<number | null>(null);

const form = reactive({
  Code: "",
  Project: "FcxWeb",
  IsAuthLimit: 0,
  AuthorizationDays: 365
});

const columns = [
  { title: "ID", dataIndex: "ID", key: "ID", width: 80 },
  { title: "机器码", dataIndex: "Code", key: "Code", width: 190 },
  { title: "项目", dataIndex: "Project", key: "Project", width: 130 },
  { title: "授权内容", dataIndex: "AuthCode", key: "AuthCode", width: 320 },
  { title: "限制类型", dataIndex: "IsAuthLimit", key: "IsAuthLimit", width: 110 },
  { title: "授权天数", dataIndex: "AuthorizationDays", key: "AuthorizationDays", width: 110 },
  { title: "更新时间", dataIndex: "UpdatedAt", key: "UpdatedAt", width: 180 },
  { title: "操作", key: "action", fixed: "right", width: 160 }
];

const pagination = computed(() => ({
  pageSize: 10,
  showSizeChanger: false,
  hideOnSinglePage: false,
  showTotal: (total: number): string => `共 ${total} 条`
}));

const modalTitle = computed(() => (editingId.value === null ? "新增授权码" : "编辑授权码"));

async function refreshUser(): Promise<void> {
  try {
    const response = await getUserInfo();
    if (response.code === 0 && response.data?.user) {
      authStore.setUser(response.data.user);
    }
  } catch {
    // 401 由拦截器统一处理
  }
}

async function loadList(): Promise<void> {
  loading.value = true;
  try {
    const response = await getSystemAuthCodes();
    if (response.code === 0) {
      const list = response.List ?? response.list ?? [];
      records.value = Array.isArray(list) ? list : [];
    } else {
      message.error(response.msg || "获取授权码列表失败");
    }
  } catch (error) {
    message.error(errorMessage(error, "获取授权码列表失败"));
  } finally {
    loading.value = false;
  }
}

function resetForm(): void {
  form.Code = "";
  form.Project = "FcxWeb";
  form.IsAuthLimit = 0;
  form.AuthorizationDays = 365;
}

function openAdd(): void {
  editingId.value = null;
  resetForm();
  modalOpen.value = true;
}

function openEdit(record: AuthCodeItem): void {
  editingId.value = record.ID;
  form.Code = record.Code || "";
  form.Project = record.Project || "FcxWeb";
  form.IsAuthLimit = record.IsAuthLimit === 1 ? 1 : 0;
  form.AuthorizationDays = Number(record.AuthorizationDays || 0) > 0 ? Number(record.AuthorizationDays) : 365;
  modalOpen.value = true;
}

function closeModal(): void {
  if (saving.value) return;
  modalOpen.value = false;
}

async function handleSave(): Promise<void> {
  const code = form.Code.trim();
  if (!code) {
    message.warning("请输入机器码");
    return;
  }
  if (form.IsAuthLimit === 1 && (!form.AuthorizationDays || Number(form.AuthorizationDays) < 1)) {
    message.warning("限时授权请输入大于 0 的授权天数");
    return;
  }
  const isAuthLimit = form.IsAuthLimit === 1 ? 1 : 0;
  const days = isAuthLimit === 1 ? Math.floor(Number(form.AuthorizationDays)) : 0;
  const project = form.Project.trim() || "FcxWeb";
  saving.value = true;
  try {
    let response;
    if (editingId.value === null) {
      response = await addSystemAuthCode({
        Code: code,
        Project: project,
        IsAuthLimit: isAuthLimit,
        AuthorizationDays: days
      });
    } else {
      response = await editSystemAuthCode({
        Id: editingId.value,
        Data: {
          Code: code,
          Project: project,
          IsAuthLimit: isAuthLimit,
          AuthorizationDays: days
        }
      });
    }
    if (response.code === 0) {
      message.success(editingId.value === null ? "授权码生成成功" : "授权码更新成功");
      modalOpen.value = false;
      await loadList();
      await refreshUser();
    } else {
      message.error(response.msg || "保存授权码失败");
    }
  } catch (error) {
    message.error(errorMessage(error, "保存授权码失败"));
  } finally {
    saving.value = false;
  }
}

function handleDelete(record: AuthCodeItem): void {
  Modal.confirm({
    title: "删除授权码",
    content: `确认删除机器码 ${record.Code} 的授权码吗？删除后不可恢复，已激活的客户端授权文件不受影响。`,
    okText: "删除",
    okType: "danger",
    cancelText: "取消",
    onOk: async () => {
      try {
        const response = await deleteSystemAuthCode(record.ID);
        if (response.code === 0) {
          message.success("授权码已删除");
          await loadList();
          await refreshUser();
        } else {
          message.error(response.msg || "删除授权码失败");
        }
      } catch (error) {
        message.error(errorMessage(error, "删除授权码失败"));
      }
    }
  });
}

async function handleCopy(text: string): Promise<void> {
  if (!text) return;
  const ok = await copyText(text);
  if (ok) {
    message.success("已复制到剪贴板");
  } else {
    message.error("复制失败，请手动选择文本复制");
  }
}

function handleDownload(record: AuthCodeItem): void {
  if (!record.AuthCode) {
    message.warning("授权内容为空");
    return;
  }
  const blob = new Blob([record.AuthCode], { type: "application/octet-stream" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const safeCode = (record.Code || "authorization").replace(/[^a-zA-Z0-9_-]/g, "_");
  link.href = url;
  link.download = `${safeCode}_${record.ID}.dat`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  message.success("授权文件已开始下载");
}

onMounted(async () => {
  await loadList();
  await refreshUser();
});
</script>
