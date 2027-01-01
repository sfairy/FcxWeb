import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { AxiosRequestConfig, AxiosResponse } from "axios";
import { httpClient, request, setAuthToken, clearAuthTokens, authModes } from "@/api/client";
import * as customReportApi from "@/api/services/CustomReportApi";
import { runtimeErrorMessage } from "@/features/reporting/runtime/runtimeContext";
import * as runtimeRunner from "@/features/reporting/runtime/runtimeRunner";
import * as runtimeExport from "@/features/reporting/runtime/runtimeExport";
import * as runtimeQuery from "@/features/reporting/runtime/runtimeQuery";

vi.mock("@/api/services/CustomReportApi", () => ({
  customReportRun: vi.fn(),
  customReportRunsSecondary: vi.fn(),
  customReportRetentionSecondary: vi.fn(),
  customReportTemplateOctonary: vi.fn(),
  customReportTemplateSecondary: vi.fn(),
  customReportTemplateSeptenary: vi.fn(),
  customReportTemplateTertiary: vi.fn(),
  customReportDatasetFields: vi.fn(),
  customReportDatasetPreview: vi.fn()
}));

const originalAdapter = httpClient.defaults.adapter;

describe("unified API client interceptors", () => {
  beforeEach(() => {
    localStorage.clear();
    document.cookie = "Authorization=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
    document.cookie = "ProjectUuid=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
    clearAuthTokens();
  });

  afterEach(() => {
    httpClient.defaults.adapter = originalAdapter;
    clearAuthTokens();
    vi.restoreAllMocks();
  });

  it("attaches bearer token and project context through one client", async () => {
    setAuthToken({ token: "bearer-token", expireAt: Date.now() + 60000 });
    setAuthToken("project-uuid", authModes.AUTH1);
    let captured: AxiosRequestConfig | undefined;
    httpClient.defaults.adapter = async (config: AxiosRequestConfig): Promise<AxiosResponse> => {
      captured = config;
      return { data: { code: 0 }, status: 200, statusText: "OK", headers: {}, config: config as AxiosResponse["config"] };
    };
    const response = await request<{ code: number }>("/Ping", "get", { page: 2 });
    expect(response.data.code).toBe(0);
    expect(captured?.headers?.authorization).toBe("bearer-token");
    expect(captured?.headers?.ProjectUuid).toBe("project-uuid");
    expect(captured?.params).toMatchObject({ page: 2, project_uuid: "project-uuid" });
  });

  it("extracts runtime error messages with fallback", () => {
    expect(runtimeErrorMessage(new Error("boom"), "fallback")).toBe("boom");
    expect(runtimeErrorMessage({ message: "wrapped" }, "fallback")).toBe("wrapped");
    expect(runtimeErrorMessage(undefined, "fallback")).toBe("fallback");
  });
});

describe("report runtime split", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.clearAllMocks();
  });

  it("retries a run and reloads run list", async () => {
    vi.mocked(customReportApi.customReportRunsSecondary).mockResolvedValue({
      data: { code: 0 }
    } as AxiosResponse);
    const loadRuns = vi.fn();
    const context = { $t: (key: string) => key, loadRuns };
    await runtimeRunner.retry.call(context, { uuid: "run-1" });
    expect(customReportApi.customReportRunsSecondary).toHaveBeenCalledWith("run-1");
    expect(loadRuns).toHaveBeenCalledTimes(1);
  });

  it("downloads run output through blob URL helper", async () => {
    vi.mocked(customReportApi.customReportRun).mockResolvedValue({
      data: new Blob(["report"])
    } as AxiosResponse);
    const createObjectURL = vi.fn(() => "blob:report");
    const revokeObjectURL = vi.fn();
    Object.defineProperty(window.URL, "createObjectURL", { value: createObjectURL, writable: true });
    Object.defineProperty(window.URL, "revokeObjectURL", { value: revokeObjectURL, writable: true });
    const click = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => undefined);
    const context = {
      $t: (key: string) => key,
      templateName: "report-a",
      templateUuid: "tpl-1"
    };
    await runtimeExport.download.call(context, { uuid: "run-2", outputFormat: "pdf" });
    expect(customReportApi.customReportRun).toHaveBeenCalledWith("run-2");
    expect(click).toHaveBeenCalledTimes(1);
    expect(createObjectURL).toHaveBeenCalledTimes(1);
  });

  it("schedules and clears auto refresh timers", () => {
    vi.useFakeTimers();
    const loadData = vi.fn();
    const context = {
      schema: { runtime: { autoRefresh: true, refreshSeconds: 5 } },
      showQueryModal: false,
      loading: false,
      loadData,
      refreshTimer: null as ReturnType<typeof setInterval> | null,
      clearRefreshTimer() {
        runtimeQuery.clearRefreshTimer.call(this);
      }
    };
    runtimeQuery.scheduleRefresh.call(context);
    expect(context.refreshTimer).not.toBeNull();
    vi.advanceTimersByTime(5000);
    expect(loadData).toHaveBeenCalledTimes(1);
    runtimeQuery.clearRefreshTimer.call(context);
    expect(context.refreshTimer).toBeNull();
  });
});
