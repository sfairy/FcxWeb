<template>
  <div class="store-layout">
    <header class="store-header">
      <div class="store-header-inner">
        <div class="brand" @click="router.push('/AuthCode')">
          <div class="brand-logo">F</div>
          <div class="brand-text">
            <strong>FcxWeb-Store</strong>
            <span>授权商店</span>
          </div>
        </div>
        <nav class="store-nav">
          <router-link class="nav-item" to="/AuthCode">授权码管理</router-link>
          <router-link class="nav-item" to="/Profile">个人中心</router-link>
        </nav>
        <div class="header-actions">
          <a-tag color="blue" class="user-tag">{{ authStore.displayName }}</a-tag>
          <a-button size="small" @click="handleLogout">退出登录</a-button>
        </div>
      </div>
    </header>
    <main class="store-main">
      <router-view />
    </main>
    <footer class="store-footer">
      <span>FcxWeb-Store 授权商店</span>
      <span class="footer-dot">·</span>
      <span>FcxWeb 授权码生成与 OEM 授权管理</span>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";
import { message } from "ant-design-vue";
import { useAuthStore } from "@/stores/auth";

const router = useRouter();
const authStore = useAuthStore();

function handleLogout(): void {
  authStore.logout();
  message.success("已退出登录");
  router.replace("/login");
}
</script>
