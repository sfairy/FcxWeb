export interface StoreUser {
  Uuid: string;
  name: string;
  email: string;
  CodeCount: number;
  LicenseCount: number;
  CreatedAt?: string;
}

export interface LoginData {
  token: string;
  user: StoreUser;
}

export interface LoginResponse {
  code: number;
  msg?: string;
  data?: LoginData;
}

export interface ApiResponse {
  code: number;
  msg?: string;
}

export interface RegisterPayload {
  username: string;
  password: string;
  email: string;
  WelcomeCode: string;
}

export interface UserInfoResponse {
  code: number;
  msg?: string;
  data?: {
    user?: StoreUser;
  };
}

export interface AuthCodeItem {
  ID: number;
  Code: string;
  Project: string;
  AuthCode: string;
  IsAuthLimit: number;
  AuthorizationDays: number;
  CreatedAt?: string;
  UpdatedAt?: string;
}

export interface AuthCodeListResponse {
  code: number;
  msg?: string;
  List?: AuthCodeItem[];
  list?: AuthCodeItem[];
}

export interface AuthCodeMutationResponse {
  code: number;
  msg?: string;
  ID?: number;
  AuthCode?: string;
  data?: AuthCodeItem;
  list?: AuthCodeItem;
}

export interface AddAuthCodePayload {
  Code: string;
  Project: string;
  IsAuthLimit: number;
  AuthorizationDays: number;
}

export interface EditAuthCodePayload {
  Id: number;
  Data: {
    Code: string;
    Project: string;
    IsAuthLimit: number;
    AuthorizationDays: number;
    AuthCode?: string;
  };
}

export interface OemLicense {
  AuthSecretContent: string;
  AuthSecretKey: string;
  AuthCode: string;
  systemName: string;
  systemUrl: string;
  SystemDynamicUrl: string;
  SystemAPPName: string;
  systemCompany: string;
  copyright: string;
  SystemLogo: string;
  systemLoginBg: string;
  systemBg: string;
}

export interface CompanyLicenseResponse {
  code: number;
  msg?: string;
  list?: OemLicense;
  data?: OemLicense;
  LicenseFileUrl?: string;
}

export interface UploadCompanyLicenseResponse {
  code: number;
  Code?: number;
  msg?: string;
  Oem?: boolean;
  list?: OemLicense;
  data?: OemLicense;
}

export function emptyOemLicense(): OemLicense {
  return {
    AuthSecretContent: "",
    AuthSecretKey: "",
    AuthCode: "",
    systemName: "",
    systemUrl: "",
    SystemDynamicUrl: "",
    SystemAPPName: "",
    systemCompany: "",
    copyright: "",
    SystemLogo: "",
    systemLoginBg: "",
    systemBg: ""
  };
}
