// Shared Flow domain types for the FlowManager feature modules.
export interface FlowLayoutPoint {
  x: number;
  y: number;
}

export interface FlowNodeData {
  id: string;
  type: string;
  name: string;
  componentKind?: string;
  configuration?: Record<string, unknown>;
  additionalInfo?: Record<string, unknown>;
  routers?: FlowRouterDefinition[];
  routerForm?: FlowRouterForm;
}

export interface FlowRouterForm {
  defaultValue?: FlowRouterDefinition[];
  hide?: boolean;
}

export interface FlowRouterEndpoint {
  path: string;
  to?: string;
  configuration: Record<string, unknown>;
  processors: unknown[];
  desc?: string;
  inputSchema?: string;
}

export interface FlowRouterDefinition {
  id: string;
  params: string[];
  from: FlowRouterEndpoint;
  to: FlowRouterEndpoint;
}

export interface FlowDslConnection {
  fromId: string;
  toId: string;
  type: string;
}

export interface FlowDslNode {
  id: string;
  type: string;
  name: string;
  debugMode: boolean;
  configuration?: Record<string, unknown>;
  additionalInfo?: Record<string, unknown>;
}

export interface FlowDslEndpoint extends FlowDslNode {
  processors: unknown[];
  routers: FlowRouterDefinition[];
}

export interface FlowDslDocument {
  ruleChain: {
    id: string;
    name: string;
    root: boolean;
  };
  metadata: {
    nodes: FlowDslNode[];
    connections: FlowDslConnection[];
    endpoints: FlowDslEndpoint[];
  };
}

export interface FlowDebugStep {
  type: "node" | "route";
  nodeId: string;
  relation: string;
  error: string;
  edgeIds?: string[];
}
