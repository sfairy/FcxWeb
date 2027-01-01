import { defineStore } from "pinia";
import type { DynamicRecord, DynamicValue } from "@/types/dynamic";

function readSavedLang(): string {
  try {
    return localStorage.getItem("ism-locale") || "zh";
  } catch {
    return "zh";
  }
}

export interface SettingTheme {
  mode: string;
  color: string;
  navbar: string;
  sidebar: string;
  [key: string]: DynamicValue;
}

export const useSettingStore = defineStore("setting", {
  state: () => ({
    langList: [
      { key: "zh", alias: "简体中文" },
      { key: "en", alias: "English" }
    ],
    theme: {
      mode: "light",
      color: "#1890ff",
      navbar: "dark",
      sidebar: "dark"
    } as SettingTheme,
    isMobile: false,
    layout: "side",
    systemName: "ISM 工业监控平台",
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
    systemVersion: "1.0.0",
    versionDate: "",
    versionBete: "",
    footerLinks: [] as DynamicValue[],
    copyright: "© ISM",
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
      this.lang = lang || "zh";
      try {
        if (lang) localStorage.setItem("ism-locale", lang);
      } catch {
        // ignore storage failures
      }
      return lang;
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
      const height = typeof window !== "undefined" ? Math.max(window.innerHeight - 130, 0) : 0;
      this.pageMinHeight = height;
      return height;
    },
    setActivatedFirst() {
      // reserved hook preserved from legacy store action
    }
  }
});

export type SettingStore = ReturnType<typeof useSettingStore>;
