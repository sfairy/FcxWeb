import { createI18n } from "vue-i18n";
import zh from "./Zh";
import en from "./En";

const storedLocale = (() => {
  try {
    return localStorage.getItem("ism-locale") || "zh";
  } catch {
    return "zh";
  }
})();

export const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: storedLocale,
  fallbackLocale: "zh",
  messages: {
    zh,
    en
  },
  missingWarn: false,
  fallbackWarn: false
});

export function getLocale(): string {
  return String(i18n.global.locale.value || "zh");
}

export function setLocale(locale: string): void {
  const next = locale || "zh";
  i18n.global.locale.value = next as "zh" | "en";
  try {
    localStorage.setItem("ism-locale", next);
  } catch {
    // ignore storage failures
  }
}

export function translate(key: string, ...args: unknown[]): string {
  const t = i18n.global.t as unknown as (k: string, ...rest: unknown[]) => string;
  return t(key, ...args);
}

const i18nCompat = {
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
    const te = i18n.global.te as unknown as (k: string) => boolean;
    return te(key);
  }
};

export default i18nCompat;
