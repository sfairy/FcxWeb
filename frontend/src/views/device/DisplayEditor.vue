<template>
  <div class="display-editor-page">
    <div class="display-editor-overview">
      <span class="display-editor-device-label">{{ $t("displaySupport.pc") }}</span>
      <span class="display-editor-device-count">0</span>
      <span class="display-editor-device-label">{{ $t("displaySupport.phone") }}</span>
      <span class="display-editor-device-count">0</span>
    </div>
    <Teleport to="body">
      <div class="display-editor-shell-fixed" aria-hidden="true">
        <div class="display-editor-toolbar display-editor-toolbar-top">
          <button type="button">{{ $t("displaySupport.base") }}31</button>
          <button type="button">{{ $t("displaySupport.video") }}5</button>
          <button type="button">{{ $t("displaySupport.loginElement") }}4</button>
          <button type="button">{{ $t("displaySupport.device") }}13</button>
          <button type="button">{{ $t("displaySupport.graphic") }}35</button>
          <button type="button">{{ $t("displaySupport.chart") }}21</button>
          <button type="button">{{ $t("displaySupport.barChart") }}9</button>
          <button type="button">{{ $t("displaySupport.lineChart") }}7</button>
          <button type="button">{{ $t("displaySupport.pieChart") }}3</button>
          <button type="button">{{ $t("displaySupport.scatterChart") }}3</button>
          <button type="button">{{ $t("displaySupport.gaugeChart") }}4</button>
          <button type="button">{{ $t("displaySupport.relationChart") }}7</button>
          <button type="button">{{ $t("displaySupport.historyCurve") }}8</button>
          <button type="button">{{ $t("displaySupport.map") }}4</button>
          <button type="button">{{ $t("displaySupport.arrow") }}54</button>
          <button type="button">{{ $t("displaySupport.electric") }}66</button>
          <button type="button">{{ $t("displaySupport.pipeline") }}161</button>
          <button type="button">{{ $t("displaySupport.hvac") }}181</button>
          <button type="button">{{ $t("displaySupport.motor") }}32</button>
          <button type="button">{{ $t("displaySupport.fan") }}45</button>
          <button type="button">{{ $t("displaySupport.pump") }}108</button>
          <button type="button">{{ $t("displaySupport.mixer") }}23</button>
          <button type="button">{{ $t("displaySupport.uploadGallery") }}</button>
          <button type="button">{{ $t("displaySupport.uploadWeb") }}</button>
        </div>
        <div class="display-editor-toolbar display-editor-toolbar-files">
          <input type="file" />
          <a-input-search v-model:value="keyword" :placeholder="$t('displaySupport.search')" />
          <input type="file" />
          <input type="file" />
        </div>
        <div class="display-editor-props">
          <div class="display-editor-tabs">
            <span class="ant-tabs-tab">{{ $t("displaySupport.pageAttr") }}</span>
          </div>
          <label>{{ $t("displaySupport.pageName") }}</label>
          <input type="text" />
          <label>{{ $t("displaySupport.pageBgColor") }}</label>
          <input type="color" />
          <label>{{ $t("displaySupport.pageBgImage") }}</label>
          <label>{{ $t("displaySupport.resolution") }}</label>
          <label>{{ $t("displaySupport.pageWidth") }}</label>
          <input type="number" />
          <label>{{ $t("displaySupport.pageHeight") }}</label>
          <input type="number" />
          <label>{{ $t("displaySupport.autoFit") }}</label>
          <label>{{ $t("displaySupport.dragZoom") }}</label>
          <label>{{ $t("displaySupport.enterAnimation") }}</label>
          <label>{{ $t("displaySupport.softKeyboard") }}</label>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

defineOptions({ name: "DisplayEditor" });

const keyword = ref("");
</script>

<style scoped>
.display-editor-page {
  min-height: 640px;
  height: calc(100vh - 109px);
  background: #fff;
}

.display-editor-overview {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  font-size: 14px;
  color: rgba(0, 0, 0, 0.85);
}

.display-editor-shell-fixed {
  position: fixed;
  left: 256px;
  top: 50px;
  right: 0;
  bottom: 0;
  pointer-events: none;
  opacity: 0;
  overflow: hidden;
  height: 1px;
}
</style>
