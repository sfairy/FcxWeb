/**
 * 2D 节点运行时辅助：
 * - 将 ISM2DNode 的事件上下文转换为动作引擎上下文；
 * - 兼容 detail.action 为数组（[{ type: "click", action: "link", ... }]）或按事件分组的对象结构；
 * - WebComponent 触发事件统一走同一分发入口。
 */
import { runActionList, type ActionExecutionContext } from "./actionEngine";
import type { AnyRec } from "./legacyTypes";

export function actionEngineContext(ctx: ActionExecutionContext): ActionExecutionContext {
  return ctx;
}

function normalizeActionList(detail: AnyRec | undefined, eventName: string): AnyRec[] {
  const action = detail?.action;
  if (Array.isArray(action)) {
    return action.filter((item) => {
      if (!item || typeof item !== "object") return false;
      const type = String(item.type ?? item.event ?? item.trigger ?? "").toLowerCase();
      return type === eventName;
    });
  }
  if (action && typeof action === "object") {
    const grouped = (action as AnyRec)[eventName];
    if (Array.isArray(grouped)) return grouped;
    if (grouped && typeof grouped === "object") return [grouped];
    if (action.type || action.action) {
      const type = String(action.type ?? action.event ?? action.trigger ?? "").toLowerCase();
      return type === eventName ? [action] : [];
    }
  }
  return [];
}

export async function runNodeAction(
  detail: AnyRec | undefined,
  eventName: string,
  ctx: ActionExecutionContext
): Promise<void> {
  if (ctx.editMode) return;
  const list = normalizeActionList(detail, eventName);
  if (!list.length) return;
  await runActionList(list, eventName, ctx);
}
