import { defineStore } from "pinia";
import { setLocale } from "@/locales";
import type { DynamicRecord, DynamicValue } from "@/types/dynamic";

function normalizeLangCode(raw: string | null): string {
  if (raw === "CN" || raw === "HK" || raw === "US") return raw;
  if (raw === "en" || raw === "US") return "US";
  return "CN";
}

function readSavedLang(): string {
  try {
    return normalizeLangCode(localStorage.getItem("lang") || localStorage.getItem("fcxweb-locale"));
  } catch {
    return "CN";
  }
}

export interface SettingTheme {
  mode: string;
  color: string;
  navbar: string;
  sidebar: string;
  [key: string]: DynamicValue;
}

export const useSettingStore: DynamicValue = defineStore("setting", {
  state: () => ({
    langList: [
      { key: "CN", name: "简体中文", alias: "简体" },
      { key: "HK", name: "繁體中文", alias: "繁體" },
      { key: "US", name: "English", alias: "English" }
    ],
    theme: {
      mode: "light",
      color: "#1890ff",
      navbar: "dark",
      sidebar: "dark"
    } as SettingTheme,
    isMobile: false,
    layout: "side",
    systemName: "FcxWeb 组态监控软件",
    lang: readSavedLang(),
    pageWidth: "Fluid",
    skeletonLoading: false,
    SystemLogo: "",
    systemLoginBg: "",
    systemBg: "",
    ProtectedID: "",
    IsOEM: false,
    siteTimeZone: "Asia/Shanghai",
    SystemDynamicUrl: "",
    videoServer: "",
    systemVersion: "V3.01.RC08",
    versionDate: "2026/11/02 20:33",
    versionBete: "",
    footerLinks: [] as DynamicValue[],
    copyright: "版本:V3.01.RC08 Operated by 阜阳宏连科技有限公司 Copyright2021 All rights reserved",
    fixedHeader: true,
    fixedSideBar: true,
    fixedTabs: false,
    hideSetting: true,
    multiPage: false,
    animate: true,
    showPageTitle: true,
    customTitles: {} as DynamicRecord,
    pageMinHeight: 0
  }),
  getters: {
    firstMenu: () => [],
    subMenu: () => [],
    menuData: () => []
  },
  actions: {
    setLang(lang: string) {
      const code: DynamicValue = normalizeLangCode(lang || "CN");
      this.lang = code;
      try {
        localStorage.setItem("lang", code);
      } catch {
        // ignore storage failures
      }
      setLocale(code === "US" ? "en" : "zh");
      return code;
    },
    setTheme(theme: Partial<SettingTheme>) {
      this.theme = Object.assign({}, this.theme, theme || {});
      return theme;
    },
    setSystemInfo(info: DynamicRecord) {
      if (info && typeof info === "object") Object.assign(this, info);
    },
    setPageMinHeight(height: number | undefined) {
      this.pageMinHeight = height || 0;
    },
    correctPageMinHeight() {
      const height: DynamicValue = typeof window !== "undefined" ? Math.max(window.innerHeight - 130, 0) : 0;
      this.pageMinHeight = height;
      return height;
    },
    setActivatedFirst() {
      // reserved hook preserved from legacy store action
    }
  }
});

export type SettingStore = ReturnType<typeof useSettingStore>;
