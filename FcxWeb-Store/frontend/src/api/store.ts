import { api } from '../core/http'

export interface StoreUser {
  uuid: string
  name: string
  email: string
  isAdmin: boolean
  isActive: boolean
  isAdminSession: boolean
  licenseCount?: number
  created_at?: string
  mustChangePassword?: boolean
}

export interface AuthCodeRecord {
  id: number
  userUuid?: string
  code: string
  project: string
  isAuthLimit: number
  authorizationDays: number
  authCode: string
  createTime?: string
  updateTime?: string
}

export interface CompanyLicense {
  authSecretContent: string
  authSecretKey: string
  authCode: string
  systemName: string
  systemCompany: string
  systemAPPName: string
  systemLogo: string
  systemLoginBg: string
  systemBg: string
  systemUrl: string
  systemDynamicUrl: string
  copyright: string
}

export function emptyCompanyLicense(): CompanyLicense {
  return {
    authSecretContent: '',
    authSecretKey: '',
    authCode: '',
    systemName: '',
    systemCompany: '',
    systemAPPName: '',
    systemLogo: '',
    systemLoginBg: '',
    systemBg: '',
    systemUrl: '',
    systemDynamicUrl: '',
    copyright: '',
  }
}

export interface LicensePayload {
  oem: CompanyLicense
  licenseUrl: string
}

export interface SetupStatus {
  initialized: boolean
  setupTokenRequired: boolean
}

export const storeApi = {
  setupStatus: () => api.get<SetupStatus>('/setup/status'),
  setupAdmin: (payload: { setupToken: string; username: string; email: string; password: string }) =>
    api.post<{ user: StoreUser }>('/setup/admin', payload),
  login: (name: string, password: string) => api.post<{ user: StoreUser }>('/auth/login', { name, password }),
  register: (payload: { username: string; email: string; password: string; welcomeCode: string }) =>
    api.post<{ user: StoreUser }>('/auth/register', payload),
  logout: () => api.post<{ loggedOut: boolean }>('/auth/logout'),
  me: () => api.get<{ user: StoreUser }>('/auth/me'),
  csrf: () => api.get<{ csrfToken: string }>('/auth/csrf'),
  changePassword: (oldPassword: string, newPassword: string) =>
    api.post<{ user: StoreUser }>('/auth/change-password', { oldPassword, newPassword }),
  updateProfile: (payload: { name?: string; email?: string }) => api.patch<{ user: StoreUser }>('/auth/profile', payload),
  listAuthCodes: () => api.get<{ items: AuthCodeRecord[]; total: number }>('/auth-codes'),
  createAuthCode: (payload: { machineCode: string; project: string; isAuthLimit: number; authorizationDays: number }) =>
    api.post<{ authCode: AuthCodeRecord }>('/auth-codes', payload),
  updateAuthCode: (id: number, payload: Partial<AuthCodeRecord>) =>
    api.patch<{ authCode: AuthCodeRecord }>(`/auth-codes/${id}`, payload),
  deleteAuthCode: (id: number) => api.delete<{ deleted: boolean }>(`/auth-codes/${id}`),
  getLicense: () => api.get<LicensePayload>('/company-license'),
  saveLicense: (oem: CompanyLicense) => api.put<LicensePayload>('/company-license', oem),
  uploadLicense: (file: File) => {
    const form = new FormData()
    form.append('file', file)
    return api.post<LicensePayload & { uploaded?: CompanyLicense }>('/company-license/upload', form)
  },
}
