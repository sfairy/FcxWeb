// Minimal boundary for decompiled Vue 2 inline render helpers. Only render-function
// conversion code in decompiled components may import this module.
export interface DecompiledVm {
  _self: DecompiledVm
  _c: (...args: any[]) => any
  _v: (text: unknown) => any
  _s: (value: unknown) => string
  _l: (value: unknown, render: (...args: any[]) => any) => any[]
  _t: (...args: any[]) => any
  _e: () => any
  _m: (index: number, ...args: any[]) => any
  _u: (...args: any[]) => any
  _b: (...args: any[]) => any
  _g: (...args: any[]) => any
  _k: (...args: any[]) => any
  _o: (...args: any[]) => any
  _n: (value: unknown) => number
  _q: (...args: any[]) => any
  _i: (...args: any[]) => any
  _f: (...args: any[]) => any
  _d: (...args: any[]) => any
  _p: (...args: any[]) => any
  $createElement: (...args: any[]) => any
  [fieldName: string]: any
}

export interface NormalizerHelpers {
  extend: (target: Record<string, unknown>, ...sources: Record<string, unknown>[]) => Record<string, unknown>
  mergeProps: (...args: any[]) => any
  normalizeComponent: (...args: any[]) => any
  [fieldName: string]: any
}
