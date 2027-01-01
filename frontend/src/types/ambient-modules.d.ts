declare module "*.scss" {
  const content: string
  export default content
}

declare module "*.css" {
  const content: string
  export default content
}

declare module "@babel/runtime/helpers/*" {
  const helper: any
  export = helper
}

declare module "regenerator-runtime/runtime" {
  const runtime: any
  export = runtime
}

declare module "sm-crypto" {
  const sm: any
  export = sm
}

declare const Buffer: any;

declare module "file-saver" {
  export function saveAs(blob: Blob | string, filename?: string): void
}

declare module "codemirror" {
  const CodeMirror: any
  export default CodeMirror
}

declare module "cropperjs" {
  const Cropper: any
  export default Cropper
}

declare module "opentype.js" {
  const opentype: any
  export default opentype
}

declare module "uuid" {
  export function v4(): string
  export function v1(): string
  const uuid: { v4(): string; v1(): string }
  export default uuid
}

declare module "luckysheet" {
  const luckysheet: any
  export default luckysheet
}

declare module "@univerjs/*" {
  const univer: any
  export = univer
}

declare module "js-cookie" {
  const cookie: any
  export default cookie
}

declare module "three" {
  const THREE: any
  export default THREE
}

declare module "@babel/runtime/helpers/esm/extends" {
  function _extends<T extends Record<string, any>>(target: T & ThisType<any>, ...sources: Array<Record<string, any> & ThisType<any>>): T
  export default _extends
}

declare module "@univerjs/presets" {
  export const createUniver: any
}
declare module "@univerjs/preset-sheets-core" {
  export const UniverSheetsCorePreset: any
}
declare module "@univerjs/preset-sheets-core/locales/zh-CN" {
  const locale: any
  export default locale
}

declare module "exceljs" {
  const ExcelJS: any
  export default ExcelJS
}
