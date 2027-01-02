<template>
  <section class="card">
    <h2>个人资料</h2>
    <p v-if="mustChange" class="warn">管理员已重置您的密码，请先修改密码后再使用用户后台其他功能。</p>
    <form v-if="!mustChange" class="form" @submit.prevent="saveProfile">
      <label>用户名<input v-model="profile.name" required /></label>
      <label>邮箱<input v-model="profile.email" type="email" required /></label>
      <button type="submit">保存资料</button>
    </form>
    <hr />
    <h3>修改密码</h3>
    <form class="form" @submit.prevent="changePassword">
      <label>原密码<input v-model="pwd.oldPassword" type="password" required autocomplete="current-password" /></label>
      <label>新密码<input v-model="pwd.newPassword" type="password" required minlength="8" autocomplete="new-password" /></label>
      <p class="hint">密码需 8-64 位，至少包含字母与数字，首尾不能有空白。</p>
      <button type="submit">修改密码</button>
    </form>
    <p v-if="message" class="ok">{{ message }}</p>
    <p v-if="error" class="error">{{ error }}</p>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { storeApi } from '../../../../api/store'
import { useStoreSessionStore } from '../../model/session'

const session = useStoreSessionStore()
const mustChange = computed(() => Boolean(session.user?.mustChangePassword))
const message = ref('')
const error = ref('')
const profile = reactive({ name: '', email: '' })
const pwd = reactive({ oldPassword: '', newPassword: '' })

onMounted(async () => {
  const user = session.user || (await session.refresh())
  if (user) {
    profile.name = user.name
    profile.email = user.email
  }
})

async function saveProfile() {
  error.value = ''
  message.value = ''
  try {
    const res = await storeApi.updateProfile(profile)
    session.setUser(res.user)
    message.value = '资料已更新'
  } catch (e) {
    error.value = e instanceof Error ? e.message : '更新失败'
  }
}

async function changePassword() {
  error.value = ''
  message.value = ''
  try {
    const res = await storeApi.changePassword(pwd.oldPassword, pwd.newPassword)
    session.setUser(res.user)
    pwd.oldPassword = ''
    pwd.newPassword = ''
    message.value = '密码修改成功，其他会话已吊销'
  } catch (e) {
    error.value = e instanceof Error ? e.message : '修改失败'
  }
}
</script>

<style scoped>
.card { background: #fff; border-radius: 12px; padding: 24px; max-width: 560px; }
.form { display: flex; flex-direction: column; gap: 12px; margin-bottom: 16px; }
label { display: flex; flex-direction: column; gap: 6px; font-size: 13px; }
input { padding: 10px 12px; border: 1px solid #d9dbe1; border-radius: 8px; }
button { align-self: flex-start; padding: 9px 18px; border: 0; border-radius: 8px; background: #2563eb; color: #fff; cursor: pointer; }
.hint { font-size: 12px; color: #6b7280; margin: 0; }
.ok { color: #047857; font-size: 13px; }
.error { color: #c0392b; font-size: 13px; }
.warn { color: #b45309; background: #fffbeb; border: 1px solid #fcd34d; padding: 10px 12px; border-radius: 8px; font-size: 13px; }
</style>
