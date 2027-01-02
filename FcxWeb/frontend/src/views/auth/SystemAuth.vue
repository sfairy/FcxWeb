<template>
  <div class="view-system-auth">
    <a-card :bordered="false" :title="$t('SystemUpgrade.about')">
      <div class="auth-header">
        <a-avatar :size="64" :src="systemLogo || undefined" :style="systemLogo ? 'background-color:transparent;border-radius:0;overflow:visible' : ''">
          <template v-if="!systemLogo">{{ (systemName || 'F').slice(0, 1) }}</template>
        </a-avatar>
        <div class="auth-header-info">
          <h2>{{ systemName || "FcxWeb 组态监控软件" }}</h2>
          <p>{{ statusText }}</p>
        </div>
        <a-tag :color="licensed ? (expired ? 'orange' : 'green') : 'red'">
          {{ licensed ? (expired ? "已过期" : "已授权") : "未授权" }}
        </a-tag>
      </div>

      <div class="auth-grid">
        <div class="auth-item">
          <span class="auth-label">机器码</span>
          <span class="auth-value mono">{{ protectedId || "-" }}</span>
        </div>
        <div class="auth-item">
          <span class="auth-label">授权状态</span>
          <span class="auth-value">{{ statusText }}</span>
        </div>
        <div class="auth-item">
          <span class="auth-label">授权类型</span>
          <span class="auth-value">{{ licenseTypeText }}</span>
        </div>
        <div class="auth-item">
          <span class="auth-label">OEM 授权</span>
          <span class="auth-value">{{ isOem ? "已启用" : "未启用" }}</span>
        </div>
        <div class="auth-item">
          <span class="auth-label">授权时间</span>
          <span class="auth-value">{{ timeLimitText }}</span>
        </div>
        <div class="auth-item">
          <span class="auth-label">剩余时间</span>
          <span class="auth-value">{{ remainText }}</span>
        </div>
        <div class="auth-item">
          <span class="auth-label">公司名称</span>
          <span class="auth-value">{{ oemInfo.SystemCompany || "-" }}</span>
        </div>
        <div class="auth-item">
          <span class="auth-label">版权信息</span>
          <span class="auth-value">{{ oemInfo.copyright || copyright || "-" }}</span>
        </div>
        <div class="auth-item">
          <span class="auth-label">OEM 系统名称</span>
          <span class="auth-value">{{ oemInfo.SystemName || "-" }}</span>
        </div>
        <div class="auth-item">
          <span class="auth-label">系统网址</span>
          <span class="auth-value">{{ oemInfo.SystemUrl || "-" }}</span>
        </div>
      </div>

      <a-alert
        v-if="!licensed"
        class="u-margin-top-20px"
        type="warning"
        show-icon
        message="系统尚未授权或授权已过期"
        description="请先在登录页输入授权码完成激活，或前往 FcxWeb-Store 获取当前机器码对应的授权码。"
      />

      <a-card class="u-margin-top-20px" size="small" title="OEM 授权文件 (.lic)">
        <p class="upload-tip">上传由 FcxWeb-Store 生成或导出的 <code>license.lic</code> 文件，系统将自动校验 AES 授权内容并应用 OEM 品牌配置。</p>
        <div class="upload-actions">
          <a-upload
            accept=".lic"
            :action="uploadUrl"
            :beforeUpload="beforeUpload"
            :multiple="false"
            name="file"
            :showUploadList="false"
            @change="handleUploadChange"
          >
            <a-button :loading="uploading" type="primary">
              <AppIcon name="upload" />
              {{ $t('SystemUpgrade.AuthUpload') }}
            </a-button>
          </a-upload>
          <a-button @click="loadLicenseInfo">刷新授权状态</a-button>
          <a v-if="storeUrl" :href="storeUrl" class="store-link" rel="noopener noreferrer" target="_blank">
            前往 FcxWeb-Store 获取授权码 / 管理 OEM 授权
          </a>
        </div>
      </a-card>
    </a-card>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { message as __message } from "@/utils/feedback";
