import type { AxiosResponse } from "axios";
import * as request from "@/api/client";
import * as ROUTES from "@/constants/Routes";
import type { DynamicValue } from "@/types/dynamic";

export const AUTH_STORE_URL: string =
  String(import.meta.env.VITE_STORE_URL || "").trim().replace(/\/+$/, "");

export interface AuthLicenseInfo {
  AuthRemainingTimeDays: number;
  AuthRemainingTimeHours: number;
  AuthRemainingTimeMinutes: number;
  IsAuthLimit: boolean;
  IsAuthTimeLimit: boolean;
  IsLicense: boolean;
  IsOEM: boolean;
  IsBatch?: boolean;
  ProtectedID: string;
  AuthorizationDays?: number;
  AuthorizationCreateDate?: string;
  Message?: string;
  SystemName?: string;
  SystemUrl?: string;
  SystemDynamicUrl?: string;
  SystemAPPName?: string;
  SystemCompany?: string;
  copyright?: string;
  SystemLogo?: string;
  SystemLoginBg?: string;
  SystemBg?: string;
}

export interface PhysicalCheckResponse {
  code: number;
  id: string;
  ProtectedID?: string;
  IsLicense?: boolean;
  IsOEM?: boolean;
  IsAuthLimit?: boolean;
  IsAuthTimeLimit?: boolean;
  IsBatch?: boolean;
  AuthorizationDays?: number;
  AuthRemainingTimeDays?: number;
  AuthRemainingTimeHours?: number;
  AuthRemainingTimeMinutes?: number;
  Message?: string;
}

export interface AuthLicenseInfoResponse {
  Code: number;
  list: AuthLicenseInfo;
}

export interface WritePhysicalIDResponse {
  code: number;
  msg?: string;
  id?: string;
  IsLicense?: boolean;
}

export interface AuthUploadResponse {
  Code: number;
  Oem?: boolean;
  SystemName?: string;
  msg?: string;
}

type LicenseCache = { licensed: boolean; expiresAt: number };
let licenseCache: LicenseCache | null = null;
const CACHE_TTL_MS = 3000;

export function invalidateLicenseCache(): void {
  licenseCache = null;
}

export function getPhysicalIDCheck(): Promise<AxiosResponse<PhysicalCheckResponse>> {
  return request.request<PhysicalCheckResponse>(ROUTES.SYSTECODE, request.httpMethods.POST, {});
}

export function getAuthLicenseInfo(): Promise<AxiosResponse<AuthLicenseInfoResponse>> {
  return request.request<AuthLicenseInfoResponse>(ROUTES.SYSTEMAUTHINFO, request.httpMethods.GET);
}

export function writePhysicalID(authCode: string): Promise<AxiosResponse<WritePhysicalIDResponse>> {
  return request.request<WritePhysicalIDResponse>(ROUTES.SYSTECODEWRITE, request.httpMethods.POST, { authCode });
}

export function uploadAuthFile(file: File): Promise<AxiosResponse<AuthUploadResponse>> {
  const formData = new FormData();
  formData.append("file", file);
  return request.request<AuthUploadResponse>(ROUTES.AUTHUPLOAD, request.httpMethods.POST, formData);
}

export function checkLicense(): Promise<AxiosResponse<{ islicense: boolean }>> {
  return request.request<{ islicense: boolean }>("/checkLicense", request.httpMethods.GET);
}

export async function fetchLicenseStatus(force = false): Promise<boolean> {
  const now = Date.now();
  if (!force && licenseCache && licenseCache.expiresAt > now) {
    return licenseCache.licensed;
  }
  try {
    // 路由守卫只需要授权布尔值：/checkLicense 仅返回 {"islicense":bool}，
    // 避免每次导航都传输包含 OEM 内嵌图片的完整 /GetAuthLicenseInfo 载荷。
    const response = await checkLicense();
    const data: DynamicValue = response.data;
    const licensed = Boolean(data?.islicense ?? data?.list?.IsLicense);
    licenseCache = { licensed, expiresAt: now + CACHE_TTL_MS };
    return licensed;
  } catch {
    licenseCache = { licensed: false, expiresAt: now + 1000 };
    return false;
  }
}
