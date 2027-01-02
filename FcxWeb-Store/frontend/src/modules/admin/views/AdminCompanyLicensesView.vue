<template>
  <section class="card">
    <div class="head">
      <div>
        <h2>OEM 管理（跨用户，全程审计）</h2>
        <p class="hint">列表覆盖全部账号；编辑保存或导入 license.lic 均会更新该账号专属的签名 license.lic 并写入审计日志（不再覆盖共享静态文件）。</p>
      </div>
      <div class="head-actions">
        <input v-model="search" class="search" placeholder="搜索用户名 / 邮箱 / 系统名称 / 公司" />
        <button type="button" class="secondary" :disabled="loading" @click="load">刷新</button>
      </div>
    </div>

    <p v-if="error" class="error">{{ error }}</p>
    <p v-if="message" class="ok">{{ message }}</p>

    <table>
      <thead>
        <tr>
          <th>用户</th>
          <th>系统名称</th>
          <th>公司</th>
          <th>应用名称</th>
          <th>license.lic 地址</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in filteredRows" :key="row.userUuid">
          <td>
            <div class="owner">
              <strong>{{ row.userName || '未知用户' }}</strong>
              <span v-if="row.userEmail" class="muted">{{ row.userEmail }}</span>
              <span class="mono muted">{{ row.userUuid }}</span>
              <span v-if="row.userIsAdmin" class="tag">管理员</span>
              <span v-if="row.userIsActive === false" class="tag warn">已停用</span>
            </div>
          </td>
          <td>{{ row.systemName || '-' }}</td>
          <td>{{ row.systemCompany || '-' }}</td>
          <td>{{ row.systemAPPName || '-' }}</td>
          <td>
            <div class="url-cell">
              <span class="mono url" :title="row.licenseUrl">{{ absoluteUrl(row.licenseUrl) || '-' }}</span>
              <div class="url-actions">
                <button type="button" class="link" :disabled="!row.licenseUrl" @click="copy(row.licenseUrl)">复制</button>
                <a v-if="row.licenseUrl" class="link" :href="row.licenseUrl" download="license.lic">下载</a>
              </div>
            </div>
          </td>
          <td class="actions">
            <button type="button" @click="loadOne(row)">编辑</button>
          </td>
        </tr>
        <tr v-if="!filteredRows.length"><td colspan="6" class="empty">暂无 OEM 配置</td></tr>
      </tbody>
    </table>

    <div v-if="editing" class="editor">
      <h3>编辑 {{ editing.name }} 的 OEM 配置</h3>
      <p class="meta">目标用户 UUID：<span class="mono">{{ editing.uuid }}</span></p>
      <p v-if="editingLicenseUrl" class="meta">
        当前 license.lic 地址：<span class="mono">{{ absoluteUrl(editingLicenseUrl) }}</span>
        <a class="link" :href="editingLicenseUrl" download="license.lic">下载 license.lic</a>
      </p>

      <form class="form" @submit.prevent="save">
        <h4>品牌与文案</h4>
        <div class="grid">
          <label>系统名称<input v-model="oem.systemName" required /></label>
          <label>公司<input v-model="oem.systemCompany" required /></label>
          <label>应用名称<input v-model="oem.systemAPPName" required /></label>
          <label>系统网址<input v-model="oem.systemUrl" placeholder="https://..." /></label>
          <label>动态网址<input v-model="oem.systemDynamicUrl" placeholder="https://..." /></label>
          <label class="wide">版权信息<textarea v-model="oem.copyright" rows="2" /></label>
        </div>

        <h4>品牌图片</h4>
        <div class="images">
          <div class="image-item">
            <span class="image-label">系统 Logo</span>
            <OemImageField v-model="oem.systemLogo" label="系统 Logo" variant="logo" empty-text="暂无 Logo" />
          </div>
          <div class="image-item">
            <span class="image-label">登录页背景</span>
            <OemImageField v-model="oem.systemLoginBg" label="登录页背景" variant="loginBg" empty-text="暂无登录背景" />
          </div>
          <div class="image-item">
            <span class="image-label">系统背景</span>
            <OemImageField v-model="oem.systemBg" label="系统背景" variant="systemBg" empty-text="暂无系统背景" />
          </div>
        </div>

        <div class="edit-actions">
          <button type="submit" :disabled="saving">{{ saving ? '保存中...' : '保存配置' }}</button>
          <label class="file-btn">
            导入 license.lic
            <input type="file" accept=".lic" @change="upload" />
          </label>
          <button type="button" class="secondary" :disabled="saving" @click="closeEditor">关闭</button>
        </div>
      </form>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import OemImageField from '../../../components/OemImageField.vue'
