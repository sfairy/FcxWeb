<template>
<div>
  <a-layout id="components-layout-demo-side" style="height: 100%">
    <a-drawer :title="isDevice?$t(&quot;monitor.AddDevice&quot;):$t(&quot;monitor.AddZone&quot;)" width="720" :visible="visible" :body-style="{paddingBottom:&quot;80px&quot;}" :after-visible-change="afterVisibleChange" @close="onClose">
      <template v-if="isDevice">
        <a-form :form="form" layout="vertical">
          <a-row gutter="16">
            <a-col span="12">
              <a-form-item :label="$t(&quot;device.deviceName&quot;)">
                <a-input v-decorator="[&quot;name&quot;,{rules:[{required:true,validator:isValidateTxtNonSpec,message:$t(&quot;device.deviceNameVal&quot;)}]}]">
                </a-input>
              </a-form-item>
            </a-col>
            <a-col span="12">
              <a-form-item :label="$t(&quot;monitor.DeviceType&quot;)">
                <a-select :disabled="edit" v-decorator="[&quot;DeviceType&quot;,{rules:[{required:true,message:$t(&quot;monitor.DeviceType&quot;)}]}]" @change="changeDeviceType">
                  <template v-for="(event1155, event1156) in supportDeviceList">
                    <template v-if="540!==event1155.type">
                      <a-select-option :key="event1156" :value="event1155.type">
                        {{ " "+$t(event1155.name)+" " }}</a-select-option>
                      </template>
                      <template v-else>
                      </template>
                    </template>
                  </a-select>
                </a-form-item>
              </a-col>
            </a-row>
            <a-row gutter="16">
              <a-col span="12">
                <a-form-item :label="$t(&quot;device.deviceModelName&quot;)">
                  <a-select :disabled="edit||540==DeviceType" v-decorator="[&quot;model&quot;,{rules:[{required:540!=DeviceType,message:$t(&quot;device.deviceModelName&quot;)}]}]" @select="changeModelType">
                  </a-select>
                </a-form-item>
              </a-col>
              <a-col span="12" style="display: none">
                <a-form-item :label="$t(&quot;device.deviceConfigurationModelName&quot;)">
                  <a-select :disabled="edit" v-decorator="[&quot;configurationModel&quot;,{rules:[{required:false,message:$t(&quot;device.deviceConfigurationModelName&quot;)}]}]" @select="GetDisplayPage">
                  </a-select>
                </a-form-item>
              </a-col>
              <a-col span="12" style="display: none">
                <a-form-item :label="$t(&quot;device.deviceConfigurationPageName&quot;)">
                  <a-select :disabled="edit" v-decorator="[&quot;configurationPageUUID&quot;,{rules:[{required:false,message:$t(&quot;device.deviceConfigurationPageName&quot;)}]}]">
                  </a-select>
                </a-form-item>
              </a-col>
              <template v-if="1==DeviceType">
                <div>
                  <a-col span="12">
                    <a-form-item :label="$t(&quot;device.deviceAgent&quot;)">
                      <a-input v-decorator="[&quot;agentIpaddress&quot;,{rules:[{required:true,message:$t(&quot;device.deviceAgentEnd&quot;)}]}]" style="width: 100%">
                      </a-input>
                    </a-form-item>
                  </a-col>
                </div>
              </template>
              <template v-else>
              </template>
              <template v-if="2==DeviceType">
                <a-col span="12">
                  <template v-if="&quot;TCPServer&quot;==modbusConnectType">
                    <a-form-item>
                      <span slot="label">
                        {{ " "+$t("device.RegisterPack")+"\xA0 "+$t("device.RegisterPackByte")+"\xA0 " }}
                        <span style="cursor: pointer" @click="(event1171) => (copyFn(RegisterPackByte))">
                          {{ RegisterPackByte }}</span>
                        </span>
                        <a-input-number v-decorator="[&quot;RegisterPack&quot;,{rules:[{required:true,message:$t(&quot;device.RegisterPack&quot;)}]}]" style="width: 100%" @change="(event1173) => (RegisterPack(event1173,0))">
                        </a-input-number>
                      </a-form-item>
                    </template>
                    <template v-else>
                    </template>
                  </a-col>
                </template>
                <template v-else>
                </template>
                <template v-if="&quot;TCPClient&quot;==modbusConnectType">
                  <div>
                    <template v-if="2==DeviceType">
                      <a-col span="12">
                        <a-form-item :label="$t(&quot;dataModel.modbusModel.IpAddress&quot;)">
                          <a-input autocomplete="autocomplete" v-decorator="[&quot;IPAddress&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.IpAddress&quot;),whitespace:true}]}]">
                          </a-input>
                        </a-form-item>
                      </a-col>
                    </template>
                    <template v-else>
                    </template>
                    <template v-if="2==DeviceType">
                      <a-col span="12">
                        <a-form-item :label="$t(&quot;dataModel.modbusModel.Port&quot;)">
                          <a-input autocomplete="autocomplete" v-decorator="[&quot;Port&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.Port&quot;),whitespace:true}]}]">
                          </a-input>
                        </a-form-item>
                      </a-col>
                    </template>
                    <template v-else>
                    </template>
                  </div>
                </template>
                <template v-else>
                </template>
                <template v-if="2==DeviceType">
                  <a-col span="12">
                    <a-form-item :label="$t(&quot;device.DeviceAddress&quot;)">
                      <a-input v-decorator="[&quot;DeviceAddress&quot;,{rules:[{required:true,message:$t(&quot;device.DeviceAddress&quot;)}]}]" style="width: 100%">
                      </a-input>
                    </a-form-item>
                  </a-col>
                </template>
                <template v-else>
                </template>
                <template v-if="2==DeviceType">
                  <a-col span="12">
                    <a-form-item :label="$t(&quot;device.packTime&quot;)">
                      <a-input v-decorator="[&quot;packTime&quot;,{rules:[{required:true,message:$t(&quot;device.packTime&quot;)}]}]" style="width: 100%">
                      </a-input>
                    </a-form-item>
                  </a-col>
                </template>
                <template v-else>
                </template>
                <template v-if="3==DeviceType">
                  <a-col span="12">
                    <a-form-item :label="$t(&quot;device.OPCUAEndPoint&quot;)">
                      <a-input v-decorator="[&quot;OPCUAEndPoint&quot;,{rules:[{required:true,message:$t(&quot;device.OPCUAEndPoint&quot;),whitespace:true}]}]">
                      </a-input>
                    </a-form-item>
                  </a-col>
                </template>
                <template v-else>
                </template>
                <template v-if="15==DeviceType">
                  <div>
                    <a-col span="12">
                      <a-form-item :label="$t(&quot;dataModel.SimS7Model.IPAddress&quot;)">
                        <a-input v-decorator="[&quot;IPAddress&quot;,{rules:[{required:true,message:$t(&quot;dataModel.SimS7Model.Slot&quot;),whitespace:true}]}]">
                        </a-input>
                      </a-form-item>
                    </a-col>
                    <a-col span="12">
                      <a-form-item :label="$t(&quot;dataModel.SimS7Model.Slot&quot;)">
                        <a-input type="number" min="0" v-decorator="[&quot;Slot&quot;,{rules:[{required:true,message:$t(&quot;dataModel.SimS7Model.Slot&quot;),whitespace:true}]}]">
                        </a-input>
                      </a-form-item>
                    </a-col>
                    <a-col span="12">
                      <a-form-item :label="$t(&quot;dataModel.SimS7Model.Rack&quot;)">
                        <a-input type="number" min="0" v-decorator="[&quot;Rack&quot;,{rules:[{required:true,message:$t(&quot;dataModel.SimS7Model.Rack&quot;),whitespace:true}]}]">
                        </a-input>
                      </a-form-item>
                    </a-col>
                    <a-col span="12">
                      <a-form-item :label="$t(&quot;device.packTime&quot;)">
                        <a-input v-decorator="[&quot;packTime&quot;,{rules:[{required:true,message:$t(&quot;device.packTime&quot;)}]}]" style="width: 100%">
                        </a-input>
                      </a-form-item>
                    </a-col>
                  </div>
                </template>
                <template v-else>
                </template>
                <template v-if="25==DeviceType">
                  <a-col span="12">
                    <a-form-item :label="$t(&quot;fins.transport&quot;)">
                      <a-select v-decorator="[&quot;FinsTransport&quot;,{initialValue:&quot;udp&quot;}]" @change="(event1175) => (changeFinsTransport(event1175,false))">
                        <a-select-option value="udp">
                          UDP</a-select-option>
                          <a-select-option value="tcp">
                            TCP</a-select-option>
                          </a-select>
                        </a-form-item>
                      </a-col>
                    </template>
                    <template v-else>
                    </template>
                    <template v-if="25==DeviceType">
                      <a-col span="24">
                        <a-row gutter="16">
                          <a-col span="8">
                            <a-form-item :label="$t(&quot;fins.ip&quot;)">
                              <a-input v-decorator="[&quot;FinsIP&quot;,{rules:[{required:true,whitespace:true,message:$t(&quot;fins.required&quot;)},{validator:validateFinsAddress}]}]">
                              </a-input>
                            </a-form-item>
                          </a-col>
                          <a-col span="8">
                            <a-form-item :label="$t(&quot;fins.port&quot;)">
                              <a-input-number min="1" max="65535" v-decorator="[&quot;FinsPort&quot;,{initialValue:9600,rules:[{required:true,message:$t(&quot;fins.required&quot;)}]}]" style="width: 100%">
                              </a-input-number>
                            </a-form-item>
                          </a-col>
                          <a-col span="8">
                            <a-form-item :label="$t(&quot;fins.timeout&quot;)">
                              <a-input-number min="100" max="60000" v-decorator="[&quot;FinsTimeout&quot;,{initialValue:1000,rules:[{required:true}]}]" style="width: 100%">
                              </a-input-number>
                            </a-form-item>
                          </a-col>
                          <a-col span="12">
                            <a-form-item :label="$t(&quot;fins.retry&quot;)">
                              <a-input-number min="0" max="10" v-decorator="[&quot;FinsRetry&quot;,{initialValue:2,rules:[{required:true}]}]" style="width: 100%">
                              </a-input-number>
                            </a-form-item>
                          </a-col>
                          <a-col span="12">
                            <a-form-item :label="$t(&quot;fins.plcSeries&quot;)">
                              <a-select v-decorator="[&quot;FinsPLCSeries&quot;,{initialValue:&quot;Other&quot;}]" @change="(event1177) => (changeFinsPLCSeries(event1177,false))">
                                <a-select-option value="Other">
                                  {{ $t("fins.genericSeries") }}</a-select-option>
                                  <a-select-option value="CP1">
                                    CP1</a-select-option>
                                  </a-select>
                                </a-form-item>
                              </a-col>
                              <a-col span="12">
                                <a-form-item :label="$t(&quot;fins.maxReadWords&quot;)">
                                  <a-input-number min="1" :max="&quot;CP1&quot;===finsPLCSeries?499:999" v-decorator="[&quot;FinsMaxReadWords&quot;,{initialValue:999,rules:[{required:true}]}]" style="width: 100%">
                                  </a-input-number>
                                </a-form-item>
                              </a-col>
                              <a-col span="12">
                                <a-form-item :label="$t(&quot;fins.maxWriteWords&quot;)">
                                  <a-input-number min="1" :max="&quot;CP1&quot;===finsPLCSeries?496:996" v-decorator="[&quot;FinsMaxWriteWords&quot;,{initialValue:996,rules:[{required:true}]}]" style="width: 100%">
                                  </a-input-number>
                                </a-form-item>
                              </a-col>
                            </a-row>
                          </a-col>
                        </template>
                        <template v-else>
                        </template>
                        <template v-if="520==DeviceType">
                          <a-col span="12">
                            <a-form-item :label="$t(&quot;ethernetip.ip&quot;)">
                              <a-input v-decorator="[&quot;EthernetIPIP&quot;,{rules:[{required:true,whitespace:true,message:$t(&quot;ethernetip.required&quot;)},{validator:validateEthernetIPAddress}]}]">
                              </a-input>
                            </a-form-item>
                          </a-col>
                        </template>
                        <template v-else>
                        </template>
                        <template v-if="520==DeviceType">
                          <a-col span="12">
                            <a-form-item :label="$t(&quot;ethernetip.port&quot;)">
                              <a-input-number min="1" max="65535" v-decorator="[&quot;EthernetIPPort&quot;,{initialValue:44818,rules:[{required:true}]}]" style="width: 100%">
                              </a-input-number>
                            </a-form-item>
                          </a-col>
                        </template>
                        <template v-else>
                        </template>
                        <template v-if="520==DeviceType">
                          <a-col span="12">
                            <a-form-item :label="$t(&quot;ethernetip.slot&quot;)">
                              <a-input-number min="0" max="255" v-decorator="[&quot;EthernetIPSlot&quot;,{initialValue:0,rules:[{required:true}]}]" style="width: 100%">
                              </a-input-number>
                            </a-form-item>
                          </a-col>
                        </template>
                        <template v-else>
                        </template>
                        <template v-if="520==DeviceType">
                          <a-col span="12">
                            <a-form-item :label="$t(&quot;ethernetip.timeout&quot;)">
                              <a-input-number min="100" max="60000" v-decorator="[&quot;EthernetIPTimeout&quot;,{initialValue:1000,rules:[{required:true}]}]" style="width: 100%">
                              </a-input-number>
                            </a-form-item>
                          </a-col>
                        </template>
                        <template v-else>
                        </template>
                        <template v-if="530==DeviceType">
                          <a-col span="12">
                            <a-form-item :label="$t(&quot;comli.transport&quot;)">
                              <a-select v-decorator="[&quot;COMLITransport&quot;,{initialValue:&quot;serial&quot;}]" @change="(event1179) => { comliTransport=event1179; }">
                                <a-select-option value="serial">
                                  {{ $t("comli.serial") }}</a-select-option>
                                  <a-select-option value="tcp">
                                    TCP</a-select-option>
                                  </a-select>
                                </a-form-item>
                              </a-col>
                            </template>
                            <template v-else>
                            </template>
                            <template v-if="530==DeviceType">
                              <a-col span="12">
                                <a-form-item :label="$t(&quot;comli.station&quot;)">
                                  <a-input-number min="1" max="247" v-decorator="[&quot;COMLIStation&quot;,{initialValue:1,rules:[{required:true}]}]" style="width: 100%">
                                  </a-input-number>
                                </a-form-item>
                              </a-col>
                            </template>
                            <template v-else>
                            </template>
                            <template v-if="530==DeviceType">
                              <a-col span="12">
                                <a-form-item :label="$t(&quot;comli.probeArea&quot;)">
                                  <a-select v-decorator="[&quot;COMLIProbeArea&quot;,{initialValue:0,rules:[{required:true}]}]">
                                    <a-select-option value="0">
                                      {{ $t("comli.area0") }}</a-select-option>
                                      <a-select-option value="1">
                                        {{ $t("comli.area1") }}</a-select-option>
                                      </a-select>
                                    </a-form-item>
                                  </a-col>
                                </template>
                                <template v-else>
                                </template>
                                <template v-if="530==DeviceType">
                                  <a-col span="12">
                                    <a-form-item :label="$t(&quot;comli.probeAddress&quot;)">
                                      <a-input-number min="0" :max="1===form.getFieldValue(&quot;COMLIProbeArea&quot;)?3071:16383" v-decorator="[&quot;COMLIProbeAddress&quot;,{initialValue:0,rules:[{required:true}]}]" style="width: 100%">
                                      </a-input-number>
                                    </a-form-item>
                                  </a-col>
                                </template>
                                <template v-else>
                                </template>
                                <template v-if="530==DeviceType&&&quot;tcp&quot;===comliTransport">
                                  <a-col span="12">
                                    <a-form-item :label="$t(&quot;comli.ip&quot;)">
                                      <a-input v-decorator="[&quot;COMLIIP&quot;,{rules:[{required:true,whitespace:true},{validator:validateCOMLIAddress}]}]">
                                      </a-input>
                                    </a-form-item>
                                  </a-col>
                                </template>
                                <template v-else>
                                </template>
                                <template v-if="530==DeviceType&&&quot;tcp&quot;===comliTransport">
                                  <a-col span="12">
                                    <a-form-item :label="$t(&quot;comli.port&quot;)">
                                      <a-input-number min="1" max="65535" v-decorator="[&quot;COMLIPort&quot;,{initialValue:5000,rules:[{required:true}]}]" style="width: 100%">
                                      </a-input-number>
                                    </a-form-item>
                                  </a-col>
                                </template>
                                <template v-else>
                                </template>
                                <template v-if="530==DeviceType&&&quot;serial&quot;===comliTransport">
                                  <a-col span="12">
                                    <a-form-item :label="$t(&quot;comli.serialPort&quot;)">
                                      <a-input placeholder="COM1 / /dev/ttyUSB0" v-decorator="[&quot;COMLISerialPort&quot;,{rules:[{required:true,whitespace:true}]}]">
                                      </a-input>
                                    </a-form-item>
                                  </a-col>
                                </template>
                                <template v-else>
                                </template>
                                <template v-if="530==DeviceType&&&quot;serial&quot;===comliTransport">
                                  <a-col span="12">
                                    <a-form-item :label="$t(&quot;comli.baudRate&quot;)">
                                      <a-select v-decorator="[&quot;COMLIBaudRate&quot;,{initialValue:9600}]">
                                      </a-select>
                                    </a-form-item>
                                  </a-col>
                                </template>
                                <template v-else>
                                </template>
                                <template v-if="530==DeviceType&&&quot;serial&quot;===comliTransport">
                                  <a-col span="8">
                                    <a-form-item :label="$t(&quot;comli.dataBits&quot;)">
                                      <a-input-number min="8" max="8" disabled="" v-decorator="[&quot;COMLIDataBits&quot;,{initialValue:8}]" style="width: 100%">
                                      </a-input-number>
                                    </a-form-item>
                                  </a-col>
                                </template>
                                <template v-else>
                                </template>
                                <template v-if="530==DeviceType&&&quot;serial&quot;===comliTransport">
                                  <a-col span="8">
                                    <a-form-item :label="$t(&quot;comli.parity&quot;)">
                                      <a-select v-decorator="[&quot;COMLIParity&quot;,{initialValue:&quot;odd&quot;}]">
                                        <a-select-option value="none">
                                          None</a-select-option>
                                          <a-select-option value="odd">
                                            Odd</a-select-option>
                                            <a-select-option value="even">
                                              Even</a-select-option>
                                            </a-select>
                                          </a-form-item>
                                        </a-col>
                                      </template>
                                      <template v-else>
                                      </template>
                                      <template v-if="530==DeviceType&&&quot;serial&quot;===comliTransport">
                                        <a-col span="8">
                                          <a-form-item :label="$t(&quot;comli.stopBits&quot;)">
                                            <a-select v-decorator="[&quot;COMLIStopBits&quot;,{initialValue:&quot;1&quot;}]">
                                              <a-select-option value="1">
                                                1</a-select-option>
                                                <a-select-option value="1.5">
                                                  1.5</a-select-option>
                                                  <a-select-option value="2">
                                                    2</a-select-option>
                                                  </a-select>
                                                </a-form-item>
                                              </a-col>
                                            </template>
                                            <template v-else>
                                            </template>
                                            <template v-if="530==DeviceType">
                                              <a-col span="12">
                                                <a-form-item :label="$t(&quot;comli.timeout&quot;)">
                                                  <a-input-number min="100" max="60000" v-decorator="[&quot;COMLITimeout&quot;,{initialValue:1000,rules:[{required:true}]}]" style="width: 100%">
                                                  </a-input-number>
                                                </a-form-item>
                                              </a-col>
                                            </template>
                                            <template v-else>
                                            </template>
                                            <template v-if="530==DeviceType">
                                              <a-col span="12">
                                                <a-form-item :label="$t(&quot;comli.retry&quot;)">
                                                  <a-input-number min="0" max="10" v-decorator="[&quot;COMLIRetry&quot;,{initialValue:2,rules:[{required:true}]}]" style="width: 100%">
                                                  </a-input-number>
                                                </a-form-item>
                                              </a-col>
                                            </template>
                                            <template v-else>
                                            </template>
                                            <template v-if="530==DeviceType">
                                              <a-col span="12">
                                                <a-form-item :label="$t(&quot;comli.commandInterval&quot;)">
                                                  <a-input-number min="0" max="60000" v-decorator="[&quot;COMLICommandInterval&quot;,{initialValue:0,rules:[{required:true}]}]" style="width: 100%">
                                                  </a-input-number>
                                                </a-form-item>
                                              </a-col>
                                            </template>
                                            <template v-else>
                                            </template>
                                            <template v-if="20==DeviceType">
                                              <div>
                                                <a-col span="12">
                                                  <a-form-item :label="$t(&quot;dataModel.SimS7Model.ClientID&quot;)">
                                                    <a-input v-decorator="[&quot;ClientID&quot;,{rules:[{required:true,message:$t(&quot;dataModel.SimS7Model.ClientID&quot;),whitespace:true}]}]">
                                                    </a-input>
                                                  </a-form-item>
                                                </a-col>
                                              </div>
                                            </template>
                                            <template v-else>
                                            </template>
                                            <template v-if="30==DeviceType">
                                              <div>
                                                <template v-if="&quot;TCPServer&quot;==DLT645ConnectType">
                                                  <a-col span="12">
                                                    <a-form-item>
                                                      <span slot="label">
                                                        {{ " "+$t("device.RegisterPack")+"\xA0 "+$t("device.RegisterPackByte")+"\xA0 " }}
                                                        <span style="cursor: pointer" @click="(event1183) => (copyFn(RegisterPackByte))">
                                                          {{ RegisterPackByte }}</span>
                                                        </span>
                                                        <a-input-number v-decorator="[&quot;RegisterPack&quot;,{rules:[{required:true,message:$t(&quot;device.RegisterPack&quot;)}]}]" style="width: 100%" @change="(event1185) => (RegisterPack(event1185,0))">
                                                        </a-input-number>
                                                      </a-form-item>
                                                    </a-col>
                                                  </template>
                                                  <template v-else>
                                                  </template>
                                                  <template v-if="&quot;TCPClient&quot;==DLT645ConnectType">
                                                    <div>
                                                      <a-col span="12">
                                                        <a-form-item :label="$t(&quot;dataModel.modbusModel.IpAddress&quot;)">
                                                          <a-input autocomplete="autocomplete" v-decorator="[&quot;IPAddress&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.IpAddress&quot;),whitespace:true}]}]">
                                                          </a-input>
                                                        </a-form-item>
                                                      </a-col>
                                                      <a-col span="12">
                                                        <a-form-item :label="$t(&quot;dataModel.modbusModel.Port&quot;)">
                                                          <a-input autocomplete="autocomplete" v-decorator="[&quot;Port&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.Port&quot;),whitespace:true}]}]">
                                                          </a-input>
                                                        </a-form-item>
                                                      </a-col>
                                                    </div>
                                                  </template>
                                                  <template v-else>
                                                  </template>
                                                  <a-col span="12">
                                                    <a-form-item :label="$t(&quot;device.packTime&quot;)">
                                                      <a-input v-decorator="[&quot;packTime&quot;,{rules:[{required:true,message:$t(&quot;device.packTime&quot;)}]}]" style="width: 100%">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col span="12">
                                                    <a-form-item :label="$t(&quot;dataModel.DLT645Model.ConnectAddress&quot;)">
                                                      <a-input v-decorator="[&quot;ConnectAddress&quot;,{rules:[{required:true,message:$t(&quot;dataModel.DLT645Model.ConnectAddress&quot;),whitespace:true}]}]">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col span="12">
                                                    <a-form-item :label="$t(&quot;dataModel.DLT645Model.OperatorCode&quot;)">
                                                      <a-input v-decorator="[&quot;OperatorCode&quot;,{rules:[{required:true,message:$t(&quot;dataModel.DLT645Model.OperatorCode&quot;),whitespace:true}]}]">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col span="12">
                                                    <a-form-item :label="$t(&quot;dataModel.DLT645Model.Password&quot;)">
                                                      <a-input v-decorator="[&quot;Password&quot;,{rules:[{required:true,message:$t(&quot;dataModel.DLT645Model.Password&quot;),whitespace:true}]}]">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col span="12">
                                                    <a-form-item :label="$t(&quot;dataModel.DLT645Model.BeforeCode&quot;)">
                                                      <a-select v-decorator="[&quot;BeforeCode&quot;,{rules:[{required:true,message:$t(&quot;dataModel.DLT645Model.BeforeCode&quot;),whitespace:true}]}]">
                                                        <a-select-option value="1">
                                                          {{ $t("dataModel.DLT645Model.Enable") }}</a-select-option>
                                                          <a-select-option value="0">
                                                            {{ $t("dataModel.DLT645Model.Disable") }}</a-select-option>
                                                          </a-select>
                                                        </a-form-item>
                                                      </a-col>
                                                    </div>
                                                  </template>
                                                  <template v-else>
                                                  </template>
                                                  <template v-if="40==DeviceType">
                                                    <div>
                                                      <a-col span="12">
                                                        <a-form-item :label="$t(&quot;dataModel.modbusModel.IpAddress&quot;)">
                                                          <a-input autocomplete="autocomplete" v-decorator="[&quot;IPAddress&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.IpAddress&quot;),whitespace:true}]}]">
                                                          </a-input>
                                                        </a-form-item>
                                                      </a-col>
                                                      <a-col span="12">
                                                        <a-form-item :label="$t(&quot;dataModel.modbusModel.Port&quot;)">
                                                          <a-input autocomplete="autocomplete" v-decorator="[&quot;Port&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.Port&quot;),whitespace:true}]}]">
                                                          </a-input>
                                                        </a-form-item>
                                                      </a-col>
                                                      <a-col span="12">
                                                        <a-form-item :label="$t(&quot;dataModel.IEC104Model.DeviceAddress&quot;)">
                                                          <a-input autocomplete="autocomplete" v-decorator="[&quot;DeviceAddress&quot;,{rules:[{required:true,message:$t(&quot;dataModel.IEC104Model.DeviceAddress&quot;),whitespace:true}]}]">
                                                          </a-input>
                                                        </a-form-item>
                                                      </a-col>
                                                    </div>
                                                  </template>
                                                  <template v-else>
                                                  </template>
                                                  <template v-if="350==DeviceType">
                                                    <a-col span="12">
                                                      <a-form-item :label="$t(&quot;device.IEC61850EndPoint&quot;)">
                                                        <a-input v-decorator="[&quot;IEC61850EndPoint&quot;,{rules:[{required:true,message:$t(&quot;device.IEC61850EndPoint&quot;),whitespace:true}]}]">
                                                        </a-input>
                                                      </a-form-item>
                                                    </a-col>
                                                  </template>
                                                  <template v-else>
                                                  </template>
                                                  <template v-if="350==DeviceType">
                                                    <a-col span="12">
                                                      <a-form-item :label="$t(&quot;dataModel.modbusModel.Port&quot;)">
                                                        <a-input autocomplete="autocomplete" v-decorator="[&quot;IEC61850Port&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.Port&quot;),whitespace:true}]}]">
                                                        </a-input>
                                                      </a-form-item>
                                                    </a-col>
                                                  </template>
                                                  <template v-else>
                                                  </template>
                                                  <template v-if="470==DeviceType">
                                                    <a-col span="12">
                                                      <a-form-item :label="$t(&quot;device.HJ212DeviceSN&quot;)">
                                                        <a-input v-decorator="[&quot;HJ212DeviceSN&quot;,{rules:[{required:true,message:$t(&quot;device.HJ212DeviceSN&quot;),whitespace:true}]}]">
                                                        </a-input>
                                                      </a-form-item>
                                                    </a-col>
                                                  </template>
                                                  <template v-else>
                                                  </template>
                                                  <template v-if="470==DeviceType">
                                                    <a-col span="12">
                                                      <a-form-item :label="$t(&quot;device.HJ212PW&quot;)">
                                                        <a-input autocomplete="autocomplete" v-decorator="[&quot;HJ212PW&quot;,{rules:[{required:false,message:$t(&quot;device.HJ212PW&quot;),whitespace:true}]}]">
                                                        </a-input>
                                                      </a-form-item>
                                                    </a-col>
                                                  </template>
                                                  <template v-else>
                                                  </template>
                                                  <template v-if="531==DeviceType">
                                                    <div>
                                                      <a-col span="12">
                                                        <a-form-item :label="$t(&quot;device.SL651StationCode&quot;)">
                                                          <a-input placeholder="10位遥测站地址，留空则接收所有站码" v-decorator="[&quot;SL651StationCode&quot;,{initialValue:&quot;0010100001&quot;,rules:[{required:false,message:$t(&quot;device.SL651StationCode&quot;),whitespace:true}]}]">
                                                          </a-input>
                                                        </a-form-item>
                                                      </a-col>
                                                      <a-col span="12">
                                                        <a-form-item :label="$t(&quot;device.SL651Password&quot;)">
                                                          <a-input placeholder="4位HEX，留空则不校验" v-decorator="[&quot;SL651Password&quot;,{initialValue:&quot;&quot;,rules:[{required:false,whitespace:true}]}]">
                                                          </a-input>
                                                        </a-form-item>
                                                      </a-col>
                                                      <a-col span="12">
                                                        <a-form-item :label="$t(&quot;device.SL651CenterAddr&quot;)">
                                                          <a-input-number min="1" max="255" placeholder="默认1" v-decorator="[&quot;SL651CenterAddr&quot;,{initialValue:1}]" style="width: 100%">
                                                          </a-input-number>
                                                        </a-form-item>
                                                      </a-col>
                                                    </div>
                                                  </template>
                                                  <template v-else>
                                                  </template>
                                                  <template v-if="490==DeviceType">
                                                    <div>
                                                      <template v-if="&quot;TCPServer&quot;==CJT188ConnectType">
                                                        <a-col span="12">
                                                          <a-form-item>
                                                            <span slot="label">
                                                              {{ " "+$t("device.RegisterPack")+"\xA0 "+$t("device.RegisterPackByte")+"\xA0 " }}
                                                              <span style="cursor: pointer" @click="(event1187) => (copyFn(RegisterPackByte))">
                                                                {{ RegisterPackByte }}</span>
                                                              </span>
                                                              <a-input-number v-decorator="[&quot;RegisterPack&quot;,{rules:[{required:true,message:$t(&quot;device.RegisterPack&quot;)}]}]" style="width: 100%" @change="(event1189) => (RegisterPack(event1189,0))">
                                                              </a-input-number>
                                                            </a-form-item>
                                                          </a-col>
                                                        </template>
                                                        <template v-else>
                                                        </template>
                                                        <template v-if="&quot;TCPClient&quot;==CJT188ConnectType">
                                                          <div>
                                                            <a-col span="12">
                                                              <a-form-item :label="$t(&quot;dataModel.modbusModel.IpAddress&quot;)">
                                                                <a-input autocomplete="autocomplete" v-decorator="[&quot;IPAddress&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.IpAddress&quot;),whitespace:true}]}]">
                                                                </a-input>
                                                              </a-form-item>
                                                            </a-col>
                                                            <a-col span="12">
                                                              <a-form-item :label="$t(&quot;dataModel.modbusModel.Port&quot;)">
                                                                <a-input autocomplete="autocomplete" v-decorator="[&quot;Port&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.Port&quot;),whitespace:true}]}]">
                                                                </a-input>
                                                              </a-form-item>
                                                            </a-col>
                                                          </div>
                                                        </template>
                                                        <template v-else>
                                                        </template>
                                                        <a-col span="12">
                                                          <a-form-item :label="$t(&quot;dataModel.DLT645Model.ConnectAddress&quot;)">
                                                            <a-input v-decorator="[&quot;ConnectAddress&quot;,{rules:[{required:true,message:$t(&quot;dataModel.DLT645Model.ConnectAddress&quot;),whitespace:true}]}]">
                                                            </a-input>
                                                          </a-form-item>
                                                        </a-col>
                                                      </div>
                                                    </template>
                                                    <template v-else>
                                                    </template>
                                                    <template v-if="500==DeviceType">
                                                      <div>
                                                        <a-col span="12">
                                                          <a-form-item :label="$t(&quot;dataModel.modbusModel.IpAddress&quot;)">
                                                            <a-input autocomplete="autocomplete" v-decorator="[&quot;BACnetIPAddress&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.IpAddress&quot;),whitespace:true}]}]">
                                                            </a-input>
                                                          </a-form-item>
                                                        </a-col>
                                                        <a-col span="12">
                                                          <a-form-item :label="$t(&quot;dataModel.modbusModel.Port&quot;)">
                                                            <a-input autocomplete="autocomplete" v-decorator="[&quot;BACnetPort&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.Port&quot;),whitespace:true}]}]">
                                                            </a-input>
                                                          </a-form-item>
                                                        </a-col>
                                                      </div>
                                                    </template>
                                                    <template v-else>
                                                    </template>
                                                    <template v-if="540==DeviceType">
                                                      <div>
                                                        <a-col span="12">
                                                          <a-form-item :label="$t(&quot;SystemParams.GB28181Server.DeviceID&quot;)">
                                                            <a-input disabled="" v-decorator="[&quot;GBDeviceId&quot;]">
                                                            </a-input>
                                                          </a-form-item>
                                                        </a-col>
                                                        <a-col span="12">
                                                          <a-form-item :label="$t(&quot;SystemParams.GB28181Server.ChannelStream&quot;)">
                                                            <a-input disabled="" v-decorator="[&quot;GBChannelId&quot;]">
                                                            </a-input>
                                                          </a-form-item>
                                                        </a-col>
                                                      </div>
                                                    </template>
                                                    <template v-else>
                                                    </template>
                                                    <a-col span="12">
                                                      <a-form-item :label="$t(&quot;dataModel.longitude&quot;)">
                                                        <a-input v-model="longitude" @dblclick="(event1191) => { mapVisible=true; }">
                                                        </a-input>
                                                      </a-form-item>
                                                    </a-col>
                                                    <a-col span="12">
                                                      <a-form-item :label="$t(&quot;dataModel.latitude&quot;)">
                                                        <a-input v-model="latitude" @dblclick="(event1195) => { mapVisible=true; }">
                                                        </a-input>
                                                      </a-form-item>
                                                    </a-col>
                                                    <template v-if="20!=DeviceType">
                                                      <div>
                                                        <template v-if="25!=DeviceType">
                                                          <a-col span="12">
                                                            <a-form-item :label="$t(&quot;dataModel.TimeOut&quot;)">
                                                              <a-input type="number" v-decorator="[&quot;timeout&quot;,{initialValue:&quot;1000&quot;,rules:[{required:true,message:$t(&quot;dataModel.TimeOut&quot;),whitespace:true}]}]">
                                                              </a-input>
                                                            </a-form-item>
                                                          </a-col>
                                                        </template>
                                                        <template v-else>
                                                        </template>
                                                        <a-col span="12">
                                                          <a-form-item :label="$t(&quot;dataModel.FailedTimes&quot;)">
                                                            <a-input type="number" v-decorator="[&quot;failedTimes&quot;,{initialValue:&quot;5&quot;,rules:[{required:true,message:$t(&quot;dataModel.FailedTimes&quot;),whitespace:true}]}]">
                                                            </a-input>
                                                          </a-form-item>
                                                        </a-col>
                                                        <template v-if="5!=DeviceType">
                                                          <a-col span="12">
                                                            <a-form-item :label="$t(&quot;dataModel.Interval&quot;)">
                                                              <a-input type="number" v-decorator="[&quot;interval&quot;,{initialValue:&quot;1000&quot;,rules:[{required:true,message:$t(&quot;dataModel.Interval&quot;),whitespace:true}]}]">
                                                              </a-input>
                                                            </a-form-item>
                                                          </a-col>
                                                        </template>
                                                        <template v-else>
                                                        </template>
                                                      </div>
                                                    </template>
                                                    <template v-else>
                                                    </template>
                                                    <a-col span="12">
                                                      <a-form-item :label="$t(&quot;dataModel.offlineClear&quot;)">
                                                        <a-select v-decorator="[&quot;offlineClear&quot;,{rules:[{required:true,message:$t(&quot;dataModel.offlineClear&quot;)}],initialValue:&quot;2&quot;}]">
                                                          <a-select-option value="1">
                                                            {{ " "+$t("dataModel.offlineClearIs")+" " }}</a-select-option>
                                                            <a-select-option value="2">
                                                              {{ " "+$t("dataModel.offlineClearNo")+" " }}</a-select-option>
                                                            </a-select>
                                                          </a-form-item>
                                                        </a-col>
                                                        <a-col span="12">
                                                          <a-form-item :label="$t(&quot;dataModel.offlineClearDefault&quot;)">
                                                            <a-input v-decorator="[&quot;offlineDefaultValue&quot;,{initialValue:&quot;0&quot;,rules:[{required:true,message:$t(&quot;dataModel.offlineClearDefault&quot;),whitespace:true}]}]">
                                                            </a-input>
                                                          </a-form-item>
                                                        </a-col>
                                                      </a-row>
                                                      <a-row gutter="16">
                                                        <a-col span="24">
                                                          <a-form-item :label="$t(&quot;device.deviceDec&quot;)">
                                                            <a-textarea rows="4" v-decorator="[&quot;description&quot;,{rules:[{required:false,message:$t(&quot;device.deviceDec&quot;)}]}]">
                                                            </a-textarea>
                                                          </a-form-item>
                                                        </a-col>
                                                      </a-row>
                                                    </a-form>
                                                  </template>
                                                  <template v-else>
                                                    <template v-if="isDevice">
                                                    </template>
                                                    <template v-else>
                                                      <a-form :form="form" layout="vertical">
                                                        <a-row gutter="16">
                                                          <a-col span="12">
                                                            <a-form-item :label="$t(&quot;monitor.ZoneName&quot;)">
                                                              <a-input v-decorator="[&quot;name&quot;,{rules:[{required:true,message:$t(&quot;device.ZoneName&quot;)}]}]">
                                                              </a-input>
                                                            </a-form-item>
                                                          </a-col>
                                                          <a-col span="12">
                                                            <a-form-item :label="$t(&quot;device.deviceConfigurationModelName&quot;)">
                                                              <a-select :disabled="edit" allowClear="" v-decorator="[&quot;configurationModel&quot;,{rules:[{required:false,message:$t(&quot;device.deviceConfigurationModelName&quot;)}]}]">
                                                              </a-select>
                                                            </a-form-item>
                                                          </a-col>
                                                          <a-col span="12">
                                                            <a-form-item :label="$t(&quot;device.deviceConfigurationPageName&quot;)">
                                                              <a-select :disabled="edit" allowClear="" v-decorator="[&quot;configurationPageUUID&quot;,{rules:[{required:false,message:$t(&quot;device.deviceConfigurationPageName&quot;)}]}]">
                                                              </a-select>
                                                            </a-form-item>
                                                          </a-col>
                                                        </a-row>
                                                        <a-row gutter="16">
                                                          <a-col span="24">
                                                            <a-form-item :label="$t(&quot;monitor.ZoneDes&quot;)">
                                                              <a-textarea rows="4" v-decorator="[&quot;description&quot;,{rules:[{required:false,message:$t(&quot;device.deviceDec&quot;)}]}]">
                                                              </a-textarea>
                                                            </a-form-item>
                                                          </a-col>
                                                        </a-row>
                                                      </a-form>
                                                    </template>
                                                  </template>
                                                  <div :style="{position:&quot;absolute&quot;,right:0,bottom:0,width:&quot;100%&quot;,borderTop:&quot;1px solid #e9e9e9&quot;,padding:&quot;10px 16px&quot;,background:&quot;#fff&quot;,textAlign:&quot;right&quot;,zIndex:1}">
                                                    <template v-if="edit">
                                                      <a-button :style="{marginRight:&quot;8px&quot;}" type="primary" @click="editDeviceOrZone">
                                                        {{ " "+$t("device.EditButton")+" " }}</a-button>
                                                      </template>
                                                      <template v-else>
                                                        <a-button :style="{marginRight:&quot;8px&quot;}" type="primary" @click="addDeviceOrZone">
                                                          {{ " "+$t("device.AddButton")+" " }}</a-button>
                                                        </template>
                                                        <template v-if="!isDevice||25!=DeviceType&&520!=DeviceType&&530!=DeviceType">
                                                        </template>
                                                        <template v-else>
                                                          <a-button :style="{marginRight:&quot;8px&quot;}" icon="api" :loading="isTesting" v-auth="`add`" @click="(event1207) => (testProtocolConnection(false))">
                                                            {{ " "+$t("device.TestConnect")+" " }}</a-button>
                                                          </template>
                                                          <a-button @click="onClose">
                                                            {{ " "+$t("device.CancelButton")+" " }}</a-button>
                                                          </div>
                                                        </a-drawer>
                                                        <a-layout-sider collapsedWidth="20" style="background: #fff; min-width: 300px">
                                                          <device-tree ref="&quot;deviceTree&quot;" style="min-height: 95vh" @onSelect="onSelect" @updateTree="updateTable">
                                                          </device-tree>
                                                        </a-layout-sider>
                                                        <a-layout>
                                                          <a-layout-content style="margin: 0 5px">
                                                            <a-card style="padding: 0px">
                                                              <a-space class="operator">
                                                                <a-button type="default" icon="plus" v-auth="`add`" @click="(event1209) => (showDrawer(&quot;zone&quot;))">
                                                                  {{ $t("monitor.newZone") }}</a-button>
                                                                  <a-button type="primary" icon="plus" v-auth="`add`" @click="(event1211) => (showDrawer(&quot;device&quot;))">
                                                                    {{ $t("monitor.newDevice") }}</a-button>
                                                                    <a-button type="danger" v-auth="`delete`" @click="deleteAllRecord">
                                                                      <a-icon type="delete">
                                                                      </a-icon>
                                                                      {{ $t("monitor.DelAllDevice") }}</a-button>
                                                                    </a-space>
                                                                    <template v-if="editIsDevice">
                                                                      <template v-if="editIsDevice">
                                                                        <div>
                                                                          <a-form :form="editForm" layout="vertical">
                                                                            <template v-if="1==editType">
                                                                              <div>
                                                                                <a-row gutter="16" v-auth="`edit`">
                                                                                  <a-col span="12">
                                                                                    <a-form-item :label="$t(&quot;device.deviceName&quot;)">
                                                                                      <a-input v-decorator="[&quot;name&quot;,{rules:[{required:true,validator:isValidateTxtNonSpec,message:$t(&quot;device.deviceNameVal&quot;)}]}]">
                                                                                      </a-input>
                                                                                    </a-form-item>
                                                                                  </a-col>
                                                                                  <a-col span="12">
                                                                                    <a-form-item :label="$t(&quot;dataModel.ZoneList&quot;)">
                                                                                      <a-tree-select show-search="" tree-node-filter-prop="title" :dropdown-style="{&quot;z-index&quot;:9999999,maxHeight:&quot;400px&quot;,overflow:&quot;auto&quot;}" :tree-data="deviceTreeData" :replace-fields="{value:&quot;key&quot;,title:&quot;text&quot;}" placeholder="Please select" tree-default-expand-all="" v-model="selectNodeKey" @select="SelectDevice">
                                                                                      </a-tree-select>
                                                                                    </a-form-item>
                                                                                  </a-col>
                                                                                  <a-col span="12">
                                                                                    <a-form-item :label="$t(&quot;monitor.DeviceType&quot;)">
                                                                                      <a-select :disabled="true" v-decorator="[&quot;DeviceType&quot;,{rules:[{required:true,message:$t(&quot;monitor.DeviceType&quot;)}]}]" @change="changeDeviceType">
                                                                                      </a-select>
                                                                                    </a-form-item>
                                                                                  </a-col>
                                                                                  <template v-if="5==DeviceType">
                                                                                    <a-col span="12">
                                                                                      <a-form-item :label="$t(&quot;monitor.DeviceFlag&quot;)">
                                                                                        <a-input v-decorator="[&quot;DeviceFlag&quot;,{rules:[{required:false,message:$t(&quot;monitor.DeviceFlag&quot;)}]}]">
                                                                                        </a-input>
                                                                                      </a-form-item>
                                                                                    </a-col>
                                                                                  </template>
                                                                                  <template v-else>
                                                                                  </template>
                                                                                  <a-col span="12">
                                                                                    <a-form-item :label="$t(&quot;device.deviceModelName&quot;)">
                                                                                      <a-select :disabled="true" v-decorator="[&quot;model&quot;,{rules:[{required:540!=DeviceType,message:$t(&quot;device.deviceModelName&quot;)}]}]">
                                                                                      </a-select>
                                                                                    </a-form-item>
                                                                                  </a-col>
                                                                                  <a-col span="12" style="display: none">
                                                                                    <a-form-item :label="$t(&quot;device.deviceConfigurationModelName&quot;)">
                                                                                      <a-select :disabled="edit" v-decorator="[&quot;configurationModel&quot;,{rules:[{required:false,message:$t(&quot;device.deviceConfigurationModelName&quot;)}]}]" @select="GetDisplayPage">
                                                                                      </a-select>
                                                                                    </a-form-item>
                                                                                  </a-col>
                                                                                  <a-col span="12" style="display: none">
                                                                                    <a-form-item :label="$t(&quot;device.deviceConfigurationPageName&quot;)">
                                                                                      <a-select :disabled="edit" v-decorator="[&quot;configurationPageUUID&quot;,{rules:[{required:false,message:$t(&quot;device.deviceConfigurationPageName&quot;)}]}]">
                                                                                      </a-select>
                                                                                    </a-form-item>
                                                                                  </a-col>
                                                                                  <template v-if="1==DeviceType">
                                                                                    <div>
                                                                                      <a-col span="12">
                                                                                        <a-form-item :label="$t(&quot;device.deviceAgent&quot;)">
                                                                                          <a-input v-decorator="[&quot;agentIpaddress&quot;,{rules:[{required:true,message:$t(&quot;device.deviceAgentEnd&quot;)}]}]" style="width: 100%">
                                                                                          </a-input>
                                                                                        </a-form-item>
                                                                                      </a-col>
                                                                                    </div>
                                                                                  </template>
                                                                                  <template v-else>
                                                                                  </template>
                                                                                  <template v-if="2==DeviceType&&quot;TCPServer&quot;==modbusConnectType">
                                                                                    <a-col span="12">
                                                                                      <a-form-item>
                                                                                        <span slot="label">
                                                                                          {{ " "+$t("device.RegisterPack")+"\xA0 "+$t("device.RegisterPackByte")+"\xA0 " }}
                                                                                          <span style="cursor: pointer" @click="(event1231) => (copyFn(RegisterPackByte))">
                                                                                            {{ RegisterPackByte }}</span>
                                                                                          </span>
                                                                                          <a-input-number v-decorator="[&quot;RegisterPack&quot;,{rules:[{required:true,message:$t(&quot;device.RegisterPack&quot;)}]}]" style="width: 100%" @change="(event1233) => (RegisterPack(event1233,1))">
                                                                                          </a-input-number>
                                                                                        </a-form-item>
                                                                                      </a-col>
                                                                                    </template>
                                                                                    <template v-else>
                                                                                    </template>
                                                                                    <template v-if="2==DeviceType&&quot;TCPClient&quot;==modbusConnectType">
                                                                                      <div>
                                                                                        <a-col span="12">
                                                                                          <a-form-item :label="$t(&quot;dataModel.modbusModel.IpAddress&quot;)">
                                                                                            <a-input autocomplete="autocomplete" v-decorator="[&quot;IPAddress&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.IpAddress&quot;),whitespace:true}]}]">
                                                                                            </a-input>
                                                                                          </a-form-item>
                                                                                        </a-col>
                                                                                        <template v-if="2==DeviceType">
                                                                                          <a-col span="12">
                                                                                            <a-form-item :label="$t(&quot;dataModel.modbusModel.Port&quot;)">
                                                                                              <a-input autocomplete="autocomplete" v-decorator="[&quot;Port&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.Port&quot;),whitespace:true}]}]">
                                                                                              </a-input>
                                                                                            </a-form-item>
                                                                                          </a-col>
                                                                                        </template>
                                                                                        <template v-else>
                                                                                        </template>
                                                                                      </div>
                                                                                    </template>
                                                                                    <template v-else>
                                                                                    </template>
                                                                                    <template v-if="2==DeviceType">
                                                                                      <a-col span="12">
                                                                                        <a-form-item :label="$t(&quot;device.DeviceAddress&quot;)">
                                                                                          <a-input v-decorator="[&quot;DeviceAddress&quot;,{rules:[{required:true,message:$t(&quot;device.DeviceAddress&quot;)}]}]" style="width: 100%">
                                                                                          </a-input>
                                                                                        </a-form-item>
                                                                                      </a-col>
                                                                                    </template>
                                                                                    <template v-else>
                                                                                    </template>
                                                                                    <template v-if="2==DeviceType">
                                                                                      <a-col span="12">
                                                                                        <a-form-item :label="$t(&quot;device.packTime&quot;)">
                                                                                          <a-input v-decorator="[&quot;packTime&quot;,{rules:[{required:true,message:$t(&quot;device.packTime&quot;)}]}]" style="width: 100%">
                                                                                          </a-input>
                                                                                        </a-form-item>
                                                                                      </a-col>
                                                                                    </template>
                                                                                    <template v-else>
                                                                                    </template>
                                                                                    <template v-if="3==DeviceType">
                                                                                      <a-col span="12">
                                                                                        <a-form-item :label="$t(&quot;device.OPCUAEndPoint&quot;)">
                                                                                          <a-input v-decorator="[&quot;OPCUAEndPoint&quot;,{rules:[{required:true,message:$t(&quot;device.OPCUAEndPoint&quot;),whitespace:true}]}]">
                                                                                          </a-input>
                                                                                        </a-form-item>
                                                                                      </a-col>
                                                                                    </template>
                                                                                    <template v-else>
                                                                                    </template>
                                                                                    <template v-if="15==DeviceType">
                                                                                      <div>
                                                                                        <a-col span="12">
                                                                                          <a-form-item :label="$t(&quot;dataModel.SimS7Model.IPAddress&quot;)">
                                                                                            <a-input v-decorator="[&quot;IPAddress&quot;,{rules:[{required:true,message:$t(&quot;dataModel.SimS7Model.Slot&quot;),whitespace:true}]}]">
                                                                                            </a-input>
                                                                                          </a-form-item>
                                                                                        </a-col>
                                                                                        <a-col span="12">
                                                                                          <a-form-item :label="$t(&quot;dataModel.SimS7Model.Slot&quot;)">
                                                                                            <a-input type="number" v-decorator="[&quot;Slot&quot;,{rules:[{required:true,message:$t(&quot;dataModel.SimS7Model.Slot&quot;),whitespace:true}]}]">
                                                                                            </a-input>
                                                                                          </a-form-item>
                                                                                        </a-col>
                                                                                        <a-col span="12">
                                                                                          <a-form-item :label="$t(&quot;dataModel.SimS7Model.Rack&quot;)">
                                                                                            <a-input type="number" v-decorator="[&quot;Rack&quot;,{rules:[{required:true,message:$t(&quot;dataModel.SimS7Model.Rack&quot;),whitespace:true}]}]">
                                                                                            </a-input>
                                                                                          </a-form-item>
                                                                                        </a-col>
                                                                                        <a-col span="12">
                                                                                          <a-form-item :label="$t(&quot;device.packTime&quot;)">
                                                                                            <a-input v-decorator="[&quot;packTime&quot;,{rules:[{required:true,message:$t(&quot;device.packTime&quot;)}]}]" style="width: 100%">
                                                                                            </a-input>
                                                                                          </a-form-item>
                                                                                        </a-col>
                                                                                      </div>
                                                                                    </template>
                                                                                    <template v-else>
                                                                                    </template>
                                                                                    <template v-if="25==DeviceType">
                                                                                      <a-col span="12">
                                                                                        <a-form-item :label="$t(&quot;fins.transport&quot;)">
                                                                                          <a-select v-decorator="[&quot;FinsTransport&quot;,{initialValue:&quot;udp&quot;}]" @change="(event1235) => (changeFinsTransport(event1235,true))">
                                                                                            <a-select-option value="udp">
                                                                                              UDP</a-select-option>
                                                                                              <a-select-option value="tcp">
                                                                                                TCP</a-select-option>
                                                                                              </a-select>
                                                                                            </a-form-item>
                                                                                          </a-col>
                                                                                        </template>
                                                                                        <template v-else>
                                                                                        </template>
                                                                                        <template v-if="25==DeviceType">
                                                                                          <a-col span="12">
                                                                                            <a-form-item :label="$t(&quot;fins.ip&quot;)">
                                                                                              <a-input v-decorator="[&quot;FinsIP&quot;,{rules:[{required:true,whitespace:true,message:$t(&quot;fins.required&quot;)},{validator:validateFinsAddress}]}]">
                                                                                              </a-input>
                                                                                            </a-form-item>
                                                                                          </a-col>
                                                                                        </template>
                                                                                        <template v-else>
                                                                                        </template>
                                                                                        <template v-if="25==DeviceType">
                                                                                          <a-col span="12">
                                                                                            <a-form-item :label="$t(&quot;fins.port&quot;)">
                                                                                              <a-input-number min="1" max="65535" v-decorator="[&quot;FinsPort&quot;,{initialValue:9600,rules:[{required:true}]}]" style="width: 100%">
                                                                                              </a-input-number>
                                                                                            </a-form-item>
                                                                                          </a-col>
                                                                                        </template>
                                                                                        <template v-else>
                                                                                        </template>
                                                                                        <template v-if="25==DeviceType">
                                                                                          <a-col span="12">
                                                                                            <a-form-item :label="$t(&quot;fins.timeout&quot;)">
                                                                                              <a-input-number min="100" max="60000" v-decorator="[&quot;FinsTimeout&quot;,{initialValue:1000,rules:[{required:true}]}]" style="width: 100%">
                                                                                              </a-input-number>
                                                                                            </a-form-item>
                                                                                          </a-col>
                                                                                        </template>
                                                                                        <template v-else>
                                                                                        </template>
                                                                                        <template v-if="25==DeviceType">
                                                                                          <a-col span="12">
                                                                                            <a-form-item :label="$t(&quot;fins.retry&quot;)">
                                                                                              <a-input-number min="0" max="10" v-decorator="[&quot;FinsRetry&quot;,{initialValue:2,rules:[{required:true}]}]" style="width: 100%">
                                                                                              </a-input-number>
                                                                                            </a-form-item>
                                                                                          </a-col>
                                                                                        </template>
                                                                                        <template v-else>
                                                                                        </template>
                                                                                        <template v-if="25==DeviceType">
                                                                                          <a-col span="12">
                                                                                            <a-form-item :label="$t(&quot;fins.plcSeries&quot;)">
                                                                                              <a-select v-decorator="[&quot;FinsPLCSeries&quot;,{initialValue:&quot;Other&quot;}]" @change="(event1237) => (changeFinsPLCSeries(event1237,true))">
                                                                                                <a-select-option value="Other">
                                                                                                  {{ $t("fins.genericSeries") }}</a-select-option>
                                                                                                  <a-select-option value="CP1">
                                                                                                    CP1</a-select-option>
                                                                                                  </a-select>
                                                                                                </a-form-item>
                                                                                              </a-col>
                                                                                            </template>
                                                                                            <template v-else>
                                                                                            </template>
                                                                                            <template v-if="25==DeviceType">
                                                                                              <a-col span="12">
                                                                                                <a-form-item :label="$t(&quot;fins.maxReadWords&quot;)">
                                                                                                  <a-input-number min="1" :max="&quot;CP1&quot;===editFinsPLCSeries?499:999" v-decorator="[&quot;FinsMaxReadWords&quot;,{initialValue:999,rules:[{required:true}]}]" style="width: 100%">
                                                                                                  </a-input-number>
                                                                                                </a-form-item>
                                                                                              </a-col>
                                                                                            </template>
                                                                                            <template v-else>
                                                                                            </template>
                                                                                            <template v-if="25==DeviceType">
                                                                                              <a-col span="12">
                                                                                                <a-form-item :label="$t(&quot;fins.maxWriteWords&quot;)">
                                                                                                  <a-input-number min="1" :max="&quot;CP1&quot;===editFinsPLCSeries?496:996" v-decorator="[&quot;FinsMaxWriteWords&quot;,{initialValue:996,rules:[{required:true}]}]" style="width: 100%">
                                                                                                  </a-input-number>
                                                                                                </a-form-item>
                                                                                              </a-col>
                                                                                            </template>
                                                                                            <template v-else>
                                                                                            </template>
                                                                                            <template v-if="520==DeviceType">
                                                                                              <a-col span="12">
                                                                                                <a-form-item :label="$t(&quot;ethernetip.ip&quot;)">
                                                                                                  <a-input v-decorator="[&quot;EthernetIPIP&quot;,{rules:[{required:true,whitespace:true,message:$t(&quot;ethernetip.required&quot;)},{validator:validateEthernetIPAddress}]}]">
                                                                                                  </a-input>
                                                                                                </a-form-item>
                                                                                              </a-col>
                                                                                            </template>
                                                                                            <template v-else>
                                                                                            </template>
                                                                                            <template v-if="520==DeviceType">
                                                                                              <a-col span="12">
                                                                                                <a-form-item :label="$t(&quot;ethernetip.port&quot;)">
                                                                                                  <a-input-number min="1" max="65535" v-decorator="[&quot;EthernetIPPort&quot;,{initialValue:44818,rules:[{required:true}]}]" style="width: 100%">
                                                                                                  </a-input-number>
                                                                                                </a-form-item>
                                                                                              </a-col>
                                                                                            </template>
                                                                                            <template v-else>
                                                                                            </template>
                                                                                            <template v-if="520==DeviceType">
                                                                                              <a-col span="12">
                                                                                                <a-form-item :label="$t(&quot;ethernetip.slot&quot;)">
                                                                                                  <a-input-number min="0" max="255" v-decorator="[&quot;EthernetIPSlot&quot;,{initialValue:0,rules:[{required:true}]}]" style="width: 100%">
                                                                                                  </a-input-number>
                                                                                                </a-form-item>
                                                                                              </a-col>
                                                                                            </template>
                                                                                            <template v-else>
                                                                                            </template>
                                                                                            <template v-if="520==DeviceType">
                                                                                              <a-col span="12">
                                                                                                <a-form-item :label="$t(&quot;ethernetip.timeout&quot;)">
                                                                                                  <a-input-number min="100" max="60000" v-decorator="[&quot;EthernetIPTimeout&quot;,{initialValue:1000,rules:[{required:true}]}]" style="width: 100%">
                                                                                                  </a-input-number>
                                                                                                </a-form-item>
                                                                                              </a-col>
                                                                                            </template>
                                                                                            <template v-else>
                                                                                            </template>
                                                                                            <template v-if="530==DeviceType">
                                                                                              <a-col span="12">
                                                                                                <a-form-item :label="$t(&quot;comli.transport&quot;)">
                                                                                                  <a-select v-decorator="[&quot;COMLITransport&quot;,{initialValue:&quot;serial&quot;}]" @change="(event1239) => { editComliTransport=event1239; }">
                                                                                                    <a-select-option value="serial">
                                                                                                      {{ $t("comli.serial") }}</a-select-option>
                                                                                                      <a-select-option value="tcp">
                                                                                                        TCP</a-select-option>
                                                                                                      </a-select>
                                                                                                    </a-form-item>
                                                                                                  </a-col>
                                                                                                </template>
                                                                                                <template v-else>
                                                                                                </template>
                                                                                                <template v-if="530==DeviceType">
                                                                                                  <a-col span="12">
                                                                                                    <a-form-item :label="$t(&quot;comli.station&quot;)">
                                                                                                      <a-input-number min="1" max="247" v-decorator="[&quot;COMLIStation&quot;,{initialValue:1,rules:[{required:true}]}]" style="width: 100%">
                                                                                                      </a-input-number>
                                                                                                    </a-form-item>
                                                                                                  </a-col>
                                                                                                </template>
                                                                                                <template v-else>
                                                                                                </template>
                                                                                                <template v-if="530==DeviceType">
                                                                                                  <a-col span="12">
                                                                                                    <a-form-item :label="$t(&quot;comli.probeArea&quot;)">
                                                                                                      <a-select v-decorator="[&quot;COMLIProbeArea&quot;,{initialValue:0,rules:[{required:true}]}]">
                                                                                                        <a-select-option value="0">
                                                                                                          {{ $t("comli.area0") }}</a-select-option>
                                                                                                          <a-select-option value="1">
                                                                                                            {{ $t("comli.area1") }}</a-select-option>
                                                                                                          </a-select>
                                                                                                        </a-form-item>
                                                                                                      </a-col>
                                                                                                    </template>
                                                                                                    <template v-else>
                                                                                                    </template>
                                                                                                    <template v-if="530==DeviceType">
                                                                                                      <a-col span="12">
                                                                                                        <a-form-item :label="$t(&quot;comli.probeAddress&quot;)">
                                                                                                          <a-input-number min="0" :max="1===editForm.getFieldValue(&quot;COMLIProbeArea&quot;)?3071:16383" v-decorator="[&quot;COMLIProbeAddress&quot;,{initialValue:0,rules:[{required:true}]}]" style="width: 100%">
                                                                                                          </a-input-number>
                                                                                                        </a-form-item>
                                                                                                      </a-col>
                                                                                                    </template>
                                                                                                    <template v-else>
                                                                                                    </template>
                                                                                                    <template v-if="530==DeviceType&&&quot;tcp&quot;===editComliTransport">
                                                                                                      <a-col span="12">
                                                                                                        <a-form-item :label="$t(&quot;comli.ip&quot;)">
                                                                                                          <a-input v-decorator="[&quot;COMLIIP&quot;,{rules:[{required:true,whitespace:true},{validator:validateCOMLIAddress}]}]">
                                                                                                          </a-input>
                                                                                                        </a-form-item>
                                                                                                      </a-col>
                                                                                                    </template>
                                                                                                    <template v-else>
                                                                                                    </template>
                                                                                                    <template v-if="530==DeviceType&&&quot;tcp&quot;===editComliTransport">
                                                                                                      <a-col span="12">
                                                                                                        <a-form-item :label="$t(&quot;comli.port&quot;)">
                                                                                                          <a-input-number min="1" max="65535" v-decorator="[&quot;COMLIPort&quot;,{initialValue:5000,rules:[{required:true}]}]" style="width: 100%">
                                                                                                          </a-input-number>
                                                                                                        </a-form-item>
                                                                                                      </a-col>
                                                                                                    </template>
                                                                                                    <template v-else>
                                                                                                    </template>
                                                                                                    <template v-if="530==DeviceType&&&quot;serial&quot;===editComliTransport">
                                                                                                      <a-col span="12">
                                                                                                        <a-form-item :label="$t(&quot;comli.serialPort&quot;)">
                                                                                                          <a-input v-decorator="[&quot;COMLISerialPort&quot;,{rules:[{required:true,whitespace:true}]}]">
                                                                                                          </a-input>
                                                                                                        </a-form-item>
                                                                                                      </a-col>
                                                                                                    </template>
                                                                                                    <template v-else>
                                                                                                    </template>
                                                                                                    <template v-if="530==DeviceType&&&quot;serial&quot;===editComliTransport">
                                                                                                      <a-col span="12">
                                                                                                        <a-form-item :label="$t(&quot;comli.baudRate&quot;)">
                                                                                                          <a-select v-decorator="[&quot;COMLIBaudRate&quot;,{initialValue:9600}]">
                                                                                                          </a-select>
                                                                                                        </a-form-item>
                                                                                                      </a-col>
                                                                                                    </template>
                                                                                                    <template v-else>
                                                                                                    </template>
                                                                                                    <template v-if="530==DeviceType&&&quot;serial&quot;===editComliTransport">
                                                                                                      <a-col span="8">
                                                                                                        <a-form-item :label="$t(&quot;comli.dataBits&quot;)">
                                                                                                          <a-input-number min="8" max="8" disabled="" v-decorator="[&quot;COMLIDataBits&quot;,{initialValue:8}]" style="width: 100%">
                                                                                                          </a-input-number>
                                                                                                        </a-form-item>
                                                                                                      </a-col>
                                                                                                    </template>
                                                                                                    <template v-else>
                                                                                                    </template>
                                                                                                    <template v-if="530==DeviceType&&&quot;serial&quot;===editComliTransport">
                                                                                                      <a-col span="8">
                                                                                                        <a-form-item :label="$t(&quot;comli.parity&quot;)">
                                                                                                          <a-select v-decorator="[&quot;COMLIParity&quot;,{initialValue:&quot;odd&quot;}]">
                                                                                                            <a-select-option value="none">
                                                                                                              None</a-select-option>
                                                                                                              <a-select-option value="odd">
                                                                                                                Odd</a-select-option>
                                                                                                                <a-select-option value="even">
                                                                                                                  Even</a-select-option>
                                                                                                                </a-select>
                                                                                                              </a-form-item>
                                                                                                            </a-col>
                                                                                                          </template>
                                                                                                          <template v-else>
                                                                                                          </template>
                                                                                                          <template v-if="530==DeviceType&&&quot;serial&quot;===editComliTransport">
                                                                                                            <a-col span="8">
                                                                                                              <a-form-item :label="$t(&quot;comli.stopBits&quot;)">
                                                                                                                <a-select v-decorator="[&quot;COMLIStopBits&quot;,{initialValue:&quot;1&quot;}]">
                                                                                                                  <a-select-option value="1">
                                                                                                                    1</a-select-option>
                                                                                                                    <a-select-option value="1.5">
                                                                                                                      1.5</a-select-option>
                                                                                                                      <a-select-option value="2">
                                                                                                                        2</a-select-option>
                                                                                                                      </a-select>
                                                                                                                    </a-form-item>
                                                                                                                  </a-col>
                                                                                                                </template>
                                                                                                                <template v-else>
                                                                                                                </template>
                                                                                                                <template v-if="530==DeviceType">
                                                                                                                  <a-col span="12">
                                                                                                                    <a-form-item :label="$t(&quot;comli.timeout&quot;)">
                                                                                                                      <a-input-number min="100" max="60000" v-decorator="[&quot;COMLITimeout&quot;,{initialValue:1000,rules:[{required:true}]}]" style="width: 100%">
                                                                                                                      </a-input-number>
                                                                                                                    </a-form-item>
                                                                                                                  </a-col>
                                                                                                                </template>
                                                                                                                <template v-else>
                                                                                                                </template>
                                                                                                                <template v-if="530==DeviceType">
                                                                                                                  <a-col span="12">
                                                                                                                    <a-form-item :label="$t(&quot;comli.retry&quot;)">
                                                                                                                      <a-input-number min="0" max="10" v-decorator="[&quot;COMLIRetry&quot;,{initialValue:2,rules:[{required:true}]}]" style="width: 100%">
                                                                                                                      </a-input-number>
                                                                                                                    </a-form-item>
                                                                                                                  </a-col>
                                                                                                                </template>
                                                                                                                <template v-else>
                                                                                                                </template>
                                                                                                                <template v-if="530==DeviceType">
                                                                                                                  <a-col span="12">
                                                                                                                    <a-form-item :label="$t(&quot;comli.commandInterval&quot;)">
                                                                                                                      <a-input-number min="0" max="60000" v-decorator="[&quot;COMLICommandInterval&quot;,{initialValue:0,rules:[{required:true}]}]" style="width: 100%">
                                                                                                                      </a-input-number>
                                                                                                                    </a-form-item>
                                                                                                                  </a-col>
                                                                                                                </template>
                                                                                                                <template v-else>
                                                                                                                </template>
                                                                                                                <template v-if="20==DeviceType">
                                                                                                                  <div>
                                                                                                                    <a-col span="12">
                                                                                                                      <a-form-item :label="$t(&quot;dataModel.SimS7Model.ClientID&quot;)">
                                                                                                                        <a-input v-decorator="[&quot;ClientID&quot;,{rules:[{required:true,message:$t(&quot;dataModel.SimS7Model.ClientID&quot;),whitespace:true}]}]">
                                                                                                                        </a-input>
                                                                                                                      </a-form-item>
                                                                                                                    </a-col>
                                                                                                                  </div>
                                                                                                                </template>
                                                                                                                <template v-else>
                                                                                                                </template>
                                                                                                                <template v-if="30==DeviceType">
                                                                                                                  <div>
                                                                                                                    <template v-if="&quot;TCPServer&quot;==DLT645ConnectType">
                                                                                                                      <a-col span="12">
                                                                                                                        <a-form-item>
                                                                                                                          <span slot="label">
                                                                                                                            {{ " "+$t("device.RegisterPack")+"\xA0 "+$t("device.RegisterPackByte")+"\xA0 " }}
                                                                                                                            <span style="cursor: pointer" @click="(event1243) => (copyFn(RegisterPackByte))">
                                                                                                                              {{ RegisterPackByte }}</span>
                                                                                                                            </span>
                                                                                                                            <a-input-number v-decorator="[&quot;RegisterPack&quot;,{rules:[{required:true,message:$t(&quot;device.RegisterPack&quot;)}]}]" style="width: 100%" @change="(event1245) => (RegisterPack(event1245,1))">
                                                                                                                            </a-input-number>
                                                                                                                          </a-form-item>
                                                                                                                        </a-col>
                                                                                                                      </template>
                                                                                                                      <template v-else>
                                                                                                                      </template>
                                                                                                                      <template v-if="&quot;TCPClient&quot;==DLT645ConnectType">
                                                                                                                        <div>
                                                                                                                          <a-col span="12">
                                                                                                                            <a-form-item :label="$t(&quot;dataModel.modbusModel.IpAddress&quot;)">
                                                                                                                              <a-input autocomplete="autocomplete" v-decorator="[&quot;IPAddress&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.IpAddress&quot;),whitespace:true}]}]">
                                                                                                                              </a-input>
                                                                                                                            </a-form-item>
                                                                                                                          </a-col>
                                                                                                                          <a-col span="12">
                                                                                                                            <a-form-item :label="$t(&quot;dataModel.modbusModel.Port&quot;)">
                                                                                                                              <a-input autocomplete="autocomplete" v-decorator="[&quot;Port&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.Port&quot;),whitespace:true}]}]">
                                                                                                                              </a-input>
                                                                                                                            </a-form-item>
                                                                                                                          </a-col>
                                                                                                                        </div>
                                                                                                                      </template>
                                                                                                                      <template v-else>
                                                                                                                      </template>
                                                                                                                      <a-col span="12">
                                                                                                                        <a-form-item :label="$t(&quot;device.packTime&quot;)">
                                                                                                                          <a-input v-decorator="[&quot;packTime&quot;,{rules:[{required:true,message:$t(&quot;device.packTime&quot;)}]}]" style="width: 100%">
                                                                                                                          </a-input>
                                                                                                                        </a-form-item>
                                                                                                                      </a-col>
                                                                                                                      <a-col span="12">
                                                                                                                        <a-form-item :label="$t(&quot;dataModel.DLT645Model.ConnectAddress&quot;)">
                                                                                                                          <a-input v-decorator="[&quot;ConnectAddress&quot;,{rules:[{required:true,message:$t(&quot;dataModel.DLT645Model.ConnectAddress&quot;),whitespace:true}]}]">
                                                                                                                          </a-input>
                                                                                                                        </a-form-item>
                                                                                                                      </a-col>
                                                                                                                      <a-col span="12">
                                                                                                                        <a-form-item :label="$t(&quot;dataModel.DLT645Model.OperatorCode&quot;)">
                                                                                                                          <a-input v-decorator="[&quot;OperatorCode&quot;,{rules:[{required:true,message:$t(&quot;dataModel.DLT645Model.OperatorCode&quot;),whitespace:true}]}]">
                                                                                                                          </a-input>
                                                                                                                        </a-form-item>
                                                                                                                      </a-col>
                                                                                                                      <a-col span="12">
                                                                                                                        <a-form-item :label="$t(&quot;dataModel.DLT645Model.Password&quot;)">
                                                                                                                          <a-input v-decorator="[&quot;Password&quot;,{rules:[{required:true,message:$t(&quot;dataModel.DLT645Model.Password&quot;),whitespace:true}]}]">
                                                                                                                          </a-input>
                                                                                                                        </a-form-item>
                                                                                                                      </a-col>
                                                                                                                      <a-col span="12">
                                                                                                                        <a-form-item :label="$t(&quot;dataModel.DLT645Model.BeforeCode&quot;)">
                                                                                                                          <a-select v-decorator="[&quot;BeforeCode&quot;,{rules:[{required:true,message:$t(&quot;dataModel.DLT645Model.BeforeCode&quot;),whitespace:true}]}]">
                                                                                                                            <a-select-option value="1">
                                                                                                                              {{ $t("dataModel.DLT645Model.Enable") }}</a-select-option>
                                                                                                                              <a-select-option value="0">
                                                                                                                                {{ $t("dataModel.DLT645Model.Disable") }}</a-select-option>
                                                                                                                              </a-select>
                                                                                                                            </a-form-item>
                                                                                                                          </a-col>
                                                                                                                        </div>
                                                                                                                      </template>
                                                                                                                      <template v-else>
                                                                                                                      </template>
                                                                                                                      <template v-if="40==DeviceType">
                                                                                                                        <div>
                                                                                                                          <a-col span="12">
                                                                                                                            <a-form-item :label="$t(&quot;dataModel.modbusModel.IpAddress&quot;)">
                                                                                                                              <a-input autocomplete="autocomplete" v-decorator="[&quot;IPAddress&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.IpAddress&quot;),whitespace:true}]}]">
                                                                                                                              </a-input>
                                                                                                                            </a-form-item>
                                                                                                                          </a-col>
                                                                                                                          <a-col span="12">
                                                                                                                            <a-form-item :label="$t(&quot;dataModel.modbusModel.Port&quot;)">
                                                                                                                              <a-input autocomplete="autocomplete" v-decorator="[&quot;Port&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.Port&quot;),whitespace:true}]}]">
                                                                                                                              </a-input>
                                                                                                                            </a-form-item>
                                                                                                                          </a-col>
                                                                                                                          <a-col span="12">
                                                                                                                            <a-form-item :label="$t(&quot;dataModel.IEC104Model.DeviceAddress&quot;)">
                                                                                                                              <a-input autocomplete="autocomplete" v-decorator="[&quot;DeviceAddress&quot;,{rules:[{required:true,message:$t(&quot;dataModel.IEC104Model.DeviceAddress&quot;),whitespace:true}]}]">
                                                                                                                              </a-input>
                                                                                                                            </a-form-item>
                                                                                                                          </a-col>
                                                                                                                        </div>
                                                                                                                      </template>
                                                                                                                      <template v-else>
                                                                                                                      </template>
                                                                                                                      <template v-if="350==DeviceType">
                                                                                                                        <a-col span="12">
                                                                                                                          <a-form-item :label="$t(&quot;device.IEC61850EndPoint&quot;)">
                                                                                                                            <a-input v-decorator="[&quot;IEC61850EndPoint&quot;,{rules:[{required:true,message:$t(&quot;device.IEC61850EndPoint&quot;),whitespace:true}]}]">
                                                                                                                            </a-input>
                                                                                                                          </a-form-item>
                                                                                                                        </a-col>
                                                                                                                      </template>
                                                                                                                      <template v-else>
                                                                                                                      </template>
                                                                                                                      <template v-if="350==DeviceType">
                                                                                                                        <a-col span="12">
                                                                                                                          <a-form-item :label="$t(&quot;dataModel.modbusModel.Port&quot;)">
                                                                                                                            <a-input autocomplete="autocomplete" v-decorator="[&quot;IEC61850Port&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.Port&quot;),whitespace:true}]}]">
                                                                                                                            </a-input>
                                                                                                                          </a-form-item>
                                                                                                                        </a-col>
                                                                                                                      </template>
                                                                                                                      <template v-else>
                                                                                                                      </template>
                                                                                                                      <template v-if="470==DeviceType">
                                                                                                                        <a-col span="12">
                                                                                                                          <a-form-item :label="$t(&quot;device.HJ212DeviceSN&quot;)">
                                                                                                                            <a-input v-decorator="[&quot;HJ212DeviceSN&quot;,{rules:[{required:true,message:$t(&quot;device.HJ212DeviceSN&quot;),whitespace:true}]}]">
                                                                                                                            </a-input>
                                                                                                                          </a-form-item>
                                                                                                                        </a-col>
                                                                                                                      </template>
                                                                                                                      <template v-else>
                                                                                                                      </template>
                                                                                                                      <template v-if="470==DeviceType">
                                                                                                                        <a-col span="12">
                                                                                                                          <a-form-item :label="$t(&quot;device.HJ212PW&quot;)">
                                                                                                                            <a-input autocomplete="autocomplete" v-decorator="[&quot;HJ212PW&quot;,{rules:[{required:true,message:$t(&quot;device.HJ212PW&quot;),whitespace:true}]}]">
                                                                                                                            </a-input>
                                                                                                                          </a-form-item>
                                                                                                                        </a-col>
                                                                                                                      </template>
                                                                                                                      <template v-else>
                                                                                                                      </template>
                                                                                                                      <template v-if="531==DeviceType">
                                                                                                                        <div>
                                                                                                                          <a-col span="12">
                                                                                                                            <a-form-item :label="$t(&quot;device.SL651StationCode&quot;)">
                                                                                                                              <a-input placeholder="10位遥测站地址，留空则接收所有站码" v-decorator="[&quot;SL651StationCode&quot;,{initialValue:&quot;0010100001&quot;,rules:[{required:false,message:$t(&quot;device.SL651StationCode&quot;),whitespace:true}]}]">
                                                                                                                              </a-input>
                                                                                                                            </a-form-item>
                                                                                                                          </a-col>
                                                                                                                          <a-col span="12">
                                                                                                                            <a-form-item :label="$t(&quot;device.SL651Password&quot;)">
                                                                                                                              <a-input placeholder="4位HEX，留空则不校验" v-decorator="[&quot;SL651Password&quot;,{initialValue:&quot;&quot;,rules:[{required:false,whitespace:true}]}]">
                                                                                                                              </a-input>
                                                                                                                            </a-form-item>
                                                                                                                          </a-col>
                                                                                                                          <a-col span="12">
                                                                                                                            <a-form-item :label="$t(&quot;device.SL651CenterAddr&quot;)">
                                                                                                                              <a-input-number min="1" max="255" placeholder="默认1" v-decorator="[&quot;SL651CenterAddr&quot;,{initialValue:1}]" style="width: 100%">
                                                                                                                              </a-input-number>
                                                                                                                            </a-form-item>
                                                                                                                          </a-col>
                                                                                                                        </div>
                                                                                                                      </template>
                                                                                                                      <template v-else>
                                                                                                                      </template>
                                                                                                                      <template v-if="490==DeviceType">
                                                                                                                        <div>
                                                                                                                          <template v-if="&quot;TCPServer&quot;==CJT188ConnectType">
                                                                                                                            <a-col span="12">
                                                                                                                              <a-form-item>
                                                                                                                                <span slot="label">
                                                                                                                                  {{ " "+$t("device.RegisterPack")+"\xA0 "+$t("device.RegisterPackByte")+"\xA0 " }}
                                                                                                                                  <span style="cursor: pointer" @click="(event1247) => (copyFn(RegisterPackByte))">
                                                                                                                                    {{ RegisterPackByte }}</span>
                                                                                                                                  </span>
                                                                                                                                  <a-input-number v-decorator="[&quot;RegisterPack&quot;,{rules:[{required:true,message:$t(&quot;device.RegisterPack&quot;)}]}]" style="width: 100%" @change="(event1249) => (RegisterPack(event1249,1))">
                                                                                                                                  </a-input-number>
                                                                                                                                </a-form-item>
                                                                                                                              </a-col>
                                                                                                                            </template>
                                                                                                                            <template v-else>
                                                                                                                            </template>
                                                                                                                            <template v-if="&quot;TCPClient&quot;==CJT188ConnectType">
                                                                                                                              <div>
                                                                                                                                <a-col span="12">
                                                                                                                                  <a-form-item :label="$t(&quot;dataModel.modbusModel.IpAddress&quot;)">
                                                                                                                                    <a-input autocomplete="autocomplete" v-decorator="[&quot;IPAddress&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.IpAddress&quot;),whitespace:true}]}]">
                                                                                                                                    </a-input>
                                                                                                                                  </a-form-item>
                                                                                                                                </a-col>
                                                                                                                                <a-col span="12">
                                                                                                                                  <a-form-item :label="$t(&quot;dataModel.modbusModel.Port&quot;)">
                                                                                                                                    <a-input autocomplete="autocomplete" v-decorator="[&quot;Port&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.Port&quot;),whitespace:true}]}]">
                                                                                                                                    </a-input>
                                                                                                                                  </a-form-item>
                                                                                                                                </a-col>
                                                                                                                              </div>
                                                                                                                            </template>
                                                                                                                            <template v-else>
                                                                                                                            </template>
                                                                                                                            <a-col span="12">
                                                                                                                              <a-form-item :label="$t(&quot;dataModel.DLT645Model.ConnectAddress&quot;)">
                                                                                                                                <a-input v-decorator="[&quot;ConnectAddress&quot;,{rules:[{required:true,message:$t(&quot;dataModel.DLT645Model.ConnectAddress&quot;),whitespace:true}]}]">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                            </a-col>
                                                                                                                          </div>
                                                                                                                        </template>
                                                                                                                        <template v-else>
                                                                                                                        </template>
                                                                                                                        <template v-if="500==DeviceType">
                                                                                                                          <div>
                                                                                                                            <a-col span="12">
                                                                                                                              <a-form-item :label="$t(&quot;dataModel.modbusModel.IpAddress&quot;)">
                                                                                                                                <a-input autocomplete="autocomplete" v-decorator="[&quot;BACnetIPAddress&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.IpAddress&quot;),whitespace:true}]}]">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                            </a-col>
                                                                                                                            <a-col span="12">
                                                                                                                              <a-form-item :label="$t(&quot;dataModel.modbusModel.Port&quot;)">
                                                                                                                                <a-input autocomplete="autocomplete" v-decorator="[&quot;BACnetPort&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.Port&quot;),whitespace:true}]}]">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                            </a-col>
                                                                                                                          </div>
                                                                                                                        </template>
                                                                                                                        <template v-else>
                                                                                                                        </template>
                                                                                                                        <template v-if="540==DeviceType">
                                                                                                                          <div>
                                                                                                                            <a-col span="12">
                                                                                                                              <a-form-item :label="$t(&quot;SystemParams.GB28181Server.DeviceID&quot;)">
                                                                                                                                <a-input disabled="" v-decorator="[&quot;GBDeviceId&quot;]">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                            </a-col>
                                                                                                                            <a-col span="12">
                                                                                                                              <a-form-item :label="$t(&quot;SystemParams.GB28181Server.ChannelStream&quot;)">
                                                                                                                                <a-input disabled="" v-decorator="[&quot;GBChannelId&quot;]">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                            </a-col>
                                                                                                                          </div>
                                                                                                                        </template>
                                                                                                                        <template v-else>
                                                                                                                        </template>
                                                                                                                        <template v-if="20!=DeviceType">
                                                                                                                          <div>
                                                                                                                            <template v-if="25!=DeviceType">
                                                                                                                              <a-col span="12">
                                                                                                                                <a-form-item :label="$t(&quot;dataModel.TimeOut&quot;)">
                                                                                                                                  <a-input v-decorator="[&quot;timeout&quot;,{rules:[{required:true,message:$t(&quot;dataModel.TimeOut&quot;),whitespace:true}]}]">
                                                                                                                                  </a-input>
                                                                                                                                </a-form-item>
                                                                                                                              </a-col>
                                                                                                                            </template>
                                                                                                                            <template v-else>
                                                                                                                            </template>
                                                                                                                            <a-col span="12">
                                                                                                                              <a-form-item :label="$t(&quot;dataModel.FailedTimes&quot;)">
                                                                                                                                <a-input v-decorator="[&quot;failedTimes&quot;,{rules:[{required:true,message:$t(&quot;dataModel.FailedTimes&quot;),whitespace:true}]}]">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                            </a-col>
                                                                                                                            <a-col span="12">
                                                                                                                              <template v-if="5!=DeviceType">
                                                                                                                                <a-form-item :label="$t(&quot;dataModel.Interval&quot;)">
                                                                                                                                  <a-input v-decorator="[&quot;interval&quot;,{rules:[{required:true,message:$t(&quot;dataModel.Interval&quot;),whitespace:true}]}]">
                                                                                                                                  </a-input>
                                                                                                                                </a-form-item>
                                                                                                                              </template>
                                                                                                                              <template v-else>
                                                                                                                              </template>
                                                                                                                            </a-col>
                                                                                                                          </div>
                                                                                                                        </template>
                                                                                                                        <template v-else>
                                                                                                                        </template>
                                                                                                                        <a-col span="12">
                                                                                                                          <a-form-item :label="$t(&quot;dataModel.offlineClear&quot;)">
                                                                                                                            <a-select v-decorator="[&quot;offlineClear&quot;,{rules:[{required:true,message:$t(&quot;dataModel.offlineClear&quot;)}],initialValue:&quot;2&quot;}]">
                                                                                                                              <a-select-option value="1">
                                                                                                                                {{ " "+$t("dataModel.offlineClearIs")+" " }}</a-select-option>
                                                                                                                                <a-select-option value="2">
                                                                                                                                  {{ " "+$t("dataModel.offlineClearNo")+" " }}</a-select-option>
                                                                                                                                </a-select>
                                                                                                                              </a-form-item>
                                                                                                                            </a-col>
                                                                                                                            <a-col span="12">
                                                                                                                              <a-form-item :label="$t(&quot;dataModel.offlineClearDefault&quot;)">
                                                                                                                                <a-input v-decorator="[&quot;offlineDefaultValue&quot;,{initialValue:&quot;0&quot;,rules:[{required:true,message:$t(&quot;dataModel.offlineClearDefault&quot;),whitespace:true}]}]">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                            </a-col>
                                                                                                                            <a-col span="12">
                                                                                                                              <a-form-item :label="$t(&quot;dataModel.longitude&quot;)">
                                                                                                                                <a-input v-model="longitude" @dblclick="(event1251) => { mapVisible=true; }">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                            </a-col>
                                                                                                                            <a-col span="12">
                                                                                                                              <a-form-item :label="$t(&quot;dataModel.latitude&quot;)">
                                                                                                                                <a-input v-model="latitude" @dblclick="(event1255) => { mapVisible=true; }">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                            </a-col>
                                                                                                                          </a-row>
                                                                                                                        </div>
                                                                                                                      </template>
                                                                                                                      <template v-else>
                                                                                                                        <template v-if="0==editType">
                                                                                                                          <div v-auth="`edit`">
                                                                                                                            <a-row gutter="16">
                                                                                                                              <a-col span="12">
                                                                                                                                <a-form-item :label="$t(&quot;monitor.ZoneName&quot;)">
                                                                                                                                  <a-input v-decorator="[&quot;name&quot;,{rules:[{required:true,message:$t(&quot;monitor.ZoneName&quot;)}]}]">
                                                                                                                                  </a-input>
                                                                                                                                </a-form-item>
                                                                                                                              </a-col>
                                                                                                                              <a-col span="12">
                                                                                                                                <a-form-item :label="$t(&quot;device.deviceConfigurationModelName&quot;)">
                                                                                                                                  <a-select :disabled="edit" allowClear="" v-decorator="[&quot;configurationModel&quot;,{rules:[{required:false,message:$t(&quot;device.deviceConfigurationModelName&quot;)}]}]">
                                                                                                                                  </a-select>
                                                                                                                                </a-form-item>
                                                                                                                              </a-col>
                                                                                                                              <a-col span="12">
                                                                                                                                <a-form-item :label="$t(&quot;device.deviceConfigurationPageName&quot;)">
                                                                                                                                  <a-select :disabled="edit" allowClear="" v-decorator="[&quot;configurationPageUUID&quot;,{rules:[{required:false,message:$t(&quot;device.deviceConfigurationPageName&quot;)}]}]">
                                                                                                                                  </a-select>
                                                                                                                                </a-form-item>
                                                                                                                              </a-col>
                                                                                                                            </a-row>
                                                                                                                          </div>
                                                                                                                        </template>
                                                                                                                        <template v-else>
                                                                                                                        </template>
                                                                                                                      </template>
                                                                                                                      <a-row gutter="16" v-auth="`edit`">
                                                                                                                        <a-col span="24">
                                                                                                                          <a-form-item :label="$t(&quot;device.deviceDec&quot;)">
                                                                                                                            <a-textarea rows="4" v-decorator="[&quot;description&quot;,{rules:[{required:false,message:$t(&quot;device.deviceDec&quot;)}]}]">
                                                                                                                            </a-textarea>
                                                                                                                          </a-form-item>
                                                                                                                        </a-col>
                                                                                                                      </a-row>
                                                                                                                      <a-form-item :wrapperCol="{span:10,offset:7}" style="margin-top: 24px">
                                                                                                                        <a-button type="primary" htmlType="submit" v-auth="`edit`" @click="editDeviceOrZone">
                                                                                                                          {{ $t("dataModel.edit") }}</a-button>
                                                                                                                          <template v-if="!editIsDevice||25!=DeviceType&&520!=DeviceType&&530!=DeviceType">
                                                                                                                          </template>
                                                                                                                          <template v-else>
                                                                                                                            <a-button icon="api" :loading="isTesting" v-auth="`edit`" style="margin-left: 8px" @click="(event1267) => (testProtocolConnection(true))">
                                                                                                                              {{ " "+$t("device.TestConnect")+" " }}</a-button>
                                                                                                                            </template>
                                                                                                                            <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" v-auth="`delete`" @confirm="(event1269) => (deleteRecord(editUuid,1))">
                                                                                                                              <a-button type="danger" style="margin-left: 8px">
                                                                                                                                {{ $t("dataModel.delete") }}</a-button>
                                                                                                                              </a-popconfirm>
                                                                                                                              <a-button style="margin-left: 8px" @click="(event1271) => (backZoneList())">
                                                                                                                                {{ $t("dataModel.back") }}</a-button>
                                                                                                                              </a-form-item>
                                                                                                                            </a-form>
                                                                                                                          </div>
                                                                                                                        </template>
                                                                                                                        <template v-else>
                                                                                                                        </template>
                                                                                                                      </template>
                                                                                                                      <template v-else>
                                                                                                                        <a-table :loading="false" rowKey="no" :row-selection="rowSelection" :pagination="pagination" :columns="columns" :data-source="tableDataSource">
                                                                                                                          <template v-for="(event1299, event1300) in columns">
                                                                                                                            <template>
                                                                                                                              <span :key="event1300">
                                                                                                                                {{ $t(event1299.slotName) }}</span>
                                                                                                                              </template>
                                                                                                                            </template>
                                                                                                                            <template #nodeType="slotProps">
                                                                                                                              <span>
                                                                                                                                <template v-if="0==slotProps">
                                                                                                                                  <div style="color: #FFCC00">
                                                                                                                                    {{ " "+$t("monitor.ZoneType")+" " }}</div>
                                                                                                                                  </template>
                                                                                                                                  <template v-else>
                                                                                                                                    <template v-if="1==slotProps">
                                                                                                                                      <div style="color: #990000">
                                                                                                                                        {{ " "+$t("monitor.DeivceType")+" " }}</div>
                                                                                                                                      </template>
                                                                                                                                      <template v-else>
                                                                                                                                      </template>
                                                                                                                                    </template>
                                                                                                                                  </span>
                                                                                                                                </template>
                                                                                                                                <template #deviceType="slotProps">
                                                                                                                                  <span>
                                                                                                                                    <template v-if="1==slotIndex.nodeType">
                                                                                                                                      <div>
                                                                                                                                      </div>
                                                                                                                                    </template>
                                                                                                                                    <template v-else>
                                                                                                                                      <div>
                                                                                                                                        -</div>
                                                                                                                                      </template>
                                                                                                                                    </span>
                                                                                                                                  </template>
                                                                                                                                  <template #Status="slotProps">
                                                                                                                                    <span>
                                                                                                                                      <template v-if="1==slotIndex.nodeType">
                                                                                                                                        <div style="color: grey">
                                                                                                                                          <template v-if="0==slotProps">
                                                                                                                                            <div style="color: grey">
                                                                                                                                              {{ " "+$t("monitor.Offline")+" " }}</div>
                                                                                                                                            </template>
                                                                                                                                            <template v-else>
                                                                                                                                              <template v-if="1==slotProps">
                                                                                                                                                <div style="color: green">
                                                                                                                                                  {{ " "+$t("monitor.Online")+" " }}</div>
                                                                                                                                                </template>
                                                                                                                                                <template v-else>
                                                                                                                                                  <template v-if="2==slotProps">
                                                                                                                                                    <div style="color: #e60927">
                                                                                                                                                      {{ " "+$t("monitor.NonActivated")+" " }}</div>
                                                                                                                                                    </template>
                                                                                                                                                    <template v-else>
                                                                                                                                                      <template v-if="3==slotProps">
                                                                                                                                                        <div style="color: #e60927">
                                                                                                                                                          {{ " "+$t("monitor.deviceStop")+" " }}</div>
                                                                                                                                                        </template>
                                                                                                                                                        <template v-else>
                                                                                                                                                        </template>
                                                                                                                                                      </template>
                                                                                                                                                    </template>
                                                                                                                                                  </template>
                                                                                                                                                </div>
                                                                                                                                              </template>
                                                                                                                                              <template v-else>
                                                                                                                                                <div>
                                                                                                                                                  -</div>
                                                                                                                                                </template>
                                                                                                                                              </span>
                                                                                                                                            </template>
                                                                                                                                            <template #action="slotProps">
                                                                                                                                              <div>
                                                                                                                                                <a type="link" v-auth="`edit`" style="cursor: pointer; color: #13C2C2" @click="(event1289) => (goToEdit(slotIndex.extra))">
                                                                                                                                                  <a-icon type="edit">
                                                                                                                                                  </a-icon>
                                                                                                                                                  <span style="margin-left: 2px">
                                                                                                                                                    {{ $t("monitor.nodeEdit") }}</span>
                                                                                                                                                  </a>
                                                                                                                                                  <a-divider type="vertical">
                                                                                                                                                  </a-divider>
                                                                                                                                                  <template v-if="1==slotIndex.nodeType">
                                                                                                                                                    <a type="link" v-auth="`edit`" style="cursor: pointer; color: #13C2C2" @click="(event1291) => (goToCopy(slotIndex.extra))">
                                                                                                                                                      <a-icon type="copy">
                                                                                                                                                      </a-icon>
                                                                                                                                                      <span style="margin-left: 2px">
                                                                                                                                                        {{ $t("monitor.nodeCopy")+" " }}</span>
                                                                                                                                                      </a>
                                                                                                                                                    </template>
                                                                                                                                                    <template v-else>
                                                                                                                                                    </template>
                                                                                                                                                    <template v-if="1==slotIndex.nodeType||0!=slotIndex.extra.pid">
                                                                                                                                                      <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" v-auth="`delete`" @confirm="(event1293) => (deleteRecord(slotIndex.key,slotIndex.nodeType))">
                                                                                                                                                        <a-divider type="vertical">
                                                                                                                                                        </a-divider>
                                                                                                                                                        <a-icon slot="icon" type="question-circle-o" style="color: red">
                                                                                                                                                        </a-icon>
                                                                                                                                                        <a-icon type="delete" theme="twoTone" two-tone-color="#eb2f96">
                                                                                                                                                        </a-icon>
                                                                                                                                                        <a style="color: #eb2f96">
                                                                                                                                                          {{ $t("dataModel.delete") }}</a>
                                                                                                                                                          <a-divider type="vertical">
                                                                                                                                                          </a-divider>
                                                                                                                                                        </a-popconfirm>
                                                                                                                                                      </template>
                                                                                                                                                      <template v-else>
                                                                                                                                                      </template>
                                                                                                                                                      <template v-if="slotIndex.IsEnable&&1==slotIndex.nodeType&&480!=slotIndex.deviceType">
                                                                                                                                                        <a-popconfirm :title="$t(&quot;monitor.StopDeviceTips&quot;)" :ok-text="$t(&quot;component.systemImageModel.delImageYes&quot;)" :cancel-text="$t(&quot;component.systemImageModel.delImageNo&quot;)" v-auth="`edit`" @confirm="(event1295) => (SetDeviceEnable(false,slotIndex.extra.uuid,slotIndex.deviceType,slotIndex.nodeName))">
                                                                                                                                                          <a type="link" style="cursor: pointer; color: #d73165">
                                                                                                                                                            <a-icon type="stop">
                                                                                                                                                            </a-icon>
                                                                                                                                                            <span style="margin-left: 2px">
                                                                                                                                                              {{ $t("monitor.NodeStop") }}</span>
                                                                                                                                                            </a>
                                                                                                                                                          </a-popconfirm>
                                                                                                                                                        </template>
                                                                                                                                                        <template v-else>
                                                                                                                                                        </template>
                                                                                                                                                        <template v-if="slotIndex.IsEnable||1!=slotIndex.nodeType||480==slotIndex.deviceType">
                                                                                                                                                        </template>
                                                                                                                                                        <template v-else>
                                                                                                                                                          <a type="link" v-auth="`edit`" style="cursor: pointer; color: #F4A460" @click="(event1297) => (SetDeviceEnable(true,slotIndex.extra.uuid,slotIndex.deviceType,slotIndex.nodeName))">
                                                                                                                                                            <a-icon type="caret-right">
                                                                                                                                                            </a-icon>
                                                                                                                                                            <span style="margin-left: 2px">
                                                                                                                                                              {{ $t("monitor.NodeStart") }}</span>
                                                                                                                                                            </a>
                                                                                                                                                          </template>
                                                                                                                                                        </div>
                                                                                                                                                      </template>
                                                                                                                                                    </a-table>
                                                                                                                                                  </template>
                                                                                                                                                </a-card>
                                                                                                                                              </a-layout-content>
                                                                                                                                            </a-layout>
                                                                                                                                          </a-layout>
                                                                                                                                          <a-modal :title="$t(&quot;status.tooltipPickCoordinates&quot;)" footer="" zIndex="999999" v-model="mapVisible" v-drag-modal="">
                                                                                                                                            <baidu-map id="allmap" :ak="baiduAk" :scroll-wheel-zoom="true" style="display: flex; flex-direction: column-reverse" @ready="mapReady" @click="getLocation">
                                                                                                                                              <div style="display: flex; justify-content: center; margin: 15px">
                                                                                                                                                <bm-auto-complete :sugStyle="{zIndex:999999}" v-model="searchJingwei">
                                                                                                                                                  <a-input :placeholder="$t(&quot;status.placeholderInputAddress&quot;)" v-model="searchJingwei" style="width: 300px; margin-right: 15px">
                                                                                                                                                  </a-input>
                                                                                                                                                </bm-auto-complete>
                                                                                                                                                <a-button type="primary" @click="getBaiduMapPoint">
                                                                                                                                                  {{ $t("status.search") }}</a-button>
                                                                                                                                                </div>
                                                                                                                                                <bm-map-type :map-types="[&quot;BMAP_NORMAL_MAP&quot;,&quot;BMAP_HYBRID_MAP&quot;]" anchor="BMAP_ANCHOR_TOP_LEFT">
                                                                                                                                                </bm-map-type>
                                                                                                                                                <template v-if="infoWindowShow">
                                                                                                                                                  <bm-marker :position="{lng:longitude,lat:latitude}">
                                                                                                                                                    <bm-label content="" :labelStyle="{color:&quot;red&quot;,fontSize:&quot;24px&quot;}" :offset="{width:-35,height:30}">
                                                                                                                                                    </bm-label>
                                                                                                                                                  </bm-marker>
                                                                                                                                                </template>
                                                                                                                                                <template v-else>
                                                                                                                                                </template>
                                                                                                                                                <bm-info-window :position="{lng:longitude,lat:latitude}" :show="infoWindowShow" @clickclose="infoWindowClose">
                                                                                                                                                  <p>
                                                                                                                                                    {{ $t("dataModel.latitude")+":"+latitude }}</p>
                                                                                                                                                    <p>
                                                                                                                                                      {{ $t("dataModel.longitude")+":"+longitude }}</p>
                                                                                                                                                    </bm-info-window>
                                                                                                                                                  </baidu-map>
                                                                                                                                                </a-modal>
                                                                                                                                                <a-modal :title="$t(&quot;monitor.nodeCopyTitle&quot;)" :visible="CopyVisible" @ok="CopyHandleOk" @cancel="(event1309) => { CopyVisible=false; }">
                                                                                                                                                  <a-form :form="form" :label-col="{span:5}" :wrapper-col="{span:12}">
                                                                                                                                                    <a-form-item :label="$t(&quot;monitor.nodeCopyNumber&quot;)">
                                                                                                                                                      <a-input-number min="1" max="100" v-model="CopyNumber" style="width: 100%">
                                                                                                                                                      </a-input-number>
                                                                                                                                                    </a-form-item>
                                                                                                                                                    <a-form-item :label="$t(&quot;monitor.nodeCopyType&quot;)">
                                                                                                                                                      <a-select :disabled="true" v-model="CopyDeviceType">
                                                                                                                                                      </a-select>
                                                                                                                                                    </a-form-item>
                                                                                                                                                  </a-form>
                                                                                                                                                </a-modal>
                                                                                                                                              </div>
