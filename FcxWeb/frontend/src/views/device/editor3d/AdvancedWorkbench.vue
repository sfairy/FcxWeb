<template>
  <div class="advanced-workbench">
    <div class="panel-head">
      <span class="panel-title">⚙ 高级工作台</span>
      <button type="button" class="panel-close" title="关闭" @click="emit('close')">✕</button>
    </div>
    <div class="wb-tabs">
      <button v-for="t in tabs" :key="t.key" type="button" class="wb-tab" :class="{ active: activeTab === t.key }" @click="activeTab = t.key">
        {{ t.icon }} {{ t.label }}
      </button>
    </div>
    <div class="wb-body">
      <!-- 相机视角 -->
      <template v-if="activeTab === 'camera'">
        <div class="wb-toolbar">
          <a-input v-model:value="newCameraName" size="small" placeholder="新视角名称" style="flex: 1" />
          <a-button size="small" type="primary" @click="captureCamera">＋ 保存当前视角</a-button>
        </div>
        <div class="hint-text">调整好 3D 画布视角后，点击「保存当前视角」记录相机位置与目标点。</div>
        <div v-if="!cameraViews.length" class="wb-empty">暂无保存的相机视角</div>
        <div v-for="view in cameraViews" :key="view.id" class="wb-card">
          <div class="wb-card-head">
            <a-input :value="view.name" size="small" style="flex: 1" @update:value="(v: string) => renameView(view.id, v)" />
            <a-button size="small" type="primary" ghost @click="emit('apply-camera', view)">应用</a-button>
            <a-button size="small" type="text" title="设为默认视角" :class="{ 'is-default': extras.defaultCameraId === view.id }" @click="setDefaultView(view.id)">
              {{ extras.defaultCameraId === view.id ? "★" : "☆" }}
            </a-button>
            <a-button size="small" danger type="text" @click="removeView(view.id)">✕</a-button>
          </div>
          <div class="view-coords">
            <span>位置: {{ formatVec(view.position) }}</span>
            <span>目标: {{ formatVec(view.target) }}</span>
            <span>FOV: {{ view.fov ?? 45 }}°</span>
          </div>
        </div>
        <div class="wb-section">
          <div class="section-title">视角预设</div>
          <div class="preset-buttons">
            <a-button v-for="p in cameraPresets" :key="p.key" size="small" @click="emit('apply-camera-preset', p.key)">{{ p.label }}</a-button>
          </div>
        </div>
      </template>

      <!-- 时间轴 -->
      <template v-else-if="activeTab === 'timeline'">
        <div class="wb-field switch-row">
          <label>启用时间轴</label>
          <a-switch size="small" :checked="!!extras.timelineEnabled" @update:checked="(v: boolean) => patchExtras({ timelineEnabled: v })" />
        </div>
        <div class="wb-grid-2">
          <div class="wb-field">
            <label>时间轴倍速</label>
            <a-input-number :value="extras.timelineSpeed ?? 1" :min="0.1" :step="0.1" size="small" style="width: 100%" @update:value="(v: any) => patchExtras({ timelineSpeed: Number(v) || 1 })" />
          </div>
          <div class="wb-field">
            <label>总时长(秒)</label>
            <a-input-number :value="extras.timelineDuration ?? 0" :min="0" :step="1" size="small" style="width: 100%" @update:value="(v: any) => patchExtras({ timelineDuration: Number(v) || 0 })" />
          </div>
        </div>
        <div class="wb-field switch-row">
          <label>循环播放</label>
          <a-switch size="small" :checked="extras.timelineLoop !== false" @update:checked="(v: boolean) => patchExtras({ timelineLoop: v })" />
        </div>
        <div class="wb-toolbar">
          <span class="section-title" style="flex: 1">轨道列表 ({{ tracks.length }})</span>
          <a-button size="small" @click="addTrack">＋ 添加轨道</a-button>
        </div>
        <div v-if="!tracks.length" class="wb-empty">暂无时间轴轨道</div>
        <div v-for="(track, tIdx) in tracks" :key="tIdx" class="wb-card">
          <div class="wb-card-head">
            <a-select :value="track.objectId" size="small" placeholder="目标对象" style="flex: 1" @update:value="(v: any) => patchTrack(tIdx, { objectId: v })">
              <a-select-option v-for="obj in objects" :key="obj.id" :value="obj.id">{{ obj.name || obj.id }}</a-select-option>
            </a-select>
            <a-select :value="track.property || 'x'" size="small" style="width: 88px" @update:value="(v: any) => patchTrack(tIdx, { property: v })">
              <a-select-option v-for="p in trackProperties" :key="p.value" :value="p.value">{{ p.label }}</a-select-option>
            </a-select>
            <a-button size="small" danger type="text" @click="removeTrack(tIdx)">✕</a-button>
          </div>
          <div v-for="(kf, kIdx) in track.keyframes || []" :key="kIdx" class="kf-row">
            <span class="kf-label">时间(秒)</span>
            <a-input-number :value="kf.time ?? 0" size="small" :min="0" :step="0.1" style="width: 90px" @update:value="(v: any) => patchKeyframe(tIdx, kIdx, { time: Number(v) || 0 })" />
            <span class="kf-label">值</span>
            <a-input :value="kf.value ?? ''" size="small" style="flex: 1" @update:value="(v: string) => patchKeyframe(tIdx, kIdx, { value: v })" />
            <a-button size="small" type="text" danger @click="removeKeyframe(tIdx, kIdx)">✕</a-button>
          </div>
          <a-button size="small" type="dashed" block @click="addKeyframe(tIdx)">＋ 添加关键帧</a-button>
        </div>
      </template>

      <!-- 事件流 -->
      <template v-else-if="activeTab === 'events'">
        <div class="wb-toolbar">
          <span class="section-title" style="flex: 1">事件流 ({{ eventFlows.length }})</span>
          <a-button size="small" @click="addEventFlow">＋ 添加事件流</a-button>
        </div>
        <div class="hint-text">事件流用于描述对象之间的联动：源对象触发事件后驱动目标对象执行动作。</div>
        <div v-if="!eventFlows.length" class="wb-empty">暂无事件流配置</div>
        <div v-for="(flow, fIdx) in eventFlows" :key="fIdx" class="wb-card">
          <div class="wb-card-head">
            <a-input :value="flow.name || ''" size="small" placeholder="事件流名称" style="flex: 1" @update:value="(v: string) => patchEventFlow(fIdx, { name: v })" />
            <a-button size="small" danger type="text" @click="removeEventFlow(fIdx)">✕</a-button>
          </div>
          <div class="wb-grid-2">
            <div class="wb-field">
              <label>事件</label>
              <a-select :value="flow.event || 'click'" size="small" style="width: 100%" @update:value="(v: any) => patchEventFlow(fIdx, { event: v })">
                <a-select-option v-for="ev in eventOptions" :key="ev" :value="ev">{{ ev }}</a-select-option>
              </a-select>
            </div>
            <div class="wb-field">
              <label>动作</label>
              <a-select :value="flow.action || 'visible'" size="small" style="width: 100%" @update:value="(v: any) => patchEventFlow(fIdx, { action: v })">
                <a-select-option v-for="a in actionOptions" :key="a" :value="a">{{ a }}</a-select-option>
              </a-select>
            </div>
          </div>
          <div class="wb-grid-2">
            <div class="wb-field">
              <label>源对象</label>
              <a-select :value="flow.sourceId" size="small" allow-clear style="width: 100%" @update:value="(v: any) => patchEventFlow(fIdx, { sourceId: v })">
                <a-select-option v-for="obj in objects" :key="obj.id" :value="obj.id">{{ obj.name || obj.id }}</a-select-option>
              </a-select>
            </div>
            <div class="wb-field">
              <label>目标对象</label>
              <a-select :value="flow.targetId" size="small" allow-clear style="width: 100%" @update:value="(v: any) => patchEventFlow(fIdx, { targetId: v })">
                <a-select-option v-for="obj in objects" :key="obj.id" :value="obj.id">{{ obj.name || obj.id }}</a-select-option>
              </a-select>
            </div>
          </div>
          <div class="wb-field">
            <label>动作参数 (JSON)</label>
            <a-textarea :value="flow.params || '{}'" size="small" :rows="2" @update:value="(v: string) => patchEventFlow(fIdx, { params: v })" />
          </div>
        </div>
      </template>

      <!-- 资源库 -->
      <template v-else-if="activeTab === 'resources'">
        <div class="wb-toolbar">
          <span class="section-title" style="flex: 1">资源库 ({{ resources.length }})</span>
          <a-button size="small" @click="addResource">＋ 添加资源</a-button>
        </div>
        <div class="hint-text">资源库用于登记场景引用的贴图、模型、视频等外部资源地址，便于迁移与检查。</div>
        <div v-if="!resources.length" class="wb-empty">暂无登记的资源</div>
        <div v-for="(res, rIdx) in resources" :key="rIdx" class="wb-card">
          <div class="wb-card-head">
            <a-input :value="res.name || ''" size="small" placeholder="资源名称" style="flex: 1" @update:value="(v: string) => patchResource(rIdx, { name: v })" />
            <a-select :value="res.type || 'texture'" size="small" style="width: 90px" @update:value="(v: any) => patchResource(rIdx, { type: v })">
              <a-select-option value="model">模型</a-select-option>
              <a-select-option value="texture">贴图</a-select-option>
              <a-select-option value="video">视频</a-select-option>
              <a-select-option value="image">图片</a-select-option>
              <a-select-option value="other">其他</a-select-option>
            </a-select>
            <a-button size="small" danger type="text" @click="removeResource(rIdx)">✕</a-button>
          </div>
          <div class="wb-field">
            <label>资源地址</label>
            <a-input :value="res.url || ''" size="small" placeholder="https://..." @update:value="(v: string) => patchResource(rIdx, { url: v })" />
          </div>
          <div class="wb-field">
            <label>上传文件</label>
            <input type="file" @change="(e: any) => onUploadResource(rIdx, e)" />
          </div>
        </div>
      </template>

      <!-- 扩展设置 -->
      <template v-else>
        <div class="wb-field">
          <label>场景环境</label>
          <a-select :value="extras.environment || 'studio'" style="width: 100%" @update:value="(v: any) => patchExtras({ environment: v })">
            <a-select-option value="studio">影棚 studio</a-select-option>
            <a-select-option value="outdoor">户外 outdoor</a-select-option>
            <a-select-option value="warehouse">厂房 warehouse</a-select-option>
            <a-select-option value="night">夜间 night</a-select-option>
            <a-select-option value="none">无 none</a-select-option>
          </a-select>
        </div>
        <div class="wb-field switch-row">
          <label>启用雾效</label>
          <a-switch size="small" :checked="!!extras.fogEnabled" @update:checked="(v: boolean) => patchExtras({ fogEnabled: v })" />
        </div>
        <div v-if="extras.fogEnabled" class="wb-field">
          <label>雾颜色</label>
          <div class="color-with-input">
            <input type="color" class="color-input" :value="safeColor(extras.fogColor, '#d8e4f0')" @input="(e: any) => patchExtras({ fogColor: e.target.value })" />
            <a-input :value="extras.fogColor || '#d8e4f0'" style="flex: 1" @update:value="(v: string) => patchExtras({ fogColor: v })" />
          </div>
        </div>
        <div class="wb-field">
          <label>默认相机视角 ID</label>
          <a-input :value="extras.defaultCameraId || ''" placeholder="cameraViews 中的 id" @update:value="(v: string) => patchExtras({ defaultCameraId: v })" />
        </div>
        <a-divider orientation="left">sceneExtras 原始 JSON</a-divider>
        <a-textarea :value="extrasJson" :rows="10" @blur="(e: any) => applyExtrasJson(e.target.value)" />
        <div class="hint-text">修改后失焦自动应用，请确保字段结构合法。</div>
      </template>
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
  (e: "capture-camera", payload: { name: string }): void;
  (e: "close"): void;
}>();

