import { createI18n } from "vue-i18n";
import zh from "./Zh";

const storedLocale: DynamicValue = (() => {
  try {
    return localStorage.getItem("fcxweb-locale") || "zh";
  } catch {
    return "zh";
  }
})();

let englishMessagesLoaded: DynamicValue = false;
let englishMessagesLoading: Promise<void> | null = null;

export const i18n: DynamicValue = createI18n({
  legacy: false,
  globalInjection: true,
  locale: storedLocale as "zh",
  fallbackLocale: "zh",
  messages: {
    zh
  },
  missingWarn: false,
  fallbackWarn: false
});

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
  return String(locale).toLowerCase().startsWith("en") ? loadEnglishMessages() : Promise.resolve();
}

if (storedLocale.toLowerCase().startsWith("en")) {
  void loadEnglishMessages();
}

export function getLocale(): string {
  return String(i18n.global.locale.value || "zh");
}

export function setLocale(locale: string): void {
  const next: DynamicValue = locale || "zh";
  (i18n.global.locale as { value: string }).value = next;
  try {
    localStorage.setItem("fcxweb-locale", next);
  } catch {
    // ignore storage failures
  }
  void ensureLocaleMessages(next);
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
