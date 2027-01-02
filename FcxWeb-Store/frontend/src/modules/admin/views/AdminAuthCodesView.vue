<template>
  <section class="card">
    <div class="head">
      <div>
        <h2>授权码管理（管理员）</h2>
        <p class="hint">可跨用户筛选、代建、编辑与删除授权码，所有写操作均写入审计日志。</p>
      </div>
      <button type="button" class="secondary" :disabled="loading" @click="load">刷新</button>
    </div>

    <form class="create" @submit.prevent="create">
      <label>
        目标用户
        <select v-model="form.userUuid" required>
          <option value="" disabled>选择目标用户</option>
          <option v-for="u in accounts" :key="u.uuid" :value="u.uuid">{{ u.name }}（{{ u.email }}）</option>
        </select>
      </label>
      <label>
        机器码
        <input v-model="form.machineCode" placeholder="机器码" required />
      </label>
      <label>
        项目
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
        <input v-model.number="form.authorizationDays" type="number" min="1" max="36500" />
      </label>
      <button type="submit" :disabled="saving">代建授权码</button>
    </form>

    <div class="filters">
      <label>
        筛选用户
        <select v-model="filterUser" @change="load">
          <option value="">全部用户</option>
          <option v-for="u in accounts" :key="u.uuid" :value="u.uuid">{{ u.name }}（{{ u.uuid }}）</option>
        </select>
      </label>
    </div>

    <p v-if="error" class="error">{{ error }}</p>
    <p v-if="message" class="ok">{{ message }}</p>

    <div v-if="editing" class="editor">
      <h3>编辑授权码 #{{ editing.id }}</h3>
      <form class="edit-grid" @submit.prevent="saveEdit">
        <label>
          机器码
          <input v-model="editForm.machineCode" required />
        </label>
        <label>
          项目
          <input v-model="editForm.project" />
        </label>
        <label>
          授权限制
          <select v-model.number="editForm.isAuthLimit">
            <option :value="0">不限期授权</option>
            <option :value="1">限时授权</option>
          </select>
        </label>
        <label v-if="editForm.isAuthLimit === 1">
          授权天数
          <input v-model.number="editForm.authorizationDays" type="number" min="1" max="36500" required />
        </label>
        <div class="form-actions">
          <button type="submit" :disabled="saving">{{ saving ? '保存中...' : '保存' }}</button>
          <button type="button" class="secondary" :disabled="saving" @click="editing = null">关闭</button>
        </div>
      </form>
      <p class="tip">编辑会校验并沿用原授权码的创建时间，重新生成授权码。</p>
    </div>

    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>归属用户</th>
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
          <td>
            <div class="owner">
              <strong>{{ ownerName(item.userUuid) }}</strong>
              <span class="mono muted">{{ item.userUuid }}</span>
            </div>
          </td>
          <td class="mono">
            {{ item.code }}
            <button type="button" class="link" @click="copy(item.code)">复制</button>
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
            <button type="button" @click="edit(item)">编辑</button>
            <button type="button" class="danger" @click="remove(item.id)">删除</button>
          </td>
        </tr>
        <tr v-if="!items.length"><td colspan="9" class="empty">暂无授权码</td></tr>
      </tbody>
    </table>
  </section>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { adminStoreApi } from '../../../api/admin'
import type { AuthCodeRecord, StoreUser } from '../../../api/store'
import { copyText, downloadTextFile, formatDateTime } from '../../../utils/clipboard'

