<template>
  <div v-if="detail" class="ism-properties-section data-tab">
    <div class="prop-group-title">
      <span>数据绑定</span>
      <a-button size="small" type="primary" @click="addBind">添加绑定</a-button>
    </div>
    <div v-if="!binds.length" class="prop-empty">暂无数据绑定，点击“添加绑定”关联设备数据点或变量。</div>
    <div v-for="(bind, idx) in binds" :key="idx" class="prop-card">
      <div class="prop-card-head">
        <span>绑定 {{ idx + 1 }}</span>
        <a-button size="small" danger type="text" @click="removeBind(idx)">删除</a-button>
      </div>
      <div class="prop-row">
        <label>属性名 property</label>
        <a-select v-model:value="bind.property" size="small" @change="emit('change')">
          <a-select-option v-for="p in propertyOptions" :key="p" :value="p">{{ p }}</a-select-option>
        </a-select>
      </div>
      <div class="prop-row">
        <label>数据名称</label>
        <a-input v-model:value="bind.dataName" size="small" @change="emit('change')" />
      </div>
      <div class="prop-row">
        <label>数据 ID</label>
        <a-input v-model:value="bind.dataID" size="small" @change="emit('change')" />
      </div>
      <div class="prop-row prop-row-inline">
        <label>绑定设备</label>
        <a-switch :checked="!!bind.isBandDevice" size="small" @change="(v: any) => { bind.isBandDevice = v; emit('change'); }" />
      </div>
      <div class="prop-row">
        <label>设备 SN</label>
        <a-input v-model:value="bind.deviceSN" size="small" placeholder="设备序列号" @change="emit('change')" />
      </div>
      <div class="prop-row">
        <label>选择数据</label>
        <a-button size="small" block @click="emit('open-device-data', { mode: 'binding', bind })">从设备数据点选择</a-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

defineOptions({ name: "DataPropertiesTab" });

const props = defineProps<{
  detail: any;
}>();

const emit = defineEmits<{
  (e: "change"): void;
  (e: "open-device-data", payload: any): void;
}>();

const binds = computed<any[]>(() => {
  if (!props.detail) return [];
  if (!Array.isArray(props.detail.dataBind)) props.detail.dataBind = [];
  return props.detail.dataBind;
});

const propertyOptions = ["value", "text", "textContent", "visible", "color", "image", "url", "progress", "data"];

function addBind() {
  binds.value.push({
    property: "value",
    dataName: "",
    dataID: "",
    isBandDevice: false,
    deviceSN: ""
  });
  emit("change");
}

function removeBind(idx: number) {
  binds.value.splice(idx, 1);
  emit("change");
}
</script>
