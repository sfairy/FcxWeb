<template>
  <a-config-provider :locale="antdLocale" :theme="themeConfig" :auto-insert-space-in-button="false">
    <router-view />
  </a-config-provider>
</template>

<script setup lang="ts">
import { computed, watchEffect } from "vue";
import { useI18n } from "vue-i18n";
import zhCN from "ant-design-vue/es/locale/zh_CN";
import enUS from "ant-design-vue/es/locale/en_US";
import { theme as antdTheme } from "ant-design-vue";
import dayjs from "dayjs";
import "dayjs/locale/zh-cn";
import "dayjs/locale/en";
import { useSettingStore } from "@/stores/setting";
import type { DynamicRecord } from "@/types/dynamic";

defineOptions({ name: "App" });

const { locale } = useI18n();
const setting = useSettingStore();

const antdLocale = computed(() => (String(locale.value).startsWith("en") ? enUS : zhCN));

const themeConfig = computed(() => {
  const themeState = (setting.theme || {}) as DynamicRecord;
  const primary = String(themeState.color || "#13c2c2");
  const isDark = String(themeState.mode || "light") === "dark";
  return {
    token: {
      colorPrimary: primary,
      colorInfo: primary,
      colorSuccess: "#52c41a",
      colorWarning: "#faad14",
      colorError: "#ff4d4f",
      colorText: "#1f2933",
      colorTextSecondary: "#606266",
      colorBgLayout: "#f5f7fa",
      colorBorder: "#d9dfe8",
      colorBorderSecondary: "#e5eaf0",
      borderRadius: 4,
      fontSize: 14,
      controlHeight: 32
    },
    algorithm: isDark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
    components: {
      Layout: {
        bodyBg: "#f5f7fa",
        headerBg: "rgba(255, 255, 255, 0.98)",
        siderBg: "#ffffff",
        headerHeight: 50,
        headerPadding: "0 12px 0 5px",
        footerBg: "transparent",
        footerPadding: 0
      },
      Menu: {
        itemHeight: 40,
        itemMarginInline: 8,
        itemMarginBlock: 2,
        itemBorderRadius: 4,
        subMenuItemBorderRadius: 4,
        itemPaddingInline: 16,
        itemBg: "#ffffff",
        subMenuItemBg: "#ffffff",
        itemColor: "#5f6b7a",
        itemHoverColor: "#13c2c2",
        itemHoverBg: "linear-gradient(90deg, #b5f5ec, #e6fffa)",
        itemSelectedColor: "#ffffff",
        itemSelectedBg: "linear-gradient(90deg, #0ea6a6, #13c2c2)",
        itemSelectedFontWeight: 600,
        activeBarBorderWidth: 0,
        activeBarWidth: 0
      },
      Table: {
        headerBg: "#f4f7fa",
        headerColor: "#344450",
        headerSplitColor: "transparent",
        borderColor: "#e5eaf0",
        cellPaddingBlock: 12,
        cellPaddingInline: 16,
        cellFontSize: 14,
        rowHoverBg: "#f5fafa"
      },
      Button: {
        controlHeight: 32,
        borderRadius: 4,
        primaryShadow: "none",
        defaultShadow: "none"
      },
      Input: { controlHeight: 32, borderRadius: 0 },
      InputNumber: { controlHeight: 32, borderRadius: 0 },
      Select: { controlHeight: 32, borderRadius: 0 },
      DatePicker: { controlHeight: 32, borderRadius: 0 },
      Card: { borderRadiusLG: 2, paddingLG: 20 },
      Modal: { borderRadiusLG: 2, titleFontSize: 16 },
      Drawer: { borderRadiusLG: 2 },
      Form: { labelColor: "#1f2933", itemMarginBottom: 16 }
    }
  };
});

watchEffect(() => {
  const next = String(locale.value || "zh").startsWith("en") ? "en" : "zh-cn";
  dayjs.locale(next);
});
</script>

<style>
html,
body,
#app {
  height: 100%;
  margin: 0;
}
</style>
