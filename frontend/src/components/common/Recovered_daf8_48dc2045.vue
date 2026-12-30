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

<script>import * as module_301 from "@/utils/modules/2877.js";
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
    onChange: function (param309) {
      this.$emit("change", param309.target.value);
    }
  }
};</script>
<style src="@/styles/chunks/chunk-48dc2045.css"></style>
