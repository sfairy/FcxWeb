<template>
  <a-layout-header :class="[headerTheme, 'admin-header']">
    <div class="u-position-relative" :class="['admin-header-wide', layout, pageWidth]">
      <router-link :class="['logo', isMobile ? null : 'pc', headerTheme]" to="/Project">
        <img width="32" :src="systemLogo" alt="logo" />
        <h1>{{ systemName }}</h1>
      </router-link>
      <a-divider v-if="isMobile" type="vertical" />
      <div v-if="layout !== 'side' && !isMobile" class="admin-header-menu" :style="{ '--header-menu-width': menuWidth }">
        <IMenu
          class="head-menu"
          :theme="headerTheme"
          mode="horizontal"
          :options="menuData"
          @select="onSelect"
        />
      </div>
      <div :class="['admin-header-right', headerTheme]">
        <HeaderAvatar class="header-item" />
        <a-dropdown class="lang header-item">
          <div>
            <AppIcon name="global" />
            <span> {{ langAlias }} </span>
          </div>
          <template #overlay>
            <a-menu :selected-keys="[lang]" @click="onLangClick">
              <a-menu-item v-for="item in langList" :key="item.key">
                {{ item.name || item.alias }}
              </a-menu-item>
            </a-menu>
          </template>
        </a-dropdown>
      </div>
    </div>
  </a-layout-header>
</template>

