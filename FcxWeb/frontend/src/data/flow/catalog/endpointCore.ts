// Flow component definitions: endpointCore group.
export const items: DynamicValue = [
{
  type: "endpoint/http",
  category: "endpoint",
  fields: [{
    name: "server",
    type: "string",
    defaultValue: ":6333",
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
    defaultValue: false,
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
    defaultValue: 10,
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
    defaultValue: 10,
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
    defaultValue: 60,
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
  label: "Rest",
  desc: "HTTP/REST server endpoint for receiving and processing HTTP requests",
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
        desc: "HTTP route path pattern; supports {param} (e.g. /api/device/{deviceId}) and *filepath catch-all. HTTP method is set via router params, not here",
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
  type: "endpoint/mcpServer",
  category: "endpoint",
  fields: [{
    name: "server",
    type: "string",
    defaultValue: ":6334",
    label: "Server Address",
    desc: "Address to listen on, e.g. :8080",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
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
  }, {
    name: "allowCors",
    type: "bool",
    defaultValue: false,
    label: "Allow CORS",
    desc: "Enable Cross-Origin Resource Sharing",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "name",
    type: "string",
    defaultValue: "",
    label: "Server Name",
    desc: "MCP server name. Defaults to RuleChain name",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "version",
    type: "string",
    defaultValue: "",
    label: "Server Version",
    desc: "MCP server version. Defaults to RuleChain version",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "basePath",
    type: "string",
    defaultValue: "",
    label: "Base Path",
    desc: "Root path for MCP endpoints. Defaults to /api/v1/rules/{ruleChain.id}/mcp",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }],
  label: "McpServer",
  desc: "Expose RuleChains as MCP tools via SSE transport. Supports dynamic tool registration, route targeting and CORS",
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
        desc: "HTTP route path pattern; supports {param} (e.g. /api/device/{deviceId}) and *filepath catch-all. HTTP method is set via router params, not here",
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
  type: "endpoint/mqtt",
  category: "endpoint",
  fields: [{
    name: "server",
    type: "string",
    defaultValue: "127.0.0.1:1883",
    label: "Server",
    desc: "MQTT broker address, format host:port, e.g. 127.0.0.1:1883",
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
    desc: "MQTT authentication username",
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
    desc: "MQTT authentication password",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false,
    ref: "shared"
  }, {
    name: "maxReconnectInterval",
    type: "Duration",
    defaultValue: 0,
    label: "Max Reconnect Interval",
    desc: "Max reconnection interval, e.g. 10s, 1m",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "qos",
    type: "uint8",
    defaultValue: 0,
    label: "QoS",
    desc: "QoS level: 0(at most once), 1(at least once), 2(exactly once)",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "cleanSession",
    type: "bool",
    defaultValue: false,
    label: "Clean Session",
    desc: "Whether to clear previous session state",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "clientId",
    type: "string",
    defaultValue: "",
    label: "Client ID",
    desc: "MQTT client unique identifier, default is random",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "caFile",
    type: "string",
    defaultValue: "",
    label: "CA File",
    desc: "CA certificate file path for TLS",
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
    desc: "TLS client certificate file path",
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
    desc: "TLS client private key file path",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false,
    ref: "shared"
  }],
  label: "Mqtt",
  desc: "MQTT client endpoint: connects to an MQTT broker, subscribes to topics (supports + / # wildcards), and processes each incoming message",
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
        desc: "MQTT topic filter to subscribe; supports wildcards + (single level, e.g. sensors/+/temp) and # (multi level, e.g. sensors/#), e.g. devices/msg",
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
  type: "endpoint/mysql_cdc",
  category: "endpoint",
  fields: [{
    name: "server",
    type: "string",
    defaultValue: "127.0.0.1:3306",
    label: "Server",
    desc: "MySQL server address, format: host:port",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "user",
    type: "string",
    defaultValue: "root",
    label: "Username",
    desc: "MySQL authentication username",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "password",
    type: "string",
    defaultValue: "",
    label: "Password",
    desc: "MySQL authentication password",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "fromOldest",
    type: "bool",
    defaultValue: false,
    label: "From Oldest",
    desc: "Sync from oldest binlog, otherwise sync from latest position",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "dbs",
    type: "array",
    defaultValue: null,
    label: "Databases",
    desc: "Database names to watch, empty means all databases",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "includeTables",
    type: "array",
    defaultValue: null,
    label: "Include Tables",
    desc: "Table regex patterns to include, e.g. mydb\\.users, test.*",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "excludeTables",
    type: "array",
    defaultValue: null,
    label: "Exclude Tables",
    desc: "Table regex patterns to exclude, e.g. mysql\\..*",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "executionPath",
    type: "string",
    defaultValue: "mysqldump",
    label: "Execution Path",
    desc: "mysqldump execution path, e.g. mysqldump or /usr/bin/mysqldump",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "charset",
    type: "string",
    defaultValue: "utf8",
    label: "Charset",
    desc: "Connection charset, default utf8",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "flavor",
    type: "string",
    defaultValue: "mysql",
    label: "Flavor",
    desc: "Database flavor: mysql or mariadb",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "heartbeat",
    type: "int",
    defaultValue: 60,
    label: "Heartbeat",
    desc: "Heartbeat interval in seconds",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "readTimeout",
    type: "int",
    defaultValue: 90,
    label: "Read Timeout",
    desc: "Read timeout in seconds",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "limit",
    type: "int",
    defaultValue: 0,
    label: "Limit",
    desc: "Max rows per event, 0 means no limit",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }],
  label: "MySqlCDC",
  desc: "MySQL CDC endpoint for capturing database changes via binlog replication",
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
        label: "Table Pattern",
        desc: "MySQL table identifier to watch, e.g. mydb.users or regex pattern ^mydb\\..*, use * for all tables",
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
  type: "endpoint/net",
  category: "endpoint",
  fields: [{
    name: "protocol",
    type: "string",
    defaultValue: "tcp",
    label: "Protocol",
    desc: "Network protocol: tcp, udp, ip4:1, ip6:ipv6-icmp, ip6:58, unix, unixgram. Default: tcp",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "server",
    type: "string",
    defaultValue: ":6335",
    label: "Server Address",
    desc: "Listen address, format host:port or :port, e.g. 0.0.0.0:6335 or :6335",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "readTimeout",
    type: "int",
    defaultValue: 60,
    label: "Read Timeout",
    desc: "Read timeout in seconds, 0 for no timeout",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "encode",
    type: "string",
    defaultValue: "none",
    label: "Encode",
    desc: "Data encoding: hex (hex string), base64 (base64 string).",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "packetMode",
    type: "string",
    defaultValue: "line",
    label: "Packet Mode",
    desc: "Packet splitting mode: line, fixed, delimiter, length_prefix_le, length_prefix_be, length_prefix_le_inc, length_prefix_be_inc",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "packetSize",
    type: "int",
    defaultValue: 2,
    label: "Packet Size",
    desc: "Packet size configuration (meaning varies by PacketMode)",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "delimiter",
    type: "string",
    defaultValue: "",
    label: "Delimiter",
    desc: "Custom delimiter byte sequence (supports hex format like 0x0A for \\n)",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "maxPacketSize",
    type: "int",
    defaultValue: 65536,
    label: "Max Packet Size",
    desc: "Maximum packet size to prevent malicious packets, default 64KB",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }],
  label: "Net",
  desc: "TCP/UDP network server endpoint for receiving and processing network data",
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
        label: "Route Pattern",
        desc: "Regex applied to incoming data to select a router; empty / * / .* matches all (recommended: single default router)",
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
  type: "endpoint/net_client",
  category: "endpoint",
  fields: [{
    name: "protocol",
    type: "string",
    defaultValue: "tcp",
    label: "Protocol",
    desc: "Network protocol: tcp, tcp4, tcp6, udp, udp4, udp6, unix, unixpacket. Default: tcp",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "server",
    type: "string",
    defaultValue: "",
    label: "Server Address",
    desc: "Remote server address, format: host:port",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "connectTimeout",
    type: "int",
    defaultValue: 5,
    label: "Connect Timeout",
    desc: "Connection timeout in seconds, default 5",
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
    desc: "Read timeout in seconds, 0 means no timeout",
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
    desc: "Reconnection interval in seconds, default 5, 0 means no reconnect",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "encode",
    type: "string",
    defaultValue: "none",
    label: "Encode",
    desc: "Data encoding: hex (hex string), base64 (base64 string), other (default binary)",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "packetMode",
    type: "string",
    defaultValue: "line",
    label: "Packet Mode",
    desc: "Packet splitting mode: line, fixed, delimiter, length_prefix_le, length_prefix_be, length_prefix_le_inc, length_prefix_be_inc",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "packetSize",
    type: "int",
    defaultValue: 2,
    label: "Packet Size",
    desc: "Packet size configuration (meaning varies by PacketMode)",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "delimiter",
    type: "string",
    defaultValue: "",
    label: "Delimiter",
    desc: "Custom delimiter, only effective when PacketMode is delimiter. Supports hex format like 0x0D0A",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "maxPacketSize",
    type: "int",
    defaultValue: 65536,
    label: "Max Packet Size",
    desc: "Maximum packet size to prevent malicious packets, default 64KB",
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
    desc: "Heartbeat packet content. Supports hex format like 0x0D0A. Default: ping\\n",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }],
  label: "NetClient",
  desc: "TCP/UDP network client endpoint for connecting to remote servers",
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
        label: "Route Pattern",
        desc: "Regex applied to incoming data to select a router; empty / * / .* matches all (recommended: single default router)",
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
  type: "endpoint/opcua",
  category: "endpoint",
  fields: [{
    name: "server",
    type: "string",
    defaultValue: "opc.tcp://localhost:4840",
    label: "Server",
    desc: "OPC UA server endpoint, format: opc.tcp://host:port",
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
    name: "policy",
    type: "string",
    defaultValue: "None",
    label: "Security Policy",
    desc: "Security policy: None, Basic128Rsa15, Basic256, Basic256Sha256",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "mode",
    type: "string",
    defaultValue: "none",
    label: "Security Mode",
    desc: "Security mode: None, Sign, SignAndEncrypt",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "auth",
    type: "string",
    defaultValue: "anonymous",
    label: "Auth Mode",
    desc: "Authentication mode: Anonymous, UserName, Certificate",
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
    desc: "Authentication username",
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
    desc: "Authentication password",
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
    desc: "Client certificate file path",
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
    desc: "Client private key file path",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false,
    ref: "shared"
  }, {
    name: "interval",
    type: "string",
    defaultValue: "@every 1m",
    label: "Interval",
    desc: "Read interval, supports cron expression, e.g. @every 1m",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "nodeIds",
    type: "array",
    defaultValue: null,
    label: "Node IDs",
    desc: "OPC UA node IDs to read, e.g. ns=2;s=Channel1.Device1.Tag1",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }],
  label: "OpcUa",
  desc: "OPC-UA endpoint for subscribing to node changes and receiving real-time data updates",
  icon: "",
  relationTypes: [],
  disabled: false,
  version: "",
  componentKind: "ec",
  router: {
    hide: true
  }
}
];
