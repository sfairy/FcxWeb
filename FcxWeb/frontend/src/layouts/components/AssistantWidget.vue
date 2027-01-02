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
            <span class="header-title">智能帮助</span>
            <span class="header-sub"><i class="sub-dot"></i> AI 助手 · 平台知识库</span>
          </div>
          <div class="header-actions">
            <button type="button" title="清空对话" class="icon-btn" @click="clearMessages">
              <AppIcon name="delete" />
            </button>
            <button type="button" title="收起智能帮助" class="icon-btn" @click="open = false">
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
              <p class="welcome-title">你好，我是智能助手</p>
              <p class="welcome-desc">
                可以帮你解答平台功能的位置、配置步骤和常见问题排查，也能查询、分析并导出设备数据。
              </p>
              <div class="quick-block">
                <span class="quick-label">试试这样问</span>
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
                <span>也可以直接粘贴界面截图，问我这个页面怎么配置</span>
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
                placeholder="输入问题，Enter 发送，可直接粘贴截图"
                @keydown="onKeydown"
              />
              <div class="composer-bar">
                <span class="composer-tip">Shift + Enter 换行</span>
                <button type="button" :disabled="!draft.trim()" class="composer-send" @click="send">
                  <span>发送</span>
                  <AppIcon name="arrow-right" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div title="智能帮助" class="assistant-fab" :class="{ 'is-open': open }" @click="open = !open">
        <span class="fab-icon" style="width: 48px; height: 48px">
          <AppIcon name="robot" />
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref } from "vue";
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
const suggestions = [
  "怎么新增一台 Modbus 设备？",
  "报表设计器怎么用 SQL 查询？",
  "分析 1 号设备最近 24 小时温度数据并导出",
  "收不到告警通知怎么排查？"
];
const messages = ref<ChatMessage[]>([
  { role: "assistant", content: "你好，我是智能助手" }
]);

function clearMessages() {
  messages.value = [{ role: "assistant", content: "你好，我是智能助手" }];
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
  messages.value.push({ role: "assistant", content: "已收到您的问题，正在为您处理。" });
  draft.value = "";
  scrollBottom();
}
</script>
