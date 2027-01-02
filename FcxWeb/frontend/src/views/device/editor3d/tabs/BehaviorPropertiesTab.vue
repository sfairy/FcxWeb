<template>
  <div v-if="item" class="tab-section event-section">
    <div class="event-add">
      <a-button type="primary" block @click="addAction">添加行为</a-button>
    </div>

    <div v-for="(act, idx) in actions" :key="idx" class="action-card">
      <div class="action-card-head">
        <span class="action-index">动作 {{ idx + 1 }}</span>
        <span class="action-title">{{ eventLabel(act.type) }} · {{ actionLabel(act.action) }}</span>
        <a-button size="small" danger type="text" @click="removeAction(idx)">删除</a-button>
      </div>

      <div class="form-grid-2">
        <div class="form-row">
          <label>事件类型</label>
          <a-select :value="act.type" size="small" @update:value="(v: any) => updateAction(idx, { type: v })">
            <a-select-option v-for="ev in events" :key="ev" :value="ev">{{ eventLabel(ev) }}</a-select-option>
          </a-select>
        </div>
        <div class="form-row">
          <label>动作类型</label>
          <a-select :value="act.action" size="small" @update:value="(v: any) => onChangeActionType(idx, v)">
            <a-select-option v-for="a in actionTypes" :key="a" :value="a">{{ actionLabel(a) }}</a-select-option>
          </a-select>
        </div>
        <div class="form-row">
          <label>延时(毫秒)</label>
          <a-input-number :value="act.SetDelay ?? '1000'" size="small" :min="0" style="width: 100%" @update:value="(v: any) => updateAction(idx, { SetDelay: v })" />
        </div>
        <div class="form-row">
          <label>权限标识</label>
          <a-input :value="act.actionAuth ?? ''" size="small" @update:value="(v: string) => updateAction(idx, { actionAuth: v })" />
        </div>
      </div>

      <div class="prop-checks">
        <a-checkbox :checked="!!act.actionConfirm" @change="(e: any) => updateAction(idx, { actionConfirm: e.target.checked })">二次确认</a-checkbox>
        <a-checkbox :checked="!!act.actionVoice" @change="(e: any) => updateAction(idx, { actionVoice: e.target.checked })">语音提示</a-checkbox>
        <a-checkbox :checked="!!act._needPassword || !!act.ActionPassword" @change="(e: any) => updateAction(idx, { _needPassword: e.target.checked, ActionPassword: e.target.checked ? act.ActionPassword || '' : '' })">密码校验</a-checkbox>
      </div>
      <div v-if="act._needPassword || act.ActionPassword" class="form-row">
        <label>动作密码</label>
        <a-input-password :value="act.ActionPassword ?? ''" size="small" @update:value="(v: string) => updateAction(idx, { ActionPassword: v })" />
      </div>

      <!-- link -->
      <template v-if="act.action === 'link'">
        <div class="prop-sub-title">链接配置</div>
        <div class="form-grid-2">
          <div class="form-row">
            <label>链接类型</label>
            <a-select :value="linkOf(act).linkType" size="small" @update:value="(v: any) => patchLink(idx, act, { linkType: v })">
              <a-select-option value="Inside">内部页面</a-select-option>
              <a-select-option value="External">外部链接</a-select-option>
            </a-select>
          </div>
          <div class="form-row switch-row">
            <label>弹窗打开</label>
            <a-switch size="small" :checked="!!linkOf(act).isPopUp" @update:checked="(v: boolean) => patchLink(idx, act, { isPopUp: v })" />
          </div>
        </div>
        <template v-if="linkOf(act).linkType === 'Inside'">
          <div class="form-row">
            <label>目标页面</label>
            <a-select :value="linkOf(act).Inside.pageUUID" size="small" @update:value="(v: any) => patchLink(idx, act, { Inside: { ...linkOf(act).Inside, pageUUID: v } })">
              <a-select-option value="">请选择页面</a-select-option>
              <a-select-option v-for="p in pages" :key="p.id" :value="p.id">{{ p.name }}</a-select-option>
            </a-select>
          </div>
          <div class="form-row">
            <label>应用 UUID</label>
            <a-input :value="linkOf(act).Inside.displayUUID" size="small" @update:value="(v: string) => patchLink(idx, act, { Inside: { ...linkOf(act).Inside, displayUUID: v } })" />
          </div>
          <div class="form-row">
            <label>显示类型</label>
            <a-select :value="linkOf(act).Inside.displayType" size="small" @update:value="(v: any) => patchLink(idx, act, { Inside: { ...linkOf(act).Inside, displayType: v } })">
              <a-select-option :value="1">2D 组态</a-select-option>
              <a-select-option :value="2">3D 数字孪生</a-select-option>
            </a-select>
          </div>
        </template>
        <template v-else>
          <div class="form-row">
            <label>外部地址</label>
            <a-input :value="linkOf(act).External || linkOf(act).ExternalSource?.Url || ''" size="small" @update:value="(v: string) => patchLink(idx, act, { External: v, ExternalSource: { ...(linkOf(act).ExternalSource || {}), Url: v } })" />
          </div>
          <div class="form-row">
            <label>打开方式</label>
            <a-select :value="linkOf(act).OpenExternalType || 'new'" size="small" @update:value="(v: any) => patchLink(idx, act, { OpenExternalType: v })">
              <a-select-option value="Current">当前窗口</a-select-option>
              <a-select-option value="New">新窗口</a-select-option>
            </a-select>
          </div>
        </template>
        <div class="form-grid-2">
          <div class="form-row"><label>弹窗宽</label><a-input-number :value="linkOf(act).width" size="small" style="width: 100%" @update:value="(v: any) => patchLink(idx, act, { width: v })" /></div>
          <div class="form-row"><label>弹窗高</label><a-input-number :value="linkOf(act).height" size="small" style="width: 100%" @update:value="(v: any) => patchLink(idx, act, { height: v })" /></div>
          <div class="form-row"><label>弹窗标题</label><a-input :value="linkOf(act).title" size="small" @update:value="(v: string) => patchLink(idx, act, { title: v })" /></div>
          <div class="form-row switch-row"><label>自动关闭</label><a-switch size="small" :checked="!!linkOf(act).autoClose" @update:checked="(v: boolean) => patchLink(idx, act, { autoClose: v })" /></div>
        </div>
      </template>

      <!-- SetValue -->
      <template v-else-if="act.action === 'SetValue'">
        <div class="prop-sub-title">
          <span>写入数据点</span>
          <a-button size="small" @click="addSetValue(idx, act)">添加数据点</a-button>
        </div>
        <div v-for="(sv, sIdx) in setValueOf(act)" :key="sIdx" class="prop-inline-card">
          <div class="form-grid-2">
            <div class="form-row"><label>设备 SN</label><a-input :value="sv.deviceSN" size="small" @update:value="(v: string) => patchSetValue(idx, act, sIdx, { deviceSN: v })" /></div>
            <div class="form-row"><label>数据点 ID</label><a-input :value="sv.dataID" size="small" @update:value="(v: string) => patchSetValue(idx, act, sIdx, { dataID: v })" /></div>
            <div class="form-row"><label>数据点名称</label><a-input :value="sv.dataName" size="small" @update:value="(v: string) => patchSetValue(idx, act, sIdx, { dataName: v })" /></div>
            <div class="form-row"><label>写入值</label><a-input :value="sv.AutoSetValue" size="small" placeholder="支持 {value}" @update:value="(v: string) => patchSetValue(idx, act, sIdx, { AutoSetValue: v })" /></div>
          </div>
          <div class="prop-checks">
            <a-checkbox :checked="!!sv.IsManual" @change="(e: any) => patchSetValue(idx, act, sIdx, { IsManual: e.target.checked })">手动写入</a-checkbox>
            <a-checkbox :checked="!!sv.isBandDevice" @change="(e: any) => patchSetValue(idx, act, sIdx, { isBandDevice: e.target.checked })">绑定设备</a-checkbox>
            <a-button size="small" danger type="text" @click="removeSetValue(idx, act, sIdx)">删除</a-button>
          </div>
        </div>
      </template>

      <!-- visible -->
      <template v-else-if="act.action === 'visible'">
        <div class="prop-sub-title">显示 / 隐藏对象</div>
        <div class="form-row">
          <label>显示对象</label>
          <a-select
            :value="(act.showItems || []).map((x: any) => x?.ID ?? x?.id ?? x)"
            mode="multiple"
            size="small"
            style="width: 100%"
            @update:value="(v: any) => updateAction(idx, { showItems: v.map((id: string) => ({ ID: id })) })"
          >
            <a-select-option v-for="obj in objects" :key="obj.id" :value="obj.id">{{ obj.name || obj.id }}</a-select-option>
          </a-select>
        </div>
        <div class="form-row">
          <label>隐藏对象</label>
          <a-select
            :value="(act.hideItems || []).map((x: any) => x?.ID ?? x?.id ?? x)"
            mode="multiple"
            size="small"
            style="width: 100%"
            @update:value="(v: any) => updateAction(idx, { hideItems: v.map((id: string) => ({ ID: id })) })"
          >
            <a-select-option v-for="obj in objects" :key="obj.id" :value="obj.id">{{ obj.name || obj.id }}</a-select-option>
          </a-select>
        </div>
      </template>

      <!-- SysScript -->
      <template v-else-if="act.action === 'SysScript'">
        <div class="prop-sub-title">系统脚本</div>
        <div class="form-row">
          <label>脚本列表</label>
          <a-select
            :value="(act.ScriptList || []).map((s: any) => s.id || s.ScriptId || s.uuid || s)"
            mode="multiple"
            size="small"
            style="width: 100%"
            @update:value="(v: any) => updateAction(idx, { ScriptList: v.map((id: string) => ({ id, uuid: id })) })"
          >
            <a-select-option v-for="s in scripts" :key="s.id || s.uuid || s.name" :value="s.id || s.uuid || s.name">{{ s.name || s.ScriptName || s.id }}</a-select-option>
          </a-select>
        </div>
      </template>

      <!-- RestApi -->
      <template v-else-if="act.action === 'RestApi'">
        <div class="prop-sub-title">REST 接口</div>
        <div class="form-grid-2">
          <div class="form-row"><label>名称</label><a-input :value="restApiOf(act).Name" size="small" @update:value="(v: string) => patchRestApi(idx, act, { Name: v })" /></div>
          <div class="form-row">
            <label>方法</label>
            <a-select :value="restApiOf(act).Type" size="small" @update:value="(v: any) => patchRestApi(idx, act, { Type: v })">
              <a-select-option v-for="m in ['Get', 'Post', 'Put', 'Delete']" :key="m" :value="m">{{ m }}</a-select-option>
            </a-select>
          </div>
        </div>
        <div class="form-row"><label>URL</label><a-input :value="restApiOf(act).Url" size="small" @update:value="(v: string) => patchRestApi(idx, act, { Url: v })" /></div>
        <div class="form-row"><label>参数 JSON</label><a-textarea :value="restApiOf(act).Params" size="small" :rows="3" @update:value="(v: string) => patchRestApi(idx, act, { Params: v })" /></div>
      </template>

      <!-- DeviceView -->
      <template v-else-if="act.action === 'DeviceView'">
        <div class="prop-sub-title">设备视图</div>
        <div class="form-grid-2">
          <div class="form-row"><label>显示 UUID</label><a-input :value="deviceViewOf(act).showUUID" size="small" @update:value="(v: string) => patchDeviceView(idx, act, { showUUID: v })" /></div>
          <div class="form-row"><label>页面 UUID</label><a-input :value="deviceViewOf(act).showPageUUID" size="small" @update:value="(v: string) => patchDeviceView(idx, act, { showPageUUID: v })" /></div>
          <div class="form-row"><label>视图类型</label><a-input :value="deviceViewOf(act).type" size="small" @update:value="(v: string) => patchDeviceView(idx, act, { type: v })" /></div>
          <div class="form-row switch-row"><label>弹窗打开</label><a-switch size="small" :checked="!!deviceViewOf(act).isPopUp" @update:checked="(v: boolean) => patchDeviceView(idx, act, { isPopUp: v })" /></div>
        </div>
      </template>

      <!-- Animation -->
      <template v-else-if="act.action === 'Animation'">
        <div class="prop-sub-title">动画状态控制</div>
        <div class="form-row">
          <label>动画状态</label>
          <a-select :value="act.animationStatus || 'play'" size="small" @update:value="(v: any) => updateAction(idx, { animationStatus: v })">
            <a-select-option value="play">播放</a-select-option>
            <a-select-option value="pause">暂停</a-select-option>
            <a-select-option value="stop">停止</a-select-option>
          </a-select>
        </div>
      </template>
    </div>
  </div>
  <div v-else class="props-empty">请选择一个对象</div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { createDefaultAction } from "@/views/device/editor/shared/actionEngine";

