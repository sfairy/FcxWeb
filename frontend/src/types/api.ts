export type JsonObject = Record<string, unknown>

export interface ApiResponse<T = unknown> {
  code?: number
  status?: number
  msg?: string
  message?: string
  data?: T
  list?: T[]
  count?: number
  [fieldName: string]: unknown
}

export interface PageQuery {
  pageNo?: number
  pageSize?: number
  current?: number
  keyword?: string
  [fieldName: string]: unknown
}

export type ApiPayload = unknown
