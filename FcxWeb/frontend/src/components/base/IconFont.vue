<template>
  <svg class="icon-font" aria-hidden="true">
    <use :xlink:href="`#${type}`" />
  </svg>
</template>

<script setup lang="ts">
defineOptions({ name: "IconFont" });

defineProps<{
  type: string;
}>();
</script>

<style src="@/styles/components/iconfont.css"></style>