<script setup lang="ts">
import { computed, h, onBeforeUnmount, watch } from "vue";
import { useRouter } from "vue-router";
import { useI18nLocale } from "@/composables/useI18nLocale";
import { useSettingStore } from "@/stores/setting";
import { notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { AlarmCardAggregator } from "@/utils/modules/AlarmCardAggregator";
import * as i18nMessageUtils from "@/utils/modules/I18nMessageUtils";
import AppIcon from "@/components/base/AppIcon.vue";
import IMenu from "@/utils/modules/IMenu";
import HeaderAvatar from "@/utils/modules/HeaderAvatar";
import type { DynamicValue } from "@/types/dynamic";
import * as dateUtils from "@/utils/date";

defineOptions({ name: "ProjectHeader" });

const props = defineProps<{
  collapsed?: boolean;
  menuData?: DynamicValue[];
}>();
const emit = defineEmits<{
  toggleCollapse: [];
  menuSelect: [payload: DynamicValue];
}>();

const router = useRouter();
const setting = useSettingStore();
const { t, locale } = useI18nLocale();

const headerTheme = computed(() => {
  if (setting.layout !== "side" || setting.theme.mode !== "dark" || setting.isMobile) return setting.theme.mode;
  return "light";
});
const systemName = computed(() => setting.systemName);
const systemLogo = computed(() => setting.SystemLogo);
const langList = computed<DynamicValue[]>(() => (setting.langList || []) as DynamicValue[]);
const lang = computed(() => setting.lang);
const langAlias = computed(() => {
  const entry = langList.value.find((item) => item.key === setting.lang);
  return entry?.alias || setting.lang;
});
const pageWidth = computed(() => setting.pageWidth);
const layout = computed(() => setting.layout);
const isMobile = computed(() => setting.isMobile);
const menuWidth = computed(() => {
  const layoutPart = setting.layout === "head" ? "100% - 188px" : "100%";
  return `calc(${layoutPart} - ${props.collapsed ? "600px" : "400px"})`;
});

function onSelect(data: DynamicValue) {
  emit("menuSelect", data);
  emit("toggleCollapse");
}
function onLangClick(record: DynamicValue) {
  if (record?.key) setting.setLang(String(record.key));
}

function alarmSoundSpeech() {
  return {
    start(_options: DynamicValue, text: string) {
      try {
        if (typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined") {
          window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
        }
      } catch {
        // speech synthesis is optional
      }
    }
  };
}

const alarmCardAggregator = new AlarmCardAggregator(notification);

function handleRealAlarm(localValue: DynamicValue) {
  if (!localValue) return;
  let textPayload = "";
  let textPayloadSecondary = "";
  let textPayloadTertiary = "";
  let textPayloadQuaternary = "";
  const formatDateTimeValue = dateUtils.formatDateTimeValue(localValue.HappenTime, "yyyy-MM-dd hh:mm:ss");
  const currentLocale = locale.value;
  if (String(localValue.Value) === "1") {
    textPayload = t("monitor.Notification.MessageAlarmTitle");
    const localized = i18nMessageUtils.formatLocalizedMessage(localValue.AlarmMessage, currentLocale);
    textPayloadSecondary = localized === localValue.AlarmMessage ? t(localValue.AlarmMessage) : localized;
    textPayloadQuaternary = t("alarm.Speech.tips");
  } else {
    textPayload = t("monitor.Notification.MessageClearAlarmTitle");
    const localized = i18nMessageUtils.formatLocalizedMessage(localValue.AlarmClearMessage, currentLocale);
    textPayloadSecondary = localized === localValue.AlarmClearMessage ? t(localValue.AlarmClearMessage) : localized;
  }
  if (localValue.DataUuid === "videoConnectStatusAlarm") {
    localValue.AlarmLevel = 3;
    localValue.DataName = t("monitor.Notification.public.videoDataName");
    textPayloadSecondary = String(localValue.Value) === "1"
      ? t("monitor.Notification.public.videoOffline")
      : t("monitor.Notification.public.videoOnline");
  }
  const translateLocalizedMessageValue = i18nMessageUtils.translateLocalizedMessage(t(localValue.DataName), currentLocale);
  const levelMap: Record<number, string> = {
    0: t("dataModel.alarm.Tips"),
    1: t("dataModel.alarm.Minor"),
    2: t("dataModel.alarm.Importance"),
    3: t("dataModel.alarm.Urgency"),
    4: t("dataModel.alarm.Deadly")
  };
  textPayloadTertiary = levelMap[Number(localValue.AlarmLevel)] || "";
  textPayloadQuaternary += t("monitor.Notification.DeviceTitle");
  textPayloadQuaternary += t(localValue.DeviceName);
  textPayloadQuaternary += t("monitor.Notification.DataTitle");
  textPayloadQuaternary += translateLocalizedMessageValue;
  textPayloadQuaternary += t("dataModel.AlarmLevel");
  textPayloadQuaternary += textPayloadTertiary;
  textPayloadQuaternary += t("monitor.Notification.HappenTime");
  textPayloadQuaternary += formatDateTimeValue;
  textPayloadQuaternary += t("monitor.Notification.Message");
  textPayloadQuaternary += textPayloadSecondary;

  let cachedValue: DynamicValue = localStorage.getItem("AlarmWindow");
  if (cachedValue === "null" || cachedValue == null || cachedValue === "") {
    cachedValue = { enable: true, isClose: true };
  } else {
    try { cachedValue = JSON.parse(cachedValue); } catch { cachedValue = { enable: true, isClose: true }; }
  }
  if (!cachedValue.enable) return;
  let flagValue = true;
  if (cachedValue.Level !== undefined) {
    flagValue = cachedValue.Level.some((entry: DynamicValue) => entry == localValue.AlarmLevel);
    if (cachedValue.Level.length === 0) flagValue = true;
  }
  if (!flagValue) return;
  alarmCardAggregator.push({
    groupKey: [textPayload, translateLocalizedMessageValue, textPayloadTertiary, textPayloadSecondary].join("|"),
    messageTitle: textPayload,
    record: { deviceName: t(localValue.DeviceName), happenTime: formatDateTimeValue },
    resetMs: cachedValue.isClose ? 5000 : 0,
    labels: {
      mergedPrefix: t("monitor.Notification.AggregateMerged"),
      mergedSuffix: t("monitor.Notification.AggregateMergedSuffix"),
      viewAll: t("monitor.Notification.AggregateViewAll")
    },
    onOpenDetail: () => { router.push({ name: "实时告警" }).catch(() => {}); },
    notice: {
      message: h("span", textPayload),
      description: () => h("div", [
        h("span", { style: "font-size: 14px;font-weight: bold;" }, [t("monitor.Notification.DeviceTitle"), ":"]),
        h("span", [t(localValue.DeviceName)]),
        h("br"),
        h("span", { style: "font-size: 14px;font-weight: bold;" }, [t("monitor.Notification.DataTitle"), ":"]),
        h("span", [translateLocalizedMessageValue]),
        h("br"),
        h("span", { style: "font-size: 14px;font-weight: bold;" }, [t("dataModel.AlarmLevel"), ":"]),
        h("span", [textPayloadTertiary]),
        h("br"),
        h("span", { style: "font-size: 14px;font-weight: bold;" }, [t("monitor.Notification.HappenTime"), ":"]),
        h("span", [formatDateTimeValue]),
        h("br"),
        h("span", { style: "font-size: 14px;font-weight: bold;" }, [t("monitor.Notification.Message"), ":"]),
        h("span", [textPayloadSecondary]),
        h("br")
      ]),
      class: "fancy-notification",
      placement: "bottomRight",
      duration: cachedValue.isClose ? 5 : null,
      icon: () => h(AppIcon, {
        name: "alert",
        style: { position: "absolute", marginLeft: "4px", fontSize: "24px", lineHeight: "24px", color: "red" }
      }),
      style: { padding: "10px 5px" }
    }
  });
  alarmSoundSpeech().start({ container: "#sppekContent", Lang: currentLocale, rate: 1 }, textPayloadQuaternary);
}

function handlePlayVoice(currentFieldValue: DynamicValue) {
  if (!currentFieldValue) return;
  alarmSoundSpeech().start({ container: "#sppekContent", Lang: locale.value, rate: 1 }, currentFieldValue.VoiceString);
}

eventBus.off("RealAlarm");
eventBus.on("RealAlarm", handleRealAlarm);
eventBus.off("PlayVoice");
eventBus.on("PlayVoice", handlePlayVoice);

watch(locale, () => {
  // locale switch triggers reactive re-render
});

onBeforeUnmount(() => {
  try { window.speechSynthesis?.cancel(); } catch { /* ignore */ }
  alarmCardAggregator.destroy();
  notification.destroy();
  eventBus.off("RealAlarm", handleRealAlarm);
  eventBus.off("PlayVoice", handlePlayVoice);
});
</script>
