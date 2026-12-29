<template>
  <!-- 监控总览 —— 路由 dashboard（/dashboard）：看板模板选择 + amis 渲染 -->
  <div class="dash">
    <div class="dash__side">
      <ul class="dash__list">
        <li v-for="t in boards" :key="t.templateId"
            :class="['dash__item', { active: current && current.templateId === t.templateId }]"
            @click="pick(t)">
          <div class="dash__name">{{ t.templateName }}</div>
          <div class="dash__desc">{{ t.description }}</div>
        </li>
      </ul>
    </div>
    <div class="dash__main">
      <AmisPage v-if="current" :schema="current.schema" :data="boardData" />
    </div>
  </div>
</template>

<script>
import AmisPage from "@/components/AmisPage.vue"
// 看板模板（由 conf/skill/templates/*.json 经 analysis/gen_dashboard.py 生成）
import tplAlarm from "@/dashboard/tpl-alarm-center.json"
import tplEnergy from "@/dashboard/tpl-energy-analysis.json"
import tplEnv from "@/dashboard/tpl-env-monitor.json"
import tplFactory from "@/dashboard/tpl-factory-overview.json"
import tplFire from "@/dashboard/tpl-fire-safety.json"
import tplLogistics from "@/dashboard/tpl-logistics-monitor.json"
import tplOps from "@/dashboard/tpl-ops-cockpit.json"
import tplPower from "@/dashboard/tpl-power-load.json"
import tplProduction from "@/dashboard/tpl-production-board.json"
import tplWater from "@/dashboard/tpl-water-quality.json"

const BOARDS = [tplAlarm, tplEnergy, tplEnv, tplFactory, tplFire, tplLogistics, tplOps, tplPower, tplProduction, tplWater]

export default {
  name: "dashboard",
  components: { AmisPage },
  data() {
    return {
      boards: BOARDS,
      current: BOARDS[0],
      // 看板数据域：后端实时数据接入前的静态兜底
      boardData: {}
    }
  },
  methods: {
    pick(t) {
      this.current = t
    }
  }
}
</script>

<style scoped>
.dash {
  display: flex;
  height: 100%;
}
.dash__side {
  width: 240px;
  flex-shrink: 0;
  background: #fff;
  border-right: 1px solid #e4e7ed;
  overflow: auto;
}
.dash__list {
  list-style: none;
  margin: 0;
  padding: 0;
}
.dash__item {
  padding: 12px 16px;
  cursor: pointer;
  border-bottom: 1px solid #f0f2f5;
}
.dash__item.active {
  background: #ecf5ff;
  border-left: 3px solid #409eff;
}
.dash__name {
  font-size: 14px;
  font-weight: 600;
  color: #303133;
}
.dash__desc {
  margin-top: 4px;
  font-size: 12px;
  color: #909399;
}
.dash__main {
  flex: 1;
  overflow: auto;
}
</style>