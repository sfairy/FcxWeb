<template>
  <div class="inspect-panel">
    <div class="panel-head">
      <span class="panel-title">🩺 场景检查</span>
      <div class="head-actions">
        <a-button size="small" type="link" @click="recompute">重新检查</a-button>
        <button type="button" class="panel-close" title="关闭" @click="emit('close')">✕</button>
      </div>
    </div>
    <div class="inspect-body">
      <div class="score-row">
        <div class="score-card" :class="{ ok: issues.length === 0, warn: issues.length > 0 }">
          <div class="score-value">{{ issues.length === 0 ? "通过" : issues.length + " 项" }}</div>
          <div class="score-label">{{ issues.length === 0 ? "场景状态良好" : "待处理检查项" }}</div>
        </div>
      </div>

      <div class="metrics-grid">
        <div v-for="metric in metricCards" :key="metric.key" class="metric-card">
          <span class="metric-value">{{ metric.value }}</span>
          <span class="metric-label">{{ metric.label }}</span>
        </div>
      </div>

      <a-divider orientation="left">场景问题与建议</a-divider>
      <div v-if="!issues.length" class="inspect-empty">✅ 未发现异常，场景配置完整。</div>
      <div v-else class="issue-list">
        <div v-for="(issue, idx) in issues" :key="idx" class="issue-item" :class="issue.level">
          <span class="issue-icon">{{ issue.level === "error" ? "⛔" : "⚠" }}</span>
          <div class="issue-text">
            <div class="issue-title">{{ issue.title }}</div>
            <div class="issue-desc">{{ issue.desc }}</div>
          </div>
          <a-button v-if="issue.objectId" size="small" type="link" @click="emit('focus-object', issue.objectId)">定位</a-button>
        </div>
      </div>

      <a-divider orientation="left">批量操作</a-divider>
      <div class="action-grid">
        <a-button size="small" @click="emit('action', 'showAll')">显示全部对象</a-button>
        <a-button size="small" @click="emit('action', 'unlockAll')">解锁全部对象</a-button>
        <a-button size="small" :disabled="metrics.invalidKeyframes <= 0" @click="emit('action', 'cleanInvalidKeyframes')">清理无效关键帧 ({{ metrics.invalidKeyframes }})</a-button>
        <a-button size="small" :disabled="metrics.invalidEvents <= 0" @click="emit('action', 'cleanInvalidEvents')">清理无效事件 ({{ metrics.invalidEvents }})</a-button>
      </div>

      <a-divider orientation="left">场景信息</a-divider>
      <div class="info-list">
        <div class="info-row"><span>生成器</span><span>{{ sceneInfo.generator }}</span></div>
        <div class="info-row"><span>协议版本</span><span>{{ sceneInfo.version }}</span></div>
        <div class="info-row"><span>资源库条目</span><span>{{ metrics.resourceLibraryCount }}</span></div>
        <div class="info-row"><span>相机视角</span><span>{{ sceneInfo.cameraViewCount }}</span></div>
        <div class="info-row"><span>事件流</span><span>{{ sceneInfo.eventFlowCount }}</span></div>
        <div class="info-row"><span>时间轴轨道</span><span>{{ sceneInfo.timelineTrackCount }}</span></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";

defineOptions({ name: "Editor3DInspectPanel" });

const props = withDefaults(
  defineProps<{
    objects?: any[];
    extras?: any;
    modelName?: string;
  }>(),
  { objects: () => [], extras: () => ({}), modelName: "" }
);

const emit = defineEmits<{
  (e: "action", action: string): void;
  (e: "focus-object", id: string): void;
  (e: "close"): void;
}>();

const tick = ref(0);

function recompute() {
  tick.value++;
}

const metrics = computed(() => {
  void tick.value;
  const objects = props.objects || [];
  const tracks = Array.isArray(props.extras?.timelineTracks) ? props.extras.timelineTracks : [];
  let invalidKeyframes = 0;
  for (const track of tracks) {
    const keyframes = Array.isArray(track?.keyframes) ? track.keyframes : [];
    for (const kf of keyframes) {
      if (!kf || typeof kf !== "object") invalidKeyframes++;
      else if (kf.time === undefined || kf.time === null || !Number.isFinite(Number(kf.time))) invalidKeyframes++;
    }
  }
  let invalidEvents = 0;
  const validActions = new Set(["link", "SetValue", "visible", "SysScript", "DeviceView", "RestApi", "Animation"]);
  for (const obj of objects) {
    const actions = Array.isArray(obj?.action) ? obj.action : [];
    for (const act of actions) {
      if (!act || typeof act !== "object") invalidEvents++;
      else if (!act.type || !validActions.has(String(act.action || ""))) invalidEvents++;
    }
  }
  return {
    totalObjects: objects.length,
    externalModels: objects.filter((o: any) => o.isExternalModel || o.type === "gltf").length,
    animatedObjects: objects.filter((o: any) => o.autoRotate || o.floatAnim || o.blink || (Array.isArray(o.gltfAnimationGroups) && o.gltfAnimationGroups.length) || (o.animate && (o.animate.selected?.length || Object.keys(o.animate.condition || {}).some((k) => o.animate.condition[k])))).length,
    hiddenObjects: objects.filter((o: any) => o.visible === false).length,
    lockedObjects: objects.filter((o: any) => o.locked).length,
    invalidKeyframes,
    invalidEvents,
    resourceLibraryCount: Array.isArray(props.extras?.resourceLibrary) ? props.extras.resourceLibrary.length : 0
  };
});

