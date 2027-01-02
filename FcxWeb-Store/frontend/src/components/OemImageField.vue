<template>
  <div class="oem-image-field">
    <div class="oem-image-controls">
      <div
        class="oem-image-preview"
        :class="[variant, { empty: !hasPreview, clickable: hasPreview }]"
        @click="openPreview"
      >
        <img v-if="hasPreview" :src="modelValue" :alt="label" />
        <span v-else class="oem-image-empty-text">{{ emptyText }}</span>
      </div>
      <div class="oem-image-editor">
        <div class="oem-image-actions">
          <a-button :loading="processing" size="small" type="primary" @click="chooseFile">
            <template #icon><UploadOutlined /></template>
            {{ hasPreview ? "替换图片" : "上传图片" }}
          </a-button>
          <a-button :disabled="!hasPreview" size="small" @click="openPreview">预览</a-button>
          <a-button v-if="modelValue" danger size="small" @click="clearValue">移除</a-button>
          <span v-if="hasPreview" class="oem-image-meta">{{ metaText }}</span>
        </div>
        <a-input
          :placeholder="placeholderText"
          :value="inputValue"
          allow-clear
          class="oem-image-input"
          @update:value="onInput"
        />
        <p class="oem-image-tip">支持上传 PNG / JPG / WebP（自动压缩为 Base64 写入 license.lic），也可直接填写图片地址。</p>
      </div>
    </div>
    <input
      ref="fileInput"
      accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
      class="hidden-file-input"
      type="file"
      @change="onFileChange"
    />

    <a-modal
      v-model:open="previewOpen"
      :footer="null"
      :title="`${label} 预览`"
      :width="modalWidth"
      centered
    >
      <div class="oem-image-modal" :class="variant">
        <img v-if="hasPreview" :src="modelValue" :alt="label" />
        <a-empty v-else description="暂无图片" />
      </div>
      <div v-if="hasPreview" class="oem-image-modal-meta">
        <span>{{ metaText }}</span>
        <span class="mono-text">{{ previewSource }}</span>
      </div>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { message } from "ant-design-vue";
import { UploadOutlined } from "@ant-design/icons-vue";
import { fileToImageDataUrl, formatBytes, imageSourceSize, isImageSource } from "@/utils/image";
import { errorMessage } from "@/utils/error";

type FieldVariant = "logo" | "loginBg" | "systemBg";

const props = withDefaults(
  defineProps<{
    modelValue: string;
    label: string;
    variant?: FieldVariant;
    placeholder?: string;
    emptyText?: string;
    maxWidth?: number;
    maxHeight?: number;
  }>(),
  {
    variant: "logo",
    placeholder: "",
    emptyText: "暂无图片",
    maxWidth: 0,
    maxHeight: 0
  }
);

const emit = defineEmits<{ (event: "update:modelValue", value: string): void }>();

const fileInput = ref<HTMLInputElement | null>(null);
const processing = ref(false);
const previewOpen = ref(false);

const hasPreview = computed<boolean>(() => isImageSource(props.modelValue));
const isDataUri = computed<boolean>(() => /^data:image\//i.test(String(props.modelValue || "").trim()));
const inputValue = computed<string>(() => (isDataUri.value ? "" : String(props.modelValue || "")));
const placeholderText = computed<string>(() => {
  if (isDataUri.value) return "已嵌入 Base64 图片，上传新图片可替换，或直接输入图片地址";
  return props.placeholder || "https://... 或 /static/image.png";
});
const metaText = computed<string>(() => {
  if (!hasPreview.value) return "";
  if (isDataUri.value) return `已嵌入 Base64 图片 · 约 ${formatBytes(imageSourceSize(props.modelValue))}`;
  return "外部图片地址";
});
const previewSource = computed<string>(() => {
  const value = String(props.modelValue || "");
  if (!isDataUri.value) return value;
  return `${value.slice(0, 48)}…`;
});
const modalWidth = computed<number>(() => (props.variant === "logo" ? 520 : 860));

const DEFAULT_LIMITS: Record<FieldVariant, { maxWidth: number; maxHeight: number; preserveAlpha: boolean }> = {
  logo: { maxWidth: 512, maxHeight: 512, preserveAlpha: true },
  loginBg: { maxWidth: 1200, maxHeight: 800, preserveAlpha: false },
  systemBg: { maxWidth: 1600, maxHeight: 1200, preserveAlpha: false }
};

function chooseFile(): void {
  fileInput.value?.click();
}

async function onFileChange(event: Event): Promise<void> {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0];
  target.value = "";
  if (!file) return;
  processing.value = true;
  try {
    const limits = DEFAULT_LIMITS[props.variant];
    const result = await fileToImageDataUrl(file, {
      maxWidth: props.maxWidth || limits.maxWidth,
      maxHeight: props.maxHeight || limits.maxHeight,
      preserveAlpha: limits.preserveAlpha,
      quality: 0.82
    });
    emit("update:modelValue", result.dataUrl);
    message.success(`图片已处理：${result.width}×${result.height}，约 ${formatBytes(result.size)}`);
  } catch (error) {
    message.error(errorMessage(error, "图片处理失败"));
  } finally {
    processing.value = false;
  }
}

function onInput(value: string): void {
  emit("update:modelValue", String(value ?? "").trim());
}

function clearValue(): void {
  emit("update:modelValue", "");
}

function openPreview(): void {
  if (!hasPreview.value) return;
  previewOpen.value = true;
}
</script>
