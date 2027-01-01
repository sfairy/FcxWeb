// Flow component definitions: iotModbusOpcua group.
export const items: DynamicValue = [
{
  type: "x/modbus",
  category: "github.com/rulego/rulego-components-iot/external/modbus",
  fields: [{
    name: "server",
    type: "string",
    defaultValue: "tcp://127.0.0.1:502",
    label: "Server",
    desc: "Modbus server address, format: tcp://host:port or rtu:///dev/ttyUSB0",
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
    name: "cmd",
    type: "string",
    defaultValue: "ReadCoils",
    label: "Command",
    desc: "Modbus command: ReadCoils, ReadRegisters, WriteCoil, WriteRegister, etc.",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "unitId",
    type: "uint8",
    defaultValue: 1,
    label: "Unit ID",
    desc: "Modbus slave unit ID",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "address",
    type: "string",
    defaultValue: "50",
    label: "Address",
    desc: "",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "quantity",
    type: "string",
    defaultValue: "1",
    label: "Quantity",
    desc: "",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "value",
    type: "string",
    defaultValue: "1",
    label: "Value",
    desc: "",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "regType",
    type: "string",
    defaultValue: "0",
    label: "Register Type",
    desc: "Register type: 0=Holding, 1=Input",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "tcpConfig",
    type: "struct",
    defaultValue: {
      timeout: 5,
      certPath: "",
      keyPath: "",
      caPath: ""
    },
    label: "TCP Config",
    desc: "TCP connection configuration",
    validate: "",
    rules: null,
    fields: [{
      name: "timeout",
      type: "int64",
      defaultValue: 5,
      label: "Timeout",
      desc: "Request timeout in seconds",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "certPath",
      type: "string",
      defaultValue: "",
      label: "Cert Path",
      desc: "TLS client certificate file path",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "keyPath",
      type: "string",
      defaultValue: "",
      label: "Key Path",
      desc: "TLS client private key file path",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "caPath",
      type: "string",
      defaultValue: "",
      label: "CA Path",
      desc: "TLS CA certificate file path",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    component: null,
    required: false
  }, {
    name: "rtuConfig",
    type: "struct",
    defaultValue: {
      speed: 19200,
      dataBits: 8,
      parity: 0,
      stopBits: 2
    },
    label: "RTU Config",
    desc: "RTU serial configuration",
    validate: "",
    rules: null,
    fields: [{
      name: "speed",
      type: "uint",
      defaultValue: 19200,
      label: "Speed",
      desc: "Serial link speed in bps",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "dataBits",
      type: "uint",
      defaultValue: 8,
      label: "Data Bits",
      desc: "Bits per serial character: 5, 6, 7, 8",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "parity",
      type: "uint",
      defaultValue: 0,
      label: "Parity",
      desc: "Parity mode: 0=None, 1=Odd, 2=Even",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "stopBits",
      type: "uint",
      defaultValue: 2,
      label: "Stop Bits",
      desc: "Stop bits: 1, 2",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    component: null,
    required: false
  }, {
    name: "encodingConfig",
    type: "struct",
    defaultValue: {
      endianness: 1,
      wordOrder: 1
    },
    label: "Encoding Config",
    desc: "Data encoding configuration",
    validate: "",
    rules: null,
    fields: [{
      name: "endianness",
      type: "uint",
      defaultValue: 1,
      label: "Endianness",
      desc: "Register endianness: 1=Big Endian, 2=Little Endian",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "wordOrder",
      type: "uint",
      defaultValue: 1,
      label: "Word Order",
      desc: "Word order for 32-bit registers: 1=High Word First, 2=Low Word First",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    component: null,
    required: false
  }],
  label: "ModbusNode",
  desc: "Modbus client for reading/writing registers. Supports TCP and RTU. Routes to Success/Failure",
  icon: "",
  relationTypes: ["Success", "Failure"],
  disabled: false,
  version: "",
  componentKind: "nc"
},
{
  type: "x/opcuaRead",
  category: "github.com/rulego/rulego-components-iot/external/opcua",
  fields: [{
    name: "server",
    type: "string",
    defaultValue: "opc.tcp://127.0.0.1:53530/OPCUA/SimulationServer",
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
  }],
  label: "ReadNode",
  desc: "OPC-UA client for reading node values. Routes to Success/Failure",
  icon: "",
  relationTypes: ["Success", "Failure"],
  disabled: false,
  version: "",
  componentKind: "nc"
},
{
  type: "x/opcuaWrite",
  category: "github.com/rulego/rulego-components-iot/external/opcua",
  fields: [{
    name: "server",
    type: "string",
    defaultValue: "opc.tcp://127.0.0.1:53530/OPCUA/SimulationServer",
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
  }],
  label: "WriteNode",
  desc: "OPC-UA client for writing node values. Routes to Success/Failure",
  icon: "",
  relationTypes: ["Success", "Failure"],
  disabled: false,
  version: "",
  componentKind: "nc"
}
];
