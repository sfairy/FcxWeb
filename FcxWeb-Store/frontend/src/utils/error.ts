export function errorMessage(error: unknown, fallback = "请求失败，请稍后重试"): string {
  if (typeof error === "string" && error.trim()) return error;
  if (error instanceof Error && error.message.trim()) return error.message;
  if (typeof error === "object" && error !== null) {
    const candidate = error as { msg?: unknown; message?: unknown };
    if (typeof candidate.msg === "string" && candidate.msg.trim()) return candidate.msg;
    if (typeof candidate.message === "string" && candidate.message.trim()) return candidate.message;
  }
  return fallback;
}
