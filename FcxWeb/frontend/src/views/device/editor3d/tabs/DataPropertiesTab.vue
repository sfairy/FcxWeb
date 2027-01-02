<template>
  <div v-if="item" class="data-bind-root">
    <div class="tab-section data-bind-section">
      <div class="tab-section-title">数据绑定</div>
      <form class="data-bind-form ant-form ant-form-horizontal" size="small">
        <div class="ant-row ant-form-item">
          <div class="ant-col ant-col-5 ant-form-item-label">
            <label title="数据名称">数据名称</label>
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
                    <i class="fas fa-database"></i><span>选择数据</span>
                  </a-button>
                </div>
              </span>
            </div>
          </div>
        </div>
        <div class="ant-row ant-form-item">
          <div class="ant-col ant-col-5 ant-form-item-label">
            <label title="绑定属性">绑定属性</label>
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
                  <a-select-option value="textContent">文本内容</a-select-option>
                  <a-select-option value="color">颜色</a-select-option>
                  <a-select-option value="opacity">透明度</a-select-option>
                  <a-select-option value="visible">显隐</a-select-option>
                  <a-select-option value="scale">缩放</a-select-option>
                </a-select>
              </span>
            </div>
          </div>
        </div>
      </form>
    </div>

    <div class="tab-section data-bind-section">
      <div class="tab-section-title">三坐标绑定</div>
      <form class="data-bind-form ant-form ant-form-horizontal" size="small">
        <template v-for="axis in axes" :key="axis">
          <div class="ant-row ant-form-item">
            <div class="ant-col ant-col-5 ant-form-item-label">
              <label :title="`位置${axis.toUpperCase()}`">位置{{ axis.toUpperCase() }}</label>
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
                      <i class="fas fa-database"></i><span>选择数据</span>
                    </a-button>
                  </div>
                </span>
              </div>
            </div>
          </div>
          <div class="ant-row ant-form-item">
            <div class="ant-col ant-col-5 ant-form-item-label">
              <label title="变换">变换</label>
            </div>
            <div class="ant-col ant-col-18 ant-form-item-control-wrapper">
              <div class="ant-form-item-control">
                <span class="ant-form-item-children">
                  <a-select
                    :value="positionBindings[axis]?.bindTransform || 'direct'"
                    style="width: 100%"
                    @update:value="(v: any) => patchPositionBinding(axis, { bindTransform: v })"
                  >
                    <a-select-option value="direct">直接</a-select-option>
                    <a-select-option value="scale">按比例缩放</a-select-option>
                    <a-select-option value="offset">加偏移量</a-select-option>
                  </a-select>
                </span>
              </div>
            </div>
          </div>
        </template>
      </form>
    </div>
  </div>
  <div v-else class="props-empty">请选择一个对象</div>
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
