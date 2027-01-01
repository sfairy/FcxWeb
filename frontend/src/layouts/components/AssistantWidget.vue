<template>
  <div class="fcxweb-assistant">
    <transition name="fcxweb-assistant-pop">
      <div v-show="open" class="fcxweb-assistant__panel">
        <div class="fcxweb-assistant__header">
          <span class="fcxweb-assistant__title">智能助手</span>
          <a-button type="text" size="small" @click="open = false">
            <AppIcon name="close" />
          </a-button>
        </div>
        <div class="fcxweb-assistant__body">
          <div class="fcxweb-assistant__suggestions">
            <button
              v-for="question in suggestions"
              :key="question"
              type="button"
              class="fcxweb-assistant__suggestion"
              @click="draft = question"
            >
              {{ question }}
            </button>
          </div>
          <textarea class="u-display-none" />
          <div v-for="(item, index) in messages" :key="index" class="fcxweb-assistant__message" :class="item.role">
            {{ item.content }}
          </div>
        </div>
        <div class="fcxweb-assistant__input">
          <a-textarea
            v-model:value="draft"
            placeholder="输入问题，Enter 发送，可直接粘贴截图"
            :auto-size="{ minRows: 1, maxRows: 3 }"
            @pressEnter="send"
          />
          <input class="u-display-none" type="file" accept="image/*" />
          <a-button type="primary" size="small" @click="send"><span>发送</span></a-button>
        </div>
      </div>
    </transition>

    <div class="fcxweb-assistant__bubble">
      <span class="fcxweb-assistant__tip">你好，我是智能助手</span>
      <div class="fcxweb-assistant__trigger" @click="open = !open">
        <AppIcon name="robot" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import AppIcon from "@/components/base/AppIcon.vue";

defineOptions({ name: "AssistantWidget" });

interface ChatMessage {
  role: "assistant" | "user";
  content: string;
}

const open = ref(false);
const draft = ref("");
const suggestions = [
  "怎么新增一台 Modbus 设备？",
  "报表设计器怎么用 SQL 查询？",
  "分析 1 号设备最近 24 小时温度数据并导出",
  "收不到告警通知怎么排查？"
];
const messages = ref<ChatMessage[]>([
  { role: "assistant", content: "你好，我是智能助手" }
]);

function send() {
  const text = draft.value.trim();
  if (!text) return;
  messages.value.push({ role: "user", content: text });
  messages.value.push({ role: "assistant", content: "已收到您的问题，正在为您处理。" });
  draft.value = "";
}
</script>

<style lang="scss">
.fcxweb-assistant {
  position: fixed;
  right: 24px;
  bottom: 56px;
  z-index: 999;

  &__bubble {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__tip {
    background: #fff;
    border-radius: 16px;
    padding: 6px 12px;
    font-size: 12px;
    color: #333;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    white-space: nowrap;
  }

  &__trigger {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: #1890ff;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
    cursor: pointer;
    box-shadow: 0 2px 10px rgba(24, 144, 255, 0.45);
  }

  &__panel {
    position: absolute;
    right: 0;
    bottom: 56px;
    width: 320px;
    height: 420px;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.16);
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 14px;
    background: #1890ff;
    color: #fff;
  }

  &__title {
    font-size: 14px;
    font-weight: 500;
  }

  &__body {
    flex: 1;
    overflow-y: auto;
    padding: 12px;
    background: #f5f7fa;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__message {
    max-width: 85%;
    padding: 8px 10px;
    border-radius: 6px;
    font-size: 13px;
    line-height: 1.5;
    word-break: break-word;

    &.assistant {
      background: #fff;
      color: #333;
      align-self: flex-start;
    }

    &.user {
      background: #1890ff;
      color: #fff;
      align-self: flex-end;
    }
  }

  &__input {
    display: flex;
    gap: 6px;
    padding: 8px;
    border-top: 1px solid #f0f0f0;
    background: #fff;
  }
}

.fcxweb-assistant-pop-enter-active,
.fcxweb-assistant-pop-leave-active {
  transition: opacity 0.2s, transform 0.2s;
}
.fcxweb-assistant-pop-enter-from,
.fcxweb-assistant-pop-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>
