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

<script>import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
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
    onChange: function (eventInfo) {
      this.$emit("change", eventInfo.target.value);
    }
  }
};</script>
<style src="@legacy-styles/chunks/chunk-e8e26c4a.css"></style>
