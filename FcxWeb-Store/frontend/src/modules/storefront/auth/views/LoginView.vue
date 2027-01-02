<template>
  <div class="auth-wrap">
    <form class="auth-card" @submit.prevent="submit">
      <h2>用户后台登录</h2>
      <label>用户名或邮箱<input v-model="name" required autocomplete="username" /></label>
      <label>密码<input v-model="password" type="password" required autocomplete="current-password" /></label>
      <p v-if="error" class="error">{{ error }}</p>
      <button type="submit" :disabled="loading">{{ loading ? '登录中...' : '登录' }}</button>
      <div class="links">
        <router-link to="/user/authentication/register">注册账号</router-link>
        <router-link to="/admin">管理员后台</router-link>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useStoreSessionStore } from '../../model/session'
import { useAdminStore } from '../../../admin/model/session'

const route = useRoute()
const router = useRouter()
const session = useStoreSessionStore()
const admin = useAdminStore()
const name = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

async function submit() {
  error.value = ''
  loading.value = true
  try {
    const user = await session.login(name.value, password.value)
    admin.reset()
    const fallback = user.mustChangePassword
      ? '/user/profile'
      : admin.isAdminSession(user)
        ? '/admin/overview'
        : '/user/dashboard/index'
    const redirect = typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/')
      ? route.query.redirect
      : fallback
    await router.replace(redirect)
  } catch (e) {
    error.value = e instanceof Error ? e.message : '登录失败'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.auth-wrap { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 24px; }
.auth-card { width: 100%; max-width: 380px; background: #fff; border-radius: 12px; padding: 28px; display: flex; flex-direction: column; gap: 12px; box-shadow: 0 10px 30px rgba(0,0,0,.08); }
label { display: flex; flex-direction: column; gap: 6px; font-size: 13px; }
input { padding: 10px 12px; border: 1px solid #d9dbe1; border-radius: 8px; }
.error { color: #c0392b; font-size: 13px; margin: 0; }
button { padding: 10px; border: 0; border-radius: 8px; background: #2563eb; color: #fff; cursor: pointer; }
button:disabled { opacity: .6; }
.links { display: flex; justify-content: space-between; font-size: 13px; }
</style>
