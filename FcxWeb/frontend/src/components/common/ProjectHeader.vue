<template>
  <a-layout-header class="project-header">
    <div class="project-header-inner">
      <router-link class="project-header-brand" to="/Project">
        <img
          v-if="showLogo"
          class="project-header-logo"
          :src="systemLogo"
          alt="logo"
          @error="onLogoError"
        />
        <span v-else class="project-header-mark">
          <AppIcon name="desktop" />
        </span>
        <h1 class="project-header-title" :title="systemName">{{ systemName }}</h1>
      </router-link>
      <div class="project-header-actions">
        <div class="project-header-item">
          <HeaderAvatar />
        </div>
        <a-dropdown :trigger="['click']" placement="bottomRight">
          <div class="project-header-item project-header-lang">
            <AppIcon name="global" />
            <span>{{ langAlias }}</span>
            <AppIcon class="project-header-caret" name="down" />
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
import { computed, h, onBeforeUnmount, ref, watch } from "vue";
import { useRouter } from "vue-router";
import { useI18nLocale } from "@/composables/useI18nLocale";
import { useSettingStore } from "@/stores/setting";
import { notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { AlarmCardAggregator } from "@/utils/modules/AlarmCardAggregator";
import * as i18nMessageUtils from "@/utils/modules/I18nMessageUtils";
import AppIcon from "@/components/base/AppIcon.vue";
import HeaderAvatar from "@/utils/modules/HeaderAvatar";
import type { DynamicValue } from "@/types/dynamic";
import * as dateUtils from "@/utils/date";

defineOptions({ name: "ProjectHeader" });

const router = useRouter();
const setting = useSettingStore();
const { t, locale } = useI18nLocale();

const systemName = computed(() => String(setting.systemName || ""));
const systemLogo = computed(() => String(setting.SystemLogo || ""));
const logoFailed = ref(false);
const showLogo = computed(() => !!systemLogo.value && !logoFailed.value);
watch(systemLogo, () => {
  logoFailed.value = false;
});
function onLogoError() {
  logoFailed.value = true;
}

const langList = computed<DynamicValue[]>(() => (setting.langList || []) as DynamicValue[]);
const lang = computed(() => setting.lang);
const langAlias = computed(() => {
  const entry = langList.value.find((item) => item.key === setting.lang);
  return entry?.alias || setting.lang;
});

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
  let textPayload2 = "";
  let textPayload3 = "";
  let textPayload4 = "";
  const formatDateTimeValue = dateUtils.formatDateTimeValue(localValue.HappenTime, "yyyy-MM-dd hh:mm:ss");
  const currentLocale = locale.value;
  if (String(localValue.Value) === "1") {
    textPayload = t("monitor.Notification.MessageAlarmTitle");
    const localized = i18nMessageUtils.formatLocalizedMessage(localValue.AlarmMessage, currentLocale);
    textPayload2 = localized === localValue.AlarmMessage ? t(localValue.AlarmMessage) : localized;
    textPayload4 = t("alarm.Speech.tips");
  } else {
    textPayload = t("monitor.Notification.MessageClearAlarmTitle");
    const localized = i18nMessageUtils.formatLocalizedMessage(localValue.AlarmClearMessage, currentLocale);
    textPayload2 = localized === localValue.AlarmClearMessage ? t(localValue.AlarmClearMessage) : localized;
  }
  if (localValue.DataUuid === "videoConnectStatusAlarm") {
    localValue.AlarmLevel = 3;
    localValue.DataName = t("monitor.Notification.public.videoDataName");
    textPayload2 = String(localValue.Value) === "1"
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
  textPayload3 = levelMap[Number(localValue.AlarmLevel)] || "";
  textPayload4 += t("monitor.Notification.DeviceTitle");
  textPayload4 += t(localValue.DeviceName);
  textPayload4 += t("monitor.Notification.DataTitle");
  textPayload4 += translateLocalizedMessageValue;
  textPayload4 += t("dataModel.AlarmLevel");
  textPayload4 += textPayload3;
  textPayload4 += t("monitor.Notification.HappenTime");
  textPayload4 += formatDateTimeValue;
  textPayload4 += t("monitor.Notification.Message");
  textPayload4 += textPayload2;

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
    groupKey: [textPayload, translateLocalizedMessageValue, textPayload3, textPayload2].join("|"),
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
        h("span", [textPayload3]),
        h("br"),
        h("span", { style: "font-size: 14px;font-weight: bold;" }, [t("monitor.Notification.HappenTime"), ":"]),
        h("span", [formatDateTimeValue]),
        h("br"),
        h("span", { style: "font-size: 14px;font-weight: bold;" }, [t("monitor.Notification.Message"), ":"]),
        h("span", [textPayload2]),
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
  alarmSoundSpeech().start({ container: "#sppekContent", Lang: currentLocale, rate: 1 }, textPayload4);
}

function handlePlayVoice(fieldValue) {
  if (!fieldValue) return;
  alarmSoundSpeech().start({ container: "#sppekContent", Lang: locale.value, rate: 1 }, fieldValue.VoiceString);
}

eventBus.off("RealAlarm");
eventBus.on("RealAlarm", handleRealAlarm);
eventBus.off("PlayVoice");
eventBus.on("PlayVoice", handlePlayVoice);

onBeforeUnmount(() => {
  try { window.speechSynthesis?.cancel(); } catch { /* ignore */ }
  alarmCardAggregator.destroy();
  notification.destroy();
  eventBus.off("RealAlarm", handleRealAlarm);
  eventBus.off("PlayVoice", handlePlayVoice);
});
</script>

<style>
.ant-layout-header.project-header {
  position: sticky !important;
  top: 0;
  z-index: 100;
  flex: 0 0 auto;
  width: 100% !important;
  height: 56px !important;
  line-height: 56px !important;
  margin: 0 !important;
  padding: 0 !important;
  background: #ffffff !important;
  border-bottom: 1px solid #e6ebf1 !important;
  box-shadow: 0 1px 8px rgba(20, 35, 50, 0.05) !important;
  color: #1f2933 !important;
  overflow: visible !important;
}

.project-header .project-header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  max-width: 1440px;
  height: 100%;
  margin: 0 auto;
  padding: 0 24px;
  box-sizing: border-box;
}

