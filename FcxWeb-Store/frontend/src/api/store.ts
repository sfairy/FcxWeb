import client from "@/api/client";
import type {
  AddAuthCodePayload,
  ApiResponse,
  AuthCodeListResponse,
  AuthCodeMutationResponse,
  CompanyLicenseResponse,
  EditAuthCodePayload,
  LoginResponse,
  OemLicense,
  RegisterPayload,
  UploadCompanyLicenseResponse,
  UserInfoResponse
} from "@/api/types";

export const LICENSE_FILE_URL = "/static/company/license.lic";

export function login(name: string, password: string): Promise<LoginResponse> {
  return client.post<LoginResponse>("/login", { name, password }).then((response) => response.data);
}

export function register(payload: RegisterPayload): Promise<ApiResponse> {
  return client.post<ApiResponse>("/register", payload).then((response) => response.data);
}

export function getUserInfo(): Promise<UserInfoResponse> {
  return client.get<UserInfoResponse>("/GetUserInfo").then((response) => response.data);
}

export function getSystemAuthCodes(): Promise<AuthCodeListResponse> {
  return client.post<AuthCodeListResponse>("/GetSystemAuthCode", {}).then((response) => response.data);
}

export function addSystemAuthCode(payload: AddAuthCodePayload): Promise<AuthCodeMutationResponse> {
  return client.post<AuthCodeMutationResponse>("/AddSystemAuthCode", payload).then((response) => response.data);
}

export function editSystemAuthCode(payload: EditAuthCodePayload): Promise<AuthCodeMutationResponse> {
  return client.post<AuthCodeMutationResponse>("/EditSystemAuthCode", payload).then((response) => response.data);
}

export function deleteSystemAuthCode(id: number): Promise<ApiResponse> {
  return client.post<ApiResponse>("/DeleteSystemAuthCode", { Id: id }).then((response) => response.data);
}

export function getCompanyLicense(): Promise<CompanyLicenseResponse> {
  return client.get<CompanyLicenseResponse>("/GetCompanyLicense").then((response) => response.data);
}

export function saveCompanyLicense(payload: OemLicense): Promise<CompanyLicenseResponse> {
  return client.post<CompanyLicenseResponse>("/SaveCompanyLicense", payload).then((response) => response.data);
}

export function uploadCompanyLicense(file: File): Promise<UploadCompanyLicenseResponse> {
  const formData = new FormData();
  formData.append("file", file);
  return client
    .post<UploadCompanyLicenseResponse>("/UploadCompanyLicense", formData, {
      headers: { "Content-Type": "multipart/form-data" }
    })
    .then((response) => response.data);
}
