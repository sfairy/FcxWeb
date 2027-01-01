// Flow component definitions: stats category group.
export const items: DynamicValue = [
{
  type: "x/streamAggregator",
  category: "stats/streamsql",
  fields: [{
    name: "sql",
    type: "string",
    defaultValue: "",
    label: "SQL",
    desc: "Aggregation SQL query. Must contain GROUP BY/window functions. Example: SELECT AVG(temperature) FROM stream GROUP BY TumblingWindow('5s')",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }],
  label: "StreamAggregatorNode",
  desc: "Stream aggregation node. Processes aggregation SQL with window functions. Original data passes via Success, aggregation results via window_event",
  icon: "",
  relationTypes: ["Success", "Failure", "window_event"],
  disabled: false,
  version: "",
  componentKind: "nc"
},
{
  type: "x/streamTransform",
  category: "stats/streamsql",
  fields: [{
    name: "sql",
    type: "string",
    defaultValue: "",
    label: "SQL",
    desc: "Non-aggregation SQL for filtering/transforming. Example: SELECT temperature FROM stream WHERE temperature > 20",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }],
  label: "StreamTransformNode",
  desc: "Stream transform node. Processes non-aggregation SQL for filtering and field transformation. Supports single and array JSON input. Routes to Success/Failure",
  icon: "",
  relationTypes: ["Success", "Failure"],
  disabled: false,
  version: "",
  componentKind: "nc"
}
];
