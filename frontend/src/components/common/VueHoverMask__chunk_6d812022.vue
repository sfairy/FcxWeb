<template>
<div class="vue-hover-mask">
  <slot name="default"/>
  <span class="vue-hover-mask_action" @click="handleClick">
    <slot name="action"/>
  </span>
</div>
</template>

<script>import * as module_241 from "@/utils/modules/2877.js";
import * as __inline_3138 from "@/constants/modules/3138.js";
export default {
  name: "VueHoverMask",
  methods: {
    handleClick: function () {
      this.$emit("click");
    }
  }
};</script>
<style src="@/styles/chunks/chunk-6d812022.css"></style>
