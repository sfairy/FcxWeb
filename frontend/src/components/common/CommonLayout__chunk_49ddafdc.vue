<template>
<div class="common-layout">
  <div class="content">
    <slot name="default"/>
  </div>
  <page-footer :link-list="footerLinks" :copyright="copyright">
  </page-footer>
</div>
</template>

<script>import * as module_62 from "@/constants/modules/5530.js";
import * as module_63 from "@/utils/modules/613e.js";
import * as module_64 from "@/constants/modules/2f62.js";
import * as module_66 from "@/utils/modules/2877.js";
import * as __inline_0bcd from "@/constants/modules/0bcd.js";
export default {
  name: "CommonLayout",
  components: {
    PageFooter: module_63.a
  },
  computed: module_62.a({}, module_64.e("setting", ["footerLinks", "copyright"]))
};</script>
<style src="@/styles/chunks/chunk-49ddafdc.css"></style>
