<template>
  <div ref="chart" class="chart-panel" :style="{ height: height }"></div>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as echarts from "echarts";

// 通用 ECharts 图表容器：option 变更自动重绘，窗口尺寸变化自适应。
export default defineLooseComponent({
  name: "ChartPanel",
  props: {
    option: {
      type: Object,
      required: true
    },
    height: {
      type: String,
      default: "320px"
    }
  },
  data() {
    return {
      chart: null
    };
  },
  mounted() {
    this.chart = echarts.init(this.$refs.chart);
    this.render();
    window.addEventListener("resize", this.resize);
  },
  beforeDestroy() {
    window.removeEventListener("resize", this.resize);
    if (this.chart) {
      this.chart.dispose();
      this.chart = null;
    }
  },
  watch: {
    option: {
      deep: true,
      handler() {
        this.render();
      }
    }
  },
  methods: {
    render() {
      if (this.chart && this.option) this.chart.setOption(this.option, true);
    },
    resize() {
      if (this.chart) this.chart.resize();
    }
  }
});
</script>
<style scoped>
.chart-panel { width: 100%; min-height: 200px; }
</style>
