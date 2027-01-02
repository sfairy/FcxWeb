/**
 * 2D / 3D 组态共享数据运行时：
 * - 实时点快照（SSE + 轮询兜底）、静态数据、系统数据、内存数据（MemData）读取；
 * - 绑定引用解析（dataID / dataName / deviceSN / 系统变量 / wsKey 兼容）；
 * - 条件比较、模板格式化、写值；
 * - WebComponent history 查询。
 */
import { reactive } from "vue";
import * as request from "@/api/client";
import { getAuthToken, authModes } from "@/api/client";
import * as ROUTES from "@/constants/Routes";
import type { AnyRec } from "./legacyTypes";
import { translate } from "@/locales";

export interface RuntimePoint {
  key: string;
  name?: string;
  value: string;
  numeric: number;
  quality?: number;
  timestamp?: number;
  deviceUuid?: string;
  pointUuid?: string;
  raw?: AnyRec;
}

export interface DataBindingRef {
  property?: string;
  dataName?: string;
  dataID?: string;
  isBandDevice?: boolean;
  deviceSN?: string;
  dataUnit?: string;
  DeviceName?: string;
  [key: string]: any;
}

export interface HistoryQuery {
  property: string;
  startTime?: string | number;
  endTime?: string | number;
  limit?: number;
}

type RuntimeListener = (key: string, point: RuntimePoint | undefined) => void;

const SSE_URL = "/SSEPushData";
const POLL_INTERVAL_MS = 2000;
const HISTORY_TIMEOUT_MS = 35000;

function toNumeric(value: unknown): number {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  const num = Number(value);
  return Number.isFinite(num) ? num : 0;
}

function normalizePoint(key: string, raw: AnyRec): RuntimePoint {
  const value = raw?.value ?? raw?.Value ?? raw?.val ?? "";
  return {
    key,
    name: String(raw?.name ?? raw?.Name ?? raw?.point_name ?? raw?.dataName ?? key),
    value: value === null || value === undefined ? "" : String(value),
    numeric: toNumeric(raw?.numeric ?? raw?.Numeric ?? value),
    quality: raw?.quality ?? raw?.Quality,
    timestamp: Number(raw?.timestamp ?? raw?.TS ?? raw?.ts ?? Date.now()),
    deviceUuid: raw?.device_uuid ?? raw?.deviceUuid ?? raw?.Device ?? raw?.deviceSN,
    pointUuid: raw?.pointUuid ?? raw?.point_uuid ?? raw?.PointUUID ?? raw?.dataID,
    raw
  };
}

function unwrapResponseData(resp: any): AnyRec {
  const body = resp?.data ?? resp;
  if (body && typeof body === "object" && body.data !== undefined && (body.code !== undefined || body.msg !== undefined)) {
    return body.data && typeof body.data === "object" ? body.data : body;
  }
  return body && typeof body === "object" ? body : {};
}

export class RuntimeDataStore {
  state = reactive({
    points: {} as Record<string, RuntimePoint>,
    variables: {} as Record<string, RuntimePoint>,
    version: 0,
    connected: false,
    started: false,
    lastUpdate: 0
  });

  private listeners = new Set<RuntimeListener>();
  private pollTimer: ReturnType<typeof setInterval> | null = null;
  private sseAbort: AbortController | null = null;
  private auxLoaded = false;
  private auxPromise: Promise<void> | null = null;
  private polling = false;

  /* ------------------------------ 订阅 / 启动 ------------------------------ */

