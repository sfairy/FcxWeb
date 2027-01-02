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

<style>
.icon-font {
  display: inline-block;
  width: 1em;
  height: 1em;
  vertical-align: -0.125em;
  fill: currentColor;
  overflow: hidden;
}
</style>
