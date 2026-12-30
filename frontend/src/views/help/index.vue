<template>
<div :style="{height:height+&quot;px&quot;,width:width+&quot;px&quot;}">
  <iframe src="https://www.yuque.com/jiahangseng-qsywc/zzwr7r" width="100%" height="100%" frameborder="0" scrolling="yes">
  </iframe>
</div>
</template>

<script>import * as module_17 from "@/utils/modules/2877.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_4acf from "@/constants/modules/4acf.js";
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
    handleAnchorClick: function (param25, param26) {
      param25.preventDefault();
      document.getElementById(param26.href).scrollIntoView({
        block: "start",
        behavior: "smooth"
      });
    }
  }
};</script>
<style src="@/styles/chunks/chunk-4ff7b317.css"></style>
