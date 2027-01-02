<template>
  <div v-if="item" class="props-form style-props-form">
    <div class="tab-section">
      <div class="tab-section-title">{{ $t('editor.auto.basicInformation') }}</div>
      <form class="ant-form ant-form-horizontal" size="small">
        <div class="ant-row ant-form-item">
          <div class="ant-col ant-col-6 ant-form-item-label">
            <label :title="$t('editor.auto.name')">{{ $t('editor.auto.name') }}</label>
          </div>
          <div class="ant-col ant-col-17 ant-form-item-control-wrapper">
            <div class="ant-form-item-control">
              <span class="ant-form-item-children">
                <a-input :value="item.name" :placeholder="$t('editor.auto.objectName')" @update:value="(v: string) => emit('update', { name: v })" />
              </span>
            </div>
          </div>
        </div>
        <div class="ant-row ant-form-item">
          <div class="ant-col ant-col-6 ant-form-item-label">
            <label :title="$t('editor.auto.visibilityLabel')">{{ $t('editor.auto.visibilityLabel') }}</label>
          </div>
          <div class="ant-col ant-col-17 ant-form-item-control-wrapper">
            <div class="ant-form-item-control">
              <span class="ant-form-item-children">
                <a-switch :checked="item.visible !== false" @update:checked="(v: boolean) => emit('update', { visible: v })" />
              </span>
            </div>
          </div>
        </div>
      </form>
    </div>

    <div class="tab-section">
      <div class="tab-section-title">{{ $t('editor.auto.transform') }}</div>
      <form class="ant-form ant-form-horizontal" size="small">
        <div v-for="axis in xyz" :key="`pos-${axis}`" class="ant-row ant-form-item">
          <div class="ant-col ant-col-6 ant-form-item-label">
            <label :title="$t('editor.auto.positionAxisTitle', { p0: axis.toUpperCase() })">{{ $t('editor.auto.axisPositionLabel') }}{{ axis.toUpperCase() }}</label>
          </div>
          <div class="ant-col ant-col-17 ant-form-item-control-wrapper">
            <div class="ant-form-item-control">
              <span class="ant-form-item-children">
                <a-input-number
                  :value="roundNum(item[axis])"
                  :step="0.5"
                  style="width: 100%"
                  @update:value="(v: any) => emit('update', { [axis]: Number(v) || 0 })"
                />
              </span>
            </div>
          </div>
        </div>
        <div v-for="axis in rotAxes" :key="`rot-${axis}`" class="ant-row ant-form-item">
          <div class="ant-col ant-col-6 ant-form-item-label">
            <label :title="$t('editor.auto.rotateAxisLabel', { p0: axis.slice(1).toUpperCase() })">{{ $t('editor.auto.rotate') }}{{ axis.slice(1).toUpperCase() }}</label>
          </div>
          <div class="ant-col ant-col-17 ant-form-item-control-wrapper">
            <div class="ant-form-item-control">
              <span class="ant-form-item-children">
                <a-input-number
                  :value="roundNum(item[axis])"
                  :step="5"
                  style="width: 100%"
                  @update:value="(v: any) => emit('update', { [axis]: Number(v) || 0 })"
                />
              </span>
            </div>
          </div>
        </div>
        <div v-for="axis in sclAxes" :key="`scl-${axis}`" class="ant-row ant-form-item">
          <div class="ant-col ant-col-6 ant-form-item-label">
            <label :title="$t('editor.auto.scaleAxisLabel', { p0: axis.slice(1).toUpperCase() })">{{ $t('editor.auto.scale') }}{{ axis.slice(1).toUpperCase() }}</label>
          </div>
          <div class="ant-col ant-col-17 ant-form-item-control-wrapper">
            <div class="ant-form-item-control">
              <span class="ant-form-item-children">
                <a-input-number
                  :value="roundNum(item[axis], 3)"
                  :step="0.1"
                  :min="0.001"
                  style="width: 100%"
                  @update:value="(v: any) => emit('update', { [axis]: Number(v) || 0.001 })"
                />
              </span>
            </div>
          </div>
        </div>
      </form>
    </div>

    <template v-if="isOverlay">
      <div class="tab-section">
        <div class="tab-section-title">{{ overlayTitle }}{{ $t('editor.auto.styleTab') }}</div>
        <div class="section-body">
          <template v-if="is2DOverlay">
            <div class="form-row hint-row">{{ $t('editor.auto.overlay2dAnchorHint') }}</div>
          </template>
          <template v-else>
            <div class="form-grid-2">
              <div class="form-row">
                <label>{{ $t('editor.auto.widthPx') }}</label>
                <a-input-number :value="item.uiWidth ?? 180" :min="10" :step="10" style="width: 100%" @update:value="(v: any) => emit('update', { uiWidth: Number(v) || 10 })" />
              </div>
              <div class="form-row">
                <label>{{ $t('editor.auto.heightPx') }}</label>
                <a-input-number :value="item.uiHeight ?? 40" :min="10" :step="10" style="width: 100%" @update:value="(v: any) => emit('update', { uiHeight: Number(v) || 10 })" />
              </div>
              <div class="form-row">
                <label>X</label>
                <a-input-number :value="item.uiX ?? 24" :step="10" style="width: 100%" @update:value="(v: any) => emit('update', { uiX: Number(v) || 0 })" />
              </div>
              <div class="form-row">
                <label>Y</label>
                <a-input-number :value="item.uiY ?? 24" :step="10" style="width: 100%" @update:value="(v: any) => emit('update', { uiY: Number(v) || 0 })" />
              </div>
              <div class="form-row">
                <label>{{ $t('editor.auto.rotateDeg') }}</label>
                <a-input-number :value="item.uiRotation ?? 0" :step="5" style="width: 100%" @update:value="(v: any) => emit('update', { uiRotation: Number(v) || 0 })" />
              </div>
            </div>
          </template>

          <template v-if="item.type === 'uiLabel'">
            <div class="form-row">
              <label>{{ $t('editor.auto.labelText') }}</label>
              <a-textarea :value="item.textContent ?? ''" :rows="2" @update:value="(v: string) => emit('update', { textContent: v })" />
            </div>
            <div class="form-grid-2">
              <div class="form-row">
                <label>{{ $t('editor.auto.fontSizeLabel') }}</label>
                <a-input-number :value="item.fontSize ?? 24" :min="8" :step="1" style="width: 100%" @update:value="(v: any) => emit('update', { fontSize: Number(v) || 14 })" />
              </div>
              <div class="form-row">
                <label>{{ $t('editor.auto.font') }}</label>
                <a-select :value="item.labelFontFamily || '系统默认'" style="width: 100%" @update:value="(v: any) => emit('update', { labelFontFamily: v })">
                  <a-select-option v-for="f in fontOptions" :key="f" :value="f">{{ f }}</a-select-option>
                </a-select>
              </div>
              <div class="form-row">
                <label>{{ $t('editor.auto.textColor') }}</label>
                <input type="color" class="color-input" :value="safeColor(item.color, '#ffffff')" @input="(e: any) => emit('update', { color: e.target.value })" />
              </div>
              <div class="form-row">
                <label>{{ $t('editor.auto.labelOpacity') }}</label>
                <a-input-number :value="item.labelOpacity ?? 1" :min="0" :max="1" :step="0.1" style="width: 100%" @update:value="(v: any) => emit('update', { labelOpacity: Number(v) })" />
              </div>
            </div>
            <div class="form-row">
              <label>{{ $t('editor.auto.backgroundColor') }}</label>
              <div class="color-with-input">
                <input type="color" class="color-input" :value="safeColor(item.textBgColor, '#000000')" @input="(e: any) => emit('update', { textBgColor: e.target.value + bgAlphaHex })" />
                <a-input :value="item.textBgColor ?? '#00000000'" style="flex: 1" @update:value="(v: string) => emit('update', { textBgColor: v })" />
              </div>
            </div>
            <div class="form-row switch-row">
              <label>{{ $t('editor.auto.labelBorder') }}</label>
              <a-switch :checked="!!item.labelShowBorder" @update:checked="(v: boolean) => emit('update', { labelShowBorder: v })" />
            </div>
            <div v-if="item.labelShowBorder" class="form-grid-2">
              <div class="form-row">
                <label>{{ $t('editor.auto.borderColor') }}</label>
                <input type="color" class="color-input" :value="safeColor(item.labelBorderColor, '#ffffff')" @input="(e: any) => emit('update', { labelBorderColor: e.target.value })" />
              </div>
              <div class="form-row">
                <label>{{ $t('editor.auto.borderWidth') }}</label>
                <a-input-number :value="item.labelBorderWidth ?? 1" :min="1" :step="1" style="width: 100%" @update:value="(v: any) => emit('update', { labelBorderWidth: Number(v) || 1 })" />
              </div>
            </div>
            <div class="form-row switch-row">
              <label>{{ $t('editor.auto.alwaysFaceCamera') }}</label>
              <a-switch :checked="item.labelFaceCamera !== false" @update:checked="(v: boolean) => emit('update', { labelFaceCamera: v })" />
            </div>
          </template>

          <template v-if="item.type === 'uiImage'">
            <div class="form-row">
              <label>{{ $t('editor.auto.imageAddress') }}</label>
              <a-input :value="item.imageUrl || item.mediaUrl || ''" :placeholder="$t('editor.auto.imageUrlOrBase64Hint')" @update:value="(v: string) => emit('update', { imageUrl: v, mediaUrl: v })" />
            </div>
            <div class="form-row">
              <label>{{ $t('editor.auto.uploadImage') }}</label>
              <input type="file" accept="image/*" @change="onUploadImage" />
            </div>
            <div v-if="item.imageUrl || item.mediaUrl" class="form-row">
              <img :src="item.imageUrl || item.mediaUrl" alt="preview" class="image-preview" />
            </div>
          </template>

          <template v-if="item.type === 'webEmbed'">
            <div class="form-row">
              <label>{{ $t('editor.auto.webAddress') }}</label>
              <a-input :value="item.webUrl || item.mediaUrl || ''" placeholder="https://..." @update:value="(v: string) => emit('update', { webUrl: v, mediaUrl: v })" />
            </div>
          </template>

          <template v-if="item.type === 'video3d'">
            <div class="form-row">
              <label>{{ $t('editor.auto.videoUrl') }}</label>
              <a-input :value="item.videoUrl || item.mediaUrl || ''" placeholder="rtsp:// / https://...mp4" @update:value="(v: string) => emit('update', { videoUrl: v, mediaUrl: v })" />
            </div>
            <div class="form-row">
              <label>{{ $t('editor.auto.coverUrl') }}</label>
              <a-input :value="item.imageUrl || ''" @update:value="(v: string) => emit('update', { imageUrl: v })" />
            </div>
            <div class="form-row switch-row">
              <label>{{ $t('editor.auto.autoplay') }}</label>
              <a-switch :checked="item.mediaAutoplay !== false" @update:checked="(v: boolean) => emit('update', { mediaAutoplay: v })" />
            </div>
            <div class="form-row switch-row">
              <label>{{ $t('editor.auto.loopPlayback') }}</label>
              <a-switch :checked="item.mediaLoop !== false" @update:checked="(v: boolean) => emit('update', { mediaLoop: v })" />
            </div>
            <div class="form-row switch-row">
              <label>{{ $t('editor.auto.mute') }}</label>
              <a-switch :checked="item.mediaMuted !== false" @update:checked="(v: boolean) => emit('update', { mediaMuted: v })" />
            </div>
            <div class="form-row">
              <label>{{ $t('editor.auto.aspectRatio') }}</label>
              <a-input-number :value="item.mediaAspect ?? 1.6" :min="0.2" :step="0.1" style="width: 100%" @update:value="(v: any) => emit('update', { mediaAspect: Number(v) || 1.6 })" />
            </div>
          </template>
        </div>
      </div>
    </template>

    <template v-if="isText3D">
      <div class="tab-section">
        <div class="tab-section-title">{{ $t('editor.auto.text3d') }}</div>
        <div class="section-body">
          <div class="form-row">
            <label>{{ $t('editor.auto.textContent') }}</label>
            <a-textarea :value="item.textContent ?? ''" :rows="2" @update:value="(v: string) => emit('update', { textContent: v })" />
          </div>
          <div class="form-grid-2">
            <div class="form-row">
              <label>{{ $t('editor.auto.fontSizeLabel') }}</label>
              <a-input-number :value="item.fontSize ?? 48" :min="8" :step="1" style="width: 100%" @update:value="(v: any) => emit('update', { fontSize: Number(v) || 12 })" />
            </div>
            <div class="form-row">
              <label>{{ $t('editor.auto.font') }}</label>
              <a-select :value="item.labelFontFamily || '系统默认'" style="width: 100%" @update:value="(v: any) => emit('update', { labelFontFamily: v })">
                <a-select-option v-for="f in fontOptions" :key="f" :value="f">{{ f }}</a-select-option>
              </a-select>
            </div>
            <div class="form-row">
              <label>{{ $t('editor.auto.textColorLabel') }}</label>
              <input type="color" class="color-input" :value="safeColor(item.color, '#ffffff')" @input="(e: any) => emit('update', { color: e.target.value })" />
            </div>
            <div class="form-row">
              <label>{{ $t('editor.auto.backgroundColor') }}</label>
              <input type="color" class="color-input" :value="safeColor(item.textBgColor, '#000000')" @input="(e: any) => emit('update', { textBgColor: e.target.value + bgAlphaHex })" />
            </div>
          </div>
          <div class="form-row">
            <label>{{ $t('editor.auto.backgroundColorArgbHex') }}</label>
            <a-input :value="item.textBgColor ?? '#00000000'" @update:value="(v: string) => emit('update', { textBgColor: v })" />
          </div>
          <div class="form-row switch-row">
            <label>{{ $t('editor.auto.textBorder') }}</label>
            <a-switch :checked="!!item.labelShowBorder" @update:checked="(v: boolean) => emit('update', { labelShowBorder: v })" />
          </div>
          <div v-if="item.labelShowBorder" class="form-row">
            <label>{{ $t('editor.auto.borderColor') }}</label>
            <input type="color" class="color-input" :value="safeColor(item.labelBorderColor, '#ffffff')" @input="(e: any) => emit('update', { labelBorderColor: e.target.value })" />
          </div>
        </div>
      </div>
    </template>

    <template v-if="item.type === 'flowPipe'">
      <div class="tab-section">
        <div class="tab-section-title">{{ $t('editor.auto.flowPipe') }}</div>
        <div class="section-body">
          <div class="form-row">
            <label>{{ $t('editor.auto.pipeRadius') }}</label>
            <a-input-number :value="item.radius ?? 0.5" :min="0.05" :step="0.1" style="width: 100%" @update:value="(v: any) => emit('update', { radius: Number(v) || 0.1 })" />
          </div>
          <div class="form-row">
            <label>{{ $t('editor.auto.flowSpeed') }}</label>
            <a-input-number :value="item.flowSpeed ?? 1" :min="0" :step="0.1" style="width: 100%" @update:value="(v: any) => emit('update', { flowSpeed: Number(v) || 0 })" />
          </div>
          <div class="form-row">
            <label>{{ $t('editor.auto.flowDirection') }}</label>
            <a-select :value="item.flowDirection || 'forward'" style="width: 100%" @update:value="(v: any) => emit('update', { flowDirection: v })">
              <a-select-option value="forward">{{ $t('editor.auto.forward') }}</a-select-option>
              <a-select-option value="reverse">{{ $t('editor.auto.reverse') }}</a-select-option>
            </a-select>
          </div>
          <div class="form-row switch-row">
            <label>{{ $t('editor.auto.enableFlowAnimation') }}</label>
            <a-switch :checked="item.flowAnim !== false" @update:checked="(v: boolean) => emit('update', { flowAnim: v })" />
          </div>
          <div class="form-row">
            <label>{{ $t('editor.auto.highlightColor') }}</label>
            <input type="color" class="color-input" :value="safeColor(item.highlightColor, '#ff6a00')" @input="(e: any) => emit('update', { highlightColor: e.target.value })" />
          </div>
          <div class="form-row">
            <label>{{ $t('editor.auto.flowDashLength') }}</label>
            <a-input-number :value="item.flowDashLength ?? 3" :min="0.5" :step="0.5" style="width: 100%" @update:value="(v: any) => emit('update', { flowDashLength: Number(v) || 1 })" />
          </div>
          <div class="form-row">
            <label>{{ $t('editor.auto.nodeCount') }}</label>
            <a-input :value="`${Array.isArray(item.points) ? item.points.length : 0} 个`" disabled />
          </div>
          <div class="form-row">
            <a-button size="small" @click="emit('redrawPipe')">{{ $t('editor.auto.redrawPipeNodes') }}</a-button>
          </div>
        </div>
      </div>
    </template>

    <template v-if="item.type === 'light'">
      <div class="tab-section">
        <div class="tab-section-title">{{ $t('editor.auto.lightParameters') }}</div>
        <div class="section-body">
          <div class="form-row">
            <label>{{ $t('editor.auto.lightType') }}</label>
            <a-select :value="item.lightType || 'point'" style="width: 100%" @update:value="(v: any) => emit('update', { lightType: v })">
              <a-select-option value="point">{{ $t('editor.auto.pointLight') }}</a-select-option>
              <a-select-option value="spot">{{ $t('editor.auto.spotlight') }}</a-select-option>
              <a-select-option value="ambient">{{ $t('editor.auto.ambientLight') }}</a-select-option>
              <a-select-option value="directional">{{ $t('editor.auto.directionalLightOption') }}</a-select-option>
            </a-select>
          </div>
          <div class="form-row">
            <label>{{ $t('editor.auto.lightIntensity') }}</label>
            <a-input-number :value="item.lightIntensity ?? 1" :min="0" :step="0.1" style="width: 100%" @update:value="(v: any) => emit('update', { lightIntensity: Number(v) || 0 })" />
          </div>
          <div class="form-row">
            <label>{{ $t('editor.auto.lightDistance') }}</label>
            <a-input-number :value="item.lightDistance ?? 20" :min="0" :step="1" style="width: 100%" @update:value="(v: any) => emit('update', { lightDistance: Number(v) || 0 })" />
          </div>
          <div class="form-row">
            <label>{{ $t('editor.auto.lightAngleDeg') }}</label>
            <a-input-number :value="roundNum(((item.lightAngle ?? Math.PI / 4) * 180) / Math.PI)" :min="1" :max="89" :step="1" style="width: 100%" @update:value="(v: any) => emit('update', { lightAngle: ((Number(v) || 45) * Math.PI) / 180 })" />
          </div>
        </div>
      </div>
    </template>

    <template v-if="item.type === 'particle' || item.type === 'particleSystem'">
      <div class="tab-section">
        <div class="tab-section-title">{{ $t('editor.auto.particleParameters') }}</div>
        <div class="section-body">
          <div class="form-row">
            <label>{{ $t('editor.auto.particleCount') }}</label>
            <a-input-number :value="item.particleCount ?? 200" :min="1" :max="5000" :step="10" style="width: 100%" @update:value="(v: any) => emit('update', { particleCount: Number(v) || 100 })" />
          </div>
          <div class="form-row">
            <label>{{ $t('editor.auto.particleSize') }}</label>
            <a-input-number :value="item.particleSize ?? 0.2" :min="0.01" :step="0.05" style="width: 100%" @update:value="(v: any) => emit('update', { particleSize: Number(v) || 0.1 })" />
          </div>
        </div>
      </div>
    </template>

    <template v-if="item.type === 'image3d'">
      <div class="tab-section">
        <div class="tab-section-title">{{ $t('editor.auto.image3d') }}</div>
        <div class="section-body">
          <div class="form-row">
            <label>{{ $t('editor.auto.imageAddress') }}</label>
            <a-input :value="item.imageUrl || ''" @update:value="(v: string) => emit('update', { imageUrl: v })" />
          </div>
          <div class="form-row">
            <label>{{ $t('editor.auto.uploadImage') }}</label>
            <input type="file" accept="image/*" @change="onUploadImage" />
          </div>
        </div>
      </div>
    </template>
  </div>
  <div v-else class="props-empty">{{ $t('editor.auto.pleaseSelectAnObject') }}</div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { FONT_3D_OPTIONS } from "@/views/device/editor/shared/componentRegistry";
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

