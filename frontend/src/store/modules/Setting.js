// 系统设置状态模块：承载登录页/布局/语言/主题/系统信息等运行时配置。
// 字段集合与恢复后的页面对 `state.setting.*` 的访问一一对应。
const savedLang = (() => {
  try {
    return localStorage.getItem("ism-locale") || "zh";
  } catch (_) {
    return "zh";
  }
})();
const moduleState = {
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
const mutations = {
  SET_LANG(moduleStateSecondary, lang) {
    moduleStateSecondary.lang = lang || "zh";
  },
  SET_THEME(moduleStateTertiary, theme) {
    moduleStateTertiary.theme = Object.assign({}, moduleStateTertiary.theme, theme || {});
  },
  SET_SYSTEM_INFO(moduleStateQuaternary, detailInfo) {
    if (detailInfo && typeof detailInfo === "object") Object.assign(moduleStateQuaternary, detailInfo);
  },
  SET_PAGE_MIN_HEIGHT(moduleStateQuinary, height) {
    moduleStateQuinary.pageMinHeight = height || 0;
  }
};
const actions = {
  setLang({
    commit
  }, lang) {
    commit("SET_LANG", lang);
    try {
      if (lang) localStorage.setItem("ism-locale", lang);
    } catch (_) {}
    return lang;
  },
  setTheme({
    commit
  }, theme) {
    commit("SET_THEME", theme);
    return theme;
  },
  correctPageMinHeight({
    commit
  }) {
    const height = typeof window !== "undefined" ? Math.max(window.innerHeight - 130, 0) : 0;
    commit("SET_PAGE_MIN_HEIGHT", height);
    return height;
  },
  setActivatedFirst() {}
};
const getters = {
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
