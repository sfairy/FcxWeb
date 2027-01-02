/**
 * 2D / 3D 共享事件动作引擎。
 * 事件：click / dblclick / mousedown / mouseup / mouseenter / mouseleave
 * 动作：link / SetValue / visible / SysScript / DeviceView / RestApi / Animation（3D 无 DeviceView 入口）
 * 公共字段：actionAuth、ActionPassword、actionVoice、actionConfirm、SetDelay（毫秒）
 */
import { Modal } from "ant-design-vue";
import router from "@/router";
import * as request from "@/api/client";
import * as ROUTES from "@/constants/Routes";
import { animationEngine } from "./animationEngine";
import { runtimeData } from "./runtimeData";
import type { AnyRec } from "./legacyTypes";
import { translate } from "@/locales";

export const ACTION_EVENTS = ["click", "dblclick", "mousedown", "mouseup", "mouseenter", "mouseleave"] as const;
export const ACTION_TYPES = ["link", "SetValue", "visible", "SysScript", "DeviceView", "RestApi", "Animation"] as const;

export interface ActionExecutionContext {
  sourceId?: string;
  source?: AnyRec;
  editMode?: boolean;
  runtime?: typeof runtimeData;
  /** 显隐控制：未提供时通过 DOM 兜底 */
  setVisible?: (identifier: string, visible: boolean) => void;
  /** 设备视图动作 */
  deviceView?: (config: AnyRec, action: AnyRec) => void;
  /** 链接动作（内部/外部跳转可重写） */
  link?: (config: AnyRec, action: AnyRec) => void | Promise<void>;
  /** 动画动作（默认写动画引擎状态） */
  animation?: (status: any, action: AnyRec) => void;
  /** REST 返回回调 */
  onRestResult?: (data: any, action: AnyRec) => void;
  /** 二次确认覆盖（默认使用 AntD Modal.confirm） */
  confirm?: (action: AnyRec) => Promise<boolean>;
  /** 密码校验覆盖 */
  password?: (action: AnyRec) => Promise<string | null>;
  /** 错误/提示通知 */
  notify?: (message: string, type?: "info" | "success" | "error" | "warning") => void;
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, Math.max(0, ms)));
}

function readUserRoles(): string[] {
  if (typeof window === "undefined") return [];
  const roles: string[] = [];
  try {
    const raw = window.localStorage.getItem("admin.roles");
    if (raw) {
      const parsed = JSON.parse(raw);
      const list = Array.isArray(parsed) ? parsed : [parsed];
      list.forEach((item) => {
        if (item && typeof item === "object") roles.push(String((item as AnyRec).Name ?? (item as AnyRec).name ?? (item as AnyRec).uuid ?? ""));
        else if (item !== null && item !== undefined) roles.push(String(item));
      });
    }
  } catch {
    /* ignore */
  }
  return roles.filter(Boolean);
}

function hasActionPermission(actionAuth: unknown): boolean {
  if (actionAuth === undefined || actionAuth === null || actionAuth === "") return true;
  const roles = readUserRoles();
  // 本地会话不暴露角色时保持原版宽松行为，避免无权限元数据导致全部动作被拦截
  if (!roles.length) return true;
  const required = Array.isArray(actionAuth)
    ? actionAuth.map(String)
    : String(actionAuth)
        .split(/[,，]/)
        .map((item) => item.trim())
        .filter(Boolean);
  if (!required.length) return true;
  return required.some((role) => roles.includes(role));
}

async function defaultConfirm(action: AnyRec): Promise<boolean> {
  return new Promise((resolve) => {
    try {
      Modal.confirm({
        title: translate("editor.auto.operationConfirmation"),
        content: action.actionConfirm === true ? translate("editor.auto.executeThisOperation") : String(action.actionConfirm),
        okText: translate("editor.auto.confirm"),
        cancelText: translate("editor.auto.cancel"),
        onOk: () => resolve(true),
        onCancel: () => resolve(false)
      });
    } catch {
      resolve(true);
    }
  });
}

async function defaultPassword(action: AnyRec): Promise<string | null> {
  if (typeof window === "undefined") return null;
  return window.prompt(translate("editor.auto.operationPasswordPlaceholder"));
}

