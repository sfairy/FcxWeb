// Flow endpoint metadata merged in original order.
type Value = ReturnType<typeof JSON.parse>;
import { endpointsPart1 } from "./endpointsPart1";
import { endpointsPart2 } from "./endpointsPart2";
export const endpoints: Value = { ...endpointsPart1, ...endpointsPart2 };
