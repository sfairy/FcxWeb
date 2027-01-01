import type { StoreUser } from "@/api/types";

export const TOKEN_KEY = "fcxweb-store-token";
export const USER_KEY = "fcxweb-store-user";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function parseStoreUser(value: unknown): StoreUser | null {
  if (!isRecord(value)) return null;
  const uuid = typeof value.Uuid === "string" ? value.Uuid : "";
  const name = typeof value.name === "string" ? value.name : "";
  if (!uuid && !name) return null;
  return {
    Uuid: uuid,
    name,
    email: typeof value.email === "string" ? value.email : "",
    CodeCount: typeof value.CodeCount === "number" ? value.CodeCount : 0,
    LicenseCount: typeof value.LicenseCount === "number" ? value.LicenseCount : 0,
    CreatedAt: typeof value.CreatedAt === "string" ? value.CreatedAt : undefined
  };
}

export function readToken(): string {
  try {
    return localStorage.getItem(TOKEN_KEY) || "";
  } catch {
    return "";
  }
}

export function readUser(): StoreUser | null {
  try {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    return parseStoreUser(JSON.parse(raw) as unknown);
  } catch {
    return null;
  }
}

export function writeToken(token: string): void {
  try {
    localStorage.setItem(TOKEN_KEY, token);
  } catch {
    // ignore storage failures
  }
}

export function writeUser(user: StoreUser): void {
  try {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch {
    // ignore storage failures
  }
}

export function clearSession(): void {
  try {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  } catch {
    // ignore storage failures
  }
}