import * as LicenseApi from "@/api/services/LicenseApi";
import * as routes from "@/constants/Routes";
import { useSettingStore } from "@/stores/setting";
import type { AuthLicenseInfo } from "@/api/services/LicenseApi";
import type { DynamicValue } from "@/types/dynamic";

defineOptions({ name: "SystemAuth" });

const settingStore: DynamicValue = useSettingStore();
const licenseInfo = ref<DynamicValue>(null);
const uploading = ref(false);
const uploadUrl: string = routes.AUTHUPLOAD;
const storeUrl: string = LicenseApi.AUTH_STORE_URL;

const systemName = computed<string>(() => {
  const info: DynamicValue = licenseInfo.value;
  if (info && info.IsOEM && info.SystemName) return String(info.SystemName);
  return String(settingStore.systemName || "FcxWeb 组态监控软件");
});

const systemLogo = computed<string>(() => {
  const info: DynamicValue = licenseInfo.value;
  if (info && info.IsOEM && info.SystemLogo) return String(info.SystemLogo);
  return String(settingStore.SystemLogo || "");
});

const copyright = computed<string>(() => String(settingStore.copyright || ""));
const protectedId = computed<string>(() => {
  const info: DynamicValue = licenseInfo.value;
  return String((info && info.ProtectedID) || settingStore.ProtectedID || "");
});

const oemInfo = computed<DynamicValue>(() => {
  const info: DynamicValue = licenseInfo.value;
  if (!info || !info.IsOEM) return {};
  return {
    SystemCompany: info.SystemCompany || "",
    copyright: info.copyright || "",
    SystemName: info.SystemName || "",
    SystemUrl: info.SystemUrl || ""
  };
});

const licensed = computed<boolean>(() => Boolean(licenseInfo.value && licenseInfo.value.IsLicense));
const isOem = computed<boolean>(() => Boolean(licenseInfo.value && licenseInfo.value.IsOEM));
const expired = computed<boolean>(() => Boolean(licenseInfo.value && licenseInfo.value.IsAuthTimeLimit));
const isAuthLimit = computed<boolean>(() => Boolean(licenseInfo.value && licenseInfo.value.IsAuthLimit));
const isBatch = computed<boolean>(() => Boolean(licenseInfo.value && licenseInfo.value.IsBatch));

const remainText = computed<string>(() => {
  if (!licensed.value) return "-";
  const info: DynamicValue = licenseInfo.value || {};
  if (expired.value) return "已过期";
  if (!isAuthLimit.value) return "永久授权";
  const days: number = Number(info.AuthRemainingTimeDays || 0);
  const hours: number = Number(info.AuthRemainingTimeHours || 0);
  const minutes: number = Number(info.AuthRemainingTimeMinutes || 0);
  return `${days} 天 ${hours} 小时 ${minutes} 分钟`;
});

const timeLimitText = computed<string>(() => {
  if (!licensed.value) return "-";
  if (!isAuthLimit.value) return "不限时间";
  const info: DynamicValue = licenseInfo.value || {};
  if (info.AuthorizationDays) return `${info.AuthorizationDays} 天`;
  return "限时授权";
});

const licenseTypeText = computed<string>(() => {
  if (!licensed.value) return "未授权";
  if (isBatch.value) return "批量授权";
  return isAuthLimit.value ? "限时授权" : "永久授权";
});

const statusText = computed<string>(() => {
  if (!licensed.value) return "未授权";
  if (expired.value) return "授权已过期";
  if (isAuthLimit.value) return "授权有效（限时）";
  return "授权有效（永久）";
});