const metricCards = computed(() => {
  const m = metrics.value;
  const defs = [
    { key: "totalObjects", label: "对象总数", value: m.totalObjects },
    { key: "externalModels", label: "外部模型", value: m.externalModels },
    { key: "animatedObjects", label: "带动画对象", value: m.animatedObjects },
    { key: "hiddenObjects", label: "隐藏对象", value: m.hiddenObjects },
    { key: "lockedObjects", label: "锁定对象", value: m.lockedObjects },
    { key: "invalidKeyframes", label: "无效关键帧", value: m.invalidKeyframes },
    { key: "invalidEvents", label: "无效事件", value: m.invalidEvents },
    { key: "resourceLibraryCount", label: "资源库条目", value: m.resourceLibraryCount }
  ];
  return defs;
});

const issues = computed(() => {
  void tick.value;
  const list: Array<{ level: string; title: string; desc: string; objectId?: string }> = [];
  const objects = props.objects || [];
  const seen = new Set<string>();
  let dupCount = 0;
  for (const obj of objects) {
    if (!obj.id) list.push({ level: "error", title: "对象缺少 ID", desc: `对象 ${obj.name || obj.type} 未定义 id` });
    else if (seen.has(obj.id)) {
      dupCount++;
      list.push({ level: "error", title: "对象 ID 重复", desc: `ID ${obj.id} 在场景中被重复使用`, objectId: obj.id });
    } else seen.add(obj.id);
    if (!obj.name) list.push({ level: "warning", title: "对象未命名", desc: `类型 ${obj.type} 的对象缺少名称`, objectId: obj.id });
    if ((obj.isExternalModel || obj.type === "gltf") && !obj.modelUrl && !obj.modelPath) {
      list.push({ level: "error", title: "外部模型缺少资源地址", desc: `对象 ${obj.name || obj.id} 未绑定模型文件`, objectId: obj.id });
    }
    if (obj.type === "flowPipe" && (!Array.isArray(obj.points) || obj.points.length < 2)) {
      list.push({ level: "warning", title: "流动管道节点不足", desc: `对象 ${obj.name || obj.id} 至少需要 2 个节点`, objectId: obj.id });
    }
    if (obj.type === "text3d" && !obj.textContent) {
      list.push({ level: "warning", title: "3D 文字内容为空", desc: `对象 ${obj.name || obj.id} 未填写文本内容`, objectId: obj.id });
    }
  }
  if (metrics.value.hiddenObjects > 0) {
    list.push({ level: "warning", title: `${metrics.value.hiddenObjects} 个对象被隐藏`, desc: "发布前请确认隐藏对象是否符合预期，可使用「显示全部对象」恢复。" });
  }
  if (metrics.value.lockedObjects > 0) {
    list.push({ level: "warning", title: `${metrics.value.lockedObjects} 个对象被锁定`, desc: "锁定对象无法在画布中选择和变换，可使用「解锁全部对象」恢复。" });
  }
  if (metrics.value.invalidEvents > 0) {
    list.push({ level: "warning", title: `${metrics.value.invalidEvents} 个无效事件动作`, desc: "存在缺少事件类型或动作类型的配置，可使用「清理无效事件」。" });
  }
  if (metrics.value.invalidKeyframes > 0) {
    list.push({ level: "warning", title: `${metrics.value.invalidKeyframes} 个无效关键帧`, desc: "时间轴轨道中存在缺少时间或格式错误的关键帧。" });
  }
  if (!objects.length) {
    list.push({ level: "warning", title: "场景为空", desc: "可以从左侧组件库添加对象，或应用场景模板快速开始。" });
  }
  return list;
});

const sceneInfo = computed(() => ({
  generator: "ISM3DEditor (Local Native)",
  version: "v1",
  cameraViewCount: Array.isArray(props.extras?.cameraViews) ? props.extras.cameraViews.length : 0,
  eventFlowCount: Array.isArray(props.extras?.eventFlows) ? props.extras.eventFlows.length : 0,
  timelineTrackCount: Array.isArray(props.extras?.timelineTracks) ? props.extras.timelineTracks.length : 0
}));
</script>

<style src="@/styles/views/device/editor3d/InspectPanel.css" scoped></style>
