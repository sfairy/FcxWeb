<template>
<exception-page :style="'min-height: '.concat(minHeight)" home-route="/login" type="404">
</exception-page>
</template>

<script>import extendsHelper from "@babel/runtime/helpers/esm/extends";
import ExceptionPageComponent from "@/components/common/ExceptionPage.vue";
import * as vuexHelpers from "@/constants/modules/vuexHelpers.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
export default {
  name: "Exp404",
  components: {
    ExceptionPage: ExceptionPageComponent
  },
  computed: extendsHelper(extendsHelper({}, vuexHelpers.mapState("setting", ["pageMinHeight"])), {}, {
    minHeight: function () {
      return this.pageMinHeight ? this.pageMinHeight + "px" : "100vh";
    }
  })
};</script>
<style src="@/styles/chunks/chunk-59ad5f95.css"></style>
