<template>
  <div class="store-shell">
    <aside class="sidebar">
      <div class="brand">FcxWeb Store</div>
      <nav>
        <router-link to="/user/dashboard/index">授权码管理</router-link>
        <router-link to="/user/oem">OEM 与许可证</router-link>
        <router-link to="/user/profile">个人资料</router-link>
        <router-link v-if="adminStore.isAdminSession(session.user)" to="/admin/overview">进入管理员后台</router-link>
      </nav>
      <button class="logout" @click="logout">退出登录</button>
    </aside>
    <main class="content">
      <header class="topbar">
        <span>{{ session.user?.name }}</span>
        <span v-if="session.user?.isAdmin && session.user?.isAdminSession" class="badge">管理员会话</span>
      </header>
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useStoreSessionStore } from '../model/session'
import { useAdminStore } from '../../admin/model/session'

const router = useRouter()
const session = useStoreSessionStore()
const adminStore = useAdminStore()

async function logout() {
  await session.logout()
  adminStore.reset()
  await router.replace('/user/authentication/login')
}
</script>

<style scoped>
.store-shell { min-height: 100vh; display: flex; background: #f5f6fa; }
.sidebar { width: 220px; background: #111827; color: #fff; display: flex; flex-direction: column; padding: 20px 14px; gap: 16px; }
.brand { font-weight: 700; font-size: 18px; padding: 0 8px; }
nav { display: flex; flex-direction: column; gap: 4px; flex: 1; }
nav a { color: #d1d5db; text-decoration: none; padding: 9px 10px; border-radius: 8px; font-size: 14px; }
nav a.router-link-active { background: #2563eb; color: #fff; }
.logout { padding: 9px; border: 1px solid #374151; background: transparent; color: #f3f4f6; border-radius: 8px; cursor: pointer; }
.content { flex: 1; padding: 24px; min-width: 0; }
.topbar { display: flex; align-items: center; gap: 10px; justify-content: flex-end; margin-bottom: 16px; font-size: 14px; }
.badge { background: #dbeafe; color: #1d4ed8; padding: 2px 8px; border-radius: 999px; font-size: 12px; }
@media (max-width: 760px) { .store-shell { flex-direction: column; } .sidebar { width: auto; } }
</style>
