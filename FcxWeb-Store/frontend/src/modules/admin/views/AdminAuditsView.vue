<template>
  <section class="card">
    <h2>审计日志</h2>
    <div class="filters">
      <input v-model="filters.action" placeholder="动作，如 auth.login" />
      <input v-model="filters.actor" placeholder="操作者 UUID" />
      <input v-model="filters.target" placeholder="目标 UUID" />
      <button type="button" @click="reload">查询</button>
    </div>
    <p v-if="error" class="error">{{ error }}</p>
    <table>
      <thead><tr><th>时间</th><th>操作者</th><th>动作</th><th>目标</th><th>IP</th><th>详情</th></tr></thead>
      <tbody>
        <tr v-for="row in items" :key="row.id">
          <td>{{ row.created_at }}</td>
          <td class="mono">{{ row.actorUuid }}</td>
          <td>{{ row.action }}</td>
          <td class="mono">{{ row.targetUuid }}</td>
          <td>{{ row.ip }}</td>
          <td>{{ row.detail }}</td>
        </tr>
        <tr v-if="!items.length"><td colspan="6" class="empty">暂无审计日志</td></tr>
      </tbody>
    </table>
    <p class="pager">共 {{ total }} 条，第 {{ page }} 页
      <button :disabled="page <= 1" @click="go(-1)">上一页</button>
      <button :disabled="page * pageSize >= total" @click="go(1)">下一页</button>
    </p>
  </section>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { adminStoreApi, type AuditRecord } from '../../../api/admin'

const items = ref<AuditRecord[]>([])
const total = ref(0)
const page = ref(1)
const pageSize = 20
const error = ref('')
const filters = reactive({ action: '', actor: '', target: '' })

async function load() {
  error.value = ''
  try {
    const res = await adminStoreApi.listAudits({ page: page.value, pageSize, ...filters })
    items.value = res.items || []
    total.value = res.total || 0
  } catch (e) {
    error.value = e instanceof Error ? e.message : '加载失败'
  }
}

async function reload() {
  page.value = 1
  await load()
}

async function go(delta: number) {
  page.value = Math.max(1, page.value + delta)
  await load()
}

onMounted(load)
</script>

<style scoped>
.card { background: #fff; border-radius: 12px; padding: 20px; }
.filters { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 12px; }
input { padding: 8px 10px; border: 1px solid #d9dbe1; border-radius: 8px; }
button { padding: 7px 11px; border: 0; border-radius: 7px; background: #2563eb; color: #fff; cursor: pointer; font-size: 12px; }
button:disabled { opacity: .5; }
table { width: 100%; border-collapse: collapse; font-size: 12px; }
th, td { border-bottom: 1px solid #eef0f4; padding: 8px; text-align: left; vertical-align: top; }
.mono { font-family: ui-monospace, monospace; word-break: break-all; }
.pager { display: flex; align-items: center; gap: 8px; font-size: 13px; }
.empty { text-align: center; color: #9ca3af; }
.error { color: #c0392b; }
</style>
