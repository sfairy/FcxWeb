<template>
  <section class="card">
    <h2>系统设置</h2>
    <form class="form" @submit.prevent="save">
      <label class="check">
        <input v-model="form.registrationOpen" type="checkbox" />
        开放用户注册
      </label>
      <label>注册欢迎码<input v-model="form.welcomeCode" required placeholder="开放注册时必填，留空将拒绝所有注册" /></label>
      <p class="hint">安全默认：关闭注册；开启注册后欢迎码为空仍会拒绝注册（fail-closed）。</p>
      <button type="submit">保存设置</button>
    </form>
    <p v-if="message" class="ok">{{ message }}</p>
    <p v-if="error" class="error">{{ error }}</p>
  </section>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { adminStoreApi } from '../../../api/admin'

const form = reactive({ registrationOpen: false, welcomeCode: '' })
const message = ref('')
const error = ref('')

async function load() {
  try {
    const res = await adminStoreApi.getSettings()
    form.registrationOpen = Boolean(res.registrationOpen)
    form.welcomeCode = res.welcomeCode || ''
  } catch (e) {
    error.value = e instanceof Error ? e.message : '加载失败'
  }
}

async function save() {
  message.value = ''
  error.value = ''
  try {
    const res = await adminStoreApi.updateSettings({ ...form })
    form.registrationOpen = Boolean(res.registrationOpen)
    form.welcomeCode = res.welcomeCode || ''
    message.value = '设置已保存'
  } catch (e) {
    error.value = e instanceof Error ? e.message : '保存失败'
  }
}

onMounted(load)
</script>

<style scoped>
.card { background: #fff; border-radius: 12px; padding: 24px; max-width: 520px; }
.form { display: flex; flex-direction: column; gap: 14px; }
label { display: flex; flex-direction: column; gap: 6px; font-size: 13px; }
.check { flex-direction: row; align-items: center; gap: 8px; }
input[type='text'], input:not([type]) { padding: 9px 10px; border: 1px solid #d9dbe1; border-radius: 8px; }
button { align-self: flex-start; padding: 9px 16px; border: 0; border-radius: 8px; background: #2563eb; color: #fff; cursor: pointer; }
.hint { font-size: 12px; color: #6b7280; margin: 0; }
.ok { color: #047857; } .error { color: #c0392b; }
</style>
