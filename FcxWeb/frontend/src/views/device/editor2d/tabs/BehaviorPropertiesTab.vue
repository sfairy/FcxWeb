<template>
  <div v-if="detail" class="ism-properties-section behavior-tab">
    <div class="prop-group-title">
      <span>{{ $t('editor.auto.5225bf0e0d') }}</span>
      <a-button size="small" type="primary" @click="addAction">{{ $t('editor.auto.d55c92354c') }}</a-button>
    </div>
    <div v-if="!actions.length" class="prop-empty">{{ $t('editor.auto.f446be2572') }}</div>
    <div v-for="(act, idx) in actions" :key="idx" class="prop-card">
      <div class="prop-card-head">
        <span>{{ $t('editor.auto.d9d9827827') }}{{ idx + 1 }} · {{ act.action }}</span>
        <a-button size="small" danger type="text" @click="removeAction(idx)">{{ $t('editor.auto.3755f56f2f') }}</a-button>
      </div>
      <div class="prop-grid-2">
        <div class="prop-row">
          <label>{{ $t('editor.auto.5b2d75aa54') }}</label>
          <a-select :value="act.type" @update:value="(v: any) => { act.type = v; emit('change'); }" size="small" @change="emit('change')">
            <a-select-option v-for="ev in events" :key="ev" :value="ev">{{ eventLabel(ev) }}</a-select-option>
          </a-select>
        </div>
        <div class="prop-row">
          <label>{{ $t('editor.auto.b5bc55d5cf') }}</label>
          <a-select :value="act.action" @update:value="(v: any) => { act.action = v; emit('change'); }" size="small" @change="onActionTypeChange(act)">
            <a-select-option v-for="a in actionsList" :key="a" :value="a">{{ actionLabel(a) }}</a-select-option>
          </a-select>
        </div>
      </div>
      <div class="prop-grid-2">
        <div class="prop-row"><label>{{ $t('editor.auto.a5f49028ea') }}</label><a-input-number :value="act.SetDelay" @update:value="(v: any) => { act.SetDelay = v; emit('change'); }" size="small" :min="0" @change="emit('change')" /></div>
        <div class="prop-row"><label>{{ $t('editor.auto.18a0035e57') }}</label><a-input :value="act.actionAuth" @update:value="(v: any) => { act.actionAuth = v; emit('change'); }" size="small" @change="emit('change')" /></div>
      </div>
      <div class="prop-row prop-checks">
        <a-checkbox :checked="!!act.actionConfirm" @change="(e: any) => { act.actionConfirm = e.target.checked; emit('change'); }">{{ $t('editor.auto.06a5845f83') }}</a-checkbox>
        <a-checkbox :checked="!!act.actionVoice" @change="(e: any) => { act.actionVoice = e.target.checked; emit('change'); }">{{ $t('editor.auto.8159d8aa1a') }}</a-checkbox>
        <a-checkbox :checked="!!act._needPassword" @change="(e: any) => { act._needPassword = e.target.checked; act.ActionPassword = e.target.checked ? act.ActionPassword || '' : ''; emit('change'); }">{{ $t('editor.auto.3fbb2d39dc') }}</a-checkbox>
      </div>
      <div v-if="act._needPassword || act.ActionPassword" class="prop-row">
        <label>{{ $t('editor.auto.bc10141d61') }}</label>
        <a-input-password :value="act.ActionPassword" @update:value="(v: any) => { act.ActionPassword = v; emit('change'); }" size="small" @change="emit('change')" />
      </div>

      <!-- link -->
      <template v-if="act.action === 'link'">
        <div class="prop-sub-title">{{ $t('editor.auto.e37614a689') }}</div>
        <div class="prop-grid-2">
          <div class="prop-row">
            <label>{{ $t('editor.auto.c83c3deee7') }}</label>
            <a-select :value="ensureLink(act).linkType" @update:value="(v: any) => { ensureLink(act).linkType = v; emit('change'); }" size="small" @change="emit('change')">
              <a-select-option value="Inside">{{ $t('editor.auto.cc6bdb682a') }}</a-select-option>
              <a-select-option value="External">{{ $t('editor.auto.e792646e4a') }}</a-select-option>
            </a-select>
          </div>
          <div class="prop-row prop-row-inline">
            <label>{{ $t('editor.auto.2d1c465a47') }}</label>
            <a-switch :checked="!!ensureLink(act).isPopUp" size="small" @change="(v: any) => { ensureLink(act).isPopUp = v; emit('change'); }" />
          </div>
        </div>
        <template v-if="ensureLink(act).linkType === 'Inside'">
          <div class="prop-row">
            <label>{{ $t('editor.auto.66b732c0ef') }}</label>
            <a-select :value="ensureLink(act).Inside.pageUUID" @update:value="(v: any) => { ensureLink(act).Inside.pageUUID = v; emit('change'); }" size="small" @change="emit('change')">
              <a-select-option value="">{{ $t('editor.auto.0e1bd26baf') }}</a-select-option>
              <a-select-option v-for="p in pages" :key="p.id" :value="p.id">{{ p.name }}</a-select-option>
            </a-select>
          </div>
          <div class="prop-row">
            <label>{{ $t('editor.auto.a79b46d7ef') }}</label>
            <a-input :value="ensureLink(act).Inside.displayUUID" @update:value="(v: any) => { ensureLink(act).Inside.displayUUID = v; emit('change'); }" size="small" @change="emit('change')" />
          </div>
          <div class="prop-row">
            <label>{{ $t('editor.auto.f8ef8f9c91') }}</label>
            <a-select :value="ensureLink(act).Inside.displayType" @update:value="(v: any) => { ensureLink(act).Inside.displayType = v; emit('change'); }" size="small" @change="emit('change')">
              <a-select-option :value="1">{{ $t('editor.auto.febb3ed0ba') }}</a-select-option>
              <a-select-option :value="2">{{ $t('editor.auto.a18ec9b9df') }}</a-select-option>
            </a-select>
          </div>
        </template>
        <template v-else>
          <div class="prop-row">
            <label>{{ $t('editor.auto.7941ee99ca') }}</label>
            <a-input :value="ensureLink(act).ExternalSource.Url || ensureLink(act).External" @update:value="(v: any) => { const l = ensureLink(act); l.External = v; l.ExternalSource.Url = v; emit('change'); }" size="small" @change="emit('change')" />
          </div>
          <div class="prop-row">
            <label>{{ $t('editor.auto.b3c3dc49cf') }}</label>
            <a-select :value="ensureLink(act).OpenExternalType" @update:value="(v: any) => { ensureLink(act).OpenExternalType = v; emit('change'); }" size="small" @change="emit('change')">
              <a-select-option value="Current">{{ $t('editor.auto.6fe1e6e343') }}</a-select-option>
              <a-select-option value="New">{{ $t('editor.auto.ad9ce6d5b1') }}</a-select-option>
            </a-select>
          </div>
        </template>
        <div class="prop-grid-2">
          <div class="prop-row"><label>{{ $t('editor.auto.bb082cb5bb') }}</label><a-input-number :value="ensureLink(act).width" @update:value="(v: any) => { ensureLink(act).width = v; emit('change'); }" size="small" @change="emit('change')" /></div>
          <div class="prop-row"><label>{{ $t('editor.auto.1e72832676') }}</label><a-input-number :value="ensureLink(act).height" @update:value="(v: any) => { ensureLink(act).height = v; emit('change'); }" size="small" @change="emit('change')" /></div>
          <div class="prop-row"><label>{{ $t('editor.auto.748d7dc7e3') }}</label><a-input :value="ensureLink(act).title" @update:value="(v: any) => { ensureLink(act).title = v; emit('change'); }" size="small" @change="emit('change')" /></div>
          <div class="prop-row prop-row-inline"><label>{{ $t('editor.auto.949c237d19') }}</label><a-switch :checked="!!ensureLink(act).autoClose" size="small" @change="(v: any) => { ensureLink(act).autoClose = v; emit('change'); }" /></div>
        </div>
        <a-button size="small" @click="emit('open-link-dialog', act)">{{ $t('editor.auto.5b3bd0c49f') }}</a-button>
      </template>

      <!-- SetValue -->
      <template v-else-if="act.action === 'SetValue'">
        <div class="prop-sub-title">
          <span>{{ $t('editor.auto.eb8c7f3de7') }}</span>
          <a-button size="small" @click="addSetValue(act)">{{ $t('editor.auto.94191ce210') }}</a-button>
        </div>
        <div v-for="(sv, sIdx) in ensureSetValue(act)" :key="sIdx" class="prop-inline-card">
          <div class="prop-grid-2">
            <div class="prop-row"><label>{{ $t('editor.auto.2e4a5e849e') }}</label><a-input :value="sv.deviceSN" @update:value="(v: any) => { sv.deviceSN = v; emit('change'); }" size="small" @change="emit('change')" /></div>
            <div class="prop-row"><label>{{ $t('editor.auto.e5bdc9519c') }}</label><a-input :value="sv.dataID" @update:value="(v: any) => { sv.dataID = v; emit('change'); }" size="small" @change="emit('change')" /></div>
            <div class="prop-row"><label>{{ $t('editor.auto.fbd84b5d7e') }}</label><a-input :value="sv.dataName" @update:value="(v: any) => { sv.dataName = v; emit('change'); }" size="small" @change="emit('change')" /></div>
            <div class="prop-row"><label>{{ $t('editor.auto.5ae08ae49f') }}</label><a-input :value="sv.AutoSetValue" @update:value="(v: any) => { sv.AutoSetValue = v; emit('change'); }" size="small" @change="emit('change')" /></div>
          </div>
          <div class="prop-row prop-checks">
            <a-checkbox :checked="!!sv.IsManual" @change="(e: any) => { sv.IsManual = e.target.checked; emit('change'); }">{{ $t('editor.auto.b1bb57dd55') }}</a-checkbox>
            <a-checkbox :checked="!!sv.isBandDevice" @change="(e: any) => { sv.isBandDevice = e.target.checked; emit('change'); }">{{ $t('editor.auto.ff50e6883e') }}</a-checkbox>
            <a-button size="small" type="text" danger @click="ensureSetValue(act).splice(sIdx, 1); emit('change')">{{ $t('editor.auto.3755f56f2f') }}</a-button>
          </div>
        </div>
      </template>

      <!-- visible -->
      <template v-else-if="act.action === 'visible'">
        <div class="prop-sub-title">{{ $t('editor.auto.a0f65aa698') }}</div>
        <div class="prop-row">
          <label>{{ $t('editor.auto.21ee04d48d') }}</label>
          <a-select :value="act.showItems" @update:value="(v: any) => { act.showItems = v; emit('change'); }" mode="multiple" size="small" style="width: 100%" @change="emit('change')">
            <a-select-option v-for="c in cells" :key="c.id" :value="c.id">{{ c.data?.detail?.name || c.shape }}</a-select-option>
          </a-select>
        </div>
        <div class="prop-row">
          <label>{{ $t('editor.auto.65dc28b466') }}</label>
          <a-select :value="act.hideItems" @update:value="(v: any) => { act.hideItems = v; emit('change'); }" mode="multiple" size="small" style="width: 100%" @change="emit('change')">
            <a-select-option v-for="c in cells" :key="c.id" :value="c.id">{{ c.data?.detail?.name || c.shape }}</a-select-option>
          </a-select>
        </div>
      </template>

      <!-- SysScript -->
      <template v-else-if="act.action === 'SysScript'">
        <div class="prop-sub-title">{{ $t('editor.auto.ea1ec7b298') }}</div>
        <div class="prop-row">
          <label>{{ $t('editor.auto.da72dc3966') }}</label>
          <a-select
            :value="(act.ScriptList || []).map((s: any) => s.id || s.ScriptID || s)"
            mode="multiple"
            size="small"
            style="width: 100%"
            @change="(v: any) => { act.ScriptList = v.map((id: any) => ({ id, name: id })); emit('change'); }"
          >
            <a-select-option v-for="s in scripts" :key="s.id || s.ScriptID || s.name" :value="s.id || s.ScriptID || s.name">
              {{ s.name || s.ScriptName || s.id }}
            </a-select-option>
          </a-select>
        </div>
      </template>

      <!-- RestApi -->
      <template v-else-if="act.action === 'RestApi'">
        <div class="prop-sub-title">{{ $t('editor.auto.61ba68de9d') }}</div>
        <div class="prop-grid-2">
          <div class="prop-row"><label>{{ $t('editor.auto.1be7ae4fc2') }}</label><a-input :value="ensureRestApi(act).Name" @update:value="(v: any) => { ensureRestApi(act).Name = v; emit('change'); }" size="small" @change="emit('change')" /></div>
          <div class="prop-row"><label>{{ $t('editor.auto.b77e2ac8f4') }}</label>
            <a-select :value="ensureRestApi(act).Type" @update:value="(v: any) => { ensureRestApi(act).Type = v; emit('change'); }" size="small" @change="emit('change')">
              <a-select-option v-for="m in ['Get', 'Post', 'Put', 'Delete']" :key="m" :value="m">{{ m }}</a-select-option>
            </a-select>
          </div>
        </div>
        <div class="prop-row"><label>URL</label><a-input :value="ensureRestApi(act).Url" @update:value="(v: any) => { ensureRestApi(act).Url = v; emit('change'); }" size="small" @change="emit('change')" /></div>
        <div class="prop-row"><label>{{ $t('editor.auto.a908a64de0') }}</label><a-textarea :value="ensureRestApi(act).Params" @update:value="(v: any) => { ensureRestApi(act).Params = v; emit('change'); }" size="small" :rows="3" @change="emit('change')" /></div>
      </template>

      <!-- Animation -->
      <template v-else-if="act.action === 'Animation'">
        <div class="prop-sub-title">{{ $t('editor.auto.ffa8be4929') }}</div>
        <div class="prop-row">
          <label>{{ $t('editor.auto.042daa8d15') }}</label>
          <a-select :value="act.animationStatus" @update:value="(v: any) => { act.animationStatus = v; emit('change'); }" size="small" @change="emit('change')">
            <a-select-option value="start">{{ $t('editor.auto.4c4aa82065') }}</a-select-option>
            <a-select-option value="stop">{{ $t('editor.auto.4099f22c3b') }}</a-select-option>
            <a-select-option value="toggle">{{ $t('editor.auto.2f116b7d1c') }}</a-select-option>
          </a-select>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { EDITOR_REFERENCE } from "@/views/device/editor/shared/componentRegistry";
