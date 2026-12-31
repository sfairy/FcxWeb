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
import * as snmpApi from "@/api/services/snmpApi.js";
import * as finsApi from "@/api/services/finsApi.js";
import * as ethernetIpApi from "@/api/services/ethernetIpApi.js";
import * as comliApi from "@/api/services/comliApi.js";
import * as sl651Api from "@/api/services/sl651Api.js";
import * as monitorApi from "@/api/services/monitorApi.js";
import DeviceTreeComponent from "@/components/device/deviceTree.vue";
import * as displayModelApi from "@/api/services/displayModelApi.js";
import * as deviceSecret from "@/utils/modules/deviceSecret.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
var _auchCRCHiRecord = {
    _auchCRCHi: [0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64],
    _auchCRCLo: [0, 192, 193, 1, 195, 3, 2, 194, 198, 6, 7, 199, 5, 197, 196, 4, 204, 12, 13, 205, 15, 207, 206, 14, 10, 202, 203, 11, 201, 9, 8, 200, 216, 24, 25, 217, 27, 219, 218, 26, 30, 222, 223, 31, 221, 29, 28, 220, 20, 212, 213, 21, 215, 23, 22, 214, 210, 18, 19, 211, 17, 209, 208, 16, 240, 48, 49, 241, 51, 243, 242, 50, 54, 246, 247, 55, 245, 53, 52, 244, 60, 252, 253, 61, 255, 63, 62, 254, 250, 58, 59, 251, 57, 249, 248, 56, 40, 232, 233, 41, 235, 43, 42, 234, 238, 46, 47, 239, 45, 237, 236, 44, 228, 36, 37, 229, 39, 231, 230, 38, 34, 226, 227, 35, 225, 33, 32, 224, 160, 96, 97, 161, 99, 163, 162, 98, 102, 166, 167, 103, 165, 101, 100, 164, 108, 172, 173, 109, 175, 111, 110, 174, 170, 106, 107, 171, 105, 169, 168, 104, 120, 184, 185, 121, 187, 123, 122, 186, 190, 126, 127, 191, 125, 189, 188, 124, 180, 116, 117, 181, 119, 183, 182, 118, 114, 178, 179, 115, 177, 113, 112, 176, 80, 144, 145, 81, 147, 83, 82, 146, 150, 86, 87, 151, 85, 149, 148, 84, 156, 92, 93, 157, 95, 159, 158, 94, 90, 154, 155, 91, 153, 89, 88, 152, 136, 72, 73, 137, 75, 139, 138, 74, 78, 142, 143, 79, 141, 77, 76, 140, 68, 132, 133, 69, 135, 71, 70, 134, 130, 66, 67, 131, 65, 129, 128, 64],
    CRC16: function (lengthValue) {
      for (var numericValue = 255, numericValue2 = 255, numericValue3 = 0; numericValue3 < lengthValue.length; numericValue3++) {
        var computedValue = numericValue ^ lengthValue[numericValue3];
        numericValue = numericValue2 ^ _auchCRCHiRecord._auchCRCHi[computedValue];
        numericValue2 = _auchCRCHiRecord._auchCRCLo[computedValue];
      }
      return _auchCRCHiRecord.padLeft((numericValue << 8 | numericValue2).toString(16).toUpperCase(), 4, "0");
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
      for (var derivedList = splitValue.split(""), itemList = [], numericValue4 = 0, itemCount = derivedList.length; numericValue4 < itemCount; numericValue4++) {
        var computedValue2 = encodeURI(derivedList[numericValue4]);
        if (computedValue2.length == 1) itemList.push(computedValue2.charCodeAt());else {
          for (var derivedList2 = computedValue2.split("%"), numericValue5 = 1; numericValue5 < derivedList2.length; numericValue5++) itemList.push(parseInt("0x" + derivedList2[numericValue5]));
        }
      }
      return itemList;
    },
    convertChinese: function (splitValue2) {
      for (var derivedList3 = splitValue2.split(""), itemList2 = [], numericValue6 = 0, itemCount2 = derivedList3.length; numericValue6 < itemCount2; numericValue6++) {
        var charCodeAtValue = derivedList3[numericValue6].charCodeAt();
        charCodeAtValue <= 0 || charCodeAtValue >= 127 ? itemList2.push(charCodeAtValue.toString(16)) : itemList2.push(derivedList3[numericValue6]);
      }
      return itemList2;
    },
    filterChinese: function (splitValue3) {
      for (var derivedList4 = splitValue3.split(""), itemList3 = [], numericValue7 = 0, itemCount3 = derivedList4.length; numericValue7 < itemCount3; numericValue7++) {
        var charCodeAtValue2 = derivedList4[numericValue7].charCodeAt();
        charCodeAtValue2 > 0 && charCodeAtValue2 < 127 && itemList3.push(derivedList4[numericValue7]);
      }
      return itemList3;
    },
    strToHex: function (lengthValue2, optionValue) {
      lengthValue2 = (lengthValue2 = optionValue ? _auchCRCHiRecord.filterChinese(lengthValue2).join("") : _auchCRCHiRecord.convertChinese(lengthValue2).join("")).replace(/\s/g, "");
      for (var computedValue3 = (lengthValue2 += lengthValue2.length % 2 != 0 ? " " : "").length / 2, itemList4 = [], numericValue8 = 0; numericValue8 < computedValue3; numericValue8++) itemList4.push(parseInt(lengthValue2.substr(2 * numericValue8, 2), 16));
      return itemList4;
    },
    padLeft: function (lengthValue3, inputValue, resultValue) {
      null == resultValue && (resultValue = "0");
      for (var numericValue9 = 0, computedValue4 = inputValue - lengthValue3.length; numericValue9 < computedValue4; numericValue9++) lengthValue3 = resultValue + lengthValue3;
      return lengthValue3;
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
    findGB28181TreeNode: function (lengthValue4, cellValue) {
      for (var numericValue10 = 0; numericValue10 < lengthValue4.length; numericValue10++) {
        var numericValue10Value = lengthValue4[numericValue10];
        if (numericValue10Value.value && numericValue10Value.value.uuid === cellValue) return numericValue10Value.value;
        if (numericValue10Value.children) {
          var findGB28181TreeNodeValue2 = this.findGB28181TreeNode(numericValue10Value.children, cellValue);
          if (findGB28181TreeNodeValue2) return findGB28181TreeNodeValue2;
        }
      }
      return null;
    },
    buildGB28181Extra: function (rowValue) {
      var normalizedText = String(rowValue("GBDeviceId") || "").trim(),
        normalizedText2 = String(rowValue("GBChannelId") || "").trim();
      return JSON.stringify({
        gb28181: {
          key: normalizedText + "/" + normalizedText2,
          deviceId: normalizedText,
          channelId: normalizedText2,
          name: String(rowValue("name") || "").trim()
        }
      });
    },
    finsIntegerOrDefault: function (trimValue, payloadValue, valueA, valueB) {
      if (null == trimValue || "string" == typeof trimValue && "" === trimValue.trim()) return payloadValue;
      var numericValue11 = Number(trimValue);
      return Number.isInteger(numericValue11) && numericValue11 >= valueA && numericValue11 <= valueB ? numericValue11 : payloadValue;
    },
    isValidFinsAddress: function (valueC) {
      var normalizedText3 = String(valueC || "").trim();
      if (!normalizedText3 || normalizedText3.length > 253) return false;
      var derivedList5 = normalizedText3.split(".");
      return !(derivedList5.length !== 4 || !derivedList5.every(function (item) {
        return /^(0|[1-9]\d{0,2})$/.test(item) && Number(item) <= 255;
      })) || !/^[0-9.]+$/.test(normalizedText3) && derivedList5.every(function (item2) {
        return item2.length > 0 && item2.length <= 63 && /^[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?$/.test(item2);
      });
    },
    validateFinsAddress: function (valueD, valueE, valueF) {
      this.isValidFinsAddress(valueE) ? valueF() : valueF(new Error(this.$t("fins.invalidConfig")));
    },
    changeFinsTransport: function (valueG, valueH) {
      valueH ? this.editFinsTransport = valueG : this.finsTransport = valueG;
    },
    changeFinsPLCSeries: function (valueJ, valueK) {
      var selectedValue2 = valueK ? this.editForm : this.form;
      valueK ? this.editFinsPLCSeries = valueJ : this.finsPLCSeries = valueJ;
      var getFieldValueValue = selectedValue2.getFieldValue("FinsMaxReadWords"),
        getFieldValueValue2 = selectedValue2.getFieldValue("FinsMaxWriteWords"),
        selectedValue3 = "CP1" === valueJ ? 499 : 999,
        selectedValue4 = "CP1" === valueJ ? 496 : 996,
        resultRecord2 = {};
      (null == getFieldValueValue || "" === getFieldValueValue || Number(getFieldValueValue) > selectedValue3) && (resultRecord2.FinsMaxReadWords = selectedValue3);
      (null == getFieldValueValue2 || "" === getFieldValueValue2 || Number(getFieldValueValue2) > selectedValue4) && (resultRecord2.FinsMaxWriteWords = selectedValue4);
      Object.keys(resultRecord2).length > 0 && selectedValue2.setFieldsValue(resultRecord2);
      this.$nextTick(function () {
        return selectedValue2.validateFields(["FinsMaxReadWords", "FinsMaxWriteWords"], {
          force: true
        });
      });
    },
    buildFinsConfig: function (getFieldValueValue3) {
      var normalizedText4 = String(getFieldValueValue3.getFieldValue("FinsTransport") || "").toLowerCase(),
        stringValue = String(getFieldValueValue3.getFieldValue("FinsPLCSeries") || ""),
        normalizedText5 = String(getFieldValueValue3.getFieldValue("FinsIP") || "").trim(),
        handleAction = function (valueL) {
          var getFieldValueValue4 = getFieldValueValue3.getFieldValue(valueL);
          return null == getFieldValueValue4 || "string" == typeof getFieldValueValue4 && "" === getFieldValueValue4.trim() ? NaN : Number(getFieldValueValue4);
        },
        computedValue5 = handleAction("FinsPort"),
        computedValue6 = handleAction("FinsTimeout"),
        computedValue7 = handleAction("FinsRetry"),
        computedValue8 = handleAction("FinsMaxReadWords"),
        computedValue9 = handleAction("FinsMaxWriteWords"),
        selectedValue5 = "CP1" === stringValue ? 499 : 999,
        selectedValue6 = "CP1" === stringValue ? 496 : 996;
      return !["udp", "tcp"].includes(normalizedText4) || !["CP1", "Other"].includes(stringValue) || !this.isValidFinsAddress(normalizedText5) || !Number.isInteger(computedValue5) || computedValue5 < 1 || computedValue5 > 65535 || !Number.isInteger(computedValue6) || computedValue6 < 100 || computedValue6 > 60000 || !Number.isInteger(computedValue7) || computedValue7 < 0 || computedValue7 > 10 || !Number.isInteger(computedValue8) || computedValue8 < 1 || computedValue8 > selectedValue5 || !Number.isInteger(computedValue9) || computedValue9 < 1 || computedValue9 > selectedValue6 ? (this.$message.error(this.$t("fins.invalidConfig")), null) : {
        fins: {
          transport: normalizedText4,
          ip: normalizedText5,
          port: computedValue5,
          localNetwork: 0,
          localNode: 0,
          localUnit: 0,
          remoteNetwork: 0,
          remoteNode: 0,
          remoteUnit: 0,
          timeoutMs: computedValue6,
          retry: computedValue7,
          plcSeries: stringValue,
          maxReadWords: computedValue8,
          maxWriteWords: computedValue9
        }
      };
    },
    buildEthernetIPConfig: function (getFieldValueValue5) {
      var normalizedText6 = String(getFieldValueValue5.getFieldValue("EthernetIPIP") || "").trim(),
        handleAction2 = function (valueM) {
          return Number(getFieldValueValue5.getFieldValue(valueM));
        },
        computedValue10 = handleAction2("EthernetIPPort"),
        computedValue11 = handleAction2("EthernetIPSlot"),
        computedValue12 = handleAction2("EthernetIPTimeout");
      return !this.isValidFinsAddress(normalizedText6) || !Number.isInteger(computedValue10) || computedValue10 < 1 || computedValue10 > 65535 || !Number.isInteger(computedValue11) || computedValue11 < 0 || computedValue11 > 255 || !Number.isInteger(computedValue12) || computedValue12 < 100 || computedValue12 > 60000 ? (this.$message.error(this.$t("ethernetip.invalidConfig")), null) : {
        ethernetip: {
          ip: normalizedText6,
          port: computedValue10,
          slot: computedValue11,
          timeoutMs: computedValue12
        }
      };
    },
    validateEthernetIPAddress: function (valueN, valueP, valueQ) {
      this.isValidFinsAddress(valueP) ? valueQ() : valueQ(new Error(this.$t("ethernetip.invalidConfig")));
    },
    validateCOMLIAddress: function (valueR, valueS, valueT) {
      this.isValidFinsAddress(valueS) ? valueT() : valueT(new Error(this.$t("comli.invalidConfig")));
    },
    buildCOMLIConfig: function (getFieldValueValue6) {
      var normalizedText7 = String(getFieldValueValue6.getFieldValue("COMLITransport") || "").toLowerCase(),
        handleAction3 = function (valueU) {
          return Number(getFieldValueValue6.getFieldValue(valueU));
        },
        computedValue13 = handleAction3("COMLIStation"),
        computedValue14 = handleAction3("COMLITimeout"),
        computedValue15 = handleAction3("COMLIRetry"),
        computedValue16 = handleAction3("COMLICommandInterval"),
        computedValue17 = handleAction3("COMLIProbeArea"),
        computedValue18 = handleAction3("COMLIProbeAddress"),
        transportRecord = {
          transport: normalizedText7,
          station: computedValue13,
          timeoutMs: computedValue14,
          retry: computedValue15,
          commandIntervalMs: computedValue16,
          probeArea: computedValue17,
          probeAddress: computedValue18
        },
        selectedValue7 = computedValue17 === 0 ? 16383 : 3071;
      if (!["serial", "tcp"].includes(normalizedText7) || !Number.isInteger(computedValue13) || computedValue13 < 1 || computedValue13 > 247 || !Number.isInteger(computedValue14) || computedValue14 < 100 || computedValue14 > 60000 || !Number.isInteger(computedValue15) || computedValue15 < 0 || computedValue15 > 10 || !Number.isInteger(computedValue16) || computedValue16 < 0 || computedValue16 > 60000 || ![0, 1].includes(computedValue17) || !Number.isInteger(computedValue18) || computedValue18 < 0 || computedValue18 > selectedValue7) return this.$message.error(this.$t("comli.invalidConfig")), null;
      if ("tcp" === normalizedText7) {
        if (transportRecord.ip = String(getFieldValueValue6.getFieldValue("COMLIIP") || "").trim(), transportRecord.port = handleAction3("COMLIPort"), !this.isValidFinsAddress(transportRecord.ip) || !Number.isInteger(transportRecord.port) || transportRecord.port < 1 || transportRecord.port > 65535) return this.$message.error(this.$t("comli.invalidConfig")), null;
      } else {
        if (transportRecord.serialPort = String(getFieldValueValue6.getFieldValue("COMLISerialPort") || "").trim(), transportRecord.baudRate = handleAction3("COMLIBaudRate"), transportRecord.dataBits = handleAction3("COMLIDataBits"), transportRecord.parity = String(getFieldValueValue6.getFieldValue("COMLIParity") || "").toLowerCase(), transportRecord.stopBits = String(getFieldValueValue6.getFieldValue("COMLIStopBits") || ""), !transportRecord.serialPort || !Number.isInteger(transportRecord.baudRate) || transportRecord.baudRate < 300 || transportRecord.dataBits !== 8 || !["none", "odd", "even"].includes(transportRecord.parity) || !["1", "1.5", "2"].includes(transportRecord.stopBits)) return this.$message.error(this.$t("comli.invalidConfig")), null;
      }
      return {
        comli: transportRecord
      };
    },
    testProtocolConnection: function (valueV) {
      this.DeviceType !== 530 ? this.DeviceType !== 520 ? valueV ? this.testEditFinsConnection() : this.testAddFinsConnection() : valueV ? this.testEditEthernetIPConnection() : this.testAddEthernetIPConnection() : this.TestConnect(valueV ? "edit" : "add");
    },
    getMonitorTree: function () {
      var componentInstance2 = this;
      this.deviceTreeData = [];
      monitorApi.monitorTree().then(function (response2) {
        response2.data.code == 0 && (componentInstance2.deviceTreeData = null == response2.data.list ? [] : response2.data.list);
      });
    },
    SelectDevice: function (valueW, $optionsValue) {
      var fieldValue = $optionsValue.$options.propsData.dataRef.value;
      fieldValue.type != 0 ? (this.$message.error(this.$t("dataModel.ZoneListError")), this.selectNodeSid = -6535) : this.selectNodeSid = fieldValue.sid;
    },
    deleteAllRecord: function () {
      var componentInstance3 = this;
      this.$confirm({
        content: componentInstance3.$t("dataModel.deleteConfirm"),
        okText: componentInstance3.$t("displayModel.ConfirmOk"),
        onOk: function () {
          if (componentInstance3.selectDataTableUuid.length != 0) {
            var uuidRecord = {
              uuid: componentInstance3.selectDataTableUuid
            };
            componentInstance3.$message.loading({
              content: "Waiting...",
              loadingKey: textValue,
              duration: 0
            });
            monitorApi.monitorAllDel(uuidRecord).then(function (response3) {
              if (componentInstance3.$message.destroy(), response3.data.code == 0) {
                componentInstance3.$message.success(componentInstance3.$t("dataModel.deleteSuccess"));
                for (var handleAction4 = function (valueX) {
                    componentInstance3.tableDataSource = componentInstance3.tableDataSource.filter(function (item3) {
                      return item3.key !== componentInstance3.selectDataTableUuid[valueX];
                    });
                    componentInstance3.selectedRows = componentInstance3.selectedRows.filter(function (item4) {
                      return item4.key !== componentInstance3.selectDataTableUuid[valueX];
                    });
                  }, numericValue12 = 0; numericValue12 < componentInstance3.selectDataTableUuid.length; numericValue12++) handleAction4(numericValue12);
                componentInstance3.$refs.deviceTree.getMonitorTree();
                componentInstance3.selectDataTableUuid = [];
              } else componentInstance3.$message.error(componentInstance3.$t("dataModel.deleteFailed"));
            });
          }
        },
        cancelText: componentInstance3.$t("displayModel.ConfirmCancel"),
        onCancel: function () {}
      });
    },
    findDataTableSelectIndex: function (valueY) {
      for (var numericValue13 = 0; numericValue13 < this.selectDataTableUuid.length; numericValue13++) if (this.selectDataTableUuid[numericValue13] == valueY) return numericValue13;
      return -1;
    },
    onDataTableSelect: function (record, valueZ, valueAA) {
      if (record.nodeType != 0) {
        if (valueZ) this.selectDataTableUuid.push(record.key);else {
          var findDataTableSelectIndexValue = this.findDataTableSelectIndex(record.key);
          -1 != findDataTableSelectIndexValue && this.selectDataTableUuid.splice(findDataTableSelectIndexValue, 1);
        }
      }
    },
    onDataTableSelectAll: function (valueAB, lengthValue5, lengthValue6) {
      if (valueAB) for (var numericValue14 = 0; numericValue14 < lengthValue5.length; numericValue14++) {
        if (lengthValue5[numericValue14].nodeType != 0) -1 == this.findDataTableSelectIndex(lengthValue5[numericValue14].key) && this.selectDataTableUuid.push(lengthValue5[numericValue14].key);
      } else for (var numericValue15 = 0; numericValue15 < lengthValue6.length; numericValue15++) {
        var findDataTableSelectIndexValue2 = this.findDataTableSelectIndex(lengthValue6[numericValue15].key);
        -1 != findDataTableSelectIndexValue2 && this.selectDataTableUuid.splice(findDataTableSelectIndexValue2, 1);
      }
    },
    CopyHandleOk: function () {
      var componentInstance4 = this,
        numericValue16 = Number(this.CopyNumber);
      if (!Number.isInteger(numericValue16) || numericValue16 < 1 || numericValue16 > 100) this.$message.error(this.$t("monitor.nodeCopyNumberRule"));else {
        var copyTypeRecord = {
          CopyType: parseInt(this.CopyType),
          CopyUuid: this.CopyUuid,
          CopyDeviceType: parseInt(this.CopyDeviceType),
          CopyCount: numericValue16
        };
        this.$refs.deviceTree.checkIsEmpty() || null == this.selectNode ? copyTypeRecord.pid = 0 : copyTypeRecord.pid = this.selectNode.value.sid;
        this.$message.loading({
          content: "Waiting...",
          loadingKey: textValue,
          duration: 0
        });
        monitorApi.monitorCopy(copyTypeRecord).then(function (response4) {
          response4.data.code == 0 ? (componentInstance4.$refs.deviceTree.getMonitorTree(), componentInstance4.CopyVisible = false, componentInstance4.$message.success(componentInstance4.$t("device.DeviceAddSuccess"))) : response4.data.code == 3001 ? componentInstance4.$message.error(componentInstance4.$t("device.DeviceExist")) : response4.data.code == 3003 ? componentInstance4.$message.error(componentInstance4.$t("device.DeviceAddressExist")) : componentInstance4.$message.error(componentInstance4.$t("device.DeviceAddFailed"));
          setTimeout(function () {
            componentInstance4.$message.destroy();
          }, 500);
        }).catch(function () {
          componentInstance4.$message.error(componentInstance4.$t("device.DeviceAddFailed"));
          setTimeout(function () {
            componentInstance4.$message.destroy();
          }, 500);
        });
      }
    },
    isSpec: function (valueAC) {
      return /[~!@#$%^&*<>|'-]/gi.test(valueAC);
    },
    isValidateTxtNonSpec: function (valueAD, charAtValue, valueAE) {
      if (null != charAtValue && "" !== charAtValue) {
        var charAtValue2 = charAtValue.charAt(0);
        this.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValue2)) && isFinite(charAtValue2) ? valueAE(new Error(this.$t("status.noSpecialCharOrSpace"))) : valueAE();
      } else valueAE();
    },
    mapReady: function (bMapValue) {
      var bMapValue2 = bMapValue.BMap,
        mapValue = bMapValue.map;
      this.point = new bMapValue2.Point(113.27, 23.13);
      mapValue.centerAndZoom(this.point, 12);
      this.BMap = bMapValue2;
      this.map = mapValue;
    },
    getLocation: function (pointValue) {
      this.longitude = pointValue.point.lng;
      this.latitude = pointValue.point.lat;
      this.infoWindowShow = true;
    },
    getBaiduMapPoint: function () {
      var componentInstance5 = this;
      new this.BMap.Geocoder().getPoint(this.searchJingwei, function (latValue) {
        latValue && (componentInstance5.map.centerAndZoom(latValue, 15), componentInstance5.latitude = latValue.lat, componentInstance5.longitude = latValue.lng, componentInstance5.infoWindowShow = true);
      });
    },
    infoWindowClose: function () {
      this.latitude = "";
      this.longitude = "";
      this.infoWindowShow = false;
    },
    copyFn: function (valueAF) {
      var createElementValue = document.createElement("input");
      createElementValue.setAttribute("value", valueAF);
      document.body.appendChild(createElementValue);
      createElementValue.select();
      try {
        document.execCommand("copy") && (document.body.removeChild(createElementValue), this.$message.success(this.$t("device.CopySuccess")));
      } catch (localValue2) {
        this.$message.error(this.$t("device.CopyFailed"));
      }
    },
    RegisterPack: function (valueAG, valueAH) {
      this.$nextTick(function () {
        var textValue2 = "";
        textValue2 = valueAH == 1 ? this.editForm.getFieldValue("RegisterPack") : this.form.getFieldValue("RegisterPack");
        this.RegisterPackByte = this.Value2Bytes(textValue2);
      });
    },
    Value2Bytes: function (valueAJ) {
      for (var currentValue = valueAJ = (valueAJ = parseInt(valueAJ)).toString(16), itemCount4 = (currentValue + "").length; itemCount4 < 8; itemCount4 = currentValue.length) currentValue = "0" + currentValue;
      currentValue = "FF" + currentValue;
      currentValue += _auchCRCHiRecord.ToModbusCRC16(currentValue, true);
      for (var textValue3 = ""; currentValue.length >= 2;) {
        var substringValue = currentValue.substring(0, 2);
        currentValue = currentValue.substring(2, currentValue.length);
        textValue3 = textValue3 + substringValue + " ";
      }
      return textValue3;
    },
    getSupportDevice: function () {
      var componentInstance6 = this;
      monitorApi.supportDevice().then(function (response5) {
        componentInstance6.supportDeviceList = response5.data.list;
      });
    },
    getConfigurationModel: function () {
      this.configurationModel = [];
      var componentInstance7 = this;
      displayModelApi.displayModelList({
        DisplayType: 1
      }).then(function (response6) {
        var resultRecord3 = {};
        if (null != response6.data.list) {
          for (var numericValue17 = 0; numericValue17 < response6.data.list.length; numericValue17++) {
            resultRecord3.name = response6.data.list[numericValue17].name;
            resultRecord3.description = response6.data.list[numericValue17].description;
            resultRecord3.uuid = response6.data.list[numericValue17].displayUid;
            componentInstance7.configurationModel.push(resultRecord3);
            resultRecord3 = {};
          }
        }
      });
    },
    GetDisplayPage: function (valueAK) {
      var muidRecord = {
          muid: valueAK
        },
        componentInstance8 = this;
      displayModelApi.getDisplayModelLayerData(muidRecord).then(function (response7) {
        if (componentInstance8.displayPageList = [], response7.data.code == 0) {
          var layerValue = response7.data.layer;
          if (layerValue.length > 0) for (var numericValue18 = 0; numericValue18 < layerValue.length; numericValue18++) {
            var resultRecord4 = {};
            resultRecord4.label = layerValue[numericValue18].PageName;
            resultRecord4.value = layerValue[numericValue18].PageId;
            resultRecord4.pageType = layerValue[numericValue18].PageType;
            resultRecord4.pageModelUuid = layerValue[numericValue18].modelId;
            componentInstance8.displayPageList.push(resultRecord4);
          }
        }
      });
    },
    afterVisibleChange: function (valueAL) {
      valueAL || (this.edit = false);
    },
    validateIPAddress: function (valueAM, splitValue4, valueAN) {
      var literalValue = /^((2(5[0-5]|[0-4]\d))|[0-1]?\d{1,2})(\.((2(5[0-5]|[0-4]\d))|[0-1]?\d{1,2})){3}$/,
        derivedList6 = splitValue4.split(","),
        flagValue = true;
      if (derivedList6.length) {
        for (var numericValue19 = 0; numericValue19 < derivedList6.length; numericValue19++) literalValue.test(derivedList6[numericValue19]) == 0 && (flagValue = false);
      }
      if ("" == splitValue4) return valueAN(new Error(this.$t("status.inputIpAddress")));
      flagValue ? valueAN() : valueAN(new Error(this.$t("status.inputCorrectIpAddress")));
    },
    showDrawer: function (valueAP) {
      this.form.resetFields();
      this.finsTransport = "udp";
      this.finsPLCSeries = "Other";
      this.comliTransport = "serial";
      this.isDevice = "device" == valueAP;
      this.visible = true;
    },
    onClose: function () {
      this.visible = false;
    },
    addDeviceOrZone: function (event) {
      var componentInstance9 = this;
      event.preventDefault();
      var componentInstance10 = this;
      this.form.validateFields(function (valueAQ) {
        if (!valueAQ) {
          if (null == componentInstance9.selectNode || componentInstance9.selectNode.value.type == 1) return void componentInstance9.$message.error(componentInstance9.$t("monitor.SelectZoneTips"));
          var resultRecord5 = {};
          if (componentInstance9.isDevice) {
            if ((resultRecord5 = {
              type: 1,
              name: componentInstance9.form.getFieldValue("name"),
              longitude: componentInstance10.longitude.toString(),
              latitude: componentInstance10.latitude.toString(),
              timeout: parseInt(componentInstance9.form.getFieldValue("timeout")),
              interval: parseInt(componentInstance9.form.getFieldValue("interval")),
              failedTimes: parseInt(componentInstance9.form.getFieldValue("failedTimes")),
              muid: componentInstance9.form.getFieldValue("model"),
              configUid: componentInstance9.form.getFieldValue("configurationModel"),
              PageUUID: componentInstance9.form.getFieldValue("configurationPageUUID"),
              deviceType: parseInt(componentInstance9.form.getFieldValue("DeviceType")),
              description: componentInstance9.form.getFieldValue("description"),
              offlineClear: parseInt(componentInstance9.form.getFieldValue("offlineClear")),
              offlineDefaultValue: componentInstance9.form.getFieldValue("offlineDefaultValue")
            }).deviceType == 1) resultRecord5.extra = JSON.stringify({
              snmp: {
                ipaddress: componentInstance9.form.getFieldValue("agentIpaddress")
              }
            });else {
              if (resultRecord5.deviceType == 2) {
                if (void 0 !== componentInstance9.form.getFieldValue("RegisterPack") && (parseInt(componentInstance9.form.getFieldValue("RegisterPack")) <= 0 || parseInt(componentInstance9.form.getFieldValue("RegisterPack")) > 1000000)) return void componentInstance10.$message.error(componentInstance10.$t("device.DeviceAddIDError"));
                resultRecord5.extra = JSON.stringify({
                  modbus: {
                    IPAddress: componentInstance9.form.getFieldValue("IPAddress") ? componentInstance9.form.getFieldValue("IPAddress") : null,
                    Port: componentInstance9.form.getFieldValue("Port") ? componentInstance9.form.getFieldValue("Port") : null,
                    address: componentInstance9.form.getFieldValue("DeviceAddress"),
                    packTime: componentInstance9.form.getFieldValue("packTime") ? parseInt(componentInstance9.form.getFieldValue("packTime")) : 100,
                    RegisterPack: componentInstance9.form.getFieldValue("RegisterPack") ? parseInt(componentInstance9.form.getFieldValue("RegisterPack")) : -1
                  }
                });
              } else {
                if (resultRecord5.deviceType == 3) resultRecord5.extra = JSON.stringify({
                  OpcuaExtraData: {
                    endpoint: componentInstance9.form.getFieldValue("OPCUAEndPoint")
                  }
                });else {
                  if (resultRecord5.deviceType == 15) resultRecord5.extra = JSON.stringify({
                    SimS7: {
                      IpAddress: componentInstance9.form.getFieldValue("IPAddress"),
                      Slot: componentInstance9.form.getFieldValue("Slot"),
                      Rack: componentInstance9.form.getFieldValue("Rack"),
                      packTime: componentInstance9.form.getFieldValue("packTime") ? parseInt(componentInstance9.form.getFieldValue("packTime")) : 100
                    }
                  });else {
                    if (resultRecord5.deviceType == 25) {
                      var buildFinsConfigValue = componentInstance9.buildFinsConfig(componentInstance9.form);
                      if (!buildFinsConfigValue) return;
                      resultRecord5.timeout = buildFinsConfigValue.fins.timeoutMs;
                      resultRecord5.extra = JSON.stringify(buildFinsConfigValue);
                    } else {
                      if (resultRecord5.deviceType == 520) {
                        var buildEthernetIPConfigValue = componentInstance9.buildEthernetIPConfig(componentInstance9.form);
                        if (!buildEthernetIPConfigValue) return;
                        resultRecord5.timeout = buildEthernetIPConfigValue.ethernetip.timeoutMs;
                        resultRecord5.extra = JSON.stringify(buildEthernetIPConfigValue);
                      } else {
                        if (resultRecord5.deviceType == 530) {
                          var buildCOMLIConfigValue = componentInstance9.buildCOMLIConfig(componentInstance9.form);
                          if (!buildCOMLIConfigValue) return;
                          resultRecord5.timeout = buildCOMLIConfigValue.comli.timeoutMs;
                          resultRecord5.extra = JSON.stringify(buildCOMLIConfigValue);
                        } else {
                          if (resultRecord5.deviceType == 20) resultRecord5.extra = JSON.stringify({
                            Mqtt: {
                              ClientID: componentInstance9.form.getFieldValue("ClientID")
                            }
                          });else {
                            if (resultRecord5.deviceType == 30) resultRecord5.extra = JSON.stringify({
                              DLT645: {
                                IPAddress: componentInstance9.form.getFieldValue("IPAddress") ? componentInstance9.form.getFieldValue("IPAddress") : null,
                                Port: componentInstance9.form.getFieldValue("Port") ? componentInstance9.form.getFieldValue("Port") : null,
                                RegisterPack: componentInstance9.form.getFieldValue("RegisterPack") ? parseInt(componentInstance9.form.getFieldValue("RegisterPack")) : -1,
                                ConnectAddress: componentInstance9.form.getFieldValue("ConnectAddress"),
                                OperatorCode: componentInstance9.form.getFieldValue("OperatorCode"),
                                Password: componentInstance9.form.getFieldValue("Password"),
                                BeforeCode: componentInstance9.form.getFieldValue("BeforeCode"),
                                packTime: componentInstance9.form.getFieldValue("packTime") ? parseInt(componentInstance9.form.getFieldValue("packTime")) : 100
                              }
                            });else {
                              if (resultRecord5.deviceType == 40) resultRecord5.extra = JSON.stringify({
                                IEC104: {
                                  IPAddress: componentInstance9.form.getFieldValue("IPAddress") ? componentInstance9.form.getFieldValue("IPAddress") : "127.0.0.1",
                                  Port: componentInstance9.form.getFieldValue("Port") ? componentInstance9.form.getFieldValue("Port") : 2404,
                                  DeviceAddress: componentInstance9.form.getFieldValue("DeviceAddress") ? componentInstance9.form.getFieldValue("DeviceAddress") : 1
                                }
                              });else {
                                if (resultRecord5.deviceType == 350) resultRecord5.extra = JSON.stringify({
                                  IEC61850: {
                                    IPAddress: componentInstance9.form.getFieldValue("IEC61850EndPoint") ? componentInstance9.form.getFieldValue("IEC61850EndPoint") : "127.0.0.1",
                                    Port: componentInstance9.form.getFieldValue("IEC61850Port") ? componentInstance9.form.getFieldValue("IEC61850Port") : 102
                                  }
                                });else {
                                  if (resultRecord5.deviceType == 470) resultRecord5.extra = JSON.stringify({
                                    HJ212: {
                                      DeviceSN: componentInstance9.form.getFieldValue("HJ212DeviceSN") ? componentInstance9.form.getFieldValue("HJ212DeviceSN") : "",
                                      PW: componentInstance9.form.getFieldValue("HJ212PW") ? componentInstance9.form.getFieldValue("HJ212PW") : ""
                                    }
                                  });else {
                                    if (resultRecord5.deviceType == 531) resultRecord5.extra = JSON.stringify({
                                      SL651: {
                                        StationCode: componentInstance9.form.getFieldValue("SL651StationCode") ? componentInstance9.form.getFieldValue("SL651StationCode") : "",
                                        Password: componentInstance9.form.getFieldValue("SL651Password") ? componentInstance9.form.getFieldValue("SL651Password") : "",
                                        CenterAddr: componentInstance9.form.getFieldValue("SL651CenterAddr") ? componentInstance9.form.getFieldValue("SL651CenterAddr") : 1
                                      }
                                    });else {
                                      if (resultRecord5.deviceType == 490) resultRecord5.extra = JSON.stringify({
                                        CJT188: {
                                          IPAddress: componentInstance9.form.getFieldValue("IPAddress") ? componentInstance9.form.getFieldValue("IPAddress") : null,
                                          Port: componentInstance9.form.getFieldValue("Port") ? componentInstance9.form.getFieldValue("Port") : null,
                                          RegisterPack: componentInstance9.form.getFieldValue("RegisterPack") ? parseInt(componentInstance9.form.getFieldValue("RegisterPack")) : -1,
                                          ConnectAddress: componentInstance9.form.getFieldValue("ConnectAddress")
                                        }
                                      });else {
                                        if (resultRecord5.deviceType == 500) resultRecord5.extra = JSON.stringify({
                                          BACnet: {
                                            IPAddress: componentInstance9.form.getFieldValue("BACnetIPAddress") ? componentInstance9.form.getFieldValue("BACnetIPAddress") : "127.0.0.1",
                                            Port: componentInstance9.form.getFieldValue("BACnetPort") ? parseInt(componentInstance9.form.getFieldValue("BACnetPort")) : 48089
                                          }
                                        });else {
                                          if (resultRecord5.deviceType == 540) {
                                            if (!String(componentInstance9.form.getFieldValue("GBDeviceId") || "").trim()) return void componentInstance9.$message.error(componentInstance9.$t("SystemParams.GB28181Server.DeviceFromRegisterOnly"));
                                            resultRecord5.extra = componentInstance9.buildGB28181Extra(function (valueAR) {
                                              return componentInstance9.form.getFieldValue(valueAR);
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
          } else componentInstance9.isDevice == 0 && (resultRecord5 = {
            type: 0,
            name: componentInstance9.form.getFieldValue("name"),
            description: componentInstance9.form.getFieldValue("description"),
            configUid: componentInstance9.form.getFieldValue("configurationModel"),
            PageUUID: componentInstance9.form.getFieldValue("configurationPageUUID")
          });
          componentInstance9.$refs.deviceTree.checkIsEmpty() || null == componentInstance9.selectNode ? resultRecord5.pid = 0 : resultRecord5.pid = componentInstance9.selectNode.value.sid;
          componentInstance9.$message.loading({
            content: "Waiting...",
            loadingKey: textValue,
            duration: 0
          });
          monitorApi.monitorAdd(resultRecord5).then(function (response8) {
            response8.data.code == 0 ? (componentInstance10.$refs.deviceTree.getMonitorTree(), componentInstance10.getMonitorTree(), componentInstance10.visible = false, componentInstance10.$message.success(componentInstance10.$t("device.DeviceAddSuccess"))) : response8.data.code == 3001 ? componentInstance10.$message.error(componentInstance10.$t("device.DeviceExist")) : response8.data.code == 3003 ? componentInstance10.$message.error(componentInstance10.$t("device.DeviceAddressExist")) : componentInstance10.$message.error(componentInstance10.$t("device.DeviceAddFailed"));
            setTimeout(function () {
              componentInstance10.$message.destroy();
            }, 500);
          }).catch(function () {
            componentInstance10.$message.error(componentInstance10.$t("device.DeviceAddFailed"));
            setTimeout(function () {
              componentInstance10.$message.destroy();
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
    TestConnect: function (valueAS) {
      if (!this.isTesting) {
        var componentInstance11 = this,
          deviceTypeRecord = {
            deviceType: "add" == valueAS ? parseInt(this.form.getFieldValue("DeviceType")) : parseInt(this.editForm.getFieldValue("DeviceType"))
          };
        if ("add" == valueAS) {
          if (deviceTypeRecord.deviceType == 1) deviceTypeRecord.IP = this.form.getFieldValue("agentIpaddress") ? this.form.getFieldValue("agentIpaddress") : null;else {
            if (deviceTypeRecord.deviceType == 2) deviceTypeRecord.IP = this.form.getFieldValue("IPAddress") ? this.form.getFieldValue("IPAddress") : null;else {
              if (deviceTypeRecord.deviceType == 3) deviceTypeRecord.IP = this.form.getFieldValue("OPCUAEndPoint") ? this.form.getFieldValue("OPCUAEndPoint") : null;else {
                if (deviceTypeRecord.deviceType == 15) deviceTypeRecord.IP = this.form.getFieldValue("IPAddress") ? this.form.getFieldValue("IPAddress") : null;else {
                  if (deviceTypeRecord.deviceType == 25) {
                    var buildFinsConfigValue2 = this.buildFinsConfig(this.form);
                    if (!buildFinsConfigValue2) return;
                    deviceTypeRecord.IP = buildFinsConfigValue2.fins.ip;
                    deviceTypeRecord.extra = JSON.stringify(buildFinsConfigValue2);
                  } else {
                    if (deviceTypeRecord.deviceType == 520) {
                      var buildEthernetIPConfigValue2 = this.buildEthernetIPConfig(this.form);
                      if (!buildEthernetIPConfigValue2) return;
                      deviceTypeRecord.IP = buildEthernetIPConfigValue2.ethernetip.ip;
                      deviceTypeRecord.extra = JSON.stringify(buildEthernetIPConfigValue2);
                    } else {
                      if (deviceTypeRecord.deviceType == 530) {
                        var buildCOMLIConfigValue2 = this.buildCOMLIConfig(this.form);
                        if (!buildCOMLIConfigValue2) return;
                        deviceTypeRecord.IP = "tcp" === buildCOMLIConfigValue2.comli.transport ? buildCOMLIConfigValue2.comli.ip : buildCOMLIConfigValue2.comli.serialPort;
                        deviceTypeRecord.extra = JSON.stringify(buildCOMLIConfigValue2);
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
                    var buildFinsConfigValue3 = this.buildFinsConfig(this.editForm);
                    if (!buildFinsConfigValue3) return;
                    deviceTypeRecord.IP = buildFinsConfigValue3.fins.ip;
                    deviceTypeRecord.extra = JSON.stringify(buildFinsConfigValue3);
                  } else {
                    if (deviceTypeRecord.deviceType == 520) {
                      var buildEthernetIPConfigValue3 = this.buildEthernetIPConfig(this.editForm);
                      if (!buildEthernetIPConfigValue3) return;
                      deviceTypeRecord.IP = buildEthernetIPConfigValue3.ethernetip.ip;
                      deviceTypeRecord.extra = JSON.stringify(buildEthernetIPConfigValue3);
                    } else {
                      if (deviceTypeRecord.deviceType == 530) {
                        var buildCOMLIConfigValue3 = this.buildCOMLIConfig(this.editForm);
                        if (!buildCOMLIConfigValue3) return;
                        deviceTypeRecord.IP = "tcp" === buildCOMLIConfigValue3.comli.transport ? buildCOMLIConfigValue3.comli.ip : buildCOMLIConfigValue3.comli.serialPort;
                        deviceTypeRecord.extra = JSON.stringify(buildCOMLIConfigValue3);
                      } else deviceTypeRecord.deviceType == 30 || deviceTypeRecord.deviceType == 40 ? deviceTypeRecord.IP = this.editForm.getFieldValue("IPAddress") ? this.editForm.getFieldValue("IPAddress") : null : deviceTypeRecord.deviceType == 350 ? deviceTypeRecord.IP = this.editForm.getFieldValue("IEC61850EndPoint") ? this.editForm.getFieldValue("IEC61850EndPoint") : null : deviceTypeRecord.IP = null;
                    }
                  }
                }
              }
            }
          }
        }
        "" != deviceTypeRecord.IP && null != deviceTypeRecord.IP ? (this.isTesting = true, monitorApi.ping(deviceTypeRecord).then(function (response9) {
          response9.data.code == 0 ? componentInstance11.$message.success(componentInstance11.$t("device.DeviceOnline")) : componentInstance11.$message.error(componentInstance11.$t("device.DeviceOffline"));
          componentInstance11.isTesting = false;
        }).catch(function () {
          componentInstance11.isTesting = false;
          componentInstance11.$message.error(componentInstance11.$t("device.DeviceOffline"));
        })) : componentInstance11.$message.error(componentInstance11.$t("device.DeviceNotIp"));
      }
    },
    editDeviceOrZone: function (eventInfo) {
      var componentInstance12 = this;
      eventInfo.preventDefault();
      this.editForm.validateFields(function (valueAT) {
        if (!valueAT) {
          var resultRecord6 = {},
            localValue3 = componentInstance12;
          if (componentInstance12.isDevice) {
            if ((resultRecord6 = {
              uuid: componentInstance12.editUuid,
              editData: {
                type: 1,
                pid: componentInstance12.selectNodeSid,
                longitude: localValue3.longitude.toString(),
                latitude: localValue3.latitude.toString(),
                name: componentInstance12.editForm.getFieldValue("name"),
                muid: componentInstance12.editForm.getFieldValue("model"),
                configUid: componentInstance12.editForm.getFieldValue("configurationModel") || null,
                PageUUID: componentInstance12.editForm.getFieldValue("configurationPageUUID") || null,
                timeout: parseInt(componentInstance12.editForm.getFieldValue("timeout")),
                interval: parseInt(componentInstance12.editForm.getFieldValue("interval")),
                failedTimes: parseInt(componentInstance12.editForm.getFieldValue("failedTimes")),
                deviceType: parseInt(componentInstance12.editForm.getFieldValue("DeviceType")),
                description: componentInstance12.editForm.getFieldValue("description"),
                offlineClear: parseInt(componentInstance12.editForm.getFieldValue("offlineClear")),
                offlineDefaultValue: componentInstance12.editForm.getFieldValue("offlineDefaultValue")
              }
            }).editData.deviceType == 1) resultRecord6.editData.extra = JSON.stringify({
              snmp: {
                ipaddress: componentInstance12.editForm.getFieldValue("agentIpaddress")
              }
            });else {
              if (resultRecord6.editData.deviceType == 2) {
                if (void 0 !== componentInstance12.editForm.getFieldValue("RegisterPack") && (parseInt(componentInstance12.editForm.getFieldValue("RegisterPack")) <= 0 || parseInt(componentInstance12.editForm.getFieldValue("RegisterPack")) > 1000000)) return void localValue3.$message.error(localValue3.$t("device.DeviceAddIDError"));
                resultRecord6.editData.extra = JSON.stringify({
                  modbus: {
                    IPAddress: componentInstance12.editForm.getFieldValue("IPAddress") ? componentInstance12.editForm.getFieldValue("IPAddress") : null,
                    Port: componentInstance12.editForm.getFieldValue("Port") ? componentInstance12.editForm.getFieldValue("Port") : null,
                    address: componentInstance12.editForm.getFieldValue("DeviceAddress"),
                    packTime: componentInstance12.editForm.getFieldValue("packTime") ? parseInt(componentInstance12.editForm.getFieldValue("packTime")) : 100,
                    RegisterPack: componentInstance12.editForm.getFieldValue("RegisterPack") ? parseInt(componentInstance12.editForm.getFieldValue("RegisterPack")) : -1
                  }
                });
              } else {
                if (resultRecord6.editData.deviceType == 3) resultRecord6.editData.extra = JSON.stringify({
                  OpcuaExtraData: {
                    endpoint: componentInstance12.editForm.getFieldValue("OPCUAEndPoint")
                  }
                });else {
                  if (resultRecord6.editData.deviceType == 15) resultRecord6.editData.extra = JSON.stringify({
                    SimS7: {
                      IpAddress: componentInstance12.editForm.getFieldValue("IPAddress"),
                      Slot: componentInstance12.editForm.getFieldValue("Slot"),
                      Rack: componentInstance12.editForm.getFieldValue("Rack"),
                      packTime: componentInstance12.editForm.getFieldValue("packTime") ? parseInt(componentInstance12.editForm.getFieldValue("packTime")) : 100
                    }
                  });else {
                    if (resultRecord6.editData.deviceType == 25) {
                      var buildFinsConfigValue4 = componentInstance12.buildFinsConfig(componentInstance12.editForm);
                      if (!buildFinsConfigValue4) return;
                      resultRecord6.editData.timeout = buildFinsConfigValue4.fins.timeoutMs;
                      resultRecord6.editData.extra = JSON.stringify(buildFinsConfigValue4);
                    } else {
                      if (resultRecord6.editData.deviceType == 520) {
                        var buildEthernetIPConfigValue4 = componentInstance12.buildEthernetIPConfig(componentInstance12.editForm);
                        if (!buildEthernetIPConfigValue4) return;
                        resultRecord6.editData.timeout = buildEthernetIPConfigValue4.ethernetip.timeoutMs;
                        resultRecord6.editData.extra = JSON.stringify(buildEthernetIPConfigValue4);
                      } else {
                        if (resultRecord6.editData.deviceType == 530) {
                          var buildCOMLIConfigValue4 = componentInstance12.buildCOMLIConfig(componentInstance12.editForm);
                          if (!buildCOMLIConfigValue4) return;
                          resultRecord6.editData.timeout = buildCOMLIConfigValue4.comli.timeoutMs;
                          resultRecord6.editData.extra = JSON.stringify(buildCOMLIConfigValue4);
                        } else resultRecord6.editData.deviceType == 20 ? resultRecord6.editData.extra = JSON.stringify({
                          Mqtt: {
                            ClientID: componentInstance12.editForm.getFieldValue("ClientID")
                          }
                        }) : resultRecord6.editData.deviceType == 30 ? resultRecord6.editData.extra = JSON.stringify({
                          DLT645: {
                            IPAddress: componentInstance12.editForm.getFieldValue("IPAddress") ? componentInstance12.editForm.getFieldValue("IPAddress") : null,
                            Port: componentInstance12.editForm.getFieldValue("Port") ? componentInstance12.editForm.getFieldValue("Port") : null,
                            RegisterPack: componentInstance12.editForm.getFieldValue("RegisterPack") ? parseInt(componentInstance12.editForm.getFieldValue("RegisterPack")) : -1,
                            ConnectAddress: componentInstance12.editForm.getFieldValue("ConnectAddress"),
                            OperatorCode: componentInstance12.editForm.getFieldValue("OperatorCode"),
                            Password: componentInstance12.editForm.getFieldValue("Password"),
                            BeforeCode: componentInstance12.editForm.getFieldValue("BeforeCode"),
                            packTime: componentInstance12.editForm.getFieldValue("packTime") ? parseInt(componentInstance12.editForm.getFieldValue("packTime")) : 100
                          }
                        }) : resultRecord6.editData.deviceType == 40 ? resultRecord6.editData.extra = JSON.stringify({
                          IEC104: {
                            IPAddress: componentInstance12.editForm.getFieldValue("IPAddress") ? componentInstance12.editForm.getFieldValue("IPAddress") : null,
                            Port: componentInstance12.editForm.getFieldValue("Port") ? componentInstance12.editForm.getFieldValue("Port") : null,
                            DeviceAddress: componentInstance12.editForm.getFieldValue("DeviceAddress") ? componentInstance12.editForm.getFieldValue("DeviceAddress") : 1
                          }
                        }) : resultRecord6.editData.deviceType == 350 ? resultRecord6.editData.extra = JSON.stringify({
                          IEC61850: {
                            IPAddress: componentInstance12.editForm.getFieldValue("IEC61850EndPoint") ? componentInstance12.editForm.getFieldValue("IEC61850EndPoint") : "127.0.0.1",
                            Port: componentInstance12.editForm.getFieldValue("IEC61850Port") ? componentInstance12.editForm.getFieldValue("IEC61850Port") : 102
                          }
                        }) : resultRecord6.editData.deviceType == 470 ? resultRecord6.editData.extra = JSON.stringify({
                          HJ212: {
                            DeviceSN: componentInstance12.editForm.getFieldValue("HJ212DeviceSN") ? componentInstance12.editForm.getFieldValue("HJ212DeviceSN") : "",
                            PW: componentInstance12.editForm.getFieldValue("HJ212PW") ? componentInstance12.editForm.getFieldValue("HJ212PW") : ""
                          }
                        }) : resultRecord6.editData.deviceType == 531 ? resultRecord6.editData.extra = JSON.stringify({
                          SL651: {
                            StationCode: componentInstance12.editForm.getFieldValue("SL651StationCode") ? componentInstance12.editForm.getFieldValue("SL651StationCode") : "",
                            Password: componentInstance12.editForm.getFieldValue("SL651Password") ? componentInstance12.editForm.getFieldValue("SL651Password") : "",
                            CenterAddr: componentInstance12.editForm.getFieldValue("SL651CenterAddr") ? componentInstance12.editForm.getFieldValue("SL651CenterAddr") : 1
                          }
                        }) : resultRecord6.editData.deviceType == 490 ? resultRecord6.editData.extra = JSON.stringify({
                          CJT188: {
                            IPAddress: componentInstance12.editForm.getFieldValue("IPAddress") ? componentInstance12.editForm.getFieldValue("IPAddress") : null,
                            Port: componentInstance12.editForm.getFieldValue("Port") ? componentInstance12.editForm.getFieldValue("Port") : null,
                            RegisterPack: componentInstance12.editForm.getFieldValue("RegisterPack") ? parseInt(componentInstance12.editForm.getFieldValue("RegisterPack")) : -1,
                            ConnectAddress: componentInstance12.editForm.getFieldValue("ConnectAddress")
                          }
                        }) : resultRecord6.editData.deviceType == 500 ? resultRecord6.editData.extra = JSON.stringify({
                          BACnet: {
                            IPAddress: componentInstance12.editForm.getFieldValue("BACnetIPAddress") ? componentInstance12.editForm.getFieldValue("BACnetIPAddress") : "127.0.0.1",
                            Port: componentInstance12.editForm.getFieldValue("BACnetPort") ? parseInt(componentInstance12.editForm.getFieldValue("BACnetPort")) : 48089
                          }
                        }) : resultRecord6.editData.deviceType == 540 && (resultRecord6.editData.extra = componentInstance12.buildGB28181Extra(function (valueAU) {
                          return componentInstance12.editForm.getFieldValue(valueAU);
                        }));
                      }
                    }
                  }
                }
              }
            }
          } else resultRecord6 = {
            uuid: componentInstance12.editUuid,
            editData: {
              type: 0,
              name: componentInstance12.editForm.getFieldValue("name"),
              description: componentInstance12.editForm.getFieldValue("description"),
              configUid: componentInstance12.editForm.getFieldValue("configurationModel") || null,
              PageUUID: componentInstance12.editForm.getFieldValue("configurationPageUUID") || null
            }
          };
          componentInstance12.$message.loading({
            content: "Waiting...",
            loadingKey: textValue,
            duration: 0
          });
          monitorApi.monitorEdit(resultRecord6).then(function (response10) {
            localValue3.$message.destroy();
            response10.data.code == 0 ? (localValue3.$refs.deviceTree.getMonitorTree(), localValue3.getMonitorTree(), localValue3.visible = false, localValue3.$message.success(localValue3.$t("monitor.EditSuccess"))) : localValue3.$message.error(localValue3.$t("monitor.EditFailed"));
            setTimeout(function () {
              localValue3.$message.destroy();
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
      var componentInstance13 = this;
      this.modelList = [];
      var numericValue20 = Number(this.DeviceType),
        entityRecord = {
          type: numericValue20
        };
      (numericValue20 === 25 ? finsApi.getFinsModelList({}) : numericValue20 === 520 ? ethernetIpApi.getEthernetIPModelList({}) : numericValue20 === 530 ? comliApi.getCOMLIModelList({}) : numericValue20 === 531 ? sl651Api.getSL651ModelList({}) : snmpApi.snmpmodellist(entityRecord)).then(function (response11) {
        var resultRecord7 = {};
        if (null != response11.data.list) {
          for (var numericValue21 = 0; numericValue21 < response11.data.list.length; numericValue21++) {
            resultRecord7.uuid = response11.data.list[numericValue21].uuid;
            resultRecord7.modelName = response11.data.list[numericValue21].name;
            resultRecord7.modbusConnectType = response11.data.list[numericValue21].modbusConnectType;
            resultRecord7.DLT645ConnectType = response11.data.list[numericValue21].DLT645ConnectType;
            resultRecord7.CJT188ConnectType = response11.data.list[numericValue21].CJT188ConnectType;
            componentInstance13.modelList.push(resultRecord7);
            resultRecord7 = {};
          }
        }
      }).catch(function () {
        componentInstance13.modelList = [];
      });
    },
    goToEdit: function (recordItem) {
      if (this.editForm.resetFields(), this.editFinsTransport = "udp", this.editFinsPLCSeries = "Other", this.editComliTransport = "serial", this.editUuid = recordItem.uuid, this.editType = recordItem.type, this.editIsDevice = true, this.selectNodeKey = recordItem.uuid, this.selectNodeSid = recordItem.pid, "" != recordItem.configUid && this.GetDisplayPage(recordItem.configUid), recordItem.type == 1) {
        this.isDevice = true;
        var componentInstance14 = this;
        this.DeviceType = recordItem.deviceType;
        var resultRecord8 = {};
        try {
          resultRecord8 = JSON.parse(recordItem.extra);
        } catch (localValue4) {
          resultRecord8 = {};
        }
        resultRecord8 && "object" === typeofValue(resultRecord8) && !Array.isArray(resultRecord8) || (resultRecord8 = {});
        componentInstance14.longitude = recordItem.longitude;
        componentInstance14.latitude = recordItem.latitude;
        this.getModelList();
        this.$message.loading(this.$t("monitor.loading"), 0.5);
        setTimeout(function () {
          if (componentInstance14.editForm.setFieldsValue({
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
          }), recordItem.deviceType == 1) componentInstance14.editForm.setFieldsValue({
            agentIpaddress: resultRecord8.snmp.ipaddress
          });else {
            if (recordItem.deviceType == 2) {
              componentInstance14.editForm.setFieldsValue({
                DeviceAddress: resultRecord8.modbus.address,
                packTime: resultRecord8.modbus.packTime ? resultRecord8.modbus.packTime : 100
              });
              void 0 !== resultRecord8.modbus.RegisterPack && -1 != resultRecord8.modbus.RegisterPack ? (componentInstance14.modbusConnectType = "TCPServer", componentInstance14.$nextTick(function () {
                componentInstance14.RegisterPackByte = componentInstance14.Value2Bytes(resultRecord8.modbus.RegisterPack);
                componentInstance14.editForm.setFieldsValue({
                  RegisterPack: resultRecord8.modbus.RegisterPack
                });
              })) : null != resultRecord8.modbus.IPAddress && null != resultRecord8.modbus.Port ? (componentInstance14.modbusConnectType = "TCPClient", componentInstance14.$nextTick(function () {
                componentInstance14.editForm.setFieldsValue({
                  IPAddress: resultRecord8.modbus.IPAddress,
                  Port: resultRecord8.modbus.Port
                });
              })) : componentInstance14.modbusConnectType = "";
            } else {
              if (recordItem.deviceType == 3) componentInstance14.editForm.setFieldsValue({
                OPCUAEndPoint: resultRecord8.OpcuaExtraData.endpoint
              });else {
                if (recordItem.deviceType == 5) componentInstance14.editForm.setFieldsValue({
                  DeviceFlag: recordItem.uuid
                });else {
                  if (recordItem.deviceType == 15) componentInstance14.editForm.setFieldsValue({
                    IPAddress: resultRecord8.SimS7.IpAddress,
                    Slot: resultRecord8.SimS7.Slot,
                    Rack: resultRecord8.SimS7.Rack,
                    packTime: resultRecord8.SimS7.packTime ? resultRecord8.SimS7.packTime : 100
                  });else {
                    if (recordItem.deviceType == 25) {
                      var selectedValue8 = resultRecord8.fins && "object" === typeofValue(resultRecord8.fins) && !Array.isArray(resultRecord8.fins) ? resultRecord8.fins : {};
                      componentInstance14.editFinsTransport = "tcp" === String(selectedValue8.transport || "").trim().toLowerCase() ? "tcp" : "udp";
                      componentInstance14.editFinsPLCSeries = "CP1" === String(selectedValue8.plcSeries || "").trim().toUpperCase() ? "CP1" : "Other";
                      var selectedValue9 = "CP1" === componentInstance14.editFinsPLCSeries ? 499 : 999,
                        selectedValue10 = "CP1" === componentInstance14.editFinsPLCSeries ? 496 : 996,
                        finsTransportRecord = {
                          FinsTransport: componentInstance14.editFinsTransport,
                          FinsIP: String(selectedValue8.ip || "").trim(),
                          FinsPort: componentInstance14.finsIntegerOrDefault(selectedValue8.port, 9600, 1, 65535),
                          FinsTimeout: componentInstance14.finsIntegerOrDefault(selectedValue8.timeoutMs, 1000, 100, 60000),
                          FinsRetry: componentInstance14.finsIntegerOrDefault(selectedValue8.retry, 2, 0, 10),
                          FinsPLCSeries: componentInstance14.editFinsPLCSeries,
                          FinsMaxReadWords: componentInstance14.finsIntegerOrDefault(selectedValue8.maxReadWords, selectedValue9, 1, selectedValue9),
                          FinsMaxWriteWords: componentInstance14.finsIntegerOrDefault(selectedValue8.maxWriteWords, selectedValue10, 1, selectedValue10)
                        };
                      componentInstance14.$nextTick(function () {
                        return componentInstance14.editForm.setFieldsValue(finsTransportRecord);
                      });
                    } else {
                      if (recordItem.deviceType == 520) {
                        var selectedValue11 = resultRecord8.ethernetip && "object" === typeofValue(resultRecord8.ethernetip) ? resultRecord8.ethernetip : {};
                        componentInstance14.$nextTick(function () {
                          return componentInstance14.editForm.setFieldsValue({
                            EthernetIPIP: String(selectedValue11.ip || "").trim(),
                            EthernetIPPort: componentInstance14.finsIntegerOrDefault(selectedValue11.port, 44818, 1, 65535),
                            EthernetIPSlot: componentInstance14.finsIntegerOrDefault(selectedValue11.slot, 0, 0, 255),
                            EthernetIPTimeout: componentInstance14.finsIntegerOrDefault(selectedValue11.timeoutMs, 1000, 100, 60000)
                          });
                        });
                      } else {
                        if (recordItem.deviceType == 530) {
                          var selectedValue12 = resultRecord8.comli && "object" === typeofValue(resultRecord8.comli) ? resultRecord8.comli : {};
                          componentInstance14.editComliTransport = "tcp" === String(selectedValue12.transport || "").toLowerCase() ? "tcp" : "serial";
                          componentInstance14.$nextTick(function () {
                            return componentInstance14.editForm.setFieldsValue({
                              COMLITransport: componentInstance14.editComliTransport,
                              COMLIStation: componentInstance14.finsIntegerOrDefault(selectedValue12.station, 1, 1, 247),
                              COMLIIP: String(selectedValue12.ip || "").trim(),
                              COMLIPort: componentInstance14.finsIntegerOrDefault(selectedValue12.port, 5000, 1, 65535),
                              COMLISerialPort: String(selectedValue12.serialPort || "").trim(),
                              COMLIBaudRate: componentInstance14.finsIntegerOrDefault(selectedValue12.baudRate, 9600, 300, 4000000),
                              COMLIDataBits: 8,
                              COMLIParity: ["none", "odd", "even"].includes(selectedValue12.parity) ? selectedValue12.parity : "odd",
                              COMLIStopBits: ["1", "1.5", "2"].includes(String(selectedValue12.stopBits)) ? String(selectedValue12.stopBits) : "1",
                              COMLITimeout: componentInstance14.finsIntegerOrDefault(selectedValue12.timeoutMs, 1000, 100, 60000),
                              COMLIRetry: componentInstance14.finsIntegerOrDefault(selectedValue12.retry, 2, 0, 10),
                              COMLICommandInterval: componentInstance14.finsIntegerOrDefault(selectedValue12.commandIntervalMs, 0, 0, 60000),
                              COMLIProbeArea: componentInstance14.finsIntegerOrDefault(selectedValue12.probeArea, 0, 0, 1),
                              COMLIProbeAddress: componentInstance14.finsIntegerOrDefault(selectedValue12.probeAddress, 0, 0, "1" === String(selectedValue12.probeArea) ? 3071 : 16383)
                            });
                          });
                        } else {
                          if (recordItem.deviceType == 20) componentInstance14.editForm.setFieldsValue({
                            ClientID: resultRecord8.Mqtt.ClientID
                          });else {
                            if (recordItem.deviceType == 30) {
                              componentInstance14.editForm.setFieldsValue({
                                ConnectAddress: resultRecord8.DLT645.ConnectAddress,
                                OperatorCode: resultRecord8.DLT645.OperatorCode,
                                Password: resultRecord8.DLT645.Password,
                                BeforeCode: resultRecord8.DLT645.BeforeCode,
                                packTime: resultRecord8.DLT645.packTime ? resultRecord8.DLT645.packTime : 100
                              });
                              void 0 !== resultRecord8.DLT645.RegisterPack && -1 != resultRecord8.DLT645.RegisterPack ? (componentInstance14.DLT645ConnectType = "TCPServer", componentInstance14.$nextTick(function () {
                                componentInstance14.RegisterPackByte = componentInstance14.Value2Bytes(resultRecord8.DLT645.RegisterPack);
                                componentInstance14.editForm.setFieldsValue({
                                  RegisterPack: resultRecord8.DLT645.RegisterPack
                                });
                              })) : null != resultRecord8.DLT645.IPAddress && null != resultRecord8.DLT645.Port ? (componentInstance14.DLT645ConnectType = "TCPClient", componentInstance14.$nextTick(function () {
                                componentInstance14.editForm.setFieldsValue({
                                  IPAddress: resultRecord8.DLT645.IPAddress,
                                  Port: resultRecord8.DLT645.Port
                                });
                              })) : componentInstance14.DLT645ConnectType = "";
                            } else {
                              if (recordItem.deviceType == 40) componentInstance14.editForm.setFieldsValue({
                                IPAddress: resultRecord8.IEC104.IPAddress,
                                Port: resultRecord8.IEC104.Port,
                                DeviceAddress: resultRecord8.IEC104.DeviceAddress
                              });else {
                                if (recordItem.deviceType == 350) componentInstance14.editForm.setFieldsValue({
                                  IEC61850EndPoint: resultRecord8.IEC61850.IPAddress,
                                  IEC61850Port: resultRecord8.IEC61850.Port
                                });else {
                                  if (recordItem.deviceType == 470) componentInstance14.editForm.setFieldsValue({
                                    HJ212DeviceSN: resultRecord8.HJ212.DeviceSN,
                                    HJ212PW: resultRecord8.HJ212.PW
                                  });else {
                                    if (recordItem.deviceType == 531) componentInstance14.editForm.setFieldsValue({
                                      SL651StationCode: resultRecord8.SL651 ? resultRecord8.SL651.StationCode : "",
                                      SL651Password: resultRecord8.SL651 ? resultRecord8.SL651.Password : "",
                                      SL651CenterAddr: resultRecord8.SL651 && resultRecord8.SL651.CenterAddr ? resultRecord8.SL651.CenterAddr : 1
                                    });else {
                                      if (recordItem.deviceType == 490) {
                                        componentInstance14.editForm.setFieldsValue({
                                          ConnectAddress: resultRecord8.CJT188.ConnectAddress
                                        });
                                        void 0 !== resultRecord8.CJT188.RegisterPack && -1 != resultRecord8.CJT188.RegisterPack ? (componentInstance14.CJT188ConnectType = "TCPServer", componentInstance14.$nextTick(function () {
                                          componentInstance14.RegisterPackByte = componentInstance14.Value2Bytes(resultRecord8.CJT188.RegisterPack);
                                          componentInstance14.editForm.setFieldsValue({
                                            RegisterPack: resultRecord8.CJT188.RegisterPack
                                          });
                                        })) : null != resultRecord8.CJT188.IPAddress && null != resultRecord8.CJT188.Port ? (componentInstance14.CJT188ConnectType = "TCPClient", componentInstance14.$nextTick(function () {
                                          componentInstance14.editForm.setFieldsValue({
                                            IPAddress: resultRecord8.CJT188.IPAddress,
                                            Port: resultRecord8.CJT188.Port
                                          });
                                        })) : componentInstance14.CJT188ConnectType = "";
                                      } else {
                                        if (recordItem.deviceType == 500) componentInstance14.editForm.setFieldsValue({
                                          BACnetIPAddress: resultRecord8.BACnet.IPAddress,
                                          BACnetPort: resultRecord8.BACnet.Port
                                        });else {
                                          if (recordItem.deviceType == 540) {
                                            var selectedValue13 = resultRecord8.gb28181 || {};
                                            componentInstance14.editForm.setFieldsValue({
                                              GBDeviceId: selectedValue13.deviceId || "",
                                              GBChannelId: selectedValue13.channelId || ""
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
        var componentInstance15 = this;
        this.$message.loading(this.$t("monitor.loading"), 0.5);
        setTimeout(function () {
          componentInstance15.editForm.setFieldsValue({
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
    changeDeviceType: function (valueAV) {
      var componentInstance16 = this;
      this.DeviceType = valueAV;
      valueAV == 25 && (this.finsTransport = "udp", this.finsPLCSeries = "Other", this.$nextTick(function () {
        return componentInstance16.form.setFieldsValue({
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
      valueAV == 520 && this.$nextTick(function () {
        return componentInstance16.form.setFieldsValue({
          EthernetIPIP: "",
          EthernetIPPort: 44818,
          EthernetIPSlot: 0,
          EthernetIPTimeout: 1000
        });
      });
      valueAV == 530 && (this.comliTransport = "serial", this.$nextTick(function () {
        return componentInstance16.form.setFieldsValue({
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
    changeModelType: function (valueAW) {
      for (var numericValue22 = 0; numericValue22 < this.modelList.length; numericValue22++) if (this.modelList[numericValue22].uuid == valueAW) return this.modbusConnectType = this.modelList[numericValue22].modbusConnectType, this.DLT645ConnectType = this.modelList[numericValue22].DLT645ConnectType, void (this.CJT188ConnectType = this.modelList[numericValue22].CJT188ConnectType);
      this.CJT188ConnectType = "";
      this.DLT645ConnectType = "";
      this.modbusConnectType = "";
    },
    deleteRecord: function (valueAX, valueAY) {
      if (valueAY != 1 && this.$refs.deviceTree.checkZoneHavedDevice(valueAX)) return void this.$message.error(this.$t("monitor.ZoneHavedDevice"));
      var uuidRecord2 = {
          uuid: valueAX
        },
        componentInstance17 = this;
      this.$message.loading({
        content: "Waiting...",
        loadingKey: textValue,
        duration: 0
      });
      monitorApi.monitorDel(uuidRecord2).then(function (response12) {
        componentInstance17.$message.destroy();
        response12.data.code == 0 ? (componentInstance17.$message.success(componentInstance17.$t("dataModel.deleteSuccess")), componentInstance17.tableDataSource = componentInstance17.tableDataSource.filter(function (item5) {
          return item5.key !== valueAX;
        }), componentInstance17.selectedRows = componentInstance17.selectedRows.filter(function (item6) {
          return item6.key !== valueAX;
        }), componentInstance17.$refs.deviceTree.getMonitorTree(), componentInstance17.editUuid === valueAX && componentInstance17.backZoneList()) : componentInstance17.$message.error(componentInstance17.$t("dataModel.deleteFailed"));
      }).catch(function () {
        componentInstance17.$message.destroy();
        componentInstance17.$message.error(componentInstance17.$t("dataModel.deleteFailed"));
      });
    },
    backZoneList: function () {
      this.editIsDevice = false;
      this.editUuid = "";
    },
    updateTable: function (valueAZ) {
      this.tableDataSource = valueAZ;
    },
    SetDeviceEnable: function (valueBA, valueBB, valueBC, valueBD) {
      var componentInstance18 = this,
        uuidRecord3 = {
          uuid: valueBB,
          editData: {
            IsEnable: valueBA ? 1 : 0,
            name: valueBD,
            deviceType: valueBC
          }
        };
      this.$message.loading({
        content: "Waiting...",
        loadingKey: textValue,
        duration: 0
      });
      monitorApi.setDeviceStartOrStop(uuidRecord3).then(function (response13) {
        componentInstance18.$message.destroy();
        response13.data.code == 0 ? (componentInstance18.$refs.deviceTree.getMonitorTree(), componentInstance18.visible = false, componentInstance18.$message.success(componentInstance18.$t("monitor.EditSuccess"))) : componentInstance18.$message.error(componentInstance18.$t("monitor.EditFailed"));
        setTimeout(function () {
          componentInstance18.$message.destroy();
        }, 1000);
      });
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-a708ab88.css */
.tree-node-selected {
  background: #13c2c2;
  color: #fff;
}
.tree-title {
  font-size: 14px;
  display: inline-block;
  text-decoration: none;
  vertical-align: middle;
  white-space: nowrap;
  padding: 0 2px;
  margin: 4px 0;
  height: 26px;
  line-height: 26px;
  font-family: Helvetica Neue, Helvetica, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Arial, sans-serif;
}
.textbox {
  border: 1px solid #d9d9d9;
}
.TreeBox::-webkit-scrollbar {
  width: 4px;
  height: 4px;
}
.TreeBox::-webkit-scrollbar-thumb {
  border-radius: 10px;
  background-color: skyblue;
  background-image: -webkit-linear-gradient(
    45deg,
    rgba(255, 255, 255, 0.2) 25%,
    transparent 0,
    transparent 50%,
    rgba(255, 255, 255, 0.2) 0,
    rgba(255, 255, 255, 0.2) 75%,
    transparent 0,
    transparent
  );
}
.f-row {
  display: block;
}
.TreeBox::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.2);
  box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.2);
  background: #ededed;
  border-radius: 10px;
}
#allmap {
  height: 450px;
  width: 100%;
  margin: 10px 0;
}
.ant-table-selection-column {
  min-width: 33px;
  max-width: 33px;
  width: 3%;
}
.ant-table-selection-column .ant-checkbox-wrapper {
  padding-left: 8px;
}
#components-layout-demo-side .logo {
  height: 32px;
  background: rgba(255, 255, 255, 0.2);
  margin: 16px;
}
.ant-card-body {
  padding: 10px;
}
.search {
  margin-bottom: 54px;
}
.fold {
  width: calc(100% - 216px);
  display: inline-block;
}
.operator {
  margin-bottom: 18px;
}
.spin-content {
  border: 1px solid #91d5ff;
  background-color: #e6f7ff;
  padding: 30px;
}
@media screen and(max-width: 900px) {
  .fold {
    width: 100%;
  }
}
.ant-form-item,
.ant-row .ant-form-item {
  margin-bottom: 5px;
}
.ant-table-thead > tr > th {
  padding: 10px 10px;
  overflow-wrap: break-word;
}
.ant-table-tbody > tr > td {
  padding: 7px 5px;
  overflow-wrap: break-word;
}
.ant-table-thead > tr > th {
  color: #909399;
  font-weight: 500;
  text-align: left;
  -webkit-transition: background 0.3s ease;
  transition: background 0.3s ease;
}
</style>
