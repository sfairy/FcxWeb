// Flow component definitions: common category group.
export const items: DynamicValue = [
{
  type: "break",
  category: "common",
  fields: null,
  label: "BreakNode",
  desc: "Break out of a for loop. Sets _break flag in metadata to signal the for node to stop iterating",
  icon: "",
  relationTypes: ["Success"],
  disabled: false,
  version: "",
  componentKind: "nc"
},
{
  type: "comment",
  category: "common",
  fields: null,
  label: "CommentNode",
  desc: "Comment node for visual editor annotations. Passes messages through unchanged",
  icon: "",
  relationTypes: ["Success"],
  disabled: false,
  version: "",
  componentKind: "nc"
},
{
  type: "end",
  category: "common",
  fields: null,
  label: "EndNode",
  desc: "End node that triggers the rule chain end callback. Replaces default branch ending behavior",
  icon: "",
  relationTypes: [],
  disabled: false,
  version: "",
  componentKind: "nc"
},
{
  type: "for",
  category: "common",
  fields: [{
    name: "range",
    type: "string",
    defaultValue: "1..3",
    label: "Range",
    desc: "Target to iterate: msg.items, metadata.list, 1..5, or expression. Empty=msg payload",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "do",
    type: "string",
    defaultValue: "s3",
    label: "Do",
    desc: "Node ID or sub-chain to process each item. Format: {nodeId} or chain:{chainId}",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "mode",
    type: "int",
    defaultValue: 0,
    label: "Mode",
    desc: "0=ignore results, 1=merge into array, 2=replace msg each iteration, 3=async fire-and-forget",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }],
  label: "ForNode",
  desc: "Iterate over collections with range expression. do specifies processing node/chain. mode: 0=ignore, 1=merge, 2=replace, 3=async. Routes to Success/Failure",
  icon: "",
  relationTypes: ["Success", "Failure"],
  disabled: false,
  version: "",
  componentKind: "nc"
},
{
  type: "fork",
  category: "common",
  fields: null,
  label: "ForkNode",
  desc: "Parallel gateway that broadcasts message to all connected outbound relations. Use with join to collect results",
  icon: "",
  relationTypes: ["Success"],
  disabled: false,
  version: "",
  componentKind: "nc"
},
{
  type: "groupAction",
  category: "common",
  fields: [{
    name: "matchRelationType",
    type: "string",
    defaultValue: "Success",
    label: "Match Relation",
    desc: "Relation type to match: Success, Failure, True, False, or custom. Default: Success",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "matchNum",
    type: "int",
    defaultValue: 0,
    label: "Match Count",
    desc: "Nodes that must match relation type. 0=all must match for Success",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "nodeIds",
    type: "",
    defaultValue: null,
    label: "Node IDs",
    desc: "Comma-separated node IDs or string array",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "timeout",
    type: "int",
    defaultValue: 0,
    label: "Timeout",
    desc: "Execution timeout in seconds, 0=no limit",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "mergeToMap",
    type: "bool",
    defaultValue: false,
    label: "Merge to Map",
    desc: "true=merge all outputs into {nodeId: result} map",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }],
  label: "GroupActionNode",
  desc: "Group multiple nodes and execute asynchronously. Route based on matchRelationType and matchNum conditions. Supports timeout and output merging. Routes to Success/Failure",
  icon: "",
  relationTypes: ["Success", "Failure"],
  disabled: false,
  version: "",
  componentKind: "nc"
},
{
  type: "inclusive",
  category: "common",
  fields: [{
    name: "cases",
    type: "array",
    defaultValue: [{
      case: "msg.temperature>=20 && msg.temperature<=50",
      then: "Case1"
    }, {
      case: "msg.temperature>50",
      then: "Case2"
    }],
    label: "Cases",
    desc: "Condition-expression pairs evaluated in order. First match determines route. then value is the connection type",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }],
  label: "InclusiveNode",
  desc: "Inclusive gateway that evaluates all cases and routes to ALL matching branches simultaneously. Unmatched goes to Default. Same config as switch node",
  icon: "",
  relationTypes: ["Success", "Failure"],
  disabled: false,
  version: "",
  componentKind: "nc"
},
{
  type: "join",
  category: "common",
  fields: [{
    name: "timeout",
    type: "int",
    defaultValue: 0,
    label: "Timeout",
    desc: "Timeout waiting for all branches in seconds, 0=no limit",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "mergeToMap",
    type: "bool",
    defaultValue: false,
    label: "Merge to Map",
    desc: "true=merge all branch outputs into {branchName: result} map, false=use last message",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }],
  label: "JoinNode",
  desc: "Wait for all fork branches to complete and merge results. mergeToMap=true creates {branchName: result} map. Routes to Success/Failure",
  icon: "",
  relationTypes: ["Success", "Failure"],
  disabled: false,
  version: "",
  componentKind: "nc"
},
{
  type: "ref",
  category: "common",
  fields: [{
    name: "targetId",
    type: "string",
    defaultValue: "",
    label: "Target ID",
    desc: "Target node ID. Format: {nodeId} or {chainId}:{nodeId}",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "tellChain",
    type: "bool",
    defaultValue: false,
    label: "Tell Chain",
    desc: "true=execute entire chain from target, false=execute target node only",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }],
  label: "RefNode",
  desc: "Reference and execute a node from same or different rule chain. Format: {nodeId} or {chainId}:{nodeId}. tellChain=true executes entire sub-chain",
  icon: "",
  relationTypes: ["Success", "Failure", "True", "False"],
  disabled: false,
  version: "",
  componentKind: "nc"
},
{
  type: "switch",
  category: "common",
  fields: [{
    name: "cases",
    type: "array",
    defaultValue: [{
      case: "msg.temperature>=20 && msg.temperature<=50",
      then: "Case1"
    }, {
      case: "msg.temperature>50",
      then: "Case2"
    }],
    label: "Cases",
    desc: "Condition-expression pairs evaluated in order. First match determines route. then value is the connection type",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }],
  label: "SwitchNode",
  desc: "Exclusive conditional routing. Evaluates cases in order, first match determines route. then value is the connection type. Unmatched goes to Default",
  icon: "",
  relationTypes: [],
  disabled: false,
  version: "",
  componentKind: "nc"
},
{
  type: "while",
  category: "common",
  fields: [{
    name: "condition",
    type: "string",
    defaultValue: "msg.count==nil || msg.count < 3",
    label: "Condition",
    desc: "Expression checked each iteration. Loop continues while true. Example: ${msg.count} < 10",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "do",
    type: "string",
    defaultValue: "",
    label: "Do",
    desc: "Node ID or sub-chain per iteration. Format: {nodeId} or chain:{chainId}",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "mode",
    type: "int",
    defaultValue: 2,
    label: "Mode",
    desc: "0=ignore results, 1=merge into array, 2=replace msg",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }],
  label: "WhileNode",
  desc: "While loop that repeatedly executes do node/chain while condition is true. condition uses el expression. Routes to Success/Failure",
  icon: "",
  relationTypes: ["Success", "Failure"],
  disabled: false,
  version: "",
  componentKind: "nc"
}
];
