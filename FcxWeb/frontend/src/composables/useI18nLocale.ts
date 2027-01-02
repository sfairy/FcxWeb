import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { getLocale, getLang, setLocale } from "@/locales";

export function useI18nLocale() {
  const i18n: DynamicValue = useI18n({ useScope: "global" });
  const locale: DynamicValue = computed({
    // Business language code (CN | HK | US) expected by legacy-parity logic.
    get: () => getLocale(),
    set: (value: string) => setLocale(value)
  });
  return {
    t: i18n.t,
    te: i18n.te,
    locale,
    getLocale,
    getLang,
    setLocale
  };
}

export default useI18nLocale;
