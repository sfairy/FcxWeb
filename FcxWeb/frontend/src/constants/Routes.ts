// Compatibility barrel; route constants are split by domain under ./routes.
export * from "./routes/protocol";
export * from "./routes/flow";
export * from "./routes/ai";
export * from "./routes/ops";
export * from "./routes/video";
export * from "./routes/reporting";
export * from "./routes/device";
export * from "./routes/auth";
export * from "./routes/system";
export * from "./routes/misc";
import * as protocol from "./routes/protocol";
import * as flow from "./routes/flow";
import * as ai from "./routes/ai";
import * as ops from "./routes/ops";
import * as video from "./routes/video";
import * as reporting from "./routes/reporting";
import * as device from "./routes/device";
import * as auth from "./routes/auth";
import * as system from "./routes/system";
import * as misc from "./routes/misc";

export default {
  ...protocol,
  ...flow,
  ...ai,
  ...ops,
  ...video,
  ...reporting,
  ...device,
  ...auth,
  ...system,
  ...misc,
};
