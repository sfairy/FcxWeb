export {}

declare global {
  const require: any
  interface Window {
    amisRequire?: (name: string) => any
    luckysheet?: any
    Jessibuca?: any
    __ISMPlayerLibLoaded?: boolean
    Hls?: any
    flvjs?: any
    THREE?: any
    CodeMirror?: any
    ECharts?: any
    echarts?: any
    smCrypto?: any
    XLSX?: any
    JSEncrypt?: any
    [globalKey: string]: any
  }
  const luckysheet: any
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
    concat(...values: any[]): string;
  }

}