</template>

<script>import * as module_600 from "@/utils/modules/53ca.js";
import * as module_601 from "@/api/services/52ae.js";
import * as module_602 from "@/api/services/ea78.js";
import * as module_603 from "@/api/services/2751.js";
import * as module_604 from "@/api/services/1f0c.js";
import * as module_605 from "@/api/services/775d.js";
import * as module_606 from "@/constants/modules/600d.js";
import * as module_607 from "@/constants/modules/comp_32dc.js";
import * as module_608 from "@/constants/modules/456a.js";
import * as module_609 from "@/utils/modules/6e8c.js";
import * as module_734 from "@/constants/modules/GBDeviceId.js";
import * as module_735 from "@/constants/modules/GBChannelId.js";
import * as module_613 from "@/utils/modules/2877.js";
import * as __inline_52ae from "@/api/services/52ae.js";
import * as __inline_ea78 from "@/api/services/ea78.js";
import * as __inline_2751 from "@/api/services/2751.js";
import * as __inline_1f0c from "@/api/services/1f0c.js";
import * as __inline_775d from "@/api/services/775d.js";
import * as __inline_32dc from "@/constants/modules/32dc.js";
import * as __inline_63c5 from "@/api/services/63c5.js";
import * as __inline_6e8c from "@/utils/modules/6e8c.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_c56c3 from "@/constants/modules/c56c3.js";
var record610 = {
    _auchCRCHi: [0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64],
    _auchCRCLo: [0, 192, 193, 1, 195, 3, 2, 194, 198, 6, 7, 199, 5, 197, 196, 4, 204, 12, 13, 205, 15, 207, 206, 14, 10, 202, 203, 11, 201, 9, 8, 200, 216, 24, 25, 217, 27, 219, 218, 26, 30, 222, 223, 31, 221, 29, 28, 220, 20, 212, 213, 21, 215, 23, 22, 214, 210, 18, 19, 211, 17, 209, 208, 16, 240, 48, 49, 241, 51, 243, 242, 50, 54, 246, 247, 55, 245, 53, 52, 244, 60, 252, 253, 61, 255, 63, 62, 254, 250, 58, 59, 251, 57, 249, 248, 56, 40, 232, 233, 41, 235, 43, 42, 234, 238, 46, 47, 239, 45, 237, 236, 44, 228, 36, 37, 229, 39, 231, 230, 38, 34, 226, 227, 35, 225, 33, 32, 224, 160, 96, 97, 161, 99, 163, 162, 98, 102, 166, 167, 103, 165, 101, 100, 164, 108, 172, 173, 109, 175, 111, 110, 174, 170, 106, 107, 171, 105, 169, 168, 104, 120, 184, 185, 121, 187, 123, 122, 186, 190, 126, 127, 191, 125, 189, 188, 124, 180, 116, 117, 181, 119, 183, 182, 118, 114, 178, 179, 115, 177, 113, 112, 176, 80, 144, 145, 81, 147, 83, 82, 146, 150, 86, 87, 151, 85, 149, 148, 84, 156, 92, 93, 157, 95, 159, 158, 94, 90, 154, 155, 91, 153, 89, 88, 152, 136, 72, 73, 137, 75, 139, 138, 74, 78, 142, 143, 79, 141, 77, 76, 140, 68, 132, 133, 69, 135, 71, 70, 134, 130, 66, 67, 131, 65, 129, 128, 64],
    CRC16: function (param633) {
      for (var local634 = 255, local635 = 255, local636 = 0; local636 < param633.length; local636++) {
        var local637 = local634 ^ param633[local636];
        local634 = local635 ^ record610._auchCRCHi[local637];
        local635 = record610._auchCRCLo[local637];
      }
      return record610.padLeft((local634 << 8 | local635).toString(16).toUpperCase(), 4, "0");
    },
    isArray: function (param643) {
      return "[object Array]" === Object.prototype.toString.call(param643);
    },
    ToCRC16: function (param645) {
      return record610.CRC16(record610.isArray(param645) ? param645 : record610.strToByte(param645));
    },
    ToModbusCRC16: function (param647) {
      return record610.CRC16(record610.isArray(param647) ? param647 : record610.strToHex(param647));
    },
    strToByte: function (param649) {
      for (var local650 = param649.split(""), list651 = [], local652 = 0, local653 = local650.length; local652 < local653; local652++) {
        var local654 = encodeURI(local650[local652]);
        if (local654.length == 1) list651.push(local654.charCodeAt());else {
          for (var local655 = local654.split("%"), local656 = 1; local656 < local655.length; local656++) list651.push(parseInt("0x" + local655[local656]));
        }
      }
      return list651;
    },
    convertChinese: function (param665) {
      for (var local666 = param665.split(""), list667 = [], local668 = 0, local669 = local666.length; local668 < local669; local668++) {
        var local670 = local666[local668].charCodeAt();
        local670 <= 0 || local670 >= 127 ? list667.push(local670.toString(16)) : list667.push(local666[local668]);
      }
      return list667;
    },
    filterChinese: function (param677) {
      for (var local678 = param677.split(""), list679 = [], local680 = 0, local681 = local678.length; local680 < local681; local680++) {
        var local682 = local678[local680].charCodeAt();
        local682 > 0 && local682 < 127 && list679.push(local678[local680]);
      }
      return list679;
    },
    strToHex: function (param689, param690) {
      param689 = (param689 = param690 ? record610.filterChinese(param689).join("") : record610.convertChinese(param689).join("")).replace(/\s/g, "");
      for (var local691 = (param689 += param689.length % 2 != 0 ? " " : "").length / 2, list692 = [], local693 = 0; local693 < local691; local693++) list692.push(parseInt(param689.substr(2 * local693, 2), 16));
      return list692;
    },
    padLeft: function (param699, param700, param701) {
      null == param701 && (param701 = "0");
      for (var local702 = 0, local703 = param700 - param699.length; local702 < local703; local702++) param699 = param701 + param699;
      return param699;
    }
  },
  local611 = "updatable";
