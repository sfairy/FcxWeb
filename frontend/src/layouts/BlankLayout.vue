<template>
  <div class="blank-layout">
    <router-view />
  </div>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
export default defineLooseComponent({
  name: "BlankLayout"
});
</script>

<style>
.blank-layout {
  min-height: 100vh;
}
</style>