defineOptions({ name: "Editor3DBehaviorPropertiesTab" });

const props = withDefaults(
  defineProps<{
    item?: any;
    objects?: any[];
    pages?: any[];
    scripts?: any[];
  }>(),
  { item: null, objects: () => [], pages: () => [], scripts: () => [] }
);
const emit = defineEmits<{ (e: "update", patch: Record<string, any>): void }>();

const events = ["click", "dblclick", "mousedown", "mouseup", "mouseenter", "mouseleave"];
const actionTypes = ["link", "SetValue", "visible", "SysScript", "DeviceView", "RestApi", "Animation"];

const actions = computed<any[]>(() => (Array.isArray(props.item?.action) ? props.item.action : []));

const eventLabels: Record<string, string> = {
  click: "单击 (click)",
  dblclick: "双击 (dblclick)",
  mousedown: "鼠标按下 (mousedown)",
  mouseup: "鼠标抬起 (mouseup)",
  mouseenter: "鼠标移入 (mouseenter)",
  mouseleave: "鼠标移出 (mouseleave)"
};
const actionLabels: Record<string, string> = {
  link: "链接跳转",
  SetValue: "写入数据点",
  visible: "显示/隐藏",
  SysScript: "系统脚本",
  DeviceView: "设备视图",
  RestApi: "REST 接口",
  Animation: "动画控制"
};

