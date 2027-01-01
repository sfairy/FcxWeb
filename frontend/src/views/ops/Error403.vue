<template>
<exception-page :style="'min-height: '.concat(minHeight)" home-route="/login" type="403">
</exception-page>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import ExceptionPageComponent from "@/components/common/ExceptionPage.vue";
import * as vuexHelpers from "vuex";
export default defineLooseComponent({
  name: "Exp403",
  components: {
    ExceptionPage: ExceptionPageComponent
  },
  computed: extendsHelper(extendsHelper({}, vuexHelpers.mapState("setting", ["pageMinHeight"])), {}, {
    minHeight: function(this: any) {
      return this.pageMinHeight ? this.pageMinHeight + "px" : "100vh";
    }
  })
});
</script>
<style src="@/styles/views/ops/Error403.css"></style>
