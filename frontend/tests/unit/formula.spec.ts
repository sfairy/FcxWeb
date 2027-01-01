import { describe, expect, it } from "vitest";
import { evaluateFormulaExpression } from "@/utils/modules/FormulaParser";

describe("FormulaParser", () => {
  it("evaluates arithmetic expressions with precedence", () => {
    expect(evaluateFormulaExpression("=1+2*3")).toBe(7);
    expect(evaluateFormulaExpression("(4+2)/3")).toBe(2);
  });

  it("evaluates string concatenation and functions", () => {
    expect(evaluateFormulaExpression('CONCAT("a","b")')).toBe("ab");
    expect(evaluateFormulaExpression("SUM(1,2,3)")).toBe(6);
  });

  it("resolves cell references through the injected getCell callback", () => {
    const result = evaluateFormulaExpression("A1+B1", {
      getCell: (row: number, column: number) => {
        if (row === 0 && column === 0) return 10;
        if (row === 0 && column === 1) return 5;
        return 0;
      }
    });
    expect(result).toBe(15);
  });

  it("returns an Excel error token for invalid expressions", () => {
    expect(evaluateFormulaExpression("=1+")).toBe("#ERROR!");
  });
});
