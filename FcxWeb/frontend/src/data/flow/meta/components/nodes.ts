// Flow node metadata merged in original order.
type Value = ReturnType<typeof JSON.parse>;
import { nodesPart1 } from "./nodesPart1";
import { nodesPart2 } from "./nodesPart2";
import { nodesPart3 } from "./nodesPart3";
import { nodesPart4 } from "./nodesPart4";
export const nodes: Value = { ...nodesPart1, ...nodesPart2, ...nodesPart3, ...nodesPart4 };
