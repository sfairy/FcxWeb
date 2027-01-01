// 报表运行时共享上下文类型与错误格式化工具。
// 预览/运行面板通过 `.apply(componentInstance)` 传入轻量组件实例。
export type RuntimeContext = ReturnType<typeof JSON.parse>;

export function runtimeErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof Error && error.message) return error.message;
  if (error && typeof error === "object" && "message" in error) {
    const message: DynamicValue = (error as { message?: unknown }).message;
    if (typeof message === "string" && message) return message;
  }
  if (typeof error === "string" && error) return error;
  return fallback;
}
