<template>
  <div class="auth-page">
    <div class="auth-card">
      <div class="auth-card-header">
        <div class="brand-logo large">F</div>
        <h1>FcxWeb-Store 授权商店</h1>
        <p>登录后管理 FcxWeb 授权码与 OEM 授权</p>
      </div>
      <a-alert v-if="errorText" class="auth-alert" type="error" show-icon :message="errorText" />
      <a-form :model="form" layout="vertical" @finish="handleLogin">
        <a-form-item
          label="用户名"
          name="name"
          :rules="[{ required: true, message: '请输入用户名', whitespace: true }]"
        >
          <a-input v-model:value="form.name" allow-clear autocomplete="username" placeholder="请输入用户名" size="large">
            <template #prefix><UserOutlined /></template>
          </a-input>
        </a-form-item>
        <a-form-item
          label="密码"
          name="password"
          :rules="[{ required: true, message: '请输入密码', whitespace: true }]"
        >
          <a-input-password
            v-model:value="form.password"
            autocomplete="current-password"
            placeholder="请输入密码"
            size="large"
          >
            <template #prefix><LockOutlined /></template>
          </a-input-password>
        </a-form-item>
        <a-button block :loading="loading" html-type="submit" size="large" type="primary">
          登录
        </a-button>
      </a-form>
      <div class="auth-footer">
        <span>还没有账号？</span>
        <router-link to="/register">立即注册</router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { message } from "ant-design-vue";
import { UserOutlined, LockOutlined } from "@ant-design/icons-vue";
import { login } from "@/api/store";
import { useAuthStore } from "@/stores/auth";
import { errorMessage } from "@/utils/error";

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();

const loading = ref(false);
const errorText = ref("");
const form = reactive({
  name: "",
  password: ""
});

async function handleLogin(): Promise<void> {
  if (loading.value) return;
  errorText.value = "";
  loading.value = true;
  try {
    const response = await login(form.name.trim(), form.password);
    if (response.code === 1000 && response.data?.token && response.data?.user) {
      authStore.setSession(response.data.token, response.data.user);
      message.success("登录成功");
      const redirect = typeof route.query.redirect === "string" && route.query.redirect.startsWith("/") ? route.query.redirect : "/AuthCode";
      await router.replace(redirect);
      return;
    }
    errorText.value = response.msg || "用户名或密码错误";
  } catch (error) {
    errorText.value = errorMessage(error, "登录失败，请检查网络或服务状态");
  } finally {
    loading.value = false;
  }
}
</script>
