<template>
  <a-modal :open="open" :title="$t('editor.auto.aiSceneGeneration')" width="860px" :footer="null" @cancel="close">
    <div class="ai-scene-dialog">
      <div class="ai-scene-left">
        <div class="prop-group-title">{{ $t('editor.auto.describeThePrompt') }}</div>
        <a-textarea v-model:value="prompt" :rows="6" :placeholder="$t('editor.auto.aiPromptPlaceholder')" />
        <div class="ai-prompt-list">
          <button v-for="p in defaultPrompts" :key="p" type="button" class="ai-prompt-item" @click="prompt = p">{{ p }}</button>
        </div>
        <div class="ai-image-list">
          <div v-for="(img, idx) in images" :key="idx" class="ai-image-item">
            <img :src="img" :alt="$t('editor.auto.referenceImage')" />
            <button type="button" class="ai-image-remove" @click="images.splice(idx, 1)">×</button>
          </div>
          <label v-if="images.length < 4" class="ai-image-add">
            <span>{{ $t('editor.auto.addReferenceImageLabel') }}{{ images.length }}/4</span>
            <input type="file" accept="image/*" hidden @change="onFileChange" />
          </label>
        </div>
        <div class="ai-scene-hint">{{ $t('editor.auto.referenceImageUploadHint') }}</div>
      </div>
      <div class="ai-scene-right">
        <div class="ai-scene-row">
          <label>{{ $t('editor.auto.canvasWidth') }}</label>
          <a-input-number v-model:value="width" :min="300" :max="7680" size="small" />
        </div>
        <div class="ai-scene-row">
          <label>{{ $t('editor.auto.canvasHeight') }}</label>
          <a-input-number v-model:value="height" :min="300" :max="4320" size="small" />
        </div>
        <div class="ai-scene-row">
          <label>{{ $t('editor.auto.generationMode') }}</label>
          <a-radio-group v-model:value="mode" size="small">
            <a-radio-button value="replace">{{ $t('editor.auto.replaceCurrentPage') }}</a-radio-button>
            <a-radio-button value="append">{{ $t('editor.auto.appendToCurrentPage') }}</a-radio-button>
          </a-radio-group>
        </div>
        <a-alert v-if="errorText" type="error" :message="errorText" show-icon />
        <a-button type="primary" block :loading="generating" class="ai-scene-generate" @click="generate">
          {{ generating ? $t('editor.auto.aiGenerating') : $t('editor.auto.startGenerating') }}
        </a-button>
        <a-button block @click="close">{{ $t('editor.auto.cancel') }}</a-button>
      </div>
    </div>
  </a-modal>
</template>

<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from "vue";
import * as AiApi from "@/api/services/AiApi";
import { message } from "@/utils/feedback";
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

defineOptions({ name: "AiSceneDialog" });

const props = withDefaults(defineProps<{ open?: boolean; defaultWidth?: number; defaultHeight?: number }>(), {
  open: false,
  defaultWidth: 1920,
  defaultHeight: 1080
});

const emit = defineEmits<{
  (e: "update:open", v: boolean): void;
  (e: "apply", payload: { cells: any[]; layer?: any; mode: "replace" | "append" }): void;
}>();

const defaultPrompts = [
  t('editor.auto.aiPromptExampleSmartPark'),
  t('editor.auto.aiPromptExampleWaterTreatment'),
  t('editor.auto.aiPromptExampleFactory')
];

const prompt = ref(defaultPrompts[0]);
const images = ref<string[]>([]);
const width = ref(props.defaultWidth);
const height = ref(props.defaultHeight);
const mode = ref<"replace" | "append">("append");
const generating = ref(false);
const errorText = ref("");

watch(
  () => props.open,
  (v) => {
    if (v) {
      errorText.value = "";
      window.addEventListener("paste", onPaste);
    } else {
      window.removeEventListener("paste", onPaste);
    }
  }
);
onBeforeUnmount(() => window.removeEventListener("paste", onPaste));

function close() {
  emit("update:open", false);
}

function onFileChange(event: Event) {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  if (file) addImage(file);
  input.value = "";
}

function onPaste(event: ClipboardEvent) {
  if (!props.open) return;
  const items = event.clipboardData?.items || [];
  for (const item of items) {
    if (item.type.startsWith("image/")) {
      const file = item.getAsFile();
      if (file) addImage(file);
    }
  }
}

function addImage(file: File) {
  if (images.value.length >= 4) {
    message.warning(t('editor.auto.referenceImageLimitHint'));
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const maxEdge = 1024;
      const scale = Math.min(1, maxEdge / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d")?.drawImage(img, 0, 0, canvas.width, canvas.height);
      images.value.push(canvas.toDataURL("image/jpeg", 0.8));
    };
    img.onerror = () => images.value.push(String(reader.result || ""));
    img.src = String(reader.result || "");
  };
  reader.readAsDataURL(file);
}

async function generate() {
  if (!prompt.value.trim()) {
    message.warning(t('editor.auto.pleaseEnterASceneDescription'));
    return;
  }
  generating.value = true;
  errorText.value = "";
  try {
    const res: any = await (AiApi as any).ai2dGenerate({
      prompt: prompt.value,
      images: images.value,
      mode: mode.value,
      width: width.value,
      height: height.value
    });
    const data = res?.data || {};
    if (data.code !== undefined && Number(data.code) < 0) {
      errorText.value = String(data.msg || t('editor.auto.aiGenerationFailed'));
      return;
    }
    let payload: any = data.data || data.result || data.scene || data;
    if (typeof payload === "string") {
      try {
        payload = JSON.parse(payload);
      } catch {
        payload = null;
      }
    }
    const cells = payload?.components?.cells || payload?.cells || payload?.LayerData?.components?.cells;
    if (!Array.isArray(cells) || !cells.length) {
      errorText.value = t('editor.auto.aiMissingCellsDataMessage');
      return;
    }
    emit("apply", { cells, layer: payload?.layer || payload?.LayerData?.layer, mode: mode.value });
    message.success(t('editor.auto.generatedComponentsMessage', { p0: cells.length }));
    close();
  } catch (e: any) {
    errorText.value = e?.response?.data?.msg || e?.message || t('editor.auto.aiSceneServiceUnavailable');
  } finally {
    generating.value = false;
  }
}
</script>
