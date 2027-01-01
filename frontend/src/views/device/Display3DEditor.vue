<template>
  <div class="display-3d-editor-page">
    <div class="display-3d-editor-categories">
      <span>{{ $t("displaySupport.base") }}</span>
      <span>{{ $t("displaySupport.video") }}</span>
      <span>{{ $t("displaySupport.loginElement") }}</span>
      <span>{{ $t("displaySupport.device") }}</span>
      <span>{{ $t("displaySupport.graphic") }}</span>
      <span>{{ $t("displaySupport.chart") }}</span>
      <span>{{ $t("displaySupport.historyCurve") }}</span>
      <span>{{ $t("displaySupport.map") }}</span>
      <span>{{ $t("displaySupport.arrow") }}</span>
      <span>{{ $t("displaySupport.electric") }}</span>
      <span>{{ $t("displaySupport.pipeline") }}</span>
      <span>{{ $t("displaySupport.hvac") }}</span>
      <span>{{ $t("displaySupport.motor") }}</span>
      <span>{{ $t("displaySupport.fan") }}</span>
      <span>{{ $t("displaySupport.pump") }}</span>
      <span>{{ $t("displaySupport.mixer") }}</span>
    </div>
    <Teleport to="body">
      <div class="display-3d-editor-shell-fixed" aria-hidden="true">
        <div class="display-3d-editor-toolbar">
          <button type="button">{{ $t("displaySupport.save") }}</button>
          <button type="button">{{ $t("displaySupport.import") }}</button>
          <button type="button">{{ $t("displaySupport.export") }}</button>
          <button type="button">{{ $t("displaySupport.loadModel") }}</button>
          <button type="button">{{ $t("displaySupport.undo") }}</button>
          <button type="button">{{ $t("displaySupport.redo") }}</button>
          <button type="button">{{ $t("displaySupport.copy") }}</button>
          <button type="button">{{ $t("displaySupport.focus") }}</button>
          <button type="button">{{ $t("displaySupport.delete") }}</button>
          <button type="button">{{ $t("displaySupport.select") }}</button>
          <button type="button">{{ $t("displaySupport.move") }}</button>
          <button type="button">{{ $t("displaySupport.rotate") }}</button>
          <button type="button">{{ $t("displaySupport.scale") }}</button>
          <button type="button">{{ $t("displaySupport.sceneSettings") }}</button>
          <button type="button">{{ $t("displaySupport.lightSettings") }}</button>
          <button type="button">{{ $t("displaySupport.check") }}</button>
          <button type="button">{{ $t("displaySupport.advanced") }}</button>
          <button type="button">{{ $t("displaySupport.template") }}</button>
          <button type="button">{{ $t("displaySupport.preview") }}</button>
          <button type="button">{{ $t("displaySupport.add") }}</button>
          <button type="button">{{ $t("displaySupport.newLoginPage") }}</button>
          <button type="button">{{ $t("displaySupport.rename") }}</button>
          <button type="button">{{ $t("displaySupport.copy") }}</button>
          <button type="button">{{ $t("displaySupport.setHome") }}</button>
          <button type="button">{{ $t("displaySupport.delete") }}</button>
          <button type="button">{{ $t("displaySupport.perspective") }}</button>
          <button type="button">{{ $t("displaySupport.topView") }}</button>
          <button type="button">{{ $t("displaySupport.frontView") }}</button>
          <button type="button">{{ $t("displaySupport.sideView") }}</button>
          <button type="button">{{ $t("displaySupport.focusObject") }}</button>
          <button type="button">{{ $t("displaySupport.panorama") }}</button>
        </div>
        <div class="display-3d-editor-search">
          <input type="file" />
          <a-input v-model:value="keyword3d" :placeholder="$t('displaySupport.search3D')" />
          <a-input v-model:value="keyword2d" :placeholder="$t('displaySupport.search2D')" />
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

defineOptions({ name: "Display3DEditor" });

const keyword3d = ref("");
const keyword2d = ref("");
</script>

<style scoped>
.display-3d-editor-page {
  min-height: 640px;
  height: calc(100vh - 109px);
  background: #fff;
}

.display-3d-editor-categories {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 8px 12px;
  font-size: 14px;
  color: rgba(0, 0, 0, 0.85);
}

.display-3d-editor-shell-fixed {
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
