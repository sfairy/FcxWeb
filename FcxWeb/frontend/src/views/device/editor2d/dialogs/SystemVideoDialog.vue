<template>
  <SystemImageDialog
    :open="open"
    media-type="video"
    :title="$t('editor.auto.selectSystemVideo')"
    @update:open="(v: boolean) => emit('update:open', v)"
    @select="(p: any) => emit('select', p)"
  />
</template>

<script setup lang="ts">
import SystemImageDialog from "./SystemImageDialog.vue";

defineOptions({ name: "SystemVideoDialog" });

defineProps<{ open?: boolean }>();
const emit = defineEmits<{
  (e: "update:open", v: boolean): void;
  (e: "select", payload: any): void;
}>();
</script>
