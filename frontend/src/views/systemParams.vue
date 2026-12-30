<template>
<a-card>
  <a-spin :spinning="messageShowLoad">
    <a-tabs default-active-key="0" @change="callback">
      <a-tab-pane key="0">
        <span slot="tab" style="font-size: 20px">
          <icon-font type="icon-shijian-copy">
          </icon-font>
          {{ " "+$t("SystemParams.SystemTime.title")+" " }}</span>
          <a-form layout="vertical" style="padding: 10px">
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
                                                                                                                  <a-row gutter="24">
                                                                                                                    <a-col span="18">
                                                                                                                      <a-date-picker show-time="" :defaultValue="moment()" valueFormat="YYYY-MM-DD HH:mm:ss" format="YYYY-MM-DD HH:mm:ss" v-model="time.setDeviceTime" style="width: 100%">
                                                                                                                      </a-date-picker>
                                                                                                                    </a-col>
                                                                                                                    <a-col span="4">
                                                                                                                      <a-button @click="SyncLocal">
                                                                                                                        {{ $t("SystemParams.SystemTime.SyncLocal") }}</a-button>
                                                                                                                      </a-col>
                                                                                                                    </a-row>
                                                                                                                  </a-form-item>
                                                                                                                  <a-form-item :label-col="{span:4}" :wrapper-col="{span:7}" label="    ">
                                                                                                                    <a-button type="primary" @click="SaveSysTime">
                                                                                                                      {{ " "+$t("SystemParams.SystemTime.SaveTime")+" " }}</a-button>
                                                                                                                      <a-button type="default" style="margin-left: 8px" @click="TestNtpServer">
                                                                                                                        {{ " "+$t("SystemParams.SystemTime.TestNtp")+" " }}</a-button>
                                                                                                                      </a-form-item>
                                                                                                                    </a-form>
                                                                                                                  </a-tab-pane>
                                                                                                                  <a-tab-pane key="1">
                                                                                                                    <span slot="tab" style="font-size: 20px">
                                                                                                                      <icon-font type="icon-xitongshezhi">
                                                                                                                      </icon-font>
                                                                                                                      {{ " "+$t("SystemParams.System.title")+" " }}</span>
                                                                                                                      <a-form layout="vertical" style="padding: 10px">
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
                                                                                                                            {{ " "+$t("AlarmTips.Save")+" " }}</a-button>
                                                                                                                            <a-button type="default" style="margin-left: 8px" @click="RebootSystemFunc">
                                                                                                                              {{ " "+$t("NetWork.SystemNetwork.Reboot")+" " }}</a-button>
                                                                                                                            </a-form-item>
                                                                                                                          </a-form>
                                                                                                                        </a-tab-pane>
                                                                                                                        <a-tab-pane key="2">
                                                                                                                          <span slot="tab" style="font-size: 20px">
                                                                                                                            <icon-font type="icon-mqttx">
                                                                                                                            </icon-font>
                                                                                                                            {{ " "+$t("SystemParams.Mqtt.title")+" " }}</span>
                                                                                                                            <a-form layout="vertical" style="padding: 10px">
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
                                                                                                                                  {{ " "+$t("AlarmTips.Save")+" " }}</a-button>
                                                                                                                                  <a-button type="default" style="margin-left: 8px" @click="RebootSystemFunc">
                                                                                                                                    {{ " "+$t("NetWork.SystemNetwork.Reboot")+" " }}</a-button>
                                                                                                                                  </a-form-item>
                                                                                                                                </a-form>
                                                                                                                              </a-tab-pane>
                                                                                                                              <a-tab-pane key="3">
                                                                                                                                <span slot="tab" style="font-size: 20px">
                                                                                                                                  <icon-font type="icon-DTUkongzhiqi">
                                                                                                                                  </icon-font>
                                                                                                                                  {{ " "+$t("SystemParams.Modbus.title")+" " }}</span>
                                                                                                                                  <a-form layout="vertical" style="padding: 10px">
                                                                                                                                    <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.Modbus.DTUPort')">
                                                                                                                                      <a-input v-model="modbus.port">
                                                                                                                                      </a-input>
                                                                                                                                    </a-form-item>
                                                                                                                                    <a-form-item :label-col="{span:4}" :wrapper-col="{span:7}" label="    ">
                                                                                                                                      <a-button type="primary" @click="SaveSystemModbus">
                                                                                                                                        {{ " "+$t("AlarmTips.Save")+" " }}</a-button>
                                                                                                                                        <a-button type="default" style="margin-left: 8px" @click="RebootSystemFunc">
                                                                                                                                          {{ " "+$t("NetWork.SystemNetwork.Reboot")+" " }}</a-button>
                                                                                                                                        </a-form-item>
                                                                                                                                      </a-form>
                                                                                                                                    </a-tab-pane>
                                                                                                                                    <a-tab-pane key="4">
                                                                                                                                      <span slot="tab" style="font-size: 20px">
                                                                                                                                        <icon-font type="icon-zhaohuan">
                                                                                                                                        </icon-font>
                                                                                                                                        {{ " "+$t("SystemParams.IEC104.title")+" " }}</span>
                                                                                                                                        <a-form layout="vertical" style="padding: 10px">
                                                                                                                                          <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.IEC104.CallTime')">
                                                                                                                                            <a-input v-model="IECCallTime">
                                                                                                                                            </a-input>
                                                                                                                                          </a-form-item>
                                                                                                                                          <a-form-item :label-col="{span:4}" :wrapper-col="{span:7}" label="    ">
                                                                                                                                            <a-button type="primary" @click="SaveSystemIec104">
                                                                                                                                              {{ " "+$t("AlarmTips.Save")+" " }}</a-button>
                                                                                                                                              <a-button type="default" style="margin-left: 8px" @click="RebootSystemFunc">
                                                                                                                                                {{ " "+$t("NetWork.SystemNetwork.Reboot")+" " }}</a-button>
                                                                                                                                              </a-form-item>
                                                                                                                                            </a-form>
                                                                                                                                          </a-tab-pane>
                                                                                                                                          <a-tab-pane key="5">
                                                                                                                                            <span slot="tab" style="font-size: 20px">
                                                                                                                                              <icon-font type="icon-tiaozhuanjiedian">
                                                                                                                                              </icon-font>
                                                                                                                                              {{ " "+$t("SystemParams.PageJump.title")+" " }}</span>
                                                                                                                                              <a-form layout="vertical" style="padding: 10px">
                                                                                                                                                <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.PageJump.jump')">
                                                                                                                                                  <a-switch :checked-children="$t('SystemParams.PageJump.jumpEnable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model="jump.enable">
                                                                                                                                                  </a-switch>
                                                                                                                                                </a-form-item>
                                                                                                                                                <a-form-item :label-col="{span:4}" :wrapper-col="{span:7}" label="    ">
                                                                                                                                                  <a-button type="primary" @click="saveJumpWindows">
                                                                                                                                                    {{ " "+$t("AlarmTips.Save")+" " }}</a-button>
                                                                                                                                                  </a-form-item>
                                                                                                                                                </a-form>
                                                                                                                                              </a-tab-pane>
                                                                                                                                              <a-tab-pane key="6">
                                                                                                                                                <span slot="tab" style="font-size: 20px">
                                                                                                                                                  <icon-font type="icon-opcUa">
                                                                                                                                                  </icon-font>
                                                                                                                                                  {{ " "+$t("SystemParams.Opcua.title")+" " }}</span>
                                                                                                                                                  <a-form layout="vertical" style="padding: 10px">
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
                                                                                                                                                                          {{ " "+$t("AlarmTips.Save")+" " }}</a-button>
                                                                                                                                                                          <a-button type="default" style="margin-left: 8px" @click="RebootSystemFunc">
                                                                                                                                                                            {{ " "+$t("NetWork.SystemNetwork.Reboot")+" " }}</a-button>
                                                                                                                                                                          </a-form-item>
                                                                                                                                                                        </a-form>
                                                                                                                                                                      </a-tab-pane>
                                                                                                                                                                      <a-tab-pane key="7">
                                                                                                                                                                        <span slot="tab" style="font-size: 20px">
                                                                                                                                                                          <icon-font type="icon-shipin">
                                                                                                                                                                          </icon-font>
                                                                                                                                                                          {{ " "+$t("SystemParams.GB28181.title")+" " }}</span>
                                                                                                                                                                          <a-form layout="vertical" style="padding: 10px">
                                                                                                                                                                            <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.Enable')">
                                                                                                                                                                              <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model="gb28181.enable">
                                                                                                                                                                              </a-switch>
                                                                                                                                                                            </a-form-item>
                                                                                                                                                                            <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('SystemParams.GB28181.EnableTip')">
                                                                                                                                                                              <span style="color: #999">
                                                                                                                                                                                {{ $t("SystemParams.GB28181.EnableTipDesc") }}</span>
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
                                                                                                                                                                                    <a-input-number min="0" max="127" v-model="gb28181.rtpPayloadType">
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
                                                                                                                                                                                    <a-table :columns="gbStatusColumns" :data-source="gbStatusList" row-key="projectUuid" size="small" :pagination="false" style="margin-top: 8px">
                                                                                                                                                                                      <template #registered="slotScope">
                                                                                                                                                                                        <a-tag :color="slotScope?'green':'red'">
                                                                                                                                                                                          {{ slotScope?$t("SystemParams.GB28181.Online"):$t("SystemParams.GB28181.Offline") }}
                                                                                                                                                                                        </a-tag>
                                                                                                                                                                                      </template>
                                                                                                                                                                                    </a-table>
                                                                                                                                                                                    <span style="color: #999">
                                                                                                                                                                                      {{ $t("SystemParams.GB28181.StatusTip") }}</span>
                                                                                                                                                                                    </a-form-item>
                                                                                                                                                                                    <a-form-item :label-col="{span:4}" :wrapper-col="{span:7}" label="    ">
                                                                                                                                                                                      <a-button type="primary" @click="SaveSystemGB28181">
                                                                                                                                                                                        {{ " "+$t("AlarmTips.Save")+" " }}</a-button>
                                                                                                                                                                                      </a-form-item>
                                                                                                                                                                                    </a-form>
                                                                                                                                                                                  </a-tab-pane>
                                                                                                                                                                                </a-tabs>
                                                                                                                                                                              </a-spin>
                                                                                                                                                                            </a-card>
