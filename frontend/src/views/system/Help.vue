<template>
<div :style="{height:height+'px',width:width+'px'}">
  <iframe src="https://www.yuque.com/jiahangseng-qsywc/zzwr7r" width="100%" height="100%" frameborder="0" scrolling="yes">
  </iframe>
</div>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
export default defineLooseComponent({
  name: "help",
  data: function(this: any) {
    return {
      width: 1024,
      height: 768
    };
  },
  mounted: function(this: any) {
    this.width = window.innerWidth - 260;
    this.height = window.innerHeight;
  },
  methods: {
    handleAnchorClick: function(this: any, event?: any, hrefValue?: any) {
      event.preventDefault();
      document.getElementById(hrefValue.href)!.scrollIntoView({
        block: "start",
        behavior: "smooth"
      });
    }
  }
});
</script>
<style src="@/styles/views/system/Help.css"></style>
