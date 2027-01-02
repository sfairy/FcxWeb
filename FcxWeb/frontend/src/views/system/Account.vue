<template>
  <div class="page-header-index-wide view-account">
    <a-card class="u-height-100pct" :bordered="false" :styles="{ body: { padding: '16px 0', height: '100%' } }">
      <div class="account-settings-info-main" :class="{ mobile: isMobile }">
        <div class="account-settings-info-left">
          <a-menu
            :class="['avatar-menu', 'menu-borderless']"
            :style="{ '--avatar-menu-width': isMobile ? '560px' : 'auto' }"
            :mode="isMobile ? 'horizontal' : 'inline'"
            :selectedKeys="selectedKeys"
            type="inner"
          >
            <a-menu-item key="/account/settings/basic" @click="onOpenChange('basic')">
              {{ $t('account.settings.menuMap.basic') }}
            </a-menu-item>
            <a-menu-item key="/account/settings/security" @click="onOpenChange('security')">
              {{ $t('account.settings.menuMap.security') }}
            </a-menu-item>
            <a-menu-item v-if="isAdmin" key="/account/settings/device" @click="onOpenChange('device')">
              设备安全
            </a-menu-item>
          </a-menu>
        </div>
        <div class="account-settings-info-right">
          <a-spin :spinning="loading">
            <div v-if="openKeys === 'basic'" class="account-basic-setting">
              <a-form ref="basicFormRef" :model="basicForm" layout="vertical">
                <a-row :gutter="16">
                  <a-col :xs="24" :md="16">
                    <a-form-item v-if="isAdmin" :label="$t('account.settings.basic.UserName')" name="UserName">
                      <a-input v-model:value="basicForm.UserName" :placeholder="$t('account.settings.basic.UserName-message')" />
                    </a-form-item>
                    <a-form-item :label="$t('account.settings.basic.name')" name="name">
                      <a-input v-model:value="basicForm.name" :placeholder="$t('account.settings.basic.name-message')" />
                    </a-form-item>
                    <a-form-item :label="$t('account.settings.basic.job')" name="job">
                      <a-input v-model:value="basicForm.job" :placeholder="$t('account.settings.basic.position-message')" />
                    </a-form-item>
                    <a-form-item :label="$t('account.settings.basic.phone')" name="phone">
                      <a-input v-model:value="basicForm.phone" :placeholder="$t('account.settings.basic.phone-message')" />
                    </a-form-item>
                    <a-form-item :label="$t('account.settings.basic.email')" name="email">
                      <a-input v-model:value="basicForm.email" :placeholder="$t('account.settings.basic.email-placeholder')" />
                    </a-form-item>
                    <a-form-item :label="$t('account.settings.basic.profile')" name="profile">
                      <a-textarea v-model:value="basicForm.profile" :rows="3" :placeholder="$t('account.settings.basic.profile-message')" />
                    </a-form-item>
                    <a-form-item>
                      <a-button type="primary" :loading="saving" @click="saveBasicInfo">
                        {{ $t('account.settings.basic.UpdateBasicInfo') }}
                      </a-button>
                    </a-form-item>
                  </a-col>
                </a-row>
              </a-form>
            </div>

            <div v-else-if="openKeys === 'security'" class="account-security-setting">
              <a-form ref="securityFormRef" :model="securityForm" layout="vertical">
                <a-form-item :label="$t('account.settings.security.oldPassword')" name="OldPassword" :rules="[{ required: true, message: $t('account.settings.security.oldPassword') }]">
                  <a-input-password v-model:value="securityForm.OldPassword" />
                </a-form-item>
                <a-form-item :label="$t('account.settings.security.newPassword')" name="NewPassword" :rules="passwordRules">
                  <a-input-password v-model:value="securityForm.NewPassword" />
                </a-form-item>
                <a-form-item :label="$t('account.settings.security.confirmPassword')" name="ConfirmPassword" :rules="confirmRules">
                  <a-input-password v-model:value="securityForm.ConfirmPassword" @blur="handleConfirmBlur" />
                </a-form-item>
                <a-form-item>
                  <a-button type="primary" :loading="savingPassword" @click="savePassword">
                    {{ $t('account.settings.security.save') || '保存' }}
                  </a-button>
                </a-form-item>
              </a-form>
            </div>

            <div v-else class="device-security" />
          </a-spin>
        </div>
      </div>
    </a-card>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { message } from "@/utils/feedback";
