import { createI18n } from "vue-i18n";
import zh from "./Zh";

export type BizLang = "CN" | "HK" | "US";
export type I18nCode = "zh" | "zh-HK" | "en";

export function normalizeLangCode(raw: unknown): BizLang {
  const value = String(raw || "").trim();
  if (!value) return "CN";
  const lower = value.toLowerCase();
  if (value === "HK" || lower === "zh-hk" || lower === "zh-hant" || lower === "hk" || lower === "tw" || lower === "zh-tw") return "HK";
  if (value === "US" || lower === "en" || lower.startsWith("en-")) return "US";
  return "CN";
}

export function getI18nLocale(lang: BizLang): I18nCode {
  if (lang === "HK") return "zh-HK";
  if (lang === "US") return "en";
  return "zh";
}

const initialLang: BizLang = normalizeLangCode(
  (() => {
    try {
      return localStorage.getItem("lang") || localStorage.getItem("fcxweb-locale") || "CN";
    } catch {
      return "CN";
    }
  })()
);

let hkMessagesLoaded = false;
let hkMessagesLoading: Promise<void> | null = null;
let englishMessagesLoaded = false;
let englishMessagesLoading: Promise<void> | null = null;

export const i18n: DynamicValue = createI18n({
  legacy: false,
  globalInjection: true,
  locale: getI18nLocale(initialLang),
  fallbackLocale: initialLang === "HK" ? { "zh-HK": ["zh"], default: ["zh"] } : "zh",
  messages: {
    zh
  },
  missingWarn: false,
  fallbackWarn: false
});

function loadHkMessages(): Promise<void> {
  if (hkMessagesLoaded) return Promise.resolve();
  if (!hkMessagesLoading) {
    hkMessagesLoading = import("./Hk").then((module?: DynamicValue) => {
      i18n.global.setLocaleMessage("zh-HK", module.default);
      hkMessagesLoaded = true;
    });
  }
  return hkMessagesLoading;
}

function loadEnglishMessages(): Promise<void> {
  if (englishMessagesLoaded) return Promise.resolve();
  if (!englishMessagesLoading) {
    englishMessagesLoading = import("./En").then((module?: DynamicValue) => {
      i18n.global.setLocaleMessage("en", module.default);
      englishMessagesLoaded = true;
    });
  }
  return englishMessagesLoading;
}

export function ensureLocaleMessages(locale: string): Promise<void> {
  const code = String(locale || "").trim();
  if (code === "HK" || code.toLowerCase() === "zh-hk") return loadHkMessages();
  if (code === "US" || code.toLowerCase().startsWith("en")) return loadEnglishMessages();
  return Promise.resolve();
}

if (initialLang === "HK") void loadHkMessages();
if (initialLang === "US") void loadEnglishMessages();

/** Business language code used by legacy logic: CN | HK | US. */
export function getLang(): BizLang {
  return normalizeLangCode(i18n.global.locale.value);
}

/** Business language code (CN | HK | US). Kept for legacy-parity callers. */
export function getLocale(): BizLang {
  return getLang();
}

export function setLocale(locale: string): BizLang {
  const lang = normalizeLangCode(locale);
  const code = getI18nLocale(lang);
  (i18n.global.locale as { value: string }).value = code;
  try {
    localStorage.setItem("lang", lang);
    localStorage.setItem("fcxweb-locale", code);
  } catch {
    // ignore storage failures
  }
  void ensureLocaleMessages(lang);
  return lang;
}

export function translate(key: string, ...args: unknown[]): string {
  const t: DynamicValue = i18n.global.t as unknown as (k: string, ...rest: unknown[]) => string;
  return t(key, ...args);
}

const i18nCompat: DynamicValue = {
  get t() {
    return translate;
  },
  get locale() {
    return getLocale();
  },
  set locale(value: string) {
    setLocale(value);
  },
  te(key: string): boolean {
    const te: DynamicValue = i18n.global.te as unknown as (k: string) => boolean;
    return te(key);
  }
};

export default i18nCompat;
