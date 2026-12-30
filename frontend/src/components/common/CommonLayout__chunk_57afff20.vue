<template>
<div class="common-layout">
  <div class="content">
    <slot name="default"/>
  </div>
  <page-footer :link-list="footerLinks" :copyright="copyright">
  </page-footer>
</div>
</template>

<script>import * as module_148 from "@/constants/modules/5530.js";
import * as module_149 from "@/utils/modules/613e.js";
import * as module_150 from "@/constants/modules/2f62.js";
import * as module_152 from "@/utils/modules/2877.js";
import * as __inline_0bcd from "@/constants/modules/0bcd.js";
export default {
  name: "CommonLayout",
  components: {
    PageFooter: module_149.a
  },
  computed: module_148.a({}, module_150.e("setting", ["footerLinks", "copyright"]))
};</script>
<style src="@/styles/chunks/chunk-57afff20.css"></style>