import { useAccountStore } from "@/stores/account";
import { usePermissionStore } from "@/stores/permission";
import { useI18nLocale } from "@/composables/useI18nLocale";
import * as userAuthApi from "@/api/services/UserAuthApi";
import * as request from "@/api/services/ViewApi";
import * as routes from "@/constants/Routes";
import * as passwordPolicy from "@/utils/modules/PasswordPolicy";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";

defineOptions({ name: "AccountSettings" });

const route = useRoute();
const router = useRouter();
const account = useAccountStore();
const permission = usePermissionStore();
const { t } = useI18nLocale();
const emit = defineEmits<{ UploadAvatarFinish: [path: string] }>();

const mode = ref("inline");
const page = ref<Record<string, DynamicValue>>({});
const openKeys = ref("basic");
const selectedKeys = ref<string[]>([]);
const isMobile = ref(false);
const loading = ref(false);
const saving = ref(false);
const savingPassword = ref(false);
const confirmDirty = ref(false);
const avatarPreview = ref("");
const option = reactive<DynamicValue>({ img: "", autoCrop: true, autoCropWidth: 180, autoCropHeight: 180, fixedBox: true });

const basicForm = reactive<Record<string, DynamicValue>>({
  UserName: "",
  name: "",
  job: "",
  phone: "",
  email: "",
  profile: ""
});
const securityForm = reactive<Record<string, DynamicValue>>({
  OldPassword: "",
  NewPassword: "",
  ConfirmPassword: ""
});

const user = computed<DynamicValue>(() => account.user || {});
const isAdmin = computed(() => user.value.Role === "Admin" || user.value.role === "Admin");
const basicFormRef = ref<DynamicValue>(null);
const securityFormRef = ref<DynamicValue>(null);

const passwordRules = [
  { required: true, message: t("account.settings.security.newPassword") },
  {
    validator: (_rule: DynamicValue, value: DynamicValue, callback: (error?: Error) => void) => {
      if (!value) return callback();
      if (!passwordPolicy.isValidStrongPassword(value)) return callback(new Error(t("account.settings.security.password-complexity")));
      if (confirmDirty.value && securityForm.ConfirmPassword) securityFormRef.value?.validateFields?.(["ConfirmPassword"], { force: true });
      return callback();
    }
  }
];
const confirmRules = [
  { required: true, message: t("account.settings.security.confirmPassword") },
  {
    validator: (_rule: DynamicValue, value: DynamicValue, callback: (error?: Error) => void) => {
      if (!value || value === securityForm.NewPassword) return callback();
      return callback(new Error(t("account.settings.security.PasswordNotSame")));
    }
  }
];

