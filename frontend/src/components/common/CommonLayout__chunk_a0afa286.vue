<template>
<div class="common-layout">
  <div class="content">
    <slot name="default"/>
  </div>
  <page-footer :link-list="footerLinks" :copyright="copyright">
  </page-footer>
</div>
</template>

<script>import * as module_134 from "@/constants/modules/5530.js";
import * as module_135 from "@/utils/modules/613e.js";
import * as module_136 from "@/constants/modules/2f62.js";
import * as module_138 from "@/utils/modules/2877.js";
import * as __inline_0bcd from "@/constants/modules/0bcd.js";
export default {
  name: "CommonLayout",
  components: {
    PageFooter: module_135.a
  },
  computed: module_134.a({}, module_136.e("setting", ["footerLinks", "copyright"]))
};</script>
<style src="@/styles/chunks/chunk-a0afa286.css"></style>
