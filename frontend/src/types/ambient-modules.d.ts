type DynamicValue = ReturnType<typeof JSON.parse>;
declare module "*.scss" {
  const content: string;
  export default content;
}

declare module "*.css" {
  const content: string;
  export default content;
}

declare module "sm-crypto" {
  const sm: DynamicValue;
  export = sm;
}

declare const Buffer: DynamicValue;

declare module "file-saver" {
  export function saveAs(blob: Blob | string, filename?: string): void;
}

declare module "codemirror" {
  const CodeMirror: DynamicValue;
  export default CodeMirror;
}

declare module "cropperjs" {
  const Cropper: DynamicValue;
  export default Cropper;
}

declare module "opentype.js" {
  const opentype: DynamicValue;
  export default opentype;
}

declare module "uuid" {
  export function v4(): string;
  export function v1(): string;
  const uuid: {v4(): string;v1(): string;};
  export default uuid;
}

declare module "luckysheet" {
  const luckysheet: DynamicValue;
  export default luckysheet;
}

declare module "@univerjs/*" {
  const univer: DynamicValue;
  export = univer;
}

declare module "js-cookie" {
  const cookie: DynamicValue;
  export default cookie;
}

declare module "three" {
  const THREE: DynamicValue;
  export default THREE;
}

declare module "@univerjs/presets" {
  export const createUniver: DynamicValue;
}
declare module "@univerjs/preset-sheets-core" {
  export const UniverSheetsCorePreset: DynamicValue;
}
declare module "@univerjs/preset-sheets-core/locales/zh-CN" {
  const locale: DynamicValue;
  export default locale;
}

declare module "exceljs" {
  const ExcelJS: DynamicValue;
  export default ExcelJS;
}