<template>
  <section class="card">
    <div class="head">
      <div>
        <h2>授权码管理</h2>
        <p class="hint">为 FcxWeb 机器码生成、编辑与管理授权码，可直接复制或下载 .dat 文件。</p>
      </div>
      <div class="head-actions">
        <button type="button" class="secondary" :disabled="loading" @click="load">刷新</button>
        <button type="button" @click="openCreate">新增授权码</button>
      </div>
    </div>

    <p v-if="error" class="error">{{ error }}</p>
    <p v-if="message" class="ok">{{ message }}</p>

    <div v-if="showForm" class="editor">
      <h3>{{ editingId === null ? '新增授权码' : '编辑授权码' }}</h3>
      <form class="grid" @submit.prevent="submit">
        <label>
          机器码
          <input v-model="form.machineCode" required placeholder="请输入 FcxWeb 授权页显示的机器码" />
        </label>
        <label>
          项目名称
          <input v-model="form.project" placeholder="FcxWeb" />
        </label>
        <label>
          授权限制
          <select v-model.number="form.isAuthLimit">
            <option :value="0">不限期授权</option>
            <option :value="1">限时授权</option>
          </select>
        </label>
        <label v-if="form.isAuthLimit === 1">
          授权天数
          <input v-model.number="form.authorizationDays" type="number" min="1" max="36500" required />
        </label>
        <div class="form-actions">
          <button type="submit" :disabled="saving">{{ saving ? '保存中...' : '保存' }}</button>
          <button type="button" class="secondary" :disabled="saving" @click="closeForm">取消</button>
        </div>
      </form>
      <p class="tip">
        {{ form.isAuthLimit === 1 ? '限时授权自创建时间起按天数计算到期时间。' : '不限期授权不会过期，但仅对填写的机器码生效。' }}
      </p>
    </div>

    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>机器码</th>
          <th>项目</th>
          <th>限制类型</th>
          <th>授权天数</th>
          <th>授权码</th>
          <th>更新时间</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in items" :key="item.id">
          <td>{{ item.id }}</td>
          <td class="mono">
            {{ item.code }}
            <button type="button" class="link" title="复制机器码" @click="copy(item.code)">复制</button>
          </td>
          <td>{{ item.project }}</td>
          <td>
            <span class="tag" :class="item.isAuthLimit === 1 ? 'warn' : 'ok-tag'">
              {{ item.isAuthLimit === 1 ? '限时授权' : '不限期' }}
            </span>
          </td>
          <td>{{ item.isAuthLimit === 1 ? `${item.authorizationDays} 天` : '-' }}</td>
          <td class="authcode-cell">
            <span class="authcode mono" :title="item.authCode">{{ item.authCode }}</span>
            <button type="button" class="link" @click="copy(item.authCode)">复制</button>
            <button type="button" class="link" @click="download(item)">下载 .dat</button>
          </td>
          <td>{{ formatDateTime(item.updateTime || item.createTime) }}</td>
          <td class="actions">
            <button type="button" @click="openEdit(item)">编辑</button>
            <button type="button" class="danger" @click="remove(item.id)">删除</button>
          </td>
        </tr>
        <tr v-if="!items.length"><td colspan="8" class="empty">暂无授权码，点击“新增授权码”为机器码生成授权</td></tr>
      </tbody>
    </table>
  </section>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { storeApi, type AuthCodeRecord } from '../../../../api/store'
import { copyText, downloadTextFile, formatDateTime } from '../../../../utils/clipboard'

const items = ref<AuthCodeRecord[]>([])
const loading = ref(false)
const saving = ref(false)
const showForm = ref(false)
const editingId = ref<number | null>(null)
const error = ref('')
const message = ref('')
const form = reactive({
  machineCode: '',
  project: 'FcxWeb',
  isAuthLimit: 0,
  authorizationDays: 365,
})

function flashOk(text: string) {
  error.value = ''
  message.value = text
}

function flashError(e: unknown, fallback: string) {
  message.value = ''
  error.value = e instanceof Error ? e.message : fallback
}

async function load() {
  loading.value = true
  error.value = ''
  try {
    const res = await storeApi.listAuthCodes()
    items.value = res.items || []
  } catch (e) {
    flashError(e, '加载失败')
  } finally {
    loading.value = false
  }
}

function resetForm() {
  form.machineCode = ''
  form.project = 'FcxWeb'
  form.isAuthLimit = 0
  form.authorizationDays = 365
}

function openCreate() {
  editingId.value = null
  resetForm()
  showForm.value = true
  error.value = ''
  message.value = ''
}

