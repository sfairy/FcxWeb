<template>
  <a-config-provider :theme="storeTheme">
    <router-view />
  </a-config-provider>
</template>

<script setup lang="ts">
import type { ThemeConfig } from 'ant-design-vue/es/config-provider/context'
import { useStoreSessionStore } from '@/modules/storefront/model/session'

const storeTheme: ThemeConfig = {
  token: {
    colorPrimary: '#2563eb',
    colorInfo: '#2563eb',
    colorError: '#dc2626',
    borderRadius: 10,
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif",
  },
}

// 确保未登录时拦截器清理本地会话状态（不在本地存储密码/token）。
useStoreSessionStore()
</script>
