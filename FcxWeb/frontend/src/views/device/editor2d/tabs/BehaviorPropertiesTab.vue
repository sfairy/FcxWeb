<template>
  <div v-if="detail" class="ism-properties-section behavior-tab">
    <div class="prop-group-title">
      <span>{{ $t('editor.auto.behaviorEvents') }}</span>
      <a-button size="small" type="primary" @click="addAction">{{ $t('editor.auto.addAction') }}</a-button>
    </div>
    <div v-if="!actions.length" class="prop-empty">{{ $t('editor.auto.noEventActionsHint') }}</div>
    <div v-for="(act, idx) in actions" :key="idx" class="prop-card">
      <div class="prop-card-head">
        <span>{{ $t('editor.auto.action') }}{{ idx + 1 }} · {{ act.action }}</span>
        <a-button size="small" danger type="text" @click="removeAction(idx)">{{ $t('editor.auto.delete') }}</a-button>
      </div>
      <div class="prop-grid-2">
        <div class="prop-row">
          <label>{{ $t('editor.auto.eventType') }}</label>
          <a-select :value="act.type" @update:value="(v: any) => { act.type = v; emit('change'); }" size="small" @change="emit('change')">
            <a-select-option v-for="ev in events" :key="ev" :value="ev">{{ eventLabel(ev) }}</a-select-option>
          </a-select>
        </div>
        <div class="prop-row">
          <label>{{ $t('editor.auto.actionType') }}</label>
          <a-select :value="act.action" @update:value="(v: any) => { act.action = v; emit('change'); }" size="small" @change="onActionTypeChange(act)">
            <a-select-option v-for="a in actionsList" :key="a" :value="a">{{ actionLabel(a) }}</a-select-option>
          </a-select>
        </div>
      </div>
      <div class="prop-grid-2">
        <div class="prop-row"><label>{{ $t('editor.auto.behaviorDelayMs') }}</label><a-input-number :value="act.SetDelay" @update:value="(v: any) => { act.SetDelay = v; emit('change'); }" size="small" :min="0" @change="emit('change')" /></div>
        <div class="prop-row"><label>{{ $t('editor.auto.permissionKey') }}</label><a-input :value="act.actionAuth" @update:value="(v: any) => { act.actionAuth = v; emit('change'); }" size="small" @change="emit('change')" /></div>
      </div>
      <div class="prop-row prop-checks">
        <a-checkbox :checked="!!act.actionConfirm" @change="(e: any) => { act.actionConfirm = e.target.checked; emit('change'); }">{{ $t('editor.auto.confirmAction') }}</a-checkbox>
        <a-checkbox :checked="!!act.actionVoice" @change="(e: any) => { act.actionVoice = e.target.checked; emit('change'); }">{{ $t('editor.auto.voicePrompt') }}</a-checkbox>
        <a-checkbox :checked="!!act._needPassword" @change="(e: any) => { act._needPassword = e.target.checked; act.ActionPassword = e.target.checked ? act.ActionPassword || '' : ''; emit('change'); }">{{ $t('editor.auto.passwordVerification') }}</a-checkbox>
      </div>
      <div v-if="act._needPassword || act.ActionPassword" class="prop-row">
        <label>{{ $t('editor.auto.actionPassword') }}</label>
        <a-input-password :value="act.ActionPassword" @update:value="(v: any) => { act.ActionPassword = v; emit('change'); }" size="small" @change="emit('change')" />
      </div>

      <!-- link -->
      <template v-if="act.action === 'link'">
        <div class="prop-sub-title">{{ $t('editor.auto.linkConfiguration') }}</div>
        <div class="prop-grid-2">
          <div class="prop-row">
            <label>{{ $t('editor.auto.linkType') }}</label>
            <a-select :value="ensureLink(act).linkType" @update:value="(v: any) => { ensureLink(act).linkType = v; emit('change'); }" size="small" @change="emit('change')">
              <a-select-option value="Inside">{{ $t('editor.auto.internalPage') }}</a-select-option>
              <a-select-option value="External">{{ $t('editor.auto.externalLink') }}</a-select-option>
            </a-select>
          </div>
          <div class="prop-row prop-row-inline">
            <label>{{ $t('editor.auto.openInDialog') }}</label>
            <a-switch :checked="!!ensureLink(act).isPopUp" size="small" @change="(v: any) => { ensureLink(act).isPopUp = v; emit('change'); }" />
          </div>
        </div>
        <template v-if="ensureLink(act).linkType === 'Inside'">
          <div class="prop-row">
            <label>{{ $t('editor.auto.targetPage') }}</label>
            <a-select :value="ensureLink(act).Inside.pageUUID" @update:value="(v: any) => { ensureLink(act).Inside.pageUUID = v; emit('change'); }" size="small" @change="emit('change')">
              <a-select-option value="">{{ $t('editor.auto.pleaseSelectAPage') }}</a-select-option>
              <a-select-option v-for="p in pages" :key="p.id" :value="p.id">{{ p.name }}</a-select-option>
            </a-select>
          </div>
          <div class="prop-row">
            <label>{{ $t('editor.auto.applyUuid') }}</label>
            <a-input :value="ensureLink(act).Inside.displayUUID" @update:value="(v: any) => { ensureLink(act).Inside.displayUUID = v; emit('change'); }" size="small" @change="emit('change')" />
          </div>
          <div class="prop-row">
            <label>{{ $t('editor.auto.displayType') }}</label>
            <a-select :value="ensureLink(act).Inside.displayType" @update:value="(v: any) => { ensureLink(act).Inside.displayType = v; emit('change'); }" size="small" @change="emit('change')">
              <a-select-option :value="1">{{ $t('editor.auto.configuration2d') }}</a-select-option>
              <a-select-option :value="2">{{ $t('editor.auto.digitalTwin3d') }}</a-select-option>
            </a-select>
          </div>
        </template>
        <template v-else>
          <div class="prop-row">
            <label>{{ $t('editor.auto.externalAddress') }}</label>
            <a-input :value="ensureLink(act).ExternalSource.Url || ensureLink(act).External" @update:value="(v: any) => { const l = ensureLink(act); l.External = v; l.ExternalSource.Url = v; emit('change'); }" size="small" @change="emit('change')" />
          </div>
          <div class="prop-row">
            <label>{{ $t('editor.auto.openMode') }}</label>
            <a-select :value="ensureLink(act).OpenExternalType" @update:value="(v: any) => { ensureLink(act).OpenExternalType = v; emit('change'); }" size="small" @change="emit('change')">
              <a-select-option value="Current">{{ $t('editor.auto.currentWindow') }}</a-select-option>
              <a-select-option value="New">{{ $t('editor.auto.newWindow') }}</a-select-option>
            </a-select>
          </div>
        </template>
        <div class="prop-grid-2">
          <div class="prop-row"><label>{{ $t('editor.auto.dialogWidth') }}</label><a-input-number :value="ensureLink(act).width" @update:value="(v: any) => { ensureLink(act).width = v; emit('change'); }" size="small" @change="emit('change')" /></div>
          <div class="prop-row"><label>{{ $t('editor.auto.dialogHeight') }}</label><a-input-number :value="ensureLink(act).height" @update:value="(v: any) => { ensureLink(act).height = v; emit('change'); }" size="small" @change="emit('change')" /></div>
          <div class="prop-row"><label>{{ $t('editor.auto.title') }}</label><a-input :value="ensureLink(act).title" @update:value="(v: any) => { ensureLink(act).title = v; emit('change'); }" size="small" @change="emit('change')" /></div>
          <div class="prop-row prop-row-inline"><label>{{ $t('editor.auto.autoClose') }}</label><a-switch :checked="!!ensureLink(act).autoClose" size="small" @change="(v: any) => { ensureLink(act).autoClose = v; emit('change'); }" /></div>
        </div>
        <a-button size="small" @click="emit('open-link-dialog', act)">{{ $t('editor.auto.pageSelector') }}</a-button>
      </template>

      <!-- SetValue -->
      <template v-else-if="act.action === 'SetValue'">
        <div class="prop-sub-title">
          <span>{{ $t('editor.auto.writeDataPoint') }}</span>
          <a-button size="small" @click="addSetValue(act)">{{ $t('editor.auto.add') }}</a-button>
        </div>
        <div v-for="(sv, sIdx) in ensureSetValue(act)" :key="sIdx" class="prop-inline-card">
          <div class="prop-grid-2">
            <div class="prop-row"><label>{{ $t('editor.auto.deviceSn') }}</label><a-input :value="sv.deviceSN" @update:value="(v: any) => { sv.deviceSN = v; emit('change'); }" size="small" @change="emit('change')" /></div>
            <div class="prop-row"><label>{{ $t('editor.auto.dataPointId') }}</label><a-input :value="sv.dataID" @update:value="(v: any) => { sv.dataID = v; emit('change'); }" size="small" @change="emit('change')" /></div>
            <div class="prop-row"><label>{{ $t('editor.auto.dataPointName') }}</label><a-input :value="sv.dataName" @update:value="(v: any) => { sv.dataName = v; emit('change'); }" size="small" @change="emit('change')" /></div>
            <div class="prop-row"><label>{{ $t('editor.auto.writeValueLabel') }}</label><a-input :value="sv.AutoSetValue" @update:value="(v: any) => { sv.AutoSetValue = v; emit('change'); }" size="small" @change="emit('change')" /></div>
          </div>
          <div class="prop-row prop-checks">
            <a-checkbox :checked="!!sv.IsManual" @change="(e: any) => { sv.IsManual = e.target.checked; emit('change'); }">{{ $t('editor.auto.manualWrite') }}</a-checkbox>
            <a-checkbox :checked="!!sv.isBandDevice" @change="(e: any) => { sv.isBandDevice = e.target.checked; emit('change'); }">{{ $t('editor.auto.bindDevice') }}</a-checkbox>
            <a-button size="small" type="text" danger @click="ensureSetValue(act).splice(sIdx, 1); emit('change')">{{ $t('editor.auto.delete') }}</a-button>
          </div>
        </div>
      </template>

      <!-- visible -->
      <template v-else-if="act.action === 'visible'">
        <div class="prop-sub-title">{{ $t('editor.auto.showHideElement') }}</div>
        <div class="prop-row">
          <label>{{ $t('editor.auto.showElement') }}</label>
          <a-select :value="act.showItems" @update:value="(v: any) => { act.showItems = v; emit('change'); }" mode="multiple" size="small" style="width: 100%" @change="emit('change')">
            <a-select-option v-for="c in cells" :key="c.id" :value="c.id">{{ c.data?.detail?.name || c.shape }}</a-select-option>
          </a-select>
        </div>
        <div class="prop-row">
          <label>{{ $t('editor.auto.hideElement') }}</label>
          <a-select :value="act.hideItems" @update:value="(v: any) => { act.hideItems = v; emit('change'); }" mode="multiple" size="small" style="width: 100%" @change="emit('change')">
            <a-select-option v-for="c in cells" :key="c.id" :value="c.id">{{ c.data?.detail?.name || c.shape }}</a-select-option>
          </a-select>
        </div>
      </template>

      <!-- SysScript -->
      <template v-else-if="act.action === 'SysScript'">
        <div class="prop-sub-title">{{ $t('editor.auto.systemScript') }}</div>
        <div class="prop-row">
          <label>{{ $t('editor.auto.scriptList') }}</label>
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
        <div class="prop-sub-title">{{ $t('editor.auto.restApi') }}</div>
        <div class="prop-grid-2">
          <div class="prop-row"><label>{{ $t('editor.auto.name') }}</label><a-input :value="ensureRestApi(act).Name" @update:value="(v: any) => { ensureRestApi(act).Name = v; emit('change'); }" size="small" @change="emit('change')" /></div>
          <div class="prop-row"><label>{{ $t('editor.auto.method') }}</label>
            <a-select :value="ensureRestApi(act).Type" @update:value="(v: any) => { ensureRestApi(act).Type = v; emit('change'); }" size="small" @change="emit('change')">
              <a-select-option v-for="m in ['Get', 'Post', 'Put', 'Delete']" :key="m" :value="m">{{ m }}</a-select-option>
            </a-select>
          </div>
        </div>
        <div class="prop-row"><label>URL</label><a-input :value="ensureRestApi(act).Url" @update:value="(v: any) => { ensureRestApi(act).Url = v; emit('change'); }" size="small" @change="emit('change')" /></div>
        <div class="prop-row"><label>{{ $t('editor.auto.parametersJson') }}</label><a-textarea :value="ensureRestApi(act).Params" @update:value="(v: any) => { ensureRestApi(act).Params = v; emit('change'); }" size="small" :rows="3" @change="emit('change')" /></div>
      </template>

      <!-- Animation -->
      <template v-else-if="act.action === 'Animation'">
        <div class="prop-sub-title">{{ $t('editor.auto.animationControl') }}</div>
        <div class="prop-row">
          <label>{{ $t('editor.auto.animationStatus') }}</label>
          <a-select :value="act.animationStatus" @update:value="(v: any) => { act.animationStatus = v; emit('change'); }" size="small" @change="emit('change')">
            <a-select-option value="start">{{ $t('editor.auto.startEnable') }}</a-select-option>
            <a-select-option value="stop">{{ $t('editor.auto.stopDisable') }}</a-select-option>
            <a-select-option value="toggle">{{ $t('editor.auto.switchActionOption') }}</a-select-option>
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
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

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
  click: t('editor.auto.eventClick2d'),
  dblclick: t('editor.auto.eventDblclick2d'),
  mousedown: t('editor.auto.eventMousedown2d'),
  mouseup: t('editor.auto.eventMouseup2d'),
  mouseenter: t('editor.auto.eventMouseenter2d'),
  mouseleave: t('editor.auto.eventMouseleave2d')
};
const ACTION_LABELS: Record<string, string> = {
  link: t('editor.auto.actionOpenLink'),
  SetValue: t('editor.auto.actionSetValue'),
  visible: t('editor.auto.actionVisible'),
  SysScript: t('editor.auto.actionSysScript'),
  DeviceView: t('editor.auto.actionDeviceView'),
  RestApi: t('editor.auto.actionRestApi'),
  Animation: t('editor.auto.actionAnimation')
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
