<template>
  <a-layout class="project-shell beauty-scroll">
    <project-header />
    <a-layout-content class="project-shell-content">
      <div class="project-shell-inner">
        <slot name="default" />
      </div>
    </a-layout-content>
    <a-layout-footer class="project-shell-footer">
      <page-footer :link-list="footerLinks" :copyright="copyright" :version="systemVersion" />
    </a-layout-footer>
  </a-layout>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useSettingStore } from "@/stores/setting";
import ProjectHeader from "./ProjectHeader.vue";
import PageFooter from "@/utils/modules/PageFooter";
import type { DynamicValue } from "@/types/dynamic";

defineOptions({ name: "ProjectLayout" });

const setting = useSettingStore();
const footerLinks = computed<DynamicValue[]>(() => (setting.footerLinks || []) as DynamicValue[]);
const copyright = computed(() => String(setting.copyright || ""));
const systemVersion = computed(() => String(setting.systemVersion || ""));
</script>

<style>
.project-shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  width: 100%;
  background: #f4f6f9 !important;
  color: #1f2933;
}

.project-shell-content {
  flex: 1 1 auto;
  min-height: 0 !important;
  margin: 0 !important;
  padding: 0 !important;
  background: transparent !important;
}

.project-shell-inner {
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  padding: 20px 24px 28px;
  box-sizing: border-box;
}

.project-shell .project-shell-footer {
  flex: 0 0 auto;
  padding: 0 !important;
  background: transparent !important;
}

.project-shell .page-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 6px 18px;
  padding: 18px 24px 22px;
  font-size: 12px;
  line-height: 1.6;
  color: #8a97a8;
  text-align: center;
}

.project-shell .page-footer .version {
  color: #a8b3c5;
}

@media (max-width: 768px) {
  .project-shell-inner {
    padding: 14px 12px 20px;
  }

  .project-shell .page-footer {
    padding: 14px 12px 18px;
    font-size: 11px;
  }
}
</style>
