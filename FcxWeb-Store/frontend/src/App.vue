<template>
  <router-view />
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { useAuthStore } from "@/stores/auth";
import { getUserInfo } from "@/api/store";
import { readToken } from "@/utils/storage";

const authStore = useAuthStore();

onMounted(async () => {
  if (!readToken()) return;
  try {
    const response = await getUserInfo();
    if (response.code === 0 && response.data?.user) {
      authStore.setUser(response.data.user);
    }
  } catch {
    // 未登录或网络异常由路由守卫与拦截器处理
  }
});
</script>
