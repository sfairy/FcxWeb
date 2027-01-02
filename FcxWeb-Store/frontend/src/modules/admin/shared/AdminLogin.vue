<template>
  <div class="auth-wrap">
    <div v-if="session.user && !adminStore.isAdminSession(session.user)" class="auth-card">
      <h2>无管理员权限</h2>
      <p class="hint">当前账号已登录，但不是启用的管理员，无法进入管理员后台。</p>
      <p class="hint">账号：{{ session.user.name }}</p>
      <div class="links">
        <router-link to="/user/dashboard/index">返回用户后台</router-link>
        <button type="button" class="secondary" @click="switchAccount">切换账号</button>
      </div>
    </div>
    <form v-else class="auth-card" @submit.prevent="submit">
      <h2>管理员后台登录</h2>
      <label>管理员账号<input v-model="name" required autocomplete="username" /></label>
      <label>密码<input v-model="password" type="password" required autocomplete="current-password" /></label>
      <p class="hint">仅启用的管理员账号可进入管理后台，登录后由服务端签发管理员会话 Cookie。</p>
      <p v-if="error" class="error">{{ error }}</p>
      <button type="submit" :disabled="loading">{{ loading ? '登录中...' : '登录管理后台' }}</button>
      <div class="links"><router-link to="/user/authentication/login">返回用户后台</router-link></div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useStoreSessionStore } from '../../storefront/model/session'
import { useAdminStore } from '../model/session'

const route = useRoute()
const router = useRouter()
const session = useStoreSessionStore()
const adminStore = useAdminStore()
const name = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

async function switchAccount() {
  await session.logout()
  adminStore.reset()
  error.value = ''
}

async function submit() {
  error.value = ''
  loading.value = true
  try {
    adminStore.reset()
    const user = await session.login(name.value, password.value)
    if (!adminStore.isAdminSession(user)) {
      await session.logout()
      error.value = '当前账号不是启用的管理员，无法进入管理员后台'
      return
    }
    const redirect = typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/admin')
      ? route.query.redirect
      : '/admin/overview'
    await router.replace(redirect)
  } catch (e) {
    error.value = e instanceof Error ? e.message : '登录失败'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.auth-wrap { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 24px; background: #0f172a; }
.auth-card { width: 100%; max-width: 380px; background: #fff; border-radius: 12px; padding: 28px; display: flex; flex-direction: column; gap: 12px; }
label { display: flex; flex-direction: column; gap: 6px; font-size: 13px; }
input { padding: 10px 12px; border: 1px solid #d9dbe1; border-radius: 8px; }
.hint { font-size: 12px; color: #6b7280; margin: 0; }
.error { color: #c0392b; font-size: 13px; margin: 0; }
button { padding: 10px; border: 0; border-radius: 8px; background: #0f172a; color: #fff; cursor: pointer; }
button:disabled { opacity: .6; }
button.secondary { background: #6b7280; padding: 6px 10px; font-size: 12px; }
.links { display: flex; align-items: center; justify-content: space-between; gap: 10px; font-size: 13px; }
</style>
