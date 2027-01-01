// Recovered webpack module 685c (SM4 enc/dec helpers from chunk-21f27fea / vendor sm-crypto).
import type { DynamicValue } from "@/types/dynamic";
import * as smCrypto from "sm-crypto";
const sm4: DynamicValue = smCrypto.sm4 || smCrypto.default && smCrypto.default.sm4;
const SM4_KEY: DynamicValue = "c0a419015e6abb6981662ad51d01b780";
function hexToBytes(hex?: DynamicValue) {
  const clean: DynamicValue = String(hex || "");
  const bytes: DynamicValue = new Uint8Array(Math.floor(clean.length / 2));
  for (let i: DynamicValue = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(clean.substr(i * 2, 2), 16);
  }
  return bytes;
}
function bytesToHex(bytes?: DynamicValue) {
  let out: DynamicValue = "";
  for (let i: DynamicValue = 0; i < bytes.length; i++) {
    out += bytes[i].toString(16).padStart(2, "0");
  }
  return out;
}
function bytesToBase(bytes?: DynamicValue) {
  let binary: DynamicValue = "";
  for (let i: DynamicValue = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  if (typeof btoa === "function") return btoa(binary);
  if (typeof Buffer !== "undefined") return Buffer.from(bytes).toString("base64");
  throw new Error("base64 encoder unavailable");
}
function base64ToBytes(text?: DynamicValue) {
  if (typeof atob === "function") {
    const binary: DynamicValue = atob(String(text || ""));
    const bytes: DynamicValue = new Uint8Array(binary.length);
    for (let i: DynamicValue = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  }
  if (typeof Buffer !== "undefined") return new Uint8Array(Buffer.from(String(text || ""), "base64"));
  throw new Error("base64 decoder unavailable");
}

// b: encrypt plaintext with SM4 -> hex -> base64 (same as original helper)
function encryptSm(plainText?: DynamicValue) {
  const cipherHex: DynamicValue = sm4.encrypt(String(plainText == null ? "" : plainText), SM4_KEY);
  return bytesToBase(hexToBytes(cipherHex));
}

// a: decrypt base64 -> hex -> SM4 plaintext (same as original helper)
export { encryptSm };
function decryptSm(cipherBase?: DynamicValue) {
  const cipherHex: DynamicValue = bytesToHex(base64ToBytes(cipherBase));
  return sm4.decrypt(cipherHex, SM4_KEY);
}
export { decryptSm };
export default {
  decryptSm,
  encryptSm
};