defineOptions({ name: "Editor3DStylePropertiesTab" });

const props = defineProps<{ item: any }>();
const emit = defineEmits<{
  (e: "update", patch: Record<string, any>): void;
  (e: "focus"): void;
  (e: "redrawPipe"): void;
}>();

const xyz = ["x", "y", "z"] as const;
const rotAxes = ["rx", "ry", "rz"] as const;
const sclAxes = ["sx", "sy", "sz"] as const;
const fontOptions = FONT_3D_OPTIONS;

const is2DOverlay = computed(() => props.item?.is2DComponent || props.item?.type === "2dComponent");
const isOverlay = computed(() => is2DOverlay.value || ["uiLabel", "uiImage", "webEmbed", "video3d"].includes(props.item?.type));
const overlayTitle = computed(() => {
  if (is2DOverlay.value) return t('editor.auto.component2d');
  switch (props.item?.type) {
    case "uiLabel":
      return t('editor.auto.uiLabel');
    case "uiImage":
      return t('editor.auto.uiImage');
    case "webEmbed":
      return t('editor.auto.webEmbed');
    case "video3d":
      return t('editor.auto.liveVideoTitle');
    default:
      return t('editor.auto.overlay');
  }
});
const isText3D = computed(() => ["text3d", "textPlain3d", "dataText"].includes(props.item?.type));


