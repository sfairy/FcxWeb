export {};

declare global {
  type DynamicValue = ReturnType<typeof JSON.parse>;
  const require: DynamicValue;
  interface Window {
    amisRequire?: (name: string) => DynamicValue;
    luckysheet?: DynamicValue;
    Jessibuca?: DynamicValue;
    __FcxWebPlayerLibLoaded?: boolean;
    Hls?: DynamicValue;
    flvjs?: DynamicValue;
    THREE?: DynamicValue;
    CodeMirror?: DynamicValue;
    ECharts?: DynamicValue;
    echarts?: DynamicValue;
    smCrypto?: DynamicValue;
    XLSX?: DynamicValue;
    JSEncrypt?: DynamicValue;
    [globalKey: string]: DynamicValue;
  }
  const luckysheet: DynamicValue;
  interface Document {
    webkitCancelFullScreen?: () => void;
    webkitExitFullscreen?: () => void;
    mozCancelFullScreen?: () => void;
    msExitFullscreen?: () => void;
    webkitFullscreenElement?: Element | null;
    mozFullScreenElement?: Element | null;
    msFullscreenElement?: Element | null;
  }
  interface Element {
    webkitRequestFullscreen?: () => void;
    mozRequestFullScreen?: () => void;
    msRequestFullscreen?: () => void;
  }
  interface String {
    concat(...values: DynamicValue[]): string;
  }

}