const activeTab = ref("camera");
const newCameraName = ref("");
const tabs = [
  { key: "camera", label: "相机视角", icon: "📷" },
  { key: "timeline", label: "时间轴", icon: "⏱" },
  { key: "events", label: "事件流", icon: "🔗" },
  { key: "resources", label: "资源库", icon: "🗂" },
  { key: "extra", label: "扩展设置", icon: "🧰" }
];
const cameraPresets = [
  { key: "perspective", label: "透视" },
  { key: "top", label: "顶视" },
  { key: "front", label: "正视" },
  { key: "side", label: "侧视" },
  { key: "focus", label: "聚焦" },
  { key: "panorama", label: "全景" }
];
const trackProperties = [
  { value: "x", label: "X" },
  { value: "y", label: "Y" },
  { value: "z", label: "Z" },
  { value: "rx", label: "RX" },
  { value: "ry", label: "RY" },
  { value: "rz", label: "RZ" },
  { value: "sx", label: "SX" },
  { value: "sy", label: "SY" },
  { value: "sz", label: "SZ" },
  { value: "opacity", label: "透明度" },
  { value: "color", label: "颜色" }
];
const eventOptions = ["click", "dblclick", "mousedown", "mouseup", "mouseenter", "mouseleave"];
const actionOptions = ["link", "SetValue", "visible", "SysScript", "DeviceView", "RestApi", "Animation"];