import { createDefaultAction } from "@/views/device/editor/shared/actionEngine";

defineOptions({ name: "BehaviorPropertiesTab" });

const props = withDefaults(
  defineProps<{
    detail: any;
    pages?: any[];
    cells?: any[];
    scripts?: any[];
  }>(),
  { pages: () => [], cells: () => [], scripts: () => [] }
);

const emit = defineEmits<{
  (e: "change"): void;
  (e: "open-link-dialog", act: any): void;
}>();

const events: string[] = EDITOR_REFERENCE?.editor2d?.events || ["click", "dblclick", "mousedown", "mouseup", "mouseenter", "mouseleave"];
const actionsList: string[] = EDITOR_REFERENCE?.editor2d?.actions || ["link", "SetValue", "visible", "SysScript", "DeviceView", "RestApi", "Animation"];

const actions = computed<any[]>(() => {
  if (!props.detail) return [];
  if (!Array.isArray(props.detail.action)) props.detail.action = [];
  return props.detail.action;
});

const EVENT_LABELS: Record<string, string> = {
  click: "点击 click",
  dblclick: "双击 dblclick",
  mousedown: "按下 mousedown",
  mouseup: "抬起 mouseup",
  mouseenter: "移入 mouseenter",
  mouseleave: "移出 mouseleave"
};
const ACTION_LABELS: Record<string, string> = {
  link: "打开链接 link",
  SetValue: "写入值 SetValue",
  visible: "显隐控制 visible",
  SysScript: "系统脚本 SysScript",
  DeviceView: "设备视图 DeviceView",
  RestApi: "REST 接口 RestApi",
  Animation: "动画控制 Animation"
};

