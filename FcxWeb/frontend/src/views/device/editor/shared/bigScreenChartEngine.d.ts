export const BIG_SCREEN_CHART_LIBRARY: string;
export const BIG_SCREEN_CHART_CATEGORIES: Array<{ id: string; title: string; icon: string }>;
export const getBigScreenChartPreset: (presetId: string) => any;
export const getBigScreenChartBase: (presetId: string) => any;
export const buildBigScreenChartOption: (presetId: string, context: any) => any;
export const mergeBigScreenChartOption: (target: any, patch: any) => any;
