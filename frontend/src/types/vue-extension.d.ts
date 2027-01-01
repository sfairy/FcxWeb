import type Vue from "vue"

declare module "vue/types/vue" {
  interface Vue {
    $EventBus: Vue
    $form: any
    [fieldName: string]: any
  }
}

declare module "vue/types/options" {
  interface ComponentOptions<V extends Vue> {
    [fieldName: string]: any
  }
}

export {}
