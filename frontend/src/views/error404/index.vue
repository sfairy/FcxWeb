<template>
<exception-page :style="&quot;min-height: &quot;.concat(minHeight)" home-route="/login" type="404">
</exception-page>
</template>

<script>import * as module_22 from "@/constants/modules/5530.js";
import * as module_23 from "@/constants/modules/comp_7832.js";
import * as module_24 from "@/constants/modules/2f62.js";
import * as module_26 from "@/utils/modules/2877.js";
import * as __inline_7832 from "@/constants/modules/7832.js";
export default {
  name: "Exp404",
  components: {
    ExceptionPage: module_23.a
  },
  computed: module_22.a(module_22.a({}, module_24.e("setting", ["pageMinHeight"])), {}, {
    minHeight: function () {
      return this.pageMinHeight ? this.pageMinHeight + "px" : "100vh";
    }
  })
};</script>
<style src="@/styles/chunks/chunk-59ad5f95.css"></style>
