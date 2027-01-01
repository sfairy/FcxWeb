/// <reference types="vite/client" />

import "vue-router";

declare module "vue-router" {
  interface RouteMeta {
    title?: string;
    icon?: string;
    chunk?: string;
    permission?: string;
    hidden?: boolean;
    requiresAuth?: boolean;
    name?: string;
    parent?: string;
    public?: boolean;
    [fieldName: string]: unknown;
  }
}

declare module "*.vue" {
  import type { DefineComponent } from "vue";
  const component: DefineComponent<Record<string, unknown>, Record<string, unknown>, unknown>;
  export default component;
}

declare module "*.json" {
  const value: unknown;
  export default value;
}
