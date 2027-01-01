import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { getLocale, setLocale } from "@/locales";

export function useI18nLocale() {
  const i18n = useI18n({ useScope: "global" });
  const locale = computed({
    get: () => getLocale(),
    set: (value: string) => setLocale(value)
  });
  return {
    t: i18n.t,
    te: i18n.te,
    locale,
    getLocale,
    setLocale
  };
}

export default useI18nLocale;