function eventLabel(v: string) {
  return eventLabels[v] || v;
}
function actionLabel(v: string) {
  return actionLabels[v] || v;
}

function commit(list: any[]) {
  emit("update", { action: list });
}

function addAction() {
  const len = actions.value.length;
  const ev = len === 0 ? "click" : actions.value[len - 1]?.type || "click";
  commit([...actions.value, createDefaultAction(ev, "link")]);
}

function removeAction(idx: number) {
  commit(actions.value.filter((_, i) => i !== idx));
}

function updateAction(idx: number, patch: Record<string, any>) {
  const list = [...actions.value];
  list[idx] = { ...list[idx], ...patch };
  commit(list);
}

function onChangeActionType(idx: number, v: string) {
  const current = actions.value[idx] || {};
  const next = createDefaultAction(current.type || "click", v);
  next.SetDelay = current.SetDelay ?? next.SetDelay;
  next.actionAuth = current.actionAuth ?? "";
  next._needPassword = current._needPassword;
  next.ActionPassword = current.ActionPassword ?? "";
  next.actionConfirm = current.actionConfirm ?? false;
  next.actionVoice = current.actionVoice ?? false;
  const list = [...actions.value];
  list[idx] = next;
  commit(list);
}

function linkOf(act: any) {
  const link = act.link && typeof act.link === "object" ? act.link : {};
  const inside = link.Inside && typeof link.Inside === "object" ? link.Inside : {};
  const extSource = link.ExternalSource && typeof link.ExternalSource === "object" ? link.ExternalSource : {};
  return {
    linkType: link.linkType || "Inside",
    Inside: { displayUUID: inside.displayUUID || "", pageUUID: inside.pageUUID || "", displayType: inside.displayType ?? 1 },
    ExternalSource: { ...extSource, Url: extSource.Url || link.External || "" },
    External: link.External || "",
    isPopUp: !!link.isPopUp,
    width: link.width ?? 900,
    height: link.height ?? 600,
    title: link.title || "",
    autoClose: !!link.autoClose,
    OpenExternalType: link.OpenExternalType || "new"
  };
}

