<template>
<div class="common-layout">
  <div class="content">
    <slot name="default"/>
  </div>
  <page-footer :link-list="footerLinks" :copyright="copyright">
  </page-footer>
</div>
</template>

<script>import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as pageFooter from "@/utils/modules/pageFooter.js";
import * as vuexHelpers from "vuex";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
export default {
  name: "CommonLayout",
  components: {
    PageFooter: pageFooter.PageFooter
  },
  computed: extendsHelper({}, vuexHelpers.mapState("setting", ["footerLinks", "copyright"]))
};</script>
<style src="@legacy-styles/chunks/chunk-a0afa286.css"></style>