import { adminStoreApi, type AdminCompanyLicenseRow } from '../../../api/admin'
import { emptyCompanyLicense, type CompanyLicense } from '../../../api/store'
import { absoluteUrl, copyText } from '../../../utils/clipboard'

interface EditTarget {
  uuid: string
  name: string
  email: string
}

const rows = ref<AdminCompanyLicenseRow[]>([])
const search = ref('')
const loading = ref(false)
const saving = ref(false)
const editing = ref<EditTarget | null>(null)
const editingLicenseUrl = ref('')
const oem = ref<CompanyLicense>(emptyCompanyLicense())
const error = ref('')
const message = ref('')

const filteredRows = computed(() => {
  const keyword = search.value.trim().toLowerCase()
  if (!keyword) return rows.value
  return rows.value.filter((row) =>
    [row.userName, row.userEmail, row.userUuid, row.systemName, row.systemCompany, row.systemAPPName]
      .some((value) => String(value || '').toLowerCase().includes(keyword)),
  )
})

function flashOk(text: string) {
  error.value = ''
  message.value = text
}

function flashError(e: unknown, fallback: string) {
  message.value = ''
  error.value = e instanceof Error ? e.message : fallback
}

// OEM 配置不包含旧版授权参数字段（授权码/密钥/密文），保存时清空避免带入 license.lic。
const LEGACY_AUTH_FIELDS_CLEARED = { authCode: '', authSecretKey: '', authSecretContent: '' }

function applyPayload(res: { oem?: CompanyLicense; licenseUrl?: string }) {
  if (res.oem) oem.value = { ...emptyCompanyLicense(), ...res.oem, ...LEGACY_AUTH_FIELDS_CLEARED }
  if (res.licenseUrl !== undefined) editingLicenseUrl.value = res.licenseUrl || ''
}

async function load() {
  loading.value = true
  error.value = ''
  try {
    const res = await adminStoreApi.listCompanyLicenses()
    rows.value = res.items || []
  } catch (e) {
    flashError(e, '加载失败')
  } finally {
    loading.value = false
  }
}

async function loadOne(row: AdminCompanyLicenseRow) {
  error.value = ''
  message.value = ''
  try {
    const res = await adminStoreApi.getCompanyLicense(row.userUuid)
    oem.value = { ...emptyCompanyLicense(), ...(res.oem || {}), ...LEGACY_AUTH_FIELDS_CLEARED }
    editingLicenseUrl.value = res.licenseUrl || row.licenseUrl || ''
    editing.value = {
      uuid: row.userUuid,
      name: res.user?.name || row.userName || row.userUuid,
      email: res.user?.email || row.userEmail || '',
    }
  } catch (e) {
    flashError(e, '加载失败')
  }
}

function closeEditor() {
  if (saving.value) return
  editing.value = null
}

async function save() {
  if (!editing.value) return
  error.value = ''
  message.value = ''
  saving.value = true
  try {
    const res = await adminStoreApi.saveCompanyLicense(editing.value.uuid, oem.value)
    applyPayload(res)
    flashOk('已代用户保存 OEM 配置并写入审计')
    await load()
  } catch (e) {
    flashError(e, '保存失败')
  } finally {
    saving.value = false
  }
}