export default {
  name: "ISMDeviceConfig",
  authorize: {
    showDrawer: "add",
    testAddFinsConnection: "add",
    testAddEthernetIPConnection: "add",
    editDeviceOrZone: "edit",
    testEditFinsConnection: "edit",
    testEditEthernetIPConnection: "edit",
    goToEdit: "edit",
    SetDeviceEnable: "edit",
    deleteAllRecord: "delete",
    deleteRecord: "delete"
  },
  data: function () {
    return {
      selectNodeKey: "",
      deviceTreeData: [],
      CopyNumber: 2,
      CopyDeviceType: "",
      CopyType: 0,
      CopyUuid: "",
      CopyVisible: false,
      baiduAk: module_609.a,
      searchJingwei: "",
      infoWindowShow: false,
      longitude: "",
      latitude: "",
      point: "",
      mapVisible: false,
      isTesting: false,
      selectNodeSid: -6535,
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      rowSelection: {
        columnWidth: 10,
        columnAlign: "center",
        onSelect: this.onDataTableSelect,
        onSelectAll: this.onDataTableSelectAll
      },
      RegisterPackByte: "",
      displayPageList: [],
      dataList: [],
      configurationModel: [],
      editType: 0,
      selectNode: null,
      selectDataTableUuid: [],
      selectKey: null,
      form: this.$form.createForm(this),
      editForm: this.$form.createForm(this),
      edit: false,
      DeviceType: 0,
      finsTransport: "udp",
      editFinsTransport: "udp",
      comliTransport: "serial",
      editComliTransport: "serial",
      finsPLCSeries: "Other",
      editFinsPLCSeries: "Other",
      editIsDevice: false,
      editUuid: "",
      isDevice: false,
      visible: false,
      expandedKeys: [],
      supportDeviceList: [],
      modbusConnectType: "",
      DLT645ConnectType: "",
      CJT188ConnectType: "",
      columns: [{
        width: "5%",
        slotName: "monitor.nodeIndex",
        scopedSlots: {
          customRender: "nodeIndex",
          title: "monitor.nodeIndex"
        },
        dataIndex: "no"
      }, {
        width: "15%",
        slotName: "monitor.nodeName",
        scopedSlots: {
          customRender: "serial",
          title: "monitor.nodeName"
        },
        dataIndex: "nodeName"
      }, {
        slotName: "monitor.nodeType",
        width: "7%",
        scopedSlots: {
          customRender: "nodeType",
          title: "monitor.nodeType"
        },
        dataIndex: "nodeType"
      }, {
        slotName: "monitor.DeviceType",
        width: "10%",
        scopedSlots: {
          customRender: "deviceType",
          title: "monitor.DeviceType"
        },
        dataIndex: "deviceType"
      }, {
        slotName: "monitor.Status",
        width: "5%",
        scopedSlots: {
          customRender: "Status",
          title: "monitor.Status"
        },
        dataIndex: "Status"
      }, {
        slotName: "dataModel.modelTableOpt",
        width: "20%",
        scopedSlots: {
          customRender: "action",
          title: "dataModel.modelTableOpt"
        }
      }],
      tableDataSource: [],
      selectedRows: [],
      searchValue: "",
      modelList: [],
      autoExpandParent: true,
      treeData: []
    };
  },
  components: {
    deviceTree: module_607.a
  },
  mounted: function () {
    this.getSupportDevice();
    this.getConfigurationModel();
    this.getMonitorTree();
    this.tryOpenGB28181Edit();
  },
  activated: function () {
    this._hasBeenActivated && (this.getSupportDevice(), this.getConfigurationModel());
    this._hasBeenActivated = true;
    this.tryOpenGB28181Edit();
  },
  methods: {
    tryOpenGB28181Edit: function () {
      var vm709 = this,
        local710 = this.$route,
        local711 = local710 && local710.query && local710.query.gbEditUuid;
      local711 && module_606.j().then(function (param715) {
        if (param715 && param715.data && param715.data.code === 0) {
          var local716 = vm709.findGB28181TreeNode(param715.data.list || [], local711);
          if (local716) {
            if (vm709.goToEdit(local716), Number(local716.deviceType) === 540) {
              var record717 = {};
              try {
                record717 = JSON.parse(local716.extra || "{}").gb28181 || {};
              } catch (local721) {
                record717 = {};
              }
              vm709.$nextTick(function () {
                vm709.editForm.setFieldsValue({
                  GBDeviceId: record717.deviceId || "",
                  GBChannelId: record717.channelId || ""
                });
              });
            }
            vm709.$router && vm709.$router.replace && vm709.$router.replace({
              path: local710.path,
              query: {}
            }).catch(function () {});
          }
        }
      }).catch(function () {});
    },
    findGB28181TreeNode: function (param723, param724) {
      for (var local725 = 0; local725 < param723.length; local725++) {
        var local726 = param723[local725];
        if (local726.value && local726.value.uuid === param724) return local726.value;
        if (local726.children) {
          var local727 = this.findGB28181TreeNode(local726.children, param724);
          if (local727) return local727;
        }
      }
      return null;
    },
    buildGB28181Extra: function (param733) {
      var local734 = String(param733("GBDeviceId") || "").trim(),
        local735 = String(param733("GBChannelId") || "").trim();
      return JSON.stringify({
        gb28181: {
          key: local734 + "/" + local735,
          deviceId: local734,
          channelId: local735,
          name: String(param733("name") || "").trim()
        }
      });
    },
    finsIntegerOrDefault: function (param739, param740, param741, param742) {
      if (null == param739 || "string" == typeof param739 && "" === param739.trim()) return param740;
      var local743 = Number(param739);
      return Number.isInteger(local743) && local743 >= param741 && local743 <= param742 ? local743 : param740;
    },
    isValidFinsAddress: function (param749) {
      var local750 = String(param749 || "").trim();
      if (!local750 || local750.length > 253) return false;
      var local751 = local750.split(".");
      return !(local751.length !== 4 || !local751.every(function (param755) {
        return /^(0|[1-9]\d{0,2})$/.test(param755) && Number(param755) <= 255;
      })) || !/^[0-9.]+$/.test(local750) && local751.every(function (param757) {
        return param757.length > 0 && param757.length <= 63 && /^[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?$/.test(param757);
      });
    },
    validateFinsAddress: function (param759, param760, param761) {
      this.isValidFinsAddress(param760) ? param761() : param761(new Error(this.$t("fins.invalidConfig")));
    },
    changeFinsTransport: function (param765, param766) {
      param766 ? this.editFinsTransport = param765 : this.finsTransport = param765;
    },
    changeFinsPLCSeries: function (param769, param770) {
      var local771 = param770 ? this.editForm : this.form;
      param770 ? this.editFinsPLCSeries = param769 : this.finsPLCSeries = param769;
      var local772 = local771.getFieldValue("FinsMaxReadWords"),
        local773 = local771.getFieldValue("FinsMaxWriteWords"),
        local774 = "CP1" === param769 ? 499 : 999,
        local775 = "CP1" === param769 ? 496 : 996,
        record776 = {};
      (null == local772 || "" === local772 || Number(local772) > local774) && (record776.FinsMaxReadWords = local774);
      (null == local773 || "" === local773 || Number(local773) > local775) && (record776.FinsMaxWriteWords = local775);
      Object.keys(record776).length > 0 && local771.setFieldsValue(record776);
      this.$nextTick(function () {
        return local771.validateFields(["FinsMaxReadWords", "FinsMaxWriteWords"], {
          force: true
        });
      });
    },
    buildFinsConfig: function (param785) {
      var local786 = String(param785.getFieldValue("FinsTransport") || "").toLowerCase(),
        local787 = String(param785.getFieldValue("FinsPLCSeries") || ""),
        local788 = String(param785.getFieldValue("FinsIP") || "").trim(),
        handler789 = function (param809) {
          var local810 = param785.getFieldValue(param809);
          return null == local810 || "string" == typeof local810 && "" === local810.trim() ? NaN : Number(local810);
        },
        local790 = handler789("FinsPort"),
        local791 = handler789("FinsTimeout"),
        local792 = handler789("FinsRetry"),
        local793 = handler789("FinsMaxReadWords"),
        local794 = handler789("FinsMaxWriteWords"),
        local795 = "CP1" === local787 ? 499 : 999,
        local796 = "CP1" === local787 ? 496 : 996;
      return !["udp", "tcp"].includes(local786) || !["CP1", "Other"].includes(local787) || !this.isValidFinsAddress(local788) || !Number.isInteger(local790) || local790 < 1 || local790 > 65535 || !Number.isInteger(local791) || local791 < 100 || local791 > 60000 || !Number.isInteger(local792) || local792 < 0 || local792 > 10 || !Number.isInteger(local793) || local793 < 1 || local793 > local795 || !Number.isInteger(local794) || local794 < 1 || local794 > local796 ? (this.$message.error(this.$t("fins.invalidConfig")), null) : {
        fins: {
          transport: local786,
          ip: local788,
          port: local790,
          localNetwork: 0,
          localNode: 0,
          localUnit: 0,
          remoteNetwork: 0,
          remoteNode: 0,
          remoteUnit: 0,
          timeoutMs: local791,
          retry: local792,
          plcSeries: local787,
          maxReadWords: local793,
          maxWriteWords: local794
        }
      };
    },
    buildEthernetIPConfig: function (param813) {
      var local814 = String(param813.getFieldValue("EthernetIPIP") || "").trim(),
        handler815 = function (param825) {
          return Number(param813.getFieldValue(param825));
        },
        local816 = handler815("EthernetIPPort"),
        local817 = handler815("EthernetIPSlot"),
        local818 = handler815("EthernetIPTimeout");
      return !this.isValidFinsAddress(local814) || !Number.isInteger(local816) || local816 < 1 || local816 > 65535 || !Number.isInteger(local817) || local817 < 0 || local817 > 255 || !Number.isInteger(local818) || local818 < 100 || local818 > 60000 ? (this.$message.error(this.$t("ethernetip.invalidConfig")), null) : {
        ethernetip: {
          ip: local814,
          port: local816,
          slot: local817,
          timeoutMs: local818
        }
      };
    },
    validateEthernetIPAddress: function (param827, param828, param829) {
      this.isValidFinsAddress(param828) ? param829() : param829(new Error(this.$t("ethernetip.invalidConfig")));
    },
    validateCOMLIAddress: function (param833, param834, param835) {
      this.isValidFinsAddress(param834) ? param835() : param835(new Error(this.$t("comli.invalidConfig")));
    },
    buildCOMLIConfig: function (param839) {
      var local840 = String(param839.getFieldValue("COMLITransport") || "").toLowerCase(),
        handler841 = function (param861) {
          return Number(param839.getFieldValue(param861));
        },
        local842 = handler841("COMLIStation"),
        local843 = handler841("COMLITimeout"),
        local844 = handler841("COMLIRetry"),
        local845 = handler841("COMLICommandInterval"),
        local846 = handler841("COMLIProbeArea"),
        local847 = handler841("COMLIProbeAddress"),
        record848 = {
          transport: local840,
          station: local842,
          timeoutMs: local843,
          retry: local844,
          commandIntervalMs: local845,
          probeArea: local846,
          probeAddress: local847
        },
        local849 = local846 === 0 ? 16383 : 3071;
      if (!["serial", "tcp"].includes(local840) || !Number.isInteger(local842) || local842 < 1 || local842 > 247 || !Number.isInteger(local843) || local843 < 100 || local843 > 60000 || !Number.isInteger(local844) || local844 < 0 || local844 > 10 || !Number.isInteger(local845) || local845 < 0 || local845 > 60000 || ![0, 1].includes(local846) || !Number.isInteger(local847) || local847 < 0 || local847 > local849) return this.$message.error(this.$t("comli.invalidConfig")), null;
      if ("tcp" === local840) {
        if (record848.ip = String(param839.getFieldValue("COMLIIP") || "").trim(), record848.port = handler841("COMLIPort"), !this.isValidFinsAddress(record848.ip) || !Number.isInteger(record848.port) || record848.port < 1 || record848.port > 65535) return this.$message.error(this.$t("comli.invalidConfig")), null;
      } else {
        if (record848.serialPort = String(param839.getFieldValue("COMLISerialPort") || "").trim(), record848.baudRate = handler841("COMLIBaudRate"), record848.dataBits = handler841("COMLIDataBits"), record848.parity = String(param839.getFieldValue("COMLIParity") || "").toLowerCase(), record848.stopBits = String(param839.getFieldValue("COMLIStopBits") || ""), !record848.serialPort || !Number.isInteger(record848.baudRate) || record848.baudRate < 300 || record848.dataBits !== 8 || !["none", "odd", "even"].includes(record848.parity) || !["1", "1.5", "2"].includes(record848.stopBits)) return this.$message.error(this.$t("comli.invalidConfig")), null;
      }
      return {
        comli: record848
      };
    },
    testProtocolConnection: function (param863) {
      this.DeviceType !== 530 ? this.DeviceType !== 520 ? param863 ? this.testEditFinsConnection() : this.testAddFinsConnection() : param863 ? this.testEditEthernetIPConnection() : this.testAddEthernetIPConnection() : this.TestConnect(param863 ? "edit" : "add");
    },
    getMonitorTree: function () {
      var vm865 = this;
      this.deviceTreeData = [];
      module_606.j().then(function (param867) {
        param867.data.code == 0 && (vm865.deviceTreeData = null == param867.data.list ? [] : param867.data.list);
      });
    },
    SelectDevice: function (param869, param870) {
      var local871 = param870.$options.propsData.dataRef.value;
      local871.type != 0 ? (this.$message.error(this.$t("dataModel.ZoneListError")), this.selectNodeSid = -6535) : this.selectNodeSid = local871.sid;
    },
    deleteAllRecord: function () {
      var vm875 = this;
      this.$confirm({
        content: vm875.$t("dataModel.deleteConfirm"),
        okText: vm875.$t("displayModel.ConfirmOk"),
        onOk: function () {
          if (vm875.selectDataTableUuid.length != 0) {
            var record877 = {
              uuid: vm875.selectDataTableUuid
            };
            vm875.$message.loading({
              content: "Waiting...",
              loadingKey: local611,
              duration: 0
            });
            module_606.g(record877).then(function (param879) {
              if (vm875.$message.destroy(), param879.data.code == 0) {
                vm875.$message.success(vm875.$t("dataModel.deleteSuccess"));
                for (var handler880 = function (param885) {
                    vm875.tableDataSource = vm875.tableDataSource.filter(function (param887) {
                      return param887.key !== vm875.selectDataTableUuid[param885];
                    });
                    vm875.selectedRows = vm875.selectedRows.filter(function (param889) {
                      return param889.key !== vm875.selectDataTableUuid[param885];
                    });
                  }, local881 = 0; local881 < vm875.selectDataTableUuid.length; local881++) handler880(local881);
                vm875.$refs.deviceTree.getMonitorTree();
                vm875.selectDataTableUuid = [];
              } else vm875.$message.error(vm875.$t("dataModel.deleteFailed"));
            });
          }
        },
        cancelText: vm875.$t("displayModel.ConfirmCancel"),
        onCancel: function () {}
      });
    },
    findDataTableSelectIndex: function (param891) {
      for (var local892 = 0; local892 < this.selectDataTableUuid.length; local892++) if (this.selectDataTableUuid[local892] == param891) return local892;
      return -1;
    },
    onDataTableSelect: function (param895, param896, param897) {
      if (param895.nodeType != 0) {
        if (param896) this.selectDataTableUuid.push(param895.key);else {
          var local898 = this.findDataTableSelectIndex(param895.key);
          -1 != local898 && this.selectDataTableUuid.splice(local898, 1);
        }
      }
    },
    onDataTableSelectAll: function (param903, param904, param905) {
      if (param903) for (var local906 = 0; local906 < param904.length; local906++) {
        if (param904[local906].nodeType != 0) -1 == this.findDataTableSelectIndex(param904[local906].key) && this.selectDataTableUuid.push(param904[local906].key);
      } else for (var local907 = 0; local907 < param905.length; local907++) {
        var local908 = this.findDataTableSelectIndex(param905[local907].key);
        -1 != local908 && this.selectDataTableUuid.splice(local908, 1);
      }
    },
    CopyHandleOk: function () {
      var vm915 = this,
        local916 = Number(this.CopyNumber);
      if (!Number.isInteger(local916) || local916 < 1 || local916 > 100) this.$message.error(this.$t("monitor.nodeCopyNumberRule"));else {
        var record917 = {
          CopyType: parseInt(this.CopyType),
          CopyUuid: this.CopyUuid,
          CopyDeviceType: parseInt(this.CopyDeviceType),
          CopyCount: local916
        };
        this.$refs.deviceTree.checkIsEmpty() || null == this.selectNode ? record917.pid = 0 : record917.pid = this.selectNode.value.sid;
        this.$message.loading({
          content: "Waiting...",
          loadingKey: local611,
          duration: 0
        });
        module_606.a(record917).then(function (param921) {
          param921.data.code == 0 ? (vm915.$refs.deviceTree.getMonitorTree(), vm915.CopyVisible = false, vm915.$message.success(vm915.$t("device.DeviceAddSuccess"))) : param921.data.code == 3001 ? vm915.$message.error(vm915.$t("device.DeviceExist")) : param921.data.code == 3003 ? vm915.$message.error(vm915.$t("device.DeviceAddressExist")) : vm915.$message.error(vm915.$t("device.DeviceAddFailed"));
          setTimeout(function () {
            vm915.$message.destroy();
          }, 500);
        }).catch(function () {
          vm915.$message.error(vm915.$t("device.DeviceAddFailed"));
          setTimeout(function () {
            vm915.$message.destroy();
          }, 500);
        });
      }
    },
    isSpec: function (param923) {
      return /[~!@#$%^&*<>|'-]/gi.test(param923);
    },
    isValidateTxtNonSpec: function (param925, param926, param927) {
      if (null != param926 && "" !== param926) {
        var local928 = param926.charAt(0);
        this.isSpec(param926) || -1 !== param926.indexOf(" ") || !isNaN(parseFloat(local928)) && isFinite(local928) ? param927(new Error(this.$t("status.noSpecialCharOrSpace"))) : param927();
      } else param927();
    },
    mapReady: function (param933) {
      var local934 = param933.BMap,
        local935 = param933.map;
      this.point = new local934.Point(113.27, 23.13);
      local935.centerAndZoom(this.point, 12);
      this.BMap = local934;
      this.map = local935;
    },
    getLocation: function (param939) {
      this.longitude = param939.point.lng;
      this.latitude = param939.point.lat;
      this.infoWindowShow = true;
    },
    getBaiduMapPoint: function () {
      var vm941 = this;
      new this.BMap.Geocoder().getPoint(this.searchJingwei, function (param943) {
        param943 && (vm941.map.centerAndZoom(param943, 15), vm941.latitude = param943.lat, vm941.longitude = param943.lng, vm941.infoWindowShow = true);
      });
    },
    infoWindowClose: function () {
      this.latitude = "";
      this.longitude = "";
      this.infoWindowShow = false;
    },
    copyFn: function (param945) {
      var local946 = document.createElement("input");
      local946.setAttribute("value", param945);
      document.body.appendChild(local946);
      local946.select();
      try {
        document.execCommand("copy") && (document.body.removeChild(local946), this.$message.success(this.$t("device.CopySuccess")));
      } catch (local949) {
        this.$message.error(this.$t("device.CopyFailed"));
      }
    },
    RegisterPack: function (param951, param952) {
      this.$nextTick(function () {
        var local955 = "";
        local955 = param952 == 1 ? this.editForm.getFieldValue("RegisterPack") : this.form.getFieldValue("RegisterPack");
        this.RegisterPackByte = this.Value2Bytes(local955);
      });
    },
    Value2Bytes: function (param957) {
      for (var local958 = param957 = (param957 = parseInt(param957)).toString(16), local959 = (local958 + "").length; local959 < 8; local959 = local958.length) local958 = "0" + local958;
      local958 = "FF" + local958;
      local958 += record610.ToModbusCRC16(local958, true);
      for (var local960 = ""; local958.length >= 2;) {
        var local961 = local958.substring(0, 2);
        local958 = local958.substring(2, local958.length);
        local960 = local960 + local961 + " ";
      }
      return local960;
    },
    getSupportDevice: function () {
      var vm967 = this;
      module_606.m().then(function (param969) {
        vm967.supportDeviceList = param969.data.list;
      });
    },
    getConfigurationModel: function () {
      this.configurationModel = [];
      var vm971 = this;
      module_608.p({
        DisplayType: 1
      }).then(function (param973) {
        var record974 = {};
        if (null != param973.data.list) {
          for (var local975 = 0; local975 < param973.data.list.length; local975++) {
            record974.name = param973.data.list[local975].name;
            record974.description = param973.data.list[local975].description;
            record974.uuid = param973.data.list[local975].displayUid;
            vm971.configurationModel.push(record974);
            record974 = {};
          }
        }
      });
    },
    GetDisplayPage: function (param979) {
      var record980 = {
          muid: param979
        },
        vm981 = this;
      module_608.q(record980).then(function (param985) {
        if (vm981.displayPageList = [], param985.data.code == 0) {
          var local986 = param985.data.layer;
          if (local986.length > 0) for (var local987 = 0; local987 < local986.length; local987++) {
            var record988 = {};
            record988.label = local986[local987].PageName;
            record988.value = local986[local987].PageId;
            record988.pageType = local986[local987].PageType;
            record988.pageModelUuid = local986[local987].modelId;
            vm981.displayPageList.push(record988);
          }
        }
      });
    },
    afterVisibleChange: function (param993) {
      param993 || (this.edit = false);
    },
    validateIPAddress: function (param995, param996, param997) {
      var local998 = /^((2(5[0-5]|[0-4]\d))|[0-1]?\d{1,2})(\.((2(5[0-5]|[0-4]\d))|[0-1]?\d{1,2})){3}$/,
        local999 = param996.split(","),
        local1000 = true;
      if (local999.length) {
        for (var local1001 = 0; local1001 < local999.length; local1001++) local998.test(local999[local1001]) == 0 && (local1000 = false);
      }
      if ("" == param996) return param997(new Error(this.$t("status.inputIpAddress")));
      local1000 ? param997() : param997(new Error(this.$t("status.inputCorrectIpAddress")));
    },
    showDrawer: function (param1009) {
      this.form.resetFields();
      this.finsTransport = "udp";
      this.finsPLCSeries = "Other";
      this.comliTransport = "serial";
      this.isDevice = "device" == param1009;
      this.visible = true;
    },
    onClose: function () {
      this.visible = false;
    },
    addDeviceOrZone: function (param1011) {
      var vm1012 = this;
      param1011.preventDefault();
      var vm1013 = this;
      this.form.validateFields(function (param1017) {
        if (!param1017) {
          if (null == vm1012.selectNode || vm1012.selectNode.value.type == 1) return void vm1012.$message.error(vm1012.$t("monitor.SelectZoneTips"));
          var record1018 = {};
          if (vm1012.isDevice) {
            if ((record1018 = {
              type: 1,
              name: vm1012.form.getFieldValue("name"),
              longitude: vm1013.longitude.toString(),
              latitude: vm1013.latitude.toString(),
              timeout: parseInt(vm1012.form.getFieldValue("timeout")),
              interval: parseInt(vm1012.form.getFieldValue("interval")),
              failedTimes: parseInt(vm1012.form.getFieldValue("failedTimes")),
              muid: vm1012.form.getFieldValue("model"),
              configUid: vm1012.form.getFieldValue("configurationModel"),
              PageUUID: vm1012.form.getFieldValue("configurationPageUUID"),
              deviceType: parseInt(vm1012.form.getFieldValue("DeviceType")),
              description: vm1012.form.getFieldValue("description"),
              offlineClear: parseInt(vm1012.form.getFieldValue("offlineClear")),
              offlineDefaultValue: vm1012.form.getFieldValue("offlineDefaultValue")
            }).deviceType == 1) record1018.extra = JSON.stringify({
              snmp: {
                ipaddress: vm1012.form.getFieldValue("agentIpaddress")
              }
            });else {
              if (record1018.deviceType == 2) {
                if (void 0 !== vm1012.form.getFieldValue("RegisterPack") && (parseInt(vm1012.form.getFieldValue("RegisterPack")) <= 0 || parseInt(vm1012.form.getFieldValue("RegisterPack")) > 1000000)) return void vm1013.$message.error(vm1013.$t("device.DeviceAddIDError"));
                record1018.extra = JSON.stringify({
                  modbus: {
                    IPAddress: vm1012.form.getFieldValue("IPAddress") ? vm1012.form.getFieldValue("IPAddress") : null,
                    Port: vm1012.form.getFieldValue("Port") ? vm1012.form.getFieldValue("Port") : null,
                    address: vm1012.form.getFieldValue("DeviceAddress"),
                    packTime: vm1012.form.getFieldValue("packTime") ? parseInt(vm1012.form.getFieldValue("packTime")) : 100,
                    RegisterPack: vm1012.form.getFieldValue("RegisterPack") ? parseInt(vm1012.form.getFieldValue("RegisterPack")) : -1
                  }
                });
              } else {
                if (record1018.deviceType == 3) record1018.extra = JSON.stringify({
                  OpcuaExtraData: {
                    endpoint: vm1012.form.getFieldValue("OPCUAEndPoint")
                  }
                });else {
                  if (record1018.deviceType == 15) record1018.extra = JSON.stringify({
                    SimS7: {
                      IpAddress: vm1012.form.getFieldValue("IPAddress"),
                      Slot: vm1012.form.getFieldValue("Slot"),
                      Rack: vm1012.form.getFieldValue("Rack"),
                      packTime: vm1012.form.getFieldValue("packTime") ? parseInt(vm1012.form.getFieldValue("packTime")) : 100
                    }
                  });else {
                    if (record1018.deviceType == 25) {
                      var local1019 = vm1012.buildFinsConfig(vm1012.form);
                      if (!local1019) return;
                      record1018.timeout = local1019.fins.timeoutMs;
                      record1018.extra = JSON.stringify(local1019);
                    } else {
                      if (record1018.deviceType == 520) {
                        var local1020 = vm1012.buildEthernetIPConfig(vm1012.form);
                        if (!local1020) return;
                        record1018.timeout = local1020.ethernetip.timeoutMs;
                        record1018.extra = JSON.stringify(local1020);
                      } else {
                        if (record1018.deviceType == 530) {
                          var local1021 = vm1012.buildCOMLIConfig(vm1012.form);
                          if (!local1021) return;
                          record1018.timeout = local1021.comli.timeoutMs;
                          record1018.extra = JSON.stringify(local1021);
                        } else {
                          if (record1018.deviceType == 20) record1018.extra = JSON.stringify({
                            Mqtt: {
                              ClientID: vm1012.form.getFieldValue("ClientID")
                            }
                          });else {
                            if (record1018.deviceType == 30) record1018.extra = JSON.stringify({
                              DLT645: {
                                IPAddress: vm1012.form.getFieldValue("IPAddress") ? vm1012.form.getFieldValue("IPAddress") : null,
                                Port: vm1012.form.getFieldValue("Port") ? vm1012.form.getFieldValue("Port") : null,
                                RegisterPack: vm1012.form.getFieldValue("RegisterPack") ? parseInt(vm1012.form.getFieldValue("RegisterPack")) : -1,
                                ConnectAddress: vm1012.form.getFieldValue("ConnectAddress"),
                                OperatorCode: vm1012.form.getFieldValue("OperatorCode"),
                                Password: vm1012.form.getFieldValue("Password"),
                                BeforeCode: vm1012.form.getFieldValue("BeforeCode"),
                                packTime: vm1012.form.getFieldValue("packTime") ? parseInt(vm1012.form.getFieldValue("packTime")) : 100
                              }
                            });else {
                              if (record1018.deviceType == 40) record1018.extra = JSON.stringify({
                                IEC104: {
                                  IPAddress: vm1012.form.getFieldValue("IPAddress") ? vm1012.form.getFieldValue("IPAddress") : "127.0.0.1",
                                  Port: vm1012.form.getFieldValue("Port") ? vm1012.form.getFieldValue("Port") : 2404,
                                  DeviceAddress: vm1012.form.getFieldValue("DeviceAddress") ? vm1012.form.getFieldValue("DeviceAddress") : 1
                                }
                              });else {
                                if (record1018.deviceType == 350) record1018.extra = JSON.stringify({
                                  IEC61850: {
                                    IPAddress: vm1012.form.getFieldValue("IEC61850EndPoint") ? vm1012.form.getFieldValue("IEC61850EndPoint") : "127.0.0.1",
                                    Port: vm1012.form.getFieldValue("IEC61850Port") ? vm1012.form.getFieldValue("IEC61850Port") : 102
                                  }
                                });else {
                                  if (record1018.deviceType == 470) record1018.extra = JSON.stringify({
                                    HJ212: {
                                      DeviceSN: vm1012.form.getFieldValue("HJ212DeviceSN") ? vm1012.form.getFieldValue("HJ212DeviceSN") : "",
                                      PW: vm1012.form.getFieldValue("HJ212PW") ? vm1012.form.getFieldValue("HJ212PW") : ""
                                    }
                                  });else {
                                    if (record1018.deviceType == 531) record1018.extra = JSON.stringify({
                                      SL651: {
                                        StationCode: vm1012.form.getFieldValue("SL651StationCode") ? vm1012.form.getFieldValue("SL651StationCode") : "",
                                        Password: vm1012.form.getFieldValue("SL651Password") ? vm1012.form.getFieldValue("SL651Password") : "",
                                        CenterAddr: vm1012.form.getFieldValue("SL651CenterAddr") ? vm1012.form.getFieldValue("SL651CenterAddr") : 1
                                      }
                                    });else {
                                      if (record1018.deviceType == 490) record1018.extra = JSON.stringify({
                                        CJT188: {
                                          IPAddress: vm1012.form.getFieldValue("IPAddress") ? vm1012.form.getFieldValue("IPAddress") : null,
                                          Port: vm1012.form.getFieldValue("Port") ? vm1012.form.getFieldValue("Port") : null,
                                          RegisterPack: vm1012.form.getFieldValue("RegisterPack") ? parseInt(vm1012.form.getFieldValue("RegisterPack")) : -1,
                                          ConnectAddress: vm1012.form.getFieldValue("ConnectAddress")
                                        }
                                      });else {
                                        if (record1018.deviceType == 500) record1018.extra = JSON.stringify({
                                          BACnet: {
                                            IPAddress: vm1012.form.getFieldValue("BACnetIPAddress") ? vm1012.form.getFieldValue("BACnetIPAddress") : "127.0.0.1",
                                            Port: vm1012.form.getFieldValue("BACnetPort") ? parseInt(vm1012.form.getFieldValue("BACnetPort")) : 48089
                                          }
                                        });else {
                                          if (record1018.deviceType == 540) {
                                            if (!String(vm1012.form.getFieldValue("GBDeviceId") || "").trim()) return void vm1012.$message.error(vm1012.$t("SystemParams.GB28181Server.DeviceFromRegisterOnly"));
                                            record1018.extra = vm1012.buildGB28181Extra(function (param1027) {
                                              return vm1012.form.getFieldValue(param1027);
                                            });
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          } else vm1012.isDevice == 0 && (record1018 = {
            type: 0,
            name: vm1012.form.getFieldValue("name"),
            description: vm1012.form.getFieldValue("description"),
            configUid: vm1012.form.getFieldValue("configurationModel"),
            PageUUID: vm1012.form.getFieldValue("configurationPageUUID")
          });
          vm1012.$refs.deviceTree.checkIsEmpty() || null == vm1012.selectNode ? record1018.pid = 0 : record1018.pid = vm1012.selectNode.value.sid;
          vm1012.$message.loading({
            content: "Waiting...",
            loadingKey: local611,
            duration: 0
          });
          module_606.f(record1018).then(function (param1029) {
            param1029.data.code == 0 ? (vm1013.$refs.deviceTree.getMonitorTree(), vm1013.getMonitorTree(), vm1013.visible = false, vm1013.$message.success(vm1013.$t("device.DeviceAddSuccess"))) : param1029.data.code == 3001 ? vm1013.$message.error(vm1013.$t("device.DeviceExist")) : param1029.data.code == 3003 ? vm1013.$message.error(vm1013.$t("device.DeviceAddressExist")) : vm1013.$message.error(vm1013.$t("device.DeviceAddFailed"));
            setTimeout(function () {
              vm1013.$message.destroy();
            }, 500);
          }).catch(function () {
            vm1013.$message.error(vm1013.$t("device.DeviceAddFailed"));
            setTimeout(function () {
              vm1013.$message.destroy();
            }, 500);
          });
        }
      });
    },
    testAddFinsConnection: function () {
      this.TestConnect("add");
    },
    testEditFinsConnection: function () {
      this.TestConnect("edit");
    },
    testAddEthernetIPConnection: function () {
      this.TestConnect("add");
    },
    testEditEthernetIPConnection: function () {
      this.TestConnect("edit");
    },
    TestConnect: function (param1031) {
      if (!this.isTesting) {
        var vm1032 = this,
          record1033 = {
            deviceType: "add" == param1031 ? parseInt(this.form.getFieldValue("DeviceType")) : parseInt(this.editForm.getFieldValue("DeviceType"))
          };
        if ("add" == param1031) {
          if (record1033.deviceType == 1) record1033.IP = this.form.getFieldValue("agentIpaddress") ? this.form.getFieldValue("agentIpaddress") : null;else {
            if (record1033.deviceType == 2) record1033.IP = this.form.getFieldValue("IPAddress") ? this.form.getFieldValue("IPAddress") : null;else {
              if (record1033.deviceType == 3) record1033.IP = this.form.getFieldValue("OPCUAEndPoint") ? this.form.getFieldValue("OPCUAEndPoint") : null;else {
                if (record1033.deviceType == 15) record1033.IP = this.form.getFieldValue("IPAddress") ? this.form.getFieldValue("IPAddress") : null;else {
                  if (record1033.deviceType == 25) {
                    var local1034 = this.buildFinsConfig(this.form);
                    if (!local1034) return;
                    record1033.IP = local1034.fins.ip;
                    record1033.extra = JSON.stringify(local1034);
                  } else {
                    if (record1033.deviceType == 520) {
                      var local1035 = this.buildEthernetIPConfig(this.form);
                      if (!local1035) return;
                      record1033.IP = local1035.ethernetip.ip;
                      record1033.extra = JSON.stringify(local1035);
                    } else {
                      if (record1033.deviceType == 530) {
                        var local1036 = this.buildCOMLIConfig(this.form);
                        if (!local1036) return;
                        record1033.IP = "tcp" === local1036.comli.transport ? local1036.comli.ip : local1036.comli.serialPort;
                        record1033.extra = JSON.stringify(local1036);
                      } else record1033.deviceType == 30 || record1033.deviceType == 40 ? record1033.IP = this.form.getFieldValue("IPAddress") ? this.form.getFieldValue("IPAddress") : null : record1033.deviceType == 350 ? record1033.IP = this.form.getFieldValue("IEC61850EndPoint") ? this.form.getFieldValue("IEC61850EndPoint") : null : record1033.IP = null;
                    }
                  }
                }
              }
            }
          }
        } else {
          if (record1033.deviceType == 1) record1033.IP = this.editForm.getFieldValue("agentIpaddress") ? this.editForm.getFieldValue("agentIpaddress") : null;else {
            if (record1033.deviceType == 2) record1033.IP = this.editForm.getFieldValue("IPAddress") ? this.editForm.getFieldValue("IPAddress") : null;else {
              if (record1033.deviceType == 3) record1033.IP = this.editForm.getFieldValue("OPCUAEndPoint") ? this.editForm.getFieldValue("OPCUAEndPoint") : null;else {
                if (record1033.deviceType == 15) record1033.IP = this.editForm.getFieldValue("IPAddress") ? this.editForm.getFieldValue("IPAddress") : null;else {
                  if (record1033.deviceType == 25) {
                    var local1037 = this.buildFinsConfig(this.editForm);
                    if (!local1037) return;
                    record1033.IP = local1037.fins.ip;
                    record1033.extra = JSON.stringify(local1037);
                  } else {
                    if (record1033.deviceType == 520) {
                      var local1038 = this.buildEthernetIPConfig(this.editForm);
                      if (!local1038) return;
                      record1033.IP = local1038.ethernetip.ip;
                      record1033.extra = JSON.stringify(local1038);
                    } else {
                      if (record1033.deviceType == 530) {
                        var local1039 = this.buildCOMLIConfig(this.editForm);
                        if (!local1039) return;
                        record1033.IP = "tcp" === local1039.comli.transport ? local1039.comli.ip : local1039.comli.serialPort;
                        record1033.extra = JSON.stringify(local1039);
                      } else record1033.deviceType == 30 || record1033.deviceType == 40 ? record1033.IP = this.editForm.getFieldValue("IPAddress") ? this.editForm.getFieldValue("IPAddress") : null : record1033.deviceType == 350 ? record1033.IP = this.editForm.getFieldValue("IEC61850EndPoint") ? this.editForm.getFieldValue("IEC61850EndPoint") : null : record1033.IP = null;
                    }
                  }
                }
              }
            }
          }
        }
        "" != record1033.IP && null != record1033.IP ? (this.isTesting = true, module_606.e(record1033).then(function (param1049) {
          param1049.data.code == 0 ? vm1032.$message.success(vm1032.$t("device.DeviceOnline")) : vm1032.$message.error(vm1032.$t("device.DeviceOffline"));
          vm1032.isTesting = false;
        }).catch(function () {
          vm1032.isTesting = false;
          vm1032.$message.error(vm1032.$t("device.DeviceOffline"));
        })) : vm1032.$message.error(vm1032.$t("device.DeviceNotIp"));
      }
    },
    editDeviceOrZone: function (param1051) {
      var vm1052 = this;
      param1051.preventDefault();
      this.editForm.validateFields(function (param1055) {
        if (!param1055) {
          var record1056 = {},
            local1057 = vm1052;
          if (vm1052.isDevice) {
            if ((record1056 = {
              uuid: vm1052.editUuid,
              editData: {
                type: 1,
                pid: vm1052.selectNodeSid,
                longitude: local1057.longitude.toString(),
                latitude: local1057.latitude.toString(),
                name: vm1052.editForm.getFieldValue("name"),
                muid: vm1052.editForm.getFieldValue("model"),
                configUid: vm1052.editForm.getFieldValue("configurationModel") || null,
                PageUUID: vm1052.editForm.getFieldValue("configurationPageUUID") || null,
                timeout: parseInt(vm1052.editForm.getFieldValue("timeout")),
                interval: parseInt(vm1052.editForm.getFieldValue("interval")),
                failedTimes: parseInt(vm1052.editForm.getFieldValue("failedTimes")),
                deviceType: parseInt(vm1052.editForm.getFieldValue("DeviceType")),
                description: vm1052.editForm.getFieldValue("description"),
                offlineClear: parseInt(vm1052.editForm.getFieldValue("offlineClear")),
                offlineDefaultValue: vm1052.editForm.getFieldValue("offlineDefaultValue")
              }
            }).editData.deviceType == 1) record1056.editData.extra = JSON.stringify({
              snmp: {
                ipaddress: vm1052.editForm.getFieldValue("agentIpaddress")
              }
            });else {
              if (record1056.editData.deviceType == 2) {
                if (void 0 !== vm1052.editForm.getFieldValue("RegisterPack") && (parseInt(vm1052.editForm.getFieldValue("RegisterPack")) <= 0 || parseInt(vm1052.editForm.getFieldValue("RegisterPack")) > 1000000)) return void local1057.$message.error(local1057.$t("device.DeviceAddIDError"));
                record1056.editData.extra = JSON.stringify({
                  modbus: {
                    IPAddress: vm1052.editForm.getFieldValue("IPAddress") ? vm1052.editForm.getFieldValue("IPAddress") : null,
                    Port: vm1052.editForm.getFieldValue("Port") ? vm1052.editForm.getFieldValue("Port") : null,
                    address: vm1052.editForm.getFieldValue("DeviceAddress"),
                    packTime: vm1052.editForm.getFieldValue("packTime") ? parseInt(vm1052.editForm.getFieldValue("packTime")) : 100,
                    RegisterPack: vm1052.editForm.getFieldValue("RegisterPack") ? parseInt(vm1052.editForm.getFieldValue("RegisterPack")) : -1
                  }
                });
              } else {
                if (record1056.editData.deviceType == 3) record1056.editData.extra = JSON.stringify({
                  OpcuaExtraData: {
                    endpoint: vm1052.editForm.getFieldValue("OPCUAEndPoint")
                  }
                });else {
                  if (record1056.editData.deviceType == 15) record1056.editData.extra = JSON.stringify({
                    SimS7: {
                      IpAddress: vm1052.editForm.getFieldValue("IPAddress"),
                      Slot: vm1052.editForm.getFieldValue("Slot"),
                      Rack: vm1052.editForm.getFieldValue("Rack"),
                      packTime: vm1052.editForm.getFieldValue("packTime") ? parseInt(vm1052.editForm.getFieldValue("packTime")) : 100
                    }
                  });else {
                    if (record1056.editData.deviceType == 25) {
                      var local1058 = vm1052.buildFinsConfig(vm1052.editForm);
                      if (!local1058) return;
                      record1056.editData.timeout = local1058.fins.timeoutMs;
                      record1056.editData.extra = JSON.stringify(local1058);
                    } else {
                      if (record1056.editData.deviceType == 520) {
                        var local1059 = vm1052.buildEthernetIPConfig(vm1052.editForm);
                        if (!local1059) return;
                        record1056.editData.timeout = local1059.ethernetip.timeoutMs;
                        record1056.editData.extra = JSON.stringify(local1059);
                      } else {
                        if (record1056.editData.deviceType == 530) {
                          var local1060 = vm1052.buildCOMLIConfig(vm1052.editForm);
                          if (!local1060) return;
                          record1056.editData.timeout = local1060.comli.timeoutMs;
                          record1056.editData.extra = JSON.stringify(local1060);
                        } else record1056.editData.deviceType == 20 ? record1056.editData.extra = JSON.stringify({
                          Mqtt: {
                            ClientID: vm1052.editForm.getFieldValue("ClientID")
                          }
                        }) : record1056.editData.deviceType == 30 ? record1056.editData.extra = JSON.stringify({
                          DLT645: {
                            IPAddress: vm1052.editForm.getFieldValue("IPAddress") ? vm1052.editForm.getFieldValue("IPAddress") : null,
                            Port: vm1052.editForm.getFieldValue("Port") ? vm1052.editForm.getFieldValue("Port") : null,
                            RegisterPack: vm1052.editForm.getFieldValue("RegisterPack") ? parseInt(vm1052.editForm.getFieldValue("RegisterPack")) : -1,
                            ConnectAddress: vm1052.editForm.getFieldValue("ConnectAddress"),
                            OperatorCode: vm1052.editForm.getFieldValue("OperatorCode"),
                            Password: vm1052.editForm.getFieldValue("Password"),
                            BeforeCode: vm1052.editForm.getFieldValue("BeforeCode"),
                            packTime: vm1052.editForm.getFieldValue("packTime") ? parseInt(vm1052.editForm.getFieldValue("packTime")) : 100
                          }
                        }) : record1056.editData.deviceType == 40 ? record1056.editData.extra = JSON.stringify({
                          IEC104: {
                            IPAddress: vm1052.editForm.getFieldValue("IPAddress") ? vm1052.editForm.getFieldValue("IPAddress") : null,
                            Port: vm1052.editForm.getFieldValue("Port") ? vm1052.editForm.getFieldValue("Port") : null,
                            DeviceAddress: vm1052.editForm.getFieldValue("DeviceAddress") ? vm1052.editForm.getFieldValue("DeviceAddress") : 1
                          }
                        }) : record1056.editData.deviceType == 350 ? record1056.editData.extra = JSON.stringify({
                          IEC61850: {
                            IPAddress: vm1052.editForm.getFieldValue("IEC61850EndPoint") ? vm1052.editForm.getFieldValue("IEC61850EndPoint") : "127.0.0.1",
                            Port: vm1052.editForm.getFieldValue("IEC61850Port") ? vm1052.editForm.getFieldValue("IEC61850Port") : 102
                          }
                        }) : record1056.editData.deviceType == 470 ? record1056.editData.extra = JSON.stringify({
                          HJ212: {
                            DeviceSN: vm1052.editForm.getFieldValue("HJ212DeviceSN") ? vm1052.editForm.getFieldValue("HJ212DeviceSN") : "",
                            PW: vm1052.editForm.getFieldValue("HJ212PW") ? vm1052.editForm.getFieldValue("HJ212PW") : ""
                          }
                        }) : record1056.editData.deviceType == 531 ? record1056.editData.extra = JSON.stringify({
                          SL651: {
                            StationCode: vm1052.editForm.getFieldValue("SL651StationCode") ? vm1052.editForm.getFieldValue("SL651StationCode") : "",
                            Password: vm1052.editForm.getFieldValue("SL651Password") ? vm1052.editForm.getFieldValue("SL651Password") : "",
                            CenterAddr: vm1052.editForm.getFieldValue("SL651CenterAddr") ? vm1052.editForm.getFieldValue("SL651CenterAddr") : 1
                          }
                        }) : record1056.editData.deviceType == 490 ? record1056.editData.extra = JSON.stringify({
                          CJT188: {
                            IPAddress: vm1052.editForm.getFieldValue("IPAddress") ? vm1052.editForm.getFieldValue("IPAddress") : null,
                            Port: vm1052.editForm.getFieldValue("Port") ? vm1052.editForm.getFieldValue("Port") : null,
                            RegisterPack: vm1052.editForm.getFieldValue("RegisterPack") ? parseInt(vm1052.editForm.getFieldValue("RegisterPack")) : -1,
                            ConnectAddress: vm1052.editForm.getFieldValue("ConnectAddress")
                          }
                        }) : record1056.editData.deviceType == 500 ? record1056.editData.extra = JSON.stringify({
                          BACnet: {
                            IPAddress: vm1052.editForm.getFieldValue("BACnetIPAddress") ? vm1052.editForm.getFieldValue("BACnetIPAddress") : "127.0.0.1",
                            Port: vm1052.editForm.getFieldValue("BACnetPort") ? parseInt(vm1052.editForm.getFieldValue("BACnetPort")) : 48089
                          }
                        }) : record1056.editData.deviceType == 540 && (record1056.editData.extra = vm1052.buildGB28181Extra(function (param1067) {
                          return vm1052.editForm.getFieldValue(param1067);
                        }));
                      }
                    }
                  }
                }
              }
            }
          } else record1056 = {
            uuid: vm1052.editUuid,
            editData: {
              type: 0,
              name: vm1052.editForm.getFieldValue("name"),
              description: vm1052.editForm.getFieldValue("description"),
              configUid: vm1052.editForm.getFieldValue("configurationModel") || null,
              PageUUID: vm1052.editForm.getFieldValue("configurationPageUUID") || null
            }
          };
          vm1052.$message.loading({
            content: "Waiting...",
            loadingKey: local611,
            duration: 0
          });
          module_606.i(record1056).then(function (param1069) {
            local1057.$message.destroy();
            param1069.data.code == 0 ? (local1057.$refs.deviceTree.getMonitorTree(), local1057.getMonitorTree(), local1057.visible = false, local1057.$message.success(local1057.$t("monitor.EditSuccess"))) : local1057.$message.error(local1057.$t("monitor.EditFailed"));
            setTimeout(function () {
              local1057.$message.destroy();
            }, 1000);
          });
        }
      });
    },
    onSelect: function (param1071) {
      var local1072 = param1071.info;
      this.selectNode = local1072;
      this.selectNode.value.type == 1 ? (this.isDevice = true, this.goToEdit(this.selectNode.value)) : (this.editIsDevice = false, this.isDevice = false, this.selectKey = param1071.key, this.tableDataSource = param1071.tableList);
    },
    getModelList: function () {
      var vm1075 = this;
      this.modelList = [];
      var local1076 = Number(this.DeviceType),
        record1077 = {
          type: local1076
        };
      (local1076 === 25 ? module_602.i({}) : local1076 === 520 ? module_603.h({}) : local1076 === 530 ? module_604.h({}) : local1076 === 531 ? module_605.h({}) : module_601.j(record1077)).then(function (param1081) {
        var record1082 = {};
        if (null != param1081.data.list) {
          for (var local1083 = 0; local1083 < param1081.data.list.length; local1083++) {
            record1082.uuid = param1081.data.list[local1083].uuid;
            record1082.modelName = param1081.data.list[local1083].name;
            record1082.modbusConnectType = param1081.data.list[local1083].modbusConnectType;
            record1082.DLT645ConnectType = param1081.data.list[local1083].DLT645ConnectType;
            record1082.CJT188ConnectType = param1081.data.list[local1083].CJT188ConnectType;
            vm1075.modelList.push(record1082);
            record1082 = {};
          }
        }
      }).catch(function () {
        vm1075.modelList = [];
      });
    },
    goToEdit: function (param1087) {
      if (this.editForm.resetFields(), this.editFinsTransport = "udp", this.editFinsPLCSeries = "Other", this.editComliTransport = "serial", this.editUuid = param1087.uuid, this.editType = param1087.type, this.editIsDevice = true, this.selectNodeKey = param1087.uuid, this.selectNodeSid = param1087.pid, "" != param1087.configUid && this.GetDisplayPage(param1087.configUid), param1087.type == 1) {
        this.isDevice = true;
        var vm1088 = this;
        this.DeviceType = param1087.deviceType;
        var record1089 = {};
        try {
          record1089 = JSON.parse(param1087.extra);
        } catch (local1095) {
          record1089 = {};
        }
        record1089 && "object" === module_600.a(record1089) && !Array.isArray(record1089) || (record1089 = {});
        vm1088.longitude = param1087.longitude;
        vm1088.latitude = param1087.latitude;
        this.getModelList();
        this.$message.loading(this.$t("monitor.loading"), 0.5);
        setTimeout(function () {
          if (vm1088.editForm.setFieldsValue({
            name: param1087.name,
            DeviceType: param1087.deviceType,
            model: param1087.muid,
            configurationModel: param1087.configUid,
            configurationPageUUID: param1087.PageUUID,
            description: param1087.description,
            timeout: param1087.timeout.toString(),
            interval: param1087.interval.toString(),
            failedTimes: param1087.failedTimes.toString(),
            offlineClear: param1087.offlineClear.toString(),
            offlineDefaultValue: param1087.offlineDefaultValue
          }), param1087.deviceType == 1) vm1088.editForm.setFieldsValue({
            agentIpaddress: record1089.snmp.ipaddress
          });else {
            if (param1087.deviceType == 2) {
              vm1088.editForm.setFieldsValue({
                DeviceAddress: record1089.modbus.address,
                packTime: record1089.modbus.packTime ? record1089.modbus.packTime : 100
              });
              void 0 !== record1089.modbus.RegisterPack && -1 != record1089.modbus.RegisterPack ? (vm1088.modbusConnectType = "TCPServer", vm1088.$nextTick(function () {
                vm1088.RegisterPackByte = vm1088.Value2Bytes(record1089.modbus.RegisterPack);
                vm1088.editForm.setFieldsValue({
                  RegisterPack: record1089.modbus.RegisterPack
                });
              })) : null != record1089.modbus.IPAddress && null != record1089.modbus.Port ? (vm1088.modbusConnectType = "TCPClient", vm1088.$nextTick(function () {
                vm1088.editForm.setFieldsValue({
                  IPAddress: record1089.modbus.IPAddress,
                  Port: record1089.modbus.Port
                });
              })) : vm1088.modbusConnectType = "";
            } else {
              if (param1087.deviceType == 3) vm1088.editForm.setFieldsValue({
                OPCUAEndPoint: record1089.OpcuaExtraData.endpoint
              });else {
                if (param1087.deviceType == 5) vm1088.editForm.setFieldsValue({
                  DeviceFlag: param1087.uuid
                });else {
                  if (param1087.deviceType == 15) vm1088.editForm.setFieldsValue({
                    IPAddress: record1089.SimS7.IpAddress,
                    Slot: record1089.SimS7.Slot,
                    Rack: record1089.SimS7.Rack,
                    packTime: record1089.SimS7.packTime ? record1089.SimS7.packTime : 100
                  });else {
                    if (param1087.deviceType == 25) {
                      var local1097 = record1089.fins && "object" === module_600.a(record1089.fins) && !Array.isArray(record1089.fins) ? record1089.fins : {};
                      vm1088.editFinsTransport = "tcp" === String(local1097.transport || "").trim().toLowerCase() ? "tcp" : "udp";
                      vm1088.editFinsPLCSeries = "CP1" === String(local1097.plcSeries || "").trim().toUpperCase() ? "CP1" : "Other";
                      var local1098 = "CP1" === vm1088.editFinsPLCSeries ? 499 : 999,
                        local1099 = "CP1" === vm1088.editFinsPLCSeries ? 496 : 996,
                        record1100 = {
                          FinsTransport: vm1088.editFinsTransport,
                          FinsIP: String(local1097.ip || "").trim(),
                          FinsPort: vm1088.finsIntegerOrDefault(local1097.port, 9600, 1, 65535),
                          FinsTimeout: vm1088.finsIntegerOrDefault(local1097.timeoutMs, 1000, 100, 60000),
                          FinsRetry: vm1088.finsIntegerOrDefault(local1097.retry, 2, 0, 10),
                          FinsPLCSeries: vm1088.editFinsPLCSeries,
                          FinsMaxReadWords: vm1088.finsIntegerOrDefault(local1097.maxReadWords, local1098, 1, local1098),
                          FinsMaxWriteWords: vm1088.finsIntegerOrDefault(local1097.maxWriteWords, local1099, 1, local1099)
                        };
                      vm1088.$nextTick(function () {
                        return vm1088.editForm.setFieldsValue(record1100);
                      });
                    } else {
                      if (param1087.deviceType == 520) {
                        var local1101 = record1089.ethernetip && "object" === module_600.a(record1089.ethernetip) ? record1089.ethernetip : {};
                        vm1088.$nextTick(function () {
                          return vm1088.editForm.setFieldsValue({
                            EthernetIPIP: String(local1101.ip || "").trim(),
                            EthernetIPPort: vm1088.finsIntegerOrDefault(local1101.port, 44818, 1, 65535),
                            EthernetIPSlot: vm1088.finsIntegerOrDefault(local1101.slot, 0, 0, 255),
                            EthernetIPTimeout: vm1088.finsIntegerOrDefault(local1101.timeoutMs, 1000, 100, 60000)
                          });
                        });
                      } else {
                        if (param1087.deviceType == 530) {
                          var local1102 = record1089.comli && "object" === module_600.a(record1089.comli) ? record1089.comli : {};
                          vm1088.editComliTransport = "tcp" === String(local1102.transport || "").toLowerCase() ? "tcp" : "serial";
                          vm1088.$nextTick(function () {
                            return vm1088.editForm.setFieldsValue({
                              COMLITransport: vm1088.editComliTransport,
                              COMLIStation: vm1088.finsIntegerOrDefault(local1102.station, 1, 1, 247),
                              COMLIIP: String(local1102.ip || "").trim(),
                              COMLIPort: vm1088.finsIntegerOrDefault(local1102.port, 5000, 1, 65535),
                              COMLISerialPort: String(local1102.serialPort || "").trim(),
                              COMLIBaudRate: vm1088.finsIntegerOrDefault(local1102.baudRate, 9600, 300, 4000000),
                              COMLIDataBits: 8,
                              COMLIParity: ["none", "odd", "even"].includes(local1102.parity) ? local1102.parity : "odd",
                              COMLIStopBits: ["1", "1.5", "2"].includes(String(local1102.stopBits)) ? String(local1102.stopBits) : "1",
                              COMLITimeout: vm1088.finsIntegerOrDefault(local1102.timeoutMs, 1000, 100, 60000),
                              COMLIRetry: vm1088.finsIntegerOrDefault(local1102.retry, 2, 0, 10),
                              COMLICommandInterval: vm1088.finsIntegerOrDefault(local1102.commandIntervalMs, 0, 0, 60000),
                              COMLIProbeArea: vm1088.finsIntegerOrDefault(local1102.probeArea, 0, 0, 1),
                              COMLIProbeAddress: vm1088.finsIntegerOrDefault(local1102.probeAddress, 0, 0, "1" === String(local1102.probeArea) ? 3071 : 16383)
                            });
                          });
                        } else {
                          if (param1087.deviceType == 20) vm1088.editForm.setFieldsValue({
                            ClientID: record1089.Mqtt.ClientID
                          });else {
                            if (param1087.deviceType == 30) {
                              vm1088.editForm.setFieldsValue({
                                ConnectAddress: record1089.DLT645.ConnectAddress,
                                OperatorCode: record1089.DLT645.OperatorCode,
                                Password: record1089.DLT645.Password,
                                BeforeCode: record1089.DLT645.BeforeCode,
                                packTime: record1089.DLT645.packTime ? record1089.DLT645.packTime : 100
                              });
                              void 0 !== record1089.DLT645.RegisterPack && -1 != record1089.DLT645.RegisterPack ? (vm1088.DLT645ConnectType = "TCPServer", vm1088.$nextTick(function () {
                                vm1088.RegisterPackByte = vm1088.Value2Bytes(record1089.DLT645.RegisterPack);
                                vm1088.editForm.setFieldsValue({
                                  RegisterPack: record1089.DLT645.RegisterPack
                                });
                              })) : null != record1089.DLT645.IPAddress && null != record1089.DLT645.Port ? (vm1088.DLT645ConnectType = "TCPClient", vm1088.$nextTick(function () {
                                vm1088.editForm.setFieldsValue({
                                  IPAddress: record1089.DLT645.IPAddress,
                                  Port: record1089.DLT645.Port
                                });
                              })) : vm1088.DLT645ConnectType = "";
                            } else {
                              if (param1087.deviceType == 40) vm1088.editForm.setFieldsValue({
                                IPAddress: record1089.IEC104.IPAddress,
                                Port: record1089.IEC104.Port,
                                DeviceAddress: record1089.IEC104.DeviceAddress
                              });else {
                                if (param1087.deviceType == 350) vm1088.editForm.setFieldsValue({
                                  IEC61850EndPoint: record1089.IEC61850.IPAddress,
                                  IEC61850Port: record1089.IEC61850.Port
                                });else {
                                  if (param1087.deviceType == 470) vm1088.editForm.setFieldsValue({
                                    HJ212DeviceSN: record1089.HJ212.DeviceSN,
                                    HJ212PW: record1089.HJ212.PW
                                  });else {
                                    if (param1087.deviceType == 531) vm1088.editForm.setFieldsValue({
                                      SL651StationCode: record1089.SL651 ? record1089.SL651.StationCode : "",
                                      SL651Password: record1089.SL651 ? record1089.SL651.Password : "",
                                      SL651CenterAddr: record1089.SL651 && record1089.SL651.CenterAddr ? record1089.SL651.CenterAddr : 1
                                    });else {
                                      if (param1087.deviceType == 490) {
                                        vm1088.editForm.setFieldsValue({
                                          ConnectAddress: record1089.CJT188.ConnectAddress
                                        });
                                        void 0 !== record1089.CJT188.RegisterPack && -1 != record1089.CJT188.RegisterPack ? (vm1088.CJT188ConnectType = "TCPServer", vm1088.$nextTick(function () {
                                          vm1088.RegisterPackByte = vm1088.Value2Bytes(record1089.CJT188.RegisterPack);
                                          vm1088.editForm.setFieldsValue({
                                            RegisterPack: record1089.CJT188.RegisterPack
                                          });
                                        })) : null != record1089.CJT188.IPAddress && null != record1089.CJT188.Port ? (vm1088.CJT188ConnectType = "TCPClient", vm1088.$nextTick(function () {
                                          vm1088.editForm.setFieldsValue({
                                            IPAddress: record1089.CJT188.IPAddress,
                                            Port: record1089.CJT188.Port
                                          });
                                        })) : vm1088.CJT188ConnectType = "";
                                      } else {
                                        if (param1087.deviceType == 500) vm1088.editForm.setFieldsValue({
                                          BACnetIPAddress: record1089.BACnet.IPAddress,
                                          BACnetPort: record1089.BACnet.Port
                                        });else {
                                          if (param1087.deviceType == 540) {
                                            var local1103 = record1089.gb28181 || {};
                                            vm1088.editForm.setFieldsValue({
                                              GBDeviceId: local1103.deviceId || "",
                                              GBChannelId: local1103.channelId || ""
                                            });
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }, 500);
      } else {
        this.isDevice = false;
        var vm1090 = this;
        this.$message.loading(this.$t("monitor.loading"), 0.5);
        setTimeout(function () {
          vm1090.editForm.setFieldsValue({
            name: param1087.name,
            configurationModel: param1087.configUid,
            configurationPageUUID: param1087.PageUUID,
            description: param1087.description
          });
        }, 500);
      }
    },
    goToCopy: function (param1111) {
      this.CopyUuid = param1111.uuid;
      this.CopyType = param1111.type;
      this.CopyDeviceType = param1111.deviceType;
      this.CopyVisible = true;
    },
    changeDeviceType: function (param1113) {
      var vm1114 = this;
      this.DeviceType = param1113;
      param1113 == 25 && (this.finsTransport = "udp", this.finsPLCSeries = "Other", this.$nextTick(function () {
        return vm1114.form.setFieldsValue({
          FinsTransport: "udp",
          FinsIP: "",
          FinsPort: 9600,
          FinsTimeout: 1000,
          FinsRetry: 2,
          FinsPLCSeries: "Other",
          FinsMaxReadWords: 999,
          FinsMaxWriteWords: 996,
          EthernetIPIP: "",
          EthernetIPPort: 44818,
          EthernetIPSlot: 0,
          EthernetIPTimeout: 1000
        });
      }));
      param1113 == 520 && this.$nextTick(function () {
        return vm1114.form.setFieldsValue({
          EthernetIPIP: "",
          EthernetIPPort: 44818,
          EthernetIPSlot: 0,
          EthernetIPTimeout: 1000
        });
      });
      param1113 == 530 && (this.comliTransport = "serial", this.$nextTick(function () {
        return vm1114.form.setFieldsValue({
          COMLITransport: "serial",
          COMLIStation: 1,
          COMLIIP: "",
          COMLIPort: 5000,
          COMLISerialPort: "",
          COMLIBaudRate: 9600,
          COMLIDataBits: 8,
          COMLIParity: "odd",
          COMLIStopBits: "1",
          COMLITimeout: 1000,
          COMLIRetry: 2,
          COMLICommandInterval: 0,
          COMLIProbeArea: 0,
          COMLIProbeAddress: 0
        });
      }));
      this.getModelList();
    },
    changeModelType: function (param1117) {
      for (var local1118 = 0; local1118 < this.modelList.length; local1118++) if (this.modelList[local1118].uuid == param1117) return this.modbusConnectType = this.modelList[local1118].modbusConnectType, this.DLT645ConnectType = this.modelList[local1118].DLT645ConnectType, void (this.CJT188ConnectType = this.modelList[local1118].CJT188ConnectType);
      this.CJT188ConnectType = "";
      this.DLT645ConnectType = "";
      this.modbusConnectType = "";
    },
    deleteRecord: function (param1121, param1122) {
      if (param1122 != 1 && this.$refs.deviceTree.checkZoneHavedDevice(param1121)) return void this.$message.error(this.$t("monitor.ZoneHavedDevice"));
      var record1123 = {
          uuid: param1121
        },
        vm1124 = this;
      this.$message.loading({
        content: "Waiting...",
        loadingKey: local611,
        duration: 0
      });
      module_606.h(record1123).then(function (param1129) {
        vm1124.$message.destroy();
        param1129.data.code == 0 ? (vm1124.$message.success(vm1124.$t("dataModel.deleteSuccess")), vm1124.tableDataSource = vm1124.tableDataSource.filter(function (param1131) {
          return param1131.key !== param1121;
        }), vm1124.selectedRows = vm1124.selectedRows.filter(function (param1133) {
          return param1133.key !== param1121;
        }), vm1124.$refs.deviceTree.getMonitorTree(), vm1124.editUuid === param1121 && vm1124.backZoneList()) : vm1124.$message.error(vm1124.$t("dataModel.deleteFailed"));
      }).catch(function () {
        vm1124.$message.destroy();
        vm1124.$message.error(vm1124.$t("dataModel.deleteFailed"));
      });
    },
    backZoneList: function () {
      this.editIsDevice = false;
      this.editUuid = "";
    },
    updateTable: function (param1135) {
      this.tableDataSource = param1135;
    },
    SetDeviceEnable: function (param1137, param1138, param1139, param1140) {
      var vm1141 = this,
        record1142 = {
          uuid: param1138,
          editData: {
            IsEnable: param1137 ? 1 : 0,
            name: param1140,
            deviceType: param1139
          }
        };
      this.$message.loading({
        content: "Waiting...",
        loadingKey: local611,
        duration: 0
      });
      module_606.d(record1142).then(function (param1149) {
        vm1141.$message.destroy();
        param1149.data.code == 0 ? (vm1141.$refs.deviceTree.getMonitorTree(), vm1141.visible = false, vm1141.$message.success(vm1141.$t("monitor.EditSuccess"))) : vm1141.$message.error(vm1141.$t("monitor.EditFailed"));
        setTimeout(function () {
          vm1141.$message.destroy();
        }, 1000);
      });
    }
  }
};</script>
<style src="@/styles/chunks/chunk-a708ab88.css"></style>
