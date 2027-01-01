<template>
  <div class="auth-page">
    <div class="auth-card">
      <div class="auth-card-header">
        <div class="brand-logo large">F</div>
        <h1>注册 FcxWeb-Store 账号</h1>
        <p>填写账号信息与欢迎码完成注册</p>
      </div>
      <a-alert v-if="errorText" class="auth-alert" type="error" show-icon :message="errorText" />
      <a-form :model="form" layout="vertical" @finish="handleRegister">
        <a-form-item label="用户名" name="username" :rules="[{ required: true, message: '请输入用户名', whitespace: true }]">
          <a-input v-model:value="form.username" allow-clear placeholder="请输入用户名" size="large" />
        </a-form-item>
        <a-form-item label="密码" name="password" :rules="[{ required: true, message: '请输入密码', whitespace: true }]">
          <a-input-password v-model:value="form.password" placeholder="请输入密码" size="large" />
        </a-form-item>
        <a-form-item label="邮箱" name="email" :rules="[{ type: 'email', message: '请输入正确的邮箱地址' }]">
          <a-input v-model:value="form.email" allow-clear placeholder="请输入邮箱（可选）" size="large" />
        </a-form-item>
        <a-form-item label="欢迎码" name="WelcomeCode" :rules="[{ required: true, message: '请输入欢迎码', whitespace: true }]">
          <a-input v-model:value="form.WelcomeCode" allow-clear placeholder="请输入邀请/欢迎码" size="large" />
        </a-form-item>
        <a-button block :loading="loading" html-type="submit" size="large" type="primary">
          注册账号
        </a-button>
      </a-form>
      <div class="auth-footer">
        <span>已有账号？</span>
        <router-link to="/login">返回登录</router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { message } from "ant-design-vue";
import { register } from "@/api/store";
import { errorMessage } from "@/utils/error";

const router = useRouter();
const loading = ref(false);
const errorText = ref("");
const form = reactive({
  username: "",
  password: "",
  email: "",
  WelcomeCode: ""
});

async function handleRegister(): Promise<void> {
  if (loading.value) return;
  errorText.value = "";
  loading.value = true;
  try {
    const response = await register({
      username: form.username.trim(),
      password: form.password,
      email: form.email.trim(),
      WelcomeCode: form.WelcomeCode.trim()
    });
    if (response.code === 0) {
      message.success("注册成功，请登录");
      await router.replace("/login");
      return;
    }
    errorText.value = response.msg || "注册失败";
  } catch (error) {
    errorText.value = errorMessage(error, "注册失败，请稍后重试");
  } finally {
    loading.value = false;
  }
}
</script>