function speak(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "zh-CN";
    window.speechSynthesis.speak(utterance);
  } catch {
    /* ignore */
  }
}

function normalizeList(value: any): any[] {
  if (Array.isArray(value)) return value;
  if (value === null || value === undefined || value === "") return [];
  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) return parsed;
    } catch {
      /* ignore */
    }
    return value.split(/[,，]/).map((item) => item.trim()).filter(Boolean);
  }
  return [value];
}

function buildInternalUrl(displayUUID: string, pageUUID: string, displayType: number | string): string {
  const base = String(displayType) === "2" ? `/DisPlay3DRunApp/${displayUUID}` : `/AppRun/${displayUUID}`;
  return pageUUID ? `${base}?pageId=${encodeURIComponent(pageUUID)}` : base;
}

function openPopup(url: string, config: AnyRec) {
  const width = Math.max(200, Number(config.width) || 900);
  const height = Math.max(200, Number(config.height) || 600);
  const left = Math.max(0, Math.round((window.screen.width - width) / 2));
  const top = Math.max(0, Math.round((window.screen.height - height) / 2));
  const target = config.title ? String(config.title).replace(/[^\w\u4e00-\u9fa5-]/g, "_") : "_blank";
  const win = window.open(url, target, `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`);
  if (win && config.autoClose) {
    const ms = Number(config.autoClose) > 0 ? Number(config.autoClose) * 1000 : 0;
    if (ms >= 1000) setTimeout(() => win.close(), ms);
  }
  return win;
}

async function executeLink(action: AnyRec, ctx: ActionExecutionContext) {
  const config: AnyRec = action.link && typeof action.link === "object" ? action.link : action;
  if (ctx.link) {
    await ctx.link(config, action);
    return;
  }
  const linkType = String(config.linkType || action.linkType || "Inside");
  let targetUrl = "";
  let internal = false;
  if (linkType === "External") {
    const source = String(config.ExternalSource || "Url");
    const page = config.ExternalPage || {};
    if (source !== "Url" && page && page.displayUUID) {
      targetUrl = buildInternalUrl(String(page.displayUUID), String(page.pageUUID || ""), Number(page.displayType || 1));
      internal = true;
    } else {
      targetUrl = String(config.External || action.External || "");
    }
  } else {
    const inside = config.Inside || config.inside || {};
    const displayUUID = String(inside.displayUUID ?? inside.displayUuid ?? config.displayUUID ?? "");
    const pageUUID = String(inside.pageUUID ?? inside.pageUuid ?? config.pageUUID ?? "");
    const displayType = inside.displayType ?? config.displayType ?? 1;
    if (!displayUUID) return;
    targetUrl = buildInternalUrl(displayUUID, pageUUID, displayType);
    internal = true;
  }
  if (!targetUrl) return;
  if (config.isPopUp) {
    const resolved = internal ? router.resolve(targetUrl).href : targetUrl;
    openPopup(resolved, config);
    return;
  }
  if (internal) {
    await router.push(targetUrl);
  } else if (String(config.OpenExternalType || "new") === "new") {
    window.open(targetUrl, "_blank", "noopener");
  } else {
    window.location.href = targetUrl;
  }
}

async function executeSetValue(action: AnyRec, ctx: ActionExecutionContext) {
  const store = ctx.runtime || runtimeData;
  const list = normalizeList(action.setValue);
  for (const item of list) {
    if (!item || typeof item !== "object") continue;
    const binding = {
      deviceSN: String(item.deviceSN ?? ""),
      isBandDevice: Boolean(item.isBandDevice),
      dataID: String(item.dataID ?? ""),
      dataName: String(item.dataName ?? item.name ?? "")
    };
    if (!binding.dataID && !binding.dataName && !binding.deviceSN) continue;
    let value: any = item.AutoSetValue;
    if (item.IsManual && (value === undefined || value === "" || value === null)) {
      if (typeof window !== "undefined") value = window.prompt(translate("editor.auto.pleaseEnterFieldValueMessage", { p0: binding.dataName || binding.dataID }));
    }
    if (value === undefined || value === null) continue;
    if (typeof value === "string" && value.includes("{value}")) {
      const current = store.findPoint(binding);
      value = value.replace(/\{value\}/g, current?.value ?? "");
    }
    await store.writeValue(binding, value);
  }
}

