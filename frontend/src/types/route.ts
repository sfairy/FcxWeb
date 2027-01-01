import "vue-router"

declare module "vue-router/types/router" {
  interface RouteMeta {
    title?: string
    icon?: string
    chunk?: string
    permission?: string
    hidden?: boolean
    requiresAuth?: boolean
    [fieldName: string]: unknown
  }
}

export {}
