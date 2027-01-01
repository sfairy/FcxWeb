import { describe, expect, it } from "vitest";
import { normalizeReportBindingLayout, resolveReportBindingLayout } from "@/utils/modules/ReportBindingUtils";
import { isValidStrongPassword } from "@/utils/modules/PasswordPolicy";
import { buildDSL } from "@/features/ops/flow/FlowDsl";
import { mergeRecords, toArray, toPair } from "@/utils/common/collection";

describe("ReportBindingUtils", () => {
  it("normalizes unknown layouts to rows and expands hour buckets", () => {
    const normalized = normalizeReportBindingLayout({
      layout: "unsupported",
      bucketPattern: { from: 8, to: 10, keyPrefix: "h", labelPrefix: "", labelSuffix: "h" }
    }) as Record<string, unknown>;
    expect(normalized.layout).toBe("rows");
    expect(Array.isArray(normalized.buckets)).toBe(true);
    expect((normalized.buckets as Array<{ key: string }>).map((item) => item.key)).toEqual(["h8", "h9", "h10"]);
  });

  it("resolves rows layout output", () => {
    const resolved = resolveReportBindingLayout({ layout: "rows", title: "T", columns: [{ key: "a", label: "A" }] }) as Record<string, unknown>;
    expect(resolved.layout).toBe("rows");
    expect(Object.keys(resolved).length).toBeGreaterThan(0);
  });
});

describe("FlowDsl", () => {
  it("builds a valid DSL document from graph state", () => {
    const context = {
      current: { FlowUuid: "flow-1", Name: "Demo Flow" },
      graph: {
        getNodes: () => [],
        getEdges: () => []
      }
    };
    const dsl = JSON.parse(buildDSL.call(context));
    expect(dsl.ruleChain).toEqual({ id: "flow-1", name: "Demo Flow", root: true });
    expect(dsl.metadata.nodes).toEqual([]);
    expect(dsl.metadata.connections).toEqual([]);
    expect(dsl.metadata.endpoints).toEqual([]);
  });
});

describe("shared helpers", () => {
  it("validates password policy", () => {
    expect(isValidStrongPassword("abc123")).toBe(true);
    expect(isValidStrongPassword("abcdef")).toBe(false);
    expect(isValidStrongPassword("123456")).toBe(false);
    expect(isValidStrongPassword("ab1")).toBe(false);
  });

  it("mergeRecords mutates and returns target", () => {
    const target = { a: 1 };
    expect(mergeRecords(target, { b: 2 }, null)).toBe(target);
    expect(target).toEqual({ a: 1, b: 2 });
    expect(toArray("abc")).toEqual(["a", "b", "c"]);
    expect(toPair([1, 2], 4)).toEqual([1, 2, undefined, undefined]);
  });
});
