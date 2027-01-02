/**
 * 统一判断业务响应是否成功。
 *
 * 历史模块与新版网关混用 0 / 200 / 1000 作为成功码，
 * 页面层统一通过该函数判断，避免同一响应在不同模块被误判为失败。
 */
export function isSuccessCode(code: unknown): boolean {
  return code === 0 || code === 200 || code === 1000 || code === "0" || code === "200" || code === "1000";
}

/**
 * 从兼容多种分页结构的响应体中提取列表数据。
 * 支持 { list }, { data: [] }, { data: { list } }, { data: { items } }, { rows } 等形态。
 */
export function extractList<T = unknown>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];
  if (!payload || typeof payload !== "object") return [];
  const record = payload as Record<string, unknown>;
  for (const key of ["list", "items", "rows", "data"]) {
    const value = record[key];
    if (Array.isArray(value)) return value as T[];
  }
  const data = record.data;
  if (data && typeof data === "object") {
    return extractList<T>(data);
  }
  return [];
}