function patchLink(idx: number, act: any, patch: Record<string, any>) {
  updateAction(idx, { link: { ...linkOf(act), ...patch } });
}

function setValueOf(act: any) {
  const list = Array.isArray(act.setValue) ? act.setValue : [];
  return list.map((item: any) => ({
    deviceSN: item?.deviceSN || "",
    dataID: item?.dataID || "",
    dataName: item?.dataName || "",
    AutoSetValue: item?.AutoSetValue ?? "",
    IsManual: !!item?.IsManual,
    isBandDevice: !!item?.isBandDevice
  }));
}

function addSetValue(idx: number, act: any) {
  updateAction(idx, { setValue: [...setValueOf(act), { deviceSN: "", IsManual: false, AutoSetValue: "", isBandDevice: false, dataID: "", dataName: "" }] });
}

function patchSetValue(idx: number, act: any, sIdx: number, patch: Record<string, any>) {
  const list = setValueOf(act);
  list[sIdx] = { ...list[sIdx], ...patch };
  updateAction(idx, { setValue: list });
}

function removeSetValue(idx: number, act: any, sIdx: number) {
  const list = setValueOf(act).filter((_: any, i: number) => i !== sIdx);
  updateAction(idx, { setValue: list });
}

function restApiOf(act: any) {
  const cfg = act.RestApi && typeof act.RestApi === "object" ? act.RestApi : {};
  return { Name: cfg.Name || "", Type: cfg.Type || "Post", Url: cfg.Url || "", Params: cfg.Params || "{}" };
}
function patchRestApi(idx: number, act: any, patch: Record<string, any>) {
  updateAction(idx, { RestApi: { ...restApiOf(act), ...patch } });
}

function deviceViewOf(act: any) {
  const cfg = act.DeviceView && typeof act.DeviceView === "object" ? act.DeviceView : {};
  return { showUUID: cfg.showUUID || "", showPageUUID: cfg.showPageUUID || "", type: cfg.type ?? "", isPopUp: !!cfg.isPopUp };
}
function patchDeviceView(idx: number, act: any, patch: Record<string, any>) {
  updateAction(idx, { DeviceView: { ...deviceViewOf(act), ...patch } });
}
</script>

<style src="@/styles/views/device/editor3d/tabs/BehaviorPropertiesTab.css" scoped></style>
