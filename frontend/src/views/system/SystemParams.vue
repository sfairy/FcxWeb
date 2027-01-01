<template>

<a-card>
  <a-spin :spinning="messageShowLoad">
    <a-tabs default-active-key="0" @change="callback">
      <a-tab-pane key="0">
        <template #tab><span style="font-size: 20px" >
          <icon-font type="icon-shijian-copy">
          </icon-font>
          {{ $t('SystemParams.SystemTime.title') }}</span></template>
          <a-form style="padding: 10px" layout="vertical">
            <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.SystemTime.TimeZone')">
              <a-select v-model:value="time.timeZone">
                <a-select-option value="Etc/UTC">
                  Etc/UTC</a-select-option>
                  <a-select-option value="Asia/Shanghai">
                    Asia/Shanghai</a-select-option>
                    <a-select-option value="Asia/Tokyo">
                      Asia/Tokyo</a-select-option>
                      <a-select-option value="Asia/Kolkata">
                        Asia/Kolkata</a-select-option>
                        <a-select-option value="Asia/Dubai">
                          Asia/Dubai</a-select-option>
                          <a-select-option value="Asia/Singapore">
                            Asia/Singapore</a-select-option>
                            <a-select-option value="Asia/Bangkok">
                              Asia/Bangkok</a-select-option>
                              <a-select-option value="Europe/London">
                                Europe/London</a-select-option>
                                <a-select-option value="Europe/Paris">
                                  Europe/Paris</a-select-option>
                                  <a-select-option value="Europe/Berlin">
                                    Europe/Berlin</a-select-option>
                                    <a-select-option value="Europe/Moscow">
                                      Europe/Moscow</a-select-option>
                                      <a-select-option value="America/New_York">
                                        America/New_York</a-select-option>
                                        <a-select-option value="America/Chicago">
                                          America/Chicago</a-select-option>
                                          <a-select-option value="America/Denver">
                                            America/Denver</a-select-option>
                                            <a-select-option value="America/Los_Angeles">
                                              America/Los_Angeles</a-select-option>
                                              <a-select-option value="America/Caracas">
                                                America/Caracas</a-select-option>
                                                <a-select-option value="America/Argentina/Buenos_Aires">
                                                  America/Argentina/Buenos_Aires</a-select-option>
                                                  <a-select-option value="Pacific/Auckland">
                                                    Pacific/Auckland</a-select-option>
                                                    <a-select-option value="Pacific/Fiji">
                                                      Pacific/Fiji</a-select-option>
                                                      <a-select-option value="Australia/Sydney">
                                                        Australia/Sydney</a-select-option>
                                                        <a-select-option value="Atlantic/South_Georgia">
                                                          Atlantic/South_Georgia</a-select-option>
                                                          <a-select-option value="Atlantic/Azores">
                                                            Atlantic/Azores</a-select-option>
                                                            <a-select-option value="Africa/Cairo">
                                                              Africa/Cairo</a-select-option>
                                                              <a-select-option value="Africa/Johannesburg">
                                                                Africa/Johannesburg</a-select-option>
                                                                <a-select-option value="Asia/Seoul">
                                                                  Asia/Seoul</a-select-option>
                                                                  <a-select-option value="Asia/Hong_Kong">
                                                                    Asia/Hong_Kong</a-select-option>
                                                                    <a-select-option value="Asia/Manila">
                                                                      Asia/Manila</a-select-option>
                                                                      <a-select-option value="Asia/Jakarta">
                                                                        Asia/Jakarta</a-select-option>
                                                                        <a-select-option value="Asia/Tehran">
                                                                          Asia/Tehran</a-select-option>
                                                                          <a-select-option value="Asia/Baghdad">
                                                                            Asia/Baghdad</a-select-option>
                                                                            <a-select-option value="Asia/Riyadh">
                                                                              Asia/Riyadh</a-select-option>
                                                                              <a-select-option value="Europe/Istanbul">
                                                                                Europe/Istanbul</a-select-option>
                                                                                <a-select-option value="Europe/Madrid">
                                                                                  Europe/Madrid</a-select-option>
                                                                                  <a-select-option value="Europe/Rome">
                                                                                    Europe/Rome</a-select-option>
                                                                                    <a-select-option value="Europe/Amsterdam">
                                                                                      Europe/Amsterdam</a-select-option>
                                                                                      <a-select-option value="Europe/Brussels">
                                                                                        Europe/Brussels</a-select-option>
                                                                                        <a-select-option value="Europe/Zurich">
                                                                                          Europe/Zurich</a-select-option>
                                                                                          <a-select-option value="America/Toronto">
                                                                                            America/Toronto</a-select-option>
                                                                                            <a-select-option value="America/Vancouver">
                                                                                              America/Vancouver</a-select-option>
                                                                                              <a-select-option value="America/Mexico_City">
                                                                                                America/Mexico_City</a-select-option>
                                                                                                <a-select-option value="America/Sao_Paulo">
                                                                                                  America/Sao_Paulo</a-select-option>
                                                                                                  <a-select-option value="America/Bogota">
                                                                                                    America/Bogota</a-select-option>
                                                                                                    <a-select-option value="America/Lima">
                                                                                                      America/Lima</a-select-option>
                                                                                                      <a-select-option value="America/Santiago">
                                                                                                        America/Santiago</a-select-option>
                                                                                                        <a-select-option value="Pacific/Honolulu">
                                                                                                          Pacific/Honolulu</a-select-option>
                                                                                                          <a-select-option value="Pacific/Guam">
                                                                                                            Pacific/Guam</a-select-option>
                                                                                                            <a-select-option value="Pacific/Port_Moresby">
                                                                                                              Pacific/Port_Moresby</a-select-option>
                                                                                                              <a-select-option value="Pacific/Tongatapu">
                                                                                                                Pacific/Tongatapu</a-select-option>
                                                                                                                <a-select-option value="Antarctica/South_Pole">
                                                                                                                  Antarctica/South_Pole</a-select-option>
                                                                                                                  <a-select-option value="Antarctica/McMurdo">
                                                                                                                    Antarctica/McMurdo</a-select-option>
                                                                                                                  </a-select>
                                                                                                                </a-form-item>
                                                                                                                <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.SystemTime.DeviceTime')">
                                                                                                                  <a-input disabled="disabled" v-model:value="time.deviceTime">
                                                                                                                  </a-input>
                                                                                                                </a-form-item>
                                                                                                                <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.SystemTime.CheckType')">
                                                                                                                  <a-switch :checked-children="$t('SystemParams.SystemTime.CheckNTP')" :un-checked-children="$t('SystemParams.SystemTime.CheckHandle')" v-model:checked="time.timeCheckType">
                                                                                                                  </a-switch>
                                                                                                                </a-form-item>
                                                                                                                <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.SystemTime.NtpServer')">
                                                                                                                  <a-input v-model:value="time.timeNTPServer">
                                                                                                                  </a-input>
                                                                                                                </a-form-item>
                                                                                                                <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.SystemTime.NtpPort')">
                                                                                                                  <a-input v-model:value="time.timeNTPPort">
                                                                                                                  </a-input>
                                                                                                                </a-form-item>
                                                                                                                <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.SystemTime.SetTime')">
                                                                                                                  <a-row :gutter="24">
                                                                                                                    <a-col :span="18">
                                                                                                                      <a-date-picker style="width: 100%" show-time="" :defaultValue="moment()" valueFormat="YYYY-MM-DD HH:mm:ss" format="YYYY-MM-DD HH:mm:ss" v-model:value="time.setDeviceTime">
                                                                                                                      </a-date-picker>
                                                                                                                    </a-col>
                                                                                                                    <a-col :span="4">
                                                                                                                      <a-button @click="SyncLocal">
                                                                                                                        {{ $t('SystemParams.SystemTime.SyncLocal') }}</a-button>
                                                                                                                      </a-col>
                                                                                                                    </a-row>
                                                                                                                  </a-form-item>
                                                                                                                  <a-form-item :label-col="{span:4}" :wrapper-col="{span:7}" label="    ">
                                                                                                                    <a-button type="primary" @click="SaveSysTime">
                                                                                                                      {{ $t('SystemParams.SystemTime.SaveTime') }}</a-button>
                                                                                                                      <a-button style="margin-left: 8px" type="default" @click="TestNtpServer">
                                                                                                                        {{ $t('SystemParams.SystemTime.TestNtp') }}</a-button>
                                                                                                                      </a-form-item>
                                                                                                                    </a-form>
                                                                                                                  </a-tab-pane>
                                                                                                                  <a-tab-pane key="1">
                                                                                                                    <template #tab><span style="font-size: 20px" >
                                                                                                                      <icon-font type="icon-xitongshezhi">
                                                                                                                      </icon-font>
                                                                                                                      {{ $t('SystemParams.System.title') }}</span></template>
                                                                                                                      <a-form style="padding: 10px" layout="vertical">
                                                                                                                        <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.System.WebSocketPort')">
                                                                                                                          <a-input v-model:value="WSPort">
                                                                                                                          </a-input>
                                                                                                                        </a-form-item>
                                                                                                                        <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.System.HttpPort')">
                                                                                                                          <a-input v-model:value="HTTPPort">
                                                                                                                          </a-input>
                                                                                                                        </a-form-item>
                                                                                                                        <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.System.HttpsEnable')">
                                                                                                                          <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model:checked="HTTPSEnable">
                                                                                                                          </a-switch>
                                                                                                                        </a-form-item>
                                                                                                                        <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.System.HttpsPort')">
                                                                                                                          <a-input v-model:value="HTTPS_Port">
                                                                                                                          </a-input>
                                                                                                                        </a-form-item>
                                                                                                                        <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.System.HttpsCert')">
                                                                                                                          <a-input v-model:value="HttpsCert">
                                                                                                                          </a-input>
                                                                                                                        </a-form-item>
                                                                                                                        <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.System.HttpsKey')">
                                                                                                                          <a-input v-model:value="HttpsKey">
                                                                                                                          </a-input>
                                                                                                                        </a-form-item>
                                                                                                                        <a-form-item :label-col="{span:4}" :wrapper-col="{span:7}" label="    ">
                                                                                                                          <a-button type="primary" @click="SaveSystemWeb">
                                                                                                                            {{ $t('AlarmTips.Save') }}</a-button>
                                                                                                                            <a-button style="margin-left: 8px" type="default" @click="RebootSystemFunc">
                                                                                                                              {{ $t('NetWork.SystemNetwork.Reboot') }}</a-button>
                                                                                                                            </a-form-item>
                                                                                                                          </a-form>
                                                                                                                        </a-tab-pane>
                                                                                                                        <a-tab-pane key="2">
                                                                                                                          <template #tab><span style="font-size: 20px" >
                                                                                                                            <icon-font type="icon-mqttx">
                                                                                                                            </icon-font>
                                                                                                                            {{ $t('SystemParams.Mqtt.title') }}</span></template>
                                                                                                                            <a-form style="padding: 10px" layout="vertical">
                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Mqtt.mqttCloudPlat')">
                                                                                                                                <a-input :disabled="true" :value="$t('SystemParams.Mqtt.supportedBrokerOnly')">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Mqtt.mqttEnable')">
                                                                                                                                <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model:checked="mqtt.isEnable">
                                                                                                                                </a-switch>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Mqtt.BrokerHost')">
                                                                                                                                <a-input v-model:value="mqtt.BrokerHost">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Mqtt.BrokerPort')">
                                                                                                                                <a-input v-model:value="mqtt.BrokerPort">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Mqtt.BrokerUser')">
                                                                                                                                <a-input v-model:value="mqtt.UserName">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Mqtt.BrokerPassword')">
                                                                                                                                <a-input v-model:value="mqtt.PassWord">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Mqtt.BrokerClientID')">
                                                                                                                                <a-input v-model:value="mqtt.ClientID">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Mqtt.ttsEnable')">
                                                                                                                                <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model:checked="mqtt.TLS">
                                                                                                                                </a-switch>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Mqtt.SubscribeTopic')">
                                                                                                                                <a-input v-model:value="mqtt.SubscribeTopic">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Mqtt.PublishTopic')">
                                                                                                                                <a-input v-model:value="mqtt.PublishTopic">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :label-col="{span:4}" :wrapper-col="{span:7}" label="    ">
                                                                                                                                <a-button type="primary" @click="SaveSystemMqtt">
                                                                                                                                  {{ $t('AlarmTips.Save') }}</a-button>
                                                                                                                                  <a-button style="margin-left: 8px" type="default" @click="RebootSystemFunc">
                                                                                                                                    {{ $t('NetWork.SystemNetwork.Reboot') }}</a-button>
                                                                                                                                  </a-form-item>
                                                                                                                                </a-form>
                                                                                                                              </a-tab-pane>
                                                                                                                              <a-tab-pane key="3">
                                                                                                                                <template #tab><span style="font-size: 20px" >
                                                                                                                                  <icon-font type="icon-DTUkongzhiqi">
                                                                                                                                  </icon-font>
                                                                                                                                  {{ $t('SystemParams.Modbus.title') }}</span></template>
                                                                                                                                  <a-form style="padding: 10px" layout="vertical">
                                                                                                                                    <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Modbus.DTUPort')">
                                                                                                                                      <a-input v-model:value="modbus.port">
                                                                                                                                      </a-input>
                                                                                                                                    </a-form-item>
                                                                                                                                    <a-form-item :label-col="{span:4}" :wrapper-col="{span:7}" label="    ">
                                                                                                                                      <a-button type="primary" @click="SaveSystemModbus">
                                                                                                                                        {{ $t('AlarmTips.Save') }}</a-button>
                                                                                                                                        <a-button style="margin-left: 8px" type="default" @click="RebootSystemFunc">
                                                                                                                                          {{ $t('NetWork.SystemNetwork.Reboot') }}</a-button>
                                                                                                                                        </a-form-item>
                                                                                                                                      </a-form>
                                                                                                                                    </a-tab-pane>
                                                                                                                                    <a-tab-pane key="4">
                                                                                                                                      <template #tab><span style="font-size: 20px" >
                                                                                                                                        <icon-font type="icon-zhaohuan">
                                                                                                                                        </icon-font>
                                                                                                                                        {{ $t('SystemParams.IEC104.title') }}</span></template>
                                                                                                                                        <a-form style="padding: 10px" layout="vertical">
                                                                                                                                          <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.IEC104.CallTime')">
                                                                                                                                            <a-input v-model:value="IECCallTime">
                                                                                                                                            </a-input>
                                                                                                                                          </a-form-item>
                                                                                                                                          <a-form-item :label-col="{span:4}" :wrapper-col="{span:7}" label="    ">
                                                                                                                                            <a-button type="primary" @click="SaveSystemIec104">
                                                                                                                                              {{ $t('AlarmTips.Save') }}</a-button>
                                                                                                                                              <a-button style="margin-left: 8px" type="default" @click="RebootSystemFunc">
                                                                                                                                                {{ $t('NetWork.SystemNetwork.Reboot') }}</a-button>
                                                                                                                                              </a-form-item>
                                                                                                                                            </a-form>
                                                                                                                                          </a-tab-pane>
                                                                                                                                          <a-tab-pane key="5">
                                                                                                                                            <template #tab><span style="font-size: 20px" >
                                                                                                                                              <icon-font type="icon-tiaozhuanjiedian">
                                                                                                                                              </icon-font>
                                                                                                                                              {{ $t('SystemParams.PageJump.title') }}</span></template>
                                                                                                                                              <a-form style="padding: 10px" layout="vertical">
                                                                                                                                                <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.PageJump.jump')">
                                                                                                                                                  <a-switch :checked-children="$t('SystemParams.PageJump.jumpEnable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model:checked="jump.enable">
                                                                                                                                                  </a-switch>
                                                                                                                                                </a-form-item>
                                                                                                                                                <a-form-item :label-col="{span:4}" :wrapper-col="{span:7}" label="    ">
                                                                                                                                                  <a-button type="primary" @click="saveJumpWindows">
                                                                                                                                                    {{ $t('AlarmTips.Save') }}</a-button>
                                                                                                                                                  </a-form-item>
                                                                                                                                                </a-form>
                                                                                                                                              </a-tab-pane>
                                                                                                                                              <a-tab-pane key="6">
                                                                                                                                                <template #tab><span style="font-size: 20px" >
                                                                                                                                                  <icon-font type="icon-opcUa">
                                                                                                                                                  </icon-font>
                                                                                                                                                  {{ $t('SystemParams.Opcua.title') }}</span></template>
                                                                                                                                                  <a-form style="padding: 10px" layout="vertical">
                                                                                                                                                    <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.publish_enable')">
                                                                                                                                                      <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model:checked="opcua.publish_enable">
                                                                                                                                                      </a-switch>
                                                                                                                                                    </a-form-item>
                                                                                                                                                    <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.require_external_cert')">
                                                                                                                                                      <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model:checked="opcua.require_external_cert">
                                                                                                                                                      </a-switch>
                                                                                                                                                    </a-form-item>
                                                                                                                                                    <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.allow_anonymous')">
                                                                                                                                                      <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model:checked="opcua.allow_anonymous">
                                                                                                                                                      </a-switch>
                                                                                                                                                    </a-form-item>
                                                                                                                                                    <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.allow_username')">
                                                                                                                                                      <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model:checked="opcua.allow_username">
                                                                                                                                                      </a-switch>
                                                                                                                                                    </a-form-item>
                                                                                                                                                    <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.security_policy_none')">
                                                                                                                                                      <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model:checked="opcua.security_policy_none">
                                                                                                                                                      </a-switch>
                                                                                                                                                    </a-form-item>
                                                                                                                                                    <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.security_policies')">
                                                                                                                                                      <a-select mode="multiple" :placeholder="$t('SystemParams.Opcua.select_policies')" v-model:value="opcua.security_policies">
                                                                                                                                                        <a-select-option value="None">
                                                                                                                                                          None</a-select-option>
                                                                                                                                                          <a-select-option value="Basic128Rsa15">
                                                                                                                                                            Basic128Rsa15</a-select-option>
                                                                                                                                                            <a-select-option value="Basic256">
                                                                                                                                                              Basic256</a-select-option>
                                                                                                                                                              <a-select-option value="Basic256Sha256">
                                                                                                                                                                Basic256Sha256</a-select-option>
                                                                                                                                                                <a-select-option value="Aes128Sha256RsaOaep">
                                                                                                                                                                  Aes128Sha256RsaOaep</a-select-option>
                                                                                                                                                                  <a-select-option value="Aes256Sha256RsaPss">
                                                                                                                                                                    Aes256Sha256RsaPss</a-select-option>
                                                                                                                                                                  </a-select>
                                                                                                                                                                </a-form-item>
                                                                                                                                                                <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.message_security_modes')">
                                                                                                                                                                  <a-select mode="multiple" :placeholder="$t('SystemParams.Opcua.select_modes')" v-model:value="opcua.message_security_modes">
                                                                                                                                                                    <a-select-option value="None">
                                                                                                                                                                      None</a-select-option>
                                                                                                                                                                      <a-select-option value="Sign">
                                                                                                                                                                        Sign</a-select-option>
                                                                                                                                                                        <a-select-option value="SignAndEncrypt">
                                                                                                                                                                          SignAndEncrypt</a-select-option>
                                                                                                                                                                        </a-select>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.insecure_skip_verify')">
                                                                                                                                                                        <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model:checked="opcua.insecure_skip_verify">
                                                                                                                                                                        </a-switch>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.server_diagnostics')">
                                                                                                                                                                        <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model:checked="opcua.server_diagnostics">
                                                                                                                                                                        </a-switch>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.server_name')">
                                                                                                                                                                        <a-input v-model:value="opcua.server_name">
                                                                                                                                                                        </a-input>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.product_URI')">
                                                                                                                                                                        <a-input v-model:value="opcua.product_URI">
                                                                                                                                                                        </a-input>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.product_name')">
                                                                                                                                                                        <a-input v-model:value="opcua.product_name">
                                                                                                                                                                        </a-input>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.manufacturer_name')">
                                                                                                                                                                        <a-input v-model:value="opcua.manufacturer_name">
                                                                                                                                                                        </a-input>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.host')">
                                                                                                                                                                        <a-input v-model:value="opcua.host">
                                                                                                                                                                        </a-input>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.port')">
                                                                                                                                                                        <a-input v-model:value="opcua.port">
                                                                                                                                                                        </a-input>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.cert')">
                                                                                                                                                                        <a-input v-model:value="opcua.cert">
                                                                                                                                                                        </a-input>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.key')">
                                                                                                                                                                        <a-input v-model:value="opcua.key">
                                                                                                                                                                        </a-input>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.username')">
                                                                                                                                                                        <a-input v-model:value="opcua.username">
                                                                                                                                                                        </a-input>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.password')">
                                                                                                                                                                        <a-input v-model:value="opcua.password">
                                                                                                                                                                        </a-input>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:4}" :wrapper-col="{span:7}" label="    ">
                                                                                                                                                                        <a-button type="primary" @click="SaveSystemOpcua">
                                                                                                                                                                          {{ $t('AlarmTips.Save') }}</a-button>
                                                                                                                                                                          <a-button style="margin-left: 8px" type="default" @click="RebootSystemFunc">
                                                                                                                                                                            {{ $t('NetWork.SystemNetwork.Reboot') }}</a-button>
                                                                                                                                                                          </a-form-item>
                                                                                                                                                                        </a-form>
                                                                                                                                                                      </a-tab-pane>
                                                                                                                                                                      <a-tab-pane key="7">
                                                                                                                                                                        <template #tab><span style="font-size: 20px" >
                                                                                                                                                                          <icon-font type="icon-shipin">
                                                                                                                                                                          </icon-font>
                                                                                                                                                                          {{ $t('SystemParams.GB28181.title') }}</span></template>
                                                                                                                                                                          <a-form style="padding: 10px" layout="vertical">
                                                                                                                                                                            <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.Enable')">
                                                                                                                                                                              <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model:checked="gb28181.enable">
                                                                                                                                                                              </a-switch>
                                                                                                                                                                            </a-form-item>
                                                                                                                                                                            <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.EnableTip')">
                                                                                                                                                                              <span style="color: #999">
                                                                                                                                                                                {{ $t('SystemParams.GB28181.EnableTipDesc') }}</span>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.LocalSipPort')">
                                                                                                                                                                                <a-input v-model:value="gb28181.localSipPort">
                                                                                                                                                                                </a-input>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.ServerID')">
                                                                                                                                                                                <a-input v-model:value="gb28181.serverID">
                                                                                                                                                                                </a-input>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.Realm')">
                                                                                                                                                                                <a-input v-model:value="gb28181.realm">
                                                                                                                                                                                </a-input>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.ServerAddr')">
                                                                                                                                                                                <a-input :placeholder="$t('SystemParams.GB28181.ServerAddrTip')" v-model:value="gb28181.serverAddr">
                                                                                                                                                                                </a-input>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.GBID')">
                                                                                                                                                                                <a-input v-model:value="gb28181.gbId">
                                                                                                                                                                                </a-input>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.UserName')">
                                                                                                                                                                                <a-input v-model:value="gb28181.userName">
                                                                                                                                                                                </a-input>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.Password')">
                                                                                                                                                                                <a-input type="password" v-model:value="gb28181.password">
                                                                                                                                                                                </a-input>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.CodePrefix')">
                                                                                                                                                                                <a-input :placeholder="$t('SystemParams.GB28181.CodePrefixTip')" v-model:value="gb28181.codePrefix">
                                                                                                                                                                                </a-input>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.Transport')">
                                                                                                                                                                                <a-select v-model:value="gb28181.transport">
                                                                                                                                                                                  <a-select-option value="udp">
                                                                                                                                                                                    UDP</a-select-option>
                                                                                                                                                                                    <a-select-option value="tcp" disabled="">
                                                                                                                                                                                      TCP（暂不支持）</a-select-option>
                                                                                                                                                                                    </a-select>
                                                                                                                                                                                  </a-form-item>
                                                                                                                                                                                  <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.RegExpire')">
                                                                                                                                                                                    <a-input v-model:value="gb28181.regExpire">
                                                                                                                                                                                    </a-input>
                                                                                                                                                                                  </a-form-item>
                                                                                                                                                                                  <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.KeepaliveInterval')">
                                                                                                                                                                                    <a-input v-model:value="gb28181.keepaliveInterval">
                                                                                                                                                                                    </a-input>
                                                                                                                                                                                  </a-form-item>
                                                                                                                                                                                  <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.MaxKeepaliveRetry')">
                                                                                                                                                                                    <a-input v-model:value="gb28181.maxKeepaliveRetry">
                                                                                                                                                                                    </a-input>
                                                                                                                                                                                  </a-form-item>
                                                                                                                                                                                  <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.PublicIP')">
                                                                                                                                                                                    <a-input :placeholder="$t('SystemParams.GB28181.PublicIPTip')" v-model:value="gb28181.publicIp">
                                                                                                                                                                                    </a-input>
                                                                                                                                                                                  </a-form-item>
                                                                                                                                                                                  <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.RtpPayloadType')">
                                                                                                                                                                                    <a-input-number :min="0" :max="127" v-model:value="gb28181.rtpPayloadType">
                                                                                                                                                                                    </a-input-number>
                                                                                                                                                                                  </a-form-item>
                                                                                                                                                                                  <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.CivilCode')">
                                                                                                                                                                                    <a-input v-model:value="gb28181.civilCode">
                                                                                                                                                                                    </a-input>
                                                                                                                                                                                  </a-form-item>
                                                                                                                                                                                  <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.Address')">
                                                                                                                                                                                    <a-input v-model:value="gb28181.address">
                                                                                                                                                                                    </a-input>
                                                                                                                                                                                  </a-form-item>
                                                                                                                                                                                  <a-form-item :label-col="{span:3}" :wrapper-col="{span:20}" :label="$t('SystemParams.GB28181.Status')">
                                                                                                                                                                                    <a-table style="margin-top: 8px" :columns="gbStatusColumns" :data-source="gbStatusList" row-key="projectUuid" size="small" :pagination="false">
                                                                                                                                                                                      <template #registered="slotScope">
                                                                                                                                                                                        <a-tag :color="slotScope?'green':'red'">
                                                                                                                                                                                          {{ slotScope?$t('SystemParams.GB28181.Online'):$t('SystemParams.GB28181.Offline') }}
                                                                                                                                                                                        </a-tag>
                                                                                                                                                                                      </template>
                                                                                                                                                                                    </a-table>
                                                                                                                                                                                    <span style="color: #999">
                                                                                                                                                                                      {{ $t('SystemParams.GB28181.StatusTip') }}</span>
                                                                                                                                                                                    </a-form-item>
                                                                                                                                                                                    <a-form-item :label-col="{span:4}" :wrapper-col="{span:7}" label="    ">
                                                                                                                                                                                      <a-button type="primary" @click="SaveSystemGB28181">
                                                                                                                                                                                        {{ $t('AlarmTips.Save') }}</a-button>
                                                                                                                                                                                      </a-form-item>
                                                                                                                                                                                    </a-form>
                                                                                                                                                                                  </a-tab-pane>
                                                                                                                                                                                </a-tabs>
                                                                                                                                                                              </a-spin>
                                                                                                                                                                            </a-card>