function openEdit(item: AuthCodeRecord) {
  editingId.value = item.id
  form.machineCode = item.code || ''
  form.project = item.project || 'FcxWeb'
  form.isAuthLimit = item.isAuthLimit === 1 ? 1 : 0
  form.authorizationDays = Number(item.authorizationDays || 0) > 0 ? Number(item.authorizationDays) : 365
  showForm.value = true
  error.value = ''
  message.value = ''
}

function closeForm() {
  if (saving.value) return
  showForm.value = false
}

async function submit() {
  error.value = ''
  message.value = ''
  const machineCode = form.machineCode.trim()
  if (!machineCode) {
    flashError('请输入机器码', '请输入机器码')
    return
  }
  const isAuthLimit = form.isAuthLimit === 1 ? 1 : 0
  const days = isAuthLimit === 1 ? Math.floor(Number(form.authorizationDays) || 0) : 0
  if (isAuthLimit === 1 && days < 1) {
    flashError('限时授权请输入大于 0 的授权天数', '限时授权请输入大于 0 的授权天数')
    return
  }
  const payload = {
    machineCode,
    project: form.project.trim() || 'FcxWeb',
    isAuthLimit,
    authorizationDays: days,
  }
  saving.value = true
  try {
    if (editingId.value === null) {
      await storeApi.createAuthCode(payload)
      flashOk('授权码已生成')
    } else {
      await storeApi.updateAuthCode(editingId.value, payload)
      flashOk('授权码已更新')
    }
    showForm.value = false
    await load()
  } catch (e) {
    flashError(e, '保存失败')
  } finally {
    saving.value = false
  }
}

async function remove(id: number) {
  if (!window.confirm('确认删除该授权码？删除后不可恢复。')) return
  error.value = ''
  message.value = ''
  try {
    await storeApi.deleteAuthCode(id)
    flashOk('授权码已删除')
    await load()
  } catch (e) {
    flashError(e, '删除失败')
  }
}

async function copy(text: string) {
  if (!text) return
  const ok = await copyText(text)
  if (ok) flashOk('已复制到剪贴板')
  else flashError('复制失败，请手动选择文本复制', '复制失败')
}

async function download(item: AuthCodeRecord) {
  if (!item.authCode) {
    flashError('授权内容为空', '授权内容为空')
    return
  }
  const safeCode = String(item.code || 'authorization').replace(/[^a-zA-Z0-9_-]/g, '_')
  await downloadTextFile(`${safeCode}_${item.id}.dat`, item.authCode)
  flashOk('授权文件已开始下载')
}

onMounted(load)
</script>

<style scoped>
.card { background: #fff; border-radius: 12px; padding: 24px; }
.head { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; margin-bottom: 16px; }
h2 { margin: 0 0 6px; }
h3 { margin: 0 0 12px; font-size: 15px; }
.hint { margin: 0; color: #6b7280; font-size: 13px; }
.head-actions { display: flex; gap: 8px; flex-wrap: wrap; }
.grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)) auto; gap: 12px; align-items: end; }
.editor { border: 1px solid #e5e7eb; border-radius: 10px; padding: 16px; margin-bottom: 16px; background: #f9fafb; }
label { display: flex; flex-direction: column; gap: 6px; font-size: 13px; }
input, select { padding: 8px 10px; border: 1px solid #d9dbe1; border-radius: 8px; background: #fff; font-size: 13px; }
button { padding: 8px 13px; border: 0; border-radius: 8px; background: #2563eb; color: #fff; cursor: pointer; font-size: 13px; }
button:disabled { opacity: 0.6; cursor: not-allowed; }
button.secondary { background: #6b7280; }
button.danger { background: #dc2626; }
button.link { padding: 2px 4px; background: transparent; color: #2563eb; font-size: 12px; }
.form-actions { display: flex; gap: 8px; }
.tip { margin: 10px 0 0; color: #6b7280; font-size: 12px; }
table { width: 100%; border-collapse: collapse; font-size: 13px; }
th, td { border-bottom: 1px solid #eef0f4; padding: 8px; text-align: left; vertical-align: top; }
.mono { font-family: ui-monospace, monospace; font-size: 12px; word-break: break-all; }
.authcode-cell { max-width: 360px; }
.authcode { display: inline-block; max-width: 220px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; vertical-align: bottom; color: #4b5563; }
.actions { display: flex; gap: 6px; white-space: nowrap; }
.tag { display: inline-block; padding: 2px 8px; border-radius: 999px; font-size: 12px; }
.tag.ok-tag { background: #dcfce7; color: #166534; }
.tag.warn { background: #ffedd5; color: #9a3412; }
.empty { text-align: center; color: #9ca3af; padding: 18px 8px; }
.ok { color: #047857; } .error { color: #c0392b; }
@media (max-width: 1000px) { .grid { grid-template-columns: 1fr 1fr; } }
@media (max-width: 640px) { .grid { grid-template-columns: 1fr; } }
</style>
