<template>
  <div class="page-wrap">
    <div class="page-heading">
      <div>
        <h1>个人中心</h1>
        <p>查看账号信息，编辑 OEM 品牌配置，上传或替换 FcxWeb 使用的 license.lic 授权文件。</p>
      </div>
    </div>

    <a-card :bordered="false" class="profile-card" title="账号信息">
      <a-descriptions bordered :column="2" size="small">
        <a-descriptions-item label="用户名">{{ authStore.user?.name || "-" }}</a-descriptions-item>
        <a-descriptions-item label="邮箱">{{ authStore.user?.email || "-" }}</a-descriptions-item>
        <a-descriptions-item label="用户 UUID">
          <span class="mono-text">{{ authStore.user?.Uuid || "-" }}</span>
        </a-descriptions-item>
        <a-descriptions-item label="注册时间">{{ formatDateTime(authStore.user?.CreatedAt) }}</a-descriptions-item>
        <a-descriptions-item label="授权码额度">{{ authStore.user?.CodeCount ?? 0 }}</a-descriptions-item>
        <a-descriptions-item label="OEM 授权发布次数">{{ authStore.user?.LicenseCount ?? 0 }}</a-descriptions-item>
      </a-descriptions>
    </a-card>

    <a-card :bordered="false" class="profile-card" title="OEM 品牌与授权配置">
      <template #extra>
        <a-space wrap>
          <a-button :loading="loading" @click="loadLicense">
            <template #icon><ReloadOutlined /></template>
            刷新
          </a-button>
          <a-button :loading="uploading" @click="triggerUpload">
            <template #icon><UploadOutlined /></template>
            上传 .lic 替换
          </a-button>
          <a-tooltip title="下载当前生成的 license.lic">
            <a-button @click="downloadLicenseFile">
              <template #icon><DownloadOutlined /></template>
              下载 license.lic
            </a-button>
          </a-tooltip>
          <a-button :loading="saving" type="primary" @click="saveOem">
            <template #icon><SaveOutlined /></template>
            保存配置
          </a-button>
        </a-space>
      </template>
      <input ref="fileInput" accept=".lic" class="hidden-file-input" type="file" @change="handleFileChange" />
      <a-alert
        class="profile-alert"
        type="info"
        show-icon
        message="保存或上传后，FcxWeb 可通过 FCXWEB_LICENSE_SERVER_URL 自动拉取 /static/company/license.lic，也可在 FcxWeb 系统授权页手动上传该文件。"
      />
      <a-form :model="oem" layout="vertical">
        <a-row :gutter="16">
          <a-col :span="12" :xs="24">
            <a-form-item label="OEM 授权码 (AuthCode)">
              <a-input v-model:value="oem.AuthCode" placeholder="OEM 授权标识/授权码" />
            </a-form-item>
          </a-col>
          <a-col :span="12" :xs="24">
            <a-form-item label="授权密钥 (AuthSecretKey)">
              <a-input v-model:value="oem.AuthSecretKey" placeholder="OEM 授权密钥" />
            </a-form-item>
          </a-col>
          <a-col :span="12" :xs="24">
            <a-form-item label="系统名称 (systemName)">
              <a-input v-model:value="oem.systemName" placeholder="显示在登录页与系统标题" />
            </a-form-item>
          </a-col>
          <a-col :span="12" :xs="24">
            <a-form-item label="系统简称 / APP 名称 (SystemAPPName)">
              <a-input v-model:value="oem.SystemAPPName" placeholder="系统简称" />
            </a-form-item>
          </a-col>
          <a-col :span="12" :xs="24">
            <a-form-item label="系统网址 (systemUrl)">
              <a-input v-model:value="oem.systemUrl" placeholder="https://example.com" />
            </a-form-item>
          </a-col>
          <a-col :span="12" :xs="24">
            <a-form-item label="业务系统地址 (SystemDynamicUrl)">
              <a-input v-model:value="oem.SystemDynamicUrl" placeholder="动态业务地址" />
            </a-form-item>
          </a-col>
          <a-col :span="12" :xs="24">
            <a-form-item label="公司名称 (systemCompany)">
              <a-input v-model:value="oem.systemCompany" placeholder="OEM 公司名称" />
            </a-form-item>
          </a-col>
          <a-col :span="12" :xs="24">
            <a-form-item label="版权信息 (copyright)">
              <a-input v-model:value="oem.copyright" placeholder="版权声明" />
            </a-form-item>
          </a-col>
          <a-col :span="12" :xs="24">
            <a-form-item label="授权内容 (AuthSecretContent)">
              <a-textarea v-model:value="oem.AuthSecretContent" :rows="2" placeholder="OEM 授权说明内容" />
            </a-form-item>
          </a-col>
          <a-col :span="12" :xs="24">
            <a-form-item label="Logo 地址 (SystemLogo)">
              <a-input v-model:value="oem.SystemLogo" placeholder="https://... 或 /static/logo.png" />
            </a-form-item>
          </a-col>
          <a-col :span="12" :xs="24">
            <a-form-item label="登录背景图 (systemLoginBg)">
              <a-input v-model:value="oem.systemLoginBg" placeholder="登录页左侧背景图地址" />
            </a-form-item>
          </a-col>
          <a-col :span="12" :xs="24">
            <a-form-item label="系统背景图 (systemBg)">
              <a-input v-model:value="oem.systemBg" placeholder="登录页整体背景图地址" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-card>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from "vue";
