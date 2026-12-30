<template>
<div class="vue-hover-mask">
  <slot name="default"/>
  <span class="vue-hover-mask_action" @click="handleClick">
    <slot name="action"/>
  </span>
</div>
</template>

<script>import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
export default {
  name: "VueHoverMask",
  methods: {
    handleClick: function () {
      this.$emit("click");
    }
  }
};</script>
<style src="@legacy-styles/chunks/chunk-6d812022.css"></style>
