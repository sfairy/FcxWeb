<template>
<div class="textarea-wrapper">
  <a-textarea>
  </a-textarea>
  <template v-if="showWordLimit">
    <span class="m-count">
      {{ textLength+"/" }}
      <template v-if="$attrs.maxLength">
        {{ $attrs.maxLength }}</template>
        <template v-else>
        </template>
      </span>
    </template>
    <template v-else>
    </template>
  </div>
</template>

<script>import * as module_261 from "@/utils/modules/2877.js";
import * as __inline_376d from "@/constants/modules/376d.js";
export default {
  props: {
    showWordLimit: {
      type: Boolean,
      default: false
    }
  },
  model: {
    prop: "value",
    event: "change"
  },
  computed: {
    textLength: function () {
      return (this.$attrs.value || "").length;
    }
  },
  methods: {
    onChange: function (param269) {
      this.$emit("change", param269.target.value);
    }
  }
};</script>
<style src="@/styles/chunks/chunk-363712c6.css"></style>
