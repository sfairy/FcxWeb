<template>
  <div v-if="detail" class="ism-properties-section behavior-tab">
    <div class="prop-group-title">
      <span>行为事件</span>
      <a-button size="small" type="primary" @click="addAction">添加动作</a-button>
    </div>
    <div v-if="!actions.length" class="prop-empty">暂无事件动作，点击“添加动作”配置交互行为。</div>
    <div v-for="(act, idx) in actions" :key="idx" class="prop-card">
      <div class="prop-card-head">
        <span>动作 {{ idx + 1 }} · {{ act.action }}</span>
        <a-button size="small" danger type="text" @click="removeAction(idx)">删除</a-button>
      </div>
      <div class="prop-grid-2">
        <div class="prop-row">
          <label>事件类型</label>
          <a-select :value="act.type" @update:value="(v: any) => { act.type = v; emit('change'); }" size="small" @change="emit('change')">
            <a-select-option v-for="ev in events" :key="ev" :value="ev">{{ eventLabel(ev) }}</a-select-option>
          </a-select>
        </div>
        <div class="prop-row">
          <label>动作类型</label>
          <a-select :value="act.action" @update:value="(v: any) => { act.action = v; emit('change'); }" size="small" @change="onActionTypeChange(act)">
            <a-select-option v-for="a in actionsList" :key="a" :value="a">{{ actionLabel(a) }}</a-select-option>
          </a-select>
        </div>
      </div>
      <div class="prop-grid-2">
        <div class="prop-row"><label>延时(ms)</label><a-input-number :value="act.SetDelay" @update:value="(v: any) => { act.SetDelay = v; emit('change'); }" size="small" :min="0" @change="emit('change')" /></div>
        <div class="prop-row"><label>权限标识</label><a-input :value="act.actionAuth" @update:value="(v: any) => { act.actionAuth = v; emit('change'); }" size="small" @change="emit('change')" /></div>
      </div>
      <div class="prop-row prop-checks">
        <a-checkbox :checked="!!act.actionConfirm" @change="(e: any) => { act.actionConfirm = e.target.checked; emit('change'); }">二次确认</a-checkbox>
        <a-checkbox :checked="!!act.actionVoice" @change="(e: any) => { act.actionVoice = e.target.checked; emit('change'); }">语音提示</a-checkbox>
        <a-checkbox :checked="!!act._needPassword" @change="(e: any) => { act._needPassword = e.target.checked; act.ActionPassword = e.target.checked ? act.ActionPassword || '' : ''; emit('change'); }">密码校验</a-checkbox>
      </div>
      <div v-if="act._needPassword || act.ActionPassword" class="prop-row">
        <label>动作密码</label>
        <a-input-password :value="act.ActionPassword" @update:value="(v: any) => { act.ActionPassword = v; emit('change'); }" size="small" @change="emit('change')" />
      </div>

      <!-- link -->
      <template v-if="act.action === 'link'">
        <div class="prop-sub-title">链接配置</div>
        <div class="prop-grid-2">
          <div class="prop-row">
            <label>链接类型</label>
            <a-select :value="ensureLink(act).linkType" @update:value="(v: any) => { ensureLink(act).linkType = v; emit('change'); }" size="small" @change="emit('change')">
              <a-select-option value="Inside">内部页面</a-select-option>
              <a-select-option value="External">外部链接</a-select-option>
            </a-select>
          </div>
          <div class="prop-row prop-row-inline">
            <label>弹窗打开</label>
            <a-switch :checked="!!ensureLink(act).isPopUp" size="small" @change="(v: any) => { ensureLink(act).isPopUp = v; emit('change'); }" />
          </div>
        </div>
        <template v-if="ensureLink(act).linkType === 'Inside'">
          <div class="prop-row">
            <label>目标页面</label>
            <a-select :value="ensureLink(act).Inside.pageUUID" @update:value="(v: any) => { ensureLink(act).Inside.pageUUID = v; emit('change'); }" size="small" @change="emit('change')">
              <a-select-option value="">请选择页面</a-select-option>
              <a-select-option v-for="p in pages" :key="p.id" :value="p.id">{{ p.name }}</a-select-option>
            </a-select>
          </div>
          <div class="prop-row">
            <label>应用 UUID</label>
            <a-input :value="ensureLink(act).Inside.displayUUID" @update:value="(v: any) => { ensureLink(act).Inside.displayUUID = v; emit('change'); }" size="small" @change="emit('change')" />
          </div>
          <div class="prop-row">
            <label>显示类型</label>
            <a-select :value="ensureLink(act).Inside.displayType" @update:value="(v: any) => { ensureLink(act).Inside.displayType = v; emit('change'); }" size="small" @change="emit('change')">
              <a-select-option :value="1">2D 组态</a-select-option>
              <a-select-option :value="2">3D 数字孪生</a-select-option>
            </a-select>
          </div>
        </template>
        <template v-else>
          <div class="prop-row">
            <label>外部地址</label>
            <a-input :value="ensureLink(act).ExternalSource.Url || ensureLink(act).External" @update:value="(v: any) => { const l = ensureLink(act); l.External = v; l.ExternalSource.Url = v; emit('change'); }" size="small" @change="emit('change')" />
          </div>
          <div class="prop-row">
            <label>打开方式</label>
            <a-select :value="ensureLink(act).OpenExternalType" @update:value="(v: any) => { ensureLink(act).OpenExternalType = v; emit('change'); }" size="small" @change="emit('change')">
              <a-select-option value="Current">当前窗口</a-select-option>
              <a-select-option value="New">新窗口</a-select-option>
            </a-select>
          </div>
        </template>
        <div class="prop-grid-2">
          <div class="prop-row"><label>弹窗宽</label><a-input-number :value="ensureLink(act).width" @update:value="(v: any) => { ensureLink(act).width = v; emit('change'); }" size="small" @change="emit('change')" /></div>
          <div class="prop-row"><label>弹窗高</label><a-input-number :value="ensureLink(act).height" @update:value="(v: any) => { ensureLink(act).height = v; emit('change'); }" size="small" @change="emit('change')" /></div>
          <div class="prop-row"><label>标题</label><a-input :value="ensureLink(act).title" @update:value="(v: any) => { ensureLink(act).title = v; emit('change'); }" size="small" @change="emit('change')" /></div>
          <div class="prop-row prop-row-inline"><label>自动关闭</label><a-switch :checked="!!ensureLink(act).autoClose" size="small" @change="(v: any) => { ensureLink(act).autoClose = v; emit('change'); }" /></div>
        </div>
        <a-button size="small" @click="emit('open-link-dialog', act)">页面选择器...</a-button>
      </template>

      <!-- SetValue -->
      <template v-else-if="act.action === 'SetValue'">
        <div class="prop-sub-title">
          <span>写入数据点</span>
          <a-button size="small" @click="addSetValue(act)">添加</a-button>
        </div>
        <div v-for="(sv, sIdx) in ensureSetValue(act)" :key="sIdx" class="prop-inline-card">
          <div class="prop-grid-2">
            <div class="prop-row"><label>设备 SN</label><a-input :value="sv.deviceSN" @update:value="(v: any) => { sv.deviceSN = v; emit('change'); }" size="small" @change="emit('change')" /></div>
            <div class="prop-row"><label>数据点 ID</label><a-input :value="sv.dataID" @update:value="(v: any) => { sv.dataID = v; emit('change'); }" size="small" @change="emit('change')" /></div>
            <div class="prop-row"><label>数据点名称</label><a-input :value="sv.dataName" @update:value="(v: any) => { sv.dataName = v; emit('change'); }" size="small" @change="emit('change')" /></div>
            <div class="prop-row"><label>写入值</label><a-input :value="sv.AutoSetValue" @update:value="(v: any) => { sv.AutoSetValue = v; emit('change'); }" size="small" @change="emit('change')" /></div>
          </div>
          <div class="prop-row prop-checks">
            <a-checkbox :checked="!!sv.IsManual" @change="(e: any) => { sv.IsManual = e.target.checked; emit('change'); }">手动写入</a-checkbox>
            <a-checkbox :checked="!!sv.isBandDevice" @change="(e: any) => { sv.isBandDevice = e.target.checked; emit('change'); }">绑定设备</a-checkbox>
            <a-button size="small" type="text" danger @click="ensureSetValue(act).splice(sIdx, 1); emit('change')">删除</a-button>
          </div>
        </div>
      </template>

      <!-- visible -->
      <template v-else-if="act.action === 'visible'">
        <div class="prop-sub-title">显示 / 隐藏元素</div>
        <div class="prop-row">
          <label>显示元素</label>
          <a-select :value="act.showItems" @update:value="(v: any) => { act.showItems = v; emit('change'); }" mode="multiple" size="small" style="width: 100%" @change="emit('change')">
            <a-select-option v-for="c in cells" :key="c.id" :value="c.id">{{ c.data?.detail?.name || c.shape }}</a-select-option>
          </a-select>
        </div>
        <div class="prop-row">
          <label>隐藏元素</label>
          <a-select :value="act.hideItems" @update:value="(v: any) => { act.hideItems = v; emit('change'); }" mode="multiple" size="small" style="width: 100%" @change="emit('change')">
            <a-select-option v-for="c in cells" :key="c.id" :value="c.id">{{ c.data?.detail?.name || c.shape }}</a-select-option>
          </a-select>
        </div>
      </template>

      <!-- SysScript -->
      <template v-else-if="act.action === 'SysScript'">
        <div class="prop-sub-title">系统脚本</div>
        <div class="prop-row">
          <label>脚本列表</label>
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
        <div class="prop-sub-title">REST 接口</div>
        <div class="prop-grid-2">
          <div class="prop-row"><label>名称</label><a-input :value="ensureRestApi(act).Name" @update:value="(v: any) => { ensureRestApi(act).Name = v; emit('change'); }" size="small" @change="emit('change')" /></div>
          <div class="prop-row"><label>方法</label>
            <a-select :value="ensureRestApi(act).Type" @update:value="(v: any) => { ensureRestApi(act).Type = v; emit('change'); }" size="small" @change="emit('change')">
              <a-select-option v-for="m in ['Get', 'Post', 'Put', 'Delete']" :key="m" :value="m">{{ m }}</a-select-option>
            </a-select>
          </div>
        </div>
        <div class="prop-row"><label>URL</label><a-input :value="ensureRestApi(act).Url" @update:value="(v: any) => { ensureRestApi(act).Url = v; emit('change'); }" size="small" @change="emit('change')" /></div>
        <div class="prop-row"><label>参数 JSON</label><a-textarea :value="ensureRestApi(act).Params" @update:value="(v: any) => { ensureRestApi(act).Params = v; emit('change'); }" size="small" :rows="3" @change="emit('change')" /></div>
      </template>

      <!-- Animation -->
      <template v-else-if="act.action === 'Animation'">
        <div class="prop-sub-title">动画控制</div>
        <div class="prop-row">
          <label>动画状态</label>
          <a-select :value="act.animationStatus" @update:value="(v: any) => { act.animationStatus = v; emit('change'); }" size="small" @change="emit('change')">
            <a-select-option value="start">开始 / 启用</a-select-option>
            <a-select-option value="stop">停止 / 禁用</a-select-option>
            <a-select-option value="toggle">切换</a-select-option>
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
