<template>
  <div v-if="detail" class="ism-properties-section data-tab">
    <div class="prop-group-title">
      <span>{{ $t('editor.auto.f02d670b71') }}</span>
      <a-button size="small" type="primary" @click="addBind">{{ $t('editor.auto.9b4a4c7b56') }}</a-button>
    </div>
    <div v-if="!binds.length" class="prop-empty">{{ $t('editor.auto.3d1d6c24d3') }}</div>
    <div v-for="(bind, idx) in binds" :key="idx" class="prop-card">
      <div class="prop-card-head">
        <span>{{ $t('editor.auto.6aed7c48be') }}{{ idx + 1 }}</span>
        <a-button size="small" danger type="text" @click="removeBind(idx)">{{ $t('editor.auto.3755f56f2f') }}</a-button>
      </div>
      <div class="prop-row">
        <label>{{ $t('editor.auto.50ddd66b9c') }}</label>
        <a-select v-model:value="bind.property" size="small" @change="emit('change')">
          <a-select-option v-for="p in propertyOptions" :key="p" :value="p">{{ p }}</a-select-option>
        </a-select>
      </div>
      <div class="prop-row">
        <label>{{ $t('editor.auto.391a2bdd78') }}</label>
        <a-input v-model:value="bind.dataName" size="small" @change="emit('change')" />
      </div>
      <div class="prop-row">
        <label>{{ $t('editor.auto.8660e24f3d') }}</label>
        <a-input v-model:value="bind.dataID" size="small" @change="emit('change')" />
      </div>
      <div class="prop-row prop-row-inline">
        <label>{{ $t('editor.auto.ff50e6883e') }}</label>
        <a-switch :checked="!!bind.isBandDevice" size="small" @change="(v: any) => { bind.isBandDevice = v; emit('change'); }" />
      </div>
      <div class="prop-row">
        <label>{{ $t('editor.auto.2e4a5e849e') }}</label>
        <a-input v-model:value="bind.deviceSN" size="small" :placeholder="$t('editor.auto.0e052ec218')" @change="emit('change')" />
      </div>
      <div class="prop-row">
        <label>{{ $t('editor.auto.d230e22c32') }}</label>
        <a-button size="small" block @click="emit('open-device-data', { mode: 'binding', bind })">{{ $t('editor.auto.8e712983d2') }}</a-button>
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
