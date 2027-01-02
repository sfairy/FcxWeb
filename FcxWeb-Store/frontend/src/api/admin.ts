import { adminApi } from '../core/http'
import type { AuthCodeRecord, CompanyLicense, LicensePayload, StoreUser } from './store'

export interface AdminCompanyLicenseRow {
  userUuid: string
  userName?: string
  userEmail?: string
  userIsActive?: boolean
  userIsAdmin?: boolean
  systemName?: string
  systemCompany?: string
  systemAPPName?: string
  systemUrl?: string
  systemDynamicUrl?: string
  authCode?: string
  authSecretKey?: string
  authSecretContent?: string
  systemLogo?: string
  systemLoginBg?: string
  systemBg?: string
  copyright?: string
  updatedAt?: string
  licenseUrl?: string
}

export interface AuditRecord {
  id: number
  actorUuid: string
  action: string
  targetUuid?: string
  detail?: string
  ip?: string
  created_at?: string
}

export interface OverviewData {
  users: number
  activeUsers: number
  disabledUsers?: number
  admins: number
  authCodes: number
  oemLicenses?: number
  licenseTotal?: number
  signingKeyId?: string
  registrationOpen?: boolean
}

export interface SettingsData {
  registrationOpen: boolean
  welcomeCode: string
}

export const adminStoreApi = {
  overview: () => adminApi.get<OverviewData>('/overview'),
  listAccounts: (params: { page?: number; pageSize?: number; search?: string; role?: string; status?: string }) =>
    adminApi.get<{ items: StoreUser[]; total: number; page: number; pageSize: number }>('/accounts', params),
  createAccount: (payload: { username: string; email: string; password: string; isAdmin: boolean }) =>
    adminApi.post<{ user: StoreUser }>('/accounts', payload),
  updateAccount: (uuid: string, patch: { name?: string; email?: string; isAdmin?: boolean; isActive?: boolean }) =>
    adminApi.patch<{ user: StoreUser }>(`/accounts/${uuid}`, patch),
  activateAccount: (uuid: string) => adminApi.post<{ user: StoreUser }>(`/accounts/${uuid}/activate`),
  deactivateAccount: (uuid: string) => adminApi.post<{ user: StoreUser }>(`/accounts/${uuid}/deactivate`),
  resetPassword: (uuid: string, newPassword: string) =>
    adminApi.post<{ reset: boolean }>(`/accounts/${uuid}/reset-password`, { newPassword }),
  deleteAccount: (uuid: string, force = false) =>
    adminApi.delete<{ deleted: boolean }>(`/accounts/${uuid}`, force ? { force: 1 } : undefined),
  listAuthCodes: (userUuid?: string) =>
    adminApi.get<{ items: AuthCodeRecord[]; total: number }>('/auth-codes', userUuid ? { user_uuid: userUuid } : undefined),
  createAuthCode: (payload: {
    userUuid: string
    machineCode: string
    project: string
    isAuthLimit: number
    authorizationDays: number
  }) => adminApi.post<{ authCode: AuthCodeRecord }>('/auth-codes', payload),
  updateAuthCode: (id: number, payload: Partial<AuthCodeRecord>) =>
    adminApi.patch<{ authCode: AuthCodeRecord }>(`/auth-codes/${id}`, payload),
  deleteAuthCode: (id: number) => adminApi.delete<{ deleted: boolean }>(`/auth-codes/${id}`),
  listCompanyLicenses: () =>
    adminApi.get<{ items: AdminCompanyLicenseRow[]; total: number }>('/company-licenses'),
  getCompanyLicense: (userUuid: string) =>
    adminApi.get<LicensePayload & { user?: StoreUser }>(`/company-licenses/${userUuid}`),
  saveCompanyLicense: (userUuid: string, oem: CompanyLicense) =>
    adminApi.put<LicensePayload>(`/company-licenses/${userUuid}`, oem),
  uploadCompanyLicense: (userUuid: string, file: File) => {
    const form = new FormData()
    form.append('file', file)
    return adminApi.post<LicensePayload>(`/company-licenses/${userUuid}/upload`, form)
  },
  listAudits: (params: { page?: number; pageSize?: number; action?: string; actor?: string; target?: string }) =>
    adminApi.get<{ items: AuditRecord[]; total: number; page: number; pageSize: number }>('/audits', params),
  getSettings: () => adminApi.get<SettingsData>('/settings'),
  updateSettings: (settings: SettingsData) => adminApi.put<SettingsData>('/settings', settings),
}
