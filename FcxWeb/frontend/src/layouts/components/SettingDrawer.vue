<template>
  <a-drawer
    class="setting-drawer"
    :title="$t('settingDrawer.title')"
    placement="right"
    :width="320"
    :open="open"
    :force-render="true"
    @close="$emit('update:open', false)"
  >
    <div class="setting-block">
      <h3>{{ $t('settingDrawer.style') }}</h3>
      <div class="setting-colors">
        <span
          v-for="color in themeColors"
          :key="color"
          class="setting-color"
          :class="{ active: theme.color === color }"
          :style="{ '--swatch-color': color }"
          @click="$emit('update:theme', { color })"
        />
      </div>
    </div>

    <div class="setting-block">
      <h3>{{ $t('settingDrawer.other') }}</h3>
      <div class="setting-row">
        <span>{{ $t('settingDrawer.colorWeak') }}</span>
        <a-switch
          :checked="theme.colorWeak"
          size="small"
          @change="(checked: boolean | string | number) => $emit('update:theme', { colorWeak: Boolean(checked) })"
        />
      </div>
    </div>

    <div class="setting-block">
      <h3>{{ $t('settingDrawer.animation') }}</h3>
      <div class="setting-row">
        <span>{{ $t('settingDrawer.disableAnimation') }}</span>
        <a-switch
          :checked="animation === 'disabled'"
          size="small"
          @change="(checked: boolean | string | number) => $emit('update:animation', checked ? 'disabled' : 'fade')"
        />
      </div>
      <div class="setting-row">
        <span>{{ $t('settingDrawer.animationEffect') }}</span>
        <a-select class="u-width-130px" :value="animation" size="small" @change="(value: string) => $emit('update:animation', value)">
          <a-select-option value="fade">{{ $t('settingDrawer.fade') }}</a-select-option>
          <a-select-option value="slide-left">{{ $t('settingDrawer.slideLeft') }}</a-select-option>
          <a-select-option value="slide-right">{{ $t('settingDrawer.slideRight') }}</a-select-option>
          <a-select-option value="zoom">{{ $t('settingDrawer.zoom') }}</a-select-option>
        </a-select>
      </div>
      <div class="setting-row">
        <span>{{ $t('settingDrawer.direction') }}</span>
        <a-select class="u-width-130px" :value="direction" size="small" @change="(value: string) => $emit('update:direction', value)">
          <a-select-option value="ltr">{{ $t('settingDrawer.ltr') }}</a-select-option>
          <a-select-option value="rtl">{{ $t('settingDrawer.rtl') }}</a-select-option>
        </a-select>
      </div>
    </div>

    <div class="setting-actions">
      <a-button type="primary" block @click="$emit('save')">{{ $t('settingDrawer.save') }}</a-button>
      <a-button block @click="$emit('reset')">{{ $t('settingDrawer.reset') }}</a-button>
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
.setting-drawer {
  .setting-block {
    margin-bottom: 24px;

    h3 {
      margin: 0 0 12px;
      font-size: 14px;
      font-weight: 500;
      color: rgba(0, 0, 0, 0.88);
    }
  }

  .setting-colors {
    display: flex;
    gap: 8px;
  }

  .setting-color {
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

  .setting-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
    font-size: 14px;
  }

  .setting-actions {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
}
</style>