  subscribe(listener: RuntimeListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private emit(key: string, point?: RuntimePoint) {
    this.listeners.forEach((fn) => {
      try {
        fn(key, point);
      } catch {
        /* 忽略单个订阅者异常 */
      }
    });
  }

  start() {
    if (this.state.started) return;
    this.state.started = true;
    this.loadAuxiliary().catch(() => undefined);
    this.connectSSE();
    this.refreshOnce();
    this.pollTimer = setInterval(() => this.refreshOnce(), POLL_INTERVAL_MS);
  }

  stop() {
    this.state.started = false;
    if (this.pollTimer) {
      clearInterval(this.pollTimer);
      this.pollTimer = null;
    }
    this.sseAbort?.abort();
    this.sseAbort = null;
    this.state.connected = false;
  }

  /** 应用级共享主题引用计数：多组件共享一条 SSE / 轮询通道。 */
  private static globalRefs = 0;
  acquire() {
    RuntimeDataStore.globalRefs++;
    this.start();
  }
  release() {
    RuntimeDataStore.globalRefs = Math.max(0, RuntimeDataStore.globalRefs - 1);
    if (RuntimeDataStore.globalRefs === 0) this.stop();
  }

  private async refreshOnce() {
    if (this.polling) return;
    this.polling = true;
    try {
      const resp = await request.request(SSE_URL, request.httpMethods.POST, { once: 1 });
      const data = unwrapResponseData(resp);
      const points = data.points || data.realData || data.list || data.items || {};
      if (points && typeof points === "object") this.applySnapshot(points);
    } catch {
      // 轮询失败不打断界面，保持最后一次数据
    } finally {
      this.polling = false;
    }
  }

  private connectSSE() {
    if (typeof window === "undefined" || typeof fetch !== "function") return;
    try {
      this.sseAbort?.abort();
      const controller = new AbortController();
      this.sseAbort = controller;
      const headers: Record<string, string> = { Accept: "text/event-stream" };
      const projectUuid = getAuthToken(authModes.AUTH1);
      if (projectUuid) headers.ProjectUuid = String(projectUuid);
      const shareToken = getAuthToken(authModes.AUTH3);
      if (shareToken) headers.ShareAppToken = String(shareToken);
      fetch(SSE_URL, { method: "GET", headers, credentials: "include", signal: controller.signal })
        .then((response) => {
          if (!response.ok || !response.body) throw new Error(`SSE ${response.status}`);
          this.state.connected = true;
          const reader = response.body.getReader();
          const decoder = new TextDecoder();
          let buffer = "";
          const pump = (): Promise<void> =>
            reader.read().then(({ done, value }) => {
              if (done) {
                this.state.connected = false;
                return;
              }
              buffer += decoder.decode(value, { stream: true });
              const blocks = buffer.split("\n\n");
              buffer = blocks.pop() || "";
              blocks.forEach((block) => this.handleSSEBlock(block));
              return pump();
            });
          return pump();
        })
        .catch(() => {
          this.state.connected = false;
        });
    } catch {
      this.state.connected = false;
    }
  }

  private handleSSEBlock(block: string) {
    let eventName = "message";
    const dataLines: string[] = [];
    block.split("\n").forEach((line) => {
      const trimmed = line.trim();
      if (!trimmed) return;
      if (trimmed.startsWith("event:")) eventName = trimmed.slice(6).trim();
      else if (trimmed.startsWith("data:")) dataLines.push(trimmed.slice(5).trim());
    });
    if (!dataLines.length) return;
    try {
      const payload = JSON.parse(dataLines.join("\n"));
      if (eventName === "realdata" || payload?.points) {
        if (payload?.points && typeof payload.points === "object") this.applySnapshot(payload.points);
      }
    } catch {
      // 忽略非 JSON 行
    }
  }

  private applySnapshot(rawPoints: AnyRec) {
    let changed = false;
    const entries = Array.isArray(rawPoints)
      ? rawPoints.map((item, index) => [String(item.key ?? item.name ?? index), item] as [string, AnyRec])
      : Object.entries(rawPoints);
    entries.forEach(([key, item]) => {
      if (!item || typeof item !== "object") return;
      const point = normalizePoint(key, item as AnyRec);
      const prev = this.state.points[key];
      if (!prev || prev.value !== point.value || prev.timestamp !== point.timestamp) {
        this.state.points[key] = point;
        changed = true;
        this.emit(key, point);
      }
    });
    if (changed) {
      this.state.version++;
      this.state.lastUpdate = Date.now();
    }
  }

  /* ------------------------------ 辅助数据 ------------------------------ */

  loadAuxiliary(): Promise<void> {
    if (this.auxLoaded) return Promise.resolve();
    if (this.auxPromise) return this.auxPromise;
    this.auxPromise = (async () => {
      const seed = (window as any).__FCXWEB_RUNTIME_VALUES__;
      if (seed && typeof seed === "object") {
        Object.entries(seed).forEach(([key, value]) => {
          this.setVariable(key, value, "seed");
          this.setVariable(`mem.${key}`, value, "seed");
        });
      }
      const tasks: Promise<void>[] = [];
      // 静态数据
      tasks.push(
        request
          .request(ROUTES.GETSTATICDATALIST, request.httpMethods.POST, {})
          .then((resp) => {
            const data = unwrapResponseData(resp);
            const list: AnyRec[] = Array.isArray(data.list) ? data.list : Array.isArray(data.data) ? data.data : Array.isArray(resp.data?.list) ? resp.data.list : [];
            list.forEach((row) => {
              const name = String(row.name ?? row.Name ?? row.uuid ?? "");
              const value = row.value ?? row.Value ?? row.val ?? "";
              if (!name) return;
              this.setVariable(name, value, "static");
              this.setVariable(`static.${name}`, value, "static");
              if (row.uuid) this.setVariable(String(row.uuid), value, "static");
            });
          })
          .catch(() => undefined)
      );
      // 系统数据模型
      tasks.push(
        request
          .request(ROUTES.GETSYSTEMDATAMODEL, request.httpMethods.POST, {})
          .then((resp) => {
            const data = unwrapResponseData(resp);
            const list: AnyRec[] = Array.isArray(data.list) ? data.list : Array.isArray(data.data) ? data.data : [];
            list.forEach((row) => {
              const name = String(row.name ?? row.Name ?? row.uuid ?? "");
              const value = row.value ?? row.Value ?? row.val ?? "";
              if (!name) return;
              this.setVariable(name, value, "system");
              this.setVariable(`system.${name}`, value, "system");
              if (row.uuid) this.setVariable(String(row.uuid), value, "system");
            });
          })
          .catch(() => undefined)
      );
      await Promise.all(tasks);
      this.auxLoaded = true;
    })().finally(() => {
      this.auxPromise = null;
    });
    return this.auxPromise;
  }

  setVariable(key: string, value: unknown, source = "mem") {
    const point: RuntimePoint = {
      key,
      name: key,
      value: value === null || value === undefined ? "" : typeof value === "object" ? JSON.stringify(value) : String(value),
      numeric: toNumeric(value),
      timestamp: Date.now(),
      raw: { value, source }
    };
    this.state.variables[key] = point;
    this.state.version++;
    this.state.lastUpdate = Date.now();
    this.emit(key, point);
    if (key.startsWith("mem.")) this.emit(key.slice(4), point);
  }

  /* ------------------------------ 值解析 ------------------------------ */

  private lookupKey(key: string): RuntimePoint | undefined {
    if (!key) return undefined;
    return (
      this.state.points[key] ||
      this.state.variables[key] ||
      this.state.variables[`mem.${key}`] ||
      this.state.variables[`static.${key}`] ||
      this.state.variables[`system.${key}`]
    );
  }

  /** 根据绑定引用生成候选键（按优先级）。 */
  candidateKeys(ref: DataBindingRef | string | null | undefined, extra?: AnyRec): string[] {
    if (!ref) return [];
    if (typeof ref === "string") return [ref];
    const keys: string[] = [];
    const push = (value: unknown) => {
      if (value === null || value === undefined || value === "") return;
      const text = String(value);
      if (!keys.includes(text)) keys.push(text);
    };
    const dataID = ref.dataID;
    const dataName = ref.dataName;
    const deviceSN = ref.deviceSN || ref.DeviceName || extra?.deviceSN || extra?.wsKey;
    push(dataID);
    push(dataName);
    if (deviceSN && dataID) {
      push(`${deviceSN}/${dataID}`);
      push(`${deviceSN}.${dataID}`);
      push(`${deviceSN}:${dataID}`);
    }
    if (deviceSN && dataName) {
      push(`${deviceSN}.${dataName}`);
      push(`${deviceSN}/${dataName}`);
      push(`${deviceSN}:${dataName}`);
    }
    if (ref.isBandDevice === false && dataID) push(dataID);
    if (extra?.wsKey) push(extra.wsKey);
    if (ref.DeviceName) push(ref.DeviceName);
    // 兜底：按后缀匹配快照键
    const suffixTargets = [dataID, dataName].filter(Boolean).map(String);
    const space: Record<string, RuntimePoint> = { ...this.state.variables, ...this.state.points };
    suffixTargets.forEach((target) => {
      Object.keys(space).forEach((key) => {
        if (key === target || key.endsWith(`/${target}`) || key.endsWith(`.${target}`) || key.endsWith(`:${target}`)) push(key);
      });
    });
    return keys;
  }

  findPoint(ref: DataBindingRef | string | null | undefined, extra?: AnyRec): RuntimePoint | undefined {
    const keys = this.candidateKeys(ref, extra);
    for (const key of keys) {
      const point = this.lookupKey(key);
      if (point) return point;
    }
    return undefined;
  }

  getValue(ref: DataBindingRef | string | null | undefined, fallback: unknown = undefined, extra?: AnyRec): any {
    const point = this.findPoint(ref, extra);
    if (point) return point.value;
    return fallback;
  }

  getRawValue(ref: DataBindingRef | string | null | undefined): any {
    const point = this.findPoint(ref);
    if (!point) return undefined;
    return point.raw?.value !== undefined ? point.raw.value : point.value;
  }

  getNumeric(ref: DataBindingRef | string | null | undefined, fallback = 0): number {
    const point = this.findPoint(ref);
    if (!point) return fallback;
    return point.numeric;
  }

  /* ------------------------------ 写值 ------------------------------ */

  async writeValue(ref: DataBindingRef | string, value: unknown): Promise<boolean> {
    const binding: DataBindingRef = typeof ref === "string" ? { dataID: ref, dataName: ref } : ref;
    const key = String(binding.dataID || binding.deviceSN || binding.dataName || "");
    if (!key) return false;
    // 设备点位写值：/setData；内存/自定义数据：/SetMemData
    try {
      if (binding.isBandDevice || binding.deviceSN) {
        const nodeId = [binding.deviceSN, binding.dataID].filter(Boolean).join("/");
        await request.request("/setData", request.httpMethods.POST, {
          nodeid: nodeId,
          node_id: nodeId,
          device_uuid: binding.deviceSN,
          dataID: binding.dataID,
          dataName: binding.dataName,
          value
        });
        this.applySnapshot({ [nodeId]: { value, name: binding.dataName, device_uuid: binding.deviceSN, pointUuid: binding.dataID } });
        this.applySnapshot({ [key]: { value, name: binding.dataName, device_uuid: binding.deviceSN, pointUuid: binding.dataID } });
        return true;
      }
      await request.request(ROUTES.SETMEMDATA, request.httpMethods.POST, { key: binding.dataName || key, value });
      this.setVariable(binding.dataName || key, value, "write");
      return true;
    } catch {
      return false;
    }
  }

  /* ------------------------------ 历史查询 ------------------------------ */

  async queryHistory(query: HistoryQuery): Promise<any> {
    if (!query || typeof query.property !== "string" || !query.property.trim()) {
      throw new Error(translate("editor.auto.historyQueryMissingProperty"));
    }
    if (query.startTime !== undefined && query.endTime !== undefined && Number(query.startTime) > Number(query.endTime)) {
      throw new Error(translate("editor.auto.historyQueryInvalidTimeRange"));
    }
    if (query.limit !== undefined && (!Number.isFinite(Number(query.limit)) || Number(query.limit) <= 0)) {
      throw new Error(translate("editor.auto.historyQueryInvalidLimit"));
    }
    const resp = await request.request(
      ROUTES.GETHISTORYDATALIST,
      request.httpMethods.POST,
      {
        dataName: query.property,
        property: query.property,
        StartTime: query.startTime,
        EndTime: query.endTime,
        Limit: query.limit ?? 100
      },
      { timeout: HISTORY_TIMEOUT_MS }
    );
    const data = unwrapResponseData(resp);
    return data.list || resp.data?.list || data.items || [];
  }
}

export const runtimeData = new RuntimeDataStore();

/* ------------------------------ 条件比较与格式化 ------------------------------ */

export function compareOperator(actual: unknown, operator: string | undefined, expected: unknown, maxValue?: unknown): boolean {
  const op = String(operator || "==").trim();
  const aText = actual === null || actual === undefined ? "" : String(actual);
  const eText = expected === null || expected === undefined ? "" : String(expected);
  const aNum = Number(aText);
  const eNum = Number(eText);
  const numeric = aText !== "" && eText !== "" && Number.isFinite(aNum) && Number.isFinite(eNum);
  const eq = numeric ? aNum === eNum : aText === eText;
  switch (op) {
    case "==":
      return eq;
    case "!=":
    case "!":
      return !eq;
    case ">":
      return numeric ? aNum > eNum : aText > eText;
    case ">=":
      return numeric ? aNum >= eNum : aText >= eText;
    case "<":
      return numeric ? aNum < eNum : aText < eText;
    case "<=":
      return numeric ? aNum <= eNum : aText <= eText;
    case "<>":
    case "<!>": {
      // 区间：OperatorValue <= actual <= OperatorMaxValue（<> 区间内 / <!> 区间外）
      if (!numeric) return false;
      const maxNum = Number(maxValue);
      const upper = Number.isFinite(maxNum) ? maxNum : eNum;
      const inRange = aNum >= Math.min(eNum, upper) && aNum <= Math.max(eNum, upper);
      return op === "<>" ? inRange : !inRange;
    }
    case "inside":
      return compareOperator(actual, "<>", expected, maxValue);
    case "outside":
      return compareOperator(actual, "<!>", expected, maxValue);
    default:
      return eq;
  }
}

export interface ConditionLike {
  dataName?: string;
  dataID?: string;
  deviceSN?: string;
  isBandDevice?: boolean;
  operator?: string;
  OperatorValue?: string | number;
  OperatorMaxValue?: string | number;
  isExpression?: boolean;
  expression?: string;
  [key: string]: any;
}

export function extractConditionValue(condition: ConditionLike | undefined, store: RuntimeDataStore = runtimeData): string {
  if (!condition) return "";
  if (condition.isExpression && condition.expression) {
    return evaluateExpression(String(condition.expression), store);
  }
  const ref: DataBindingRef = {
    dataID: condition.dataID,
    dataName: condition.dataName,
    deviceSN: condition.deviceSN,
    isBandDevice: condition.isBandDevice
  };
  return String(store.getValue(ref, "") ?? "");
}

export function evaluateCondition(condition: ConditionLike | undefined, store: RuntimeDataStore = runtimeData): boolean {
  if (!condition) return false;
  const actual = extractConditionValue(condition, store);
  if (condition.isExpression && condition.expression && !condition.operator) {
    const result = evaluateExpression(String(condition.expression), store);
    return boolValue(result);
  }
  return compareOperator(actual, condition.operator, condition.OperatorValue, condition.OperatorMaxValue);
}

export function boolValue(value: unknown): boolean {
  if (typeof value === "boolean") return value;
  if (typeof value === "number") return value !== 0;
  const t = String(value ?? "").trim().toLowerCase();
  return ["1", "true", "yes", "on", "active"].includes(t);
}

/** 安全的表达式求值（支持变量名替换后的四则、比较、逻辑运算）。 */
export function evaluateExpression(expression: string, store: RuntimeDataStore = runtimeData): any {
  const expr = String(expression || "").trim();
  if (!expr) return false;
  try {
    const replaced = expr.replace(/[A-Za-z_][\w.$-]*/g, (token) => {
      if (["true", "false", "null", "undefined", "Math", "Number", "String"].includes(token)) return token;
      const value = store.getValue(token, "");
      if (value === "" || value === undefined) return "0";
      return typeof value === "number" ? String(value) : JSON.stringify(String(value));
    });
    const fn = new Function(`"use strict";return (${replaced});`);
    return fn();
  } catch {
    return false;
  }
}

/** 绑定值模板格式化：`{value}`、`${value}` 与 `{name}` 等占位符。 */
export function formatTemplate(template: string | undefined, value: unknown, point?: RuntimePoint | AnyRec | null): string {
  const tpl = template === undefined || template === null || template === "" ? "{value}" : String(template);
  const raw = value === null || value === undefined ? "" : String(value);
  const numeric = toNumeric(value);
  const vars: Record<string, string> = {
    value: raw,
    Value: raw,
    numeric: String(numeric),
    name: String(point?.name ?? ""),
    unit: String((point as AnyRec)?.dataUnit ?? (point as AnyRec)?.unit ?? ""),
    time: String(point?.timestamp ?? ""),
    timestamp: String(point?.timestamp ?? ""),
    quality: String((point as AnyRec)?.quality ?? "")
  };
  return tpl
    .replace(/\$\{([\w]+)\}/g, (match, key) => (key in vars ? vars[key] : match))
    .replace(/\{([\w]+)\}/g, (match, key) => (key in vars ? vars[key] : match));
}

/** 解析组件 detail 中按属性名匹配的绑定引用。 */
export function findBindingForProperty(detail: AnyRec | undefined, property: string): DataBindingRef | undefined {
  const list: AnyRec[] = Array.isArray(detail?.dataBind) ? detail.dataBind : [];
  if (!list.length) return undefined;
  return list.find((item) => !item?.property || item.property === property || item.property === "") || list[0];
}
