// Typed facade for views that previously imported the axios client directly.
// All requests still flow through the single axios instance in `@/api/client`.
export {
  authModes,
  httpMethods,
  hasAuthToken,
  getAuthToken,
  registerInterceptors,
  clearAuthTokens,
  request,
  setAuthToken,
  markSessionActive
} from "@/api/client";
