<template>
  <div class="display-3d-preview-page">
    <div class="display-3d-stage">
      <a-empty :description="$t('displaySupport.sceneEmpty')" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { useRoute } from "vue-router";
import { message } from "@/utils/feedback";
import { translate } from "@/locales";

defineOptions({ name: "Display3DPreview" });

const route = useRoute();

onMounted(() => {
  document.title = `FcxWeb 组态监控软件 | ${(route.meta && (route.meta.title as string)) || "3D场景预览"}`;
  if (route.name === "3D组态登录" || route.meta?.name === "DisPlay3DLogin" || route.path.startsWith("/DisPlay3DLogin")) {
    message.warning(translate("readData.NotFindPage"));
  }
});
</script>

<style scoped>
.display-3d-preview-page {
  min-height: 640px;
  height: 100%;
  background: #fff;
}

.display-3d-stage {
  height: 100%;
  min-height: 640px;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
