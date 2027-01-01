// Flow component definitions: flow category group.
export const items: DynamicValue = [
{
  type: "flow",
  category: "flow",
  fields: [{
    name: "targetId",
    type: "string",
    defaultValue: "",
    label: "Target Chain ID",
    desc: "Sub-rule chain ID to execute",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "extend",
    type: "bool",
    defaultValue: false,
    label: "Extend",
    desc: "true=forward each sub-chain output directly, false=merge all outputs into single result",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }],
  label: "ChainNode",
  desc: "Execute a sub-rule chain by targetId. extend=true forwards each output directly, false merges all outputs. Routes to Success/Failure",
  icon: "",
  relationTypes: ["Success", "Failure"],
  disabled: false,
  version: "",
  componentKind: "nc"
}
];