const items = ref<AuthCodeRecord[]>([])
const accounts = ref<StoreUser[]>([])
const filterUser = ref('')
const loading = ref(false)
const saving = ref(false)
const error = ref('')
const message = ref('')
const editing = ref<AuthCodeRecord | null>(null)
const form = reactive({
  userUuid: '',
  machineCode: '',
  project: 'FcxWeb',
  isAuthLimit: 0,
  authorizationDays: 365,
})
const editForm = reactive({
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

function ownerName(uuid?: string): string {
  if (!uuid) return '-'
  const found = accounts.value.find((u) => u.uuid === uuid)
  return found ? found.name || found.email || uuid : uuid
}

async function loadAccounts() {
  const res = await adminStoreApi.listAccounts({ page: 1, pageSize: 100 })
  accounts.value = res.items || []
}

async function load() {
  loading.value = true
  error.value = ''
  try {
    const res = await adminStoreApi.listAuthCodes(filterUser.value || undefined)
    items.value = res.items || []
  } catch (e) {
    flashError(e, '加载失败')
  } finally {
    loading.value = false
  }
}

function validateBinding(isAuthLimit: number, days: number): boolean {
  if (isAuthLimit === 1 && days < 1) {
    flashError('限时授权请输入大于 0 的授权天数', '限时授权请输入大于 0 的授权天数')
    return false
  }
  return true
}

async function create() {
  error.value = ''
  message.value = ''
  const isAuthLimit = form.isAuthLimit === 1 ? 1 : 0
  const days = isAuthLimit === 1 ? Math.floor(Number(form.authorizationDays) || 0) : 0
  if (!validateBinding(isAuthLimit, days)) return
  saving.value = true
  try {
    await adminStoreApi.createAuthCode({
      userUuid: form.userUuid,
      machineCode: form.machineCode.trim(),
      project: form.project.trim() || 'FcxWeb',
      isAuthLimit,
      authorizationDays: days,
    })
    form.machineCode = ''
    flashOk('授权码已代建并写入审计')
    await load()
  } catch (e) {
    flashError(e, '创建失败')
  } finally {
    saving.value = false
  }
}

function edit(item: AuthCodeRecord) {
  editing.value = item
  editForm.machineCode = item.code || ''
  editForm.project = item.project || 'FcxWeb'
  editForm.isAuthLimit = item.isAuthLimit === 1 ? 1 : 0
  editForm.authorizationDays = Number(item.authorizationDays || 0) > 0 ? Number(item.authorizationDays) : 365
  error.value = ''
  message.value = ''
}

async function saveEdit() {
  if (!editing.value) return
  const isAuthLimit = editForm.isAuthLimit === 1 ? 1 : 0
  const days = isAuthLimit === 1 ? Math.floor(Number(editForm.authorizationDays) || 0) : 0
  if (!validateBinding(isAuthLimit, days)) return
  saving.value = true
  try {
    await adminStoreApi.updateAuthCode(editing.value.id, {
      code: editForm.machineCode.trim(),
      project: editForm.project.trim() || 'FcxWeb',
      isAuthLimit,
      authorizationDays: days,
    })
    editing.value = null
    flashOk('授权码已更新')
    await load()
  } catch (e) {
    flashError(e, '更新失败')
  } finally {
    saving.value = false
  }
}

async function remove(id: number) {
  if (!window.confirm('确认删除该授权码？删除后不可恢复。')) return
  error.value = ''
  message.value = ''
  try {
    await adminStoreApi.deleteAuthCode(id)
    if (editing.value?.id === id) editing.value = null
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

onMounted(async () => {
  try {
    await loadAccounts()
  } catch {
    // 账号列表加载失败不影响授权码列表
  }
  await load()
})
</script>

<style scoped>
.card { background: #fff; border-radius: 12px; padding: 20px; }
.head { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; margin-bottom: 14px; }
h2 { margin: 0 0 6px; }
h3 { margin: 0 0 12px; font-size: 15px; }
.hint { margin: 0; color: #6b7280; font-size: 13px; }
.create { display: flex; gap: 10px; flex-wrap: wrap; align-items: flex-end; margin-bottom: 12px; }
.create label, .filters label, .edit-grid label { display: flex; flex-direction: column; gap: 5px; font-size: 12px; color: #4b5563; }
.filters { margin-bottom: 12px; }
input, select { padding: 8px 10px; border: 1px solid #d9dbe1; border-radius: 8px; background: #fff; font-size: 13px; }
button { padding: 8px 12px; border: 0; border-radius: 8px; background: #2563eb; color: #fff; cursor: pointer; font-size: 12px; }
button:disabled { opacity: 0.6; cursor: not-allowed; }
button.secondary { background: #6b7280; }
button.danger { background: #dc2626; }
button.link { padding: 2px 4px; background: transparent; color: #2563eb; font-size: 12px; }
.editor { border: 1px solid #e5e7eb; border-radius: 10px; padding: 16px; margin-bottom: 14px; background: #f9fafb; }
.edit-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)) auto; gap: 10px; align-items: end; }
.form-actions { display: flex; gap: 8px; }
.tip { margin: 10px 0 0; color: #6b7280; font-size: 12px; }
table { width: 100%; border-collapse: collapse; font-size: 13px; }
th, td { border-bottom: 1px solid #eef0f4; padding: 8px; text-align: left; vertical-align: top; }
.owner { display: flex; flex-direction: column; gap: 3px; }
.mono { font-family: ui-monospace, monospace; font-size: 12px; word-break: break-all; }
.muted { color: #6b7280; font-size: 11px; }
.authcode-cell { max-width: 340px; }
.authcode { display: inline-block; max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; vertical-align: bottom; color: #4b5563; }
.actions { display: flex; gap: 6px; white-space: nowrap; }
.tag { display: inline-block; padding: 2px 8px; border-radius: 999px; font-size: 12px; }
.tag.ok-tag { background: #dcfce7; color: #166534; }
.tag.warn { background: #ffedd5; color: #9a3412; }
.empty { text-align: center; color: #9ca3af; padding: 18px 8px; }
.ok { color: #047857; } .error { color: #c0392b; }
@media (max-width: 1100px) { .edit-grid { grid-template-columns: 1fr 1fr; } }
@media (max-width: 640px) { .edit-grid { grid-template-columns: 1fr; } }
</style>
