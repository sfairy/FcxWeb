/**
 * 2D 组件状态映射引擎（detail.active[]）：
 * - 条件：变量/设备点、操作符（== != > >= < <= <> <!> !）、比较值/区间值、表达式；
 * - isStatus：StatusList 值/文本/图标/图片映射（同时兼容原版 Text/TextColor/Image/StatusOpt/BandType）；
 * - isMenu：PageList 菜单页；
 * - isSwitch：权限/语音/密码/二次确认/AutoSet 写值开关；
 * - isExpression：表达式状态。
 */
import { compareOperator, evaluateCondition, evaluateExpression, extractConditionValue, runtimeData, type ConditionLike, type RuntimeDataStore } from "./runtimeData";
import type { AnyRec } from "./legacyTypes";

export interface ActiveStateResult {
  matched: boolean;
  text?: string;
  color?: string;
  image?: string;
  blinkSpeed?: number;
  menuPages: AnyRec[];
  visible?: boolean;
  switchMeta?: AnyRec;
  matchedItems: AnyRec[];
}

function hasConditionBinding(condition: AnyRec | undefined): boolean {
  if (!condition || typeof condition !== "object") return false;
  return Boolean(
    condition.dataID ||
      condition.dataName ||
      condition.deviceSN ||
      condition.operator ||
      condition.OperatorValue ||
      condition.OperatorMaxValue ||
      (condition.isExpression && condition.expression)
  );
}

function matchStatusRow(row: AnyRec, actual: string): boolean {
  const rowOperator = row.StatusOpt ?? row.statusOpt ?? row.operator;
  const value = row.value ?? row.Value ?? row.BandType ?? "";
  if (rowOperator) return compareOperator(actual, String(rowOperator), value, row.value2 ?? row.Value2 ?? row.OperatorMaxValue);
  // 无操作符时按原版值匹配（兼容字符串/数值）
  if (String(actual) === String(value)) return true;
  const actualNum = Number(actual);
  const rowNum = Number(value);
  return actual !== "" && Number.isFinite(actualNum) && Number.isFinite(rowNum) && actualNum === rowNum;
}

function resolveItem(item: AnyRec, store: RuntimeDataStore): { matched: boolean; text?: string; color?: string; image?: string; blinkSpeed?: number; menuPages: AnyRec[] } {
  const condition: AnyRec = item?.condition || {};
  const active = item?.active && typeof item.active === "object" ? item.active : {};
  const merged: AnyRec = { ...condition, ...active };
  const matched = hasConditionBinding(merged) ? evaluateCondition(merged as ConditionLike, store) : true;
  const result = { matched, text: undefined as string | undefined, color: undefined as string | undefined, image: undefined as string | undefined, blinkSpeed: undefined as number | undefined, menuPages: [] as AnyRec[] };
  if (!matched) return result;

  // 条件值：用于映射与菜单判断
  let actual = extractConditionValue(merged as ConditionLike, store);
  if (merged.isExpression && merged.expression && !actual) actual = String(evaluateExpression(String(merged.expression), store));

  const statusList: AnyRec[] = Array.isArray(merged.StatusList) ? merged.StatusList : Array.isArray(item?.StatusList) ? item.StatusList : [];
  if (statusList.length) {
    const row = statusList.find((entry) => matchStatusRow(entry, actual)) || null;
    if (row) {
      const textValue = row.Text ?? row.text ?? row.Name;
      if (textValue !== undefined && textValue !== null) result.text = String(textValue);
      result.color = String(row.TextColor ?? row.color ?? "");
      result.image = String(row.Image ?? row.image ?? "");
      const blink = Number(row.BlinkSpeed ?? row.blinkSpeed);
      if (Number.isFinite(blink) && blink > 0) result.blinkSpeed = blink;
    } else if (item?.isExpression || merged.isExpression) {
      // 表达式状态直接取 result 文本
      const exprText = item?.result ?? merged.result;
      if (exprText !== undefined && exprText !== "") result.text = String(exprText);
    }
  } else if (item?.result !== undefined && item.result !== "") {
    result.text = String(item.result);
  }

  const pageList: AnyRec[] = Array.isArray(merged.PageList) ? merged.PageList : Array.isArray(item?.PageList) ? item.PageList : [];
  if (pageList.length) result.menuPages = pageList;

  return result;
}

export function resolveActiveState(detail: AnyRec | undefined, store: RuntimeDataStore = runtimeData): ActiveStateResult {
  const result: ActiveStateResult = { matched: false, menuPages: [], matchedItems: [] };
  const activeList: AnyRec[] = Array.isArray(detail?.active) ? detail.active : [];
  if (!activeList.length) return result;

  for (const item of activeList) {
    if (!item || typeof item !== "object") continue;
    const resolved = resolveItem(item, store);
    if (!resolved.matched) continue;
    result.matched = true;
    result.matchedItems.push(item);
    if (resolved.text !== undefined) result.text = resolved.text;
    if (resolved.color !== undefined) result.color = resolved.color;
    if (resolved.image !== undefined) result.image = resolved.image;
    if (resolved.blinkSpeed !== undefined) result.blinkSpeed = resolved.blinkSpeed;
    if (resolved.menuPages.length) result.menuPages = resolved.menuPages;

    const condition: AnyRec = item.condition || {};
    if (item.isSwitch || condition.isSwitch) {
      result.switchMeta = {
        actionAuth: condition.actionAuth ?? item.actionAuth,
        ActionVoice: condition.ActionVoice ?? condition.actionVoice,
        SetPassword: condition.SetPassword ?? condition.ActionPassword,
        actionConfirm: condition.actionConfirm,
        AutoSetValue: condition.AutoSetValue,
        setValue: condition.setValue,
        isBandDevice: condition.isBandDevice,
        deviceSN: condition.deviceSN,
        dataID: condition.dataID,
        dataName: condition.dataName
      };
    }
    if (item.visible !== undefined) result.visible = Boolean(item.visible);
    if (item.isExpression || condition.isExpression) {
      const expression = item.expression ?? condition.expression;
      if (expression) {
        const evaluated = evaluateExpression(String(expression), store);
        if (item.result !== undefined && item.result !== "") result.text = String(item.result);
        else if (typeof evaluated === "string") result.text = evaluated;
      }
    }
  }
  return result;
}
