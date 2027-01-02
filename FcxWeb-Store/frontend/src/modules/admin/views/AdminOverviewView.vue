<template>
  <section>
    <h2>系统概览</h2>
    <p v-if="error" class="error">{{ error }}</p>
    <div v-if="data" class="cards">
      <div class="stat"><span>总账号数</span><strong>{{ data.users }}</strong></div>
      <div class="stat"><span>启用账号</span><strong>{{ data.activeUsers }}</strong></div>
      <div class="stat"><span>管理员</span><strong>{{ data.admins }}</strong></div>
      <div class="stat"><span>OEM 配置数</span><strong>{{ data.oemLicenses ?? 0 }}</strong></div>
      <div class="stat"><span>授权码</span><strong>{{ data.authCodes }}</strong></div>
      <div class="stat"><span>OEM 签发总量</span><strong>{{ data.licenseTotal ?? 0 }}</strong></div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { adminStoreApi, type OverviewData } from '../../../api/admin'

const data = ref<OverviewData | null>(null)
const error = ref('')

onMounted(async () => {
  try {
    data.value = await adminStoreApi.overview()
  } catch (e) {
    error.value = e instanceof Error ? e.message : '加载失败'
  }
})
</script>

<style scoped>
.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 14px; }
.stat { background: #fff; border-radius: 12px; padding: 18px; display: flex; flex-direction: column; gap: 8px; }
.stat span { font-size: 13px; color: #64748b; }
.stat strong { font-size: 28px; }
.error { color: #c0392b; }
</style>
