import type { DynamicValue } from "@/types/dynamic";
import { reactive, computed } from "vue";
import type { ComputedRef } from "vue";
import { useSettingStore } from "@/stores/setting";
import { useUserStore } from "@/stores/user";
import { useAccountStore } from "@/stores/account";
import { useProjectStore } from "@/stores/project";
import { usePermissionStore } from "@/stores/permission";

type StoreKey = "setting" | "user" | "account" | "project" | "permission";

function getStore(ns: StoreKey) {
  switch (ns) {
    case "setting":
      return useSettingStore();
    case "user":
      return useUserStore();
    case "account":
      return useAccountStore();
    case "project":
      return useProjectStore();
    case "permission":
      return usePermissionStore();
  }
}

function resolveAction(ns: StoreKey, key: string) {
  if (ns === "permission" && key === "setVariant") {
    const permission: DynamicValue = usePermissionStore();
    return (variant: DynamicValue) => permission.loadVariant(variant);
  }
  const store: DynamicValue = getStore(ns) as DynamicValue;
  if (typeof store[key] === "function") return store[key].bind(store);
  return () => undefined;
}

function resolveStateValue(ns: StoreKey, key: string): DynamicValue {
  const store: DynamicValue = getStore(ns) as DynamicValue;
  if (ns === "project") {
    if (key === "projects") return store.list || [];
    if (key === "currentProject") return store.uuid || "";
  }
  return store[key];
}

function resolveGetterValue(ns: StoreKey, key: string): DynamicValue {
  const store: DynamicValue = getStore(ns) as DynamicValue;
  if (ns === "account") {
    if (key === "user") return store.user || {};
    if (key === "roles") return store.roles || [];
    if (key === "permissions") return store.permissions || [];
    if (key === "routesConfig") return store.routesConfig || [];
    return store[key] || {};
  }
  if (ns === "permission" && key === "menus") return store.menus || {};
  if (ns === "user" && key === "info") return store.info || {};
  return store[key];
}

export function createPiniaCompat() {
  const stateProxy: DynamicValue = reactive<Record<string, DynamicValue>>({}) as Record<string, DynamicValue>;
  const gettersProxy: DynamicValue = reactive<Record<string, DynamicValue>>({}) as Record<string, DynamicValue>;

  // Proxy object resolved lazily via computed getters
  const storeProxy: Record<string, DynamicValue> = {};
  const state: DynamicValue = new Proxy(stateProxy, {
    get(_target?: DynamicValue, prop?: DynamicValue) {
      if (typeof prop !== "string") return undefined;
      const [rawNs, key] = prop.includes("/") ? prop.split("/") : [prop, undefined];
      if (key) return resolveStateValue(rawNs as StoreKey, key);
      return new Proxy(
        {},
        {
          get(_t?: DynamicValue, k?: DynamicValue) {
            if (typeof k !== "string") return undefined;
            return resolveStateValue(rawNs as StoreKey, k);
          },
          // 兼容旧代码直接给 $store.state.<ns>.<field> 赋值的写法：转发到真实的 Pinia store，
          // 否则默认严格模式下的 set 会落到临时 target 上被静默丢弃。
          set(_t?: DynamicValue, k?: DynamicValue, v?: DynamicValue) {
            if (typeof k !== "string") return false;
            const store: DynamicValue = getStore(rawNs as StoreKey);
            if (!store) return false;
            store[k] = v;
            return true;
          }
        }
      );
    },
    set(_target?: DynamicValue, prop?: DynamicValue, value?: DynamicValue) {
      if (typeof prop !== "string") return false;
      const [rawNs, key] = prop.includes("/") ? prop.split("/") : [prop, undefined];
      if (!key) return false;
      const store: DynamicValue = getStore(rawNs as StoreKey);
      if (!store) return false;
      store[key] = value;
      return true;
    },
    ownKeys() {
      return ["setting", "user", "account", "project", "permission"];
    },
    getOwnPropertyDescriptor() {
      return { enumerable: true, configurable: true };
    }
  });

  const getters: DynamicValue = new Proxy(gettersProxy, {
    get(_target?: DynamicValue, prop?: DynamicValue) {
      if (typeof prop !== "string") return undefined;
      const [rawNs, key] = prop.includes("/") ? prop.split("/") : ["setting", prop];
      return resolveGetterValue(rawNs as StoreKey, key);
    }
  });

  function dispatch(type: string, payload?: DynamicValue) {
    const [ns, key] = type.split("/");
    if (!ns || !key) return Promise.resolve(undefined);
    const fn: DynamicValue = resolveAction(ns as StoreKey, key);
    try {
      return Promise.resolve(fn(payload));
    } catch (err) {
      return Promise.reject(err);
    }
  }

  function commit(type: string, payload?: DynamicValue) {
    const [ns, key] = type.split("/");
    if (!ns || !key) return;
    try {
      const fn: DynamicValue = resolveAction(ns as StoreKey, key);
      fn(payload);
    } catch {

      // ignore unknown mutations
    }}

  Object.assign(storeProxy, { state, getters, dispatch, commit });

  return {
    store: storeProxy,
    state,
    getters,
    dispatch,
    commit
  };
}

export type { StoreKey };