function onOpenChange(key: string) {
  openKeys.value = key;
}
function updateMenu() {
  const matched = router.currentRoute.value.matched;
  const last = matched[matched.length - 1];
  selectedKeys.value = last ? [last.path] : [];
}
function handleConfirmBlur(event: DynamicValue) {
  confirmDirty.value = confirmDirty.value || Boolean(event?.target?.value);
}
function loadUserInfo() {
  loading.value = true;
  userAuthApi.getUserInfo().then((response: DynamicValue) => {
    if (isSuccessCode(response?.data?.code)) {
      const info = response.data.info || {};
      option.img = info.avatar || "";
      avatarPreview.value = info.avatar || "";
      basicForm.UserName = info.Username || "";
      basicForm.name = info.name || "";
      basicForm.job = info.job || "";
      basicForm.phone = info.phone || "";
      basicForm.email = info.email || "";
      basicForm.profile = info.profile || "";
    }
  }).catch(() => {
    const info = user.value || {};
    basicForm.name = info.name || info.Username || "";
    basicForm.email = info.email || "";
    basicForm.phone = info.phone || "";
    avatarPreview.value = info.avatar || "";
  }).finally(() => { loading.value = false; });
}
function saveBasicInfo() {
  saving.value = true;
  const payload: DynamicValue = {
    Username: isAdmin.value ? basicForm.UserName : undefined,
    job: basicForm.job,
    name: basicForm.name,
    phone: basicForm.phone,
    profile: basicForm.profile,
    email: basicForm.email
  };
  userAuthApi.setUserInfo(payload).then((response: DynamicValue) => {
    if (isSuccessCode(response?.data?.code)) {
      if (response.data.token && response.data.expireAt) {
        request.setAuthToken({ token: response.data.token, expireAt: response.data.expireAt });
      }
      if (response.data.user) account.setUser({ ...(account.user || {}), ...response.data.user });
      message.success(t("account.settings.basic.UserUpdateSuccess"));
    } else {
      const code = response?.data?.code;
      message.error(code == 1001 ? t("account.settings.UserAdd.AddUserExist") : t("account.settings.basic.UserUpdateFailed"));
    }
  }).catch(() => message.error(t("account.settings.basic.UserUpdateFailed")))
    .finally(() => { saving.value = false; });
}
function savePassword() {
  securityFormRef.value?.validateFields?.().then(() => {
    savingPassword.value = true;
    const payload = {
      oldPassword: String(securityForm.OldPassword || ""),
      newPassword: String(securityForm.NewPassword || "")
    };
    userAuthApi.setUserPassword(payload).then((response: DynamicValue) => {
      if (isSuccessCode(response?.data?.code)) {
        message.success(t("account.settings.security.PasswordUpdateSuccess"));
        request.clearAuthTokens(request.authModes.BEARER);
        account.clear();
        permission.setMenus([]);
        securityForm.OldPassword = "";
        securityForm.NewPassword = "";
        securityForm.ConfirmPassword = "";
        router.replace("/login");
      } else {
        const msg = response?.data?.msg || t("account.settings.security.PasswordUpdateFailed");
        message.error(msg);
      }
    }).catch((error: DynamicValue) => message.error(error?.response?.data?.msg || t("account.settings.security.PasswordUpdateFailed")))
      .finally(() => { savingPassword.value = false; });
  }).catch(() => undefined);
}
function beforeUpload(file: DynamicValue) {
  const reader = new FileReader();
  reader.onload = () => {
    option.img = reader.result;
    avatarPreview.value = String(reader.result || "");
    uploadAvatar(new Blob([file], { type: file?.type || "image/png" }), file?.name || "avatar.png");
  };
  reader.readAsDataURL(file);
  return false;
}
function uploadAvatar(blob: Blob, fileName: string) {
  const formData = new FormData();
  formData.append("file", blob, fileName);
  request.request({
    url: routes.UPLOADUSERAVATAR,
    method: "post",
    data: formData,
    headers: { "Content-Type": "application/x-www-form-urlencoded" }
  }).then((response: DynamicValue) => {
    const data = response?.data;
    if (data?.code === 2002) {
      message.success(t("account.settings.basic.UploadAvatarSuccess"));
      emit("UploadAvatarFinish", data.path);
    } else {
      message.error(t("account.settings.basic.UploadAvatarFailed"));
    }
  }).catch(() => message.error(t("account.settings.basic.UploadAvatarFailed")));
}

onMounted(() => {
  updateMenu();
  if (route.query.tab === "security") openKeys.value = "security";
  loadUserInfo();
});

defineExpose({ mode, page, openKeys, selectedKeys, isMobile, user, isAdmin, onOpenChange, updateMenu });
</script>

<style src="@/styles/views/system/Account.css"></style>