function executeVisible(action: AnyRec, ctx: ActionExecutionContext) {
  const showItems = normalizeList(action.showItems);
  const hideItems = normalizeList(action.hideItems);
  const apply = (identifier: string, visible: boolean) => {
    if (!identifier) return;
    if (ctx.setVisible) {
      ctx.setVisible(identifier, visible);
      return;
    }
    if (typeof document === "undefined") return;
    const selectors = [
      `[data-identifier="${CSS.escape(identifier)}"]`,
      `[data-cell-id="${CSS.escape(identifier)}"]`,
      `[data-object-id="${CSS.escape(identifier)}"]`
    ];
    selectors.forEach((selector) => {
      const el = document.querySelector<HTMLElement>(selector);
      if (el) el.style.display = visible ? "" : "none";
    });
  };
  showItems.forEach((item) => apply(String(item?.ID ?? item?.id ?? item?.identifier ?? item), true));
  hideItems.forEach((item) => apply(String(item?.ID ?? item?.id ?? item?.identifier ?? item), false));
}

async function executeSysScript(action: AnyRec) {
  const scripts = normalizeList(action.ScriptList);
  for (const item of scripts) {
    const id = String(item?.uuid ?? item?.id ?? item?.ScriptId ?? item?.value ?? item ?? "");
    if (!id) continue;
    await request.request(ROUTES.EXECSYSTEMSCRIPT, request.httpMethods.POST, {
      uuid: id,
      ScriptId: id,
      id,
      name: item?.name ?? item?.Name
    });
  }
}

function executeDeviceView(action: AnyRec, ctx: ActionExecutionContext) {
  const config: AnyRec = action.DeviceView && typeof action.DeviceView === "object" ? action.DeviceView : {};
  if (ctx.deviceView) {
    ctx.deviceView(config, action);
    return;
  }
  const showUUID = String(config.showUUID ?? "");
  const showPageUUID = String(config.showPageUUID ?? "");
  if (showUUID) {
    router.push(buildInternalUrl(showUUID, showPageUUID, Number(config.type || 1))).catch(() => undefined);
  }
}

async function executeRestApi(action: AnyRec, ctx: ActionExecutionContext) {
  const config: AnyRec = action.RestApi && typeof action.RestApi === "object" ? action.RestApi : {};
  const url = String(config.Url ?? config.url ?? "").trim();
  if (!url) return;
  const method = String(config.Type ?? config.method ?? "Post").toLowerCase() === "get" ? "GET" : "POST";
  let params: AnyRec = {};
  const rawParams = config.Params ?? config.params;
  if (typeof rawParams === "string" && rawParams.trim()) {
    try {
      params = JSON.parse(rawParams);
    } catch {
      params = {};
    }
  } else if (rawParams && typeof rawParams === "object") {
    params = rawParams;
  }
  // 模板占位符 {dataName}：按实时值替换
  Object.keys(params).forEach((key) => {
    if (typeof params[key] === "string") {
      params[key] = params[key].replace(/\{([\w.$-]+)\}/g, (_m: string, token: string) => {
        const val = runtimeData.getValue(token, "");
        return val === undefined ? "" : String(val);
      });
    }
  });
  const headers: Record<string, string> = { Accept: "application/json" };
  const projectUuid = (window as any)?.localStorage?.getItem?.("fcxweb-project");
  if (projectUuid) headers.ProjectUuid = projectUuid;
  let response: Response;
  if (method === "GET") {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) query.append(key, typeof value === "object" ? JSON.stringify(value) : String(value));
    });
    const finalUrl = query.toString() ? `${url}${url.includes("?") ? "&" : "?"}${query.toString()}` : url;
    response = await fetch(finalUrl, { method: "GET", headers, credentials: "include" });
  } else {
    headers["Content-Type"] = "application/json";
    response = await fetch(url, { method: "POST", headers, credentials: "include", body: JSON.stringify(params) });
  }
  const text = await response.text();
  let data: any = text;
  try {
    data = JSON.parse(text);
  } catch {
    /* keep text */
  }
  ctx.onRestResult?.(data, action);
}

