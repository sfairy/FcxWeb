<template>
  <a-drawer
    class="fcxweb-setting-drawer"
    title="系统设置"
    placement="right"
    :width="320"
    :open="open"
    :force-render="true"
    @close="$emit('update:open', false)"
  >
    <div class="fcxweb-setting-block">
      <h3>整体风格设置</h3>
      <div class="fcxweb-setting-colors">
        <span
          v-for="color in themeColors"
          :key="color"
          class="fcxweb-setting-color"
          :class="{ active: theme.color === color }"
          :style="{ '--swatch-color': color }"
          @click="$emit('update:theme', { color })"
        />
      </div>
    </div>

    <div class="fcxweb-setting-block">
      <h3>其他设置</h3>
      <div class="fcxweb-setting-row">
        <span>色弱模式</span>
        <a-switch
          :checked="theme.colorWeak"
          size="small"
          @change="(checked: boolean | string | number) => $emit('update:theme', { colorWeak: Boolean(checked) })"
        />
      </div>
    </div>

    <div class="fcxweb-setting-block">
      <h3>页面切换动画</h3>
      <div class="fcxweb-setting-row">
        <span>禁用动画</span>
        <a-switch
          :checked="animation === 'disabled'"
          size="small"
          @change="(checked: boolean | string | number) => $emit('update:animation', checked ? 'disabled' : 'fade')"
        />
      </div>
      <div class="fcxweb-setting-row">
        <span>动画效果</span>
        <a-select class="u-width-130px" :value="animation" size="small" @change="(value: string) => $emit('update:animation', value)">
          <a-select-option value="fade">渐隐渐现</a-select-option>
          <a-select-option value="slide-left">向左滑入</a-select-option>
          <a-select-option value="slide-right">向右滑入</a-select-option>
          <a-select-option value="zoom">缩放</a-select-option>
        </a-select>
      </div>
      <div class="fcxweb-setting-row">
        <span>动画方向</span>
        <a-select class="u-width-130px" :value="direction" size="small" @change="(value: string) => $emit('update:direction', value)">
          <a-select-option value="ltr">从左到右</a-select-option>
          <a-select-option value="rtl">从右到左</a-select-option>
        </a-select>
      </div>
    </div>

    <div class="fcxweb-setting-actions">
      <a-button type="primary" block @click="$emit('save')">保存配置</a-button>
      <a-button block @click="$emit('reset')">重置配置</a-button>
    </div>
  </a-drawer>
</template>

<script setup lang="ts">
import type { DynamicRecord } from "@/types/dynamic";

defineOptions({ name: "SettingDrawer" });

defineProps<{
  open?: boolean;
  theme: DynamicRecord;
  animation?: string;
  direction?: string;
}>();

defineEmits<{
  (event: "update:open", value: boolean): void;
  (event: "update:theme", value: DynamicRecord): void;
  (event: "update:animation", value: string): void;
  (event: "update:direction", value: string): void;
  (event: "save"): void;
  (event: "reset"): void;
}>();

const themeColors = ["#1890ff", "#f5222d", "#52c41a", "#fa8c16", "#722ed1", "#13c2c2"];
</script>

<style lang="scss">
.fcxweb-setting-drawer {
  .fcxweb-setting-block {
    margin-bottom: 24px;

    h3 {
      margin: 0 0 12px;
      font-size: 14px;
      font-weight: 500;
      color: rgba(0, 0, 0, 0.88);
    }
  }

  .fcxweb-setting-colors {
    display: flex;
    gap: 8px;
  }

  .fcxweb-setting-color {
    width: 20px;
    height: 20px;
    background: var(--swatch-color);
    border-radius: 2px;
    cursor: pointer;
    display: inline-block;
    position: relative;

    &.active::after {
      content: "";
      position: absolute;
      inset: -3px;
      border: 1px solid currentColor;
      border-radius: 3px;
      color: inherit;
      box-shadow: 0 0 0 1px #fff inset;
    }
  }

  .fcxweb-setting-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
    font-size: 14px;
  }

  .fcxweb-setting-actions {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
}
</style>
