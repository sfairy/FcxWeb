<template>
  <div class="luckysheet-panel">
    <div ref="sheet" class="luckysheet-panel__sheet" :style="{ height: height }"></div>
  </div>
</template>

<script>// Luckysheet 在线表格容器：window.luckysheet 由 public/index.html 全局引入。
export default {
  name: "LuckysheetPanel",
  props: {
    data: {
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
    data: {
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
      } catch (e) {/* ignore */}
    }
  },
  methods: {
    render() {
      if (!window.luckysheet || !window.luckysheet.create) return;
      const el = this.$refs.sheet;
      if (el && el.id !== this.containerId) el.id = this.containerId;
      const sheets = this.data && this.data.length ? this.data : [{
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
};</script>
<style scoped>
.luckysheet-panel { width: 100%; position: relative; }
.luckysheet-panel__sheet { position: relative; width: 100%; margin: 0 auto; }
</style>
