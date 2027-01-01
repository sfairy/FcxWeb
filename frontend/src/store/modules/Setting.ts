// any-boundary: restored decompiled module surface
// 系统设置状态模块：承载登录页/布局/语言/主题/系统信息等运行时配置。
// 字段集合与恢复后的页面对 `state.setting.*` 的访问一一对应。
const savedLang: any = (() => {
  try {
    return localStorage.getItem("ism-locale") || "zh";
  } catch (_: any) {
    return "zh";
  }
})();
const moduleState: any = {
  langList: [{
    key: "zh",
    alias: "简体中文"
  }, {
    key: "en",
    alias: "English"
  }],
  theme: {
    mode: "light",
    color: "#1890ff",
    navbar: "dark",
    sidebar: "dark"
  },
  isMobile: false,
  layout: "side",
  systemName: "ISM 工业监控平台",
  lang: savedLang,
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
  footerLinks: [],
  copyright: "© ISM",
  fixedHeader: true,
  fixedSideBar: true,
  fixedTabs: false,
  hideSetting: true,
  multiPage: false,
  animate: true,
  showPageTitle: true,
  customTitles: {},
  pageMinHeight: 0
};
const mutations: any = {
  SET_LANG(moduleStateSecondary?: any, lang?: any) {
    moduleStateSecondary.lang = lang || "zh";
  },
  SET_THEME(moduleStateTertiary?: any, theme?: any) {
    moduleStateTertiary.theme = Object.assign({}, moduleStateTertiary.theme, theme || {});
  },
  SET_SYSTEM_INFO(moduleStateQuaternary?: any, detailInfo?: any) {
    if (detailInfo && typeof detailInfo === "object") Object.assign(moduleStateQuaternary, detailInfo);
  },
  SET_PAGE_MIN_HEIGHT(moduleStateQuinary?: any, height?: any) {
    moduleStateQuinary.pageMinHeight = height || 0;
  }
};
const actions: any = {
  setLang({
    commit
  }: any, lang?: any) {
    commit("SET_LANG", lang);
    try {
      if (lang) localStorage.setItem("ism-locale", lang);
    } catch (_: any) {}
    return lang;
  },
  setTheme({
    commit
  }: any, theme?: any) {
    commit("SET_THEME", theme);
    return theme;
  },
  correctPageMinHeight({
    commit
  }: any) {
    const height: any = typeof window !== "undefined" ? Math.max(window.innerHeight - 130, 0) : 0;
    commit("SET_PAGE_MIN_HEIGHT", height);
    return height;
  },
  setActivatedFirst() {}
};
const getters: any = {
  firstMenu: () => [],
  subMenu: () => [],
  menuData: () => []
};
export default {
  namespaced: true,
  state: moduleState,
  mutations,
  actions,
  getters
};
