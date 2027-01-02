<template>
  <div class="auth-wrap">
    <form class="auth-card" @submit.prevent="submit">
      <h2>初始化管理员账号</h2>
      <p class="hint">系统尚未创建管理员。请填写初始化令牌并创建首个管理员账号。</p>
      <label>初始化令牌<input v-model="form.setupToken" type="password" required autocomplete="off" /></label>
      <label>管理员用户名<input v-model="form.username" required autocomplete="username" /></label>
      <label>邮箱<input v-model="form.email" type="email" required autocomplete="email" /></label>
      <label>密码<input v-model="form.password" type="password" required minlength="8" autocomplete="new-password" /></label>
      <p class="hint">密码需 8-64 位，至少包含字母与数字，首尾不能有空白。</p>
      <p v-if="error" class="error">{{ error }}</p>
      <button type="submit" :disabled="loading">{{ loading ? '提交中...' : '创建管理员' }}</button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { storeApi } from '../../../api/store'
import { useStoreSessionStore } from '../../storefront/model/session'
import { useAdminStore } from '../../admin/model/session'

const router = useRouter()
const session = useStoreSessionStore()
const admin = useAdminStore()
const loading = ref(false)
const error = ref('')
const form = reactive({ setupToken: '', username: '', email: '', password: '' })

async function submit() {
  error.value = ''
  loading.value = true
  try {
    const res = await storeApi.setupAdmin(form)
    session.setUser(res.user)
    admin.reset()
    await router.replace('/admin/overview')
  } catch (e) {
    error.value = e instanceof Error ? e.message : '初始化失败'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.auth-wrap { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 24px; }
.auth-card { width: 100%; max-width: 420px; background: #fff; border-radius: 12px; padding: 28px; display: flex; flex-direction: column; gap: 12px; box-shadow: 0 10px 30px rgba(0,0,0,.08); }
.auth-card label { display: flex; flex-direction: column; gap: 6px; font-size: 13px; }
.auth-card input { padding: 10px 12px; border: 1px solid #d9dbe1; border-radius: 8px; }
.hint { font-size: 12px; color: #6b7280; margin: 0; }
.error { color: #c0392b; font-size: 13px; margin: 0; }
button { padding: 10px; border: 0; border-radius: 8px; background: #2563eb; color: #fff; cursor: pointer; }
button:disabled { opacity: .6; }
</style>
