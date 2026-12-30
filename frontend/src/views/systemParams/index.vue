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
            <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.SystemTime.TimeZone&quot;)">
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
                                                                                                                <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.SystemTime.DeviceTime&quot;)">
                                                                                                                  <a-input disabled="disabled" v-model="time.deviceTime">
                                                                                                                  </a-input>
                                                                                                                </a-form-item>
                                                                                                                <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.SystemTime.CheckType&quot;)">
                                                                                                                  <a-switch :checked-children="$t(&quot;SystemParams.SystemTime.CheckNTP&quot;)" :un-checked-children="$t(&quot;SystemParams.SystemTime.CheckHandle&quot;)" v-model="time.timeCheckType">
                                                                                                                  </a-switch>
                                                                                                                </a-form-item>
                                                                                                                <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.SystemTime.NtpServer&quot;)">
                                                                                                                  <a-input v-model="time.timeNTPServer">
                                                                                                                  </a-input>
                                                                                                                </a-form-item>
                                                                                                                <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.SystemTime.NtpPort&quot;)">
                                                                                                                  <a-input v-model="time.timeNTPPort">
                                                                                                                  </a-input>
                                                                                                                </a-form-item>
                                                                                                                <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.SystemTime.SetTime&quot;)">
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
                                                                                                                        <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.System.WebSocketPort&quot;)">
                                                                                                                          <a-input v-model="WSPort">
                                                                                                                          </a-input>
                                                                                                                        </a-form-item>
                                                                                                                        <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.System.HttpPort&quot;)">
                                                                                                                          <a-input v-model="HTTPPort">
                                                                                                                          </a-input>
                                                                                                                        </a-form-item>
                                                                                                                        <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.System.HttpsEnable&quot;)">
                                                                                                                          <a-switch :checked-children="$t(&quot;AlarmTips.WEBSpeech.Enable&quot;)" :un-checked-children="$t(&quot;AlarmTips.WEBSpeech.Disable&quot;)" v-model="HTTPSEnable">
                                                                                                                          </a-switch>
                                                                                                                        </a-form-item>
                                                                                                                        <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.System.HttpsPort&quot;)">
                                                                                                                          <a-input v-model="HTTPS_Port">
                                                                                                                          </a-input>
                                                                                                                        </a-form-item>
                                                                                                                        <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.System.HttpsCert&quot;)">
                                                                                                                          <a-input v-model="HttpsCert">
                                                                                                                          </a-input>
                                                                                                                        </a-form-item>
                                                                                                                        <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.System.HttpsKey&quot;)">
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
                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.Mqtt.mqttCloudPlat&quot;)">
                                                                                                                                <a-input :disabled="true" :value="$t(&quot;SystemParams.Mqtt.supportedBrokerOnly&quot;)">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.Mqtt.mqttEnable&quot;)">
                                                                                                                                <a-switch :checked-children="$t(&quot;AlarmTips.WEBSpeech.Enable&quot;)" :un-checked-children="$t(&quot;AlarmTips.WEBSpeech.Disable&quot;)" v-model="mqtt.isEnable">
                                                                                                                                </a-switch>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.Mqtt.BrokerHost&quot;)">
                                                                                                                                <a-input v-model="mqtt.BrokerHost">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.Mqtt.BrokerPort&quot;)">
                                                                                                                                <a-input v-model="mqtt.BrokerPort">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.Mqtt.BrokerUser&quot;)">
                                                                                                                                <a-input v-model="mqtt.UserName">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.Mqtt.BrokerPassword&quot;)">
                                                                                                                                <a-input v-model="mqtt.PassWord">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.Mqtt.BrokerClientID&quot;)">
                                                                                                                                <a-input v-model="mqtt.ClientID">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.Mqtt.ttsEnable&quot;)">
                                                                                                                                <a-switch :checked-children="$t(&quot;AlarmTips.WEBSpeech.Enable&quot;)" :un-checked-children="$t(&quot;AlarmTips.WEBSpeech.Disable&quot;)" v-model="mqtt.TLS">
                                                                                                                                </a-switch>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.Mqtt.SubscribeTopic&quot;)">
                                                                                                                                <a-input v-model="mqtt.SubscribeTopic">
                                                                                                                                </a-input>
                                                                                                                              </a-form-item>
                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.Mqtt.PublishTopic&quot;)">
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
                                                                                                                                    <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.Modbus.DTUPort&quot;)">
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
                                                                                                                                          <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.IEC104.CallTime&quot;)">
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
                                                                                                                                                <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.PageJump.jump&quot;)">
                                                                                                                                                  <a-switch :checked-children="$t(&quot;SystemParams.PageJump.jumpEnable&quot;)" :un-checked-children="$t(&quot;AlarmTips.WEBSpeech.Disable&quot;)" v-model="jump.enable">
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
                                                                                                                                                    <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.Opcua.publish_enable&quot;)">
                                                                                                                                                      <a-switch :checked-children="$t(&quot;AlarmTips.WEBSpeech.Enable&quot;)" :un-checked-children="$t(&quot;AlarmTips.WEBSpeech.Disable&quot;)" v-model="opcua.publish_enable">
                                                                                                                                                      </a-switch>
                                                                                                                                                    </a-form-item>
                                                                                                                                                    <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.Opcua.require_external_cert&quot;)">
                                                                                                                                                      <a-switch :checked-children="$t(&quot;AlarmTips.WEBSpeech.Enable&quot;)" :un-checked-children="$t(&quot;AlarmTips.WEBSpeech.Disable&quot;)" v-model="opcua.require_external_cert">
                                                                                                                                                      </a-switch>
                                                                                                                                                    </a-form-item>
                                                                                                                                                    <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.Opcua.allow_anonymous&quot;)">
                                                                                                                                                      <a-switch :checked-children="$t(&quot;AlarmTips.WEBSpeech.Enable&quot;)" :un-checked-children="$t(&quot;AlarmTips.WEBSpeech.Disable&quot;)" v-model="opcua.allow_anonymous">
                                                                                                                                                      </a-switch>
                                                                                                                                                    </a-form-item>
                                                                                                                                                    <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.Opcua.allow_username&quot;)">
                                                                                                                                                      <a-switch :checked-children="$t(&quot;AlarmTips.WEBSpeech.Enable&quot;)" :un-checked-children="$t(&quot;AlarmTips.WEBSpeech.Disable&quot;)" v-model="opcua.allow_username">
                                                                                                                                                      </a-switch>
                                                                                                                                                    </a-form-item>
                                                                                                                                                    <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.Opcua.security_policy_none&quot;)">
                                                                                                                                                      <a-switch :checked-children="$t(&quot;AlarmTips.WEBSpeech.Enable&quot;)" :un-checked-children="$t(&quot;AlarmTips.WEBSpeech.Disable&quot;)" v-model="opcua.security_policy_none">
                                                                                                                                                      </a-switch>
                                                                                                                                                    </a-form-item>
                                                                                                                                                    <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.Opcua.security_policies&quot;)">
                                                                                                                                                      <a-select mode="multiple" :placeholder="$t(&quot;SystemParams.Opcua.select_policies&quot;)" v-model="opcua.security_policies">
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
                                                                                                                                                                <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.Opcua.message_security_modes&quot;)">
                                                                                                                                                                  <a-select mode="multiple" :placeholder="$t(&quot;SystemParams.Opcua.select_modes&quot;)" v-model="opcua.message_security_modes">
                                                                                                                                                                    <a-select-option value="None">
                                                                                                                                                                      None</a-select-option>
                                                                                                                                                                      <a-select-option value="Sign">
                                                                                                                                                                        Sign</a-select-option>
                                                                                                                                                                        <a-select-option value="SignAndEncrypt">
                                                                                                                                                                          SignAndEncrypt</a-select-option>
                                                                                                                                                                        </a-select>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.Opcua.insecure_skip_verify&quot;)">
                                                                                                                                                                        <a-switch :checked-children="$t(&quot;AlarmTips.WEBSpeech.Enable&quot;)" :un-checked-children="$t(&quot;AlarmTips.WEBSpeech.Disable&quot;)" v-model="opcua.insecure_skip_verify">
                                                                                                                                                                        </a-switch>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.Opcua.server_diagnostics&quot;)">
                                                                                                                                                                        <a-switch :checked-children="$t(&quot;AlarmTips.WEBSpeech.Enable&quot;)" :un-checked-children="$t(&quot;AlarmTips.WEBSpeech.Disable&quot;)" v-model="opcua.server_diagnostics">
                                                                                                                                                                        </a-switch>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.Opcua.server_name&quot;)">
                                                                                                                                                                        <a-input v-model="opcua.server_name">
                                                                                                                                                                        </a-input>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.Opcua.product_URI&quot;)">
                                                                                                                                                                        <a-input v-model="opcua.product_URI">
                                                                                                                                                                        </a-input>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.Opcua.product_name&quot;)">
                                                                                                                                                                        <a-input v-model="opcua.product_name">
                                                                                                                                                                        </a-input>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.Opcua.manufacturer_name&quot;)">
                                                                                                                                                                        <a-input v-model="opcua.manufacturer_name">
                                                                                                                                                                        </a-input>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.Opcua.host&quot;)">
                                                                                                                                                                        <a-input v-model="opcua.host">
                                                                                                                                                                        </a-input>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.Opcua.port&quot;)">
                                                                                                                                                                        <a-input v-model="opcua.port">
                                                                                                                                                                        </a-input>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.Opcua.cert&quot;)">
                                                                                                                                                                        <a-input v-model="opcua.cert">
                                                                                                                                                                        </a-input>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.Opcua.key&quot;)">
                                                                                                                                                                        <a-input v-model="opcua.key">
                                                                                                                                                                        </a-input>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.Opcua.username&quot;)">
                                                                                                                                                                        <a-input v-model="opcua.username">
                                                                                                                                                                        </a-input>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.Opcua.password&quot;)">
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
                                                                                                                                                                            <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181.Enable&quot;)">
                                                                                                                                                                              <a-switch :checked-children="$t(&quot;AlarmTips.WEBSpeech.Enable&quot;)" :un-checked-children="$t(&quot;AlarmTips.WEBSpeech.Disable&quot;)" v-model="gb28181.enable">
                                                                                                                                                                              </a-switch>
                                                                                                                                                                            </a-form-item>
                                                                                                                                                                            <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181.EnableTip&quot;)">
                                                                                                                                                                              <span style="color: #999">
                                                                                                                                                                                {{ $t("SystemParams.GB28181.EnableTipDesc") }}</span>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181.LocalSipPort&quot;)">
                                                                                                                                                                                <a-input v-model="gb28181.localSipPort">
                                                                                                                                                                                </a-input>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181.ServerID&quot;)">
                                                                                                                                                                                <a-input v-model="gb28181.serverID">
                                                                                                                                                                                </a-input>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181.Realm&quot;)">
                                                                                                                                                                                <a-input v-model="gb28181.realm">
                                                                                                                                                                                </a-input>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181.ServerAddr&quot;)">
                                                                                                                                                                                <a-input :placeholder="$t(&quot;SystemParams.GB28181.ServerAddrTip&quot;)" v-model="gb28181.serverAddr">
                                                                                                                                                                                </a-input>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181.GBID&quot;)">
                                                                                                                                                                                <a-input v-model="gb28181.gbId">
                                                                                                                                                                                </a-input>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181.UserName&quot;)">
                                                                                                                                                                                <a-input v-model="gb28181.userName">
                                                                                                                                                                                </a-input>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181.Password&quot;)">
                                                                                                                                                                                <a-input type="password" v-model="gb28181.password">
                                                                                                                                                                                </a-input>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181.CodePrefix&quot;)">
                                                                                                                                                                                <a-input :placeholder="$t(&quot;SystemParams.GB28181.CodePrefixTip&quot;)" v-model="gb28181.codePrefix">
                                                                                                                                                                                </a-input>
                                                                                                                                                                              </a-form-item>
                                                                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181.Transport&quot;)">
                                                                                                                                                                                <a-select v-model="gb28181.transport">
                                                                                                                                                                                  <a-select-option value="udp">
                                                                                                                                                                                    UDP</a-select-option>
                                                                                                                                                                                    <a-select-option value="tcp" disabled="">
                                                                                                                                                                                      TCP（暂不支持）</a-select-option>
                                                                                                                                                                                    </a-select>
                                                                                                                                                                                  </a-form-item>
                                                                                                                                                                                  <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181.RegExpire&quot;)">
                                                                                                                                                                                    <a-input v-model="gb28181.regExpire">
                                                                                                                                                                                    </a-input>
                                                                                                                                                                                  </a-form-item>
                                                                                                                                                                                  <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181.KeepaliveInterval&quot;)">
                                                                                                                                                                                    <a-input v-model="gb28181.keepaliveInterval">
                                                                                                                                                                                    </a-input>
                                                                                                                                                                                  </a-form-item>
                                                                                                                                                                                  <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181.MaxKeepaliveRetry&quot;)">
                                                                                                                                                                                    <a-input v-model="gb28181.maxKeepaliveRetry">
                                                                                                                                                                                    </a-input>
                                                                                                                                                                                  </a-form-item>
                                                                                                                                                                                  <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181.PublicIP&quot;)">
                                                                                                                                                                                    <a-input :placeholder="$t(&quot;SystemParams.GB28181.PublicIPTip&quot;)" v-model="gb28181.publicIp">
                                                                                                                                                                                    </a-input>
                                                                                                                                                                                  </a-form-item>
                                                                                                                                                                                  <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181.RtpPayloadType&quot;)">
                                                                                                                                                                                    <a-input-number min="0" max="127" v-model="gb28181.rtpPayloadType">
                                                                                                                                                                                    </a-input-number>
                                                                                                                                                                                  </a-form-item>
                                                                                                                                                                                  <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181.CivilCode&quot;)">
                                                                                                                                                                                    <a-input v-model="gb28181.civilCode">
                                                                                                                                                                                    </a-input>
                                                                                                                                                                                  </a-form-item>
                                                                                                                                                                                  <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;SystemParams.GB28181.Address&quot;)">
                                                                                                                                                                                    <a-input v-model="gb28181.address">
                                                                                                                                                                                    </a-input>
                                                                                                                                                                                  </a-form-item>
                                                                                                                                                                                  <a-form-item :label-col="{span:3}" :wrapper-col="{span:20}" :label="$t(&quot;SystemParams.GB28181.Status&quot;)">
                                                                                                                                                                                    <a-table :columns="gbStatusColumns" :data-source="gbStatusList" row-key="projectUuid" size="small" :pagination="false" style="margin-top: 8px">
                                                                                                                                                                                      <template #registered="slotProps">
                                                                                                                                                                                        <a-tag :color="slotProps?&quot;green&quot;:&quot;red&quot;">
                                                                                                                                                                                          {{ slotProps?$t("SystemParams.GB28181.Online"):$t("SystemParams.GB28181.Offline") }}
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

