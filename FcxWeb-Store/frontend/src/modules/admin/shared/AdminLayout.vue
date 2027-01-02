<template>
  <AdminLogin v-if="!adminReady" />
  <div v-else class="admin-shell">
    <aside class="sidebar">
      <div class="brand">FcxWeb 管理后台</div>
      <nav>
        <router-link to="/admin/overview">概览</router-link>
        <router-link to="/admin/accounts">账号管理</router-link>
        <router-link to="/admin/auth-codes">授权码</router-link>
        <router-link to="/admin/oem">OEM 授权</router-link>
        <router-link to="/admin/audits">审计日志</router-link>
        <router-link to="/admin/settings">系统设置</router-link>
      </nav>
      <router-link class="back" to="/user/dashboard/index">返回用户后台</router-link>
      <button class="logout" @click="logout">退出登录</button>
    </aside>
    <main class="content">
      <header class="topbar"><span>管理员：{{ session.user?.name }}</span></header>
      <component :is="currentView" />
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AdminLogin from './AdminLogin.vue'
import AdminOverviewView from '../views/AdminOverviewView.vue'
import AdminAccountsView from '../views/AdminAccountsView.vue'
import AdminAuthCodesView from '../views/AdminAuthCodesView.vue'
import AdminCompanyLicensesView from '../views/AdminCompanyLicensesView.vue'
import AdminAuditsView from '../views/AdminAuditsView.vue'
import AdminSettingsView from '../views/AdminSettingsView.vue'
import { useStoreSessionStore } from '../../storefront/model/session'
import { useAdminStore } from '../model/session'

const route = useRoute()
const router = useRouter()
const session = useStoreSessionStore()
const admin = useAdminStore()

const pageViews: Record<string, unknown> = {
  overview: AdminOverviewView,
  accounts: AdminAccountsView,
  'auth-codes': AdminAuthCodesView,
  oem: AdminCompanyLicensesView,
  audits: AdminAuditsView,
  settings: AdminSettingsView,
}

const currentPage = computed(() => String(route.params.page || 'overview'))
const currentView = computed(() => pageViews[currentPage.value] || AdminOverviewView)
const adminReady = computed(
  () => admin.isAdminSession(session.user) && (!admin.bootstrapped || admin.authorized),
)

watch(
  () => route.params.page,
  (page) => {
    if (page && !pageViews[String(page)]) {
      void router.replace('/admin/overview')
    }
  },
  { immediate: true },
)

watch(
  () => route.meta.requiresAdmin,
  () => {
    void admin.bootstrap()
  },
  { immediate: true },
)

async function logout() {
  await session.logout()
  admin.reset()
  await router.replace('/admin')
}
</script>

<style scoped>
.admin-shell { min-height: 100vh; display: flex; background: #f1f5f9; }
.sidebar { width: 220px; background: #0f172a; color: #fff; display: flex; flex-direction: column; padding: 20px 14px; gap: 12px; }
.brand { font-weight: 700; font-size: 17px; padding: 0 8px; }
nav { display: flex; flex-direction: column; gap: 4px; flex: 1; }
nav a, .back { color: #cbd5e1; text-decoration: none; padding: 9px 10px; border-radius: 8px; font-size: 14px; }
nav a.router-link-active { background: #2563eb; color: #fff; }
.logout { padding: 9px; border: 1px solid #334155; background: transparent; color: #f8fafc; border-radius: 8px; cursor: pointer; }
.content { flex: 1; padding: 24px; min-width: 0; }
.topbar { display: flex; justify-content: flex-end; margin-bottom: 16px; font-size: 14px; }
@media (max-width: 760px) { .admin-shell { flex-direction: column; } .sidebar { width: auto; } }
</style>