function eventLabel(v: string) { return EVENT_LABELS[v] || v; }
function actionLabel(v: string) { return ACTION_LABELS[v] || v; }

function addAction() {
  actions.value.push(createDefaultAction(events[0] || "click", "link"));
  emit("change");
}
function removeAction(idx: number) {
  actions.value.splice(idx, 1);
  emit("change");
}
function onActionTypeChange(act: any) {
  if (act.action === "link") ensureLink(act);
  if (act.action === "SetValue" && !act.setValue?.length) addSetValue(act);
  if (act.action === "RestApi") ensureRestApi(act);
  emit("change");
}

function ensureLink(act: any) {
  if (!act.link || typeof act.link !== "object") act.link = {};
  const link = act.link;
  if (!link.linkType) link.linkType = "Inside";
  if (!link.Inside) link.Inside = { displayUUID: "", pageUUID: "", displayType: 1 };
  if (!link.ExternalSource) link.ExternalSource = { Url: link.External || "", Page: "" };
  if (link.width === undefined) link.width = 800;
  if (link.height === undefined) link.height = 600;
  return link;
}
function ensureSetValue(act: any) {
  if (!Array.isArray(act.setValue)) act.setValue = [];
  return act.setValue;
}
function addSetValue(act: any) {
  ensureSetValue(act).push({ deviceSN: "", IsManual: false, AutoSetValue: "", isBandDevice: false, dataID: "", dataName: "" });
  emit("change");
}
function ensureRestApi(act: any) {
  if (!act.RestApi || typeof act.RestApi !== "object") act.RestApi = {};
  if (!act.RestApi.Type) act.RestApi.Type = "Get";
  if (act.RestApi.Params === undefined) act.RestApi.Params = "{}";
  return act.RestApi;
}
</script>