const cameraViews = computed<any[]>(() => (Array.isArray(props.extras?.cameraViews) ? props.extras.cameraViews : []));
const tracks = computed<any[]>(() => (Array.isArray(props.extras?.timelineTracks) ? props.extras.timelineTracks : []));
const eventFlows = computed<any[]>(() => (Array.isArray(props.extras?.eventFlows) ? props.extras.eventFlows : []));
const resources = computed<any[]>(() => (Array.isArray(props.extras?.resourceLibrary) ? props.extras.resourceLibrary : []));
const extrasJson = computed(() => {
  try {
    return JSON.stringify(props.extras || {}, null, 2);
  } catch {
    return "{}";
  }
});

watch(
  () => props.extras,
  () => {
    if (props.extras?.defaultCameraId && !cameraViews.value.some((v: any) => v.id === props.extras.defaultCameraId)) {
      // keep as-is; user can adjust
    }
  }
);

function patchExtras(patch: Record<string, any>) {
  emit("update-extras", patch);
}

function formatVec(v: any) {
  if (Array.isArray(v)) return `(${v.map((n: any) => Number(n).toFixed(1)).join(", ")})`;
  if (v && typeof v === "object") return `(${Number(v.x || 0).toFixed(1)}, ${Number(v.y || 0).toFixed(1)}, ${Number(v.z || 0).toFixed(1)})`;
  return "-";
}

