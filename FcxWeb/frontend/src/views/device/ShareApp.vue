<template>
  <div class="fcxweb-pageview share-app-page">
    <div v-if="tokenError" class="share-app-error">{{ tokenError }}</div>
    <Display2DPreview v-else-if="uid && token" :uid="uid" :share-token="token" />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import Display2DPreview from "./Display2DPreview.vue";
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

defineOptions({ name: "ShareApp" });

const route = useRoute();
const uid = computed(() => String(route.params.uid || ""));
const token = computed(() => String(route.params.token || ""));
const tokenError = ref("");

function validateParams() {
  if (!uid.value || !token.value) {
    tokenError.value = t('editor.auto.invalidShareLink');
    return;
  }
  tokenError.value = "";
}

onMounted(validateParams);
watch(() => [route.params.uid, route.params.token], validateParams);
</script>

<style src="@/styles/views/device/ShareApp.css"></style>
