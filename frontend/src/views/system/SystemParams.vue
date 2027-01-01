<template>
<a-card>
  <a-spin :spinning="messageShowLoad">
    <a-tabs default-active-key="0" @change="callback">
      <a-tab-pane key="0">
        <span style="font-size: 20px" slot="tab">
          <icon-font type="icon-shijian-copy">
          </icon-font>
          {{ $t('SystemParams.SystemTime.title') }}</span>
          <a-form style="padding: 10px" layout="vertical">
            <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.SystemTime.TimeZone')">
              <a-select v-model="time.timeZone">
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
                                                                                                                  <a-input disabled="disabled" v-model="time.deviceTime">
                                                                                                                  </a-input>
                                                                                                                </a-form-item>
                                                                                                                <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.SystemTime.CheckType')">
                                                                                                                  <a-switch :checked-children="$t('SystemParams.SystemTime.CheckNTP')" :un-checked-children="$t('SystemParams.SystemTime.CheckHandle')" v-model="time.timeCheckType">
                                                                                                                  </a-switch>
                                                                                                                </a-form-item>
                                                                                                                <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.SystemTime.NtpServer')">
                                                                                                                  <a-input v-model="time.timeNTPServer">
                                                                                                                  </a-input>
                                                                                                                </a-form-item>
                                                                                                                <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.SystemTime.NtpPort')">
                                                                                                                  <a-input v-model="time.timeNTPPort">
                                                                                                                  </a-input>
                                                                                                                </a-form-item>
                                                                                                                <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.SystemTime.SetTime')">
                                                                                                                  <a-row :gutter="24">
                                                                                                                    <a-col :span="18">
                                                                                                                      <a-date-picker style="width: 100%" show-time="" :defaultValue="moment()" valueFormat="YYYY-MM-DD HH:mm:ss" format="YYYY-MM-DD HH:mm:ss" v-model="time.setDeviceTime">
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
                                                                                                                    <span style="font-size: 20px" slot="tab">
                                                                                                                      <icon-font type="icon-xitongshezhi">
                                                                                                                      </icon-font>
                                                                                                                      {{ $t('SystemParams.System.title') }}</span>
                                                                                                                      <a-form style="padding: 10px" layout="vertical">
                                                                                                                        <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.System.WebSocketPort')">
                                                                                                                          <a-input v-model="WSPort">
                                                                                                                          </a-input>
                                                                                                                        </a-form-item>
                                                                                                                        <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.System.HttpPort')">
                                                                                                                          <a-input v-model="HTTPPort">
                                                                                                                          </a-input>
                                                                                                                        </a-form-item>
                                                                                                                        <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.System.HttpsEnable')">
                                                                                                                          <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model="HTTPSEnable">
                                                                                                                          </a-switch>
                                                                                                                        </a-form-item>
                                                                                                                        <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.System.HttpsPort')">
                                                                                                                          <a-input v-model="HTTPS_Port">
                                                                                                                          </a-input>
                                                                                                                        </a-form-item>
                                                                                                                        <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.System.HttpsCert')">
                                                                                                                          <a-input v-model="HttpsCert">
                                                                                                                          </a-input>
                                                                                                                        </a-form-item>
                                                                                                                        <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.System.HttpsKey')">
                                                                                                                          <a-input v-model="HttpsKey">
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
                                                                                                                          <span style="font-size: 20px" slot="tab">
                                                                                                                            <icon-font type="icon-mqttx">
                                                                                                                            </icon-font>
                                                                                                                            {{ $t('SystemParams.Mqtt.title') }}</span>
                                                                                                                            <a-form style="padding: 10px" layout="vertical">
                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Mqtt.mqttCloudPlat')">
                                                                                                                                <a-input :disabled="true" :value="$t('SystemParams.Mqtt.supportedBrokerOnly')">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Mqtt.mqttEnable')">
                                                                                                                                <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model="mqtt.isEnable">
                                                                                                                                </a-switch>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Mqtt.BrokerHost')">
                                                                                                                                <a-input v-model="mqtt.BrokerHost">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Mqtt.BrokerPort')">
                                                                                                                                <a-input v-model="mqtt.BrokerPort">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Mqtt.BrokerUser')">
                                                                                                                                <a-input v-model="mqtt.UserName">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Mqtt.BrokerPassword')">
                                                                                                                                <a-input v-model="mqtt.PassWord">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Mqtt.BrokerClientID')">
                                                                                                                                <a-input v-model="mqtt.ClientID">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Mqtt.ttsEnable')">
                                                                                                                                <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model="mqtt.TLS">
                                                                                                                                </a-switch>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Mqtt.SubscribeTopic')">
                                                                                                                                <a-input v-model="mqtt.SubscribeTopic">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Mqtt.PublishTopic')">
                                                                                                                                <a-input v-model="mqtt.PublishTopic">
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
                                                                                                                                <span style="font-size: 20px" slot="tab">
                                                                                                                                  <icon-font type="icon-DTUkongzhiqi">
                                                                                                                                  </icon-font>
                                                                                                                                  {{ $t('SystemParams.Modbus.title') }}</span>
                                                                                                                                  <a-form style="padding: 10px" layout="vertical">
                                                                                                                                    <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Modbus.DTUPort')">
                                                                                                                                      <a-input v-model="modbus.port">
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
                                                                                                                                      <span style="font-size: 20px" slot="tab">
                                                                                                                                        <icon-font type="icon-zhaohuan">
                                                                                                                                        </icon-font>
                                                                                                                                        {{ $t('SystemParams.IEC104.title') }}</span>
                                                                                                                                        <a-form style="padding: 10px" layout="vertical">
                                                                                                                                          <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.IEC104.CallTime')">
                                                                                                                                            <a-input v-model="IECCallTime">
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
                                                                                                                                            <span style="font-size: 20px" slot="tab">
                                                                                                                                              <icon-font type="icon-tiaozhuanjiedian">
                                                                                                                                              </icon-font>
                                                                                                                                              {{ $t('SystemParams.PageJump.title') }}</span>
                                                                                                                                              <a-form style="padding: 10px" layout="vertical">
                                                                                                                                                <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.PageJump.jump')">
                                                                                                                                                  <a-switch :checked-children="$t('SystemParams.PageJump.jumpEnable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model="jump.enable">
                                                                                                                                                  </a-switch>
                                                                                                                                                </a-form-item>
                                                                                                                                                <a-form-item :label-col="{span:4}" :wrapper-col="{span:7}" label="    ">
                                                                                                                                                  <a-button type="primary" @click="saveJumpWindows">
                                                                                                                                                    {{ $t('AlarmTips.Save') }}</a-button>
                                                                                                                                                  </a-form-item>
                                                                                                                                                </a-form>
                                                                                                                                              </a-tab-pane>
                                                                                                                                              <a-tab-pane key="6">
                                                                                                                                                <span style="font-size: 20px" slot="tab">
                                                                                                                                                  <icon-font type="icon-opcUa">
                                                                                                                                                  </icon-font>
                                                                                                                                                  {{ $t('SystemParams.Opcua.title') }}</span>
                                                                                                                                                  <a-form style="padding: 10px" layout="vertical">
                                                                                                                                                    <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.publish_enable')">
                                                                                                                                                      <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model="opcua.publish_enable">
                                                                                                                                                      </a-switch>
                                                                                                                                                    </a-form-item>
                                                                                                                                                    <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.require_external_cert')">
                                                                                                                                                      <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model="opcua.require_external_cert">
                                                                                                                                                      </a-switch>
                                                                                                                                                    </a-form-item>
                                                                                                                                                    <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.allow_anonymous')">
                                                                                                                                                      <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model="opcua.allow_anonymous">
                                                                                                                                                      </a-switch>
                                                                                                                                                    </a-form-item>
                                                                                                                                                    <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.allow_username')">
                                                                                                                                                      <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model="opcua.allow_username">
                                                                                                                                                      </a-switch>
                                                                                                                                                    </a-form-item>
                                                                                                                                                    <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.security_policy_none')">
                                                                                                                                                      <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model="opcua.security_policy_none">
                                                                                                                                                      </a-switch>
                                                                                                                                                    </a-form-item>
                                                                                                                                                    <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.security_policies')">
                                                                                                                                                      <a-select mode="multiple" :placeholder="$t('SystemParams.Opcua.select_policies')" v-model="opcua.security_policies">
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
                                                                                                                                                                  <a-select mode="multiple" :placeholder="$t('SystemParams.Opcua.select_modes')" v-model="opcua.message_security_modes">
                                                                                                                                                                    <a-select-option value="None">
                                                                                                                                                                      None</a-select-option>
                                                                                                                                                                      <a-select-option value="Sign">
                                                                                                                                                                        Sign</a-select-option>
                                                                                                                                                                        <a-select-option value="SignAndEncrypt">
                                                                                                                                                                          SignAndEncrypt</a-select-option>
                                                                                                                                                                        </a-select>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.insecure_skip_verify')">
                                                                                                                                                                        <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model="opcua.insecure_skip_verify">
                                                                                                                                                                        </a-switch>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.server_diagnostics')">
                                                                                                                                                                        <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model="opcua.server_diagnostics">
                                                                                                                                                                        </a-switch>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.server_name')">
                                                                                                                                                                        <a-input v-model="opcua.server_name">
                                                                                                                                                                        </a-input>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.product_URI')">
                                                                                                                                                                        <a-input v-model="opcua.product_URI">
                                                                                                                                                                        </a-input>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.product_name')">
                                                                                                                                                                        <a-input v-model="opcua.product_name">
                                                                                                                                                                        </a-input>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.manufacturer_name')">
                                                                                                                                                                        <a-input v-model="opcua.manufacturer_name">
                                                                                                                                                                        </a-input>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.host')">
                                                                                                                                                                        <a-input v-model="opcua.host">
                                                                                                                                                                        </a-input>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.port')">
                                                                                                                                                                        <a-input v-model="opcua.port">
                                                                                                                                                                        </a-input>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.cert')">
                                                                                                                                                                        <a-input v-model="opcua.cert">
                                                                                                                                                                        </a-input>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.key')">
                                                                                                                                                                        <a-input v-model="opcua.key">
                                                                                                                                                                        </a-input>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.username')">
                                                                                                                                                                        <a-input v-model="opcua.username">
                                                                                                                                                                        </a-input>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Opcua.password')">
                                                                                                                                                                        <a-input v-model="opcua.password">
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
                                                                                                                                                                        <span style="font-size: 20px" slot="tab">
                                                                                                                                                                          <icon-font type="icon-shipin">
                                                                                                                                                                          </icon-font>
                                                                                                                                                                          {{ $t('SystemParams.GB28181.title') }}</span>
                                                                                                                                                                          <a-form style="padding: 10px" layout="vertical">
                                                                                                                                                                            <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.Enable')">
                                                                                                                                                                              <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model="gb28181.enable">
                                                                                                                                                                              </a-switch>
                                                                                                                                                                            </a-form-item>
                                                                                                                                                                            <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.EnableTip')">
                                                                                                                                                                              <span style="color: #999">
                                                                                                                                                                                {{ $t('SystemParams.GB28181.EnableTipDesc') }}</span>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.LocalSipPort')">
                                                                                                                                                                                <a-input v-model="gb28181.localSipPort">
                                                                                                                                                                                </a-input>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.ServerID')">
                                                                                                                                                                                <a-input v-model="gb28181.serverID">
                                                                                                                                                                                </a-input>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.Realm')">
                                                                                                                                                                                <a-input v-model="gb28181.realm">
                                                                                                                                                                                </a-input>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.ServerAddr')">
                                                                                                                                                                                <a-input :placeholder="$t('SystemParams.GB28181.ServerAddrTip')" v-model="gb28181.serverAddr">
                                                                                                                                                                                </a-input>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.GBID')">
                                                                                                                                                                                <a-input v-model="gb28181.gbId">
                                                                                                                                                                                </a-input>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.UserName')">
                                                                                                                                                                                <a-input v-model="gb28181.userName">
                                                                                                                                                                                </a-input>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.Password')">
                                                                                                                                                                                <a-input type="password" v-model="gb28181.password">
                                                                                                                                                                                </a-input>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.CodePrefix')">
                                                                                                                                                                                <a-input :placeholder="$t('SystemParams.GB28181.CodePrefixTip')" v-model="gb28181.codePrefix">
                                                                                                                                                                                </a-input>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.Transport')">
                                                                                                                                                                                <a-select v-model="gb28181.transport">
                                                                                                                                                                                  <a-select-option value="udp">
                                                                                                                                                                                    UDP</a-select-option>
                                                                                                                                                                                    <a-select-option value="tcp" disabled="">
                                                                                                                                                                                      TCP（暂不支持）</a-select-option>
                                                                                                                                                                                    </a-select>
                                                                                                                                                                                  </a-form-item>
                                                                                                                                                                                  <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.RegExpire')">
                                                                                                                                                                                    <a-input v-model="gb28181.regExpire">
                                                                                                                                                                                    </a-input>
                                                                                                                                                                                  </a-form-item>
                                                                                                                                                                                  <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.KeepaliveInterval')">
                                                                                                                                                                                    <a-input v-model="gb28181.keepaliveInterval">
                                                                                                                                                                                    </a-input>
                                                                                                                                                                                  </a-form-item>
                                                                                                                                                                                  <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.MaxKeepaliveRetry')">
                                                                                                                                                                                    <a-input v-model="gb28181.maxKeepaliveRetry">
                                                                                                                                                                                    </a-input>
                                                                                                                                                                                  </a-form-item>
                                                                                                                                                                                  <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.PublicIP')">
                                                                                                                                                                                    <a-input :placeholder="$t('SystemParams.GB28181.PublicIPTip')" v-model="gb28181.publicIp">
                                                                                                                                                                                    </a-input>
                                                                                                                                                                                  </a-form-item>
                                                                                                                                                                                  <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.RtpPayloadType')">
                                                                                                                                                                                    <a-input-number :min="0" :max="127" v-model="gb28181.rtpPayloadType">
                                                                                                                                                                                    </a-input-number>
                                                                                                                                                                                  </a-form-item>
                                                                                                                                                                                  <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.CivilCode')">
                                                                                                                                                                                    <a-input v-model="gb28181.civilCode">
                                                                                                                                                                                    </a-input>
                                                                                                                                                                                  </a-form-item>
                                                                                                                                                                                  <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.Address')">
                                                                                                                                                                                    <a-input v-model="gb28181.address">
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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as systemApi from "@/api/services/SystemApi";
import * as dateTime from "@/utils/modules/DateTime";
import moment from "moment";
const computedValue: any = moment;
export default defineLooseComponent({
  name: "SystemParams",
  data: function(this: any) {
    return {
      moment: computedValue.a,
      jump: {
        enable: true
      },
      time: {
        timeZone: "Asia/Shanghai",
        timeCheckType: false,
        timeNTPServer: "time.windows.com",
        timeNTPPort: 123,
        timeNTPCheckTime: 1440,
        deviceTime: "",
        setDeviceTime: ""
      },
      labelCol: {
        span: 2
      },
      tabKey: "1",
      HTTPPort: 8081,
      HTTPS_Port: 0,
      HTTPSEnable: false,
      DebugEnable: false,
      HttpsKey: "",
      HttpsCert: "",
      WSPort: 10215,
      messageShowLoad: false,
      IECCallTime: 0,
      mqtt: {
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
      },
      modbus: {
        port: 3000
      },
      gb28181: {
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
      },
      gbStatusList: [],
      gbStatusColumns: [{
        title: this.$t("SystemParams.GB28181.StatusProject"),
        dataIndex: "projectUuid"
      }, {
        title: this.$t("SystemParams.GB28181.StatusGBID"),
        dataIndex: "gbId"
      }, {
        title: this.$t("SystemParams.GB28181.StatusRegistered"),
        dataIndex: "registered",
        scopedSlots: {
          customRender: "registered"
        },
        width: 100
      }, {
        title: this.$t("SystemParams.GB28181.StatusKeepalive"),
        dataIndex: "lastKeepalive"
      }, {
        title: this.$t("SystemParams.GB28181.StatusSessions"),
        dataIndex: "sessions",
        width: 90
      }],
      gbStatusTimer: null,
      opcua: {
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
      },
      wrapperCol: {
        span: 10
      }
    };
  },
  components: {},
  created: function(this: any) {
    var componentInstance = this;
    this.GetSystemWeb();
    this.loadGB28181Status();
    this.gbStatusTimer = setInterval(function(this: any) {
      return componentInstance.loadGB28181Status();
    }, 5000);
  },
  beforeDestroy: function(this: any) {
    this.gbStatusTimer && (clearInterval(this.gbStatusTimer), this.gbStatusTimer = null);
  },
  methods: {
    loadGB28181Status: function(this: any) {
      var componentInstanceSecondary = this;
      systemApi.getGb28181Status().then(function(this: any, codeValue?: any) {
        codeValue && codeValue.code === 0 && Array.isArray(codeValue.result) && (componentInstanceSecondary.gbStatusList = codeValue.result);
      }).catch(function(this: any) {});
    },
    SyncLocal: function(this: any) {
      this.time.setDeviceTime = dateTime.formatDateTime(Date.now(), "YYYY-MM-DD HH:mm:ss");
    },
    callback: function(this: any, fieldValueSecondary?: any) {
      fieldValueSecondary == 1 || fieldValueSecondary == 0 ? this.GetSystemWeb() : fieldValueSecondary == 2 ? this.GetSystemMqtt() : fieldValueSecondary == 3 ? this.GetSystemModbus() : fieldValueSecondary == 4 ? this.GetSystemIec104() : fieldValueSecondary == 6 ? this.GetSystemOpcua() : fieldValueSecondary == 7 && this.GetSystemGB28181();
    },
    GetSystemWeb: function(this: any) {
      var componentInstanceTertiary = this,
        debugEnableRecord: Record<string, any> = {
          DebugEnable: this.DebugEnable
        };
      this.messageShowLoad = true;
      systemApi.getSystemWebData(debugEnableRecord).then(function(this: any, response?: any) {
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
      }).catch(function(this: any, itemValue?: any) {
        componentInstanceTertiary.messageShowLoad = false;
        componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("loginPage.serverError"), 3);
      });
    },
    GetSystemMqtt: function(this: any) {
      var componentInstanceQuaternary = this;
      this.messageShowLoad = true;
      systemApi.getSystemMqttData().then(function(this: any, responseSecondary?: any) {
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
      }).catch(function(this: any, currentValue?: any) {
        componentInstanceQuaternary.messageShowLoad = false;
        componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("loginPage.serverError"), 3);
      });
    },
    SaveSystemWeb: function(this: any) {
      var componentInstanceQuinary = this,
        hTTPPortRecord: Record<string, any> = {
          HTTPPort: parseInt(componentInstanceQuinary.HTTPPort),
          WSPort: parseInt(componentInstanceQuinary.WSPort),
          HTTPsPort: parseInt(componentInstanceQuinary.HTTPS_Port),
          HTTPSEnable: componentInstanceQuinary.HTTPSEnable,
          HttpsKey: componentInstanceQuinary.HttpsKey,
          HttpsCert: componentInstanceQuinary.HttpsCert
        };
      this.messageShowLoad = true;
      systemApi.saveSystemWebData(hTTPPortRecord).then(function(this: any, responseTertiary?: any) {
        componentInstanceQuinary.messageShowLoad = false;
        responseTertiary.data.code == 0 ? componentInstanceQuinary.$message.success(componentInstanceQuinary.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("NetWork.SystemNetwork.SaveFailed"), 3);
      }).catch(function(this: any, fieldValue?: any) {
        componentInstanceQuinary.messageShowLoad = false;
        componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
      });
    },
    SaveSystemMqtt: function(this: any) {
      var componentInstanceSenary = this;
      if (-1 != componentInstanceSenary.mqtt.SubscribeTopic.indexOf("${ClientID}") && -1 != componentInstanceSenary.mqtt.PublishTopic.indexOf("${ClientID}")) {
        var isEnableRecord: Record<string, any> = {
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
        this.messageShowLoad = true;
        systemApi.saveSystemMqttData(isEnableRecord).then(function(this: any, responseQuaternary?: any) {
          componentInstanceSenary.messageShowLoad = false;
          responseQuaternary.data.code == 0 ? componentInstanceSenary.$message.success(componentInstanceSenary.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : componentInstanceSenary.$message.error(componentInstanceSenary.$t("NetWork.SystemNetwork.SaveFailed"), 3);
        }).catch(function(this: any, entryValue?: any) {
          componentInstanceSenary.messageShowLoad = false;
          componentInstanceSenary.$message.error(componentInstanceSenary.$t("loginPage.serverError"), 3);
        });
      } else componentInstanceSenary.$message.error(componentInstanceSenary.$t("SystemParams.Mqtt.TopicError"), 3);
    },
    GetSystemModbus: function(this: any) {
      var componentInstanceSeptenary = this,
        debugEnableRecordSecondary: Record<string, any> = {
          DebugEnable: this.DebugEnable
        };
      this.messageShowLoad = true;
      systemApi.getSystemModbusData(debugEnableRecordSecondary).then(function(this: any, responseQuinary?: any) {
        componentInstanceSeptenary.messageShowLoad = false;
        componentInstanceSeptenary.modbus.port = responseQuinary.data.result.modbusServerPort;
      }).catch(function(this: any, dataValue?: any) {
        componentInstanceSeptenary.messageShowLoad = false;
        componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("loginPage.serverError"), 3);
      });
    },
    SaveSystemModbus: function(this: any) {
      var componentInstanceOctonary = this,
        modbusServerPortRecord: Record<string, any> = {
          ModbusServerPort: parseInt(componentInstanceOctonary.modbus.port)
        };
      this.messageShowLoad = true;
      systemApi.saveSystemModbusData(modbusServerPortRecord).then(function(this: any, responseSenary?: any) {
        componentInstanceOctonary.messageShowLoad = false;
        responseSenary.data.code == 0 ? componentInstanceOctonary.$message.success(componentInstanceOctonary.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : componentInstanceOctonary.$message.error(componentInstanceOctonary.$t("NetWork.SystemNetwork.SaveFailed"), 3);
      }).catch(function(this: any, optionValue?: any) {
        componentInstanceOctonary.messageShowLoad = false;
        componentInstanceOctonary.$message.error(componentInstanceOctonary.$t("loginPage.serverError"), 3);
      });
    },
    GetSystemIec104: function(this: any) {
      var componentInstanceNonary = this,
        debugEnableRecordTertiary: Record<string, any> = {
          DebugEnable: this.DebugEnable
        };
      this.messageShowLoad = true;
      systemApi.getSystemModbusData(debugEnableRecordTertiary).then(function(this: any, responseSeptenary?: any) {
        componentInstanceNonary.messageShowLoad = false;
        componentInstanceNonary.IECCallTime = responseSeptenary.data.result.iec104calldelaytime;
      }).catch(function(this: any, inputValue?: any) {
        componentInstanceNonary.messageShowLoad = false;
        componentInstanceNonary.$message.error(componentInstanceNonary.$t("loginPage.serverError"), 3);
      });
    },
    saveJumpWindows: function(this: any) {
      var enableRecord: Record<string, any> = {
        enable: this.jump.enable
      };
      localStorage.setItem("JumpWindow", JSON.stringify(enableRecord));
      this.$message.success(this.$t("AlarmTips.SaveSuccess"));
    },
    SaveSystemIec104: function(this: any) {
      var componentInstanceDenary = this,
        modbusServerPortRecordSecondary: Record<string, any> = {
          ModbusServerPort: parseInt(componentInstanceDenary.modbus.port),
          iec104calldelaytime: parseInt(componentInstanceDenary.IECCallTime)
        };
      this.messageShowLoad = true;
      systemApi.saveSystemModbusData(modbusServerPortRecordSecondary).then(function(this: any, responseOctonary?: any) {
        componentInstanceDenary.messageShowLoad = false;
        responseOctonary.data.code == 0 ? componentInstanceDenary.$message.success(componentInstanceDenary.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : componentInstanceDenary.$message.error(componentInstanceDenary.$t("NetWork.SystemNetwork.SaveFailed"), 3);
      }).catch(function(this: any, cellValue?: any) {
        componentInstanceDenary.messageShowLoad = false;
        componentInstanceDenary.$message.error(componentInstanceDenary.$t("loginPage.serverError"), 3);
      });
    },
    GetSystemOpcua: function(this: any) {
      var componentInstanceAuxiliary = this;
      this.messageShowLoad = true;
      systemApi.opcuaServerConfig().then(function(this: any, responseNonary?: any) {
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
      }).catch(function(this: any, rowValue?: any) {
        componentInstanceAuxiliary.messageShowLoad = false;
        componentInstanceAuxiliary.$message.error(componentInstanceAuxiliary.$t("loginPage.serverError"), 3);
      });
    },
    SaveSystemOpcua: function(this: any) {
      var componentInstanceAlternate = this,
        opcua_publish_enableRecord: Record<string, any> = {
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
      this.messageShowLoad = true;
      systemApi.opcuaServerConfigSet(opcua_publish_enableRecord).then(function(this: any, responseDenary?: any) {
        componentInstanceAlternate.messageShowLoad = false;
        responseDenary.data.code == 0 ? componentInstanceAlternate.$message.success(componentInstanceAlternate.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : componentInstanceAlternate.$message.error(componentInstanceAlternate.$t("NetWork.SystemNetwork.SaveFailed"), 3);
      }).catch(function(this: any, payloadValue?: any) {
        componentInstanceAlternate.messageShowLoad = false;
        componentInstanceAlternate.$message.error(componentInstanceAlternate.$t("loginPage.serverError"), 3);
      });
    },
    GetSystemGB28181: function(this: any) {
      var componentInstanceBackup = this;
      this.messageShowLoad = true;
      systemApi.getGb28181Data().then(function(this: any, responseAuxiliary?: any) {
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
      }).catch(function(this: any, fieldValueTertiary?: any) {
        componentInstanceBackup.messageShowLoad = false;
        componentInstanceBackup.$message.error(componentInstanceBackup.$t("loginPage.serverError"), 3);
      });
    },
    SaveSystemGB28181: function(this: any) {
      var componentInstanceCached = this,
        enableRecordSecondary: Record<string, any> = {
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
      this.messageShowLoad = true;
      systemApi.saveGb28181Data(enableRecordSecondary).then(function(this: any, responseAlternate?: any) {
        if (componentInstanceCached.messageShowLoad = false, responseAlternate.data.code == 0) componentInstanceCached.$message.success(componentInstanceCached.$t("NetWork.SystemNetwork.SaveSuccess"), 3);else {
          var selectedValue = responseAlternate.data && responseAlternate.data.result ? responseAlternate.data.result : "";
          componentInstanceCached.$message.error(selectedValue || componentInstanceCached.$t("NetWork.SystemNetwork.SaveFailed"), 5);
        }
      }).catch(function(this: any, fieldValueQuaternary?: any) {
        componentInstanceCached.messageShowLoad = false;
        componentInstanceCached.$message.error(componentInstanceCached.$t("loginPage.serverError"), 3);
      });
    },
    SaveSysTime: function(this: any) {
      var componentInstanceCandidate = this,
        timeZoneRecord: Record<string, any> = {
          TimeZone: componentInstanceCandidate.time.timeZone,
          CheckType: componentInstanceCandidate.time.timeCheckType ? 1 : 0,
          NTPServer: componentInstanceCandidate.time.timeNTPServer,
          NTPPort: parseInt(componentInstanceCandidate.time.timeNTPPort),
          NTPCheckTime: parseInt(componentInstanceCandidate.time.timeNTPCheckTime),
          SetTime: componentInstanceCandidate.time.setDeviceTime
        };
      this.messageShowLoad = true;
      systemApi.saveSystemTimeConfig(timeZoneRecord).then(function(this: any, responseBackup?: any) {
        componentInstanceCandidate.messageShowLoad = false;
        responseBackup.data.code == 0 ? (componentInstanceCandidate.$store.state.setting.siteTimeZone = componentInstanceCandidate.time.timeZone, dateTime.formatDateTimeLocalized(componentInstanceCandidate.time.timeZone), componentInstanceCandidate.$message.success(componentInstanceCandidate.$t("NetWork.SystemNetwork.SaveSuccess"), 3)) : componentInstanceCandidate.$message.error(componentInstanceCandidate.$t("NetWork.SystemNetwork.SaveFailed"), 3);
      }).catch(function(this: any, fieldValueQuinary?: any) {
        componentInstanceCandidate.messageShowLoad = false;
        componentInstanceCandidate.$message.error(componentInstanceCandidate.$t("loginPage.serverError"), 3);
      });
    },
    TestNtpServer: function(this: any) {
      var componentInstanceCaptured = this,
        nTPServerRecord: Record<string, any> = {
          NTPServer: componentInstanceCaptured.time.timeNTPServer,
          NTPPort: parseInt(componentInstanceCaptured.time.timeNTPPort)
        };
      this.messageShowLoad = true;
      systemApi.testNtpServer(nTPServerRecord).then(function(this: any, responseCached?: any) {
        componentInstanceCaptured.messageShowLoad = false;
        responseCached.data.code == 0 ? componentInstanceCaptured.$message.success(componentInstanceCaptured.$t("SystemParams.SystemTime.TestNtpSuccess"), 3) : componentInstanceCaptured.$message.error(componentInstanceCaptured.$t("SystemParams.SystemTime.TestNtpError"), 3);
      }).catch(function(this: any, fieldValueSenary?: any) {
        componentInstanceCaptured.messageShowLoad = false;
        componentInstanceCaptured.$message.error(componentInstanceCaptured.$t("SystemParams.SystemTime.TestNtpError"), 3);
      });
    },
    RebootSystemFunc: function(this: any) {
      var componentInstanceCombined = this;
      componentInstanceCombined.messageShowLoad = true;
      systemApi.rebootIsmSystem().then(function(this: any, responseCandidate?: any) {
        responseCandidate.data.code == 0 || -5 == responseCandidate.data.code ? componentInstanceCombined.$message.success(componentInstanceCombined.$t("NetWork.SystemNetwork.RebootSuccess")) : componentInstanceCombined.$message.error(componentInstanceCombined.$t("NetWork.SystemNetwork.RebootFailed"));
      }).catch(function(this: any, fieldValueSeptenary?: any) {
        componentInstanceCombined.messageShowLoad = false;
        componentInstanceCombined.$message.success(componentInstanceCombined.$t("NetWork.SystemNetwork.RebootSuccess"));
      }).finally(function(this: any) {
        componentInstanceCombined.messageShowLoad = false;
      });
    }
  }
});
</script>
<style src="@/styles/views/system/SystemParams.css"></style>