.project-header .project-header-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  height: 100%;
  color: #17232c;
  text-decoration: none;
  cursor: pointer;
}

.project-header .project-header-logo {
  flex: 0 0 auto;
  height: 32px;
  width: auto;
  max-width: 120px;
  object-fit: contain;
  border-radius: 6px;
}

.project-header .project-header-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: 32px;
  height: 32px;
  border-radius: 9px;
  background: linear-gradient(135deg, #21c9c9, #0e9c9c);
  color: #ffffff;
  font-size: 17px;
  line-height: 1;
  box-shadow: 0 4px 10px rgba(19, 194, 194, 0.25);
}

.project-header .project-header-title {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  line-height: 1;
  color: #17232c;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.project-header .project-header-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 0 0 auto;
  height: 100%;
}

.project-header .project-header-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 10px;
  border-radius: 8px;
  color: #4a5568;
  font-size: 13px;
  line-height: 1;
  cursor: pointer;
  transition: background-color 0.16s ease, color 0.16s ease;
  white-space: nowrap;
}

.project-header .project-header-item:hover {
  background: #e6fffb;
  color: #0e9c9c;
}

.project-header .header-avatar .avatar {
  margin-right: 0;
  background: #e6fffb;
  color: #0e9c9c;
}

.project-header .header-avatar .name {
  max-width: 140px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 13px;
  font-weight: 500;
  color: #28323f;
}

.project-header .project-header-lang .anticon {
  font-size: 14px;
}

.project-header .project-header-caret {
  font-size: 10px !important;
  color: #9aa7b8;
}

@media (max-width: 768px) {
  .project-header .project-header-inner {
    padding: 0 12px;
  }

  .project-header .project-header-actions {
    gap: 2px;
  }

  .project-header .project-header-item {
    padding: 0 8px;
  }

  .project-header .project-header-caret,
  .project-header .header-avatar .name {
    display: none;
  }
}
</style>