<script>import { interopDefault as __interopDefault } from "@/utils/runtime.js";
import * as module_4 from "@/constants/modules/1d40.js";
import * as module_5 from "@/utils/modules/cadb.js";
import * as module_6 from "@/constants/modules/c1df.js";
import * as module_8 from "@/constants/modules/89fe.js";
import * as module_9 from "@/utils/modules/2877.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_ccf9 from "@/constants/modules/ccf9.js";
const local7 = __interopDefault(module_6);
export default {
  name: "SystemParams",
  data: function () {
    return {
      moment: local7.a,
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
    var vm21 = this;
    this.GetSystemWeb();
    this.loadGB28181Status();
    this.gbStatusTimer = setInterval(function () {
      return vm21.loadGB28181Status();
    }, 5000);
  },
  beforeDestroy: function () {
    this.gbStatusTimer && (clearInterval(this.gbStatusTimer), this.gbStatusTimer = null);
  },
  methods: {
    loadGB28181Status: function () {
      var vm23 = this;
      module_4.t().then(function (param25) {
        param25 && param25.code === 0 && Array.isArray(param25.result) && (vm23.gbStatusList = param25.result);
      }).catch(function () {});
    },
    SyncLocal: function () {
      this.time.setDeviceTime = module_5.a(Date.now(), "YYYY-MM-DD HH:mm:ss");
    },
    callback: function (param27) {
      param27 == 1 || param27 == 0 ? this.GetSystemWeb() : param27 == 2 ? this.GetSystemMqtt() : param27 == 3 ? this.GetSystemModbus() : param27 == 4 ? this.GetSystemIec104() : param27 == 6 ? this.GetSystemOpcua() : param27 == 7 && this.GetSystemGB28181();
    },
    GetSystemWeb: function () {
      var vm29 = this,
        record30 = {
          DebugEnable: this.DebugEnable
        };
      this.messageShowLoad = true;
      module_4.E(record30).then(function (param33) {
        vm29.messageShowLoad = false;
        vm29.WSPort = param33.data.result.wsport;
        vm29.HTTPPort = param33.data.result.httpport;
        vm29.HTTPS_Port = param33.data.result.httpsport;
        vm29.HTTPSEnable = param33.data.result.enablehttps;
        vm29.HttpsKey = param33.data.result.httpskeyfile;
        vm29.HttpsCert = param33.data.result.httpscertfile;
        vm29.time.deviceTime = param33.data.result.systemtime;
        vm29.time.setDeviceTime = param33.data.result.systemtime;
        vm29.time.timeCheckType = param33.data.result.CheckType == 1;
        vm29.time.timeNTPServer = param33.data.result.NTPServer;
        vm29.time.timeNTPPort = param33.data.result.NTPPort;
        vm29.time.timeZone = param33.data.result.TimeZone;
      }).catch(function (param35) {
        vm29.messageShowLoad = false;
        vm29.$message.error(vm29.$t("loginPage.serverError"), 3);
      });
    },
    GetSystemMqtt: function () {
      var vm37 = this;
      this.messageShowLoad = true;
      module_4.A().then(function (param39) {
        vm37.messageShowLoad = false;
        vm37.mqtt.isEnable = param39.data.result.isEnable;
        vm37.mqtt.BrokerHost = param39.data.result.BrokerHost;
        vm37.mqtt.BrokerPort = param39.data.result.BrokerPort;
        vm37.mqtt.UserName = param39.data.result.UserName;
        vm37.mqtt.PassWord = param39.data.result.PassWord;
        vm37.mqtt.ClientID = param39.data.result.ClientID;
        vm37.mqtt.TLS = param39.data.result.TLS;
        vm37.mqtt.certPath = param39.data.result.certPath;
        vm37.mqtt.SubscribeTopic = param39.data.result.SubscribeTopic;
        vm37.mqtt.PublishTopic = param39.data.result.PublishTopic;
      }).catch(function (param41) {
        vm37.messageShowLoad = false;
        vm37.$message.error(vm37.$t("loginPage.serverError"), 3);
      });
    },
    SaveSystemWeb: function () {
      var vm43 = this,
        record44 = {
          HTTPPort: parseInt(vm43.HTTPPort),
          WSPort: parseInt(vm43.WSPort),
          HTTPsPort: parseInt(vm43.HTTPS_Port),
          HTTPSEnable: vm43.HTTPSEnable,
          HttpsKey: vm43.HttpsKey,
          HttpsCert: vm43.HttpsCert
        };
      this.messageShowLoad = true;
      module_4.U(record44).then(function (param47) {
        vm43.messageShowLoad = false;
        param47.data.code == 0 ? vm43.$message.success(vm43.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : vm43.$message.error(vm43.$t("NetWork.SystemNetwork.SaveFailed"), 3);
      }).catch(function (param49) {
        vm43.messageShowLoad = false;
        vm43.$message.error(vm43.$t("loginPage.serverError"), 3);
      });
    },
    SaveSystemMqtt: function () {
      var vm51 = this;
      if (-1 != vm51.mqtt.SubscribeTopic.indexOf("${ClientID}") && -1 != vm51.mqtt.PublishTopic.indexOf("${ClientID}")) {
        var record52 = {
          isEnable: vm51.mqtt.isEnable,
          BrokerHost: vm51.mqtt.BrokerHost,
          BrokerPort: parseInt(vm51.mqtt.BrokerPort),
          UserName: vm51.mqtt.UserName,
          PassWord: vm51.mqtt.PassWord,
          ClientID: vm51.mqtt.ClientID,
          TLS: vm51.mqtt.TLS,
          certPath: vm51.mqtt.certPath,
          SubscribeTopic: vm51.mqtt.SubscribeTopic,
          PublishTopic: vm51.mqtt.PublishTopic
        };
        this.messageShowLoad = true;
        module_4.Q(record52).then(function (param55) {
          vm51.messageShowLoad = false;
          param55.data.code == 0 ? vm51.$message.success(vm51.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : vm51.$message.error(vm51.$t("NetWork.SystemNetwork.SaveFailed"), 3);
        }).catch(function (param57) {
          vm51.messageShowLoad = false;
          vm51.$message.error(vm51.$t("loginPage.serverError"), 3);
        });
      } else vm51.$message.error(vm51.$t("SystemParams.Mqtt.TopicError"), 3);
    },
    GetSystemModbus: function () {
      var vm59 = this,
        record60 = {
          DebugEnable: this.DebugEnable
        };
      this.messageShowLoad = true;
      module_4.z(record60).then(function (param63) {
        vm59.messageShowLoad = false;
        vm59.modbus.port = param63.data.result.modbusServerPort;
      }).catch(function (param65) {
        vm59.messageShowLoad = false;
        vm59.$message.error(vm59.$t("loginPage.serverError"), 3);
      });
    },
    SaveSystemModbus: function () {
      var vm67 = this,
        record68 = {
          ModbusServerPort: parseInt(vm67.modbus.port)
        };
      this.messageShowLoad = true;
      module_4.P(record68).then(function (param71) {
        vm67.messageShowLoad = false;
        param71.data.code == 0 ? vm67.$message.success(vm67.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : vm67.$message.error(vm67.$t("NetWork.SystemNetwork.SaveFailed"), 3);
      }).catch(function (param73) {
        vm67.messageShowLoad = false;
        vm67.$message.error(vm67.$t("loginPage.serverError"), 3);
      });
    },
    GetSystemIec104: function () {
      var vm75 = this,
        record76 = {
          DebugEnable: this.DebugEnable
        };
      this.messageShowLoad = true;
      module_4.z(record76).then(function (param79) {
        vm75.messageShowLoad = false;
        vm75.IECCallTime = param79.data.result.iec104calldelaytime;
      }).catch(function (param81) {
        vm75.messageShowLoad = false;
        vm75.$message.error(vm75.$t("loginPage.serverError"), 3);
      });
    },
    saveJumpWindows: function () {
      var record83 = {
        enable: this.jump.enable
      };
      localStorage.setItem("JumpWindow", JSON.stringify(record83));
      this.$message.success(this.$t("AlarmTips.SaveSuccess"));
    },
    SaveSystemIec104: function () {
      var vm85 = this,
        record86 = {
          ModbusServerPort: parseInt(vm85.modbus.port),
          iec104calldelaytime: parseInt(vm85.IECCallTime)
        };
      this.messageShowLoad = true;
      module_4.P(record86).then(function (param89) {
        vm85.messageShowLoad = false;
        param89.data.code == 0 ? vm85.$message.success(vm85.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : vm85.$message.error(vm85.$t("NetWork.SystemNetwork.SaveFailed"), 3);
      }).catch(function (param91) {
        vm85.messageShowLoad = false;
        vm85.$message.error(vm85.$t("loginPage.serverError"), 3);
      });
    },
    GetSystemOpcua: function () {
      var vm93 = this;
      this.messageShowLoad = true;
      module_4.C().then(function (param95) {
        vm93.messageShowLoad = false;
        vm93.opcua.publish_enable = param95.data.result.opcua_publish_enable;
        vm93.opcua.require_external_cert = param95.data.result.opcua_publish_require_external_cert;
        vm93.opcua.allow_anonymous = param95.data.result.opcua_publish_allow_anonymous;
        vm93.opcua.allow_username = param95.data.result.opcua_publish_allow_username;
        vm93.opcua.security_policy_none = param95.data.result.opcua_publish_security_policy_none;
        vm93.opcua.security_policies = param95.data.result.opcua_publish_security_policies ? param95.data.result.opcua_publish_security_policies.split(",") : [];
        vm93.opcua.message_security_modes = param95.data.result.opcua_publish_message_security_modes ? param95.data.result.opcua_publish_message_security_modes.split(",") : [];
        vm93.opcua.insecure_skip_verify = param95.data.result.opcua_publish_insecure_skip_verify;
        vm93.opcua.server_diagnostics = param95.data.result.opcua_publish_server_diagnostics;
        vm93.opcua.server_name = param95.data.result.opcua_publish_server_name;
        vm93.opcua.product_URI = param95.data.result.opcua_publish_product_URI;
        vm93.opcua.product_name = param95.data.result.opcua_publish_product_name;
        vm93.opcua.manufacturer_name = param95.data.result.opcua_publish_manufacturer_name;
        vm93.opcua.host = param95.data.result.opcua_publish_host;
        vm93.opcua.port = param95.data.result.opcua_publish_port;
        vm93.opcua.cert = param95.data.result.opcua_publish_cert;
        vm93.opcua.key = param95.data.result.opcua_publish_key;
        vm93.opcua.username = param95.data.result.opcua_publish_username;
        vm93.opcua.password = param95.data.result.opcua_publish_password;
      }).catch(function (param97) {
        vm93.messageShowLoad = false;
        vm93.$message.error(vm93.$t("loginPage.serverError"), 3);
      });
    },
    SaveSystemOpcua: function () {
      var vm99 = this,
        record100 = {
          opcua_publish_enable: vm99.opcua.publish_enable,
          opcua_publish_require_external_cert: vm99.opcua.require_external_cert,
          opcua_publish_allow_anonymous: vm99.opcua.allow_anonymous,
          opcua_publish_allow_username: vm99.opcua.allow_username,
          opcua_publish_security_policy_none: vm99.opcua.security_policy_none,
          opcua_publish_security_policies: Array.isArray(vm99.opcua.security_policies) ? vm99.opcua.security_policies.join(",") : vm99.opcua.security_policies,
          opcua_publish_message_security_modes: Array.isArray(vm99.opcua.message_security_modes) ? vm99.opcua.message_security_modes.join(",") : vm99.opcua.message_security_modes,
          opcua_publish_insecure_skip_verify: vm99.opcua.insecure_skip_verify,
          opcua_publish_server_diagnostics: vm99.opcua.server_diagnostics,
          opcua_publish_server_name: vm99.opcua.server_name,
          opcua_publish_product_URI: vm99.opcua.product_URI,
          opcua_publish_product_name: vm99.opcua.product_name,
          opcua_publish_manufacturer_name: vm99.opcua.manufacturer_name,
          opcua_publish_host: vm99.opcua.host,
          opcua_publish_port: vm99.opcua.port,
          opcua_publish_cert: vm99.opcua.cert,
          opcua_publish_key: vm99.opcua.key,
          opcua_publish_username: vm99.opcua.username,
          opcua_publish_password: vm99.opcua.password
        };
      this.messageShowLoad = true;
      module_4.S(record100).then(function (param103) {
        vm99.messageShowLoad = false;
        param103.data.code == 0 ? vm99.$message.success(vm99.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : vm99.$message.error(vm99.$t("NetWork.SystemNetwork.SaveFailed"), 3);
      }).catch(function (param105) {
        vm99.messageShowLoad = false;
        vm99.$message.error(vm99.$t("loginPage.serverError"), 3);
      });
    },
    GetSystemGB28181: function () {
      var vm107 = this;
      this.messageShowLoad = true;
      module_4.o().then(function (param109) {
        if (vm107.messageShowLoad = false, param109.data.code == 0 && param109.data.result) {
          var local110 = param109.data.result;
          vm107.gb28181.enable = true === local110.enable;
          vm107.gb28181.localSipPort = local110.localSipPort;
          vm107.gb28181.serverID = local110.serverID;
          vm107.gb28181.realm = local110.realm;
          vm107.gb28181.serverAddr = local110.serverAddr;
          vm107.gb28181.userName = local110.userName;
          vm107.gb28181.password = local110.password;
          vm107.gb28181.regExpire = local110.regExpire;
          vm107.gb28181.keepaliveInterval = local110.keepaliveInterval;
          vm107.gb28181.maxKeepaliveRetry = local110.maxKeepaliveRetry;
          vm107.gb28181.transport = local110.transport;
          vm107.gb28181.name = local110.name;
          vm107.gb28181.manufacturer = local110.manufacturer;
          vm107.gb28181.model = local110.model;
          vm107.gb28181.gbId = local110.gbId;
          vm107.gb28181.codePrefix = local110.codePrefix;
          vm107.gb28181.publicIp = local110.publicIp || "";
          vm107.gb28181.rtpPayloadType = local110.rtpPayloadType || 96;
          vm107.gb28181.owner = local110.owner || "";
          vm107.gb28181.civilCode = local110.civilCode || "";
          vm107.gb28181.address = local110.address || "";
        }
      }).catch(function (param113) {
        vm107.messageShowLoad = false;
        vm107.$message.error(vm107.$t("loginPage.serverError"), 3);
      });
    },
    SaveSystemGB28181: function () {
      var vm115 = this,
        record116 = {
          enable: vm115.gb28181.enable,
          localSipPort: parseInt(vm115.gb28181.localSipPort),
          serverID: vm115.gb28181.serverID,
          realm: vm115.gb28181.realm,
          serverAddr: vm115.gb28181.serverAddr,
          userName: vm115.gb28181.userName,
          password: vm115.gb28181.password,
          regExpire: parseInt(vm115.gb28181.regExpire),
          keepaliveInterval: parseInt(vm115.gb28181.keepaliveInterval),
          maxKeepaliveRetry: parseInt(vm115.gb28181.maxKeepaliveRetry),
          transport: vm115.gb28181.transport,
          name: vm115.gb28181.name,
          manufacturer: vm115.gb28181.manufacturer,
          model: vm115.gb28181.model,
          gbId: vm115.gb28181.gbId,
          codePrefix: vm115.gb28181.codePrefix,
          publicIp: vm115.gb28181.publicIp,
          rtpPayloadType: parseInt(vm115.gb28181.rtpPayloadType),
          owner: vm115.gb28181.owner,
          civilCode: vm115.gb28181.civilCode,
          address: vm115.gb28181.address
        };
      this.messageShowLoad = true;
      module_4.M(record116).then(function (param119) {
        if (vm115.messageShowLoad = false, param119.data.code == 0) vm115.$message.success(vm115.$t("NetWork.SystemNetwork.SaveSuccess"), 3);else {
          var local120 = param119.data && param119.data.result ? param119.data.result : "";
          vm115.$message.error(local120 || vm115.$t("NetWork.SystemNetwork.SaveFailed"), 5);
        }
      }).catch(function (param123) {
        vm115.messageShowLoad = false;
        vm115.$message.error(vm115.$t("loginPage.serverError"), 3);
      });
    },
    SaveSysTime: function () {
      var vm125 = this,
        record126 = {
          TimeZone: vm125.time.timeZone,
          CheckType: vm125.time.timeCheckType ? 1 : 0,
          NTPServer: vm125.time.timeNTPServer,
          NTPPort: parseInt(vm125.time.timeNTPPort),
          NTPCheckTime: parseInt(vm125.time.timeNTPCheckTime),
          SetTime: vm125.time.setDeviceTime
        };
      this.messageShowLoad = true;
      module_4.T(record126).then(function (param129) {
        vm125.messageShowLoad = false;
        param129.data.code == 0 ? (vm125.$store.state.setting.siteTimeZone = vm125.time.timeZone, module_5.f(vm125.time.timeZone), vm125.$message.success(vm125.$t("NetWork.SystemNetwork.SaveSuccess"), 3)) : vm125.$message.error(vm125.$t("NetWork.SystemNetwork.SaveFailed"), 3);
      }).catch(function (param131) {
        vm125.messageShowLoad = false;
        vm125.$message.error(vm125.$t("loginPage.serverError"), 3);
      });
    },
    TestNtpServer: function () {
      var vm133 = this,
        record134 = {
          NTPServer: vm133.time.timeNTPServer,
          NTPPort: parseInt(vm133.time.timeNTPPort)
        };
      this.messageShowLoad = true;
      module_4.Y(record134).then(function (param137) {
        vm133.messageShowLoad = false;
        param137.data.code == 0 ? vm133.$message.success(vm133.$t("SystemParams.SystemTime.TestNtpSuccess"), 3) : vm133.$message.error(vm133.$t("SystemParams.SystemTime.TestNtpError"), 3);
      }).catch(function (param139) {
        vm133.messageShowLoad = false;
        vm133.$message.error(vm133.$t("SystemParams.SystemTime.TestNtpError"), 3);
      });
    },
    RebootSystemFunc: function () {
      var vm141 = this;
      vm141.messageShowLoad = true;
      module_4.K().then(function (param143) {
        param143.data.code == 0 || -5 == param143.data.code ? vm141.$message.success(vm141.$t("NetWork.SystemNetwork.RebootSuccess")) : vm141.$message.error(vm141.$t("NetWork.SystemNetwork.RebootFailed"));
      }).catch(function (param145) {
        vm141.messageShowLoad = false;
        vm141.$message.success(vm141.$t("NetWork.SystemNetwork.RebootSuccess"));
      }).finally(function (param147) {
        vm141.messageShowLoad = false;
      });
    }
  }
};</script>
<style src="@/styles/chunks/chunk-4647540c.css"></style>
<style src="@/styles/chunks/chunk-0cd8bb5a.css"></style>
