<template>
  <div class="ai-help-assistant-host">
    <div class="ai-help-assistant">
      <div v-show="open" class="assistant-panel" :style="{ width: panelWidth + 'px', height: panelHeight + 'px' }">
        <div class="resize-handle handle-top"></div>
        <div class="resize-handle handle-left"></div>
        <div class="resize-handle handle-corner"></div>
        <header class="panel-header">
          <span class="fab-icon header-logo" style="width: 30px; height: 30px">
            <AppIcon name="robot" />
          </span>
          <div class="header-meta">
            <span class="header-title">{{ $t('assistant.title') }}</span>
            <span class="header-sub"><i class="sub-dot"></i> {{ $t('assistant.subtitle') }}</span>
          </div>
          <div class="header-actions">
            <button type="button"  :title="$t('assistant.clear')" class="icon-btn" @click="clearMessages">
              <AppIcon name="delete" />
            </button>
            <button type="button" :title="$t('assistant.collapse')" class="icon-btn" @click="open = false">
              <AppIcon name="close" />
            </button>
          </div>
        </header>
        <div class="ai-help-chat">
          <div ref="listRef" class="msg-list">
            <div v-if="messages.length <= 1 && !messages[0]?.user" class="welcome">
              <span class="fab-icon welcome-logo" style="width: 56px; height: 56px">
                <AppIcon name="robot" />
              </span>
              <p class="welcome-title">{{ $t('assistant.welcomeTitle') }}</p>
              <p class="welcome-desc">
                {{ $t('assistant.welcomeDesc') }}
              </p>
              <div class="quick-block">
                <span class="quick-label">{{ $t('assistant.tryAsk') }}</span>
                <button
                  v-for="question in suggestions"
                  :key="question"
                  type="button"
                  class="quick-item"
                  @click="sendQuestion(question)"
                >
                  <span class="quick-text">{{ question }}</span>
                  <AppIcon class="quick-arrow" name="right" />
                </button>
              </div>
              <p class="welcome-hint">
                <AppIcon name="picture" />
                <span>{{ $t('assistant.screenshotHint') }}</span>
              </p>
            </div>
            <div v-else>
              <div
                v-for="(item, index) in messages"
                :key="index"
                class="msg-row"
                :class="item.role"
              >
                <div class="msg-avatar"><AppIcon :name="item.role === 'user' ? 'user' : 'robot'" /></div>
                <div class="msg-bubble">
                  <div class="msg-text">{{ item.content }}</div>
                </div>
              </div>
            </div>
          </div>
          <div class="input-area">
            <div class="composer">
              <textarea
                v-model="draft"
                class="composer-input ant-input"
                :placeholder="$t('assistant.placeholder')"
                @keydown="onKeydown"
              />
              <div class="composer-bar">
                <span class="composer-tip">{{ $t('assistant.shiftEnter') }}</span>
                <button type="button" :disabled="!draft.trim()" class="composer-send" @click="send">
                  <span>{{ $t('assistant.send') }}</span>
                  <AppIcon name="arrow-right" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div :title="$t('assistant.title')" class="assistant-fab" :class="{ 'is-open': open }" @click="open = !open">
        <span class="fab-icon" style="width: 48px; height: 48px">
          <AppIcon name="robot" />
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref } from "vue";
import { useI18nLocale } from "@/composables/useI18nLocale";
import AppIcon from "@/components/base/AppIcon.vue";

defineOptions({ name: "AssistantWidget" });

interface ChatMessage {
  role: "assistant" | "user";
  content: string;
  user?: boolean;
}

const open = ref(false);
const draft = ref("");
const panelWidth = ref(400);
const panelHeight = ref(507);
const listRef = ref<HTMLElement | null>(null);
const { t, locale } = useI18nLocale();
const suggestions = computed(() => [t("assistant.q1"), t("assistant.q2"), t("assistant.q3"), t("assistant.q4")]);
const messages = ref<ChatMessage[]>([
  { role: "assistant", content: t("assistant.welcomeTitle") }
]);

function clearMessages() {
  messages.value = [{ role: "assistant", content: t("assistant.welcomeTitle") }];
}

function sendQuestion(question: string) {
  draft.value = question;
  send();
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    send();
  }
}

async function scrollBottom() {
  await nextTick();
  if (listRef.value) listRef.value.scrollTop = listRef.value.scrollHeight;
}

function send() {
  const text = draft.value.trim();
  if (!text) return;
  messages.value.push({ role: "user", content: text, user: true });
  messages.value.push({ role: "assistant", content: t("assistant.received") });
  draft.value = "";
  scrollBottom();
}
</script>
