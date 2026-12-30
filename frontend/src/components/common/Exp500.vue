<template>
<exception-page :style="'min-height: '.concat(minHeight)" home-route="/login" type="500">
</exception-page>
</template>

<script>import extendsHelper from "@babel/runtime/helpers/esm/extends";
import ExceptionPageComponent from "@/components/common/ExceptionPage.vue";
import * as vuexHelpers from "vuex";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
export default {
  name: "Exp500",
  components: {
    ExceptionPage: ExceptionPageComponent
  },
  computed: extendsHelper(extendsHelper({}, vuexHelpers.mapState("setting", ["pageMinHeight"])), {}, {
    minHeight: function () {
      return this.pageMinHeight ? this.pageMinHeight + "px" : "100vh";
    }
  })
};</script>
<style src="@legacy-styles/chunks/chunk-2c49214f.css"></style>