const bgAlphaHex = computed(() => {
  const raw = String(props.item?.textBgColor || "");
  if (/^#[0-9a-fA-F]{8}$/.test(raw)) return raw.slice(7);
  if (/^#[0-9a-fA-F]{6}$/.test(raw)) return "ff";
  if (/^#[0-9a-fA-F]{3}$/.test(raw)) return "ff";
  return "cc";
});

function roundNum(v: any, digits = 2) {
  const n = Number(v ?? 0);
  if (!Number.isFinite(n)) return 0;
  const p = Math.pow(10, digits);
  return Math.round(n * p) / p;
}

function safeColor(color: any, fallback = "#ffffff") {
  const v = String(color || "");
  if (/^#[0-9a-fA-F]{6}$/.test(v)) return v;
  if (/^#[0-9a-fA-F]{8}$/.test(v)) return `#${v.slice(1, 7)}`;
  if (/^#[0-9a-fA-F]{3}$/.test(v)) return `#${v[1]}${v[1]}${v[2]}${v[2]}${v[3]}${v[3]}`;
  return fallback;
}



function onUploadImage(event: Event) {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  if (!file) return;
  if (file.size > 6 * 1024 * 1024) {
    input.value = "";
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const url = String(reader.result || "");
    if (props.item?.type === "uiImage") emit("update", { imageUrl: url, mediaUrl: url });
    else emit("update", { imageUrl: url });
  };
  reader.readAsDataURL(file);
  input.value = "";
}
</script>

<style src="@/styles/views/device/editor3d/tabs/StylePropertiesTab.css" scoped></style>
