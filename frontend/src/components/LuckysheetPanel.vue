<template>
  <div class="luckysheet-panel">
    <div ref="sheet" class="luckysheet-panel__sheet" :style="{ height: height }"></div>
  </div>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
// Luckysheet 在线表格容器：window.luckysheet 由 public/index.html 全局引入。
export default defineLooseComponent({
  name: "LuckysheetPanel",
  props: {
    sheetData: {
      type: Array,
      default: () => []
    },
    title: {
      type: String,
      default: "Sheet1"
    },
    height: {
      type: String,
      default: "600px"
    },
    containerId: {
      type: String,
      default: "luckysheet"
    }
  },
  mounted() {
    this.render();
  },
  watch: {
    sheetData: {
      deep: true,
      handler() {
        this.render();
      }
    }
  },
  beforeDestroy() {
    if (window.luckysheet && window.luckysheet.destroy) {
      try {
        window.luckysheet.destroy();
      } catch (caughtError: any) {/* ignore */}
    }
  },
  methods: {
    render() {
      if (!window.luckysheet || !window.luckysheet.create) return;
      const elementNode = this.$refs.sheet;
      if (elementNode && elementNode.id !== this.containerId) elementNode.id = this.containerId;
      const sheets = this.sheetData && this.sheetData.length ? this.sheetData : [{
        name: this.title,
        celldata: [{
          r: 0,
          c: 0,
          v: {
            v: "",
            m: ""
          }
        }],
        status: 1
      }];
      window.luckysheet.create({
        container: this.containerId,
        lang: "zh",
        data: sheets,
        showinfobar: false,
        allowCopy: true,
        enableAddRow: false
      });
    }
  }
});
</script>
<style scoped>
.luckysheet-panel { width: 100%; position: relative; }
.luckysheet-panel__sheet { position: relative; width: 100%; margin: 0 auto; }
</style>
