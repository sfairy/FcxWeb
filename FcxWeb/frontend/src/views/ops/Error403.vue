<template>

<exception-page class="view-error403" :style="{ '--exception-min-height': minHeight }" home-route="/login" type="403">
</exception-page>

</template>

<script setup lang="ts">
import { computed } from "vue";
import { useSettingStore } from "@/stores/setting";
import ExceptionPage from "@/components/common/ExceptionPage.vue";
defineOptions({ name: "Exp403" });
const settingStore = useSettingStore();
const minHeight = computed(() => (settingStore.pageMinHeight ? `${settingStore.pageMinHeight}px` : "100vh"));
</script>

<style src="@/styles/views/ops/Error403.css"></style>
