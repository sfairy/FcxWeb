<template>
  <div class="fcxweb-pageview share-app-page">
    <div v-if="tokenError" class="share-app-error">{{ tokenError }}</div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { message } from "@/utils/feedback";
import { translate } from "@/locales";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import type { DynamicRecord, DynamicValue } from "@/types/dynamic";

defineOptions({ name: "ShareApp" });

const route = useRoute();
const tokenError = ref("");

async function resolveShareApp() {
  const uid = String(route.params.uid || "");
  const token = String(route.params.token || "");
  if (!uid || !token) return;
  try {
    const response = (await displayModelApi.getDisplayModelLayerDataByToken({ muid: uid, token, pageType: 0 })) as DynamicRecord;
    const code = Number((response?.data as DynamicRecord)?.code ?? 0);
    if (code !== 0 && code !== -5) {
      const text = translate("displayConfig.Properties.NoToken");
      tokenError.value = text;
      document.title = text;
      message.warning(text);
      return;
    }
    if (code === -5) {
      const text = translate("displayConfig.Properties.NoAuth");
      tokenError.value = text;
      document.title = text;
      message.warning(text);
    }
  } catch {
    const text = translate("displayConfig.Properties.NoToken");
    tokenError.value = text;
    document.title = text;
    message.warning(text);
  }
}

onMounted(resolveShareApp);
watch(() => [route.params.uid, route.params.token], resolveShareApp);
</script>

<style scoped>
.share-app-page {
  min-height: 100vh;
  background: #fff;
}

.share-app-error {
  padding: 24px;
  font-size: 14px;
  color: rgba(0, 0, 0, 0.65);
}
</style>
