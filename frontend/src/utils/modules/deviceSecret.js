// Device secret resolution helper (semantic replacement for webpack module 6e8c).
export const DEFAULT_DEVICE_SECRET = "04BeCXvIjhMuZCmsrqVsBhXW1G8p3DKp";
export function resolveDeviceSecret(secret) {
  return "string" == typeof secret && secret.trim() ? secret.trim() : DEFAULT_DEVICE_SECRET;
}
export default { DEFAULT_DEVICE_SECRET, resolveDeviceSecret };