</template>

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createVuexCompatible as __createVuexCompatible } from "@/stores/vuex-compat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import * as systemApi from "@/api/services/SystemApi";
import * as dateTime from "@/utils/modules/DateTime";
import moment from "moment";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "SystemParams" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const computedValue: DynamicValue = moment;
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createVuexCompatible();
const __form_ref_form = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const __data_moment = __ref(undefined);
const jump = __ref(undefined);
const time = __ref(undefined);
const labelCol = __ref(undefined);
const tabKey = __ref(undefined);
const HTTPPort = __ref(undefined);
const HTTPS_Port = __ref(undefined);
const HTTPSEnable = __ref(undefined);
const DebugEnable = __ref(undefined);
const HttpsKey = __ref(undefined);
const HttpsCert = __ref(undefined);
const WSPort = __ref(undefined);
const messageShowLoad = __ref(undefined);
const IECCallTime = __ref(undefined);
const mqtt = __ref(undefined);
const modbus = __ref(undefined);
const gb28181 = __ref(undefined);
const gbStatusList = __ref(undefined);
const gbStatusColumns = __ref(undefined);
const gbStatusTimer = __ref(undefined);
const opcua = __ref(undefined);
const wrapperCol = __ref(undefined);
function loadGB28181Status() {
  var componentInstanceSecondary = __vm;
  systemApi.getGb28181Status().then(function (codeValue?: DynamicValue) {
    codeValue && codeValue.code === 0 && Array.isArray(codeValue.result) && (componentInstanceSecondary.gbStatusList = codeValue.result);
  }).catch(function () {});
}
function SyncLocal() {
  __vm.time.setDeviceTime = dateTime.formatDateTime(Date.now(), "YYYY-MM-DD HH:mm:ss");
}
function callback(fieldValueSecondary) {
  fieldValueSecondary == 1 || fieldValueSecondary == 0 ? __vm.GetSystemWeb() : fieldValueSecondary == 2 ? __vm.GetSystemMqtt() : fieldValueSecondary == 3 ? __vm.GetSystemModbus() : fieldValueSecondary == 4 ? __vm.GetSystemIec104() : fieldValueSecondary == 6 ? __vm.GetSystemOpcua() : fieldValueSecondary == 7 && __vm.GetSystemGB28181();
}
function GetSystemWeb() {
  var componentInstanceTertiary = __vm,
    debugEnableRecord: Record<string, DynamicValue> = {
      DebugEnable: __vm.DebugEnable
    };
  __vm.messageShowLoad = true;
  systemApi.getSystemWebData(debugEnableRecord).then(function (response?: DynamicValue) {
    componentInstanceTertiary.messageShowLoad = false;
    componentInstanceTertiary.WSPort = response.data.result.wsport;
    componentInstanceTertiary.HTTPPort = response.data.result.httpport;
    componentInstanceTertiary.HTTPS_Port = response.data.result.httpsport;
    componentInstanceTertiary.HTTPSEnable = response.data.result.enablehttps;
    componentInstanceTertiary.HttpsKey = response.data.result.httpskeyfile;
    componentInstanceTertiary.HttpsCert = response.data.result.httpscertfile;
    componentInstanceTertiary.time.deviceTime = response.data.result.systemtime;
    componentInstanceTertiary.time.setDeviceTime = response.data.result.systemtime;
    componentInstanceTertiary.time.timeCheckType = response.data.result.CheckType == 1;
    componentInstanceTertiary.time.timeNTPServer = response.data.result.NTPServer;
    componentInstanceTertiary.time.timeNTPPort = response.data.result.NTPPort;
    componentInstanceTertiary.time.timeZone = response.data.result.TimeZone;
  }).catch(function (itemValue?: DynamicValue) {
    componentInstanceTertiary.messageShowLoad = false;
    __message.error(componentInstanceTertiary.$t("loginPage.serverError"), 3);
  });
}
function GetSystemMqtt() {
  var componentInstanceQuaternary = __vm;
  __vm.messageShowLoad = true;
  systemApi.getSystemMqttData().then(function (responseSecondary?: DynamicValue) {
    componentInstanceQuaternary.messageShowLoad = false;
    componentInstanceQuaternary.mqtt.isEnable = responseSecondary.data.result.isEnable;
    componentInstanceQuaternary.mqtt.BrokerHost = responseSecondary.data.result.BrokerHost;
    componentInstanceQuaternary.mqtt.BrokerPort = responseSecondary.data.result.BrokerPort;
    componentInstanceQuaternary.mqtt.UserName = responseSecondary.data.result.UserName;
    componentInstanceQuaternary.mqtt.PassWord = responseSecondary.data.result.PassWord;
    componentInstanceQuaternary.mqtt.ClientID = responseSecondary.data.result.ClientID;
    componentInstanceQuaternary.mqtt.TLS = responseSecondary.data.result.TLS;
    componentInstanceQuaternary.mqtt.certPath = responseSecondary.data.result.certPath;
    componentInstanceQuaternary.mqtt.SubscribeTopic = responseSecondary.data.result.SubscribeTopic;
    componentInstanceQuaternary.mqtt.PublishTopic = responseSecondary.data.result.PublishTopic;
  }).catch(function (currentValue?: DynamicValue) {
    componentInstanceQuaternary.messageShowLoad = false;
    __message.error(componentInstanceQuaternary.$t("loginPage.serverError"), 3);
  });
}
function SaveSystemWeb() {
  var componentInstanceQuinary = __vm,
    hTTPPortRecord: Record<string, DynamicValue> = {
      HTTPPort: parseInt(componentInstanceQuinary.HTTPPort),
      WSPort: parseInt(componentInstanceQuinary.WSPort),
      HTTPsPort: parseInt(componentInstanceQuinary.HTTPS_Port),
      HTTPSEnable: componentInstanceQuinary.HTTPSEnable,
      HttpsKey: componentInstanceQuinary.HttpsKey,
      HttpsCert: componentInstanceQuinary.HttpsCert
    };
  __vm.messageShowLoad = true;
  systemApi.saveSystemWebData(hTTPPortRecord).then(function (responseTertiary?: DynamicValue) {
    componentInstanceQuinary.messageShowLoad = false;
    responseTertiary.data.code == 0 ? __message.success(componentInstanceQuinary.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : __message.error(componentInstanceQuinary.$t("NetWork.SystemNetwork.SaveFailed"), 3);
  }).catch(function (fieldValue?: DynamicValue) {
    componentInstanceQuinary.messageShowLoad = false;
    __message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
  });
}
function SaveSystemMqtt() {
  var componentInstanceSenary = __vm;
  if (-1 != componentInstanceSenary.mqtt.SubscribeTopic.indexOf("${ClientID}") && -1 != componentInstanceSenary.mqtt.PublishTopic.indexOf("${ClientID}")) {
    var isEnableRecord: Record<string, DynamicValue> = {
      isEnable: componentInstanceSenary.mqtt.isEnable,
      BrokerHost: componentInstanceSenary.mqtt.BrokerHost,
      BrokerPort: parseInt(componentInstanceSenary.mqtt.BrokerPort),
      UserName: componentInstanceSenary.mqtt.UserName,
      PassWord: componentInstanceSenary.mqtt.PassWord,
      ClientID: componentInstanceSenary.mqtt.ClientID,
      TLS: componentInstanceSenary.mqtt.TLS,
      certPath: componentInstanceSenary.mqtt.certPath,
      SubscribeTopic: componentInstanceSenary.mqtt.SubscribeTopic,
      PublishTopic: componentInstanceSenary.mqtt.PublishTopic
    };
    __vm.messageShowLoad = true;
    systemApi.saveSystemMqttData(isEnableRecord).then(function (responseQuaternary?: DynamicValue) {
      componentInstanceSenary.messageShowLoad = false;
      responseQuaternary.data.code == 0 ? __message.success(componentInstanceSenary.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : __message.error(componentInstanceSenary.$t("NetWork.SystemNetwork.SaveFailed"), 3);
    }).catch(function (entryValue?: DynamicValue) {
      componentInstanceSenary.messageShowLoad = false;
      __message.error(componentInstanceSenary.$t("loginPage.serverError"), 3);
    });
  } else __message.error(componentInstanceSenary.$t("SystemParams.Mqtt.TopicError"), 3);
}
function GetSystemModbus() {
  var componentInstanceSeptenary = __vm,
    debugEnableRecordSecondary: Record<string, DynamicValue> = {
      DebugEnable: __vm.DebugEnable
    };
  __vm.messageShowLoad = true;
  systemApi.getSystemModbusData(debugEnableRecordSecondary).then(function (responseQuinary?: DynamicValue) {
    componentInstanceSeptenary.messageShowLoad = false;
    componentInstanceSeptenary.modbus.port = responseQuinary.data.result.modbusServerPort;
  }).catch(function (dataValue?: DynamicValue) {
    componentInstanceSeptenary.messageShowLoad = false;
    __message.error(componentInstanceSeptenary.$t("loginPage.serverError"), 3);
  });
}
function SaveSystemModbus() {
  var componentInstanceOctonary = __vm,
    modbusServerPortRecord: Record<string, DynamicValue> = {
      ModbusServerPort: parseInt(componentInstanceOctonary.modbus.port)
    };
  __vm.messageShowLoad = true;
  systemApi.saveSystemModbusData(modbusServerPortRecord).then(function (responseSenary?: DynamicValue) {
    componentInstanceOctonary.messageShowLoad = false;
    responseSenary.data.code == 0 ? __message.success(componentInstanceOctonary.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : __message.error(componentInstanceOctonary.$t("NetWork.SystemNetwork.SaveFailed"), 3);
  }).catch(function (optionValue?: DynamicValue) {
    componentInstanceOctonary.messageShowLoad = false;
    __message.error(componentInstanceOctonary.$t("loginPage.serverError"), 3);
  });
}
function GetSystemIec104() {
  var componentInstanceNonary = __vm,
    debugEnableRecordTertiary: Record<string, DynamicValue> = {
      DebugEnable: __vm.DebugEnable
    };
  __vm.messageShowLoad = true;
  systemApi.getSystemModbusData(debugEnableRecordTertiary).then(function (responseSeptenary?: DynamicValue) {
    componentInstanceNonary.messageShowLoad = false;
    componentInstanceNonary.IECCallTime = responseSeptenary.data.result.iec104calldelaytime;
  }).catch(function (inputValue?: DynamicValue) {
    componentInstanceNonary.messageShowLoad = false;
    __message.error(componentInstanceNonary.$t("loginPage.serverError"), 3);
  });
}
function saveJumpWindows() {
  var enableRecord: Record<string, DynamicValue> = {
    enable: __vm.jump.enable
  };
  localStorage.setItem("JumpWindow", JSON.stringify(enableRecord));
  __message.success(__vm.$t("AlarmTips.SaveSuccess"));
}
function SaveSystemIec104() {
  var componentInstanceDenary = __vm,
    modbusServerPortRecordSecondary: Record<string, DynamicValue> = {
      ModbusServerPort: parseInt(componentInstanceDenary.modbus.port),
      iec104calldelaytime: parseInt(componentInstanceDenary.IECCallTime)
    };
  __vm.messageShowLoad = true;
  systemApi.saveSystemModbusData(modbusServerPortRecordSecondary).then(function (responseOctonary?: DynamicValue) {
    componentInstanceDenary.messageShowLoad = false;
    responseOctonary.data.code == 0 ? __message.success(componentInstanceDenary.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : __message.error(componentInstanceDenary.$t("NetWork.SystemNetwork.SaveFailed"), 3);
  }).catch(function (cellValue?: DynamicValue) {
    componentInstanceDenary.messageShowLoad = false;
    __message.error(componentInstanceDenary.$t("loginPage.serverError"), 3);
  });
}
function GetSystemOpcua() {
  var componentInstanceAuxiliary = __vm;
  __vm.messageShowLoad = true;
  systemApi.opcuaServerConfig().then(function (responseNonary?: DynamicValue) {
    componentInstanceAuxiliary.messageShowLoad = false;
    componentInstanceAuxiliary.opcua.publish_enable = responseNonary.data.result.opcua_publish_enable;
    componentInstanceAuxiliary.opcua.require_external_cert = responseNonary.data.result.opcua_publish_require_external_cert;
    componentInstanceAuxiliary.opcua.allow_anonymous = responseNonary.data.result.opcua_publish_allow_anonymous;
    componentInstanceAuxiliary.opcua.allow_username = responseNonary.data.result.opcua_publish_allow_username;
    componentInstanceAuxiliary.opcua.security_policy_none = responseNonary.data.result.opcua_publish_security_policy_none;
    componentInstanceAuxiliary.opcua.security_policies = responseNonary.data.result.opcua_publish_security_policies ? responseNonary.data.result.opcua_publish_security_policies.split(",") : [];
    componentInstanceAuxiliary.opcua.message_security_modes = responseNonary.data.result.opcua_publish_message_security_modes ? responseNonary.data.result.opcua_publish_message_security_modes.split(",") : [];
    componentInstanceAuxiliary.opcua.insecure_skip_verify = responseNonary.data.result.opcua_publish_insecure_skip_verify;
    componentInstanceAuxiliary.opcua.server_diagnostics = responseNonary.data.result.opcua_publish_server_diagnostics;
    componentInstanceAuxiliary.opcua.server_name = responseNonary.data.result.opcua_publish_server_name;
    componentInstanceAuxiliary.opcua.product_URI = responseNonary.data.result.opcua_publish_product_URI;
    componentInstanceAuxiliary.opcua.product_name = responseNonary.data.result.opcua_publish_product_name;
    componentInstanceAuxiliary.opcua.manufacturer_name = responseNonary.data.result.opcua_publish_manufacturer_name;
    componentInstanceAuxiliary.opcua.host = responseNonary.data.result.opcua_publish_host;
    componentInstanceAuxiliary.opcua.port = responseNonary.data.result.opcua_publish_port;
    componentInstanceAuxiliary.opcua.cert = responseNonary.data.result.opcua_publish_cert;
    componentInstanceAuxiliary.opcua.key = responseNonary.data.result.opcua_publish_key;
    componentInstanceAuxiliary.opcua.username = responseNonary.data.result.opcua_publish_username;
    componentInstanceAuxiliary.opcua.password = responseNonary.data.result.opcua_publish_password;
  }).catch(function (rowValue?: DynamicValue) {
    componentInstanceAuxiliary.messageShowLoad = false;
    __message.error(componentInstanceAuxiliary.$t("loginPage.serverError"), 3);
  });
}
function SaveSystemOpcua() {
  var componentInstanceAlternate = __vm,
    opcua_publish_enableRecord: Record<string, DynamicValue> = {
      opcua_publish_enable: componentInstanceAlternate.opcua.publish_enable,
      opcua_publish_require_external_cert: componentInstanceAlternate.opcua.require_external_cert,
      opcua_publish_allow_anonymous: componentInstanceAlternate.opcua.allow_anonymous,
      opcua_publish_allow_username: componentInstanceAlternate.opcua.allow_username,
      opcua_publish_security_policy_none: componentInstanceAlternate.opcua.security_policy_none,
      opcua_publish_security_policies: Array.isArray(componentInstanceAlternate.opcua.security_policies) ? componentInstanceAlternate.opcua.security_policies.join(",") : componentInstanceAlternate.opcua.security_policies,
      opcua_publish_message_security_modes: Array.isArray(componentInstanceAlternate.opcua.message_security_modes) ? componentInstanceAlternate.opcua.message_security_modes.join(",") : componentInstanceAlternate.opcua.message_security_modes,
      opcua_publish_insecure_skip_verify: componentInstanceAlternate.opcua.insecure_skip_verify,
      opcua_publish_server_diagnostics: componentInstanceAlternate.opcua.server_diagnostics,
      opcua_publish_server_name: componentInstanceAlternate.opcua.server_name,
      opcua_publish_product_URI: componentInstanceAlternate.opcua.product_URI,
      opcua_publish_product_name: componentInstanceAlternate.opcua.product_name,
      opcua_publish_manufacturer_name: componentInstanceAlternate.opcua.manufacturer_name,
      opcua_publish_host: componentInstanceAlternate.opcua.host,
      opcua_publish_port: componentInstanceAlternate.opcua.port,
      opcua_publish_cert: componentInstanceAlternate.opcua.cert,
      opcua_publish_key: componentInstanceAlternate.opcua.key,
      opcua_publish_username: componentInstanceAlternate.opcua.username,
      opcua_publish_password: componentInstanceAlternate.opcua.password
    };
  __vm.messageShowLoad = true;
  systemApi.opcuaServerConfigSet(opcua_publish_enableRecord).then(function (responseDenary?: DynamicValue) {
    componentInstanceAlternate.messageShowLoad = false;
    responseDenary.data.code == 0 ? __message.success(componentInstanceAlternate.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : __message.error(componentInstanceAlternate.$t("NetWork.SystemNetwork.SaveFailed"), 3);
  }).catch(function (payloadValue?: DynamicValue) {
    componentInstanceAlternate.messageShowLoad = false;
    __message.error(componentInstanceAlternate.$t("loginPage.serverError"), 3);
  });
}
function GetSystemGB28181() {
  var componentInstanceBackup = __vm;
  __vm.messageShowLoad = true;
  systemApi.getGb28181Data().then(function (responseAuxiliary?: DynamicValue) {
    if (componentInstanceBackup.messageShowLoad = false, responseAuxiliary.data.code == 0 && responseAuxiliary.data.result) {
      var resultValue = responseAuxiliary.data.result;
      componentInstanceBackup.gb28181.enable = true === resultValue.enable;
      componentInstanceBackup.gb28181.localSipPort = resultValue.localSipPort;
      componentInstanceBackup.gb28181.serverID = resultValue.serverID;
      componentInstanceBackup.gb28181.realm = resultValue.realm;
      componentInstanceBackup.gb28181.serverAddr = resultValue.serverAddr;
      componentInstanceBackup.gb28181.userName = resultValue.userName;
      componentInstanceBackup.gb28181.password = resultValue.password;
      componentInstanceBackup.gb28181.regExpire = resultValue.regExpire;
      componentInstanceBackup.gb28181.keepaliveInterval = resultValue.keepaliveInterval;
      componentInstanceBackup.gb28181.maxKeepaliveRetry = resultValue.maxKeepaliveRetry;
      componentInstanceBackup.gb28181.transport = resultValue.transport;
      componentInstanceBackup.gb28181.name = resultValue.name;
      componentInstanceBackup.gb28181.manufacturer = resultValue.manufacturer;
      componentInstanceBackup.gb28181.model = resultValue.model;
      componentInstanceBackup.gb28181.gbId = resultValue.gbId;
      componentInstanceBackup.gb28181.codePrefix = resultValue.codePrefix;
      componentInstanceBackup.gb28181.publicIp = resultValue.publicIp || "";
      componentInstanceBackup.gb28181.rtpPayloadType = resultValue.rtpPayloadType || 96;
      componentInstanceBackup.gb28181.owner = resultValue.owner || "";
      componentInstanceBackup.gb28181.civilCode = resultValue.civilCode || "";
      componentInstanceBackup.gb28181.address = resultValue.address || "";
    }
  }).catch(function (fieldValueTertiary?: DynamicValue) {
    componentInstanceBackup.messageShowLoad = false;
    __message.error(componentInstanceBackup.$t("loginPage.serverError"), 3);
  });
}
function SaveSystemGB28181() {
  var componentInstanceCached = __vm,
    enableRecordSecondary: Record<string, DynamicValue> = {
      enable: componentInstanceCached.gb28181.enable,
      localSipPort: parseInt(componentInstanceCached.gb28181.localSipPort),
      serverID: componentInstanceCached.gb28181.serverID,
      realm: componentInstanceCached.gb28181.realm,
      serverAddr: componentInstanceCached.gb28181.serverAddr,
      userName: componentInstanceCached.gb28181.userName,
      password: componentInstanceCached.gb28181.password,
      regExpire: parseInt(componentInstanceCached.gb28181.regExpire),
      keepaliveInterval: parseInt(componentInstanceCached.gb28181.keepaliveInterval),
      maxKeepaliveRetry: parseInt(componentInstanceCached.gb28181.maxKeepaliveRetry),
      transport: componentInstanceCached.gb28181.transport,
      name: componentInstanceCached.gb28181.name,
      manufacturer: componentInstanceCached.gb28181.manufacturer,
      model: componentInstanceCached.gb28181.model,
      gbId: componentInstanceCached.gb28181.gbId,
      codePrefix: componentInstanceCached.gb28181.codePrefix,
      publicIp: componentInstanceCached.gb28181.publicIp,
      rtpPayloadType: parseInt(componentInstanceCached.gb28181.rtpPayloadType),
      owner: componentInstanceCached.gb28181.owner,
      civilCode: componentInstanceCached.gb28181.civilCode,
      address: componentInstanceCached.gb28181.address
    };
  __vm.messageShowLoad = true;
  systemApi.saveGb28181Data(enableRecordSecondary).then(function (responseAlternate?: DynamicValue) {
    if (componentInstanceCached.messageShowLoad = false, responseAlternate.data.code == 0) __message.success(componentInstanceCached.$t("NetWork.SystemNetwork.SaveSuccess"), 3);else {
      var selectedValue = responseAlternate.data && responseAlternate.data.result ? responseAlternate.data.result : "";
      __message.error(selectedValue || componentInstanceCached.$t("NetWork.SystemNetwork.SaveFailed"), 5);
    }
  }).catch(function (fieldValueQuaternary?: DynamicValue) {
    componentInstanceCached.messageShowLoad = false;
    __message.error(componentInstanceCached.$t("loginPage.serverError"), 3);
  });
}
function SaveSysTime() {
  var componentInstanceCandidate = __vm,
    timeZoneRecord: Record<string, DynamicValue> = {
      TimeZone: componentInstanceCandidate.time.timeZone,
      CheckType: componentInstanceCandidate.time.timeCheckType ? 1 : 0,
      NTPServer: componentInstanceCandidate.time.timeNTPServer,
      NTPPort: parseInt(componentInstanceCandidate.time.timeNTPPort),
      NTPCheckTime: parseInt(componentInstanceCandidate.time.timeNTPCheckTime),
      SetTime: componentInstanceCandidate.time.setDeviceTime
    };
  __vm.messageShowLoad = true;
  systemApi.saveSystemTimeConfig(timeZoneRecord).then(function (responseBackup?: DynamicValue) {
    componentInstanceCandidate.messageShowLoad = false;
    responseBackup.data.code == 0 ? (componentInstanceCandidate.$store.state.setting.siteTimeZone = componentInstanceCandidate.time.timeZone, dateTime.formatDateTimeLocalized(componentInstanceCandidate.time.timeZone), __message.success(componentInstanceCandidate.$t("NetWork.SystemNetwork.SaveSuccess"), 3)) : __message.error(componentInstanceCandidate.$t("NetWork.SystemNetwork.SaveFailed"), 3);
  }).catch(function (fieldValueQuinary?: DynamicValue) {
    componentInstanceCandidate.messageShowLoad = false;
    __message.error(componentInstanceCandidate.$t("loginPage.serverError"), 3);
  });
}
function TestNtpServer() {
  var componentInstanceCaptured = __vm,
    nTPServerRecord: Record<string, DynamicValue> = {
      NTPServer: componentInstanceCaptured.time.timeNTPServer,
      NTPPort: parseInt(componentInstanceCaptured.time.timeNTPPort)
    };
  __vm.messageShowLoad = true;
  systemApi.testNtpServer(nTPServerRecord).then(function (responseCached?: DynamicValue) {
    componentInstanceCaptured.messageShowLoad = false;
    responseCached.data.code == 0 ? __message.success(componentInstanceCaptured.$t("SystemParams.SystemTime.TestNtpSuccess"), 3) : __message.error(componentInstanceCaptured.$t("SystemParams.SystemTime.TestNtpError"), 3);
  }).catch(function (fieldValueSenary?: DynamicValue) {
    componentInstanceCaptured.messageShowLoad = false;
    __message.error(componentInstanceCaptured.$t("SystemParams.SystemTime.TestNtpError"), 3);
  });
}
function RebootSystemFunc() {
  var componentInstanceCombined = __vm;
  componentInstanceCombined.messageShowLoad = true;
  systemApi.rebootIsmSystem().then(function (responseCandidate?: DynamicValue) {
    responseCandidate.data.code == 0 || -5 == responseCandidate.data.code ? __message.success(componentInstanceCombined.$t("NetWork.SystemNetwork.RebootSuccess")) : __message.error(componentInstanceCombined.$t("NetWork.SystemNetwork.RebootFailed"));
  }).catch(function (fieldValueSeptenary?: DynamicValue) {
    componentInstanceCombined.messageShowLoad = false;
    __message.success(componentInstanceCombined.$t("NetWork.SystemNetwork.RebootSuccess"));
  }).finally(function () {
    componentInstanceCombined.messageShowLoad = false;
  });
}
const __state: Record<string, DynamicValue> = {
  get moment() {return __data_moment.value;},
  set moment(v: DynamicValue) {__data_moment.value = v;},
  get jump() {return jump.value;},
  set jump(v: DynamicValue) {jump.value = v;},
  get time() {return time.value;},
  set time(v: DynamicValue) {time.value = v;},
  get labelCol() {return labelCol.value;},
  set labelCol(v: DynamicValue) {labelCol.value = v;},
  get tabKey() {return tabKey.value;},
  set tabKey(v: DynamicValue) {tabKey.value = v;},
  get HTTPPort() {return HTTPPort.value;},
  set HTTPPort(v: DynamicValue) {HTTPPort.value = v;},
  get HTTPS_Port() {return HTTPS_Port.value;},
  set HTTPS_Port(v: DynamicValue) {HTTPS_Port.value = v;},
  get HTTPSEnable() {return HTTPSEnable.value;},
  set HTTPSEnable(v: DynamicValue) {HTTPSEnable.value = v;},
  get DebugEnable() {return DebugEnable.value;},
  set DebugEnable(v: DynamicValue) {DebugEnable.value = v;},
  get HttpsKey() {return HttpsKey.value;},
  set HttpsKey(v: DynamicValue) {HttpsKey.value = v;},
  get HttpsCert() {return HttpsCert.value;},
  set HttpsCert(v: DynamicValue) {HttpsCert.value = v;},
  get WSPort() {return WSPort.value;},
  set WSPort(v: DynamicValue) {WSPort.value = v;},
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get IECCallTime() {return IECCallTime.value;},
  set IECCallTime(v: DynamicValue) {IECCallTime.value = v;},
  get mqtt() {return mqtt.value;},
  set mqtt(v: DynamicValue) {mqtt.value = v;},
  get modbus() {return modbus.value;},
  set modbus(v: DynamicValue) {modbus.value = v;},
  get gb28181() {return gb28181.value;},
  set gb28181(v: DynamicValue) {gb28181.value = v;},
  get gbStatusList() {return gbStatusList.value;},
  set gbStatusList(v: DynamicValue) {gbStatusList.value = v;},
  get gbStatusColumns() {return gbStatusColumns.value;},
  set gbStatusColumns(v: DynamicValue) {gbStatusColumns.value = v;},
  get gbStatusTimer() {return gbStatusTimer.value;},
  set gbStatusTimer(v: DynamicValue) {gbStatusTimer.value = v;},
  get opcua() {return opcua.value;},
  set opcua(v: DynamicValue) {opcua.value = v;},
  get wrapperCol() {return wrapperCol.value;},
  set wrapperCol(v: DynamicValue) {wrapperCol.value = v;},
  get form() {return form;},
  loadGB28181Status: loadGB28181Status,
  SyncLocal: SyncLocal,
  callback: callback,
  GetSystemWeb: GetSystemWeb,
  GetSystemMqtt: GetSystemMqtt,
  SaveSystemWeb: SaveSystemWeb,
  SaveSystemMqtt: SaveSystemMqtt,
  GetSystemModbus: GetSystemModbus,
  SaveSystemModbus: SaveSystemModbus,
  GetSystemIec104: GetSystemIec104,
  saveJumpWindows: saveJumpWindows,
  SaveSystemIec104: SaveSystemIec104,
  GetSystemOpcua: GetSystemOpcua,
  SaveSystemOpcua: SaveSystemOpcua,
  GetSystemGB28181: GetSystemGB28181,
  SaveSystemGB28181: SaveSystemGB28181,
  SaveSysTime: SaveSysTime,
  TestNtpServer: TestNtpServer,
  RebootSystemFunc: RebootSystemFunc
};
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
const __i18nProxy: DynamicValue = { get locale() {return __locale.value;}, set locale(v: DynamicValue) {__locale.value = v;}, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
const __vm: DynamicValue = new Proxy(__state, {
  get(target, key) {
    if (typeof key !== "string") return undefined;
    if (key in target) return target[key];
    if (key === "$route") return __route;
    if (key === "$router") return __router;
    if (key === "$store") return __vuex.store;
    if (key === "$refs") return __refs;
    if (key === "$t") return __t;
    if (key === "$te") return __te;
    if (key === "$tc") return __t;
    if (key === "$i18n") return __i18nProxy;
    if (key === "$EventBus") return __eventBus;
    if (key === "$emit") return __emitDecl;
    if (key === "$form") return { createForm: () => __createLegacyForm() };
    return undefined;
  },
  set(target, key, value) {
    if (typeof key === "string") {
      const desc = Object.getOwnPropertyDescriptor(target, key);
      if (desc && desc.set) {(target as DynamicValue)[key] = value;return true;}
      if (!(key in target)) {target[key] = value;return true;}
    }
    return true;
  }
});
__data_moment.value = computedValue;
jump.value = {
  enable: true
};
time.value = {
  timeZone: "Asia/Shanghai",
  timeCheckType: false,
  timeNTPServer: "time.windows.com",
  timeNTPPort: 123,
  timeNTPCheckTime: 1440,
  deviceTime: "",
  setDeviceTime: ""
};
labelCol.value = {
  span: 2
};
tabKey.value = "1";
HTTPPort.value = 8081;
HTTPS_Port.value = 0;
HTTPSEnable.value = false;
DebugEnable.value = false;
HttpsKey.value = "";
HttpsCert.value = "";
WSPort.value = 10215;
messageShowLoad.value = false;
IECCallTime.value = 0;
mqtt.value = {
  isEnable: false,
  mqttCloudPlat: 1,
  BrokerHost: "",
  BrokerPort: 1883,
  UserName: "",
  PassWord: "",
  ClientID: "",
  TLS: false,
  certPath: "",
  SubscribeTopic: "",
  PublishTopic: ""
};
modbus.value = {
  port: 3000
};
gb28181.value = {
  enable: false,
  localSipPort: 5061,
  serverID: "",
  realm: "",
  serverAddr: "",
  userName: "",
  password: "",
  regExpire: 3600,
  keepaliveInterval: 60,
  maxKeepaliveRetry: 3,
  transport: "udp",
  name: "",
  manufacturer: "",
  model: "",
  gbId: "",
  codePrefix: "",
  publicIp: "",
  rtpPayloadType: 96,
  owner: "",
  civilCode: "",
  address: ""
};
gbStatusList.value = [];
gbStatusColumns.value = [{
  title: __vm.$t("SystemParams.GB28181.StatusProject"),
  dataIndex: "projectUuid"
}, {
  title: __vm.$t("SystemParams.GB28181.StatusGBID"),
  dataIndex: "gbId"
}, {
  title: __vm.$t("SystemParams.GB28181.StatusRegistered"),
  dataIndex: "registered",
  scopedSlots: {
    customRender: "registered"
  },
  width: 100
}, {
  title: __vm.$t("SystemParams.GB28181.StatusKeepalive"),
  dataIndex: "lastKeepalive"
}, {
  title: __vm.$t("SystemParams.GB28181.StatusSessions"),
  dataIndex: "sessions",
  width: 90
}];
gbStatusTimer.value = null;
opcua.value = {
  publish_enable: true,
  require_external_cert: false,
  allow_anonymous: false,
  allow_username: true,
  security_policy_none: true,
  security_policies: ["None", "Basic128Rsa15", "Basic256", "Basic256Sha256", "Aes128Sha256RsaOaep", "Aes256Sha256RsaPss"],
  message_security_modes: ["None", "Sign", "SignAndEncrypt"],
  insecure_skip_verify: true,
  server_diagnostics: true,
  server_name: "ismopcua",
  product_URI: "https://www.ismctl.com",
  product_name: "ISM OPC UA Publisher2034",
  manufacturer_name: "ISM",
  host: "127.0.0.1",
  port: "4841",
  cert: "conf/192.168.199.120.crt",
  key: "conf/192.168.199.120.key",
  username: "ismopcua",
  password: "ism123456"
};
wrapperCol.value = {
  span: 10
};
__onBeforeUnmount(function () {
  __vm.gbStatusTimer && (clearInterval(__vm.gbStatusTimer), __vm.gbStatusTimer = null);
});
(() => {
  var componentInstance = __vm;
  __vm.GetSystemWeb();
  __vm.loadGB28181Status();
  __vm.gbStatusTimer = setInterval(function () {
    return componentInstance.loadGB28181Status();
  }, 5000);
})();
defineExpose(__vm);</script>
<style src="@/styles/views/system/SystemParams.css"></style>
