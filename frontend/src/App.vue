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
import dayjs from "dayjs";
import "dayjs/locale/zh-cn";
import "dayjs/locale/en";

defineOptions({ name: "App" });

const { locale } = useI18n();
const antdLocale = computed(() => (String(locale.value).startsWith("en") ? enUS : zhCN));
const themeConfig = {
  token: {
    colorPrimary: "#1890ff",
    borderRadius: 4,
    fontSize: 14
  }
};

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
