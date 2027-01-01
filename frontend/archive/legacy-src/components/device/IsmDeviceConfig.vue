<template>
<div>
  <a-layout style="height: 100%" id="components-layout-demo-side">
    <a-drawer :title="isDevice?$t('monitor.AddDevice'):$t('monitor.AddZone')" :width="720" :visible="visible" :body-style="{paddingBottom:'80px'}" :after-visible-change="afterVisibleChange" @close="onClose">
      <template v-if="isDevice">
        <a-form :form="form" layout="vertical">
          <a-row :gutter="16">
            <a-col :span="12">
              <a-form-item :label="$t('device.deviceName')">
                <a-input v-decorator="['name',{rules:[{required:true,validator:isValidateTxtNonSpec,message:$t('device.deviceNameVal')}]}]">
                </a-input>
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item :label="$t('monitor.DeviceType')">
                <a-select :disabled="edit" v-decorator="['DeviceType',{rules:[{required:true,message:$t('monitor.DeviceType')}]}]" @change="changeDeviceType">
                  <template v-for="(item, index) in supportDeviceList">
                    <template v-if="540!==item.type">
                      <a-select-option :value="item.type" :key="index">
                        {{ $t(item.name) }}</a-select-option>
                      </template>
                    </template>
                  </a-select>
                </a-form-item>
              </a-col>
            </a-row>
            <a-row :gutter="16">
              <a-col :span="12">
                <a-form-item :label="$t('device.deviceModelName')">
                  <a-select :disabled="edit||540==DeviceType" v-decorator="['model',{rules:[{required:540!=DeviceType,message:$t('device.deviceModelName')}]}]" @select="changeModelType">
                    <template v-for="(item, index) in modelList">
                      <a-select-option :value="item.uuid" :key="index">
                        {{ item.modelName }}</a-select-option>
                      </template>
                    </a-select>
                  </a-form-item>
                </a-col>
                <a-col style="display: none" :span="12">
                  <a-form-item :label="$t('device.deviceConfigurationModelName')">
                    <a-select :disabled="edit" v-decorator="['configurationModel',{rules:[{required:false,message:$t('device.deviceConfigurationModelName')}]}]" @select="GetDisplayPage">
                      <template v-for="(item, index) in configurationModel">
                        <a-select-option :value="item.uuid" :key="index">
                          {{ item.name }}</a-select-option>
                        </template>
                      </a-select>
                    </a-form-item>
                  </a-col>
                  <a-col style="display: none" :span="12">
                    <a-form-item :label="$t('device.deviceConfigurationPageName')">
                      <a-select :disabled="edit" v-decorator="['configurationPageUUID',{rules:[{required:false,message:$t('device.deviceConfigurationPageName')}]}]">
                        <template v-for="(item, index) in displayPageList">
                          <a-select-option :value="item.value" :key="index">
                            {{ item.label }}</a-select-option>
                          </template>
                        </a-select>
                      </a-form-item>
                    </a-col>
                    <template v-if="1==DeviceType">
                      <div>
                        <a-col :span="12">
                          <a-form-item :label="$t('device.deviceAgent')">
                            <a-input style="width: 100%" v-decorator="['agentIpaddress',{rules:[{required:true,message:$t('device.deviceAgentEnd')}]}]">
                            </a-input>
                          </a-form-item>
                        </a-col>
                      </div>
                    </template>
                    <template v-if="2==DeviceType">
                      <a-col :span="12">
                        <template v-if="'TCPServer'==modbusConnectType">
                          <a-form-item>
                            <span slot="label">
                              {{ $t('device.RegisterPack') }}  {{ $t('device.RegisterPackByte') }}
                              <span style="cursor: pointer" @click="copyFn(RegisterPackByte)">
                                {{ RegisterPackByte }}</span>
                              </span>
                              <a-input-number style="width: 100%" v-decorator="['RegisterPack',{rules:[{required:true,message:$t('device.RegisterPack')}]}]" @change="(event) => { return RegisterPack(event,0); }">
                              </a-input-number>
                            </a-form-item>
                          </template>
                        </a-col>
                      </template>
                      <template v-if="'TCPClient'==modbusConnectType">
                        <div>
                          <template v-if="2==DeviceType">
                            <a-col :span="12">
                              <a-form-item :label="$t('dataModel.modbusModel.IpAddress')">
                                <a-input autocomplete="autocomplete" v-decorator="['IPAddress',{rules:[{required:true,message:$t('dataModel.modbusModel.IpAddress'),whitespace:true}]}]">
                                </a-input>
                              </a-form-item>
                            </a-col>
                          </template>
                          <template v-if="2==DeviceType">
                            <a-col :span="12">
                              <a-form-item :label="$t('dataModel.modbusModel.Port')">
                                <a-input autocomplete="autocomplete" v-decorator="['Port',{rules:[{required:true,message:$t('dataModel.modbusModel.Port'),whitespace:true}]}]">
                                </a-input>
                              </a-form-item>
                            </a-col>
                          </template>
                        </div>
                      </template>
                      <template v-if="2==DeviceType">
                        <a-col :span="12">
                          <a-form-item :label="$t('device.DeviceAddress')">
                            <a-input style="width: 100%" v-decorator="['DeviceAddress',{rules:[{required:true,message:$t('device.DeviceAddress')}]}]">
                            </a-input>
                          </a-form-item>
                        </a-col>
                      </template>
                      <template v-if="2==DeviceType">
                        <a-col :span="12">
                          <a-form-item :label="$t('device.packTime')">
                            <a-input style="width: 100%" v-decorator="['packTime',{rules:[{required:true,message:$t('device.packTime')}]}]">
                            </a-input>
                          </a-form-item>
                        </a-col>
                      </template>
                      <template v-if="3==DeviceType">
                        <a-col :span="12">
                          <a-form-item :label="$t('device.OPCUAEndPoint')">
                            <a-input v-decorator="['OPCUAEndPoint',{rules:[{required:true,message:$t('device.OPCUAEndPoint'),whitespace:true}]}]">
                            </a-input>
                          </a-form-item>
                        </a-col>
                      </template>
                      <template v-if="15==DeviceType">
                        <div>
                          <a-col :span="12">
                            <a-form-item :label="$t('dataModel.SimS7Model.IPAddress')">
                              <a-input v-decorator="['IPAddress',{rules:[{required:true,message:$t('dataModel.SimS7Model.Slot'),whitespace:true}]}]">
                              </a-input>
                            </a-form-item>
                          </a-col>
                          <a-col :span="12">
                            <a-form-item :label="$t('dataModel.SimS7Model.Slot')">
                              <a-input type="number" min="0" v-decorator="['Slot',{rules:[{required:true,message:$t('dataModel.SimS7Model.Slot'),whitespace:true}]}]">
                              </a-input>
                            </a-form-item>
                          </a-col>
                          <a-col :span="12">
                            <a-form-item :label="$t('dataModel.SimS7Model.Rack')">
                              <a-input type="number" min="0" v-decorator="['Rack',{rules:[{required:true,message:$t('dataModel.SimS7Model.Rack'),whitespace:true}]}]">
                              </a-input>
                            </a-form-item>
                          </a-col>
                          <a-col :span="12">
                            <a-form-item :label="$t('device.packTime')">
                              <a-input style="width: 100%" v-decorator="['packTime',{rules:[{required:true,message:$t('device.packTime')}]}]">
                              </a-input>
                            </a-form-item>
                          </a-col>
                        </div>
                      </template>
                      <template v-if="25==DeviceType">
                        <a-col :span="12">
                          <a-form-item :label="$t('fins.transport')">
                            <a-select v-decorator="['FinsTransport',{initialValue:'udp'}]" @change="(event) => { return changeFinsTransport(event,false); }">
                              <a-select-option value="udp">
                                UDP</a-select-option>
                                <a-select-option value="tcp">
                                  TCP</a-select-option>
                                </a-select>
                              </a-form-item>
                            </a-col>
                          </template>
                          <template v-if="25==DeviceType">
                            <a-col :span="24">
                              <a-row :gutter="16">
                                <a-col :span="8">
                                  <a-form-item :label="$t('fins.ip')">
                                    <a-input v-decorator="['FinsIP',{rules:[{required:true,whitespace:true,message:$t('fins.required')},{validator:validateFinsAddress}]}]">
                                    </a-input>
                                  </a-form-item>
                                </a-col>
                                <a-col :span="8">
                                  <a-form-item :label="$t('fins.port')">
                                    <a-input-number style="width: 100%" :min="1" :max="65535" v-decorator="['FinsPort',{initialValue:9600,rules:[{required:true,message:$t('fins.required')}]}]">
                                    </a-input-number>
                                  </a-form-item>
                                </a-col>
                                <a-col :span="8">
                                  <a-form-item :label="$t('fins.timeout')">
                                    <a-input-number style="width: 100%" :min="100" :max="60000" v-decorator="['FinsTimeout',{initialValue:1000,rules:[{required:true}]}]">
                                    </a-input-number>
                                  </a-form-item>
                                </a-col>
                                <a-col :span="12">
                                  <a-form-item :label="$t('fins.retry')">
                                    <a-input-number style="width: 100%" :min="0" :max="10" v-decorator="['FinsRetry',{initialValue:2,rules:[{required:true}]}]">
                                    </a-input-number>
                                  </a-form-item>
                                </a-col>
                                <a-col :span="12">
                                  <a-form-item :label="$t('fins.plcSeries')">
                                    <a-select v-decorator="['FinsPLCSeries',{initialValue:'Other'}]" @change="(event) => { return changeFinsPLCSeries(event,false); }">
                                      <a-select-option value="Other">
                                        {{ $t('fins.genericSeries') }}</a-select-option>
                                        <a-select-option value="CP1">
                                          CP1</a-select-option>
                                        </a-select>
                                      </a-form-item>
                                    </a-col>
                                    <a-col :span="12">
                                      <a-form-item :label="$t('fins.maxReadWords')">
                                        <a-input-number style="width: 100%" :min="1" :max="'CP1'===finsPLCSeries?499:999" v-decorator="['FinsMaxReadWords',{initialValue:999,rules:[{required:true}]}]">
                                        </a-input-number>
                                      </a-form-item>
                                    </a-col>
                                    <a-col :span="12">
                                      <a-form-item :label="$t('fins.maxWriteWords')">
                                        <a-input-number style="width: 100%" :min="1" :max="'CP1'===finsPLCSeries?496:996" v-decorator="['FinsMaxWriteWords',{initialValue:996,rules:[{required:true}]}]">
                                        </a-input-number>
                                      </a-form-item>
                                    </a-col>
                                  </a-row>
                                </a-col>
                              </template>
                              <template v-if="520==DeviceType">
                                <a-col :span="12">
                                  <a-form-item :label="$t('ethernetip.ip')">
                                    <a-input v-decorator="['EthernetIPIP',{rules:[{required:true,whitespace:true,message:$t('ethernetip.required')},{validator:validateEthernetIPAddress}]}]">
                                    </a-input>
                                  </a-form-item>
                                </a-col>
                              </template>
                              <template v-if="520==DeviceType">
                                <a-col :span="12">
                                  <a-form-item :label="$t('ethernetip.port')">
                                    <a-input-number style="width: 100%" :min="1" :max="65535" v-decorator="['EthernetIPPort',{initialValue:44818,rules:[{required:true}]}]">
                                    </a-input-number>
                                  </a-form-item>
                                </a-col>
                              </template>
                              <template v-if="520==DeviceType">
                                <a-col :span="12">
                                  <a-form-item :label="$t('ethernetip.slot')">
                                    <a-input-number style="width: 100%" :min="0" :max="255" v-decorator="['EthernetIPSlot',{initialValue:0,rules:[{required:true}]}]">
                                    </a-input-number>
                                  </a-form-item>
                                </a-col>
                              </template>
                              <template v-if="520==DeviceType">
                                <a-col :span="12">
                                  <a-form-item :label="$t('ethernetip.timeout')">
                                    <a-input-number style="width: 100%" :min="100" :max="60000" v-decorator="['EthernetIPTimeout',{initialValue:1000,rules:[{required:true}]}]">
                                    </a-input-number>
                                  </a-form-item>
                                </a-col>
                              </template>
                              <template v-if="530==DeviceType">
                                <a-col :span="12">
                                  <a-form-item :label="$t('comli.transport')">
                                    <a-select v-decorator="['COMLITransport',{initialValue:'serial'}]" @change="(event) => { comliTransport=event; }">
                                      <a-select-option value="serial">
                                        {{ $t('comli.serial') }}</a-select-option>
                                        <a-select-option value="tcp">
                                          TCP</a-select-option>
                                        </a-select>
                                      </a-form-item>
                                    </a-col>
                                  </template>
                                  <template v-if="530==DeviceType">
                                    <a-col :span="12">
                                      <a-form-item :label="$t('comli.station')">
                                        <a-input-number style="width: 100%" :min="1" :max="247" v-decorator="['COMLIStation',{initialValue:1,rules:[{required:true}]}]">
                                        </a-input-number>
                                      </a-form-item>
                                    </a-col>
                                  </template>
                                  <template v-if="530==DeviceType">
                                    <a-col :span="12">
                                      <a-form-item :label="$t('comli.probeArea')">
                                        <a-select v-decorator="['COMLIProbeArea',{initialValue:0,rules:[{required:true}]}]">
                                          <a-select-option :value="0">
                                            {{ $t('comli.area0') }}</a-select-option>
                                            <a-select-option :value="1">
                                              {{ $t('comli.area1') }}</a-select-option>
                                            </a-select>
                                          </a-form-item>
                                        </a-col>
                                      </template>
                                      <template v-if="530==DeviceType">
                                        <a-col :span="12">
                                          <a-form-item :label="$t('comli.probeAddress')">
                                            <a-input-number style="width: 100%" :min="0" :max="1===form.getFieldValue('COMLIProbeArea')?3071:16383" v-decorator="['COMLIProbeAddress',{initialValue:0,rules:[{required:true}]}]">
                                            </a-input-number>
                                          </a-form-item>
                                        </a-col>
                                      </template>
                                      <template v-if="530==DeviceType&amp;&amp;'tcp'===comliTransport">
                                        <a-col :span="12">
                                          <a-form-item :label="$t('comli.ip')">
                                            <a-input v-decorator="['COMLIIP',{rules:[{required:true,whitespace:true},{validator:validateCOMLIAddress}]}]">
                                            </a-input>
                                          </a-form-item>
                                        </a-col>
                                      </template>
                                      <template v-if="530==DeviceType&amp;&amp;'tcp'===comliTransport">
                                        <a-col :span="12">
                                          <a-form-item :label="$t('comli.port')">
                                            <a-input-number style="width: 100%" :min="1" :max="65535" v-decorator="['COMLIPort',{initialValue:5000,rules:[{required:true}]}]">
                                            </a-input-number>
                                          </a-form-item>
                                        </a-col>
                                      </template>
                                      <template v-if="530==DeviceType&amp;&amp;'serial'===comliTransport">
                                        <a-col :span="12">
                                          <a-form-item :label="$t('comli.serialPort')">
                                            <a-input placeholder="COM1 / /dev/ttyUSB0" v-decorator="['COMLISerialPort',{rules:[{required:true,whitespace:true}]}]">
                                            </a-input>
                                          </a-form-item>
                                        </a-col>
                                      </template>
                                      <template v-if="530==DeviceType&amp;&amp;'serial'===comliTransport">
                                        <a-col :span="12">
                                          <a-form-item :label="$t('comli.baudRate')">
                                            <a-select v-decorator="['COMLIBaudRate',{initialValue:9600}]">
                                              <template v-for="item in [1200,2400,4800,9600,19200,38400,57600,115200]">
                                                <a-select-option :value="item" :key="item">
                                                  {{ item }}</a-select-option>
                                                </template>
                                              </a-select>
                                            </a-form-item>
                                          </a-col>
                                        </template>
                                        <template v-if="530==DeviceType&amp;&amp;'serial'===comliTransport">
                                          <a-col :span="8">
                                            <a-form-item :label="$t('comli.dataBits')">
                                              <a-input-number style="width: 100%" :min="8" :max="8" disabled="" v-decorator="['COMLIDataBits',{initialValue:8}]">
                                              </a-input-number>
                                            </a-form-item>
                                          </a-col>
                                        </template>
                                        <template v-if="530==DeviceType&amp;&amp;'serial'===comliTransport">
                                          <a-col :span="8">
                                            <a-form-item :label="$t('comli.parity')">
                                              <a-select v-decorator="['COMLIParity',{initialValue:'odd'}]">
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
                                              <template v-if="530==DeviceType&amp;&amp;'serial'===comliTransport">
                                                <a-col :span="8">
                                                  <a-form-item :label="$t('comli.stopBits')">
                                                    <a-select v-decorator="['COMLIStopBits',{initialValue:'1'}]">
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
                                                    <template v-if="530==DeviceType">
                                                      <a-col :span="12">
                                                        <a-form-item :label="$t('comli.timeout')">
                                                          <a-input-number style="width: 100%" :min="100" :max="60000" v-decorator="['COMLITimeout',{initialValue:1000,rules:[{required:true}]}]">
                                                          </a-input-number>
                                                        </a-form-item>
                                                      </a-col>
                                                    </template>
                                                    <template v-if="530==DeviceType">
                                                      <a-col :span="12">
                                                        <a-form-item :label="$t('comli.retry')">
                                                          <a-input-number style="width: 100%" :min="0" :max="10" v-decorator="['COMLIRetry',{initialValue:2,rules:[{required:true}]}]">
                                                          </a-input-number>
                                                        </a-form-item>
                                                      </a-col>
                                                    </template>
                                                    <template v-if="530==DeviceType">
                                                      <a-col :span="12">
                                                        <a-form-item :label="$t('comli.commandInterval')">
                                                          <a-input-number style="width: 100%" :min="0" :max="60000" v-decorator="['COMLICommandInterval',{initialValue:0,rules:[{required:true}]}]">
                                                          </a-input-number>
                                                        </a-form-item>
                                                      </a-col>
                                                    </template>
                                                    <template v-if="20==DeviceType">
                                                      <div>
                                                        <a-col :span="12">
                                                          <a-form-item :label="$t('dataModel.SimS7Model.ClientID')">
                                                            <a-input v-decorator="['ClientID',{rules:[{required:true,message:$t('dataModel.SimS7Model.ClientID'),whitespace:true}]}]">
                                                            </a-input>
                                                          </a-form-item>
                                                        </a-col>
                                                      </div>
                                                    </template>
                                                    <template v-if="30==DeviceType">
                                                      <div>
                                                        <template v-if="'TCPServer'==DLT645ConnectType">
                                                          <a-col :span="12">
                                                            <a-form-item>
                                                              <span slot="label">
                                                                {{ $t('device.RegisterPack') }}  {{ $t('device.RegisterPackByte') }}
                                                                <span style="cursor: pointer" @click="copyFn(RegisterPackByte)">
                                                                  {{ RegisterPackByte }}</span>
                                                                </span>
                                                                <a-input-number style="width: 100%" v-decorator="['RegisterPack',{rules:[{required:true,message:$t('device.RegisterPack')}]}]" @change="(event) => { return RegisterPack(event,0); }">
                                                                </a-input-number>
                                                              </a-form-item>
                                                            </a-col>
                                                          </template>
                                                          <template v-if="'TCPClient'==DLT645ConnectType">
                                                            <div>
                                                              <a-col :span="12">
                                                                <a-form-item :label="$t('dataModel.modbusModel.IpAddress')">
                                                                  <a-input autocomplete="autocomplete" v-decorator="['IPAddress',{rules:[{required:true,message:$t('dataModel.modbusModel.IpAddress'),whitespace:true}]}]">
                                                                  </a-input>
                                                                </a-form-item>
                                                              </a-col>
                                                              <a-col :span="12">
                                                                <a-form-item :label="$t('dataModel.modbusModel.Port')">
                                                                  <a-input autocomplete="autocomplete" v-decorator="['Port',{rules:[{required:true,message:$t('dataModel.modbusModel.Port'),whitespace:true}]}]">
                                                                  </a-input>
                                                                </a-form-item>
                                                              </a-col>
                                                            </div>
                                                          </template>
                                                          <a-col :span="12">
                                                            <a-form-item :label="$t('device.packTime')">
                                                              <a-input style="width: 100%" v-decorator="['packTime',{rules:[{required:true,message:$t('device.packTime')}]}]">
                                                              </a-input>
                                                            </a-form-item>
                                                          </a-col>
                                                          <a-col :span="12">
                                                            <a-form-item :label="$t('dataModel.DLT645Model.ConnectAddress')">
                                                              <a-input v-decorator="['ConnectAddress',{rules:[{required:true,message:$t('dataModel.DLT645Model.ConnectAddress'),whitespace:true}]}]">
                                                              </a-input>
                                                            </a-form-item>
                                                          </a-col>
                                                          <a-col :span="12">
                                                            <a-form-item :label="$t('dataModel.DLT645Model.OperatorCode')">
                                                              <a-input v-decorator="['OperatorCode',{rules:[{required:true,message:$t('dataModel.DLT645Model.OperatorCode'),whitespace:true}]}]">
                                                              </a-input>
                                                            </a-form-item>
                                                          </a-col>
                                                          <a-col :span="12">
                                                            <a-form-item :label="$t('dataModel.DLT645Model.Password')">
                                                              <a-input v-decorator="['Password',{rules:[{required:true,message:$t('dataModel.DLT645Model.Password'),whitespace:true}]}]">
                                                              </a-input>
                                                            </a-form-item>
                                                          </a-col>
                                                          <a-col :span="12">
                                                            <a-form-item :label="$t('dataModel.DLT645Model.BeforeCode')">
                                                              <a-select v-decorator="['BeforeCode',{rules:[{required:true,message:$t('dataModel.DLT645Model.BeforeCode'),whitespace:true}]}]">
                                                                <a-select-option value="1">
                                                                  {{ $t('dataModel.DLT645Model.Enable') }}</a-select-option>
                                                                  <a-select-option value="0">
                                                                    {{ $t('dataModel.DLT645Model.Disable') }}</a-select-option>
                                                                  </a-select>
                                                                </a-form-item>
                                                              </a-col>
                                                            </div>
                                                          </template>
                                                          <template v-if="40==DeviceType">
                                                            <div>
                                                              <a-col :span="12">
                                                                <a-form-item :label="$t('dataModel.modbusModel.IpAddress')">
                                                                  <a-input autocomplete="autocomplete" v-decorator="['IPAddress',{rules:[{required:true,message:$t('dataModel.modbusModel.IpAddress'),whitespace:true}]}]">
                                                                  </a-input>
                                                                </a-form-item>
                                                              </a-col>
                                                              <a-col :span="12">
                                                                <a-form-item :label="$t('dataModel.modbusModel.Port')">
                                                                  <a-input autocomplete="autocomplete" v-decorator="['Port',{rules:[{required:true,message:$t('dataModel.modbusModel.Port'),whitespace:true}]}]">
                                                                  </a-input>
                                                                </a-form-item>
                                                              </a-col>
                                                              <a-col :span="12">
                                                                <a-form-item :label="$t('dataModel.IEC104Model.DeviceAddress')">
                                                                  <a-input autocomplete="autocomplete" v-decorator="['DeviceAddress',{rules:[{required:true,message:$t('dataModel.IEC104Model.DeviceAddress'),whitespace:true}]}]">
                                                                  </a-input>
                                                                </a-form-item>
                                                              </a-col>
                                                            </div>
                                                          </template>
                                                          <template v-if="350==DeviceType">
                                                            <a-col :span="12">
                                                              <a-form-item :label="$t('device.IEC61850EndPoint')">
                                                                <a-input v-decorator="['IEC61850EndPoint',{rules:[{required:true,message:$t('device.IEC61850EndPoint'),whitespace:true}]}]">
                                                                </a-input>
                                                              </a-form-item>
                                                            </a-col>
                                                          </template>
                                                          <template v-if="350==DeviceType">
                                                            <a-col :span="12">
                                                              <a-form-item :label="$t('dataModel.modbusModel.Port')">
                                                                <a-input autocomplete="autocomplete" v-decorator="['IEC61850Port',{rules:[{required:true,message:$t('dataModel.modbusModel.Port'),whitespace:true}]}]">
                                                                </a-input>
                                                              </a-form-item>
                                                            </a-col>
                                                          </template>
                                                          <template v-if="470==DeviceType">
                                                            <a-col :span="12">
                                                              <a-form-item :label="$t('device.HJ212DeviceSN')">
                                                                <a-input v-decorator="['HJ212DeviceSN',{rules:[{required:true,message:$t('device.HJ212DeviceSN'),whitespace:true}]}]">
                                                                </a-input>
                                                              </a-form-item>
                                                            </a-col>
                                                          </template>
                                                          <template v-if="470==DeviceType">
                                                            <a-col :span="12">
                                                              <a-form-item :label="$t('device.HJ212PW')">
                                                                <a-input autocomplete="autocomplete" v-decorator="['HJ212PW',{rules:[{required:false,message:$t('device.HJ212PW'),whitespace:true}]}]">
                                                                </a-input>
                                                              </a-form-item>
                                                            </a-col>
                                                          </template>
                                                          <template v-if="531==DeviceType">
                                                            <div>
                                                              <a-col :span="12">
                                                                <a-form-item :label="$t('device.SL651StationCode')">
                                                                  <a-input placeholder="10位遥测站地址，留空则接收所有站码" v-decorator="['SL651StationCode',{initialValue:'0010100001',rules:[{required:false,message:$t('device.SL651StationCode'),whitespace:true}]}]">
                                                                  </a-input>
                                                                </a-form-item>
                                                              </a-col>
                                                              <a-col :span="12">
                                                                <a-form-item :label="$t('device.SL651Password')">
                                                                  <a-input placeholder="4位HEX，留空则不校验" v-decorator="['SL651Password',{initialValue:'',rules:[{required:false,whitespace:true}]}]">
                                                                  </a-input>
                                                                </a-form-item>
                                                              </a-col>
                                                              <a-col :span="12">
                                                                <a-form-item :label="$t('device.SL651CenterAddr')">
                                                                  <a-input-number style="width: 100%" :min="1" :max="255" placeholder="默认1" v-decorator="['SL651CenterAddr',{initialValue:1}]">
                                                                  </a-input-number>
                                                                </a-form-item>
                                                              </a-col>
                                                            </div>
                                                          </template>
                                                          <template v-if="490==DeviceType">
                                                            <div>
                                                              <template v-if="'TCPServer'==CJT188ConnectType">
                                                                <a-col :span="12">
                                                                  <a-form-item>
                                                                    <span slot="label">
                                                                      {{ $t('device.RegisterPack') }}  {{ $t('device.RegisterPackByte') }}
                                                                      <span style="cursor: pointer" @click="copyFn(RegisterPackByte)">
                                                                        {{ RegisterPackByte }}</span>
                                                                      </span>
                                                                      <a-input-number style="width: 100%" v-decorator="['RegisterPack',{rules:[{required:true,message:$t('device.RegisterPack')}]}]" @change="(event) => { return RegisterPack(event,0); }">
                                                                      </a-input-number>
                                                                    </a-form-item>
                                                                  </a-col>
                                                                </template>
                                                                <template v-if="'TCPClient'==CJT188ConnectType">
                                                                  <div>
                                                                    <a-col :span="12">
                                                                      <a-form-item :label="$t('dataModel.modbusModel.IpAddress')">
                                                                        <a-input autocomplete="autocomplete" v-decorator="['IPAddress',{rules:[{required:true,message:$t('dataModel.modbusModel.IpAddress'),whitespace:true}]}]">
                                                                        </a-input>
                                                                      </a-form-item>
                                                                    </a-col>
                                                                    <a-col :span="12">
                                                                      <a-form-item :label="$t('dataModel.modbusModel.Port')">
                                                                        <a-input autocomplete="autocomplete" v-decorator="['Port',{rules:[{required:true,message:$t('dataModel.modbusModel.Port'),whitespace:true}]}]">
                                                                        </a-input>
                                                                      </a-form-item>
                                                                    </a-col>
                                                                  </div>
                                                                </template>
                                                                <a-col :span="12">
                                                                  <a-form-item :label="$t('dataModel.DLT645Model.ConnectAddress')">
                                                                    <a-input v-decorator="['ConnectAddress',{rules:[{required:true,message:$t('dataModel.DLT645Model.ConnectAddress'),whitespace:true}]}]">
                                                                    </a-input>
                                                                  </a-form-item>
                                                                </a-col>
                                                              </div>
                                                            </template>
                                                            <template v-if="500==DeviceType">
                                                              <div>
                                                                <a-col :span="12">
                                                                  <a-form-item :label="$t('dataModel.modbusModel.IpAddress')">
                                                                    <a-input autocomplete="autocomplete" v-decorator="['BACnetIPAddress',{rules:[{required:true,message:$t('dataModel.modbusModel.IpAddress'),whitespace:true}]}]">
                                                                    </a-input>
                                                                  </a-form-item>
                                                                </a-col>
                                                                <a-col :span="12">
                                                                  <a-form-item :label="$t('dataModel.modbusModel.Port')">
                                                                    <a-input autocomplete="autocomplete" v-decorator="['BACnetPort',{rules:[{required:true,message:$t('dataModel.modbusModel.Port'),whitespace:true}]}]">
                                                                    </a-input>
                                                                  </a-form-item>
                                                                </a-col>
                                                              </div>
                                                            </template>
                                                            <template v-if="540==DeviceType">
                                                              <div>
                                                                <a-col :span="12">
                                                                  <a-form-item :label="$t('SystemParams.GB28181Server.DeviceID')">
                                                                    <a-input disabled="" v-decorator="['GBDeviceId']">
                                                                    </a-input>
                                                                  </a-form-item>
                                                                </a-col>
                                                                <a-col :span="12">
                                                                  <a-form-item :label="$t('SystemParams.GB28181Server.ChannelStream')">
                                                                    <a-input disabled="" v-decorator="['GBChannelId']">
                                                                    </a-input>
                                                                  </a-form-item>
                                                                </a-col>
                                                              </div>
                                                            </template>
                                                            <a-col :span="12">
                                                              <a-form-item :label="$t('dataModel.longitude')">
                                                                <a-input v-model="longitude" @dblclick="(event) => { mapVisible=true; }">
                                                                </a-input>
                                                              </a-form-item>
                                                            </a-col>
                                                            <a-col :span="12">
                                                              <a-form-item :label="$t('dataModel.latitude')">
                                                                <a-input v-model="latitude" @dblclick="(event) => { mapVisible=true; }">
                                                                </a-input>
                                                              </a-form-item>
                                                            </a-col>
                                                            <template v-if="20!=DeviceType">
                                                              <div>
                                                                <template v-if="25!=DeviceType">
                                                                  <a-col :span="12">
                                                                    <a-form-item :label="$t('dataModel.TimeOut')">
                                                                      <a-input type="number" v-decorator="['timeout',{initialValue:'1000',rules:[{required:true,message:$t('dataModel.TimeOut'),whitespace:true}]}]">
                                                                      </a-input>
                                                                    </a-form-item>
                                                                  </a-col>
                                                                </template>
                                                                <a-col :span="12">
                                                                  <a-form-item :label="$t('dataModel.FailedTimes')">
                                                                    <a-input type="number" v-decorator="['failedTimes',{initialValue:'5',rules:[{required:true,message:$t('dataModel.FailedTimes'),whitespace:true}]}]">
                                                                    </a-input>
                                                                  </a-form-item>
                                                                </a-col>
                                                                <template v-if="5!=DeviceType">
                                                                  <a-col :span="12">
                                                                    <a-form-item :label="$t('dataModel.Interval')">
                                                                      <a-input type="number" v-decorator="['interval',{initialValue:'1000',rules:[{required:true,message:$t('dataModel.Interval'),whitespace:true}]}]">
                                                                      </a-input>
                                                                    </a-form-item>
                                                                  </a-col>
                                                                </template>
                                                              </div>
                                                            </template>
                                                            <a-col :span="12">
                                                              <a-form-item :label="$t('dataModel.offlineClear')">
                                                                <a-select v-decorator="['offlineClear',{rules:[{required:true,message:$t('dataModel.offlineClear')}],initialValue:'2'}]">
                                                                  <a-select-option value="1">
                                                                    {{ $t('dataModel.offlineClearIs') }}</a-select-option>
                                                                    <a-select-option value="2">
                                                                      {{ $t('dataModel.offlineClearNo') }}</a-select-option>
                                                                    </a-select>
                                                                  </a-form-item>
                                                                </a-col>
                                                                <a-col :span="12">
                                                                  <a-form-item :label="$t('dataModel.offlineClearDefault')">
                                                                    <a-input v-decorator="['offlineDefaultValue',{initialValue:'0',rules:[{required:true,message:$t('dataModel.offlineClearDefault'),whitespace:true}]}]">
                                                                    </a-input>
                                                                  </a-form-item>
                                                                </a-col>
                                                              </a-row>
                                                              <a-row :gutter="16">
                                                                <a-col :span="24">
                                                                  <a-form-item :label="$t('device.deviceDec')">
                                                                    <a-textarea :rows="4" v-decorator="['description',{rules:[{required:false,message:$t('device.deviceDec')}]}]">
                                                                    </a-textarea>
                                                                  </a-form-item>
                                                                </a-col>
                                                              </a-row>
                                                            </a-form>
                                                          </template>
                                                          <template v-else>
                                                            <template v-if="!(isDevice)">
                                                              <a-form :form="form" layout="vertical">
                                                                <a-row :gutter="16">
                                                                  <a-col :span="12">
                                                                    <a-form-item :label="$t('monitor.ZoneName')">
                                                                      <a-input v-decorator="['name',{rules:[{required:true,message:$t('device.ZoneName')}]}]">
                                                                      </a-input>
                                                                    </a-form-item>
                                                                  </a-col>
                                                                  <a-col :span="12">
                                                                    <a-form-item :label="$t('device.deviceConfigurationModelName')">
                                                                      <a-select :disabled="edit" allowClear="" v-decorator="['configurationModel',{rules:[{required:false,message:$t('device.deviceConfigurationModelName')}]}]">
                                                                        <template v-for="(item, index) in configurationModel">
                                                                          <a-select-option :value="item.uuid" :key="index">
                                                                            {{ item.name }}</a-select-option>
                                                                          </template>
                                                                        </a-select>
                                                                      </a-form-item>
                                                                    </a-col>
                                                                    <a-col :span="12">
                                                                      <a-form-item :label="$t('device.deviceConfigurationPageName')">
                                                                        <a-select :disabled="edit" allowClear="" v-decorator="['configurationPageUUID',{rules:[{required:false,message:$t('device.deviceConfigurationPageName')}]}]">
                                                                          <template v-for="(item, index) in displayPageList">
                                                                            <a-select-option :value="item.value" :key="index">
                                                                              {{ item.label }}</a-select-option>
                                                                            </template>
                                                                          </a-select>
                                                                        </a-form-item>
                                                                      </a-col>
                                                                    </a-row>
                                                                    <a-row :gutter="16">
                                                                      <a-col :span="24">
                                                                        <a-form-item :label="$t('monitor.ZoneDes')">
                                                                          <a-textarea :rows="4" v-decorator="['description',{rules:[{required:false,message:$t('device.deviceDec')}]}]">
                                                                          </a-textarea>
                                                                        </a-form-item>
                                                                      </a-col>
                                                                    </a-row>
                                                                  </a-form>
                                                                </template>
                                                              </template>
                                                              <div :style="{position:'absolute',right:0,bottom:0,width:'100%',borderTop:'1px solid #e9e9e9',padding:'10px 16px',background:'#fff',textAlign:'right',zIndex:1}">
                                                                <template v-if="edit">
                                                                  <a-button :style="{marginRight:'8px'}" type="primary" @click="editDeviceOrZone">
                                                                    {{ $t('device.EditButton') }}</a-button>
                                                                  </template>
                                                                  <template v-else>
                                                                    <a-button :style="{marginRight:'8px'}" type="primary" @click="addDeviceOrZone">
                                                                      {{ $t('device.AddButton') }}</a-button>
                                                                    </template>
                                                                    <template v-if="!(!isDevice||25!=DeviceType&amp;&amp;520!=DeviceType&amp;&amp;530!=DeviceType)">
                                                                      <a-button :style="{marginRight:'8px'}" icon="api" :loading="isTesting" v-auth:role="'add'" @click="testProtocolConnection(false)">
                                                                        {{ $t('device.TestConnect') }}</a-button>
                                                                      </template>
                                                                      <a-button @click="onClose">
                                                                        {{ $t('device.CancelButton') }}</a-button>
                                                                      </div>
                                                                    </a-drawer>
                                                                    <a-layout-sider style="background: #fff; min-width: 300px" collapsedWidth="20">
                                                                      <device-tree style="min-height: 95vh" ref="deviceTree" @onSelect="onSelect" @updateTree="updateTable">
                                                                      </device-tree>
                                                                    </a-layout-sider>
                                                                    <a-layout>
                                                                      <a-layout-content style="margin: 0 5px">
                                                                        <a-card style="padding: 0px">
                                                                          <a-space class="operator">
                                                                            <a-button type="default" icon="plus" v-auth:role="'add'" @click="showDrawer('zone')">
                                                                              {{ $t('monitor.newZone') }}</a-button>
                                                                              <a-button type="primary" icon="plus" v-auth:role="'add'" @click="showDrawer('device')">
                                                                                {{ $t('monitor.newDevice') }}</a-button>
                                                                                <a-button type="danger" v-auth:role="'delete'" @click="deleteAllRecord">
                                                                                  <a-icon type="delete">
                                                                                  </a-icon>
                                                                                  {{ $t('monitor.DelAllDevice') }}</a-button>
                                                                                </a-space>
                                                                                <template v-if="editIsDevice">
                                                                                  <template v-if="editIsDevice">
                                                                                    <div>
                                                                                      <a-form :form="editForm" layout="vertical">
                                                                                        <template v-if="1==editType">
                                                                                          <div>
                                                                                            <a-row :gutter="16" v-auth:role="'edit'">
                                                                                              <a-col :span="12">
                                                                                                <a-form-item :label="$t('device.deviceName')">
                                                                                                  <a-input v-decorator="['name',{rules:[{required:true,validator:isValidateTxtNonSpec,message:$t('device.deviceNameVal')}]}]">
                                                                                                  </a-input>
                                                                                                </a-form-item>
                                                                                              </a-col>
                                                                                              <a-col :span="12">
                                                                                                <a-form-item :label="$t('dataModel.ZoneList')">
                                                                                                  <a-tree-select show-search="" tree-node-filter-prop="title" :dropdown-style="{'z-index':9999999,maxHeight:'400px',overflow:'auto'}" :tree-data="deviceTreeData" :replace-fields="{value:'key',title:'text'}" placeholder="Please select" tree-default-expand-all="" v-model="selectNodeKey" @select="SelectDevice">
                                                                                                  </a-tree-select>
                                                                                                </a-form-item>
                                                                                              </a-col>
                                                                                              <a-col :span="12">
                                                                                                <a-form-item :label="$t('monitor.DeviceType')">
                                                                                                  <a-select :disabled="true" v-decorator="['DeviceType',{rules:[{required:true,message:$t('monitor.DeviceType')}]}]" @change="changeDeviceType">
                                                                                                    <template v-for="(item, index) in supportDeviceList">
                                                                                                      <a-select-option :value="item.type" :key="index">
                                                                                                        {{ $t(item.name) }}</a-select-option>
                                                                                                      </template>
                                                                                                    </a-select>
                                                                                                  </a-form-item>
                                                                                                </a-col>
                                                                                                <template v-if="5==DeviceType">
                                                                                                  <a-col :span="12">
                                                                                                    <a-form-item :label="$t('monitor.DeviceFlag')">
                                                                                                      <a-input v-decorator="['DeviceFlag',{rules:[{required:false,message:$t('monitor.DeviceFlag')}]}]">
                                                                                                      </a-input>
                                                                                                    </a-form-item>
                                                                                                  </a-col>
                                                                                                </template>
                                                                                                <a-col :span="12">
                                                                                                  <a-form-item :label="$t('device.deviceModelName')">
                                                                                                    <a-select :disabled="true" v-decorator="['model',{rules:[{required:540!=DeviceType,message:$t('device.deviceModelName')}]}]">
                                                                                                      <template v-for="(item, index) in modelList">
                                                                                                        <a-select-option :value="item.uuid" :key="index">
                                                                                                          {{ item.modelName }}</a-select-option>
                                                                                                        </template>
                                                                                                      </a-select>
                                                                                                    </a-form-item>
                                                                                                  </a-col>
                                                                                                  <a-col style="display: none" :span="12">
                                                                                                    <a-form-item :label="$t('device.deviceConfigurationModelName')">
                                                                                                      <a-select :disabled="edit" v-decorator="['configurationModel',{rules:[{required:false,message:$t('device.deviceConfigurationModelName')}]}]" @select="GetDisplayPage">
                                                                                                        <template v-for="(item, index) in configurationModel">
                                                                                                          <a-select-option :value="item.uuid" :key="index">
                                                                                                            {{ item.name }}</a-select-option>
                                                                                                          </template>
                                                                                                        </a-select>
                                                                                                      </a-form-item>
                                                                                                    </a-col>
                                                                                                    <a-col style="display: none" :span="12">
                                                                                                      <a-form-item :label="$t('device.deviceConfigurationPageName')">
                                                                                                        <a-select :disabled="edit" v-decorator="['configurationPageUUID',{rules:[{required:false,message:$t('device.deviceConfigurationPageName')}]}]">
                                                                                                          <template v-for="(item, index) in displayPageList">
                                                                                                            <a-select-option :value="item.value" :key="index">
                                                                                                              {{ item.label }}</a-select-option>
                                                                                                            </template>
                                                                                                          </a-select>
                                                                                                        </a-form-item>
                                                                                                      </a-col>
                                                                                                      <template v-if="1==DeviceType">
                                                                                                        <div>
                                                                                                          <a-col :span="12">
                                                                                                            <a-form-item :label="$t('device.deviceAgent')">
                                                                                                              <a-input style="width: 100%" v-decorator="['agentIpaddress',{rules:[{required:true,message:$t('device.deviceAgentEnd')}]}]">
                                                                                                              </a-input>
                                                                                                            </a-form-item>
                                                                                                          </a-col>
                                                                                                        </div>
                                                                                                      </template>
                                                                                                      <template v-if="2==DeviceType&amp;'TCPServer'==modbusConnectType">
                                                                                                        <a-col :span="12">
                                                                                                          <a-form-item>
                                                                                                            <span slot="label">
                                                                                                              {{ $t('device.RegisterPack') }}  {{ $t('device.RegisterPackByte') }}
                                                                                                              <span style="cursor: pointer" @click="copyFn(RegisterPackByte)">
                                                                                                                {{ RegisterPackByte }}</span>
                                                                                                              </span>
                                                                                                              <a-input-number style="width: 100%" v-decorator="['RegisterPack',{rules:[{required:true,message:$t('device.RegisterPack')}]}]" @change="(event) => { return RegisterPack(event,1); }">
                                                                                                              </a-input-number>
                                                                                                            </a-form-item>
                                                                                                          </a-col>
                                                                                                        </template>
                                                                                                        <template v-if="2==DeviceType&amp;'TCPClient'==modbusConnectType">
                                                                                                          <div>
                                                                                                            <a-col :span="12">
                                                                                                              <a-form-item :label="$t('dataModel.modbusModel.IpAddress')">
                                                                                                                <a-input autocomplete="autocomplete" v-decorator="['IPAddress',{rules:[{required:true,message:$t('dataModel.modbusModel.IpAddress'),whitespace:true}]}]">
                                                                                                                </a-input>
                                                                                                              </a-form-item>
                                                                                                            </a-col>
                                                                                                            <template v-if="2==DeviceType">
                                                                                                              <a-col :span="12">
                                                                                                                <a-form-item :label="$t('dataModel.modbusModel.Port')">
                                                                                                                  <a-input autocomplete="autocomplete" v-decorator="['Port',{rules:[{required:true,message:$t('dataModel.modbusModel.Port'),whitespace:true}]}]">
                                                                                                                  </a-input>
                                                                                                                </a-form-item>
                                                                                                              </a-col>
                                                                                                            </template>
                                                                                                          </div>
                                                                                                        </template>
                                                                                                        <template v-if="2==DeviceType">
                                                                                                          <a-col :span="12">
                                                                                                            <a-form-item :label="$t('device.DeviceAddress')">
                                                                                                              <a-input style="width: 100%" v-decorator="['DeviceAddress',{rules:[{required:true,message:$t('device.DeviceAddress')}]}]">
                                                                                                              </a-input>
                                                                                                            </a-form-item>
                                                                                                          </a-col>
                                                                                                        </template>
                                                                                                        <template v-if="2==DeviceType">
                                                                                                          <a-col :span="12">
                                                                                                            <a-form-item :label="$t('device.packTime')">
                                                                                                              <a-input style="width: 100%" v-decorator="['packTime',{rules:[{required:true,message:$t('device.packTime')}]}]">
                                                                                                              </a-input>
                                                                                                            </a-form-item>
                                                                                                          </a-col>
                                                                                                        </template>
                                                                                                        <template v-if="3==DeviceType">
                                                                                                          <a-col :span="12">
                                                                                                            <a-form-item :label="$t('device.OPCUAEndPoint')">
                                                                                                              <a-input v-decorator="['OPCUAEndPoint',{rules:[{required:true,message:$t('device.OPCUAEndPoint'),whitespace:true}]}]">
                                                                                                              </a-input>
                                                                                                            </a-form-item>
                                                                                                          </a-col>
                                                                                                        </template>
                                                                                                        <template v-if="15==DeviceType">
                                                                                                          <div>
                                                                                                            <a-col :span="12">
                                                                                                              <a-form-item :label="$t('dataModel.SimS7Model.IPAddress')">
                                                                                                                <a-input v-decorator="['IPAddress',{rules:[{required:true,message:$t('dataModel.SimS7Model.Slot'),whitespace:true}]}]">
                                                                                                                </a-input>
                                                                                                              </a-form-item>
                                                                                                            </a-col>
                                                                                                            <a-col :span="12">
                                                                                                              <a-form-item :label="$t('dataModel.SimS7Model.Slot')">
                                                                                                                <a-input type="number" v-decorator="['Slot',{rules:[{required:true,message:$t('dataModel.SimS7Model.Slot'),whitespace:true}]}]">
                                                                                                                </a-input>
                                                                                                              </a-form-item>
                                                                                                            </a-col>
                                                                                                            <a-col :span="12">
                                                                                                              <a-form-item :label="$t('dataModel.SimS7Model.Rack')">
                                                                                                                <a-input type="number" v-decorator="['Rack',{rules:[{required:true,message:$t('dataModel.SimS7Model.Rack'),whitespace:true}]}]">
                                                                                                                </a-input>
                                                                                                              </a-form-item>
                                                                                                            </a-col>
                                                                                                            <a-col :span="12">
                                                                                                              <a-form-item :label="$t('device.packTime')">
                                                                                                                <a-input style="width: 100%" v-decorator="['packTime',{rules:[{required:true,message:$t('device.packTime')}]}]">
                                                                                                                </a-input>
                                                                                                              </a-form-item>
                                                                                                            </a-col>
                                                                                                          </div>
                                                                                                        </template>
                                                                                                        <template v-if="25==DeviceType">
                                                                                                          <a-col :span="12">
                                                                                                            <a-form-item :label="$t('fins.transport')">
                                                                                                              <a-select v-decorator="['FinsTransport',{initialValue:'udp'}]" @change="(event) => { return changeFinsTransport(event,true); }">
                                                                                                                <a-select-option value="udp">
                                                                                                                  UDP</a-select-option>
                                                                                                                  <a-select-option value="tcp">
                                                                                                                    TCP</a-select-option>
                                                                                                                  </a-select>
                                                                                                                </a-form-item>
                                                                                                              </a-col>
                                                                                                            </template>
                                                                                                            <template v-if="25==DeviceType">
                                                                                                              <a-col :span="12">
                                                                                                                <a-form-item :label="$t('fins.ip')">
                                                                                                                  <a-input v-decorator="['FinsIP',{rules:[{required:true,whitespace:true,message:$t('fins.required')},{validator:validateFinsAddress}]}]">
                                                                                                                  </a-input>
                                                                                                                </a-form-item>
                                                                                                              </a-col>
                                                                                                            </template>
                                                                                                            <template v-if="25==DeviceType">
                                                                                                              <a-col :span="12">
                                                                                                                <a-form-item :label="$t('fins.port')">
                                                                                                                  <a-input-number style="width: 100%" :min="1" :max="65535" v-decorator="['FinsPort',{initialValue:9600,rules:[{required:true}]}]">
                                                                                                                  </a-input-number>
                                                                                                                </a-form-item>
                                                                                                              </a-col>
                                                                                                            </template>
                                                                                                            <template v-if="25==DeviceType">
                                                                                                              <a-col :span="12">
                                                                                                                <a-form-item :label="$t('fins.timeout')">
                                                                                                                  <a-input-number style="width: 100%" :min="100" :max="60000" v-decorator="['FinsTimeout',{initialValue:1000,rules:[{required:true}]}]">
                                                                                                                  </a-input-number>
                                                                                                                </a-form-item>
                                                                                                              </a-col>
                                                                                                            </template>
                                                                                                            <template v-if="25==DeviceType">
                                                                                                              <a-col :span="12">
                                                                                                                <a-form-item :label="$t('fins.retry')">
                                                                                                                  <a-input-number style="width: 100%" :min="0" :max="10" v-decorator="['FinsRetry',{initialValue:2,rules:[{required:true}]}]">
                                                                                                                  </a-input-number>
                                                                                                                </a-form-item>
                                                                                                              </a-col>
                                                                                                            </template>
                                                                                                            <template v-if="25==DeviceType">
                                                                                                              <a-col :span="12">
                                                                                                                <a-form-item :label="$t('fins.plcSeries')">
                                                                                                                  <a-select v-decorator="['FinsPLCSeries',{initialValue:'Other'}]" @change="(event) => { return changeFinsPLCSeries(event,true); }">
                                                                                                                    <a-select-option value="Other">
                                                                                                                      {{ $t('fins.genericSeries') }}</a-select-option>
                                                                                                                      <a-select-option value="CP1">
                                                                                                                        CP1</a-select-option>
                                                                                                                      </a-select>
                                                                                                                    </a-form-item>
                                                                                                                  </a-col>
                                                                                                                </template>
                                                                                                                <template v-if="25==DeviceType">
                                                                                                                  <a-col :span="12">
                                                                                                                    <a-form-item :label="$t('fins.maxReadWords')">
                                                                                                                      <a-input-number style="width: 100%" :min="1" :max="'CP1'===editFinsPLCSeries?499:999" v-decorator="['FinsMaxReadWords',{initialValue:999,rules:[{required:true}]}]">
                                                                                                                      </a-input-number>
                                                                                                                    </a-form-item>
                                                                                                                  </a-col>
                                                                                                                </template>
                                                                                                                <template v-if="25==DeviceType">
                                                                                                                  <a-col :span="12">
                                                                                                                    <a-form-item :label="$t('fins.maxWriteWords')">
                                                                                                                      <a-input-number style="width: 100%" :min="1" :max="'CP1'===editFinsPLCSeries?496:996" v-decorator="['FinsMaxWriteWords',{initialValue:996,rules:[{required:true}]}]">
                                                                                                                      </a-input-number>
                                                                                                                    </a-form-item>
                                                                                                                  </a-col>
                                                                                                                </template>
                                                                                                                <template v-if="520==DeviceType">
                                                                                                                  <a-col :span="12">
                                                                                                                    <a-form-item :label="$t('ethernetip.ip')">
                                                                                                                      <a-input v-decorator="['EthernetIPIP',{rules:[{required:true,whitespace:true,message:$t('ethernetip.required')},{validator:validateEthernetIPAddress}]}]">
                                                                                                                      </a-input>
                                                                                                                    </a-form-item>
                                                                                                                  </a-col>
                                                                                                                </template>
                                                                                                                <template v-if="520==DeviceType">
                                                                                                                  <a-col :span="12">
                                                                                                                    <a-form-item :label="$t('ethernetip.port')">
                                                                                                                      <a-input-number style="width: 100%" :min="1" :max="65535" v-decorator="['EthernetIPPort',{initialValue:44818,rules:[{required:true}]}]">
                                                                                                                      </a-input-number>
                                                                                                                    </a-form-item>
                                                                                                                  </a-col>
                                                                                                                </template>
                                                                                                                <template v-if="520==DeviceType">
                                                                                                                  <a-col :span="12">
                                                                                                                    <a-form-item :label="$t('ethernetip.slot')">
                                                                                                                      <a-input-number style="width: 100%" :min="0" :max="255" v-decorator="['EthernetIPSlot',{initialValue:0,rules:[{required:true}]}]">
                                                                                                                      </a-input-number>
                                                                                                                    </a-form-item>
                                                                                                                  </a-col>
                                                                                                                </template>
                                                                                                                <template v-if="520==DeviceType">
                                                                                                                  <a-col :span="12">
                                                                                                                    <a-form-item :label="$t('ethernetip.timeout')">
                                                                                                                      <a-input-number style="width: 100%" :min="100" :max="60000" v-decorator="['EthernetIPTimeout',{initialValue:1000,rules:[{required:true}]}]">
                                                                                                                      </a-input-number>
                                                                                                                    </a-form-item>
                                                                                                                  </a-col>
                                                                                                                </template>
                                                                                                                <template v-if="530==DeviceType">
                                                                                                                  <a-col :span="12">
                                                                                                                    <a-form-item :label="$t('comli.transport')">
                                                                                                                      <a-select v-decorator="['COMLITransport',{initialValue:'serial'}]" @change="(event) => { editComliTransport=event; }">
                                                                                                                        <a-select-option value="serial">
                                                                                                                          {{ $t('comli.serial') }}</a-select-option>
                                                                                                                          <a-select-option value="tcp">
                                                                                                                            TCP</a-select-option>
                                                                                                                          </a-select>
                                                                                                                        </a-form-item>
                                                                                                                      </a-col>
                                                                                                                    </template>
                                                                                                                    <template v-if="530==DeviceType">
                                                                                                                      <a-col :span="12">
                                                                                                                        <a-form-item :label="$t('comli.station')">
                                                                                                                          <a-input-number style="width: 100%" :min="1" :max="247" v-decorator="['COMLIStation',{initialValue:1,rules:[{required:true}]}]">
                                                                                                                          </a-input-number>
                                                                                                                        </a-form-item>
                                                                                                                      </a-col>
                                                                                                                    </template>
                                                                                                                    <template v-if="530==DeviceType">
                                                                                                                      <a-col :span="12">
                                                                                                                        <a-form-item :label="$t('comli.probeArea')">
                                                                                                                          <a-select v-decorator="['COMLIProbeArea',{initialValue:0,rules:[{required:true}]}]">
                                                                                                                            <a-select-option :value="0">
                                                                                                                              {{ $t('comli.area0') }}</a-select-option>
                                                                                                                              <a-select-option :value="1">
                                                                                                                                {{ $t('comli.area1') }}</a-select-option>
                                                                                                                              </a-select>
                                                                                                                            </a-form-item>
                                                                                                                          </a-col>
                                                                                                                        </template>
                                                                                                                        <template v-if="530==DeviceType">
                                                                                                                          <a-col :span="12">
                                                                                                                            <a-form-item :label="$t('comli.probeAddress')">
                                                                                                                              <a-input-number style="width: 100%" :min="0" :max="1===editForm.getFieldValue('COMLIProbeArea')?3071:16383" v-decorator="['COMLIProbeAddress',{initialValue:0,rules:[{required:true}]}]">
                                                                                                                              </a-input-number>
                                                                                                                            </a-form-item>
                                                                                                                          </a-col>
                                                                                                                        </template>
                                                                                                                        <template v-if="530==DeviceType&amp;&amp;'tcp'===editComliTransport">
                                                                                                                          <a-col :span="12">
                                                                                                                            <a-form-item :label="$t('comli.ip')">
                                                                                                                              <a-input v-decorator="['COMLIIP',{rules:[{required:true,whitespace:true},{validator:validateCOMLIAddress}]}]">
                                                                                                                              </a-input>
                                                                                                                            </a-form-item>
                                                                                                                          </a-col>
                                                                                                                        </template>
                                                                                                                        <template v-if="530==DeviceType&amp;&amp;'tcp'===editComliTransport">
                                                                                                                          <a-col :span="12">
                                                                                                                            <a-form-item :label="$t('comli.port')">
                                                                                                                              <a-input-number style="width: 100%" :min="1" :max="65535" v-decorator="['COMLIPort',{initialValue:5000,rules:[{required:true}]}]">
                                                                                                                              </a-input-number>
                                                                                                                            </a-form-item>
                                                                                                                          </a-col>
                                                                                                                        </template>
                                                                                                                        <template v-if="530==DeviceType&amp;&amp;'serial'===editComliTransport">
                                                                                                                          <a-col :span="12">
                                                                                                                            <a-form-item :label="$t('comli.serialPort')">
                                                                                                                              <a-input v-decorator="['COMLISerialPort',{rules:[{required:true,whitespace:true}]}]">
                                                                                                                              </a-input>
                                                                                                                            </a-form-item>
                                                                                                                          </a-col>
                                                                                                                        </template>
                                                                                                                        <template v-if="530==DeviceType&amp;&amp;'serial'===editComliTransport">
                                                                                                                          <a-col :span="12">
                                                                                                                            <a-form-item :label="$t('comli.baudRate')">
                                                                                                                              <a-select v-decorator="['COMLIBaudRate',{initialValue:9600}]">
                                                                                                                                <template v-for="item in [1200,2400,4800,9600,19200,38400,57600,115200]">
                                                                                                                                  <a-select-option :value="item" :key="item">
                                                                                                                                    {{ item }}</a-select-option>
                                                                                                                                  </template>
                                                                                                                                </a-select>
                                                                                                                              </a-form-item>
                                                                                                                            </a-col>
                                                                                                                          </template>
                                                                                                                          <template v-if="530==DeviceType&amp;&amp;'serial'===editComliTransport">
                                                                                                                            <a-col :span="8">
                                                                                                                              <a-form-item :label="$t('comli.dataBits')">
                                                                                                                                <a-input-number style="width: 100%" :min="8" :max="8" disabled="" v-decorator="['COMLIDataBits',{initialValue:8}]">
                                                                                                                                </a-input-number>
                                                                                                                              </a-form-item>
                                                                                                                            </a-col>
                                                                                                                          </template>
                                                                                                                          <template v-if="530==DeviceType&amp;&amp;'serial'===editComliTransport">
                                                                                                                            <a-col :span="8">
                                                                                                                              <a-form-item :label="$t('comli.parity')">
                                                                                                                                <a-select v-decorator="['COMLIParity',{initialValue:'odd'}]">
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
                                                                                                                                <template v-if="530==DeviceType&amp;&amp;'serial'===editComliTransport">
                                                                                                                                  <a-col :span="8">
                                                                                                                                    <a-form-item :label="$t('comli.stopBits')">
                                                                                                                                      <a-select v-decorator="['COMLIStopBits',{initialValue:'1'}]">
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
                                                                                                                                      <template v-if="530==DeviceType">
                                                                                                                                        <a-col :span="12">
                                                                                                                                          <a-form-item :label="$t('comli.timeout')">
                                                                                                                                            <a-input-number style="width: 100%" :min="100" :max="60000" v-decorator="['COMLITimeout',{initialValue:1000,rules:[{required:true}]}]">
                                                                                                                                            </a-input-number>
                                                                                                                                          </a-form-item>
                                                                                                                                        </a-col>
                                                                                                                                      </template>
                                                                                                                                      <template v-if="530==DeviceType">
                                                                                                                                        <a-col :span="12">
                                                                                                                                          <a-form-item :label="$t('comli.retry')">
                                                                                                                                            <a-input-number style="width: 100%" :min="0" :max="10" v-decorator="['COMLIRetry',{initialValue:2,rules:[{required:true}]}]">
                                                                                                                                            </a-input-number>
                                                                                                                                          </a-form-item>
                                                                                                                                        </a-col>
                                                                                                                                      </template>
                                                                                                                                      <template v-if="530==DeviceType">
                                                                                                                                        <a-col :span="12">
                                                                                                                                          <a-form-item :label="$t('comli.commandInterval')">
                                                                                                                                            <a-input-number style="width: 100%" :min="0" :max="60000" v-decorator="['COMLICommandInterval',{initialValue:0,rules:[{required:true}]}]">
                                                                                                                                            </a-input-number>
                                                                                                                                          </a-form-item>
                                                                                                                                        </a-col>
                                                                                                                                      </template>
                                                                                                                                      <template v-if="20==DeviceType">
                                                                                                                                        <div>
                                                                                                                                          <a-col :span="12">
                                                                                                                                            <a-form-item :label="$t('dataModel.SimS7Model.ClientID')">
                                                                                                                                              <a-input v-decorator="['ClientID',{rules:[{required:true,message:$t('dataModel.SimS7Model.ClientID'),whitespace:true}]}]">
                                                                                                                                              </a-input>
                                                                                                                                            </a-form-item>
                                                                                                                                          </a-col>
                                                                                                                                        </div>
                                                                                                                                      </template>
                                                                                                                                      <template v-if="30==DeviceType">
                                                                                                                                        <div>
                                                                                                                                          <template v-if="'TCPServer'==DLT645ConnectType">
                                                                                                                                            <a-col :span="12">
                                                                                                                                              <a-form-item>
                                                                                                                                                <span slot="label">
                                                                                                                                                  {{ $t('device.RegisterPack') }}  {{ $t('device.RegisterPackByte') }}
                                                                                                                                                  <span style="cursor: pointer" @click="copyFn(RegisterPackByte)">
                                                                                                                                                    {{ RegisterPackByte }}</span>
                                                                                                                                                  </span>
                                                                                                                                                  <a-input-number style="width: 100%" v-decorator="['RegisterPack',{rules:[{required:true,message:$t('device.RegisterPack')}]}]" @change="(event) => { return RegisterPack(event,1); }">
                                                                                                                                                  </a-input-number>
                                                                                                                                                </a-form-item>
                                                                                                                                              </a-col>
                                                                                                                                            </template>
                                                                                                                                            <template v-if="'TCPClient'==DLT645ConnectType">
                                                                                                                                              <div>
                                                                                                                                                <a-col :span="12">
                                                                                                                                                  <a-form-item :label="$t('dataModel.modbusModel.IpAddress')">
                                                                                                                                                    <a-input autocomplete="autocomplete" v-decorator="['IPAddress',{rules:[{required:true,message:$t('dataModel.modbusModel.IpAddress'),whitespace:true}]}]">
                                                                                                                                                    </a-input>
                                                                                                                                                  </a-form-item>
                                                                                                                                                </a-col>
                                                                                                                                                <a-col :span="12">
                                                                                                                                                  <a-form-item :label="$t('dataModel.modbusModel.Port')">
                                                                                                                                                    <a-input autocomplete="autocomplete" v-decorator="['Port',{rules:[{required:true,message:$t('dataModel.modbusModel.Port'),whitespace:true}]}]">
                                                                                                                                                    </a-input>
                                                                                                                                                  </a-form-item>
                                                                                                                                                </a-col>
                                                                                                                                              </div>
                                                                                                                                            </template>
                                                                                                                                            <a-col :span="12">
                                                                                                                                              <a-form-item :label="$t('device.packTime')">
                                                                                                                                                <a-input style="width: 100%" v-decorator="['packTime',{rules:[{required:true,message:$t('device.packTime')}]}]">
                                                                                                                                                </a-input>
                                                                                                                                              </a-form-item>
                                                                                                                                            </a-col>
                                                                                                                                            <a-col :span="12">
                                                                                                                                              <a-form-item :label="$t('dataModel.DLT645Model.ConnectAddress')">
                                                                                                                                                <a-input v-decorator="['ConnectAddress',{rules:[{required:true,message:$t('dataModel.DLT645Model.ConnectAddress'),whitespace:true}]}]">
                                                                                                                                                </a-input>
                                                                                                                                              </a-form-item>
                                                                                                                                            </a-col>
                                                                                                                                            <a-col :span="12">
                                                                                                                                              <a-form-item :label="$t('dataModel.DLT645Model.OperatorCode')">
                                                                                                                                                <a-input v-decorator="['OperatorCode',{rules:[{required:true,message:$t('dataModel.DLT645Model.OperatorCode'),whitespace:true}]}]">
                                                                                                                                                </a-input>
                                                                                                                                              </a-form-item>
                                                                                                                                            </a-col>
                                                                                                                                            <a-col :span="12">
                                                                                                                                              <a-form-item :label="$t('dataModel.DLT645Model.Password')">
                                                                                                                                                <a-input v-decorator="['Password',{rules:[{required:true,message:$t('dataModel.DLT645Model.Password'),whitespace:true}]}]">
                                                                                                                                                </a-input>
                                                                                                                                              </a-form-item>
                                                                                                                                            </a-col>
                                                                                                                                            <a-col :span="12">
                                                                                                                                              <a-form-item :label="$t('dataModel.DLT645Model.BeforeCode')">
                                                                                                                                                <a-select v-decorator="['BeforeCode',{rules:[{required:true,message:$t('dataModel.DLT645Model.BeforeCode'),whitespace:true}]}]">
                                                                                                                                                  <a-select-option value="1">
                                                                                                                                                    {{ $t('dataModel.DLT645Model.Enable') }}</a-select-option>
                                                                                                                                                    <a-select-option value="0">
                                                                                                                                                      {{ $t('dataModel.DLT645Model.Disable') }}</a-select-option>
                                                                                                                                                    </a-select>
                                                                                                                                                  </a-form-item>
                                                                                                                                                </a-col>
                                                                                                                                              </div>
                                                                                                                                            </template>
                                                                                                                                            <template v-if="40==DeviceType">
                                                                                                                                              <div>
                                                                                                                                                <a-col :span="12">
                                                                                                                                                  <a-form-item :label="$t('dataModel.modbusModel.IpAddress')">
                                                                                                                                                    <a-input autocomplete="autocomplete" v-decorator="['IPAddress',{rules:[{required:true,message:$t('dataModel.modbusModel.IpAddress'),whitespace:true}]}]">
                                                                                                                                                    </a-input>
                                                                                                                                                  </a-form-item>
                                                                                                                                                </a-col>
                                                                                                                                                <a-col :span="12">
                                                                                                                                                  <a-form-item :label="$t('dataModel.modbusModel.Port')">
                                                                                                                                                    <a-input autocomplete="autocomplete" v-decorator="['Port',{rules:[{required:true,message:$t('dataModel.modbusModel.Port'),whitespace:true}]}]">
                                                                                                                                                    </a-input>
                                                                                                                                                  </a-form-item>
                                                                                                                                                </a-col>
                                                                                                                                                <a-col :span="12">
                                                                                                                                                  <a-form-item :label="$t('dataModel.IEC104Model.DeviceAddress')">
                                                                                                                                                    <a-input autocomplete="autocomplete" v-decorator="['DeviceAddress',{rules:[{required:true,message:$t('dataModel.IEC104Model.DeviceAddress'),whitespace:true}]}]">
                                                                                                                                                    </a-input>
                                                                                                                                                  </a-form-item>
                                                                                                                                                </a-col>
                                                                                                                                              </div>
                                                                                                                                            </template>
                                                                                                                                            <template v-if="350==DeviceType">
                                                                                                                                              <a-col :span="12">
                                                                                                                                                <a-form-item :label="$t('device.IEC61850EndPoint')">
                                                                                                                                                  <a-input v-decorator="['IEC61850EndPoint',{rules:[{required:true,message:$t('device.IEC61850EndPoint'),whitespace:true}]}]">
                                                                                                                                                  </a-input>
                                                                                                                                                </a-form-item>
                                                                                                                                              </a-col>
                                                                                                                                            </template>
                                                                                                                                            <template v-if="350==DeviceType">
                                                                                                                                              <a-col :span="12">
                                                                                                                                                <a-form-item :label="$t('dataModel.modbusModel.Port')">
                                                                                                                                                  <a-input autocomplete="autocomplete" v-decorator="['IEC61850Port',{rules:[{required:true,message:$t('dataModel.modbusModel.Port'),whitespace:true}]}]">
                                                                                                                                                  </a-input>
                                                                                                                                                </a-form-item>
                                                                                                                                              </a-col>
                                                                                                                                            </template>
                                                                                                                                            <template v-if="470==DeviceType">
                                                                                                                                              <a-col :span="12">
                                                                                                                                                <a-form-item :label="$t('device.HJ212DeviceSN')">
                                                                                                                                                  <a-input v-decorator="['HJ212DeviceSN',{rules:[{required:true,message:$t('device.HJ212DeviceSN'),whitespace:true}]}]">
                                                                                                                                                  </a-input>
                                                                                                                                                </a-form-item>
                                                                                                                                              </a-col>
                                                                                                                                            </template>
                                                                                                                                            <template v-if="470==DeviceType">
                                                                                                                                              <a-col :span="12">
                                                                                                                                                <a-form-item :label="$t('device.HJ212PW')">
                                                                                                                                                  <a-input autocomplete="autocomplete" v-decorator="['HJ212PW',{rules:[{required:true,message:$t('device.HJ212PW'),whitespace:true}]}]">
                                                                                                                                                  </a-input>
                                                                                                                                                </a-form-item>
                                                                                                                                              </a-col>
                                                                                                                                            </template>
                                                                                                                                            <template v-if="531==DeviceType">
                                                                                                                                              <div>
                                                                                                                                                <a-col :span="12">
                                                                                                                                                  <a-form-item :label="$t('device.SL651StationCode')">
                                                                                                                                                    <a-input placeholder="10位遥测站地址，留空则接收所有站码" v-decorator="['SL651StationCode',{initialValue:'0010100001',rules:[{required:false,message:$t('device.SL651StationCode'),whitespace:true}]}]">
                                                                                                                                                    </a-input>
                                                                                                                                                  </a-form-item>
                                                                                                                                                </a-col>
                                                                                                                                                <a-col :span="12">
                                                                                                                                                  <a-form-item :label="$t('device.SL651Password')">
                                                                                                                                                    <a-input placeholder="4位HEX，留空则不校验" v-decorator="['SL651Password',{initialValue:'',rules:[{required:false,whitespace:true}]}]">
                                                                                                                                                    </a-input>
                                                                                                                                                  </a-form-item>
                                                                                                                                                </a-col>
                                                                                                                                                <a-col :span="12">
                                                                                                                                                  <a-form-item :label="$t('device.SL651CenterAddr')">
                                                                                                                                                    <a-input-number style="width: 100%" :min="1" :max="255" placeholder="默认1" v-decorator="['SL651CenterAddr',{initialValue:1}]">
                                                                                                                                                    </a-input-number>
                                                                                                                                                  </a-form-item>
                                                                                                                                                </a-col>
                                                                                                                                              </div>
                                                                                                                                            </template>
                                                                                                                                            <template v-if="490==DeviceType">
                                                                                                                                              <div>
                                                                                                                                                <template v-if="'TCPServer'==CJT188ConnectType">
                                                                                                                                                  <a-col :span="12">
                                                                                                                                                    <a-form-item>
                                                                                                                                                      <span slot="label">
                                                                                                                                                        {{ $t('device.RegisterPack') }}  {{ $t('device.RegisterPackByte') }}
                                                                                                                                                        <span style="cursor: pointer" @click="copyFn(RegisterPackByte)">
                                                                                                                                                          {{ RegisterPackByte }}</span>
                                                                                                                                                        </span>
                                                                                                                                                        <a-input-number style="width: 100%" v-decorator="['RegisterPack',{rules:[{required:true,message:$t('device.RegisterPack')}]}]" @change="(event) => { return RegisterPack(event,1); }">
                                                                                                                                                        </a-input-number>
                                                                                                                                                      </a-form-item>
                                                                                                                                                    </a-col>
                                                                                                                                                  </template>
                                                                                                                                                  <template v-if="'TCPClient'==CJT188ConnectType">
                                                                                                                                                    <div>
                                                                                                                                                      <a-col :span="12">
                                                                                                                                                        <a-form-item :label="$t('dataModel.modbusModel.IpAddress')">
                                                                                                                                                          <a-input autocomplete="autocomplete" v-decorator="['IPAddress',{rules:[{required:true,message:$t('dataModel.modbusModel.IpAddress'),whitespace:true}]}]">
                                                                                                                                                          </a-input>
                                                                                                                                                        </a-form-item>
                                                                                                                                                      </a-col>
                                                                                                                                                      <a-col :span="12">
                                                                                                                                                        <a-form-item :label="$t('dataModel.modbusModel.Port')">
                                                                                                                                                          <a-input autocomplete="autocomplete" v-decorator="['Port',{rules:[{required:true,message:$t('dataModel.modbusModel.Port'),whitespace:true}]}]">
                                                                                                                                                          </a-input>
                                                                                                                                                        </a-form-item>
                                                                                                                                                      </a-col>
                                                                                                                                                    </div>
                                                                                                                                                  </template>
                                                                                                                                                  <a-col :span="12">
                                                                                                                                                    <a-form-item :label="$t('dataModel.DLT645Model.ConnectAddress')">
                                                                                                                                                      <a-input v-decorator="['ConnectAddress',{rules:[{required:true,message:$t('dataModel.DLT645Model.ConnectAddress'),whitespace:true}]}]">
                                                                                                                                                      </a-input>
                                                                                                                                                    </a-form-item>
                                                                                                                                                  </a-col>
                                                                                                                                                </div>
                                                                                                                                              </template>
                                                                                                                                              <template v-if="500==DeviceType">
                                                                                                                                                <div>
                                                                                                                                                  <a-col :span="12">
                                                                                                                                                    <a-form-item :label="$t('dataModel.modbusModel.IpAddress')">
                                                                                                                                                      <a-input autocomplete="autocomplete" v-decorator="['BACnetIPAddress',{rules:[{required:true,message:$t('dataModel.modbusModel.IpAddress'),whitespace:true}]}]">
                                                                                                                                                      </a-input>
                                                                                                                                                    </a-form-item>
                                                                                                                                                  </a-col>
                                                                                                                                                  <a-col :span="12">
                                                                                                                                                    <a-form-item :label="$t('dataModel.modbusModel.Port')">
                                                                                                                                                      <a-input autocomplete="autocomplete" v-decorator="['BACnetPort',{rules:[{required:true,message:$t('dataModel.modbusModel.Port'),whitespace:true}]}]">
                                                                                                                                                      </a-input>
                                                                                                                                                    </a-form-item>
                                                                                                                                                  </a-col>
                                                                                                                                                </div>
                                                                                                                                              </template>
                                                                                                                                              <template v-if="540==DeviceType">
                                                                                                                                                <div>
                                                                                                                                                  <a-col :span="12">
                                                                                                                                                    <a-form-item :label="$t('SystemParams.GB28181Server.DeviceID')">
                                                                                                                                                      <a-input disabled="" v-decorator="['GBDeviceId']">
                                                                                                                                                      </a-input>
                                                                                                                                                    </a-form-item>
                                                                                                                                                  </a-col>
                                                                                                                                                  <a-col :span="12">
                                                                                                                                                    <a-form-item :label="$t('SystemParams.GB28181Server.ChannelStream')">
                                                                                                                                                      <a-input disabled="" v-decorator="['GBChannelId']">
                                                                                                                                                      </a-input>
                                                                                                                                                    </a-form-item>
                                                                                                                                                  </a-col>
                                                                                                                                                </div>
                                                                                                                                              </template>
                                                                                                                                              <template v-if="20!=DeviceType">
                                                                                                                                                <div>
                                                                                                                                                  <template v-if="25!=DeviceType">
                                                                                                                                                    <a-col :span="12">
                                                                                                                                                      <a-form-item :label="$t('dataModel.TimeOut')">
                                                                                                                                                        <a-input v-decorator="['timeout',{rules:[{required:true,message:$t('dataModel.TimeOut'),whitespace:true}]}]">
                                                                                                                                                        </a-input>
                                                                                                                                                      </a-form-item>
                                                                                                                                                    </a-col>
                                                                                                                                                  </template>
                                                                                                                                                  <a-col :span="12">
                                                                                                                                                    <a-form-item :label="$t('dataModel.FailedTimes')">
                                                                                                                                                      <a-input v-decorator="['failedTimes',{rules:[{required:true,message:$t('dataModel.FailedTimes'),whitespace:true}]}]">
                                                                                                                                                      </a-input>
                                                                                                                                                    </a-form-item>
                                                                                                                                                  </a-col>
                                                                                                                                                  <a-col :span="12">
                                                                                                                                                    <template v-if="5!=DeviceType">
                                                                                                                                                      <a-form-item :label="$t('dataModel.Interval')">
                                                                                                                                                        <a-input v-decorator="['interval',{rules:[{required:true,message:$t('dataModel.Interval'),whitespace:true}]}]">
                                                                                                                                                        </a-input>
                                                                                                                                                      </a-form-item>
                                                                                                                                                    </template>
                                                                                                                                                  </a-col>
                                                                                                                                                </div>
                                                                                                                                              </template>
                                                                                                                                              <a-col :span="12">
                                                                                                                                                <a-form-item :label="$t('dataModel.offlineClear')">
                                                                                                                                                  <a-select v-decorator="['offlineClear',{rules:[{required:true,message:$t('dataModel.offlineClear')}],initialValue:'2'}]">
                                                                                                                                                    <a-select-option value="1">
                                                                                                                                                      {{ $t('dataModel.offlineClearIs') }}</a-select-option>
                                                                                                                                                      <a-select-option value="2">
                                                                                                                                                        {{ $t('dataModel.offlineClearNo') }}</a-select-option>
                                                                                                                                                      </a-select>
                                                                                                                                                    </a-form-item>
                                                                                                                                                  </a-col>
                                                                                                                                                  <a-col :span="12">
                                                                                                                                                    <a-form-item :label="$t('dataModel.offlineClearDefault')">
                                                                                                                                                      <a-input v-decorator="['offlineDefaultValue',{initialValue:'0',rules:[{required:true,message:$t('dataModel.offlineClearDefault'),whitespace:true}]}]">
                                                                                                                                                      </a-input>
                                                                                                                                                    </a-form-item>
                                                                                                                                                  </a-col>
                                                                                                                                                  <a-col :span="12">
                                                                                                                                                    <a-form-item :label="$t('dataModel.longitude')">
                                                                                                                                                      <a-input v-model="longitude" @dblclick="(event) => { mapVisible=true; }">
                                                                                                                                                      </a-input>
                                                                                                                                                    </a-form-item>
                                                                                                                                                  </a-col>
                                                                                                                                                  <a-col :span="12">
                                                                                                                                                    <a-form-item :label="$t('dataModel.latitude')">
                                                                                                                                                      <a-input v-model="latitude" @dblclick="(event) => { mapVisible=true; }">
                                                                                                                                                      </a-input>
                                                                                                                                                    </a-form-item>
                                                                                                                                                  </a-col>
                                                                                                                                                </a-row>
                                                                                                                                              </div>
                                                                                                                                            </template>
                                                                                                                                            <template v-else>
                                                                                                                                              <template v-if="0==editType">
                                                                                                                                                <div v-auth:role="'edit'">
                                                                                                                                                  <a-row :gutter="16">
                                                                                                                                                    <a-col :span="12">
                                                                                                                                                      <a-form-item :label="$t('monitor.ZoneName')">
                                                                                                                                                        <a-input v-decorator="['name',{rules:[{required:true,message:$t('monitor.ZoneName')}]}]">
                                                                                                                                                        </a-input>
                                                                                                                                                      </a-form-item>
                                                                                                                                                    </a-col>
                                                                                                                                                    <a-col :span="12">
                                                                                                                                                      <a-form-item :label="$t('device.deviceConfigurationModelName')">
                                                                                                                                                        <a-select :disabled="edit" allowClear="" v-decorator="['configurationModel',{rules:[{required:false,message:$t('device.deviceConfigurationModelName')}]}]">
                                                                                                                                                          <template v-for="(item, index) in configurationModel">
                                                                                                                                                            <a-select-option :value="item.uuid" :key="index">
                                                                                                                                                              {{ item.name }}</a-select-option>
                                                                                                                                                            </template>
                                                                                                                                                          </a-select>
                                                                                                                                                        </a-form-item>
                                                                                                                                                      </a-col>
                                                                                                                                                      <a-col :span="12">
                                                                                                                                                        <a-form-item :label="$t('device.deviceConfigurationPageName')">
                                                                                                                                                          <a-select :disabled="edit" allowClear="" v-decorator="['configurationPageUUID',{rules:[{required:false,message:$t('device.deviceConfigurationPageName')}]}]">
                                                                                                                                                            <template v-for="(item, index) in displayPageList">
                                                                                                                                                              <a-select-option :value="item.value" :key="index">
                                                                                                                                                                {{ item.label }}</a-select-option>
                                                                                                                                                              </template>
                                                                                                                                                            </a-select>
                                                                                                                                                          </a-form-item>
                                                                                                                                                        </a-col>
                                                                                                                                                      </a-row>
                                                                                                                                                    </div>
                                                                                                                                                  </template>
                                                                                                                                                </template>
                                                                                                                                                <a-row :gutter="16" v-auth:role="'edit'">
                                                                                                                                                  <a-col :span="24">
                                                                                                                                                    <a-form-item :label="$t('device.deviceDec')">
                                                                                                                                                      <a-textarea :rows="4" v-decorator="['description',{rules:[{required:false,message:$t('device.deviceDec')}]}]">
                                                                                                                                                      </a-textarea>
                                                                                                                                                    </a-form-item>
                                                                                                                                                  </a-col>
                                                                                                                                                </a-row>
                                                                                                                                                <a-form-item style="margin-top: 24px" :wrapperCol="{span:10,offset:7}">
                                                                                                                                                  <a-button type="primary" htmlType="submit" v-auth:role="'edit'" @click="editDeviceOrZone">
                                                                                                                                                    {{ $t('dataModel.edit') }}</a-button>
                                                                                                                                                    <template v-if="!(!editIsDevice||25!=DeviceType&amp;&amp;520!=DeviceType&amp;&amp;530!=DeviceType)">
                                                                                                                                                      <a-button style="margin-left: 8px" icon="api" :loading="isTesting" v-auth:role="'edit'" @click="testProtocolConnection(true)">
                                                                                                                                                        {{ $t('device.TestConnect') }}</a-button>
                                                                                                                                                      </template>
                                                                                                                                                      <a-popconfirm :title="$t('dataModel.deleteConfirm')" v-auth:role="'delete'" @confirm="deleteRecord(editUuid,1)">
                                                                                                                                                        <a-button style="margin-left: 8px" type="danger">
                                                                                                                                                          {{ $t('dataModel.delete') }}</a-button>
                                                                                                                                                        </a-popconfirm>
                                                                                                                                                        <a-button style="margin-left: 8px" @click="backZoneList()">
                                                                                                                                                          {{ $t('dataModel.back') }}</a-button>
                                                                                                                                                        </a-form-item>
                                                                                                                                                      </a-form>
                                                                                                                                                    </div>
                                                                                                                                                  </template>
                                                                                                                                                </template>
                                                                                                                                                <template v-else>
                                                                                                                                                  <a-table :loading="false" rowKey="no" :row-selection="rowSelection" :pagination="pagination" :columns="columns" :data-source="tableDataSource">
                                                                                                                                                    <template v-for="(item, index) in columns">
                                                                                                                                                      <template :slot="item.slotName">
                                                                                                                                                        <span :key="index">
                                                                                                                                                          {{ $t(item.slotName) }}</span>
                                                                                                                                                        </template>
                                                                                                                                                      </template>
                                                                                                                                                      <template #nodeType="slotScope">
                                                                                                                                                        <span>
                                                                                                                                                          <template v-if="0==slotScope">
                                                                                                                                                            <div style="color: #FFCC00">
                                                                                                                                                              {{ $t('monitor.ZoneType') }}</div>
                                                                                                                                                            </template>
                                                                                                                                                            <template v-else>
                                                                                                                                                              <template v-if="1==slotScope">
                                                                                                                                                                <div style="color: #990000">
                                                                                                                                                                  {{ $t('monitor.DeivceType') }}</div>
                                                                                                                                                                </template>
                                                                                                                                                              </template>
                                                                                                                                                            </span>
                                                                                                                                                          </template>
                                                                                                                                                          <template #deviceType="slotScope, slotData">
                                                                                                                                                            <span>
                                                                                                                                                              <template v-if="1==slotData.nodeType">
                                                                                                                                                                <div>
                                                                                                                                                                  <template v-for="item in supportDeviceList">
                                                                                                                                                                    <div :key="item.type">
                                                                                                                                                                      <template v-if="item.type==slotScope">
                                                                                                                                                                        <div>
                                                                                                                                                                          {{ $t(item.name) }}</div>
                                                                                                                                                                        </template>
                                                                                                                                                                      </div>
                                                                                                                                                                    </template>
                                                                                                                                                                  </div>
                                                                                                                                                                </template>
                                                                                                                                                                <template v-else>
                                                                                                                                                                  <div>
                                                                                                                                                                    -</div>
                                                                                                                                                                  </template>
                                                                                                                                                                </span>
                                                                                                                                                              </template>
                                                                                                                                                              <template #Status="slotScope, slotData">
                                                                                                                                                                <span>
                                                                                                                                                                  <template v-if="1==slotData.nodeType">
                                                                                                                                                                    <div style="color: grey">
                                                                                                                                                                      <template v-if="0==slotScope">
                                                                                                                                                                        <div style="color: grey">
                                                                                                                                                                          {{ $t('monitor.Offline') }}</div>
                                                                                                                                                                        </template>
                                                                                                                                                                        <template v-else>
                                                                                                                                                                          <template v-if="1==slotScope">
                                                                                                                                                                            <div style="color: green">
                                                                                                                                                                              {{ $t('monitor.Online') }}</div>
                                                                                                                                                                            </template>
                                                                                                                                                                            <template v-else>
                                                                                                                                                                              <template v-if="2==slotScope">
                                                                                                                                                                                <div style="color: #e60927">
                                                                                                                                                                                  {{ $t('monitor.NonActivated') }}</div>
                                                                                                                                                                                </template>
                                                                                                                                                                                <template v-else>
                                                                                                                                                                                  <template v-if="3==slotScope">
                                                                                                                                                                                    <div style="color: #e60927">
                                                                                                                                                                                      {{ $t('monitor.deviceStop') }}</div>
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
                                                                                                                                                                        <template #action="slotScope, slotData">
                                                                                                                                                                          <div>
                                                                                                                                                                            <a style="cursor: pointer; color: #13C2C2" type="link" v-auth:role="'edit'" @click="goToEdit(slotData.extra)">
                                                                                                                                                                              <a-icon type="edit">
                                                                                                                                                                              </a-icon>
                                                                                                                                                                              <span style="margin-left: 2px">
                                                                                                                                                                                {{ $t('monitor.nodeEdit') }}</span>
                                                                                                                                                                              </a>
                                                                                                                                                                              <a-divider type="vertical">
                                                                                                                                                                              </a-divider>
                                                                                                                                                                              <template v-if="1==slotData.nodeType">
                                                                                                                                                                                <a style="cursor: pointer; color: #13C2C2" type="link" v-auth:role="'edit'" @click="goToCopy(slotData.extra)">
                                                                                                                                                                                  <a-icon type="copy">
                                                                                                                                                                                  </a-icon>
                                                                                                                                                                                  <span style="margin-left: 2px">
                                                                                                                                                                                    {{ $t('monitor.nodeCopy') }}</span>
                                                                                                                                                                                  </a>
                                                                                                                                                                                </template>
                                                                                                                                                                                <template v-if="1==slotData.nodeType||0!=slotData.extra.pid">
                                                                                                                                                                                  <a-popconfirm :title="$t('dataModel.deleteConfirm')" v-auth:role="'delete'" @confirm="deleteRecord(slotData.key,slotData.nodeType)">
                                                                                                                                                                                    <a-divider type="vertical">
                                                                                                                                                                                    </a-divider>
                                                                                                                                                                                    <a-icon style="color: red" type="question-circle-o" slot="icon">
                                                                                                                                                                                    </a-icon>
                                                                                                                                                                                    <a-icon type="delete" theme="twoTone" two-tone-color="#eb2f96">
                                                                                                                                                                                    </a-icon>
                                                                                                                                                                                    <a style="color: #eb2f96">
                                                                                                                                                                                      {{ $t('dataModel.delete') }}</a>
                                                                                                                                                                                      <a-divider type="vertical">
                                                                                                                                                                                      </a-divider>
                                                                                                                                                                                    </a-popconfirm>
                                                                                                                                                                                  </template>
                                                                                                                                                                                  <template v-if="slotData.IsEnable&amp;&amp;1==slotData.nodeType&amp;&amp;480!=slotData.deviceType">
                                                                                                                                                                                    <a-popconfirm :title="$t('monitor.StopDeviceTips')" :ok-text="$t('component.systemImageModel.delImageYes')" :cancel-text="$t('component.systemImageModel.delImageNo')" v-auth:role="'edit'" @confirm="SetDeviceEnable(false,slotData.extra.uuid,slotData.deviceType,slotData.nodeName)">
                                                                                                                                                                                      <a style="cursor: pointer; color: #d73165" type="link">
                                                                                                                                                                                        <a-icon type="stop">
                                                                                                                                                                                        </a-icon>
                                                                                                                                                                                        <span style="margin-left: 2px">
                                                                                                                                                                                          {{ $t('monitor.NodeStop') }}</span>
                                                                                                                                                                                        </a>
                                                                                                                                                                                      </a-popconfirm>
                                                                                                                                                                                    </template>
                                                                                                                                                                                    <template v-if="!(slotData.IsEnable||1!=slotData.nodeType||480==slotData.deviceType)">
                                                                                                                                                                                      <a style="cursor: pointer; color: #F4A460" type="link" v-auth:role="'edit'" @click="SetDeviceEnable(true,slotData.extra.uuid,slotData.deviceType,slotData.nodeName)">
                                                                                                                                                                                        <a-icon type="caret-right">
                                                                                                                                                                                        </a-icon>
                                                                                                                                                                                        <span style="margin-left: 2px">
                                                                                                                                                                                          {{ $t('monitor.NodeStart') }}</span>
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
                                                                                                                                                                      <a-modal :title="$t('status.tooltipPickCoordinates')" :footer="null" :zIndex="999999" v-drag-modal v-model="mapVisible">
                                                                                                                                                                        <baidu-map style="display: flex; flex-direction: column-reverse" id="allmap" :ak="baiduAk" :scroll-wheel-zoom="true" @ready="mapReady" @click="getLocation">
                                                                                                                                                                          <div style="display: flex; justify-content: center; margin: 15px">
                                                                                                                                                                            <bm-auto-complete :sugStyle="{zIndex:999999}" v-model="searchJingwei">
                                                                                                                                                                              <a-input style="width: 300px; margin-right: 15px" :placeholder="$t('status.placeholderInputAddress')" v-model="searchJingwei">
                                                                                                                                                                              </a-input>
                                                                                                                                                                            </bm-auto-complete>
                                                                                                                                                                            <a-button type="primary" @click="getBaiduMapPoint">
                                                                                                                                                                              {{ $t('status.search') }}</a-button>
                                                                                                                                                                            </div>
                                                                                                                                                                            <bm-map-type :map-types="['BMAP_NORMAL_MAP','BMAP_HYBRID_MAP']" anchor="BMAP_ANCHOR_TOP_LEFT">
                                                                                                                                                                            </bm-map-type>
                                                                                                                                                                            <template v-if="infoWindowShow">
                                                                                                                                                                              <bm-marker :position="{lng:longitude,lat:latitude}">
                                                                                                                                                                                <bm-label content="" :labelStyle="{color:'red',fontSize:'24px'}" :offset="{width:-35,height:30}">
                                                                                                                                                                                </bm-label>
                                                                                                                                                                              </bm-marker>
                                                                                                                                                                            </template>
                                                                                                                                                                            <bm-info-window :position="{lng:longitude,lat:latitude}" :show="infoWindowShow" @clickclose="infoWindowClose">
                                                                                                                                                                              <p>
                                                                                                                                                                                {{ $t('dataModel.latitude') }}:{{ latitude }}</p>
                                                                                                                                                                                <p>
                                                                                                                                                                                  {{ $t('dataModel.longitude') }}:{{ longitude }}</p>
                                                                                                                                                                                </bm-info-window>
                                                                                                                                                                              </baidu-map>
                                                                                                                                                                            </a-modal>
                                                                                                                                                                            <a-modal :title="$t('monitor.nodeCopyTitle')" :visible="CopyVisible" @ok="CopyHandleOk" @cancel="(event) => { CopyVisible=false; }">
                                                                                                                                                                              <a-form :form="form" :label-col="{span:5}" :wrapper-col="{span:12}">
                                                                                                                                                                                <a-form-item :label="$t('monitor.nodeCopyNumber')">
                                                                                                                                                                                  <a-input-number style="width: 100%" :min="1" :max="100" v-model="CopyNumber">
                                                                                                                                                                                  </a-input-number>
                                                                                                                                                                                </a-form-item>
                                                                                                                                                                                <a-form-item :label="$t('monitor.nodeCopyType')">
                                                                                                                                                                                  <a-select :disabled="true" v-model="CopyDeviceType">
                                                                                                                                                                                    <template v-for="(item, index) in supportDeviceList">
                                                                                                                                                                                      <a-select-option :value="item.type" :key="index">
                                                                                                                                                                                        {{ $t(item.name) }}</a-select-option>
                                                                                                                                                                                      </template>
                                                                                                                                                                                    </a-select>
                                                                                                                                                                                  </a-form-item>
                                                                                                                                                                                </a-form>
                                                                                                                                                                              </a-modal>
                                                                                                                                                                            </div>