</template>

<script>import * as systemApi from "@/api/services/systemApi.js";
import * as dateTime from "@/utils/modules/dateTime.js";
import moment2 from "moment";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
const computedValue = moment2;
export default {
  name: "SystemParams",
  data: function () {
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
  created: function () {
    var componentInstance = this;
    this.GetSystemWeb();
    this.loadGB28181Status();
    this.gbStatusTimer = setInterval(function () {
      return componentInstance.loadGB28181Status();
    }, 5000);
  },
  beforeDestroy: function () {
    this.gbStatusTimer && (clearInterval(this.gbStatusTimer), this.gbStatusTimer = null);
  },
  methods: {
    loadGB28181Status: function () {
      var componentInstance2 = this;
      systemApi.getGb28181Status().then(function (codeValue) {
        codeValue && codeValue.code === 0 && Array.isArray(codeValue.result) && (componentInstance2.gbStatusList = codeValue.result);
      }).catch(function () {});
    },
    SyncLocal: function () {
      this.time.setDeviceTime = dateTime.formatDateTime(Date.now(), "YYYY-MM-DD HH:mm:ss");
    },
    callback: function (value) {
      value == 1 || value == 0 ? this.GetSystemWeb() : value == 2 ? this.GetSystemMqtt() : value == 3 ? this.GetSystemModbus() : value == 4 ? this.GetSystemIec104() : value == 6 ? this.GetSystemOpcua() : value == 7 && this.GetSystemGB28181();
    },
    GetSystemWeb: function () {
      var componentInstance3 = this,
        debugEnableRecord = {
          DebugEnable: this.DebugEnable
        };
      this.messageShowLoad = true;
      systemApi.getSystemWebData(debugEnableRecord).then(function (response) {
        componentInstance3.messageShowLoad = false;
        componentInstance3.WSPort = response.data.result.wsport;
        componentInstance3.HTTPPort = response.data.result.httpport;
        componentInstance3.HTTPS_Port = response.data.result.httpsport;
        componentInstance3.HTTPSEnable = response.data.result.enablehttps;
        componentInstance3.HttpsKey = response.data.result.httpskeyfile;
        componentInstance3.HttpsCert = response.data.result.httpscertfile;
        componentInstance3.time.deviceTime = response.data.result.systemtime;
        componentInstance3.time.setDeviceTime = response.data.result.systemtime;
        componentInstance3.time.timeCheckType = response.data.result.CheckType == 1;
        componentInstance3.time.timeNTPServer = response.data.result.NTPServer;
        componentInstance3.time.timeNTPPort = response.data.result.NTPPort;
        componentInstance3.time.timeZone = response.data.result.TimeZone;
      }).catch(function (itemValue) {
        componentInstance3.messageShowLoad = false;
        componentInstance3.$message.error(componentInstance3.$t("loginPage.serverError"), 3);
      });
    },
    GetSystemMqtt: function () {
      var componentInstance4 = this;
      this.messageShowLoad = true;
      systemApi.getSystemMqttData().then(function (response2) {
        componentInstance4.messageShowLoad = false;
        componentInstance4.mqtt.isEnable = response2.data.result.isEnable;
        componentInstance4.mqtt.BrokerHost = response2.data.result.BrokerHost;
        componentInstance4.mqtt.BrokerPort = response2.data.result.BrokerPort;
        componentInstance4.mqtt.UserName = response2.data.result.UserName;
        componentInstance4.mqtt.PassWord = response2.data.result.PassWord;
        componentInstance4.mqtt.ClientID = response2.data.result.ClientID;
        componentInstance4.mqtt.TLS = response2.data.result.TLS;
        componentInstance4.mqtt.certPath = response2.data.result.certPath;
        componentInstance4.mqtt.SubscribeTopic = response2.data.result.SubscribeTopic;
        componentInstance4.mqtt.PublishTopic = response2.data.result.PublishTopic;
      }).catch(function (currentValue) {
        componentInstance4.messageShowLoad = false;
        componentInstance4.$message.error(componentInstance4.$t("loginPage.serverError"), 3);
      });
    },
    SaveSystemWeb: function () {
      var componentInstance5 = this,
        hTTPPortRecord = {
          HTTPPort: parseInt(componentInstance5.HTTPPort),
          WSPort: parseInt(componentInstance5.WSPort),
          HTTPsPort: parseInt(componentInstance5.HTTPS_Port),
          HTTPSEnable: componentInstance5.HTTPSEnable,
          HttpsKey: componentInstance5.HttpsKey,
          HttpsCert: componentInstance5.HttpsCert
        };
      this.messageShowLoad = true;
      systemApi.saveSystemWebData(hTTPPortRecord).then(function (response3) {
        componentInstance5.messageShowLoad = false;
        response3.data.code == 0 ? componentInstance5.$message.success(componentInstance5.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : componentInstance5.$message.error(componentInstance5.$t("NetWork.SystemNetwork.SaveFailed"), 3);
      }).catch(function (fieldValue) {
        componentInstance5.messageShowLoad = false;
        componentInstance5.$message.error(componentInstance5.$t("loginPage.serverError"), 3);
      });
    },
    SaveSystemMqtt: function () {
      var componentInstance6 = this;
      if (-1 != componentInstance6.mqtt.SubscribeTopic.indexOf("${ClientID}") && -1 != componentInstance6.mqtt.PublishTopic.indexOf("${ClientID}")) {
        var isEnableRecord = {
          isEnable: componentInstance6.mqtt.isEnable,
          BrokerHost: componentInstance6.mqtt.BrokerHost,
          BrokerPort: parseInt(componentInstance6.mqtt.BrokerPort),
          UserName: componentInstance6.mqtt.UserName,
          PassWord: componentInstance6.mqtt.PassWord,
          ClientID: componentInstance6.mqtt.ClientID,
          TLS: componentInstance6.mqtt.TLS,
          certPath: componentInstance6.mqtt.certPath,
          SubscribeTopic: componentInstance6.mqtt.SubscribeTopic,
          PublishTopic: componentInstance6.mqtt.PublishTopic
        };
        this.messageShowLoad = true;
        systemApi.saveSystemMqttData(isEnableRecord).then(function (response4) {
          componentInstance6.messageShowLoad = false;
          response4.data.code == 0 ? componentInstance6.$message.success(componentInstance6.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : componentInstance6.$message.error(componentInstance6.$t("NetWork.SystemNetwork.SaveFailed"), 3);
        }).catch(function (entryValue) {
          componentInstance6.messageShowLoad = false;
          componentInstance6.$message.error(componentInstance6.$t("loginPage.serverError"), 3);
        });
      } else componentInstance6.$message.error(componentInstance6.$t("SystemParams.Mqtt.TopicError"), 3);
    },
    GetSystemModbus: function () {
      var componentInstance7 = this,
        debugEnableRecord2 = {
          DebugEnable: this.DebugEnable
        };
      this.messageShowLoad = true;
      systemApi.getSystemModbusData(debugEnableRecord2).then(function (response5) {
        componentInstance7.messageShowLoad = false;
        componentInstance7.modbus.port = response5.data.result.modbusServerPort;
      }).catch(function (dataValue) {
        componentInstance7.messageShowLoad = false;
        componentInstance7.$message.error(componentInstance7.$t("loginPage.serverError"), 3);
      });
    },
    SaveSystemModbus: function () {
      var componentInstance8 = this,
        modbusServerPortRecord = {
          ModbusServerPort: parseInt(componentInstance8.modbus.port)
        };
      this.messageShowLoad = true;
      systemApi.saveSystemModbusData(modbusServerPortRecord).then(function (response6) {
        componentInstance8.messageShowLoad = false;
        response6.data.code == 0 ? componentInstance8.$message.success(componentInstance8.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : componentInstance8.$message.error(componentInstance8.$t("NetWork.SystemNetwork.SaveFailed"), 3);
      }).catch(function (optionValue) {
        componentInstance8.messageShowLoad = false;
        componentInstance8.$message.error(componentInstance8.$t("loginPage.serverError"), 3);
      });
    },
    GetSystemIec104: function () {
      var componentInstance9 = this,
        debugEnableRecord3 = {
          DebugEnable: this.DebugEnable
        };
      this.messageShowLoad = true;
      systemApi.getSystemModbusData(debugEnableRecord3).then(function (response7) {
        componentInstance9.messageShowLoad = false;
        componentInstance9.IECCallTime = response7.data.result.iec104calldelaytime;
      }).catch(function (inputValue) {
        componentInstance9.messageShowLoad = false;
        componentInstance9.$message.error(componentInstance9.$t("loginPage.serverError"), 3);
      });
    },
    saveJumpWindows: function () {
      var enableRecord = {
        enable: this.jump.enable
      };
      localStorage.setItem("JumpWindow", JSON.stringify(enableRecord));
      this.$message.success(this.$t("AlarmTips.SaveSuccess"));
    },
    SaveSystemIec104: function () {
      var componentInstance10 = this,
        modbusServerPortRecord2 = {
          ModbusServerPort: parseInt(componentInstance10.modbus.port),
          iec104calldelaytime: parseInt(componentInstance10.IECCallTime)
        };
      this.messageShowLoad = true;
      systemApi.saveSystemModbusData(modbusServerPortRecord2).then(function (response8) {
        componentInstance10.messageShowLoad = false;
        response8.data.code == 0 ? componentInstance10.$message.success(componentInstance10.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : componentInstance10.$message.error(componentInstance10.$t("NetWork.SystemNetwork.SaveFailed"), 3);
      }).catch(function (cellValue) {
        componentInstance10.messageShowLoad = false;
        componentInstance10.$message.error(componentInstance10.$t("loginPage.serverError"), 3);
      });
    },
    GetSystemOpcua: function () {
      var componentInstance11 = this;
      this.messageShowLoad = true;
      systemApi.opcuaServerConfig().then(function (response9) {
        componentInstance11.messageShowLoad = false;
        componentInstance11.opcua.publish_enable = response9.data.result.opcua_publish_enable;
        componentInstance11.opcua.require_external_cert = response9.data.result.opcua_publish_require_external_cert;
        componentInstance11.opcua.allow_anonymous = response9.data.result.opcua_publish_allow_anonymous;
        componentInstance11.opcua.allow_username = response9.data.result.opcua_publish_allow_username;
        componentInstance11.opcua.security_policy_none = response9.data.result.opcua_publish_security_policy_none;
        componentInstance11.opcua.security_policies = response9.data.result.opcua_publish_security_policies ? response9.data.result.opcua_publish_security_policies.split(",") : [];
        componentInstance11.opcua.message_security_modes = response9.data.result.opcua_publish_message_security_modes ? response9.data.result.opcua_publish_message_security_modes.split(",") : [];
        componentInstance11.opcua.insecure_skip_verify = response9.data.result.opcua_publish_insecure_skip_verify;
        componentInstance11.opcua.server_diagnostics = response9.data.result.opcua_publish_server_diagnostics;
        componentInstance11.opcua.server_name = response9.data.result.opcua_publish_server_name;
        componentInstance11.opcua.product_URI = response9.data.result.opcua_publish_product_URI;
        componentInstance11.opcua.product_name = response9.data.result.opcua_publish_product_name;
        componentInstance11.opcua.manufacturer_name = response9.data.result.opcua_publish_manufacturer_name;
        componentInstance11.opcua.host = response9.data.result.opcua_publish_host;
        componentInstance11.opcua.port = response9.data.result.opcua_publish_port;
        componentInstance11.opcua.cert = response9.data.result.opcua_publish_cert;
        componentInstance11.opcua.key = response9.data.result.opcua_publish_key;
        componentInstance11.opcua.username = response9.data.result.opcua_publish_username;
        componentInstance11.opcua.password = response9.data.result.opcua_publish_password;
      }).catch(function (rowValue) {
        componentInstance11.messageShowLoad = false;
        componentInstance11.$message.error(componentInstance11.$t("loginPage.serverError"), 3);
      });
    },
    SaveSystemOpcua: function () {
      var componentInstance12 = this,
        opcua_publish_enableRecord = {
          opcua_publish_enable: componentInstance12.opcua.publish_enable,
          opcua_publish_require_external_cert: componentInstance12.opcua.require_external_cert,
          opcua_publish_allow_anonymous: componentInstance12.opcua.allow_anonymous,
          opcua_publish_allow_username: componentInstance12.opcua.allow_username,
          opcua_publish_security_policy_none: componentInstance12.opcua.security_policy_none,
          opcua_publish_security_policies: Array.isArray(componentInstance12.opcua.security_policies) ? componentInstance12.opcua.security_policies.join(",") : componentInstance12.opcua.security_policies,
          opcua_publish_message_security_modes: Array.isArray(componentInstance12.opcua.message_security_modes) ? componentInstance12.opcua.message_security_modes.join(",") : componentInstance12.opcua.message_security_modes,
          opcua_publish_insecure_skip_verify: componentInstance12.opcua.insecure_skip_verify,
          opcua_publish_server_diagnostics: componentInstance12.opcua.server_diagnostics,
          opcua_publish_server_name: componentInstance12.opcua.server_name,
          opcua_publish_product_URI: componentInstance12.opcua.product_URI,
          opcua_publish_product_name: componentInstance12.opcua.product_name,
          opcua_publish_manufacturer_name: componentInstance12.opcua.manufacturer_name,
          opcua_publish_host: componentInstance12.opcua.host,
          opcua_publish_port: componentInstance12.opcua.port,
          opcua_publish_cert: componentInstance12.opcua.cert,
          opcua_publish_key: componentInstance12.opcua.key,
          opcua_publish_username: componentInstance12.opcua.username,
          opcua_publish_password: componentInstance12.opcua.password
        };
      this.messageShowLoad = true;
      systemApi.opcuaServerConfigSet(opcua_publish_enableRecord).then(function (response10) {
        componentInstance12.messageShowLoad = false;
        response10.data.code == 0 ? componentInstance12.$message.success(componentInstance12.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : componentInstance12.$message.error(componentInstance12.$t("NetWork.SystemNetwork.SaveFailed"), 3);
      }).catch(function (payloadValue) {
        componentInstance12.messageShowLoad = false;
        componentInstance12.$message.error(componentInstance12.$t("loginPage.serverError"), 3);
      });
    },
    GetSystemGB28181: function () {
      var componentInstance13 = this;
      this.messageShowLoad = true;
      systemApi.getGb28181Data().then(function (response11) {
        if (componentInstance13.messageShowLoad = false, response11.data.code == 0 && response11.data.result) {
          var resultValue = response11.data.result;
          componentInstance13.gb28181.enable = true === resultValue.enable;
          componentInstance13.gb28181.localSipPort = resultValue.localSipPort;
          componentInstance13.gb28181.serverID = resultValue.serverID;
          componentInstance13.gb28181.realm = resultValue.realm;
          componentInstance13.gb28181.serverAddr = resultValue.serverAddr;
          componentInstance13.gb28181.userName = resultValue.userName;
          componentInstance13.gb28181.password = resultValue.password;
          componentInstance13.gb28181.regExpire = resultValue.regExpire;
          componentInstance13.gb28181.keepaliveInterval = resultValue.keepaliveInterval;
          componentInstance13.gb28181.maxKeepaliveRetry = resultValue.maxKeepaliveRetry;
          componentInstance13.gb28181.transport = resultValue.transport;
          componentInstance13.gb28181.name = resultValue.name;
          componentInstance13.gb28181.manufacturer = resultValue.manufacturer;
          componentInstance13.gb28181.model = resultValue.model;
          componentInstance13.gb28181.gbId = resultValue.gbId;
          componentInstance13.gb28181.codePrefix = resultValue.codePrefix;
          componentInstance13.gb28181.publicIp = resultValue.publicIp || "";
          componentInstance13.gb28181.rtpPayloadType = resultValue.rtpPayloadType || 96;
          componentInstance13.gb28181.owner = resultValue.owner || "";
          componentInstance13.gb28181.civilCode = resultValue.civilCode || "";
          componentInstance13.gb28181.address = resultValue.address || "";
        }
      }).catch(function (valueA) {
        componentInstance13.messageShowLoad = false;
        componentInstance13.$message.error(componentInstance13.$t("loginPage.serverError"), 3);
      });
    },
    SaveSystemGB28181: function () {
      var componentInstance14 = this,
        enableRecord2 = {
          enable: componentInstance14.gb28181.enable,
          localSipPort: parseInt(componentInstance14.gb28181.localSipPort),
          serverID: componentInstance14.gb28181.serverID,
          realm: componentInstance14.gb28181.realm,
          serverAddr: componentInstance14.gb28181.serverAddr,
          userName: componentInstance14.gb28181.userName,
          password: componentInstance14.gb28181.password,
          regExpire: parseInt(componentInstance14.gb28181.regExpire),
          keepaliveInterval: parseInt(componentInstance14.gb28181.keepaliveInterval),
          maxKeepaliveRetry: parseInt(componentInstance14.gb28181.maxKeepaliveRetry),
          transport: componentInstance14.gb28181.transport,
          name: componentInstance14.gb28181.name,
          manufacturer: componentInstance14.gb28181.manufacturer,
          model: componentInstance14.gb28181.model,
          gbId: componentInstance14.gb28181.gbId,
          codePrefix: componentInstance14.gb28181.codePrefix,
          publicIp: componentInstance14.gb28181.publicIp,
          rtpPayloadType: parseInt(componentInstance14.gb28181.rtpPayloadType),
          owner: componentInstance14.gb28181.owner,
          civilCode: componentInstance14.gb28181.civilCode,
          address: componentInstance14.gb28181.address
        };
      this.messageShowLoad = true;
      systemApi.saveGb28181Data(enableRecord2).then(function (response12) {
        if (componentInstance14.messageShowLoad = false, response12.data.code == 0) componentInstance14.$message.success(componentInstance14.$t("NetWork.SystemNetwork.SaveSuccess"), 3);else {
          var selectedValue = response12.data && response12.data.result ? response12.data.result : "";
          componentInstance14.$message.error(selectedValue || componentInstance14.$t("NetWork.SystemNetwork.SaveFailed"), 5);
        }
      }).catch(function (valueB) {
        componentInstance14.messageShowLoad = false;
        componentInstance14.$message.error(componentInstance14.$t("loginPage.serverError"), 3);
      });
    },
    SaveSysTime: function () {
      var componentInstance15 = this,
        timeZoneRecord = {
          TimeZone: componentInstance15.time.timeZone,
          CheckType: componentInstance15.time.timeCheckType ? 1 : 0,
          NTPServer: componentInstance15.time.timeNTPServer,
          NTPPort: parseInt(componentInstance15.time.timeNTPPort),
          NTPCheckTime: parseInt(componentInstance15.time.timeNTPCheckTime),
          SetTime: componentInstance15.time.setDeviceTime
        };
      this.messageShowLoad = true;
      systemApi.saveSystemTimeConfig(timeZoneRecord).then(function (response13) {
        componentInstance15.messageShowLoad = false;
        response13.data.code == 0 ? (componentInstance15.$store.state.setting.siteTimeZone = componentInstance15.time.timeZone, dateTime.formatDateTimeLocalized(componentInstance15.time.timeZone), componentInstance15.$message.success(componentInstance15.$t("NetWork.SystemNetwork.SaveSuccess"), 3)) : componentInstance15.$message.error(componentInstance15.$t("NetWork.SystemNetwork.SaveFailed"), 3);
      }).catch(function (valueC) {
        componentInstance15.messageShowLoad = false;
        componentInstance15.$message.error(componentInstance15.$t("loginPage.serverError"), 3);
      });
    },
    TestNtpServer: function () {
      var componentInstance16 = this,
        nTPServerRecord = {
          NTPServer: componentInstance16.time.timeNTPServer,
          NTPPort: parseInt(componentInstance16.time.timeNTPPort)
        };
      this.messageShowLoad = true;
      systemApi.testNtpServer(nTPServerRecord).then(function (response14) {
        componentInstance16.messageShowLoad = false;
        response14.data.code == 0 ? componentInstance16.$message.success(componentInstance16.$t("SystemParams.SystemTime.TestNtpSuccess"), 3) : componentInstance16.$message.error(componentInstance16.$t("SystemParams.SystemTime.TestNtpError"), 3);
      }).catch(function (valueD) {
        componentInstance16.messageShowLoad = false;
        componentInstance16.$message.error(componentInstance16.$t("SystemParams.SystemTime.TestNtpError"), 3);
      });
    },
    RebootSystemFunc: function () {
      var componentInstance17 = this;
      componentInstance17.messageShowLoad = true;
      systemApi.rebootIsmSystem().then(function (response15) {
        response15.data.code == 0 || -5 == response15.data.code ? componentInstance17.$message.success(componentInstance17.$t("NetWork.SystemNetwork.RebootSuccess")) : componentInstance17.$message.error(componentInstance17.$t("NetWork.SystemNetwork.RebootFailed"));
      }).catch(function (valueE) {
        componentInstance17.messageShowLoad = false;
        componentInstance17.$message.success(componentInstance17.$t("NetWork.SystemNetwork.RebootSuccess"));
      }).finally(function (valueF) {
        componentInstance17.messageShowLoad = false;
      });
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-4647540c.css */
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
  pointer-events: none;
}
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner-5fe1246f 0.4s linear infinite;
  animation: nprogress-spinner-5fe1246f 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-5fe1246f {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-5fe1246f {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.operator {
  margin-bottom: 18px;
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
.permission-block {
  margin-bottom: 8px;
}
.permission-title {
  margin-bottom: 10px;
  color: #606266;
  font-weight: 500;
}
.menu-permission-panel {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 12px;
  min-height: 320px;
}
.menu-operation-pane,
.menu-tree-pane {
  max-height: 470px;
  overflow-y: auto;
  overflow-x: hidden;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  background: #fff;
}
.menu-tree-pane {
  padding: 8px 8px 8px 4px;
  min-height: 310px;
}
.menu-operation-pane {
  padding: 10px 12px;
  max-height: none;
}
.menu-operation-title {
  margin-bottom: 10px;
  color: #606266;
  font-size: 13px;
  font-weight: 500;
}
.menu-operation-list {
  display: block;
}
.menu-operation-row {
  display: grid;
  grid-template-columns: minmax(120px, 160px) 1fr;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 16px;
  min-height: 38px;
  padding: 4px 0;
}
.menu-operation-name {
  min-width: 0;
  overflow: hidden;
  color: #303133;
  font-size: 13px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.menu-operation-group {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  min-width: 0;
  -webkit-column-gap: 22px;
  -moz-column-gap: 22px;
  column-gap: 22px;
  -ms-flex-wrap: nowrap;
  flex-wrap: nowrap;
  white-space: nowrap;
}
.menu-operation-group .ant-checkbox-wrapper {
  margin-left: 0;
  line-height: 24px;
  white-space: nowrap;
}
.device-permission-block {
  height: 100%;
  margin-bottom: 0;
}
.device-permission-tip {
  margin-bottom: 8px;
  color: #909399;
  font-size: 12px;
}
.device-tree-pane {
  height: 430px;
  overflow-y: auto;
  overflow-x: hidden;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  padding: 8px 8px 8px 4px;
  background: #fff;
}
</style>
<style>
/* 反编译自原项目编译样式 chunk-0cd8bb5a.css */
.ant-form-item {
  margin-bottom: 2px;
}
</style>
