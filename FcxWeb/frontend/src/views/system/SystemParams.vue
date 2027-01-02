<template>

<a-card class="view-system-params">
  <a-spin :spinning="messageShowLoad">
    <a-tabs default-active-key="0" @change="callback">
      <a-tab-pane key="0">
        <template #tab><span class="u-font-size-20px" >
          <icon-font type="icon-shijian-copy">
          </icon-font>
          {{ $t('SystemParams.SystemTime.title') }}</span></template>
          <a-form class="u-padding-10px" layout="vertical">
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
                                                                                                                      <a-date-picker class="u-width-100pct" show-time="" :defaultValue="dayjs()" valueFormat="YYYY-MM-DD HH:mm:ss" format="YYYY-MM-DD HH:mm:ss" v-model:value="time.setDeviceTime">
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
                                                                                                                      <a-button class="u-margin-left-8px" type="default" @click="TestNtpServer">
                                                                                                                        {{ $t('SystemParams.SystemTime.TestNtp') }}</a-button>
                                                                                                                      </a-form-item>
                                                                                                                    </a-form>
                                                                                                                  </a-tab-pane>
                                                                                                                  <a-tab-pane key="1">
                                                                                                                    <template #tab><span class="u-font-size-20px" >
                                                                                                                      <icon-font type="icon-xitongshezhi">
                                                                                                                      </icon-font>
                                                                                                                      {{ $t('SystemParams.System.title') }}</span></template>
                                                                                                                      <a-form class="u-padding-10px" layout="vertical">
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
                                                                                                                            <a-button class="u-margin-left-8px" type="default" @click="RebootSystemFunc">
                                                                                                                              {{ $t('NetWork.SystemNetwork.Reboot') }}</a-button>
                                                                                                                            </a-form-item>
                                                                                                                          </a-form>
                                                                                                                        </a-tab-pane>
                                                                                                                        <a-tab-pane key="2">
                                                                                                                          <template #tab><span class="u-font-size-20px" >
                                                                                                                            <icon-font type="icon-mqttx">
                                                                                                                            </icon-font>
                                                                                                                            {{ $t('SystemParams.Mqtt.title') }}</span></template>
                                                                                                                            <a-form class="u-padding-10px" layout="vertical">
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
                                                                                                                                  <a-button class="u-margin-left-8px" type="default" @click="RebootSystemFunc">
                                                                                                                                    {{ $t('NetWork.SystemNetwork.Reboot') }}</a-button>
                                                                                                                                  </a-form-item>
                                                                                                                                </a-form>
                                                                                                                              </a-tab-pane>
                                                                                                                              <a-tab-pane key="3">
                                                                                                                                <template #tab><span class="u-font-size-20px" >
                                                                                                                                  <icon-font type="icon-DTUkongzhiqi">
                                                                                                                                  </icon-font>
                                                                                                                                  {{ $t('SystemParams.Modbus.title') }}</span></template>
                                                                                                                                  <a-form class="u-padding-10px" layout="vertical">
                                                                                                                                    <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Modbus.DTUPort')">
                                                                                                                                      <a-input v-model:value="modbus.port">
                                                                                                                                      </a-input>
                                                                                                                                    </a-form-item>
                                                                                                                                    <a-form-item :label-col="{span:4}" :wrapper-col="{span:7}" label="    ">
                                                                                                                                      <a-button type="primary" @click="SaveSystemModbus">
                                                                                                                                        {{ $t('AlarmTips.Save') }}</a-button>
                                                                                                                                        <a-button class="u-margin-left-8px" type="default" @click="RebootSystemFunc">
                                                                                                                                          {{ $t('NetWork.SystemNetwork.Reboot') }}</a-button>
                                                                                                                                        </a-form-item>
                                                                                                                                      </a-form>
                                                                                                                                    </a-tab-pane>
                                                                                                                                    <a-tab-pane key="4">
                                                                                                                                      <template #tab><span class="u-font-size-20px" >
                                                                                                                                        <icon-font type="icon-zhaohuan">
                                                                                                                                        </icon-font>
                                                                                                                                        {{ $t('SystemParams.IEC104.title') }}</span></template>
                                                                                                                                        <a-form class="u-padding-10px" layout="vertical">
                                                                                                                                          <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.IEC104.CallTime')">
                                                                                                                                            <a-input v-model:value="IECCallTime">
                                                                                                                                            </a-input>
                                                                                                                                          </a-form-item>
                                                                                                                                          <a-form-item :label-col="{span:4}" :wrapper-col="{span:7}" label="    ">
                                                                                                                                            <a-button type="primary" @click="SaveSystemIec104">
                                                                                                                                              {{ $t('AlarmTips.Save') }}</a-button>
                                                                                                                                              <a-button class="u-margin-left-8px" type="default" @click="RebootSystemFunc">
                                                                                                                                                {{ $t('NetWork.SystemNetwork.Reboot') }}</a-button>
                                                                                                                                              </a-form-item>
                                                                                                                                            </a-form>
                                                                                                                                          </a-tab-pane>
                                                                                                                                          <a-tab-pane key="5">
                                                                                                                                            <template #tab><span class="u-font-size-20px" >
                                                                                                                                              <icon-font type="icon-tiaozhuanjiedian">
                                                                                                                                              </icon-font>
                                                                                                                                              {{ $t('SystemParams.PageJump.title') }}</span></template>
                                                                                                                                              <a-form class="u-padding-10px" layout="vertical">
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
                                                                                                                                                <template #tab><span class="u-font-size-20px" >
                                                                                                                                                  <icon-font type="icon-opcUa">
                                                                                                                                                  </icon-font>
                                                                                                                                                  {{ $t('SystemParams.Opcua.title') }}</span></template>
                                                                                                                                                  <a-form class="u-padding-10px" layout="vertical">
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
                                                                                                                                                                          <a-button class="u-margin-left-8px" type="default" @click="RebootSystemFunc">
                                                                                                                                                                            {{ $t('NetWork.SystemNetwork.Reboot') }}</a-button>
                                                                                                                                                                          </a-form-item>
                                                                                                                                                                        </a-form>
                                                                                                                                                                      </a-tab-pane>
                                                                                                                                                                      <a-tab-pane key="7">
                                                                                                                                                                        <template #tab><span class="u-font-size-20px" >
                                                                                                                                                                          <icon-font type="icon-shipin">
                                                                                                                                                                          </icon-font>
                                                                                                                                                                          {{ $t('SystemParams.GB28181.title') }}</span></template>
                                                                                                                                                                          <a-form class="u-padding-10px" layout="vertical">
                                                                                                                                                                            <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.Enable')">
                                                                                                                                                                              <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model:checked="gb28181.enable">
                                                                                                                                                                              </a-switch>
                                                                                                                                                                            </a-form-item>
                                                                                                                                                                            <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.EnableTip')">
                                                                                                                                                                              <span class="u-color-999">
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
                                                                                                                                                                                    <a-table class="u-margin-top-8px" :columns="gbStatusColumns" :data-source="gbStatusList" row-key="projectUuid" size="small" :pagination="false">
                                                                                                                                                                                      <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;registered&quot;) || column.key === &quot;registered&quot; || column.dataIndex === &quot;registered&quot; || column.slotName === &quot;registered&quot;">
                                                                                                                                                                                        <a-tag :color="text?'green':'red'">
                                                                                                                                                                                          {{ text?$t('SystemParams.GB28181.Online'):$t('SystemParams.GB28181.Offline') }}
                                                                                                                                                                                        </a-tag>
                                                                                                                                                                                                </template>
                                                                                                                                                                                      </template>
                                                                                                                                                                                    </a-table>
                                                                                                                                                                                    <span class="u-color-999">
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
import { useSystemSystemParamsLogic } from "@/features/system/params/SystemParamsLogic";
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import * as systemApi from "@/api/services/SystemApi";
import { dayjs } from "@/utils/date";
import type { DynamicValue } from "@/types/dynamic";
import * as dateUtils from "@/utils/date";
defineOptions({ name: "SystemParams" });
const __emitDecl = defineEmits([]);
const {__getPath, computedValue, __route, __router, __t, __te, __locale, __vuex, __form_ref_form, form, __data_moment, jump, time, labelCol, tabKey, HTTPPort, HTTPS_Port, HTTPSEnable, DebugEnable, HttpsKey, HttpsCert, WSPort, messageShowLoad, IECCallTime, mqtt, modbus, gb28181, gbStatusList, gbStatusColumns, gbStatusTimer, opcua, wrapperCol, loadGB28181Status, SyncLocal, callback, GetSystemWeb, GetSystemMqtt, SaveSystemWeb, SaveSystemMqtt, GetSystemModbus, SaveSystemModbus, GetSystemIec104, saveJumpWindows, SaveSystemIec104, GetSystemOpcua, SaveSystemOpcua, GetSystemGB28181, SaveSystemGB28181, SaveSysTime, TestNtpServer, RebootSystemFunc, refsList, refs, __i18nProxy, state} = useSystemSystemParamsLogic(__emitDecl);
defineExpose(state);
</script>
<style src="@/styles/views/system/SystemParams.css"></style>
