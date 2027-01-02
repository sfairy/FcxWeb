<template>
  <footer class="footer">
    <div class="links">
      <a
        v-for="(link, index) in links"
        :key="index"
        :href="link.href || link.url || '#'"
        :target="link.target || '_blank'"
        rel="noopener noreferrer"
      >
        <AppIcon v-if="link.icon" :name="String(link.icon)" />
        {{ link.title || link.name || link.text || link.label || "" }}
      </a>
    </div>
    <div class="copyright">
      版本:{{ version }} Operated by
      <a href="http://www.ismctl.com" target="_blank" rel="noopener noreferrer">一埖一丗堺</a>
    </div>
    <div class="copyright">
      Copyright<AppIcon name="copyright" />{{ copyrightText }}
    </div>
  </footer>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useSettingStore } from "@/stores/setting";
import type { DynamicRecord, DynamicValue } from "@/types/dynamic";

defineOptions({ name: "LayoutFooter" });

const setting = useSettingStore();

const links = computed<DynamicRecord[]>(() => {
  const list = (setting.footerLinks || []) as DynamicValue[];
  return list
    .map((entry) => (typeof entry === "string" ? { title: entry, href: entry } : (entry as DynamicRecord)))
    .filter(Boolean) as DynamicRecord[];
});

const version = computed(() => String(setting.systemVersion || "V3.01.RC08"));

const copyrightText = computed(() => {
  const raw = String(setting.copyright || "").trim();
  if (!raw) return "2021  All rights reserved";
  if (/Operated by/i.test(raw)) {
    // 兼容旧默认值：只保留版权年份与保留声明
    const idx = raw.toLowerCase().lastIndexOf("operated by");
    const tail = raw.slice(idx + "operated by".length).trim();
    if (tail) {
      const afterCompany = tail.replace(/^.*?(?:科技有限公司|有限公司|公司)\s*/u, "").trim();
      return afterCompany || "2021 All rights reserved";
    }
  }
  return raw;
});
</script>

<style lang="scss">
.admin-layout {
  .footer {
    padding: 22px 40px 18px;
    color: rgba(0, 0, 0, 0.65);
    text-align: center;
    background-color: #ffffff;
    border-top: 1px solid #eeeeee;
    box-shadow: 0 -1px 3px rgba(0, 0, 0, 0.02);

    .links {
      margin-bottom: 15px;

      a {
        color: #2d3748;
        font-size: 15px;
        font-weight: 500;
        margin: 0 22px;
        padding: 4px 0;
        text-decoration: none;
        transition: color 0.3s ease;

        &:hover {
          color: #165dff;
        }

        .anticon {
          margin-right: 6px;
          vertical-align: middle;
          font-size: 16px;
        }
      }
    }

    .copyright {
      color: #718096;
      font-size: 14px;
      line-height: 1.6;
      margin: 6px 0;
      letter-spacing: 0.4px;

      a {
        color: #4a5568;
        font-weight: 500;
        text-decoration: none;
        transition: color 0.3s ease;

        &:hover {
          color: #13c2c2;
        }
      }

      .anticon {
        margin: 0 6px;
        vertical-align: middle;
        color: #718096;
      }

      &:last-child {
        margin-top: 10px;
        font-size: 12px;
        color: #a0aec0;
      }
    }
  }
}
</style>
