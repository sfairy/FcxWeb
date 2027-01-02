<template>
  <section class="card">
    <div class="head">
      <div>
        <h2>OEM 配置与许可证</h2>
        <p class="hint">配置品牌信息、授权参数与登录/系统背景图，保存后生成当前账号专属的签名 license.lic，下载地址按租户隔离。</p>
      </div>
    </div>

    <div class="license-bar">
      <div class="url-box">
        <span class="label">license.lic 下载地址</span>
        <span class="url mono">{{ fullLicenseUrl || '保存 OEM 配置后生成 license.lic' }}</span>
      </div>
      <div class="bar-actions">
        <button type="button" :disabled="!licenseUrl" @click="copyUrl">复制地址</button>
        <button v-if="licenseUrl" type="button" class="btn-link" @click="downloadLicense">下载 license.lic</button>
      </div>
    </div>
    <p v-if="message" class="ok">{{ message }}</p>
    <p v-if="error" class="error">{{ error }}</p>

    <form class="form" @submit.prevent="save">
      <h3>品牌与文案</h3>
      <div class="grid">
        <label>系统名称<input v-model="oem.systemName" required /></label>
        <label>公司名称<input v-model="oem.systemCompany" required /></label>
        <label>应用名称<input v-model="oem.systemAPPName" required /></label>
        <label>系统网址<input v-model="oem.systemUrl" placeholder="https://..." /></label>
        <label>动态网址<input v-model="oem.systemDynamicUrl" placeholder="https://..." /></label>
        <label class="wide">版权信息<textarea v-model="oem.copyright" rows="2" /></label>
      </div>

      <h3>品牌图片</h3>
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

      <div class="row">
        <button type="submit" :disabled="saving">{{ saving ? '保存中...' : '保存并生成 license.lic' }}</button>
        <label class="file-btn">
          导入 license.lic
          <input type="file" accept=".lic" @change="upload" />
        </label>
      </div>
    </form>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import OemImageField from '../../../../components/OemImageField.vue'
import { storeApi, emptyCompanyLicense, type CompanyLicense } from '../../../../api/store'
import { absoluteUrl, copyText } from '../../../../utils/clipboard'

const oem = ref<CompanyLicense>(emptyCompanyLicense())
const licenseUrl = ref('')
const saving = ref(false)
const message = ref('')
const error = ref('')

const fullLicenseUrl = computed(() => absoluteUrl(licenseUrl.value))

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
  if (res.licenseUrl !== undefined) licenseUrl.value = res.licenseUrl || ''
}

async function load() {
  error.value = ''
  try {
    applyPayload(await storeApi.getLicense())
  } catch (e) {
    flashError(e, '加载失败')
  }
}


async function downloadLicense() {
  message.value = ''
  error.value = ''
  try {
    const res = await fetch(licenseUrl.value, { credentials: 'include' })
    if (!res.ok) throw new Error('下载 license.lic 失败')
    const text = await res.text()
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'license.lic'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  } catch (e) {
    flashError(e, '下载失败')
  }
}

async function save() {
  message.value = ''
  error.value = ''
  saving.value = true
  try {
    applyPayload(await storeApi.saveLicense(oem.value))
    flashOk('OEM 配置已保存，当前账号 license.lic 已更新')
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
  if (!file) return
  error.value = ''
  message.value = ''
  try {
    const res = await storeApi.uploadLicense(file)
    applyPayload(res)
    flashOk('license.lic 已导入')
  } catch (e) {
    flashError(e, '导入失败')
  }
}

async function copyUrl() {
  if (!fullLicenseUrl.value) return
  const ok = await copyText(fullLicenseUrl.value)
  if (ok) flashOk('下载地址已复制')
  else flashError('复制失败，请手动选择文本复制', '复制失败')
}

onMounted(load)
</script>

<style scoped>
.card { background: #fff; border-radius: 12px; padding: 24px; max-width: 1000px; }
.head { margin-bottom: 14px; }
h2 { margin: 0 0 6px; }
h3 { margin: 0 0 12px; font-size: 15px; color: #111827; }
.hint { margin: 0; color: #6b7280; font-size: 13px; }
.license-bar { display: flex; gap: 12px; align-items: flex-end; justify-content: space-between; flex-wrap: wrap; padding: 12px; border-radius: 10px; background: #f3f4f6; margin-bottom: 10px; }
.url-box { display: flex; flex-direction: column; gap: 4px; min-width: 0; flex: 1; }
.url-box .label { font-size: 12px; color: #6b7280; }
.url { font-size: 12px; word-break: break-all; }
.bar-actions { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
.meta { margin: 0 0 14px; color: #6b7280; font-size: 12px; }
.form { display: flex; flex-direction: column; gap: 14px; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
label { display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #374151; }
label.wide { grid-column: 1 / -1; }
input, textarea { padding: 9px 10px; border: 1px solid #d9dbe1; border-radius: 8px; font-size: 13px; font-family: inherit; }
textarea { resize: vertical; }
button, .btn-link { padding: 9px 14px; border: 0; border-radius: 8px; background: #2563eb; color: #fff; cursor: pointer; font-size: 13px; text-decoration: none; display: inline-block; }
button:disabled { opacity: 0.6; cursor: not-allowed; }
button.secondary { background: #6b7280; }
.images { display: grid; grid-template-columns: 1fr; gap: 14px; }
.image-item { border: 1px solid #eef0f4; border-radius: 10px; padding: 12px; }
.image-label { display: block; margin-bottom: 8px; font-size: 13px; color: #374151; }
.row { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
.file-btn { flex-direction: row; align-items: center; background: #f3f4f6; padding: 9px 12px; border-radius: 8px; cursor: pointer; }
.file-btn input { display: none; }
.ok { color: #047857; } .error { color: #c0392b; }
.mono { font-family: ui-monospace, monospace; }
@media (max-width: 720px) { .grid { grid-template-columns: 1fr; } }
</style>
