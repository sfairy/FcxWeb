// Flow component definitions: endpointStream group.
export const items: DynamicValue = [
{
  type: "endpoint/schedule",
  category: "endpoint",
  fields: null,
  label: "Schedule",
  desc: "Scheduled task endpoint that triggers rule chains at specified times. from.path must be a full 6-field cron expression (Seconds Minutes Hours Day-of-month Month Day-of-week), e.g. `*/5 * * * * *` runs every 5 seconds. A bare `*` is NOT a valid cron expression.",
  icon: "",
  relationTypes: [],
  disabled: false,
  version: "",
  componentKind: "ec",
  router: {
    from: {
      path: {
        name: "path",
        type: "string",
        defaultValue: null,
        label: "Cron",
        desc: "6-field cron expression, e.g. */5 * * * * *",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: true
      }
    },
    params: {
      name: "params",
      type: "array",
      defaultValue: null,
      label: "",
      desc: "message body + data type emitted on each scheduled tick (no external input), e.g. [\"{}\",\"JSON\"]; do not leave null",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: true
    }
  }
},
{
  type: "endpoint/ws",
  category: "endpoint",
  fields: [{
    name: "server",
    type: "string",
    defaultValue: ":6334",
    label: "Server",
    desc: "HTTP server address and port to bind to, e.g. :8080, 0.0.0.0:9090",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false,
    ref: "primary"
  }, {
    name: "certFile",
    type: "string",
    defaultValue: "",
    label: "Cert File",
    desc: "SSL/TLS certificate file path; provide together with certKeyFile to enable HTTPS",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false,
    ref: "shared"
  }, {
    name: "certKeyFile",
    type: "string",
    defaultValue: "",
    label: "Cert Key File",
    desc: "SSL/TLS private key file path; provide together with certFile to enable HTTPS",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false,
    ref: "shared"
  }, {
    name: "allowCors",
    type: "bool",
    defaultValue: true,
    label: "Allow CORS",
    desc: "Enable Cross-Origin Resource Sharing for browser access",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "readTimeout",
    type: "int",
    defaultValue: 0,
    label: "Read Timeout",
    desc: "Max duration in seconds for reading the entire request, default 10",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "writeTimeout",
    type: "int",
    defaultValue: 0,
    label: "Write Timeout",
    desc: "Max duration in seconds for writing the response, default 10",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "idleTimeout",
    type: "int",
    defaultValue: 0,
    label: "Idle Timeout",
    desc: "Max duration in seconds to wait for the next keep-alive request, default 60",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "disableKeepalive",
    type: "bool",
    defaultValue: false,
    label: "Disable Keepalive",
    desc: "Disable HTTP keep-alive connections, each request uses a new connection",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }],
  label: "Websocket",
  desc: "WebSocket server endpoint: upgrades HTTP requests (GET) to WebSocket and processes incoming frames; shares HTTP server config (server/cert/cors/timeouts) with the rest endpoint",
  icon: "",
  relationTypes: [],
  disabled: false,
  version: "",
  componentKind: "ec",
  router: {
    from: {
      path: {
        name: "path",
        type: "string",
        defaultValue: null,
        label: "Path",
        desc: "WebSocket upgrade path, e.g. /api/ws (method is fixed to GET)",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: true
      }
    }
  }
},
{
  type: "endpoint/ws_client",
  category: "endpoint",
  fields: [{
    name: "server",
    type: "string",
    defaultValue: "",
    label: "Server URL",
    desc: "WebSocket server URL, format: ws://host:port/path or wss://host:port/path",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "headers",
    type: "map",
    defaultValue: null,
    label: "Headers",
    desc: "Custom headers to send during connection",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "reconnectInterval",
    type: "int",
    defaultValue: 5,
    label: "Reconnect Interval",
    desc: "Reconnect interval in seconds, default 5, 0 means no reconnect",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "heartbeatInterval",
    type: "int",
    defaultValue: 0,
    label: "Heartbeat Interval",
    desc: "Heartbeat send interval in seconds, 0 means no heartbeat",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "heartbeatData",
    type: "string",
    defaultValue: "",
    label: "Heartbeat Data",
    desc: "Heartbeat packet content. Empty: send Ping frame. Non-empty: send custom text message",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "allowText",
    type: "bool",
    defaultValue: true,
    label: "Allow Text",
    desc: "Allow receiving TextMessage, default true",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "allowBinary",
    type: "bool",
    defaultValue: true,
    label: "Allow Binary",
    desc: "Allow receiving BinaryMessage, default true",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }],
  label: "WsClient",
  desc: "WebSocket client endpoint for connecting to remote WebSocket servers",
  icon: "",
  relationTypes: [],
  disabled: false,
  version: "",
  componentKind: "ec",
  router: {
    from: {
      path: {
        name: "path",
        type: "string",
        defaultValue: null,
        label: "Path",
        desc: "Route key only; no matching is performed — every received frame is delivered to all routers, e.g. default",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: true
      }
    }
  }
},
{
  type: "endpoint/grpc/stream",
  category: "endpoint/grpc_stream",
  fields: [{
    name: "server",
    type: "string",
    defaultValue: "127.0.0.1:9000",
    label: "Server",
    desc: "gRPC server address, format: host:port",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false,
    ref: "primary"
  }, {
    name: "service",
    type: "string",
    defaultValue: "ble.DataService",
    label: "Service",
    desc: "gRPC service name, e.g. pkg.ServiceName",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "method",
    type: "string",
    defaultValue: "StreamData",
    label: "Method",
    desc: "gRPC method name, e.g. StreamData",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "headers",
    type: "map",
    defaultValue: null,
    label: "Headers",
    desc: "Custom gRPC request headers",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "request",
    type: "string",
    defaultValue: "",
    label: "Request",
    desc: "Initial request data, sends empty data if not set",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "checkInterval",
    type: "int",
    defaultValue: 10000,
    label: "Check Interval (ms)",
    desc: "Connection health check interval in milliseconds",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }],
  label: "GrpcStream",
  desc: "gRPC stream endpoint: receives streaming data from a gRPC service+method (configured via the 'service'/'method' fields, not from.path) and processes each message",
  icon: "",
  relationTypes: [],
  disabled: false,
  version: "",
  componentKind: "ec",
  router: {
    hide: true
  }
},
{
  type: "endpoint/kafka",
  category: "endpoint/kafka",
  fields: [{
    name: "server",
    type: "string",
    defaultValue: "127.0.0.1:9092",
    label: "Server",
    desc: "Kafka broker addresses, comma-separated for multiple",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false,
    ref: "primary"
  }, {
    name: "groupId",
    type: "string",
    defaultValue: "rulego",
    label: "Group ID",
    desc: "Kafka consumer group ID",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "sasl",
    type: "struct",
    defaultValue: {
      enable: false,
      mechanism: "PLAIN",
      username: "",
      password: ""
    },
    label: "SASL Auth",
    desc: "SASL authentication configuration",
    validate: "",
    rules: null,
    fields: [{
      name: "enable",
      type: "bool",
      defaultValue: false,
      label: "Enable",
      desc: "Enable SASL authentication",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "mechanism",
      type: "string",
      defaultValue: "PLAIN",
      label: "Mechanism",
      desc: "SASL mechanism: PLAIN, SCRAM-SHA-256, SCRAM-SHA-512",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "username",
      type: "string",
      defaultValue: "",
      label: "Username",
      desc: "SASL authentication username",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "password",
      type: "string",
      defaultValue: "",
      label: "Password",
      desc: "SASL authentication password",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }],
    component: null,
    required: false
  }, {
    name: "tls",
    type: "struct",
    defaultValue: {
      enable: false,
      insecureSkipVerify: false
    },
    label: "TLS",
    desc: "TLS encryption configuration",
    validate: "",
    rules: null,
    fields: [{
      name: "enable",
      type: "bool",
      defaultValue: false,
      label: "Enable",
      desc: "Enable TLS encryption",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "insecureSkipVerify",
      type: "bool",
      defaultValue: false,
      label: "Skip Verify",
      desc: "Skip server certificate verification, disable in production",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    component: null,
    required: false
  }],
  label: "Kafka",
  desc: "Kafka consumer endpoint for subscribing to topics and processing messages",
  icon: "",
  relationTypes: [],
  disabled: false,
  version: "",
  componentKind: "ec",
  router: {
    from: {
      path: {
        name: "path",
        type: "string",
        defaultValue: null,
        label: "Topic",
        desc: "Kafka topic to subscribe, supports multiple topics separated by comma, e.g. topic1,topic2",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: true
      }
    }
  }
},
{
  type: "endpoint/nats",
  category: "endpoint/nats",
  fields: [{
    name: "server",
    type: "string",
    defaultValue: "nats://127.0.0.1:4222",
    label: "Server",
    desc: "NATS server address, format: nats://host:port",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false,
    ref: "primary"
  }, {
    name: "username",
    type: "string",
    defaultValue: "",
    label: "Username",
    desc: "NATS authentication username",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false,
    ref: "shared"
  }, {
    name: "password",
    type: "string",
    defaultValue: "",
    label: "Password",
    desc: "NATS authentication password",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false,
    ref: "shared"
  }, {
    name: "groupId",
    type: "string",
    defaultValue: "",
    label: "Group ID",
    desc: "Queue group ID, uses QueueSubscribe mode for load-balanced delivery when set",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }],
  label: "Nats",
  desc: "NATS client endpoint for subscribing to subjects and processing messages",
  icon: "",
  relationTypes: [],
  disabled: false,
  version: "",
  componentKind: "ec",
  router: {
    from: {
      path: {
        name: "path",
        type: "string",
        defaultValue: null,
        label: "Subject",
        desc: "NATS subject to subscribe, supports wildcards, e.g. orders.*",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: true
      }
    }
  }
},
{
  type: "endpoint/nsq",
  category: "endpoint/nsq",
  fields: [{
    name: "server",
    type: "string",
    defaultValue: "127.0.0.1:4150",
    label: "Server",
    desc: "NSQ server address. Supports nsqd 'host:port' (single or comma-separated multiple) or lookupd 'http://host:port' (comma-separated), e.g. 127.0.0.1:4150 or http://127.0.0.1:4161",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false,
    ref: "primary"
  }, {
    name: "channel",
    type: "string",
    defaultValue: "default",
    label: "Channel",
    desc: "Default channel name, used when AddRouter does not specify one",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "authToken",
    type: "string",
    defaultValue: "",
    label: "Auth Token",
    desc: "NSQ authentication token",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "certFile",
    type: "string",
    defaultValue: "",
    label: "Cert File",
    desc: "TLS certificate file path",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "certKeyFile",
    type: "string",
    defaultValue: "",
    label: "Cert Key File",
    desc: "TLS private key file path",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }],
  label: "Nsq",
  desc: "NSQ consumer endpoint for subscribing to topics and processing messages",
  icon: "",
  relationTypes: [],
  disabled: false,
  version: "",
  componentKind: "ec",
  router: {
    from: {
      path: {
        name: "path",
        type: "string",
        defaultValue: null,
        label: "Topic",
        desc: "NSQ topic to subscribe, e.g. orders",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: true
      }
    }
  }
},
{
  type: "endpoint/pulsar",
  category: "endpoint/pulsar",
  fields: [{
    name: "server",
    type: "string",
    defaultValue: "pulsar://localhost:6650",
    label: "Server",
    desc: "Pulsar server address, format: pulsar://host:port",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false,
    ref: "primary"
  }, {
    name: "subName",
    type: "string",
    defaultValue: "default",
    label: "Subscription Name",
    desc: "Subscription name, used as default when AddRouter does not specify one",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "subType",
    type: "string",
    defaultValue: "Shared",
    label: "Subscription Type",
    desc: "Subscription type: Exclusive, Shared, Failover, KeyShared",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "poolSize",
    type: "int",
    defaultValue: 100,
    label: "Pool Size",
    desc: "Message channel buffer size, default is 100",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "authToken",
    type: "string",
    defaultValue: "",
    label: "Auth Token",
    desc: "Pulsar JWT authentication token",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false,
    ref: "shared"
  }, {
    name: "certFile",
    type: "string",
    defaultValue: "",
    label: "Cert File",
    desc: "TLS certificate file path",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false,
    ref: "shared"
  }, {
    name: "certKeyFile",
    type: "string",
    defaultValue: "",
    label: "Cert Key File",
    desc: "TLS private key file path",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false,
    ref: "shared"
  }],
  label: "Pulsar",
  desc: "Pulsar consumer endpoint for subscribing to topics and processing messages",
  icon: "",
  relationTypes: [],
  disabled: false,
  version: "",
  componentKind: "ec",
  router: {
    from: {
      path: {
        name: "path",
        type: "string",
        defaultValue: null,
        label: "Topic",
        desc: "Pulsar topic to subscribe, e.g. persistent://public/default/orders",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: true
      }
    }
  }
}
];