function applySetting(info: DynamicValue): void {
  if (!info) return;
  if (info.ProtectedID) settingStore.ProtectedID = String(info.ProtectedID);
  settingStore.IsOEM = Boolean(info.IsOEM);
  if (info.IsOEM) {
    if (info.SystemName) settingStore.systemName = String(info.SystemName);
    if (info.SystemLogo) settingStore.SystemLogo = String(info.SystemLogo);
    if (info.SystemLoginBg) settingStore.systemLoginBg = String(info.SystemLoginBg);
    if (info.SystemBg) settingStore.systemBg = String(info.SystemBg);
    if (info.copyright) settingStore.copyright = String(info.copyright);
    if (info.SystemCompany) settingStore.SystemCompany = String(info.SystemCompany);
    if (info.SystemUrl) settingStore.SystemUrl = String(info.SystemUrl);
  }
}

function loadLicenseInfo(): Promise<void> {
  return Promise.all([
    LicenseApi.getPhysicalIDCheck().catch(() => null),
    LicenseApi.getAuthLicenseInfo().catch(() => null)
  ]).then(([check, infoResponse]) => {
    const checkData: DynamicValue = check?.data;
    const info: DynamicValue = infoResponse?.data?.list;
    if (info) {
      licenseInfo.value = info as AuthLicenseInfo;
      applySetting(info);
    } else if (checkData) {
      licenseInfo.value = checkData;
      if (checkData.id || checkData.ProtectedID) {
        settingStore.ProtectedID = String(checkData.id || checkData.ProtectedID);
      }
    }
  });
}

function beforeUpload(file: File): boolean {
  if (!/\.lic$/i.test(file.name || "")) {
    __message.error("仅支持上传 .lic 授权文件");
    return false;
  }
  uploading.value = true;
  __message.loading({ content: "正在校验并上传 OEM 授权文件...", duration: 0 });
  return true;
}

function handleUploadChange(event: DynamicValue): void {
  const status: string = String(event?.file?.status || "");
  if (status === "uploading") return;
  uploading.value = false;
  __message.destroy();
  if (status !== "done") {
    if (status === "error") __message.error("授权文件上传失败，请检查文件或服务状态");
    return;
  }
  const response: DynamicValue = event?.file?.response;
  const code: number = Number(response?.Code ?? response?.code ?? -1);
  if (code === 0) {
    LicenseApi.invalidateLicenseCache();
    __message.success("OEM 授权文件上传成功，品牌配置已生效");
    loadLicenseInfo();
  } else if (code === -2) {
    __message.error("授权文件格式或解密校验失败");
  } else if (code === -3) {
    __message.error("授权文件内容不完整");
  } else if (code === -4) {
    __message.error("授权文件保存失败");
  } else {
    __message.error(String(response?.msg || response?.Message || "授权文件校验失败"));
  }
}

onMounted(() => {
  loadLicenseInfo();
});
</script>

<style scoped>
.view-system-auth {
  padding: 16px;
}

.auth-header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid #f0f0f0;
}

.auth-header-info {
  flex: 1;
  min-width: 0;
}

.auth-header-info h2 {
  margin: 0 0 4px;
  font-size: 20px;
  font-weight: 600;
  color: #1f2937;
}

.auth-header-info p {
  margin: 0;
  color: #6b7280;
  font-size: 13px;
}

.auth-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 12px;
  margin-top: 20px;
}

.auth-item {
  display: flex;
  gap: 12px;
  padding: 12px 14px;
  background: #fafafa;
  border: 1px solid #f0f0f0;
  border-radius: 6px;
}

.auth-label {
  flex: 0 0 96px;
  color: #6b7280;
  font-size: 13px;
}

.auth-value {
  flex: 1;
  min-width: 0;
  color: #1f2937;
  font-size: 13px;
  word-break: break-all;
}

.auth-value.mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  letter-spacing: 0.5px;
}

.upload-tip {
  margin: 0 0 12px;
  color: #6b7280;
}

.upload-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.store-link {
  color: #1677ff;
  margin-left: auto;
}
</style>
