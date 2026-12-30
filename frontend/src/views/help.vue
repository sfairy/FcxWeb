<template>
<div :style="{height:height+'px',width:width+'px'}">
  <iframe src="https://www.yuque.com/jiahangseng-qsywc/zzwr7r" width="100%" height="100%" frameborder="0" scrolling="yes">
  </iframe>
</div>
</template>

<script>import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
export default {
  name: "help",
  data: function () {
    return {
      width: 1024,
      height: 768
    };
  },
  mounted: function () {
    this.width = window.innerWidth - 260;
    this.height = window.innerHeight;
  },
  methods: {
    handleAnchorClick: function (event, hrefValue) {
      event.preventDefault();
      document.getElementById(hrefValue.href).scrollIntoView({
        block: "start",
        behavior: "smooth"
      });
    }
  }
};</script>
<style src="@legacy-styles/chunks/chunk-4ff7b317.css"></style>
