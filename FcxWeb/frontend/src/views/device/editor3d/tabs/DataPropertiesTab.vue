<template>
  <div v-if="item" class="data-bind-root">
    <div class="tab-section data-bind-section">
      <div class="tab-section-title">{{ $t('editor.auto.dataBinding') }}</div>
      <form class="data-bind-form ant-form ant-form-horizontal" size="small">
        <div class="ant-row ant-form-item">
          <div class="ant-col ant-col-5 ant-form-item-label">
            <label :title="$t('editor.auto.dataName')">{{ $t('editor.auto.dataName') }}</label>
          </div>
          <div class="ant-col ant-col-18 ant-form-item-control-wrapper">
            <div class="ant-form-item-control">
              <span class="ant-form-item-children">
                <div class="data-select-group">
                  <input
                    class="ant-input ant-input-disabled"
                    type="text"
                    disabled
                    :value="item.dataName || item.dataID || ''"
                    placeholder=""
                  />
                  <a-button type="primary" @click="emit('open-device-data', { __mode: '3dMain', objectId: item.id })">
                    <i class="fas fa-database"></i><span>{{ $t('editor.auto.selectData') }}</span>
                  </a-button>
                </div>
              </span>
            </div>
          </div>
        </div>
        <div class="ant-row ant-form-item">
          <div class="ant-col ant-col-5 ant-form-item-label">
            <label :title="$t('editor.auto.bindProperties')">{{ $t('editor.auto.bindProperties') }}</label>
          </div>
          <div class="ant-col ant-col-18 ant-form-item-control-wrapper">
            <div class="ant-form-item-control">
              <span class="ant-form-item-children">
                <a-select
                  allow-clear
                  :value="item.bindProp || undefined"
                  style="width: 100%"
                  @update:value="(v: any) => emit('update', { bindProp: v })"
                >
                  <a-select-option value="textContent">{{ $t('editor.auto.textContent') }}</a-select-option>
                  <a-select-option value="color">{{ $t('editor.auto.color') }}</a-select-option>
                  <a-select-option value="opacity">{{ $t('editor.auto.opacityLabel') }}</a-select-option>
                  <a-select-option value="visible">{{ $t('editor.auto.visibility') }}</a-select-option>
                  <a-select-option value="scale">{{ $t('editor.auto.scale') }}</a-select-option>
                </a-select>
              </span>
            </div>
          </div>
        </div>
      </form>
    </div>

    <div class="tab-section data-bind-section">
      <div class="tab-section-title">{{ $t('editor.auto.threeAxisBinding') }}</div>
      <form class="data-bind-form ant-form ant-form-horizontal" size="small">
        <template v-for="axis in axes" :key="axis">
          <div class="ant-row ant-form-item">
            <div class="ant-col ant-col-5 ant-form-item-label">
              <label :title="$t('editor.auto.positionAxisTitle', { p0: axis.toUpperCase() })">{{ $t('editor.auto.axisPositionLabel') }}{{ axis.toUpperCase() }}</label>
            </div>
            <div class="ant-col ant-col-18 ant-form-item-control-wrapper">
              <div class="ant-form-item-control">
                <span class="ant-form-item-children">
                  <div class="data-select-group">
                    <input
                      class="ant-input ant-input-disabled"
                      type="text"
                      disabled
                      :value="positionBindings[axis]?.dataName || positionBindings[axis]?.dataID || ''"
                      placeholder=""
                    />
                    <a-button
                      type="primary"
                      @click="emit('open-device-data', { __mode: '3dAxis', objectId: item.id, axis })"
                    >
                      <i class="fas fa-database"></i><span>{{ $t('editor.auto.selectData') }}</span>
                    </a-button>
                  </div>
                </span>
              </div>
            </div>
          </div>
          <div class="ant-row ant-form-item">
            <div class="ant-col ant-col-5 ant-form-item-label">
              <label :title="$t('editor.auto.transform')">{{ $t('editor.auto.transform') }}</label>
            </div>
            <div class="ant-col ant-col-18 ant-form-item-control-wrapper">
              <div class="ant-form-item-control">
                <span class="ant-form-item-children">
                  <a-select
                    :value="positionBindings[axis]?.bindTransform || 'direct'"
                    style="width: 100%"
                    @update:value="(v: any) => patchPositionBinding(axis, { bindTransform: v })"
                  >
                    <a-select-option value="direct">{{ $t('editor.auto.direct') }}</a-select-option>
                    <a-select-option value="scale">{{ $t('editor.auto.scaleProportionally') }}</a-select-option>
                    <a-select-option value="offset">{{ $t('editor.auto.addOffset') }}</a-select-option>
                  </a-select>
                </span>
              </div>
            </div>
          </div>
        </template>
      </form>
    </div>
  </div>
  <div v-else class="props-empty">{{ $t('editor.auto.pleaseSelectAnObject') }}</div>
</template>

<script setup lang="ts">
import { computed } from "vue";

defineOptions({ name: "Editor3DDataPropertiesTab" });

const props = defineProps<{ item: any }>();
const emit = defineEmits<{
  (e: "update", patch: Record<string, any>): void;
  (e: "open-device-data", payload: any): void;
}>();

const axes = ["x", "y", "z"] as const;
const positionBindings = computed<Record<string, any>>(() => {
  const raw = props.item?.positionBindings || {};
  return {
    x: { dataID: "", dataName: "", bindTransform: "direct", bindScale: 1, bindOffset: 0, ...(raw.x || {}) },
    y: { dataID: "", dataName: "", bindTransform: "direct", bindScale: 1, bindOffset: 0, ...(raw.y || {}) },
    z: { dataID: "", dataName: "", bindTransform: "direct", bindScale: 1, bindOffset: 0, ...(raw.z || {}) }
  };
});

function patchPositionBinding(axis: string, patch: Record<string, any>) {
  emit("update", {
    positionBindings: {
      ...positionBindings.value,
      [axis]: { ...positionBindings.value[axis], ...patch }
    }
  });
}
</script>

<style src="@/styles/views/device/editor3d/tabs/DataPropertiesTab.css" scoped></style>
