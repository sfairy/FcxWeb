<template>
  <div v-if="detail" class="ism-properties-section data-tab">
    <div class="prop-group-title">
      <span>{{ $t('editor.auto.dataBinding') }}</span>
      <a-button size="small" type="primary" @click="addBind">{{ $t('editor.auto.addBind') }}</a-button>
    </div>
    <div v-if="!binds.length" class="prop-empty">{{ $t('editor.auto.noDataBindingsHint') }}</div>
    <div v-for="(bind, idx) in binds" :key="idx" class="prop-card">
      <div class="prop-card-head">
        <span>{{ $t('editor.auto.bind') }}{{ idx + 1 }}</span>
        <a-button size="small" danger type="text" @click="removeBind(idx)">{{ $t('editor.auto.delete') }}</a-button>
      </div>
      <div class="prop-row">
        <label>{{ $t('editor.auto.propertyNameLabel') }}</label>
        <a-select v-model:value="bind.property" size="small" @change="emit('change')">
          <a-select-option v-for="p in propertyOptions" :key="p" :value="p">{{ p }}</a-select-option>
        </a-select>
      </div>
      <div class="prop-row">
        <label>{{ $t('editor.auto.dataName') }}</label>
        <a-input v-model:value="bind.dataName" size="small" @change="emit('change')" />
      </div>
      <div class="prop-row">
        <label>{{ $t('editor.auto.dataId') }}</label>
        <a-input v-model:value="bind.dataID" size="small" @change="emit('change')" />
      </div>
      <div class="prop-row prop-row-inline">
        <label>{{ $t('editor.auto.bindDevice') }}</label>
        <a-switch :checked="!!bind.isBandDevice" size="small" @change="(v: any) => { bind.isBandDevice = v; emit('change'); }" />
      </div>
      <div class="prop-row">
        <label>{{ $t('editor.auto.deviceSn') }}</label>
        <a-input v-model:value="bind.deviceSN" size="small" :placeholder="$t('editor.auto.deviceSerialNumber')" @change="emit('change')" />
      </div>
      <div class="prop-row">
        <label>{{ $t('editor.auto.selectData') }}</label>
        <a-button size="small" block @click="emit('open-device-data', { mode: 'binding', bind })">{{ $t('editor.auto.selectFromDeviceDataPoints') }}</a-button>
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