async function executeAnimation(action: AnyRec, ctx: ActionExecutionContext) {
  const sourceId = String(ctx.sourceId ?? ctx.source?.id ?? "");
  if (ctx.animation) {
    ctx.animation(action.animationStatus, action);
  } else if (sourceId) {
    animationEngine.setStatus(sourceId, action.animationStatus);
  }
}

export async function executeAction(action: AnyRec, ctx: ActionExecutionContext = {}): Promise<void> {
  if (!action || typeof action !== "object") return;
  if (ctx.editMode) return;
  if (!hasActionPermission(action.actionAuth)) return;

  // 延时（毫秒）
  const delay = Number(action.SetDelay);
  if (Number.isFinite(delay) && delay > 0) await wait(delay);

  // 二次确认
  if (action.actionConfirm) {
    const confirmed = await (ctx.confirm ? ctx.confirm(action) : defaultConfirm(action));
    if (!confirmed) return;
  }

  // 密码保护
  const requiredPassword = action.ActionPassword ?? action.SetPassword;
  if (requiredPassword) {
    const input = await (ctx.password ? ctx.password(action) : defaultPassword(action));
    if (input === null || input === undefined) return;
    if (String(input) !== String(requiredPassword)) {
      ctx.notify?.(translate("editor.auto.incorrectOperationPassword"), "error");
      return;
    }
  }

  // 语音播报
  if (action.actionVoice) {
    const text = String(action.actionVoice === true ? action.actionName ?? action.action ?? translate("editor.auto.operationExecuted") : action.actionVoice);
    if (action.actionVoice === true || /[\u4e00-\u9fa5]/.test(text)) speak(text);
  }

  const type = String(action.action || "");
  try {
    switch (type) {
      case "link":
        await executeLink(action, ctx);
        break;
      case "SetValue":
        await executeSetValue(action, ctx);
        break;
      case "visible":
        executeVisible(action, ctx);
        break;
      case "SysScript":
        await executeSysScript(action);
        break;
      case "DeviceView":
        executeDeviceView(action, ctx);
        break;
      case "RestApi":
        await executeRestApi(action, ctx);
        break;
      case "Animation":
        await executeAnimation(action, ctx);
        break;
      default:
        break;
    }
  } catch (error: any) {
    ctx.notify?.(error?.message ? String(error.message) : translate("editor.auto.actionExecutionFailed"), "error");
  }
}

/** 触发事件对应的全部动作（顺序执行，单个失败不影响后续）。 */
export async function runActionList(actions: AnyRec[] | undefined, eventName: string, ctx: ActionExecutionContext = {}): Promise<void> {
  if (ctx.editMode || !Array.isArray(actions) || !actions.length) return;
  const event = String(eventName || "").toLowerCase();
  const matched = actions.filter((action) => {
    const type = String(action?.type ?? action?.event ?? action?.trigger ?? "").toLowerCase();
    return type === event;
  });
  for (const action of matched) {
    await executeAction(action, ctx);
  }
}

/** 默认动作工厂（对齐原版 addBindAction 的默认字段）。 */
export function createDefaultAction(event = "click", actionType = "link"): AnyRec {
  return {
    type: event,
    action: actionType,
    actionAuth: "",
    ActionPassword: "",
    actionVoice: false,
    actionConfirm: false,
    SetDelay: "1000",
    link: {
      linkType: "Inside",
      Inside: { displayUUID: "", pageUUID: "", displayType: 1 },
      isPopUp: false,
      width: 900,
      height: 600,
      title: "",
      autoClose: false,
      External: "",
      ExternalSource: "Url",
      ExternalPage: { displayUUID: "", pageUUID: "" },
      OpenExternalType: "new"
    },
    setValue: [{ deviceSN: "", IsManual: false, AutoSetValue: "", isBandDevice: false, dataID: "", dataName: "" }],
    RestApi: { Name: "", IsSystem: "1", Type: "Post", Url: "", Params: "{}" },
    ScriptList: [],
    DeviceView: { key: "", showUUID: "", showPageUUID: "", type: "", selectKey: "", isPopUp: false, isContainer: false },
    animationStatus: "",
    showItems: [],
    hideItems: []
  };
}
