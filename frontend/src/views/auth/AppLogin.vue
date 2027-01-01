<template>
  <div class="app-login-redirect"></div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { useRouter } from "vue-router";

defineOptions({ name: "AppLogin" });

const router = useRouter();

onMounted(() => {
  router.replace("/login");
});
</script>

<style scoped>
.app-login-redirect {
  min-height: 100vh;
}
</style>
