import axios, { AxiosError, type AxiosRequestConfig } from 'axios'

export interface ApiEnvelope<T> {
  code: number
  msg?: string
  data: T
}

function readCookie(name: string): string {
  const parts = document.cookie.split(';')
  for (const part of parts) {
    const [key, ...rest] = part.trim().split('=')
    if (key === name) return decodeURIComponent(rest.join('='))
  }
  return ''
}

export const CSRF_COOKIE = 'store_csrf'
export const unauthorizedHandlers: Array<() => void> = []
export const forbiddenHandlers: Array<(message: string) => void> = []

const axiosInstance = axios.create({ baseURL: '', timeout: 20000, withCredentials: true })

axiosInstance.interceptors.request.use((config) => {
  const method = (config.method || 'get').toUpperCase()
  if (!['GET', 'HEAD', 'OPTIONS'].includes(method)) {
    const token = readCookie(CSRF_COOKIE)
    if (token) config.headers.set('X-CSRF-Token', token)
  }
  return config
})

axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiEnvelope<unknown>>) => {
    const status = error.response?.status
    const body = error.response?.data
    const message = body?.msg || error.message || '请求失败'
    if (status === 401) {
      unauthorizedHandlers.forEach((handler) => handler())
    } else if (status === 403) {
      forbiddenHandlers.forEach((handler) => handler(message))
    }
    return Promise.reject(new Error(message))
  },
)

async function send<T>(config: AxiosRequestConfig): Promise<T> {
  const response = await axiosInstance.request<ApiEnvelope<T>>(config)
  const body = response.data
  if (body && typeof body === 'object' && 'code' in body && body.code !== 0) {
    const err = new Error(body.msg || '请求失败')
    if (body.code === 401) unauthorizedHandlers.forEach((handler) => handler())
    throw err
  }
  return body ? body.data : (undefined as T)
}

export const api = {
  get: <T>(url: string, params?: Record<string, unknown>) => send<T>({ method: 'get', url: `/store/v1${url}`, params }),
  post: <T>(url: string, data?: unknown) => send<T>({ method: 'post', url: `/store/v1${url}`, data }),
  put: <T>(url: string, data?: unknown) => send<T>({ method: 'put', url: `/store/v1${url}`, data }),
  patch: <T>(url: string, data?: unknown) => send<T>({ method: 'patch', url: `/store/v1${url}`, data }),
  delete: <T>(url: string, params?: Record<string, unknown>) => send<T>({ method: 'delete', url: `/store/v1${url}`, params }),
}

export const adminApi = {
  get: <T>(url: string, params?: Record<string, unknown>) =>
    send<T>({ method: 'get', url: `/store-admin/v1${url}`, params }),
  post: <T>(url: string, data?: unknown) => send<T>({ method: 'post', url: `/store-admin/v1${url}`, data }),
  put: <T>(url: string, data?: unknown) => send<T>({ method: 'put', url: `/store-admin/v1${url}`, data }),
  patch: <T>(url: string, data?: unknown) => send<T>({ method: 'patch', url: `/store-admin/v1${url}`, data }),
  delete: <T>(url: string, params?: Record<string, unknown>) =>
    send<T>({ method: 'delete', url: `/store-admin/v1${url}`, params }),
}