async function upload(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  input.value = ''
  if (!file || !editing.value) return
  error.value = ''
  message.value = ''
  try {
    const res = await adminStoreApi.uploadCompanyLicense(editing.value.uuid, file)
    applyPayload(res)
    flashOk('license.lic 已导入并写入审计')
    await load()
  } catch (e) {
    flashError(e, '导入失败')
  }
}

async function copy(text?: string) {
  if (!text) return
  const ok = await copyText(absoluteUrl(text))
  if (ok) flashOk('已复制到剪贴板')
  else flashError('复制失败，请手动选择文本复制', '复制失败')
}

onMounted(load)
</script>

<style scoped>
.card { background: #fff; border-radius: 12px; padding: 20px; }
.head { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; flex-wrap: wrap; margin-bottom: 14px; }
h2 { margin: 0 0 6px; }
h3 { margin: 0 0 8px; font-size: 15px; }
h4 { margin: 4px 0 0; font-size: 13px; color: #111827; }
.hint { margin: 0; color: #6b7280; font-size: 13px; }
.head-actions { display: flex; gap: 8px; flex-wrap: wrap; }
.search { padding: 8px 10px; border: 1px solid #d9dbe1; border-radius: 8px; width: 260px; font-size: 13px; }
table { width: 100%; border-collapse: collapse; font-size: 13px; }
th, td { border-bottom: 1px solid #eef0f4; padding: 8px; text-align: left; vertical-align: top; }
.owner { display: flex; flex-direction: column; gap: 3px; }
.mono { font-family: ui-monospace, monospace; font-size: 11px; word-break: break-all; }
.muted { color: #6b7280; font-size: 11px; }
.url-cell { display: flex; flex-direction: column; gap: 4px; max-width: 340px; }
.url { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.url-actions { display: flex; gap: 8px; }
.actions { display: flex; gap: 6px; flex-wrap: wrap; white-space: nowrap; }
button, .btn-link { padding: 8px 12px; border: 0; border-radius: 8px; background: #2563eb; color: #fff; cursor: pointer; font-size: 12px; text-decoration: none; }
button:disabled { opacity: 0.6; cursor: not-allowed; }
button.secondary { background: #6b7280; }
button.link, a.link { padding: 0; background: transparent; color: #2563eb; font-size: 12px; text-decoration: none; border: 0; cursor: pointer; display: inline; }
.editor { margin-top: 18px; border-top: 1px solid #eef0f4; padding-top: 16px; }
.meta { margin: 0 0 10px; color: #6b7280; font-size: 12px; }
.form { display: flex; flex-direction: column; gap: 12px; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
label { display: flex; flex-direction: column; gap: 5px; font-size: 13px; color: #374151; }
label.wide { grid-column: 1 / -1; }
input, textarea { padding: 8px 10px; border: 1px solid #d9dbe1; border-radius: 8px; font-size: 13px; font-family: inherit; }
textarea { resize: vertical; }
.images { display: grid; grid-template-columns: 1fr; gap: 12px; }
.image-item { border: 1px solid #eef0f4; border-radius: 10px; padding: 12px; }
.image-label { display: block; margin-bottom: 8px; font-size: 13px; color: #374151; }
.edit-actions { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
.file-btn { flex-direction: row; align-items: center; background: #f3f4f6; padding: 8px 12px; border-radius: 8px; cursor: pointer; }
.file-btn input { display: none; }
.tag { display: inline-block; align-self: flex-start; padding: 1px 7px; border-radius: 999px; background: #dbeafe; color: #1d4ed8; font-size: 11px; }
.tag.warn { background: #fee2e2; color: #b91c1c; }
.empty { text-align: center; color: #9ca3af; padding: 18px 8px; }
.ok { color: #047857; } .error { color: #c0392b; }
@media (max-width: 900px) { .grid { grid-template-columns: 1fr; } .search { width: 180px; } }
</style>
