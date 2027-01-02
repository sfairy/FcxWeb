<template>
  <section class="card">
    <h2>账号管理</h2>
    <form class="create" @submit.prevent="create">
      <input v-model="form.username" placeholder="用户名" required />
      <input v-model="form.email" type="email" placeholder="邮箱" required />
      <input v-model="form.password" type="password" placeholder="密码（8-64位，字母+数字）" required />
      <label class="check"><input v-model="form.isAdmin" type="checkbox" />管理员</label>
      <button type="submit">创建账号</button>
    </form>
    <div class="filters">
      <input v-model="search" placeholder="搜索用户名/邮箱" @keyup.enter="load" />
      <button type="button" @click="load">搜索</button>
    </div>
    <p v-if="error" class="error">{{ error }}</p>
    <p v-if="message" class="ok">{{ message }}</p>
    <table>
      <thead><tr><th>用户名</th><th>邮箱</th><th>角色</th><th>状态</th><th>操作</th></tr></thead>
      <tbody>
        <tr v-for="u in items" :key="u.uuid">
          <td>{{ u.name }}<span v-if="u.uuid === session.user?.uuid" class="self">（当前）</span></td>
          <td>{{ u.email }}</td>
          <td>{{ u.isAdmin ? '管理员' : '用户' }}</td>
          <td>{{ u.isActive ? '启用' : '停用' }}</td>
          <td class="actions">
            <button type="button" @click="toggleAdmin(u)">{{ u.isAdmin ? '降为用户' : '设为管理员' }}</button>
            <button type="button" @click="toggleActive(u)">{{ u.isActive ? '停用' : '启用' }}</button>
            <button type="button" @click="resetPwd(u)">重置密码</button>
            <button type="button" class="danger" @click="remove(u)">删除</button>
          </td>
        </tr>
      </tbody>
    </table>
    <p class="pager">共 {{ total }} 条，第 {{ page }} 页 <button :disabled="page <= 1" @click="changePage(-1)">上一页</button><button :disabled="page * pageSize >= total" @click="changePage(1)">下一页</button></p>
  </section>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { adminStoreApi } from '../../../api/admin'
import type { StoreUser } from '../../../api/store'
import { useStoreSessionStore } from '../../storefront/model/session'

const session = useStoreSessionStore()
const items = ref<StoreUser[]>([])
const total = ref(0)
const page = ref(1)
const pageSize = 20
const search = ref('')
const error = ref('')
const message = ref('')
const form = reactive({ username: '', email: '', password: '', isAdmin: false })

async function load() {
  error.value = ''
  try {
    const res = await adminStoreApi.listAccounts({ page: page.value, pageSize, search: search.value })
    items.value = res.items || []
    total.value = res.total || 0
  } catch (e) {
    error.value = e instanceof Error ? e.message : '加载失败'
  }
}

async function create() {
  error.value = ''
  try {
    await adminStoreApi.createAccount({ ...form })
    form.username = ''; form.email = ''; form.password = ''; form.isAdmin = false
    message.value = '账号已创建'
    await load()
  } catch (e) {
    error.value = e instanceof Error ? e.message : '创建失败'
  }
}

async function toggleAdmin(u: StoreUser) {
  try {
    await adminStoreApi.updateAccount(u.uuid, { isAdmin: !u.isAdmin })
    await load()
  } catch (e) {
    error.value = e instanceof Error ? e.message : '操作失败'
  }
}

async function toggleActive(u: StoreUser) {
  try {
    if (u.isActive) await adminStoreApi.deactivateAccount(u.uuid)
    else await adminStoreApi.activateAccount(u.uuid)
    await load()
  } catch (e) {
    error.value = e instanceof Error ? e.message : '操作失败'
  }
}

async function resetPwd(u: StoreUser) {
  const pwd = window.prompt(`为 ${u.name} 设置新密码（8-64位，含字母与数字）`)
  if (!pwd) return
  try {
    await adminStoreApi.resetPassword(u.uuid, pwd)
    message.value = '密码已重置，该账号会话已吊销'
  } catch (e) {
    error.value = e instanceof Error ? e.message : '重置失败'
  }
}

async function remove(u: StoreUser) {
  if (!window.confirm(`确认删除账号 ${u.name}？若名下有数据将尝试级联删除。`)) return
  try {
    await adminStoreApi.deleteAccount(u.uuid, true)
    message.value = '账号已删除'
    await load()
  } catch (e) {
    error.value = e instanceof Error ? e.message : '删除失败'
  }
}

async function changePage(delta: number) {
  page.value = Math.max(1, page.value + delta)
  await load()
}

onMounted(load)
</script>

<style scoped>
.card { background: #fff; border-radius: 12px; padding: 20px; }
.create { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 12px; }
.filters { display: flex; gap: 8px; margin-bottom: 12px; }
input { padding: 8px 10px; border: 1px solid #d9dbe1; border-radius: 8px; }
.check { display: flex; align-items: center; gap: 4px; font-size: 13px; }
button { padding: 7px 11px; border: 0; border-radius: 7px; background: #2563eb; color: #fff; cursor: pointer; font-size: 12px; }
button.danger { background: #dc2626; }
button:disabled { opacity: .5; }
table { width: 100%; border-collapse: collapse; font-size: 13px; }
th, td { border-bottom: 1px solid #eef0f4; padding: 8px; text-align: left; }
.actions { display: flex; gap: 5px; flex-wrap: wrap; }
.self { color: #2563eb; font-size: 11px; }
.pager { display: flex; align-items: center; gap: 8px; margin-top: 12px; font-size: 13px; }
.ok { color: #047857; } .error { color: #c0392b; }
</style>
