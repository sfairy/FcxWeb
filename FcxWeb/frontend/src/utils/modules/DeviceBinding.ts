export function isMobilePlatform(platform: string | undefined | null): boolean {
  const value = String(platform || "").toLowerCase();
  return value === "android" || value === "ios";
}

export function requiresMobileCertificate(platform: string | undefined | null): boolean {
  return isMobilePlatform(platform);
}

export function downloadBase64Installer(data: string, filename?: string): void {
  if (!data) return;
  const decoded = window.atob(data);
  const bytes = new Uint8Array(decoded.length);
  for (let index = 0; index < decoded.length; index++) bytes[index] = decoded.charCodeAt(index);
  const blob = new Blob([bytes], { type: "application/octet-stream" });
  const url = window.URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename || "device_installer.cmd";
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.URL.revokeObjectURL(url);
}

export { downloadBase64Installer as downloadInstaller };