</template>

<script>import typeofValue from "@babel/runtime/helpers/esm/typeof";
import * as snmpApi from "@/api/services/SnmpApi";
import * as finsApi from "@/api/services/FinsApi";
import * as ethernetIpApi from "@/api/services/EthernetIpApi";
import * as comliApi from "@/api/services/ComliApi";
import * as sl651Api from "@/api/services/Sl651Api";
import * as monitorApi from "@/api/services/MonitorApi";
import DeviceTreeComponent from "@/components/device/DeviceTree.vue";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import * as deviceSecret from "@/utils/modules/DeviceSecret";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
var _auchCRCHiRecord = {
    _auchCRCHi: [0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64],
    _auchCRCLo: [0, 192, 193, 1, 195, 3, 2, 194, 198, 6, 7, 199, 5, 197, 196, 4, 204, 12, 13, 205, 15, 207, 206, 14, 10, 202, 203, 11, 201, 9, 8, 200, 216, 24, 25, 217, 27, 219, 218, 26, 30, 222, 223, 31, 221, 29, 28, 220, 20, 212, 213, 21, 215, 23, 22, 214, 210, 18, 19, 211, 17, 209, 208, 16, 240, 48, 49, 241, 51, 243, 242, 50, 54, 246, 247, 55, 245, 53, 52, 244, 60, 252, 253, 61, 255, 63, 62, 254, 250, 58, 59, 251, 57, 249, 248, 56, 40, 232, 233, 41, 235, 43, 42, 234, 238, 46, 47, 239, 45, 237, 236, 44, 228, 36, 37, 229, 39, 231, 230, 38, 34, 226, 227, 35, 225, 33, 32, 224, 160, 96, 97, 161, 99, 163, 162, 98, 102, 166, 167, 103, 165, 101, 100, 164, 108, 172, 173, 109, 175, 111, 110, 174, 170, 106, 107, 171, 105, 169, 168, 104, 120, 184, 185, 121, 187, 123, 122, 186, 190, 126, 127, 191, 125, 189, 188, 124, 180, 116, 117, 181, 119, 183, 182, 118, 114, 178, 179, 115, 177, 113, 112, 176, 80, 144, 145, 81, 147, 83, 82, 146, 150, 86, 87, 151, 85, 149, 148, 84, 156, 92, 93, 157, 95, 159, 158, 94, 90, 154, 155, 91, 153, 89, 88, 152, 136, 72, 73, 137, 75, 139, 138, 74, 78, 142, 143, 79, 141, 77, 76, 140, 68, 132, 133, 69, 135, 71, 70, 134, 130, 66, 67, 131, 65, 129, 128, 64],
    CRC16: function (lengthValue) {
      for (var numericValue = 255, numericValueSecondary = 255, numericValueTertiary = 0; numericValueTertiary < lengthValue.length; numericValueTertiary++) {
        var computedValue = numericValue ^ lengthValue[numericValueTertiary];
        numericValue = numericValueSecondary ^ _auchCRCHiRecord._auchCRCHi[computedValue];
        numericValueSecondary = _auchCRCHiRecord._auchCRCLo[computedValue];
      }
      return _auchCRCHiRecord.padLeft((numericValue << 8 | numericValueSecondary).toString(16).toUpperCase(), 4, "0");
    },
    isArray: function (itemValue) {
      return "[object Array]" === Object.prototype.toString.call(itemValue);
    },
    ToCRC16: function (entryValue) {
      return _auchCRCHiRecord.CRC16(_auchCRCHiRecord.isArray(entryValue) ? entryValue : _auchCRCHiRecord.strToByte(entryValue));
    },
    ToModbusCRC16: function (dataValue) {
      return _auchCRCHiRecord.CRC16(_auchCRCHiRecord.isArray(dataValue) ? dataValue : _auchCRCHiRecord.strToHex(dataValue));
    },
    strToByte: function (splitValue) {
      for (var derivedList = splitValue.split(""), itemList = [], numericValueQuaternary = 0, itemCount = derivedList.length; numericValueQuaternary < itemCount; numericValueQuaternary++) {
        var computedValueSecondary = encodeURI(derivedList[numericValueQuaternary]);
        if (computedValueSecondary.length == 1) itemList.push(computedValueSecondary.charCodeAt());else {
          for (var derivedListSecondary = computedValueSecondary.split("%"), numericValueQuinary = 1; numericValueQuinary < derivedListSecondary.length; numericValueQuinary++) itemList.push(parseInt("0x" + derivedListSecondary[numericValueQuinary]));
        }
      }
      return itemList;
    },
    convertChinese: function (splitValueSecondary) {
      for (var derivedListTertiary = splitValueSecondary.split(""), itemListSecondary = [], numericValueSenary = 0, itemCountSecondary = derivedListTertiary.length; numericValueSenary < itemCountSecondary; numericValueSenary++) {
        var charCodeAtValue = derivedListTertiary[numericValueSenary].charCodeAt();
        charCodeAtValue <= 0 || charCodeAtValue >= 127 ? itemListSecondary.push(charCodeAtValue.toString(16)) : itemListSecondary.push(derivedListTertiary[numericValueSenary]);
      }
      return itemListSecondary;
    },
    filterChinese: function (splitValueTertiary) {
      for (var derivedListQuaternary = splitValueTertiary.split(""), itemListTertiary = [], numericValueSeptenary = 0, itemCountTertiary = derivedListQuaternary.length; numericValueSeptenary < itemCountTertiary; numericValueSeptenary++) {
        var charCodeAtValueSecondary = derivedListQuaternary[numericValueSeptenary].charCodeAt();
        charCodeAtValueSecondary > 0 && charCodeAtValueSecondary < 127 && itemListTertiary.push(derivedListQuaternary[numericValueSeptenary]);
      }
      return itemListTertiary;
    },
    strToHex: function (lengthValueSecondary, optionValue) {
      lengthValueSecondary = (lengthValueSecondary = optionValue ? _auchCRCHiRecord.filterChinese(lengthValueSecondary).join("") : _auchCRCHiRecord.convertChinese(lengthValueSecondary).join("")).replace(/\s/g, "");
      for (var computedValueTertiary = (lengthValueSecondary += lengthValueSecondary.length % 2 != 0 ? " " : "").length / 2, itemListQuaternary = [], numericValueOctonary = 0; numericValueOctonary < computedValueTertiary; numericValueOctonary++) itemListQuaternary.push(parseInt(lengthValueSecondary.substr(2 * numericValueOctonary, 2), 16));
      return itemListQuaternary;
    },
    padLeft: function (lengthValueTertiary, inputValue, resultValue) {
      null == resultValue && (resultValue = "0");
      for (var numericValueNonary = 0, computedValueQuaternary = inputValue - lengthValueTertiary.length; numericValueNonary < computedValueQuaternary; numericValueNonary++) lengthValueTertiary = resultValue + lengthValueTertiary;
      return lengthValueTertiary;
    }
  },
  textValue = "updatable";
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
      baiduAk: deviceSecret.DEFAULT_DEVICE_SECRET,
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
    deviceTree: DeviceTreeComponent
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
      var componentInstance = this,
        $routeValue = this.$route,
        selectedValue = $routeValue && $routeValue.query && $routeValue.query.gbEditUuid;
      selectedValue && monitorApi.monitorTree().then(function (response) {
        if (response && response.data && response.data.code === 0) {
          var findGB28181TreeNodeValue = componentInstance.findGB28181TreeNode(response.data.list || [], selectedValue);
          if (findGB28181TreeNodeValue) {
            if (componentInstance.goToEdit(findGB28181TreeNodeValue), Number(findGB28181TreeNodeValue.deviceType) === 540) {
              var resultRecord = {};
              try {
                resultRecord = JSON.parse(findGB28181TreeNodeValue.extra || "{}").gb28181 || {};
              } catch (localValue) {
                resultRecord = {};
              }
              componentInstance.$nextTick(function () {
                componentInstance.editForm.setFieldsValue({
                  GBDeviceId: resultRecord.deviceId || "",
                  GBChannelId: resultRecord.channelId || ""
                });
              });
            }
            componentInstance.$router && componentInstance.$router.replace && componentInstance.$router.replace({
              path: $routeValue.path,
              query: {}
            }).catch(function () {});
          }
        }
      }).catch(function () {});
    },
    findGB28181TreeNode: function (lengthValueQuaternary, cellValue) {
      for (var numericValueDenary = 0; numericValueDenary < lengthValueQuaternary.length; numericValueDenary++) {
        var numericValue10Value = lengthValueQuaternary[numericValueDenary];
        if (numericValue10Value.value && numericValue10Value.value.uuid === cellValue) return numericValue10Value.value;
        if (numericValue10Value.children) {
          var findGB28181TreeNodeValueSecondary = this.findGB28181TreeNode(numericValue10Value.children, cellValue);
          if (findGB28181TreeNodeValueSecondary) return findGB28181TreeNodeValueSecondary;
        }
      }
      return null;
    },
    buildGB28181Extra: function (rowValue) {
      var normalizedText = String(rowValue("GBDeviceId") || "").trim(),
        normalizedTextSecondary = String(rowValue("GBChannelId") || "").trim();
      return JSON.stringify({
        gb28181: {
          key: normalizedText + "/" + normalizedTextSecondary,
          deviceId: normalizedText,
          channelId: normalizedTextSecondary,
          name: String(rowValue("name") || "").trim()
        }
      });
    },
    finsIntegerOrDefault: function (trimValue, payloadValue, fieldValueSecondary, fieldValueTertiary) {
      if (null == trimValue || "string" == typeof trimValue && "" === trimValue.trim()) return payloadValue;
      var numericValueAuxiliary = Number(trimValue);
      return Number.isInteger(numericValueAuxiliary) && numericValueAuxiliary >= fieldValueSecondary && numericValueAuxiliary <= fieldValueTertiary ? numericValueAuxiliary : payloadValue;
    },
    isValidFinsAddress: function (fieldValueQuaternary) {
      var normalizedTextTertiary = String(fieldValueQuaternary || "").trim();
      if (!normalizedTextTertiary || normalizedTextTertiary.length > 253) return false;
      var derivedListQuinary = normalizedTextTertiary.split(".");
      return !(derivedListQuinary.length !== 4 || !derivedListQuinary.every(function (entryItem) {
        return /^(0|[1-9]\d{0,2})$/.test(entryItem) && Number(entryItem) <= 255;
      })) || !/^[0-9.]+$/.test(normalizedTextTertiary) && derivedListQuinary.every(function (entryItemSecondary) {
        return entryItemSecondary.length > 0 && entryItemSecondary.length <= 63 && /^[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?$/.test(entryItemSecondary);
      });
    },
    validateFinsAddress: function (fieldValueQuinary, fieldValueSenary, fieldValueSeptenary) {
      this.isValidFinsAddress(fieldValueSenary) ? fieldValueSeptenary() : fieldValueSeptenary(new Error(this.$t("fins.invalidConfig")));
    },
    changeFinsTransport: function (fieldValueOctonary, fieldValueNonary) {
      fieldValueNonary ? this.editFinsTransport = fieldValueOctonary : this.finsTransport = fieldValueOctonary;
    },
    changeFinsPLCSeries: function (fieldValueDenary, fieldValueAuxiliary) {
      var selectedValueSecondary = fieldValueAuxiliary ? this.editForm : this.form;
      fieldValueAuxiliary ? this.editFinsPLCSeries = fieldValueDenary : this.finsPLCSeries = fieldValueDenary;
      var getFieldValueValue = selectedValueSecondary.getFieldValue("FinsMaxReadWords"),
        getFieldValueValueSecondary = selectedValueSecondary.getFieldValue("FinsMaxWriteWords"),
        selectedValueTertiary = "CP1" === fieldValueDenary ? 499 : 999,
        selectedValueQuaternary = "CP1" === fieldValueDenary ? 496 : 996,
        resultRecordSecondary = {};
      (null == getFieldValueValue || "" === getFieldValueValue || Number(getFieldValueValue) > selectedValueTertiary) && (resultRecordSecondary.FinsMaxReadWords = selectedValueTertiary);
      (null == getFieldValueValueSecondary || "" === getFieldValueValueSecondary || Number(getFieldValueValueSecondary) > selectedValueQuaternary) && (resultRecordSecondary.FinsMaxWriteWords = selectedValueQuaternary);
      Object.keys(resultRecordSecondary).length > 0 && selectedValueSecondary.setFieldsValue(resultRecordSecondary);
      this.$nextTick(function () {
        return selectedValueSecondary.validateFields(["FinsMaxReadWords", "FinsMaxWriteWords"], {
          force: true
        });
      });
    },
    buildFinsConfig: function (getFieldValueValueTertiary) {
      var normalizedTextQuaternary = String(getFieldValueValueTertiary.getFieldValue("FinsTransport") || "").toLowerCase(),
        stringValue = String(getFieldValueValueTertiary.getFieldValue("FinsPLCSeries") || ""),
        normalizedTextQuinary = String(getFieldValueValueTertiary.getFieldValue("FinsIP") || "").trim(),
        handleAction = function (fieldValueAlternate) {
          var getFieldValueValueQuaternary = getFieldValueValueTertiary.getFieldValue(fieldValueAlternate);
          return null == getFieldValueValueQuaternary || "string" == typeof getFieldValueValueQuaternary && "" === getFieldValueValueQuaternary.trim() ? NaN : Number(getFieldValueValueQuaternary);
        },
        computedValueQuinary = handleAction("FinsPort"),
        computedValueSenary = handleAction("FinsTimeout"),
        computedValueSeptenary = handleAction("FinsRetry"),
        computedValueOctonary = handleAction("FinsMaxReadWords"),
        computedValueNonary = handleAction("FinsMaxWriteWords"),
        selectedValueQuinary = "CP1" === stringValue ? 499 : 999,
        selectedValueSenary = "CP1" === stringValue ? 496 : 996;
      return !["udp", "tcp"].includes(normalizedTextQuaternary) || !["CP1", "Other"].includes(stringValue) || !this.isValidFinsAddress(normalizedTextQuinary) || !Number.isInteger(computedValueQuinary) || computedValueQuinary < 1 || computedValueQuinary > 65535 || !Number.isInteger(computedValueSenary) || computedValueSenary < 100 || computedValueSenary > 60000 || !Number.isInteger(computedValueSeptenary) || computedValueSeptenary < 0 || computedValueSeptenary > 10 || !Number.isInteger(computedValueOctonary) || computedValueOctonary < 1 || computedValueOctonary > selectedValueQuinary || !Number.isInteger(computedValueNonary) || computedValueNonary < 1 || computedValueNonary > selectedValueSenary ? (this.$message.error(this.$t("fins.invalidConfig")), null) : {
        fins: {
          transport: normalizedTextQuaternary,
          ip: normalizedTextQuinary,
          port: computedValueQuinary,
          localNetwork: 0,
          localNode: 0,
          localUnit: 0,
          remoteNetwork: 0,
          remoteNode: 0,
          remoteUnit: 0,
          timeoutMs: computedValueSenary,
          retry: computedValueSeptenary,
          plcSeries: stringValue,
          maxReadWords: computedValueOctonary,
          maxWriteWords: computedValueNonary
        }
      };
    },
    buildEthernetIPConfig: function (getFieldValueValueQuinary) {
      var normalizedTextSenary = String(getFieldValueValueQuinary.getFieldValue("EthernetIPIP") || "").trim(),
        handleActionSecondary = function (fieldValueBackup) {
          return Number(getFieldValueValueQuinary.getFieldValue(fieldValueBackup));
        },
        computedValueDenary = handleActionSecondary("EthernetIPPort"),
        computedValueAuxiliary = handleActionSecondary("EthernetIPSlot"),
        computedValueAlternate = handleActionSecondary("EthernetIPTimeout");
      return !this.isValidFinsAddress(normalizedTextSenary) || !Number.isInteger(computedValueDenary) || computedValueDenary < 1 || computedValueDenary > 65535 || !Number.isInteger(computedValueAuxiliary) || computedValueAuxiliary < 0 || computedValueAuxiliary > 255 || !Number.isInteger(computedValueAlternate) || computedValueAlternate < 100 || computedValueAlternate > 60000 ? (this.$message.error(this.$t("ethernetip.invalidConfig")), null) : {
        ethernetip: {
          ip: normalizedTextSenary,
          port: computedValueDenary,
          slot: computedValueAuxiliary,
          timeoutMs: computedValueAlternate
        }
      };
    },
    validateEthernetIPAddress: function (fieldValueCached, fieldValueCandidate, fieldValueCaptured) {
      this.isValidFinsAddress(fieldValueCandidate) ? fieldValueCaptured() : fieldValueCaptured(new Error(this.$t("ethernetip.invalidConfig")));
    },
    validateCOMLIAddress: function (fieldValueCombined, fieldValueCompact, fieldValueComputed) {
      this.isValidFinsAddress(fieldValueCompact) ? fieldValueComputed() : fieldValueComputed(new Error(this.$t("comli.invalidConfig")));
    },
    buildCOMLIConfig: function (getFieldValueValueSenary) {
      var normalizedTextSeptenary = String(getFieldValueValueSenary.getFieldValue("COMLITransport") || "").toLowerCase(),
        handleActionTertiary = function (fieldValueContextual) {
          return Number(getFieldValueValueSenary.getFieldValue(fieldValueContextual));
        },
        computedValueBackup = handleActionTertiary("COMLIStation"),
        computedValueCached = handleActionTertiary("COMLITimeout"),
        computedValueCandidate = handleActionTertiary("COMLIRetry"),
        computedValueCaptured = handleActionTertiary("COMLICommandInterval"),
        computedValueCombined = handleActionTertiary("COMLIProbeArea"),
        computedValueCompact = handleActionTertiary("COMLIProbeAddress"),
        transportRecord = {
          transport: normalizedTextSeptenary,
          station: computedValueBackup,
          timeoutMs: computedValueCached,
          retry: computedValueCandidate,
          commandIntervalMs: computedValueCaptured,
          probeArea: computedValueCombined,
          probeAddress: computedValueCompact
        },
        selectedValueSeptenary = computedValueCombined === 0 ? 16383 : 3071;
      if (!["serial", "tcp"].includes(normalizedTextSeptenary) || !Number.isInteger(computedValueBackup) || computedValueBackup < 1 || computedValueBackup > 247 || !Number.isInteger(computedValueCached) || computedValueCached < 100 || computedValueCached > 60000 || !Number.isInteger(computedValueCandidate) || computedValueCandidate < 0 || computedValueCandidate > 10 || !Number.isInteger(computedValueCaptured) || computedValueCaptured < 0 || computedValueCaptured > 60000 || ![0, 1].includes(computedValueCombined) || !Number.isInteger(computedValueCompact) || computedValueCompact < 0 || computedValueCompact > selectedValueSeptenary) return this.$message.error(this.$t("comli.invalidConfig")), null;
      if ("tcp" === normalizedTextSeptenary) {
        if (transportRecord.ip = String(getFieldValueValueSenary.getFieldValue("COMLIIP") || "").trim(), transportRecord.port = handleActionTertiary("COMLIPort"), !this.isValidFinsAddress(transportRecord.ip) || !Number.isInteger(transportRecord.port) || transportRecord.port < 1 || transportRecord.port > 65535) return this.$message.error(this.$t("comli.invalidConfig")), null;
      } else {
        if (transportRecord.serialPort = String(getFieldValueValueSenary.getFieldValue("COMLISerialPort") || "").trim(), transportRecord.baudRate = handleActionTertiary("COMLIBaudRate"), transportRecord.dataBits = handleActionTertiary("COMLIDataBits"), transportRecord.parity = String(getFieldValueValueSenary.getFieldValue("COMLIParity") || "").toLowerCase(), transportRecord.stopBits = String(getFieldValueValueSenary.getFieldValue("COMLIStopBits") || ""), !transportRecord.serialPort || !Number.isInteger(transportRecord.baudRate) || transportRecord.baudRate < 300 || transportRecord.dataBits !== 8 || !["none", "odd", "even"].includes(transportRecord.parity) || !["1", "1.5", "2"].includes(transportRecord.stopBits)) return this.$message.error(this.$t("comli.invalidConfig")), null;
      }
      return {
        comli: transportRecord
      };
    },
    testProtocolConnection: function (fieldValueCurrent) {
      this.DeviceType !== 530 ? this.DeviceType !== 520 ? fieldValueCurrent ? this.testEditFinsConnection() : this.testAddFinsConnection() : fieldValueCurrent ? this.testEditEthernetIPConnection() : this.testAddEthernetIPConnection() : this.TestConnect(fieldValueCurrent ? "edit" : "add");
    },
    getMonitorTree: function () {
      var componentInstanceSecondary = this;
      this.deviceTreeData = [];
      monitorApi.monitorTree().then(function (responseSecondary) {
        responseSecondary.data.code == 0 && (componentInstanceSecondary.deviceTreeData = null == responseSecondary.data.list ? [] : responseSecondary.data.list);
      });
    },
    SelectDevice: function (fieldValueDerived, $optionsValue) {
      var fieldValue = $optionsValue.$options.propsData.dataRef.value;
      fieldValue.type != 0 ? (this.$message.error(this.$t("dataModel.ZoneListError")), this.selectNodeSid = -6535) : this.selectNodeSid = fieldValue.sid;
    },
    deleteAllRecord: function () {
      var componentInstanceTertiary = this;
      this.$confirm({
        content: componentInstanceTertiary.$t("dataModel.deleteConfirm"),
        okText: componentInstanceTertiary.$t("displayModel.ConfirmOk"),
        onOk: function () {
          if (componentInstanceTertiary.selectDataTableUuid.length != 0) {
            var uuidRecord = {
              uuid: componentInstanceTertiary.selectDataTableUuid
            };
            componentInstanceTertiary.$message.loading({
              content: "Waiting...",
              loadingKey: textValue,
              duration: 0
            });
            monitorApi.monitorAllDel(uuidRecord).then(function (responseTertiary) {
              if (componentInstanceTertiary.$message.destroy(), responseTertiary.data.code == 0) {
                componentInstanceTertiary.$message.success(componentInstanceTertiary.$t("dataModel.deleteSuccess"));
                for (var handleActionQuaternary = function (fieldValueDetailed) {
                    componentInstanceTertiary.tableDataSource = componentInstanceTertiary.tableDataSource.filter(function (entryItemTertiary) {
                      return entryItemTertiary.key !== componentInstanceTertiary.selectDataTableUuid[fieldValueDetailed];
                    });
                    componentInstanceTertiary.selectedRows = componentInstanceTertiary.selectedRows.filter(function (entryItemQuaternary) {
                      return entryItemQuaternary.key !== componentInstanceTertiary.selectDataTableUuid[fieldValueDetailed];
                    });
                  }, numericValueAlternate = 0; numericValueAlternate < componentInstanceTertiary.selectDataTableUuid.length; numericValueAlternate++) handleActionQuaternary(numericValueAlternate);
                componentInstanceTertiary.$refs.deviceTree.getMonitorTree();
                componentInstanceTertiary.selectDataTableUuid = [];
              } else componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("dataModel.deleteFailed"));
            });
          }
        },
        cancelText: componentInstanceTertiary.$t("displayModel.ConfirmCancel"),
        onCancel: function () {}
      });
    },
    findDataTableSelectIndex: function (fieldValueEffective) {
      for (var numericValueBackup = 0; numericValueBackup < this.selectDataTableUuid.length; numericValueBackup++) if (this.selectDataTableUuid[numericValueBackup] == fieldValueEffective) return numericValueBackup;
      return -1;
    },
    onDataTableSelect: function (recordItemSecondary, fieldValueExpanded, fieldValueExtended) {
      if (recordItemSecondary.nodeType != 0) {
        if (fieldValueExpanded) this.selectDataTableUuid.push(recordItemSecondary.key);else {
          var findDataTableSelectIndexValue = this.findDataTableSelectIndex(recordItemSecondary.key);
          -1 != findDataTableSelectIndexValue && this.selectDataTableUuid.splice(findDataTableSelectIndexValue, 1);
        }
      }
    },
    onDataTableSelectAll: function (fieldValueFallback, lengthValueQuinary, lengthValueSenary) {
      if (fieldValueFallback) for (var numericValueCached = 0; numericValueCached < lengthValueQuinary.length; numericValueCached++) {
        if (lengthValueQuinary[numericValueCached].nodeType != 0) -1 == this.findDataTableSelectIndex(lengthValueQuinary[numericValueCached].key) && this.selectDataTableUuid.push(lengthValueQuinary[numericValueCached].key);
      } else for (var numericValueCandidate = 0; numericValueCandidate < lengthValueSenary.length; numericValueCandidate++) {
        var findDataTableSelectIndexValueSecondary = this.findDataTableSelectIndex(lengthValueSenary[numericValueCandidate].key);
        -1 != findDataTableSelectIndexValueSecondary && this.selectDataTableUuid.splice(findDataTableSelectIndexValueSecondary, 1);
      }
    },
    CopyHandleOk: function () {
      var componentInstanceQuaternary = this,
        numericValueCaptured = Number(this.CopyNumber);
      if (!Number.isInteger(numericValueCaptured) || numericValueCaptured < 1 || numericValueCaptured > 100) this.$message.error(this.$t("monitor.nodeCopyNumberRule"));else {
        var copyTypeRecord = {
          CopyType: parseInt(this.CopyType),
          CopyUuid: this.CopyUuid,
          CopyDeviceType: parseInt(this.CopyDeviceType),
          CopyCount: numericValueCaptured
        };
        this.$refs.deviceTree.checkIsEmpty() || null == this.selectNode ? copyTypeRecord.pid = 0 : copyTypeRecord.pid = this.selectNode.value.sid;
        this.$message.loading({
          content: "Waiting...",
          loadingKey: textValue,
          duration: 0
        });
        monitorApi.monitorCopy(copyTypeRecord).then(function (responseQuaternary) {
          responseQuaternary.data.code == 0 ? (componentInstanceQuaternary.$refs.deviceTree.getMonitorTree(), componentInstanceQuaternary.CopyVisible = false, componentInstanceQuaternary.$message.success(componentInstanceQuaternary.$t("device.DeviceAddSuccess"))) : responseQuaternary.data.code == 3001 ? componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("device.DeviceExist")) : responseQuaternary.data.code == 3003 ? componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("device.DeviceAddressExist")) : componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("device.DeviceAddFailed"));
          setTimeout(function () {
            componentInstanceQuaternary.$message.destroy();
          }, 500);
        }).catch(function () {
          componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("device.DeviceAddFailed"));
          setTimeout(function () {
            componentInstanceQuaternary.$message.destroy();
          }, 500);
        });
      }
    },
    isSpec: function (fieldValueFiltered) {
      return /[~!@#$%^&*<>|'-]/gi.test(fieldValueFiltered);
    },
    isValidateTxtNonSpec: function (fieldValueGrouped, charAtValue, fieldValueHandled) {
      if (null != charAtValue && "" !== charAtValue) {
        var charAtValueSecondary = charAtValue.charAt(0);
        this.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValueSecondary)) && isFinite(charAtValueSecondary) ? fieldValueHandled(new Error(this.$t("status.noSpecialCharOrSpace"))) : fieldValueHandled();
      } else fieldValueHandled();
    },
    mapReady: function (bMapValue) {
      var bMapValueSecondary = bMapValue.BMap,
        mapValue = bMapValue.map;
      this.point = new bMapValueSecondary.Point(113.27, 23.13);
      mapValue.centerAndZoom(this.point, 12);
      this.BMap = bMapValueSecondary;
      this.map = mapValue;
    },
    getLocation: function (pointValue) {
      this.longitude = pointValue.point.lng;
      this.latitude = pointValue.point.lat;
      this.infoWindowShow = true;
    },
    getBaiduMapPoint: function () {
      var componentInstanceQuinary = this;
      new this.BMap.Geocoder().getPoint(this.searchJingwei, function (latValue) {
        latValue && (componentInstanceQuinary.map.centerAndZoom(latValue, 15), componentInstanceQuinary.latitude = latValue.lat, componentInstanceQuinary.longitude = latValue.lng, componentInstanceQuinary.infoWindowShow = true);
      });
    },
    infoWindowClose: function () {
      this.latitude = "";
      this.longitude = "";
      this.infoWindowShow = false;
    },
    copyFn: function (fieldValueIncoming) {
      var createElementValue = document.createElement("input");
      createElementValue.setAttribute("value", fieldValueIncoming);
      document.body.appendChild(createElementValue);
      createElementValue.select();
      try {
        document.execCommand("copy") && (document.body.removeChild(createElementValue), this.$message.success(this.$t("device.CopySuccess")));
      } catch (currentValueSecondary) {
        this.$message.error(this.$t("device.CopyFailed"));
      }
    },
    RegisterPack: function (fieldValueIndexed, fieldValueJoined) {
      this.$nextTick(function () {
        var textValueSecondary = "";
        textValueSecondary = fieldValueJoined == 1 ? this.editForm.getFieldValue("RegisterPack") : this.form.getFieldValue("RegisterPack");
        this.RegisterPackByte = this.Value2Bytes(textValueSecondary);
      });
    },
    Value2Bytes: function (fieldValueKeyed) {
      for (var currentValue = fieldValueKeyed = (fieldValueKeyed = parseInt(fieldValueKeyed)).toString(16), itemCountQuaternary = (currentValue + "").length; itemCountQuaternary < 8; itemCountQuaternary = currentValue.length) currentValue = "0" + currentValue;
      currentValue = "FF" + currentValue;
      currentValue += _auchCRCHiRecord.ToModbusCRC16(currentValue, true);
      for (var textValueTertiary = ""; currentValue.length >= 2;) {
        var substringValue = currentValue.substring(0, 2);
        currentValue = currentValue.substring(2, currentValue.length);
        textValueTertiary = textValueTertiary + substringValue + " ";
      }
      return textValueTertiary;
    },
    getSupportDevice: function () {
      var componentInstanceSenary = this;
      monitorApi.supportDevice().then(function (responseQuinary) {
        componentInstanceSenary.supportDeviceList = responseQuinary.data.list;
      });
    },
    getConfigurationModel: function () {
      this.configurationModel = [];
      var componentInstanceSeptenary = this;
      displayModelApi.displayModelList({
        DisplayType: 1
      }).then(function (responseSenary) {
        var resultRecordTertiary = {};
        if (null != responseSenary.data.list) {
          for (var numericValueCombined = 0; numericValueCombined < responseSenary.data.list.length; numericValueCombined++) {
            resultRecordTertiary.name = responseSenary.data.list[numericValueCombined].name;
            resultRecordTertiary.description = responseSenary.data.list[numericValueCombined].description;
            resultRecordTertiary.uuid = responseSenary.data.list[numericValueCombined].displayUid;
            componentInstanceSeptenary.configurationModel.push(resultRecordTertiary);
            resultRecordTertiary = {};
          }
        }
      });
    },
    GetDisplayPage: function (fieldValueLinked) {
      var muidRecord = {
          muid: fieldValueLinked
        },
        componentInstanceOctonary = this;
      displayModelApi.getDisplayModelLayerData(muidRecord).then(function (responseSeptenary) {
        if (componentInstanceOctonary.displayPageList = [], responseSeptenary.data.code == 0) {
          var layerValue = responseSeptenary.data.layer;
          if (layerValue.length > 0) for (var numericValueCompact = 0; numericValueCompact < layerValue.length; numericValueCompact++) {
            var resultRecordQuaternary = {};
            resultRecordQuaternary.label = layerValue[numericValueCompact].PageName;
            resultRecordQuaternary.value = layerValue[numericValueCompact].PageId;
            resultRecordQuaternary.pageType = layerValue[numericValueCompact].PageType;
            resultRecordQuaternary.pageModelUuid = layerValue[numericValueCompact].modelId;
            componentInstanceOctonary.displayPageList.push(resultRecordQuaternary);
          }
        }
      });
    },
    afterVisibleChange: function (fieldValueLocal) {
      fieldValueLocal || (this.edit = false);
    },
    validateIPAddress: function (fieldValueMapped, splitValueQuaternary, fieldValueMerged) {
      var literalValue = /^((2(5[0-5]|[0-4]\d))|[0-1]?\d{1,2})(\.((2(5[0-5]|[0-4]\d))|[0-1]?\d{1,2})){3}$/,
        derivedListSenary = splitValueQuaternary.split(","),
        flagValue = true;
      if (derivedListSenary.length) {
        for (var numericValueComputed = 0; numericValueComputed < derivedListSenary.length; numericValueComputed++) literalValue.test(derivedListSenary[numericValueComputed]) == 0 && (flagValue = false);
      }
      if ("" == splitValueQuaternary) return fieldValueMerged(new Error(this.$t("status.inputIpAddress")));
      flagValue ? fieldValueMerged() : fieldValueMerged(new Error(this.$t("status.inputCorrectIpAddress")));
    },
    showDrawer: function (fieldValueNested) {
      this.form.resetFields();
      this.finsTransport = "udp";
      this.finsPLCSeries = "Other";
      this.comliTransport = "serial";
      this.isDevice = "device" == fieldValueNested;
      this.visible = true;
    },
    onClose: function () {
      this.visible = false;
    },
    addDeviceOrZone: function (event) {
      var componentInstanceNonary = this;
      event.preventDefault();
      var componentInstanceDenary = this;
      this.form.validateFields(function (fieldValueNormalized) {
        if (!fieldValueNormalized) {
          if (null == componentInstanceNonary.selectNode || componentInstanceNonary.selectNode.value.type == 1) return void componentInstanceNonary.$message.error(componentInstanceNonary.$t("monitor.SelectZoneTips"));
          var resultRecordQuinary = {};
          if (componentInstanceNonary.isDevice) {
            if ((resultRecordQuinary = {
              type: 1,
              name: componentInstanceNonary.form.getFieldValue("name"),
              longitude: componentInstanceDenary.longitude.toString(),
              latitude: componentInstanceDenary.latitude.toString(),
              timeout: parseInt(componentInstanceNonary.form.getFieldValue("timeout")),
              interval: parseInt(componentInstanceNonary.form.getFieldValue("interval")),
              failedTimes: parseInt(componentInstanceNonary.form.getFieldValue("failedTimes")),
              muid: componentInstanceNonary.form.getFieldValue("model"),
              configUid: componentInstanceNonary.form.getFieldValue("configurationModel"),
              PageUUID: componentInstanceNonary.form.getFieldValue("configurationPageUUID"),
              deviceType: parseInt(componentInstanceNonary.form.getFieldValue("DeviceType")),
              description: componentInstanceNonary.form.getFieldValue("description"),
              offlineClear: parseInt(componentInstanceNonary.form.getFieldValue("offlineClear")),
              offlineDefaultValue: componentInstanceNonary.form.getFieldValue("offlineDefaultValue")
            }).deviceType == 1) resultRecordQuinary.extra = JSON.stringify({
              snmp: {
                ipaddress: componentInstanceNonary.form.getFieldValue("agentIpaddress")
              }
            });else {
              if (resultRecordQuinary.deviceType == 2) {
                if (void 0 !== componentInstanceNonary.form.getFieldValue("RegisterPack") && (parseInt(componentInstanceNonary.form.getFieldValue("RegisterPack")) <= 0 || parseInt(componentInstanceNonary.form.getFieldValue("RegisterPack")) > 1000000)) return void componentInstanceDenary.$message.error(componentInstanceDenary.$t("device.DeviceAddIDError"));
                resultRecordQuinary.extra = JSON.stringify({
                  modbus: {
                    IPAddress: componentInstanceNonary.form.getFieldValue("IPAddress") ? componentInstanceNonary.form.getFieldValue("IPAddress") : null,
                    Port: componentInstanceNonary.form.getFieldValue("Port") ? componentInstanceNonary.form.getFieldValue("Port") : null,
                    address: componentInstanceNonary.form.getFieldValue("DeviceAddress"),
                    packTime: componentInstanceNonary.form.getFieldValue("packTime") ? parseInt(componentInstanceNonary.form.getFieldValue("packTime")) : 100,
                    RegisterPack: componentInstanceNonary.form.getFieldValue("RegisterPack") ? parseInt(componentInstanceNonary.form.getFieldValue("RegisterPack")) : -1
                  }
                });
              } else {
                if (resultRecordQuinary.deviceType == 3) resultRecordQuinary.extra = JSON.stringify({
                  OpcuaExtraData: {
                    endpoint: componentInstanceNonary.form.getFieldValue("OPCUAEndPoint")
                  }
                });else {
                  if (resultRecordQuinary.deviceType == 15) resultRecordQuinary.extra = JSON.stringify({
                    SimS7: {
                      IpAddress: componentInstanceNonary.form.getFieldValue("IPAddress"),
                      Slot: componentInstanceNonary.form.getFieldValue("Slot"),
                      Rack: componentInstanceNonary.form.getFieldValue("Rack"),
                      packTime: componentInstanceNonary.form.getFieldValue("packTime") ? parseInt(componentInstanceNonary.form.getFieldValue("packTime")) : 100
                    }
                  });else {
                    if (resultRecordQuinary.deviceType == 25) {
                      var buildFinsConfigValue = componentInstanceNonary.buildFinsConfig(componentInstanceNonary.form);
                      if (!buildFinsConfigValue) return;
                      resultRecordQuinary.timeout = buildFinsConfigValue.fins.timeoutMs;
                      resultRecordQuinary.extra = JSON.stringify(buildFinsConfigValue);
                    } else {
                      if (resultRecordQuinary.deviceType == 520) {
                        var buildEthernetIPConfigValue = componentInstanceNonary.buildEthernetIPConfig(componentInstanceNonary.form);
                        if (!buildEthernetIPConfigValue) return;
                        resultRecordQuinary.timeout = buildEthernetIPConfigValue.ethernetip.timeoutMs;
                        resultRecordQuinary.extra = JSON.stringify(buildEthernetIPConfigValue);
                      } else {
                        if (resultRecordQuinary.deviceType == 530) {
                          var buildCOMLIConfigValue = componentInstanceNonary.buildCOMLIConfig(componentInstanceNonary.form);
                          if (!buildCOMLIConfigValue) return;
                          resultRecordQuinary.timeout = buildCOMLIConfigValue.comli.timeoutMs;
                          resultRecordQuinary.extra = JSON.stringify(buildCOMLIConfigValue);
                        } else {
                          if (resultRecordQuinary.deviceType == 20) resultRecordQuinary.extra = JSON.stringify({
                            Mqtt: {
                              ClientID: componentInstanceNonary.form.getFieldValue("ClientID")
                            }
                          });else {
                            if (resultRecordQuinary.deviceType == 30) resultRecordQuinary.extra = JSON.stringify({
                              DLT645: {
                                IPAddress: componentInstanceNonary.form.getFieldValue("IPAddress") ? componentInstanceNonary.form.getFieldValue("IPAddress") : null,
                                Port: componentInstanceNonary.form.getFieldValue("Port") ? componentInstanceNonary.form.getFieldValue("Port") : null,
                                RegisterPack: componentInstanceNonary.form.getFieldValue("RegisterPack") ? parseInt(componentInstanceNonary.form.getFieldValue("RegisterPack")) : -1,
                                ConnectAddress: componentInstanceNonary.form.getFieldValue("ConnectAddress"),
                                OperatorCode: componentInstanceNonary.form.getFieldValue("OperatorCode"),
                                Password: componentInstanceNonary.form.getFieldValue("Password"),
                                BeforeCode: componentInstanceNonary.form.getFieldValue("BeforeCode"),
                                packTime: componentInstanceNonary.form.getFieldValue("packTime") ? parseInt(componentInstanceNonary.form.getFieldValue("packTime")) : 100
                              }
                            });else {
                              if (resultRecordQuinary.deviceType == 40) resultRecordQuinary.extra = JSON.stringify({
                                IEC104: {
                                  IPAddress: componentInstanceNonary.form.getFieldValue("IPAddress") ? componentInstanceNonary.form.getFieldValue("IPAddress") : "127.0.0.1",
                                  Port: componentInstanceNonary.form.getFieldValue("Port") ? componentInstanceNonary.form.getFieldValue("Port") : 2404,
                                  DeviceAddress: componentInstanceNonary.form.getFieldValue("DeviceAddress") ? componentInstanceNonary.form.getFieldValue("DeviceAddress") : 1
                                }
                              });else {
                                if (resultRecordQuinary.deviceType == 350) resultRecordQuinary.extra = JSON.stringify({
                                  IEC61850: {
                                    IPAddress: componentInstanceNonary.form.getFieldValue("IEC61850EndPoint") ? componentInstanceNonary.form.getFieldValue("IEC61850EndPoint") : "127.0.0.1",
                                    Port: componentInstanceNonary.form.getFieldValue("IEC61850Port") ? componentInstanceNonary.form.getFieldValue("IEC61850Port") : 102
                                  }
                                });else {
                                  if (resultRecordQuinary.deviceType == 470) resultRecordQuinary.extra = JSON.stringify({
                                    HJ212: {
                                      DeviceSN: componentInstanceNonary.form.getFieldValue("HJ212DeviceSN") ? componentInstanceNonary.form.getFieldValue("HJ212DeviceSN") : "",
                                      PW: componentInstanceNonary.form.getFieldValue("HJ212PW") ? componentInstanceNonary.form.getFieldValue("HJ212PW") : ""
                                    }
                                  });else {
                                    if (resultRecordQuinary.deviceType == 531) resultRecordQuinary.extra = JSON.stringify({
                                      SL651: {
                                        StationCode: componentInstanceNonary.form.getFieldValue("SL651StationCode") ? componentInstanceNonary.form.getFieldValue("SL651StationCode") : "",
                                        Password: componentInstanceNonary.form.getFieldValue("SL651Password") ? componentInstanceNonary.form.getFieldValue("SL651Password") : "",
                                        CenterAddr: componentInstanceNonary.form.getFieldValue("SL651CenterAddr") ? componentInstanceNonary.form.getFieldValue("SL651CenterAddr") : 1
                                      }
                                    });else {
                                      if (resultRecordQuinary.deviceType == 490) resultRecordQuinary.extra = JSON.stringify({
                                        CJT188: {
                                          IPAddress: componentInstanceNonary.form.getFieldValue("IPAddress") ? componentInstanceNonary.form.getFieldValue("IPAddress") : null,
                                          Port: componentInstanceNonary.form.getFieldValue("Port") ? componentInstanceNonary.form.getFieldValue("Port") : null,
                                          RegisterPack: componentInstanceNonary.form.getFieldValue("RegisterPack") ? parseInt(componentInstanceNonary.form.getFieldValue("RegisterPack")) : -1,
                                          ConnectAddress: componentInstanceNonary.form.getFieldValue("ConnectAddress")
                                        }
                                      });else {
                                        if (resultRecordQuinary.deviceType == 500) resultRecordQuinary.extra = JSON.stringify({
                                          BACnet: {
                                            IPAddress: componentInstanceNonary.form.getFieldValue("BACnetIPAddress") ? componentInstanceNonary.form.getFieldValue("BACnetIPAddress") : "127.0.0.1",
                                            Port: componentInstanceNonary.form.getFieldValue("BACnetPort") ? parseInt(componentInstanceNonary.form.getFieldValue("BACnetPort")) : 48089
                                          }
                                        });else {
                                          if (resultRecordQuinary.deviceType == 540) {
                                            if (!String(componentInstanceNonary.form.getFieldValue("GBDeviceId") || "").trim()) return void componentInstanceNonary.$message.error(componentInstanceNonary.$t("SystemParams.GB28181Server.DeviceFromRegisterOnly"));
                                            resultRecordQuinary.extra = componentInstanceNonary.buildGB28181Extra(function (fieldValueOrdered) {
                                              return componentInstanceNonary.form.getFieldValue(fieldValueOrdered);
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
          } else componentInstanceNonary.isDevice == 0 && (resultRecordQuinary = {
            type: 0,
            name: componentInstanceNonary.form.getFieldValue("name"),
            description: componentInstanceNonary.form.getFieldValue("description"),
            configUid: componentInstanceNonary.form.getFieldValue("configurationModel"),
            PageUUID: componentInstanceNonary.form.getFieldValue("configurationPageUUID")
          });
          componentInstanceNonary.$refs.deviceTree.checkIsEmpty() || null == componentInstanceNonary.selectNode ? resultRecordQuinary.pid = 0 : resultRecordQuinary.pid = componentInstanceNonary.selectNode.value.sid;
          componentInstanceNonary.$message.loading({
            content: "Waiting...",
            loadingKey: textValue,
            duration: 0
          });
          monitorApi.monitorAdd(resultRecordQuinary).then(function (responseOctonary) {
            responseOctonary.data.code == 0 ? (componentInstanceDenary.$refs.deviceTree.getMonitorTree(), componentInstanceDenary.getMonitorTree(), componentInstanceDenary.visible = false, componentInstanceDenary.$message.success(componentInstanceDenary.$t("device.DeviceAddSuccess"))) : responseOctonary.data.code == 3001 ? componentInstanceDenary.$message.error(componentInstanceDenary.$t("device.DeviceExist")) : responseOctonary.data.code == 3003 ? componentInstanceDenary.$message.error(componentInstanceDenary.$t("device.DeviceAddressExist")) : componentInstanceDenary.$message.error(componentInstanceDenary.$t("device.DeviceAddFailed"));
            setTimeout(function () {
              componentInstanceDenary.$message.destroy();
            }, 500);
          }).catch(function () {
            componentInstanceDenary.$message.error(componentInstanceDenary.$t("device.DeviceAddFailed"));
            setTimeout(function () {
              componentInstanceDenary.$message.destroy();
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
    TestConnect: function (fieldValueOutgoing) {
      if (!this.isTesting) {
        var componentInstanceAuxiliary = this,
          deviceTypeRecord = {
            deviceType: "add" == fieldValueOutgoing ? parseInt(this.form.getFieldValue("DeviceType")) : parseInt(this.editForm.getFieldValue("DeviceType"))
          };
        if ("add" == fieldValueOutgoing) {
          if (deviceTypeRecord.deviceType == 1) deviceTypeRecord.IP = this.form.getFieldValue("agentIpaddress") ? this.form.getFieldValue("agentIpaddress") : null;else {
            if (deviceTypeRecord.deviceType == 2) deviceTypeRecord.IP = this.form.getFieldValue("IPAddress") ? this.form.getFieldValue("IPAddress") : null;else {
              if (deviceTypeRecord.deviceType == 3) deviceTypeRecord.IP = this.form.getFieldValue("OPCUAEndPoint") ? this.form.getFieldValue("OPCUAEndPoint") : null;else {
                if (deviceTypeRecord.deviceType == 15) deviceTypeRecord.IP = this.form.getFieldValue("IPAddress") ? this.form.getFieldValue("IPAddress") : null;else {
                  if (deviceTypeRecord.deviceType == 25) {
                    var buildFinsConfigValueSecondary = this.buildFinsConfig(this.form);
                    if (!buildFinsConfigValueSecondary) return;
                    deviceTypeRecord.IP = buildFinsConfigValueSecondary.fins.ip;
                    deviceTypeRecord.extra = JSON.stringify(buildFinsConfigValueSecondary);
                  } else {
                    if (deviceTypeRecord.deviceType == 520) {
                      var buildEthernetIPConfigValueSecondary = this.buildEthernetIPConfig(this.form);
                      if (!buildEthernetIPConfigValueSecondary) return;
                      deviceTypeRecord.IP = buildEthernetIPConfigValueSecondary.ethernetip.ip;
                      deviceTypeRecord.extra = JSON.stringify(buildEthernetIPConfigValueSecondary);
                    } else {
                      if (deviceTypeRecord.deviceType == 530) {
                        var buildCOMLIConfigValueSecondary = this.buildCOMLIConfig(this.form);
                        if (!buildCOMLIConfigValueSecondary) return;
                        deviceTypeRecord.IP = "tcp" === buildCOMLIConfigValueSecondary.comli.transport ? buildCOMLIConfigValueSecondary.comli.ip : buildCOMLIConfigValueSecondary.comli.serialPort;
                        deviceTypeRecord.extra = JSON.stringify(buildCOMLIConfigValueSecondary);
                      } else deviceTypeRecord.deviceType == 30 || deviceTypeRecord.deviceType == 40 ? deviceTypeRecord.IP = this.form.getFieldValue("IPAddress") ? this.form.getFieldValue("IPAddress") : null : deviceTypeRecord.deviceType == 350 ? deviceTypeRecord.IP = this.form.getFieldValue("IEC61850EndPoint") ? this.form.getFieldValue("IEC61850EndPoint") : null : deviceTypeRecord.IP = null;
                    }
                  }
                }
              }
            }
          }
        } else {
          if (deviceTypeRecord.deviceType == 1) deviceTypeRecord.IP = this.editForm.getFieldValue("agentIpaddress") ? this.editForm.getFieldValue("agentIpaddress") : null;else {
            if (deviceTypeRecord.deviceType == 2) deviceTypeRecord.IP = this.editForm.getFieldValue("IPAddress") ? this.editForm.getFieldValue("IPAddress") : null;else {
              if (deviceTypeRecord.deviceType == 3) deviceTypeRecord.IP = this.editForm.getFieldValue("OPCUAEndPoint") ? this.editForm.getFieldValue("OPCUAEndPoint") : null;else {
                if (deviceTypeRecord.deviceType == 15) deviceTypeRecord.IP = this.editForm.getFieldValue("IPAddress") ? this.editForm.getFieldValue("IPAddress") : null;else {
                  if (deviceTypeRecord.deviceType == 25) {
                    var buildFinsConfigValueTertiary = this.buildFinsConfig(this.editForm);
                    if (!buildFinsConfigValueTertiary) return;
                    deviceTypeRecord.IP = buildFinsConfigValueTertiary.fins.ip;
                    deviceTypeRecord.extra = JSON.stringify(buildFinsConfigValueTertiary);
                  } else {
                    if (deviceTypeRecord.deviceType == 520) {
                      var buildEthernetIPConfigValueTertiary = this.buildEthernetIPConfig(this.editForm);
                      if (!buildEthernetIPConfigValueTertiary) return;
                      deviceTypeRecord.IP = buildEthernetIPConfigValueTertiary.ethernetip.ip;
                      deviceTypeRecord.extra = JSON.stringify(buildEthernetIPConfigValueTertiary);
                    } else {
                      if (deviceTypeRecord.deviceType == 530) {
                        var buildCOMLIConfigValueTertiary = this.buildCOMLIConfig(this.editForm);
                        if (!buildCOMLIConfigValueTertiary) return;
                        deviceTypeRecord.IP = "tcp" === buildCOMLIConfigValueTertiary.comli.transport ? buildCOMLIConfigValueTertiary.comli.ip : buildCOMLIConfigValueTertiary.comli.serialPort;
                        deviceTypeRecord.extra = JSON.stringify(buildCOMLIConfigValueTertiary);
                      } else deviceTypeRecord.deviceType == 30 || deviceTypeRecord.deviceType == 40 ? deviceTypeRecord.IP = this.editForm.getFieldValue("IPAddress") ? this.editForm.getFieldValue("IPAddress") : null : deviceTypeRecord.deviceType == 350 ? deviceTypeRecord.IP = this.editForm.getFieldValue("IEC61850EndPoint") ? this.editForm.getFieldValue("IEC61850EndPoint") : null : deviceTypeRecord.IP = null;
                    }
                  }
                }
              }
            }
          }
        }
        "" != deviceTypeRecord.IP && null != deviceTypeRecord.IP ? (this.isTesting = true, monitorApi.ping(deviceTypeRecord).then(function (responseNonary) {
          responseNonary.data.code == 0 ? componentInstanceAuxiliary.$message.success(componentInstanceAuxiliary.$t("device.DeviceOnline")) : componentInstanceAuxiliary.$message.error(componentInstanceAuxiliary.$t("device.DeviceOffline"));
          componentInstanceAuxiliary.isTesting = false;
        }).catch(function () {
          componentInstanceAuxiliary.isTesting = false;
          componentInstanceAuxiliary.$message.error(componentInstanceAuxiliary.$t("device.DeviceOffline"));
        })) : componentInstanceAuxiliary.$message.error(componentInstanceAuxiliary.$t("device.DeviceNotIp"));
      }
    },
    editDeviceOrZone: function (eventInfo) {
      var componentInstanceAlternate = this;
      eventInfo.preventDefault();
      this.editForm.validateFields(function (fieldValuePending) {
        if (!fieldValuePending) {
          var resultRecordSenary = {},
            currentValueTertiary = componentInstanceAlternate;
          if (componentInstanceAlternate.isDevice) {
            if ((resultRecordSenary = {
              uuid: componentInstanceAlternate.editUuid,
              editData: {
                type: 1,
                pid: componentInstanceAlternate.selectNodeSid,
                longitude: currentValueTertiary.longitude.toString(),
                latitude: currentValueTertiary.latitude.toString(),
                name: componentInstanceAlternate.editForm.getFieldValue("name"),
                muid: componentInstanceAlternate.editForm.getFieldValue("model"),
                configUid: componentInstanceAlternate.editForm.getFieldValue("configurationModel") || null,
                PageUUID: componentInstanceAlternate.editForm.getFieldValue("configurationPageUUID") || null,
                timeout: parseInt(componentInstanceAlternate.editForm.getFieldValue("timeout")),
                interval: parseInt(componentInstanceAlternate.editForm.getFieldValue("interval")),
                failedTimes: parseInt(componentInstanceAlternate.editForm.getFieldValue("failedTimes")),
                deviceType: parseInt(componentInstanceAlternate.editForm.getFieldValue("DeviceType")),
                description: componentInstanceAlternate.editForm.getFieldValue("description"),
                offlineClear: parseInt(componentInstanceAlternate.editForm.getFieldValue("offlineClear")),
                offlineDefaultValue: componentInstanceAlternate.editForm.getFieldValue("offlineDefaultValue")
              }
            }).editData.deviceType == 1) resultRecordSenary.editData.extra = JSON.stringify({
              snmp: {
                ipaddress: componentInstanceAlternate.editForm.getFieldValue("agentIpaddress")
              }
            });else {
              if (resultRecordSenary.editData.deviceType == 2) {
                if (void 0 !== componentInstanceAlternate.editForm.getFieldValue("RegisterPack") && (parseInt(componentInstanceAlternate.editForm.getFieldValue("RegisterPack")) <= 0 || parseInt(componentInstanceAlternate.editForm.getFieldValue("RegisterPack")) > 1000000)) return void currentValueTertiary.$message.error(currentValueTertiary.$t("device.DeviceAddIDError"));
                resultRecordSenary.editData.extra = JSON.stringify({
                  modbus: {
                    IPAddress: componentInstanceAlternate.editForm.getFieldValue("IPAddress") ? componentInstanceAlternate.editForm.getFieldValue("IPAddress") : null,
                    Port: componentInstanceAlternate.editForm.getFieldValue("Port") ? componentInstanceAlternate.editForm.getFieldValue("Port") : null,
                    address: componentInstanceAlternate.editForm.getFieldValue("DeviceAddress"),
                    packTime: componentInstanceAlternate.editForm.getFieldValue("packTime") ? parseInt(componentInstanceAlternate.editForm.getFieldValue("packTime")) : 100,
                    RegisterPack: componentInstanceAlternate.editForm.getFieldValue("RegisterPack") ? parseInt(componentInstanceAlternate.editForm.getFieldValue("RegisterPack")) : -1
                  }
                });
              } else {
                if (resultRecordSenary.editData.deviceType == 3) resultRecordSenary.editData.extra = JSON.stringify({
                  OpcuaExtraData: {
                    endpoint: componentInstanceAlternate.editForm.getFieldValue("OPCUAEndPoint")
                  }
                });else {
                  if (resultRecordSenary.editData.deviceType == 15) resultRecordSenary.editData.extra = JSON.stringify({
                    SimS7: {
                      IpAddress: componentInstanceAlternate.editForm.getFieldValue("IPAddress"),
                      Slot: componentInstanceAlternate.editForm.getFieldValue("Slot"),
                      Rack: componentInstanceAlternate.editForm.getFieldValue("Rack"),
                      packTime: componentInstanceAlternate.editForm.getFieldValue("packTime") ? parseInt(componentInstanceAlternate.editForm.getFieldValue("packTime")) : 100
                    }
                  });else {
                    if (resultRecordSenary.editData.deviceType == 25) {
                      var buildFinsConfigValueQuaternary = componentInstanceAlternate.buildFinsConfig(componentInstanceAlternate.editForm);
                      if (!buildFinsConfigValueQuaternary) return;
                      resultRecordSenary.editData.timeout = buildFinsConfigValueQuaternary.fins.timeoutMs;
                      resultRecordSenary.editData.extra = JSON.stringify(buildFinsConfigValueQuaternary);
                    } else {
                      if (resultRecordSenary.editData.deviceType == 520) {
                        var buildEthernetIPConfigValueQuaternary = componentInstanceAlternate.buildEthernetIPConfig(componentInstanceAlternate.editForm);
                        if (!buildEthernetIPConfigValueQuaternary) return;
                        resultRecordSenary.editData.timeout = buildEthernetIPConfigValueQuaternary.ethernetip.timeoutMs;
                        resultRecordSenary.editData.extra = JSON.stringify(buildEthernetIPConfigValueQuaternary);
                      } else {
                        if (resultRecordSenary.editData.deviceType == 530) {
                          var buildCOMLIConfigValueQuaternary = componentInstanceAlternate.buildCOMLIConfig(componentInstanceAlternate.editForm);
                          if (!buildCOMLIConfigValueQuaternary) return;
                          resultRecordSenary.editData.timeout = buildCOMLIConfigValueQuaternary.comli.timeoutMs;
                          resultRecordSenary.editData.extra = JSON.stringify(buildCOMLIConfigValueQuaternary);
                        } else resultRecordSenary.editData.deviceType == 20 ? resultRecordSenary.editData.extra = JSON.stringify({
                          Mqtt: {
                            ClientID: componentInstanceAlternate.editForm.getFieldValue("ClientID")
                          }
                        }) : resultRecordSenary.editData.deviceType == 30 ? resultRecordSenary.editData.extra = JSON.stringify({
                          DLT645: {
                            IPAddress: componentInstanceAlternate.editForm.getFieldValue("IPAddress") ? componentInstanceAlternate.editForm.getFieldValue("IPAddress") : null,
                            Port: componentInstanceAlternate.editForm.getFieldValue("Port") ? componentInstanceAlternate.editForm.getFieldValue("Port") : null,
                            RegisterPack: componentInstanceAlternate.editForm.getFieldValue("RegisterPack") ? parseInt(componentInstanceAlternate.editForm.getFieldValue("RegisterPack")) : -1,
                            ConnectAddress: componentInstanceAlternate.editForm.getFieldValue("ConnectAddress"),
                            OperatorCode: componentInstanceAlternate.editForm.getFieldValue("OperatorCode"),
                            Password: componentInstanceAlternate.editForm.getFieldValue("Password"),
                            BeforeCode: componentInstanceAlternate.editForm.getFieldValue("BeforeCode"),
                            packTime: componentInstanceAlternate.editForm.getFieldValue("packTime") ? parseInt(componentInstanceAlternate.editForm.getFieldValue("packTime")) : 100
                          }
                        }) : resultRecordSenary.editData.deviceType == 40 ? resultRecordSenary.editData.extra = JSON.stringify({
                          IEC104: {
                            IPAddress: componentInstanceAlternate.editForm.getFieldValue("IPAddress") ? componentInstanceAlternate.editForm.getFieldValue("IPAddress") : null,
                            Port: componentInstanceAlternate.editForm.getFieldValue("Port") ? componentInstanceAlternate.editForm.getFieldValue("Port") : null,
                            DeviceAddress: componentInstanceAlternate.editForm.getFieldValue("DeviceAddress") ? componentInstanceAlternate.editForm.getFieldValue("DeviceAddress") : 1
                          }
                        }) : resultRecordSenary.editData.deviceType == 350 ? resultRecordSenary.editData.extra = JSON.stringify({
                          IEC61850: {
                            IPAddress: componentInstanceAlternate.editForm.getFieldValue("IEC61850EndPoint") ? componentInstanceAlternate.editForm.getFieldValue("IEC61850EndPoint") : "127.0.0.1",
                            Port: componentInstanceAlternate.editForm.getFieldValue("IEC61850Port") ? componentInstanceAlternate.editForm.getFieldValue("IEC61850Port") : 102
                          }
                        }) : resultRecordSenary.editData.deviceType == 470 ? resultRecordSenary.editData.extra = JSON.stringify({
                          HJ212: {
                            DeviceSN: componentInstanceAlternate.editForm.getFieldValue("HJ212DeviceSN") ? componentInstanceAlternate.editForm.getFieldValue("HJ212DeviceSN") : "",
                            PW: componentInstanceAlternate.editForm.getFieldValue("HJ212PW") ? componentInstanceAlternate.editForm.getFieldValue("HJ212PW") : ""
                          }
                        }) : resultRecordSenary.editData.deviceType == 531 ? resultRecordSenary.editData.extra = JSON.stringify({
                          SL651: {
                            StationCode: componentInstanceAlternate.editForm.getFieldValue("SL651StationCode") ? componentInstanceAlternate.editForm.getFieldValue("SL651StationCode") : "",
                            Password: componentInstanceAlternate.editForm.getFieldValue("SL651Password") ? componentInstanceAlternate.editForm.getFieldValue("SL651Password") : "",
                            CenterAddr: componentInstanceAlternate.editForm.getFieldValue("SL651CenterAddr") ? componentInstanceAlternate.editForm.getFieldValue("SL651CenterAddr") : 1
                          }
                        }) : resultRecordSenary.editData.deviceType == 490 ? resultRecordSenary.editData.extra = JSON.stringify({
                          CJT188: {
                            IPAddress: componentInstanceAlternate.editForm.getFieldValue("IPAddress") ? componentInstanceAlternate.editForm.getFieldValue("IPAddress") : null,
                            Port: componentInstanceAlternate.editForm.getFieldValue("Port") ? componentInstanceAlternate.editForm.getFieldValue("Port") : null,
                            RegisterPack: componentInstanceAlternate.editForm.getFieldValue("RegisterPack") ? parseInt(componentInstanceAlternate.editForm.getFieldValue("RegisterPack")) : -1,
                            ConnectAddress: componentInstanceAlternate.editForm.getFieldValue("ConnectAddress")
                          }
                        }) : resultRecordSenary.editData.deviceType == 500 ? resultRecordSenary.editData.extra = JSON.stringify({
                          BACnet: {
                            IPAddress: componentInstanceAlternate.editForm.getFieldValue("BACnetIPAddress") ? componentInstanceAlternate.editForm.getFieldValue("BACnetIPAddress") : "127.0.0.1",
                            Port: componentInstanceAlternate.editForm.getFieldValue("BACnetPort") ? parseInt(componentInstanceAlternate.editForm.getFieldValue("BACnetPort")) : 48089
                          }
                        }) : resultRecordSenary.editData.deviceType == 540 && (resultRecordSenary.editData.extra = componentInstanceAlternate.buildGB28181Extra(function (fieldValuePreferred) {
                          return componentInstanceAlternate.editForm.getFieldValue(fieldValuePreferred);
                        }));
                      }
                    }
                  }
                }
              }
            }
          } else resultRecordSenary = {
            uuid: componentInstanceAlternate.editUuid,
            editData: {
              type: 0,
              name: componentInstanceAlternate.editForm.getFieldValue("name"),
              description: componentInstanceAlternate.editForm.getFieldValue("description"),
              configUid: componentInstanceAlternate.editForm.getFieldValue("configurationModel") || null,
              PageUUID: componentInstanceAlternate.editForm.getFieldValue("configurationPageUUID") || null
            }
          };
          componentInstanceAlternate.$message.loading({
            content: "Waiting...",
            loadingKey: textValue,
            duration: 0
          });
          monitorApi.monitorEdit(resultRecordSenary).then(function (responseDenary) {
            currentValueTertiary.$message.destroy();
            responseDenary.data.code == 0 ? (currentValueTertiary.$refs.deviceTree.getMonitorTree(), currentValueTertiary.getMonitorTree(), currentValueTertiary.visible = false, currentValueTertiary.$message.success(currentValueTertiary.$t("monitor.EditSuccess"))) : currentValueTertiary.$message.error(currentValueTertiary.$t("monitor.EditFailed"));
            setTimeout(function () {
              currentValueTertiary.$message.destroy();
            }, 1000);
          });
        }
      });
    },
    onSelect: function (recordData) {
      var infoValue = recordData.info;
      this.selectNode = infoValue;
      this.selectNode.value.type == 1 ? (this.isDevice = true, this.goToEdit(this.selectNode.value)) : (this.editIsDevice = false, this.isDevice = false, this.selectKey = recordData.key, this.tableDataSource = recordData.tableList);
    },
    getModelList: function () {
      var componentInstanceBackup = this;
      this.modelList = [];
      var numericValueContextual = Number(this.DeviceType),
        entityRecord = {
          type: numericValueContextual
        };
      (numericValueContextual === 25 ? finsApi.getFinsModelList({}) : numericValueContextual === 520 ? ethernetIpApi.getEthernetIPModelList({}) : numericValueContextual === 530 ? comliApi.getCOMLIModelList({}) : numericValueContextual === 531 ? sl651Api.getSL651ModelList({}) : snmpApi.snmpmodellist(entityRecord)).then(function (responseAuxiliary) {
        var resultRecordSeptenary = {};
        if (null != responseAuxiliary.data.list) {
          for (var numericValueCurrent = 0; numericValueCurrent < responseAuxiliary.data.list.length; numericValueCurrent++) {
            resultRecordSeptenary.uuid = responseAuxiliary.data.list[numericValueCurrent].uuid;
            resultRecordSeptenary.modelName = responseAuxiliary.data.list[numericValueCurrent].name;
            resultRecordSeptenary.modbusConnectType = responseAuxiliary.data.list[numericValueCurrent].modbusConnectType;
            resultRecordSeptenary.DLT645ConnectType = responseAuxiliary.data.list[numericValueCurrent].DLT645ConnectType;
            resultRecordSeptenary.CJT188ConnectType = responseAuxiliary.data.list[numericValueCurrent].CJT188ConnectType;
            componentInstanceBackup.modelList.push(resultRecordSeptenary);
            resultRecordSeptenary = {};
          }
        }
      }).catch(function () {
        componentInstanceBackup.modelList = [];
      });
    },
    goToEdit: function (recordItem) {
      if (this.editForm.resetFields(), this.editFinsTransport = "udp", this.editFinsPLCSeries = "Other", this.editComliTransport = "serial", this.editUuid = recordItem.uuid, this.editType = recordItem.type, this.editIsDevice = true, this.selectNodeKey = recordItem.uuid, this.selectNodeSid = recordItem.pid, "" != recordItem.configUid && this.GetDisplayPage(recordItem.configUid), recordItem.type == 1) {
        this.isDevice = true;
        var componentInstanceCached = this;
        this.DeviceType = recordItem.deviceType;
        var resultRecordOctonary = {};
        try {
          resultRecordOctonary = JSON.parse(recordItem.extra);
        } catch (currentValueQuaternary) {
          resultRecordOctonary = {};
        }
        resultRecordOctonary && "object" === typeofValue(resultRecordOctonary) && !Array.isArray(resultRecordOctonary) || (resultRecordOctonary = {});
        componentInstanceCached.longitude = recordItem.longitude;
        componentInstanceCached.latitude = recordItem.latitude;
        this.getModelList();
        this.$message.loading(this.$t("monitor.loading"), 0.5);
        setTimeout(function () {
          if (componentInstanceCached.editForm.setFieldsValue({
            name: recordItem.name,
            DeviceType: recordItem.deviceType,
            model: recordItem.muid,
            configurationModel: recordItem.configUid,
            configurationPageUUID: recordItem.PageUUID,
            description: recordItem.description,
            timeout: recordItem.timeout.toString(),
            interval: recordItem.interval.toString(),
            failedTimes: recordItem.failedTimes.toString(),
            offlineClear: recordItem.offlineClear.toString(),
            offlineDefaultValue: recordItem.offlineDefaultValue
          }), recordItem.deviceType == 1) componentInstanceCached.editForm.setFieldsValue({
            agentIpaddress: resultRecordOctonary.snmp.ipaddress
          });else {
            if (recordItem.deviceType == 2) {
              componentInstanceCached.editForm.setFieldsValue({
                DeviceAddress: resultRecordOctonary.modbus.address,
                packTime: resultRecordOctonary.modbus.packTime ? resultRecordOctonary.modbus.packTime : 100
              });
              void 0 !== resultRecordOctonary.modbus.RegisterPack && -1 != resultRecordOctonary.modbus.RegisterPack ? (componentInstanceCached.modbusConnectType = "TCPServer", componentInstanceCached.$nextTick(function () {
                componentInstanceCached.RegisterPackByte = componentInstanceCached.Value2Bytes(resultRecordOctonary.modbus.RegisterPack);
                componentInstanceCached.editForm.setFieldsValue({
                  RegisterPack: resultRecordOctonary.modbus.RegisterPack
                });
              })) : null != resultRecordOctonary.modbus.IPAddress && null != resultRecordOctonary.modbus.Port ? (componentInstanceCached.modbusConnectType = "TCPClient", componentInstanceCached.$nextTick(function () {
                componentInstanceCached.editForm.setFieldsValue({
                  IPAddress: resultRecordOctonary.modbus.IPAddress,
                  Port: resultRecordOctonary.modbus.Port
                });
              })) : componentInstanceCached.modbusConnectType = "";
            } else {
              if (recordItem.deviceType == 3) componentInstanceCached.editForm.setFieldsValue({
                OPCUAEndPoint: resultRecordOctonary.OpcuaExtraData.endpoint
              });else {
                if (recordItem.deviceType == 5) componentInstanceCached.editForm.setFieldsValue({
                  DeviceFlag: recordItem.uuid
                });else {
                  if (recordItem.deviceType == 15) componentInstanceCached.editForm.setFieldsValue({
                    IPAddress: resultRecordOctonary.SimS7.IpAddress,
                    Slot: resultRecordOctonary.SimS7.Slot,
                    Rack: resultRecordOctonary.SimS7.Rack,
                    packTime: resultRecordOctonary.SimS7.packTime ? resultRecordOctonary.SimS7.packTime : 100
                  });else {
                    if (recordItem.deviceType == 25) {
                      var selectedValueOctonary = resultRecordOctonary.fins && "object" === typeofValue(resultRecordOctonary.fins) && !Array.isArray(resultRecordOctonary.fins) ? resultRecordOctonary.fins : {};
                      componentInstanceCached.editFinsTransport = "tcp" === String(selectedValueOctonary.transport || "").trim().toLowerCase() ? "tcp" : "udp";
                      componentInstanceCached.editFinsPLCSeries = "CP1" === String(selectedValueOctonary.plcSeries || "").trim().toUpperCase() ? "CP1" : "Other";
                      var selectedValueNonary = "CP1" === componentInstanceCached.editFinsPLCSeries ? 499 : 999,
                        selectedValueDenary = "CP1" === componentInstanceCached.editFinsPLCSeries ? 496 : 996,
                        finsTransportRecord = {
                          FinsTransport: componentInstanceCached.editFinsTransport,
                          FinsIP: String(selectedValueOctonary.ip || "").trim(),
                          FinsPort: componentInstanceCached.finsIntegerOrDefault(selectedValueOctonary.port, 9600, 1, 65535),
                          FinsTimeout: componentInstanceCached.finsIntegerOrDefault(selectedValueOctonary.timeoutMs, 1000, 100, 60000),
                          FinsRetry: componentInstanceCached.finsIntegerOrDefault(selectedValueOctonary.retry, 2, 0, 10),
                          FinsPLCSeries: componentInstanceCached.editFinsPLCSeries,
                          FinsMaxReadWords: componentInstanceCached.finsIntegerOrDefault(selectedValueOctonary.maxReadWords, selectedValueNonary, 1, selectedValueNonary),
                          FinsMaxWriteWords: componentInstanceCached.finsIntegerOrDefault(selectedValueOctonary.maxWriteWords, selectedValueDenary, 1, selectedValueDenary)
                        };
                      componentInstanceCached.$nextTick(function () {
                        return componentInstanceCached.editForm.setFieldsValue(finsTransportRecord);
                      });
                    } else {
                      if (recordItem.deviceType == 520) {
                        var selectedValueAuxiliary = resultRecordOctonary.ethernetip && "object" === typeofValue(resultRecordOctonary.ethernetip) ? resultRecordOctonary.ethernetip : {};
                        componentInstanceCached.$nextTick(function () {
                          return componentInstanceCached.editForm.setFieldsValue({
                            EthernetIPIP: String(selectedValueAuxiliary.ip || "").trim(),
                            EthernetIPPort: componentInstanceCached.finsIntegerOrDefault(selectedValueAuxiliary.port, 44818, 1, 65535),
                            EthernetIPSlot: componentInstanceCached.finsIntegerOrDefault(selectedValueAuxiliary.slot, 0, 0, 255),
                            EthernetIPTimeout: componentInstanceCached.finsIntegerOrDefault(selectedValueAuxiliary.timeoutMs, 1000, 100, 60000)
                          });
                        });
                      } else {
                        if (recordItem.deviceType == 530) {
                          var selectedValueAlternate = resultRecordOctonary.comli && "object" === typeofValue(resultRecordOctonary.comli) ? resultRecordOctonary.comli : {};
                          componentInstanceCached.editComliTransport = "tcp" === String(selectedValueAlternate.transport || "").toLowerCase() ? "tcp" : "serial";
                          componentInstanceCached.$nextTick(function () {
                            return componentInstanceCached.editForm.setFieldsValue({
                              COMLITransport: componentInstanceCached.editComliTransport,
                              COMLIStation: componentInstanceCached.finsIntegerOrDefault(selectedValueAlternate.station, 1, 1, 247),
                              COMLIIP: String(selectedValueAlternate.ip || "").trim(),
                              COMLIPort: componentInstanceCached.finsIntegerOrDefault(selectedValueAlternate.port, 5000, 1, 65535),
                              COMLISerialPort: String(selectedValueAlternate.serialPort || "").trim(),
                              COMLIBaudRate: componentInstanceCached.finsIntegerOrDefault(selectedValueAlternate.baudRate, 9600, 300, 4000000),
                              COMLIDataBits: 8,
                              COMLIParity: ["none", "odd", "even"].includes(selectedValueAlternate.parity) ? selectedValueAlternate.parity : "odd",
                              COMLIStopBits: ["1", "1.5", "2"].includes(String(selectedValueAlternate.stopBits)) ? String(selectedValueAlternate.stopBits) : "1",
                              COMLITimeout: componentInstanceCached.finsIntegerOrDefault(selectedValueAlternate.timeoutMs, 1000, 100, 60000),
                              COMLIRetry: componentInstanceCached.finsIntegerOrDefault(selectedValueAlternate.retry, 2, 0, 10),
                              COMLICommandInterval: componentInstanceCached.finsIntegerOrDefault(selectedValueAlternate.commandIntervalMs, 0, 0, 60000),
                              COMLIProbeArea: componentInstanceCached.finsIntegerOrDefault(selectedValueAlternate.probeArea, 0, 0, 1),
                              COMLIProbeAddress: componentInstanceCached.finsIntegerOrDefault(selectedValueAlternate.probeAddress, 0, 0, "1" === String(selectedValueAlternate.probeArea) ? 3071 : 16383)
                            });
                          });
                        } else {
                          if (recordItem.deviceType == 20) componentInstanceCached.editForm.setFieldsValue({
                            ClientID: resultRecordOctonary.Mqtt.ClientID
                          });else {
                            if (recordItem.deviceType == 30) {
                              componentInstanceCached.editForm.setFieldsValue({
                                ConnectAddress: resultRecordOctonary.DLT645.ConnectAddress,
                                OperatorCode: resultRecordOctonary.DLT645.OperatorCode,
                                Password: resultRecordOctonary.DLT645.Password,
                                BeforeCode: resultRecordOctonary.DLT645.BeforeCode,
                                packTime: resultRecordOctonary.DLT645.packTime ? resultRecordOctonary.DLT645.packTime : 100
                              });
                              void 0 !== resultRecordOctonary.DLT645.RegisterPack && -1 != resultRecordOctonary.DLT645.RegisterPack ? (componentInstanceCached.DLT645ConnectType = "TCPServer", componentInstanceCached.$nextTick(function () {
                                componentInstanceCached.RegisterPackByte = componentInstanceCached.Value2Bytes(resultRecordOctonary.DLT645.RegisterPack);
                                componentInstanceCached.editForm.setFieldsValue({
                                  RegisterPack: resultRecordOctonary.DLT645.RegisterPack
                                });
                              })) : null != resultRecordOctonary.DLT645.IPAddress && null != resultRecordOctonary.DLT645.Port ? (componentInstanceCached.DLT645ConnectType = "TCPClient", componentInstanceCached.$nextTick(function () {
                                componentInstanceCached.editForm.setFieldsValue({
                                  IPAddress: resultRecordOctonary.DLT645.IPAddress,
                                  Port: resultRecordOctonary.DLT645.Port
                                });
                              })) : componentInstanceCached.DLT645ConnectType = "";
                            } else {
                              if (recordItem.deviceType == 40) componentInstanceCached.editForm.setFieldsValue({
                                IPAddress: resultRecordOctonary.IEC104.IPAddress,
                                Port: resultRecordOctonary.IEC104.Port,
                                DeviceAddress: resultRecordOctonary.IEC104.DeviceAddress
                              });else {
                                if (recordItem.deviceType == 350) componentInstanceCached.editForm.setFieldsValue({
                                  IEC61850EndPoint: resultRecordOctonary.IEC61850.IPAddress,
                                  IEC61850Port: resultRecordOctonary.IEC61850.Port
                                });else {
                                  if (recordItem.deviceType == 470) componentInstanceCached.editForm.setFieldsValue({
                                    HJ212DeviceSN: resultRecordOctonary.HJ212.DeviceSN,
                                    HJ212PW: resultRecordOctonary.HJ212.PW
                                  });else {
                                    if (recordItem.deviceType == 531) componentInstanceCached.editForm.setFieldsValue({
                                      SL651StationCode: resultRecordOctonary.SL651 ? resultRecordOctonary.SL651.StationCode : "",
                                      SL651Password: resultRecordOctonary.SL651 ? resultRecordOctonary.SL651.Password : "",
                                      SL651CenterAddr: resultRecordOctonary.SL651 && resultRecordOctonary.SL651.CenterAddr ? resultRecordOctonary.SL651.CenterAddr : 1
                                    });else {
                                      if (recordItem.deviceType == 490) {
                                        componentInstanceCached.editForm.setFieldsValue({
                                          ConnectAddress: resultRecordOctonary.CJT188.ConnectAddress
                                        });
                                        void 0 !== resultRecordOctonary.CJT188.RegisterPack && -1 != resultRecordOctonary.CJT188.RegisterPack ? (componentInstanceCached.CJT188ConnectType = "TCPServer", componentInstanceCached.$nextTick(function () {
                                          componentInstanceCached.RegisterPackByte = componentInstanceCached.Value2Bytes(resultRecordOctonary.CJT188.RegisterPack);
                                          componentInstanceCached.editForm.setFieldsValue({
                                            RegisterPack: resultRecordOctonary.CJT188.RegisterPack
                                          });
                                        })) : null != resultRecordOctonary.CJT188.IPAddress && null != resultRecordOctonary.CJT188.Port ? (componentInstanceCached.CJT188ConnectType = "TCPClient", componentInstanceCached.$nextTick(function () {
                                          componentInstanceCached.editForm.setFieldsValue({
                                            IPAddress: resultRecordOctonary.CJT188.IPAddress,
                                            Port: resultRecordOctonary.CJT188.Port
                                          });
                                        })) : componentInstanceCached.CJT188ConnectType = "";
                                      } else {
                                        if (recordItem.deviceType == 500) componentInstanceCached.editForm.setFieldsValue({
                                          BACnetIPAddress: resultRecordOctonary.BACnet.IPAddress,
                                          BACnetPort: resultRecordOctonary.BACnet.Port
                                        });else {
                                          if (recordItem.deviceType == 540) {
                                            var selectedValueBackup = resultRecordOctonary.gb28181 || {};
                                            componentInstanceCached.editForm.setFieldsValue({
                                              GBDeviceId: selectedValueBackup.deviceId || "",
                                              GBChannelId: selectedValueBackup.channelId || ""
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
        var componentInstanceCandidate = this;
        this.$message.loading(this.$t("monitor.loading"), 0.5);
        setTimeout(function () {
          componentInstanceCandidate.editForm.setFieldsValue({
            name: recordItem.name,
            configurationModel: recordItem.configUid,
            configurationPageUUID: recordItem.PageUUID,
            description: recordItem.description
          });
        }, 500);
      }
    },
    goToCopy: function (recordInfo) {
      this.CopyUuid = recordInfo.uuid;
      this.CopyType = recordInfo.type;
      this.CopyDeviceType = recordInfo.deviceType;
      this.CopyVisible = true;
    },
    changeDeviceType: function (fieldValuePrepared) {
      var componentInstanceCaptured = this;
      this.DeviceType = fieldValuePrepared;
      fieldValuePrepared == 25 && (this.finsTransport = "udp", this.finsPLCSeries = "Other", this.$nextTick(function () {
        return componentInstanceCaptured.form.setFieldsValue({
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
      fieldValuePrepared == 520 && this.$nextTick(function () {
        return componentInstanceCaptured.form.setFieldsValue({
          EthernetIPIP: "",
          EthernetIPPort: 44818,
          EthernetIPSlot: 0,
          EthernetIPTimeout: 1000
        });
      });
      fieldValuePrepared == 530 && (this.comliTransport = "serial", this.$nextTick(function () {
        return componentInstanceCaptured.form.setFieldsValue({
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
    changeModelType: function (fieldValuePrimary) {
      for (var numericValueDerived = 0; numericValueDerived < this.modelList.length; numericValueDerived++) if (this.modelList[numericValueDerived].uuid == fieldValuePrimary) return this.modbusConnectType = this.modelList[numericValueDerived].modbusConnectType, this.DLT645ConnectType = this.modelList[numericValueDerived].DLT645ConnectType, void (this.CJT188ConnectType = this.modelList[numericValueDerived].CJT188ConnectType);
      this.CJT188ConnectType = "";
      this.DLT645ConnectType = "";
      this.modbusConnectType = "";
    },
    deleteRecord: function (fieldValueQueued, fieldValueReceived) {
      if (fieldValueReceived != 1 && this.$refs.deviceTree.checkZoneHavedDevice(fieldValueQueued)) return void this.$message.error(this.$t("monitor.ZoneHavedDevice"));
      var uuidRecordSecondary = {
          uuid: fieldValueQueued
        },
        componentInstanceCombined = this;
      this.$message.loading({
        content: "Waiting...",
        loadingKey: textValue,
        duration: 0
      });
      monitorApi.monitorDel(uuidRecordSecondary).then(function (responseAlternate) {
        componentInstanceCombined.$message.destroy();
        responseAlternate.data.code == 0 ? (componentInstanceCombined.$message.success(componentInstanceCombined.$t("dataModel.deleteSuccess")), componentInstanceCombined.tableDataSource = componentInstanceCombined.tableDataSource.filter(function (entryItemQuinary) {
          return entryItemQuinary.key !== fieldValueQueued;
        }), componentInstanceCombined.selectedRows = componentInstanceCombined.selectedRows.filter(function (entryItemSenary) {
          return entryItemSenary.key !== fieldValueQueued;
        }), componentInstanceCombined.$refs.deviceTree.getMonitorTree(), componentInstanceCombined.editUuid === fieldValueQueued && componentInstanceCombined.backZoneList()) : componentInstanceCombined.$message.error(componentInstanceCombined.$t("dataModel.deleteFailed"));
      }).catch(function () {
        componentInstanceCombined.$message.destroy();
        componentInstanceCombined.$message.error(componentInstanceCombined.$t("dataModel.deleteFailed"));
      });
    },
    backZoneList: function () {
      this.editIsDevice = false;
      this.editUuid = "";
    },
    updateTable: function (fieldValueResolved) {
      this.tableDataSource = fieldValueResolved;
    },
    SetDeviceEnable: function (fieldValueSelected, fieldValueShared, fieldValueSource, fieldValueStaged) {
      var componentInstanceCompact = this,
        uuidRecordTertiary = {
          uuid: fieldValueShared,
          editData: {
            IsEnable: fieldValueSelected ? 1 : 0,
            name: fieldValueStaged,
            deviceType: fieldValueSource
          }
        };
      this.$message.loading({
        content: "Waiting...",
        loadingKey: textValue,
        duration: 0
      });
      monitorApi.setDeviceStartOrStop(uuidRecordTertiary).then(function (responseBackup) {
        componentInstanceCompact.$message.destroy();
        responseBackup.data.code == 0 ? (componentInstanceCompact.$refs.deviceTree.getMonitorTree(), componentInstanceCompact.visible = false, componentInstanceCompact.$message.success(componentInstanceCompact.$t("monitor.EditSuccess"))) : componentInstanceCompact.$message.error(componentInstanceCompact.$t("monitor.EditFailed"));
        setTimeout(function () {
          componentInstanceCompact.$message.destroy();
        }, 1000);
      });
    }
  }
};</script>
<style>
[data-v-6f2f6286] .tree-node-selected{background:#13c2c2;color:#fff}[data-v-6f2f6286] .tree-title{font-size:14px;display:inline-block;text-decoration:none;vertical-align:middle;white-space:nowrap;padding:0 2px;margin:4px 0;height:26px;line-height:26px;font-family:Helvetica Neue,Helvetica,PingFang SC,Hiragino Sans GB,Microsoft YaHei,Arial,sans-serif}[data-v-6f2f6286] .textbox{border:1px solid #d9d9d9}.TreeBox[data-v-6f2f6286]::-webkit-scrollbar{width:4px;height:4px}.TreeBox[data-v-6f2f6286]::-webkit-scrollbar-thumb{border-radius:10px;background-color:skyblue;background-image:-webkit-linear-gradient(45deg,rgba(255,255,255,.2) 25%,transparent 0,transparent 50%,rgba(255,255,255,.2) 0,rgba(255,255,255,.2) 75%,transparent 0,transparent)}[data-v-6f2f6286] .f-row{display:block}.TreeBox[data-v-6f2f6286]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 5px rgba(0,0,0,.2);box-shadow:inset 0 0 5px rgba(0,0,0,.2);background:#ededed;border-radius:10px}#allmap[data-v-2e17f43e]{height:450px;width:100%;margin:10px 0}[data-v-2e17f43e] .ant-table-selection-column{min-width:33px;max-width:33px;width:3%}[data-v-2e17f43e] .ant-table-selection-column .ant-checkbox-wrapper{padding-left:8px}[data-v-2e17f43e] #components-layout-demo-side .logo{height:32px;background:rgba(255,255,255,.2);margin:16px}[data-v-2e17f43e] .ant-card-body{padding:10px}[data-v-2e17f43e] .search{margin-bottom:54px}[data-v-2e17f43e] .fold{width:calc(100% - 216px);display:inline-block}[data-v-2e17f43e] .operator{margin-bottom:18px}[data-v-2e17f43e] .spin-content{border:1px solid #91d5ff;background-color:#e6f7ff;padding:30px}[data-v-2e17f43e] @media screen and(max-width: 900px){.fold[data-v-2e17f43e]{width:100%}}[data-v-2e17f43e] .ant-form-item,[data-v-2e17f43e] .ant-row .ant-form-item{margin-bottom:5px}[data-v-2e17f43e] .ant-table-thead>tr>th{padding:10px 10px;overflow-wrap:break-word}[data-v-2e17f43e] .ant-table-tbody>tr>td{padding:7px 5px;overflow-wrap:break-word}[data-v-2e17f43e] .ant-table-thead>tr>th{color:#909399;font-weight:500;text-align:left;-webkit-transition:background .3s ease;transition:background .3s ease}
</style>
