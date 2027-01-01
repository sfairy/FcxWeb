// Runtime log localization catalog assembled from domain message tables.
import { messages as alarmMessages } from "./alarm";
import { messages as bacnetMessages } from "./bacnet";
import { messages as meterMessages } from "./meter";
import { messages as deviceMessages } from "./device";
import { messages as networkMessages } from "./network";
import { messages as dataMessages } from "./data";
import { messages as opsMessages } from "./ops";
import { messages as commonMessages } from "./common";
import { messages as videoMessages } from "./video";

export const version: DynamicValue = 1;
export const defaultLang: DynamicValue = "zh-CN";
export const notes: DynamicValue = "前端独立维护的运行日志多语言目录。占位符 {0} {1} 使用运行日志接口 contextJson.params 中的参数。";
export const messages: DynamicValue = {
  ...alarmMessages,
  ...bacnetMessages,
  ...meterMessages,
  ...deviceMessages,
  ...networkMessages,
  ...dataMessages,
  ...opsMessages,
  ...commonMessages,
  ...videoMessages
};
