<template>
<exception-page :style="&quot;min-height: &quot;.concat(minHeight)" home-route="/login" type="403">
</exception-page>
</template>

<script>import * as module_4 from "@/constants/modules/5530.js";
import * as module_5 from "@/constants/modules/comp_7832.js";
import * as module_6 from "@/constants/modules/2f62.js";
import * as module_8 from "@/utils/modules/2877.js";
import * as __inline_7832 from "@/constants/modules/7832.js";
export default {
  name: "Exp403",
  components: {
    ExceptionPage: module_5.a
  },
  computed: module_4.a(module_4.a({}, module_6.e("setting", ["pageMinHeight"])), {}, {
    minHeight: function () {
      return this.pageMinHeight ? this.pageMinHeight + "px" : "100vh";
    }
  })
};</script>
<style src="@/styles/chunks/chunk-51b25308.css"></style>
