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

export {};
