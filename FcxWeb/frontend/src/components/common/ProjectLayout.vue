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

<style src="@/styles/components/projectlayout.css"></style>
