<template>
  <div class="advanced-settings-card">
    <div class="light-settings-header">
      <span class="light-settings-title">
        <i class="fas fa-sliders-h" style="margin-right: 6px; color: rgb(19, 194, 194)"></i>{{ $t('editor.auto.advanced') }}</span>
    </div>
    <div class="advanced-workbench editor-advanced-workbench-popup">
      <a-tabs v-model:activeKey="activeTab" size="small" :animated="false">
        <a-tab-pane key="camera" :tab="$t('editor.auto.camera')">
          <div class="workbench-toolbar">
            <a-button size="small" @click="captureCamera">
              <i class="fas fa-camera"></i>
              <span>{{ $t('editor.auto.saveView') }}</span>
            </a-button>
            <a-button size="small" :disabled="!selectedView" @click="setDefaultSelected">
              <i class="fas fa-play-circle"></i>
              <span>{{ $t('editor.auto.setAsDefault') }}</span>
            </a-button>
            <a-button size="small" :disabled="!selectedView" @click="updateSelected">
              <i class="fas fa-sync"></i>
              <span>{{ $t('editor.auto.update') }}</span>
            </a-button>
          </div>
          <div class="camera-list">
            <div
              v-for="view in cameraViews"
              :key="view.id"
              class="camera-row"
              :class="{ selected: selectedView && selectedView.id === view.id }"
              @click="selectedCameraId = view.id"
              @dblclick="emit('apply-camera', view)"
            >
              <i class="fas fa-video"></i>
              <input
                type="text"
                class="camera-name-input ant-input ant-input-sm"
                :value="view.name"
                @click.stop
                @input="(e: any) => renameView(view.id, e.target.value)"
              />
              <i
                class="anticon anticon-select fas fa-check-circle"
                :style="{ color: extras.defaultCameraId === view.id ? '#13c2c2' : undefined }"
                :title="$t('editor.auto.setAsDefault')"
                @click.stop="setDefaultView(view.id)"
              ></i>
              <i class="anticon anticon-sync fas fa-sync" :title="$t('editor.auto.update')" @click.stop="updateView(view)"></i>
              <i class="anticon anticon-delete fas fa-trash" :title="$t('editor.auto.delete')" @click.stop="removeView(view.id)"></i>
            </div>
          </div>
        </a-tab-pane>
      </a-tabs>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";

defineOptions({ name: "Editor3DAdvancedWorkbench" });

const props = withDefaults(
  defineProps<{
    extras?: any;
    objects?: any[];
  }>(),
  { extras: () => ({}), objects: () => [] }
);

const emit = defineEmits<{
  (e: "update-extras", patch: Record<string, any>): void;
  (e: "apply-camera", view: any): void;
  (e: "apply-camera-preset", preset: string): void;
  (e: "capture-camera", payload: { name: string; updateId?: string }): void;
  (e: "close"): void;
}>();

const activeTab = ref("camera");
const selectedCameraId = ref("");

const cameraViews = computed<any[]>(() => (Array.isArray(props.extras?.cameraViews) ? props.extras.cameraViews : []));
const selectedView = computed(() => cameraViews.value.find((v: any) => v.id === selectedCameraId.value) || null);

watch(
  cameraViews,
  (views) => {
    if (!views.length) {
      selectedCameraId.value = "";
      return;
    }
    if (!views.some((v: any) => v.id === selectedCameraId.value)) {
      selectedCameraId.value = views[0].id;
    }
  },
  { immediate: true }
);

function patchExtras(patch: Record<string, any>) {
  emit("update-extras", patch);
}

function captureCamera() {
  emit("capture-camera", { name: `View ${cameraViews.value.length + 1}` });
}

function setDefaultSelected() {
  if (!selectedView.value) return;
  setDefaultView(selectedView.value.id);
}

function setDefaultView(id: string) {
  patchExtras({ defaultCameraId: id });
}

function updateSelected() {
  if (!selectedView.value) return;
  emit("capture-camera", { name: selectedView.value.name || "View", updateId: selectedView.value.id });
}

function updateView(view: any) {
  emit("capture-camera", { name: view.name || "View", updateId: view.id });
}

function renameView(id: string, name: string) {
  patchExtras({ cameraViews: cameraViews.value.map((v: any) => (v.id === id ? { ...v, name } : v)) });
}

function removeView(id: string) {
  const next = cameraViews.value.filter((v: any) => v.id !== id);
  const patch: Record<string, any> = { cameraViews: next };
  if (props.extras?.defaultCameraId === id) patch.defaultCameraId = next[0]?.id || "";
  patchExtras(patch);
}
</script>

<style src="@/styles/views/device/editor3d/AdvancedWorkbench.css" scoped></style>
