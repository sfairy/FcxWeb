<template>
  <div class="auth-wrap">
    <form class="auth-card" @submit.prevent="submit">
      <h2>用户注册</h2>
      <label>用户名<input v-model="form.username" required autocomplete="username" /></label>
      <label>邮箱<input v-model="form.email" type="email" required autocomplete="email" /></label>
      <label>密码<input v-model="form.password" type="password" required minlength="8" autocomplete="new-password" /></label>
      <label>欢迎码<input v-model="form.welcomeCode" required autocomplete="off" /></label>
      <p class="hint">密码需 8-64 位，至少包含字母与数字，首尾不能有空白。</p>
      <p v-if="error" class="error">{{ error }}</p>
      <button type="submit" :disabled="loading">{{ loading ? '提交中...' : '注册' }}</button>
      <div class="links"><router-link to="/user/authentication/login">返回登录</router-link></div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { storeApi } from '../../../../api/store'

const router = useRouter()
const loading = ref(false)
const error = ref('')
const form = reactive({ username: '', email: '', password: '', welcomeCode: '' })

async function submit() {
  error.value = ''
  loading.value = true
  try {
    await storeApi.register(form)
    await router.push({ path: '/user/authentication/login' })
  } catch (e) {
    error.value = e instanceof Error ? e.message : '注册失败'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.auth-wrap { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 24px; }
.auth-card { width: 100%; max-width: 400px; background: #fff; border-radius: 12px; padding: 28px; display: flex; flex-direction: column; gap: 12px; box-shadow: 0 10px 30px rgba(0,0,0,.08); }
label { display: flex; flex-direction: column; gap: 6px; font-size: 13px; }
input { padding: 10px 12px; border: 1px solid #d9dbe1; border-radius: 8px; }
.hint { font-size: 12px; color: #6b7280; margin: 0; }
.error { color: #c0392b; font-size: 13px; margin: 0; }
button { padding: 10px; border: 0; border-radius: 8px; background: #2563eb; color: #fff; cursor: pointer; }
button:disabled { opacity: .6; }
.links { font-size: 13px; }
</style>