function safeColor(color: any, fallback: string) {
  const v = String(color || "");
  if (/^#[0-9a-fA-F]{6}$/.test(v)) return v;
  if (/^#[0-9a-fA-F]{8}$/.test(v)) return `#${v.slice(1, 7)}`;
  return fallback;
}

/* camera */
function captureCamera() {
  const name = newCameraName.value.trim() || `视角 ${cameraViews.value.length + 1}`;
  emit("capture-camera", { name });
  newCameraName.value = "";
}
function renameView(id: string, name: string) {
  patchExtras({ cameraViews: cameraViews.value.map((v: any) => (v.id === id ? { ...v, name } : v)) });
}
function removeView(id: string) {
  const next = cameraViews.value.filter((v: any) => v.id !== id);
  const patch: Record<string, any> = { cameraViews: next };
  if (props.extras?.defaultCameraId === id) patch.defaultCameraId = "";
  patchExtras(patch);
}
function setDefaultView(id: string) {
  patchExtras({ defaultCameraId: props.extras?.defaultCameraId === id ? "" : id });
}

/* timeline */
function addTrack() {
  const first = props.objects[0]?.id || "";
  patchExtras({ timelineTracks: [...tracks.value, { id: `track_${Date.now().toString(36)}`, objectId: first, property: "x", keyframes: [] }] });
}
function patchTrack(idx: number, patch: any) {
  const next = [...tracks.value];
  next[idx] = { ...next[idx], ...patch };
  patchExtras({ timelineTracks: next });
}
function removeTrack(idx: number) {
  patchExtras({ timelineTracks: tracks.value.filter((_: any, i: number) => i !== idx) });
}
function addKeyframe(tIdx: number) {
  const track = tracks.value[tIdx] || {};
  const keyframes = [...(Array.isArray(track.keyframes) ? track.keyframes : []), { time: 0, value: "" }];
  patchTrack(tIdx, { keyframes });
}
function patchKeyframe(tIdx: number, kIdx: number, patch: any) {
  const track = tracks.value[tIdx] || {};
  const keyframes = [...(Array.isArray(track.keyframes) ? track.keyframes : [])];
  keyframes[kIdx] = { ...keyframes[kIdx], ...patch };
  patchTrack(tIdx, { keyframes });
}
function removeKeyframe(tIdx: number, kIdx: number) {
  const track = tracks.value[tIdx] || {};
  const keyframes = (Array.isArray(track.keyframes) ? track.keyframes : []).filter((_: any, i: number) => i !== kIdx);
  patchTrack(tIdx, { keyframes });
}

/* events */
function addEventFlow() {
  patchExtras({
    eventFlows: [
      ...eventFlows.value,
      { id: `flow_${Date.now().toString(36)}`, name: `事件流 ${eventFlows.value.length + 1}`, event: "click", action: "visible", sourceId: "", targetId: "", params: "{}" }
    ]
  });
}
function patchEventFlow(idx: number, patch: any) {
  const next = [...eventFlows.value];
  next[idx] = { ...next[idx], ...patch };
  patchExtras({ eventFlows: next });
}
function removeEventFlow(idx: number) {
  patchExtras({ eventFlows: eventFlows.value.filter((_: any, i: number) => i !== idx) });
}

/* resources */
function addResource() {
  patchExtras({
    resourceLibrary: [...resources.value, { id: `res_${Date.now().toString(36)}`, name: "新资源", type: "texture", url: "" }]
  });
}
function patchResource(idx: number, patch: any) {
  const next = [...resources.value];
  next[idx] = { ...next[idx], ...patch };
  patchExtras({ resourceLibrary: next });
}
function removeResource(idx: number) {
  patchExtras({ resourceLibrary: resources.value.filter((_: any, i: number) => i !== idx) });
}
function onUploadResource(idx: number, event: Event) {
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
    patchResource(idx, { url, name: resources.value[idx]?.name || file.name });
  };
  reader.readAsDataURL(file);
  input.value = "";
}

function applyExtrasJson(raw: string) {
  try {
    const parsed = JSON.parse(raw || "{}");
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      patchExtras({ ...(props.extras || {}), ...parsed });
    }
  } catch {
    /* ignore invalid json */
  }
}
</script>

<style src="@/styles/views/device/editor3d/AdvancedWorkbench.css" scoped></style>