import { message } from "ant-design-vue";
import { DownloadOutlined, ReloadOutlined, SaveOutlined, UploadOutlined } from "@ant-design/icons-vue";
import {
  getCompanyLicense,
  getUserInfo,
  saveCompanyLicense,
  uploadCompanyLicense
} from "@/api/store";
import { emptyOemLicense } from "@/api/types";
import type { OemLicense } from "@/api/types";
import { useAuthStore } from "@/stores/auth";
import { formatDateTime } from "@/utils/clipboard";
import { errorMessage } from "@/utils/error";

const authStore = useAuthStore();
const oem = reactive<OemLicense>(emptyOemLicense());
const loading = ref(false);
const saving = ref(false);
const uploading = ref(false);
const fileInput = ref<HTMLInputElement | null>(null);

async function refreshUser(): Promise<void> {
  try {
    const response = await getUserInfo();
    if (response.code === 0 && response.data?.user) {
      authStore.setUser(response.data.user);
    }
  } catch {
    // 忽略刷新失败
  }
}

async function loadLicense(): Promise<void> {
  loading.value = true;
  try {
    const response = await getCompanyLicense();
    if (response.code === 0) {
      const data = response.list ?? response.data;
      if (data) Object.assign(oem, data);
    } else {
      message.error(response.msg || "获取 OEM 授权配置失败");
    }
  } catch (error) {
    message.error(errorMessage(error, "获取 OEM 授权配置失败"));
  } finally {
    loading.value = false;
  }
}

async function saveOem(): Promise<void> {
  saving.value = true;
  try {
    const response = await saveCompanyLicense({ ...oem });
    if (response.code === 0) {
      message.success("OEM 品牌配置已保存");
      await loadLicense();
      await refreshUser();
    } else {
      message.error(response.msg || "保存 OEM 品牌配置失败");
    }
  } catch (error) {
    message.error(errorMessage(error, "保存 OEM 品牌配置失败"));
  } finally {
    saving.value = false;
  }
}

function triggerUpload(): void {
  fileInput.value?.click();
}

async function handleFileChange(event: Event): Promise<void> {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0];
  target.value = "";
  if (!file) return;
  if (!/\.lic$/i.test(file.name)) {
    message.error("仅支持上传 .lic 授权文件");
    return;
  }
  uploading.value = true;
  try {
    const response = await uploadCompanyLicense(file);
    const code = response.code ?? response.Code ?? -1;
    if (code === 0) {
      message.success("license.lic 上传成功，OEM 配置已更新");
      await loadLicense();
      await refreshUser();
    } else {
      message.error(response.msg || "license.lic 校验失败");
    }
  } catch (error) {
    message.error(errorMessage(error, "上传 license.lic 失败"));
  } finally {
    uploading.value = false;
  }
}

function downloadLicenseFile(): void {
  const link = document.createElement("a");
  link.href = "/static/company/license.lic";
  link.download = "license.lic";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

onMounted(async () => {
  await loadLicense();
  await refreshUser();
});
</script>
