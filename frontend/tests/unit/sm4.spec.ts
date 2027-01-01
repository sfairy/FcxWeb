import { describe, expect, it } from "vitest";
import { decryptSm, encryptSm } from "@/utils/modules/Sm4Crypto";

describe("Sm4Crypto", () => {
  it("round-trips plaintext through encryptSm/decryptSm", () => {
    const plain = JSON.stringify({ username: "admin", role: "Admin" });
    const cipher = encryptSm(plain);
    expect(cipher).not.toBe(plain);
    expect(cipher.length).toBeGreaterThan(0);
    expect(decryptSm(cipher)).toBe(plain);
  });

  it("handles empty string deterministically", () => {
    const cipher = encryptSm("");
    expect(typeof cipher).toBe("string");
    expect(decryptSm(cipher)).toBe("");
  });
});
