import type { DynamicValue } from "@/types/dynamic";
import { Modal, message as antdMessage, notification as antdNotification } from "ant-design-vue";

export const message: DynamicValue = antdMessage;
export const notification: DynamicValue = antdNotification;

export interface ConfirmOptions {
  title?: string;
  content?: string;
  okText?: string;
  cancelText?: string;
  okType?: string;
  centered?: boolean;
  width?: number | string;
  onOk?: (...args: DynamicValue[]) => DynamicValue;
  onCancel?: (...args: DynamicValue[]) => DynamicValue;
  [key: string]: DynamicValue;
}

export function confirm(options: ConfirmOptions) {
  return Modal.confirm(options as DynamicValue);
}