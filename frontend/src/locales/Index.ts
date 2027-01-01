// any-boundary: restored decompiled module surface
import Vue from "vue";
import VueI18n from "vue-i18n";
import zh from "./Zh";
import en from "./En";
Vue.use(VueI18n);

// zh/en dictionaries are generated from all recovered components and config
// tables by tools/reverse/gen_locales.py. Technical protocol names stay intact.
const messages: any = {
  zh,
  en
};
export default new VueI18n({
  locale: localStorage.getItem("ism-locale") || "zh",
  fallbackLocale: "zh",
  silentTranslationWarn: true,
  messages
});
