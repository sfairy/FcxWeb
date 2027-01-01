// Flow component definitions: externalCore group.
export const items: DynamicValue = [
{
  type: "cacheDelete",
  category: "external",
  fields: [{
    name: "keys",
    type: "array",
    defaultValue: [{
      level: "chain",
      key: "key1"
    }],
    label: "Keys",
    desc: "Cache keys to delete",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }],
  label: "CacheDeleteNode",
  desc: "Delete data from chain/global cache. Supports exact keys and wildcard prefix deletion (*). Routes to Success/Failure",
  icon: "",
  relationTypes: ["Success", "Failure"],
  disabled: false,
  version: "",
  componentKind: "nc"
},
{
  type: "cacheGet",
  category: "external",
  fields: [{
    name: "keys",
    type: "array",
    defaultValue: [{
      level: "chain",
      key: "key1"
    }],
    label: "Keys",
    desc: "Cache keys to query",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "outputMode",
    type: "int",
    defaultValue: 2,
    label: "Output Mode",
    desc: "0=merge to metadata, 1=replace msg",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "whenKeyNotFound",
    type: "string",
    defaultValue: "",
    label: "When Not Found",
    desc: "Behavior when key not found: ignore, error, default(return empty)",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }],
  label: "CacheGetNode",
  desc: "Retrieve data from chain/global cache. Supports wildcard keys (*), variable substitution. outputMode: 0=metadata, 1=merge to msg, 2=replace msg. Routes to Success/Failure",
  icon: "",
  relationTypes: ["Success", "Failure"],
  disabled: false,
  version: "",
  componentKind: "nc"
},
{
  type: "cacheSet",
  category: "external",
  fields: [{
    name: "items",
    type: "array",
    defaultValue: [{
      level: "chain",
      key: "key1",
      value: "value1",
      ttl: "1h"
    }],
    label: "Items",
    desc: "Cache items to set",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }],
  label: "CacheSetNode",
  desc: "Store data in chain/global cache with TTL. Keys and values support ${metadata.key} and ${msg.key} substitution. TTL format: 1h, 30m, 10s. Routes to Success/Failure",
  icon: "",
  relationTypes: ["Success", "Failure"],
  disabled: false,
  version: "",
  componentKind: "nc"
},
{
  type: "dbClient",
  category: "external",
  fields: [{
    name: "driverName",
    type: "string",
    defaultValue: "mysql",
    label: "Driver",
    desc: "Database driver, e.g. mysql, postgres, sqlite3",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false,
    ref: "shared"
  }, {
    name: "dsn",
    type: "string",
    defaultValue: "root:root@tcp(127.0.0.1:3306)/test",
    label: "DSN",
    desc: "Database connection string, e.g. user:password@tcp(host:port)/dbname",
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
    name: "poolSize",
    type: "int",
    defaultValue: 0,
    label: "Pool Size",
    desc: "Database connection pool size",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false,
    ref: "shared"
  }, {
    name: "opType",
    type: "string",
    defaultValue: "",
    label: "Op Type",
    desc: "Operation type: SELECT, INSERT, UPDATE, DELETE",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "sql",
    type: "string",
    defaultValue: "select * from test",
    label: "SQL",
    desc: "SQL statement, supports ${metadata.key} and ${msg.key} substitution",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "params",
    type: "array",
    defaultValue: null,
    label: "Params",
    desc: "SQL parameter list, supports ${metadata.key} substitution",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "getOne",
    type: "bool",
    defaultValue: false,
    label: "Get One",
    desc: "true=return only first record, false=return all records",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }],
  label: "DbClientNode",
  desc: "Database client for SQL databases (MySQL, PostgreSQL, etc.). opType auto-detected or manual. params support ${metadata.key} and ${msg.key}. IN clause expands slices. Routes to Success/Failure",
  icon: "",
  relationTypes: ["Success", "Failure"],
  disabled: false,
  version: "",
  componentKind: "nc"
},
{
  type: "mqttClient",
  category: "external",
  fields: [{
    name: "server",
    type: "string",
    defaultValue: "127.0.0.1:1883",
    label: "Server",
    desc: "MQTT server address, format: tcp://host:port",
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
    name: "topic",
    type: "string",
    defaultValue: "/device/msg",
    label: "Topic",
    desc: "Publish topic, supports ${metadata.key} and ${msg.key} substitution",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "maxReconnectInterval",
    type: "int",
    defaultValue: 60,
    label: "Max Reconnect Interval (ms)",
    desc: "Max reconnection interval in milliseconds",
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
    desc: "Quality of Service level: 0(at most once), 1(at least once), 2(exactly once)",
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
    desc: "MQTT client unique identifier",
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
    desc: "CA certificate file path",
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
  label: "MqttClientNode",
  desc: "MQTT client for publishing messages to MQTT brokers. Topic supports ${metadata.key} and ${msg.key} substitution. QoS 0/1/2. Auto-reconnection. Routes to Success/Failure",
  icon: "",
  relationTypes: ["Success", "Failure"],
  disabled: false,
  version: "",
  componentKind: "nc"
},
{
  type: "net",
  category: "external",
  fields: [{
    name: "protocol",
    type: "string",
    defaultValue: "tcp",
    label: "Protocol",
    desc: "Network protocol: tcp, udp, default is tcp",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "server",
    type: "string",
    defaultValue: "",
    label: "Server",
    desc: "Server address, format: host:port",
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
    name: "connectTimeout",
    type: "int",
    defaultValue: 60,
    label: "Connect Timeout (s)",
    desc: "Connection timeout in seconds",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "heartbeatInterval",
    type: "int",
    defaultValue: 60,
    label: "Heartbeat Interval (s)",
    desc: "Heartbeat interval in seconds",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }],
  label: "NetNode",
  desc: "Network protocol communication (TCP, UDP, Unix sockets etc.) with heartbeat and auto-reconnection. Binary data sent raw, text/JSON appends newline. Routes to Success/Failure",
  icon: "",
  relationTypes: ["Success", "Failure"],
  disabled: false,
  version: "",
  componentKind: "nc"
},
{
  type: "restApiCall",
  category: "external",
  fields: [{
    name: "restEndpointUrlPattern",
    type: "string",
    defaultValue: "",
    label: "Request URL",
    desc: "HTTP request URL, supports ${msg.xxx}, ${metadata.xxx}, ${global.xxx} variable substitution",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "requestMethod",
    type: "string",
    defaultValue: "POST",
    label: "Request Method",
    desc: "HTTP method: GET/POST/PUT/DELETE/PATCH, default POST",
    validate: "",
    rules: null,
    fields: null,
    component: {
      options: [{
        label: "GET",
        value: "GET"
      }, {
        label: "POST",
        value: "POST"
      }, {
        label: "PUT",
        value: "PUT"
      }, {
        label: "DELETE",
        value: "DELETE"
      }, {
        label: "PATCH",
        value: "PATCH"
      }],
      type: "select"
    },
    required: false
  }, {
    name: "withoutRequestBody",
    type: "bool",
    defaultValue: false,
    label: "No Request Body",
    desc: "Set to true to skip sending request body",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "headers",
    type: "map",
    defaultValue: {
      "Content-Type": "application/json"
    },
    label: "Headers",
    desc: "HTTP header key-value pairs, e.g. {\"Content-Type\":\"application/json\",\"Authorization\":\"Bearer ${global.token}\"}",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "body",
    type: "string",
    defaultValue: "",
    label: "Body",
    desc: "Custom request body template, supports ${msg.xxx} variables. Defaults to msg JSON when empty",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "readTimeoutMs",
    type: "int",
    defaultValue: 2000,
    label: "Timeout (ms)",
    desc: "Request timeout in milliseconds, default 2000",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "insecureSkipVerify",
    type: "bool",
    defaultValue: true,
    label: "Skip TLS Verify",
    desc: "Set to true to skip HTTPS certificate verification",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "maxParallelRequestsCount",
    type: "int",
    defaultValue: 200,
    label: "Max Parallel Requests",
    desc: "Connection pool size, default 200, 0 for unlimited",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "enableProxy",
    type: "bool",
    defaultValue: false,
    label: "Enable Proxy",
    desc: "Whether to enable proxy",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "useSystemProxyProperties",
    type: "bool",
    defaultValue: false,
    label: "Use System Proxy",
    desc: "Use system environment variable proxy settings",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "proxyScheme",
    type: "string",
    defaultValue: "",
    label: "Proxy Scheme",
    desc: "Proxy protocol: http/https/socks5",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "proxyHost",
    type: "string",
    defaultValue: "",
    label: "Proxy Host",
    desc: "Proxy server address",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "proxyPort",
    type: "int",
    defaultValue: 0,
    label: "Proxy Port",
    desc: "Proxy server port",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "proxyUser",
    type: "string",
    defaultValue: "",
    label: "Proxy Username",
    desc: "Proxy authentication username",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "proxyPassword",
    type: "string",
    defaultValue: "",
    label: "Proxy Password",
    desc: "Proxy authentication password",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }],
  label: "RestApiCallNode",
  desc: "Send HTTP requests to external APIs. Body defaults to msg JSON, response written back to msg. Supports ${msg.xxx}, ${metadata.xxx}, ${global.xxx} substitution. Routes to Success/Failure",
  icon: "",
  relationTypes: ["Success", "Failure"],
  disabled: false,
  version: "",
  componentKind: "nc"
},
{
  type: "sendEmail",
  category: "external",
  fields: [{
    name: "smtpHost",
    type: "string",
    defaultValue: "",
    label: "SMTP Host",
    desc: "SMTP server address",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "smtpPort",
    type: "int",
    defaultValue: 0,
    label: "SMTP Port",
    desc: "SMTP server port, default 25",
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
    desc: "SMTP authentication username",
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
    desc: "SMTP authentication password",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "enableTls",
    type: "bool",
    defaultValue: false,
    label: "Enable TLS",
    desc: "Enable TLS encryption",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "email",
    type: "struct",
    defaultValue: {
      from: "",
      to: "",
      cc: "",
      bcc: "",
      subject: "",
      body: ""
    },
    label: "Email",
    desc: "Email content configuration",
    validate: "",
    rules: null,
    fields: [{
      name: "from",
      type: "string",
      defaultValue: "",
      label: "From",
      desc: "Sender email address",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "to",
      type: "string",
      defaultValue: "",
      label: "To",
      desc: "Recipient email addresses, comma-separated for multiple",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "cc",
      type: "string",
      defaultValue: "",
      label: "CC",
      desc: "CC email addresses, comma-separated for multiple",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "bcc",
      type: "string",
      defaultValue: "",
      label: "BCC",
      desc: "BCC email addresses, comma-separated for multiple",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "subject",
      type: "string",
      defaultValue: "",
      label: "Subject",
      desc: "Email subject, supports ${metadata.key} and ${msg.key} substitution",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "body",
      type: "string",
      defaultValue: "",
      label: "Body",
      desc: "Email body content, supports ${metadata.key} and ${msg.key} substitution",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }],
    component: null,
    required: false
  }, {
    name: "connectTimeout",
    type: "int",
    defaultValue: 10,
    label: "Connect Timeout (s)",
    desc: "SMTP connection timeout in seconds",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }],
  label: "SendEmailNode",
  desc: "Send email via SMTP with TLS support. Subject and body support ${metadata.key} and ${msg.key} substitution. Multiple recipients via comma separation. Routes to Success/Failure",
  icon: "",
  relationTypes: ["Success", "Failure"],
  disabled: false,
  version: "",
  componentKind: "nc"
},
{
  type: "ssh",
  category: "external",
  fields: [{
    name: "host",
    type: "string",
    defaultValue: "127.0.0.1",
    label: "Host",
    desc: "SSH server host address",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "port",
    type: "int",
    defaultValue: 22,
    label: "Port",
    desc: "SSH server port, default 22",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "username",
    type: "string",
    defaultValue: "root",
    label: "Username",
    desc: "SSH login username",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "password",
    type: "string",
    defaultValue: "password",
    label: "Password",
    desc: "SSH login password",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "cmd",
    type: "string",
    defaultValue: "",
    label: "Command",
    desc: "Shell command to execute. Supports ${metadata.key} and ${msg.key} substitution",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }],
  label: "SshNode",
  desc: "SSH remote command execution. Connects to remote host and executes shell commands. cmd supports ${metadata.key} and ${msg.key} substitution. Routes to Success/Failure",
  icon: "",
  relationTypes: ["Success", "Failure"],
  disabled: false,
  version: "",
  componentKind: "nc"
}
];
