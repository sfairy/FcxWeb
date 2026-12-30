// Recovered webpack module 685c (SM4 enc/dec helpers from chunk-21f27fea / vendor sm-crypto).
import * as smCrypto from "sm-crypto";
const sm4 = smCrypto.sm4 || (smCrypto.default && smCrypto.default.sm4);
const SM4_KEY = "c0a419015e6abb6981662ad51d01b780";
function hexToBytes(hex) {
  const clean = String(hex || "");
  const bytes = new Uint8Array(Math.floor(clean.length / 2));
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(clean.substr(i * 2, 2), 16);
  }
  return bytes;
}
function bytesToHex(bytes) {
  let out = "";
  for (let i = 0; i < bytes.length; i++) {
    out += bytes[i].toString(16).padStart(2, "0");
  }
  return out;
}
function bytesToBase64(bytes) {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  if (typeof btoa === "function") return btoa(binary);
  if (typeof Buffer !== "undefined") return Buffer.from(bytes).toString("base64");
  throw new Error("base64 encoder unavailable");
}
function base64ToBytes(text) {
  if (typeof atob === "function") {
    const binary = atob(String(text || ""));
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  }
  if (typeof Buffer !== "undefined") return new Uint8Array(Buffer.from(String(text || ""), "base64"));
  throw new Error("base64 decoder unavailable");
}

// b: encrypt plaintext with SM4 -> hex -> base64 (same as original helper)
function encryptSm4(plainText) {
  const cipherHex = sm4.encrypt(String(plainText == null ? "" : plainText), SM4_KEY);
  return bytesToBase64(hexToBytes(cipherHex));
}

// a: decrypt base64 -> hex -> SM4 plaintext (same as original helper)
export { encryptSm4 };
function decryptSm4(cipherBase64) {
  const cipherHex = bytesToHex(base64ToBytes(cipherBase64));
  return sm4.decrypt(cipherHex, SM4_KEY);
}
export { decryptSm4 };
export default {
  a: decryptSm4,
  b: encryptSm4
};