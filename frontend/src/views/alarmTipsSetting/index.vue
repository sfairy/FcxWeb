<template>
<a-card>
  <a-spin :spinning="messageShowLoad">
    <a-tabs default-active-key="1" @change="callback">
      <a-tab-pane key="1">
        <span slot="tab" style="font-size: 20px">
          <icon-font type="icon-speech">
          </icon-font>
          {{ " "+$t("AlarmTips.WEBSpeech.title")+" " }}</span>
          <template v-if="1==tabKey">
            <a-form :form="SpeechFrom" layout="vertical" style="padding: 100px">
              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;AlarmTips.WEBSpeech.title&quot;)">
                <a-switch :checked-children="$t(&quot;AlarmTips.WEBSpeech.Enable&quot;)" :un-checked-children="$t(&quot;AlarmTips.WEBSpeech.Disable&quot;)" v-model="WEBSpeechEnable">
                </a-switch>
              </a-form-item>
              <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                <span slot="label">
                  {{ " "+$t("AlarmTips.WEBSpeech.Speed")+"\xA0 " }}
                  <a-tooltip :title="$t(&quot;AlarmTips.WEBSpeech.SpeedTips&quot;)">
                    <a-icon type="question-circle-o">
                    </a-icon>
                  </a-tooltip>
                </span>
                <a-slider :marks="marks" :tooltip-visible="true" min="0.1" max="2.01" step="0.1" v-model="WEBSpeechSpeed">
                </a-slider>
              </a-form-item>
              <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}" style="margin-left: 100px">
                <a-button type="primary" v-auth="`edit`" @click="saveSpeech">
                  {{ " "+$t("AlarmTips.Save")+" " }}</a-button>
                </a-form-item>
              </a-form>
            </template>
            <template v-else>
            </template>
          </a-tab-pane>
          <a-tab-pane key="2" force-render="">
            <span slot="tab" style="font-size: 20px">
              <a-icon type="mail">
              </a-icon>
              {{ " "+$t("AlarmTips.Email.title")+" " }}</span>
              <template v-if="2==tabKey">
                <div style="padding: 20px">
                  <a-form :form="EmailForm" layout="vertical" style="padding: 10px">
                    <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t(&quot;AlarmTips.Email.EmailNotice&quot;)">
                      <a-switch :checked-children="$t(&quot;AlarmTips.WEBSpeech.Enable&quot;)" :un-checked-children="$t(&quot;AlarmTips.WEBSpeech.Disable&quot;)" v-decorator="[&quot;MailEnable&quot;,{initialValue:true,valuePropName:&quot;checked&quot;,rules:[{required:false,message:$t(&quot;AlarmTips.Email.EmailNotice&quot;)}]}]">
                      </a-switch>
                    </a-form-item>
                    <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                      <span slot="label">
                        {{ " "+$t("AlarmTips.Email.MailServer")+"\xA0 " }}</span>
                        <a-input autocomplete="autocomplete" v-decorator="[&quot;MailServerIP&quot;,{rules:[{required:true,message:$t(&quot;AlarmTips.Email.MailServer&quot;),whitespace:true}]}]">
                        </a-input>
                      </a-form-item>
                      <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                        <span slot="label">
                          {{ " "+$t("AlarmTips.Email.MailServerPort")+"\xA0 " }}</span>
                          <a-input autocomplete="autocomplete" v-decorator="[&quot;MailServerPort&quot;,{rules:[{required:true,message:$t(&quot;AlarmTips.Email.MailServerPort&quot;),whitespace:true}]}]">
                          </a-input>
                        </a-form-item>
                        <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                          <span slot="label">
                            {{ " "+$t("AlarmTips.Email.MailUser")+"\xA0 " }}</span>
                            <a-input autocomplete="autocomplete" v-decorator="[&quot;MailSendUser&quot;,{rules:[{required:true,message:$t(&quot;AlarmTips.Email.MailUser&quot;),whitespace:true}]}]">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                            <span slot="label">
                              {{ " "+$t("AlarmTips.Email.MailPassword")+"\xA0 " }}</span>
                              <a-input-password autocomplete="autocomplete" v-decorator="[&quot;MailSendPassword&quot;,{rules:[{required:true,message:$t(&quot;AlarmTips.Email.MailPassword&quot;),whitespace:true}]}]">
                              </a-input-password>
                            </a-form-item>
                            <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t(&quot;AlarmTips.Email.TLS&quot;)" style="display: none">
                              <a-switch :checked-children="$t(&quot;AlarmTips.Email.TLSEnable&quot;)" :un-checked-children="$t(&quot;AlarmTips.Email.TLSDisable&quot;)" v-decorator="[&quot;TLS&quot;,{initialValue:true,valuePropName:&quot;checked&quot;,rules:[{required:false,message:$t(&quot;AlarmTips.Email.TLS&quot;)}]}]">
                              </a-switch>
                            </a-form-item>
                            <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                              <span slot="label">
                                {{ " "+$t("AlarmTips.Email.MailTo")+"\xA0 " }}
                                <a-tooltip :title="$t(&quot;AlarmTips.Email.MailToTips&quot;)">
                                  <a-icon type="question-circle-o">
                                  </a-icon>
                                </a-tooltip>
                              </span>
                              <a-input autocomplete="autocomplete" v-decorator="[&quot;MailTo&quot;,{rules:[{required:false,message:$t(&quot;AlarmTips.Email.MailTo&quot;),whitespace:true}]}]">
                              </a-input>
                            </a-form-item>
                            <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                              <span slot="label">
                                {{ " "+$t("AlarmTips.Email.MailSendUserName")+"\xA0 " }}</span>
                                <a-input autocomplete="autocomplete" v-decorator="[&quot;MailSendUserName&quot;,{rules:[{required:true,message:$t(&quot;AlarmTips.Email.MailSendUserName&quot;),whitespace:true}]}]">
                                </a-input>
                              </a-form-item>
                              <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                <span slot="label">
                                  {{ " "+$t("AlarmTips.Email.MailSendSubject")+"\xA0 " }}</span>
                                  <a-input autocomplete="autocomplete" v-decorator="[&quot;MailSendSubject&quot;,{rules:[{required:true,message:$t(&quot;AlarmTips.Email.MailSendSubject&quot;),whitespace:true}]}]">
                                  </a-input>
                                </a-form-item>
                                <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}" style="margin-left: 100px">
                                  <a-button type="primary" v-auth="`edit`" @click="(event279) => (UpdateAlarmNotice(&quot;Mail&quot;))">
                                    {{ " "+$t("AlarmTips.Save")+" " }}</a-button>
                                    <a-button type="primary" style="margin-left: 10px" @click="TestEmail">
                                      {{ " "+$t("AlarmTips.Test")+" " }}</a-button>
                                    </a-form-item>
                                  </a-form>
                                </div>
                              </template>
                              <template v-else>
                              </template>
                            </a-tab-pane>
                            <a-tab-pane key="3">
                              <span slot="tab" style="font-size: 20px">
                                <icon-font type="icon-duanxin">
                                </icon-font>
                                {{ " "+$t("AlarmTips.Phone.title")+" " }}</span>
                                <a-form :form="PhoneForm" layout="vertical" style="padding: 10px">
                                  <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t(&quot;AlarmTips.Phone.NoticeEnable&quot;)">
                                    <a-switch :checked-children="$t(&quot;AlarmTips.WEBSpeech.Enable&quot;)" :un-checked-children="$t(&quot;AlarmTips.WEBSpeech.Disable&quot;)" v-decorator="[&quot;PhoneNoticeEnable&quot;,{initialValue:true,valuePropName:&quot;checked&quot;,rules:[{required:false,message:$t(&quot;AlarmTips.Phone.EmailNotice&quot;)}]}]">
                                    </a-switch>
                                  </a-form-item>
                                  <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                    <span slot="label">
                                      {{ " "+$t("AlarmTips.Phone.SMSFactory")+"\xA0 " }}</span>
                                      <a-select v-decorator="[&quot;SmsType&quot;,{initialValue:&quot;1&quot;,rules:[{required:false,message:$t(&quot;AlarmTips.Phone.SMSFactory&quot;)}]}]" style="width: 100%">
                                        <a-select-option value="1">
                                          {{ " "+$t("AlarmTips.Phone.AliYunSms")+" " }}</a-select-option>
                                        </a-select>
                                      </a-form-item>
                                      <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                        <span slot="label">
                                          {{ " "+$t("AlarmTips.Phone.AccessKeyId")+"\xA0 " }}</span>
                                          <a-input autocomplete="autocomplete" v-decorator="[&quot;AccessKeyId&quot;,{rules:[{required:true,message:$t(&quot;AlarmTips.Phone.AccessKeyId&quot;),whitespace:true}]}]">
                                          </a-input>
                                        </a-form-item>
                                        <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                          <span slot="label">
                                            {{ " "+$t("AlarmTips.Phone.AccessKeySecret")+"\xA0 " }}</span>
                                            <a-input autocomplete="autocomplete" v-decorator="[&quot;AccessKeySecret&quot;,{rules:[{required:true,message:$t(&quot;AlarmTips.Phone.AccessKeySecret&quot;),whitespace:true}]}]">
                                            </a-input>
                                          </a-form-item>
                                          <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                            <span slot="label">
                                              {{ " "+$t("AlarmTips.Phone.SignName")+"\xA0 " }}</span>
                                              <a-input autocomplete="autocomplete" v-decorator="[&quot;SignName&quot;,{rules:[{required:true,message:$t(&quot;AlarmTips.Phone.SignName&quot;),whitespace:true}]}]">
                                              </a-input>
                                            </a-form-item>
                                            <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                              <span slot="label">
                                                {{ " "+$t("AlarmTips.Phone.TemplateCode")+"\xA0 " }}</span>
                                                <a-input autocomplete="autocomplete" v-decorator="[&quot;TemplateCode&quot;,{rules:[{required:true,message:$t(&quot;AlarmTips.Phone.TemplateCode&quot;),whitespace:true}]}]">
                                                </a-input>
                                              </a-form-item>
                                              <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                <span slot="label">
                                                  {{ " "+$t("AlarmTips.Phone.EveryDayCount")+"\xA0 " }}</span>
                                                  <a-input autocomplete="autocomplete" v-decorator="[&quot;EveryDayCount&quot;,{rules:[{required:true,message:$t(&quot;AlarmTips.Phone.EveryDayCount&quot;),whitespace:true}]}]" style="width: 100%">
                                                  </a-input>
                                                </a-form-item>
                                                <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                  <span slot="label">
                                                    {{ " "+$t("AlarmTips.Phone.SendAlarmLevel")+"\xA0 " }}</span>
                                                    <a-select mode="multiple" :allowClear="true" v-model="showAlarmItems" style="width: 100%">
                                                      <a-select-option value="0">
                                                        {{ $t("dataModel.alarm.Tips") }}</a-select-option>
                                                        <a-select-option value="1">
                                                          {{ $t("dataModel.alarm.Minor") }}</a-select-option>
                                                          <a-select-option value="2">
                                                            {{ $t("dataModel.alarm.Importance") }}</a-select-option>
                                                            <a-select-option value="3">
                                                              {{ $t("dataModel.alarm.Urgency") }}</a-select-option>
                                                              <a-select-option value="4">
                                                                {{ $t("dataModel.alarm.Deadly") }}</a-select-option>
                                                              </a-select>
                                                            </a-form-item>
                                                            <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                              <span slot="label">
                                                                {{ " "+$t("AlarmTips.Phone.SendPhoneNumbers")+"\xA0 " }}
                                                                <a-tooltip :title="$t(&quot;AlarmTips.Phone.SendPhoneNumbersTips&quot;)">
                                                                  <a-icon type="question-circle-o">
                                                                  </a-icon>
                                                                </a-tooltip>
                                                              </span>
                                                              <a-input autocomplete="autocomplete" v-decorator="[&quot;SendPhoneNumbers&quot;,{rules:[{required:true,message:$t(&quot;AlarmTips.Phone.SendPhoneNumbers&quot;),whitespace:true}]}]" style="width: 100%">
                                                              </a-input>
                                                            </a-form-item>
                                                            <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}" style="margin-left: 100px">
                                                              <a-button type="primary" v-auth="`edit`" @click="(event283) => (UpdateAlarmNotice(&quot;Phone&quot;))">
                                                                {{ " "+$t("AlarmTips.Save")+" " }}</a-button>
                                                                <a-button type="primary" style="margin-left: 10px" @click="TestSms">
                                                                  {{ " "+$t("AlarmTips.Test")+" " }}</a-button>
                                                                </a-form-item>
                                                              </a-form>
                                                            </a-tab-pane>
                                                            <a-tab-pane key="4">
                                                              <span slot="tab" style="font-size: 20px">
                                                                <icon-font type="icon-dingtalk">
                                                                </icon-font>
                                                                {{ " "+$t("AlarmTips.dingTalk.title")+" " }}</span>
                                                                <a-button type="primary" icon="save" v-auth="`edit`" @click="(event285) => (UpdateAlarmNotice(&quot;dingTalk&quot;))">
                                                                  {{ " "+$t("AlarmTips.Save")+" " }}</a-button>
                                                                  <a-divider type="vertical">
                                                                  </a-divider>
                                                                  <a-button icon="plus" v-auth="`add`" @click="AddDingTalk">
                                                                    {{ " "+$t("AlarmTips.dingTalk.New")+" " }}</a-button>
                                                                    <template v-if="4==tabKey">
                                                                      <div style="padding: 20px">
                                                                      </div>
                                                                    </template>
                                                                    <template v-else>
                                                                    </template>
                                                                  </a-tab-pane>
                                                                  <a-tab-pane key="5">
                                                                    <span slot="tab" style="font-size: 20px">
                                                                      <a-icon type="wechat">
                                                                      </a-icon>
                                                                      {{ " "+$t("AlarmTips.Wechat.title")+" " }}</span>
                                                                      <a-form :form="weChatForm" layout="vertical" style="padding: 10px">
                                                                        <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t(&quot;AlarmTips.Wechat.Enable&quot;)">
                                                                          <a-switch :checked-children="$t(&quot;AlarmTips.WEBSpeech.Enable&quot;)" :un-checked-children="$t(&quot;AlarmTips.WEBSpeech.Disable&quot;)" v-decorator="[&quot;WeChatEnable&quot;,{initialValue:true,valuePropName:&quot;checked&quot;,rules:[{required:false,message:$t(&quot;AlarmTips.Email.EmailNotice&quot;)}]}]">
                                                                          </a-switch>
                                                                        </a-form-item>
                                                                        <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                          <span slot="label">
                                                                            {{ " "+$t("AlarmTips.Wechat.EnterpriseID")+"\xA0 " }}</span>
                                                                            <a-input autocomplete="autocomplete" v-decorator="[&quot;EnterpriseID&quot;,{rules:[{required:true,message:$t(&quot;AlarmTips.Wechat.EnterpriseID&quot;),whitespace:true}]}]">
                                                                            </a-input>
                                                                          </a-form-item>
                                                                          <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                            <span slot="label">
                                                                              {{ " "+$t("AlarmTips.Wechat.AgentId")+"\xA0 " }}</span>
                                                                              <a-input autocomplete="autocomplete" v-decorator="[&quot;AgentId&quot;,{rules:[{required:true,message:$t(&quot;AlarmTips.Wechat.AgentId&quot;),whitespace:true}]}]">
                                                                              </a-input>
                                                                            </a-form-item>
                                                                            <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                              <span slot="label">
                                                                                {{ " "+$t("AlarmTips.Wechat.Secret")+"\xA0 " }}</span>
                                                                                <a-input autocomplete="autocomplete" v-decorator="[&quot;Secret&quot;,{rules:[{required:true,message:$t(&quot;AlarmTips.Wechat.Secret&quot;),whitespace:true}]}]">
                                                                                </a-input>
                                                                              </a-form-item>
                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}" style="margin-left: 100px">
                                                                                <a-button type="primary" v-auth="`edit`" @click="(event301) => (UpdateAlarmNotice(&quot;weChat&quot;))">
                                                                                  {{ " "+$t("AlarmTips.Save")+" " }}</a-button>
                                                                                  <a-button type="primary" style="margin-left: 10px" @click="TestWeChat">
                                                                                    {{ " "+$t("AlarmTips.Test")+" " }}</a-button>
                                                                                  </a-form-item>
                                                                                </a-form>
                                                                              </a-tab-pane>
                                                                              <a-tab-pane key="6">
                                                                                <span slot="tab" style="font-size: 20px">
                                                                                  <icon-font type="icon-guzhangyuce">
                                                                                  </icon-font>
                                                                                  {{ " "+$t("AlarmTips.AlarmWindows.title")+" " }}</span>
                                                                                  <template v-if="6==tabKey">
                                                                                    <a-form :form="AlarmWindowsFrom" layout="vertical" style="padding: 100px">
                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;AlarmTips.AlarmWindows.title&quot;)">
                                                                                        <a-switch :checked-children="$t(&quot;AlarmTips.WEBSpeech.Enable&quot;)" :un-checked-children="$t(&quot;AlarmTips.WEBSpeech.Disable&quot;)" v-model="AlarmWindowsEnable">
                                                                                        </a-switch>
                                                                                      </a-form-item>
                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                        <span slot="label">
                                                                                          {{ " "+$t("AlarmTips.AlarmWindows.OpenLevel")+"\xA0 " }}</span>
                                                                                          <a-select mode="multiple" :allowClear="true" v-model="showWindowsAlarmItems" style="width: 100%">
                                                                                            <a-select-option value="0">
                                                                                              {{ $t("dataModel.alarm.Tips") }}</a-select-option>
                                                                                              <a-select-option value="1">
                                                                                                {{ $t("dataModel.alarm.Minor") }}</a-select-option>
                                                                                                <a-select-option value="2">
                                                                                                  {{ $t("dataModel.alarm.Importance") }}</a-select-option>
                                                                                                  <a-select-option value="3">
                                                                                                    {{ $t("dataModel.alarm.Urgency") }}</a-select-option>
                                                                                                    <a-select-option value="4">
                                                                                                      {{ $t("dataModel.alarm.Deadly") }}</a-select-option>
                                                                                                    </a-select>
                                                                                                  </a-form-item>
                                                                                                  <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t(&quot;AlarmTips.AlarmWindows.AutoClose&quot;)">
                                                                                                    <a-switch :checked-children="$t(&quot;AlarmTips.AlarmWindows.AutoCloseOpen&quot;)" :un-checked-children="$t(&quot;AlarmTips.AlarmWindows.AutoCloseTrue&quot;)" v-model="AlarmWindowsAutoClose">
                                                                                                    </a-switch>
                                                                                                  </a-form-item>
                                                                                                  <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}" style="margin-left: 100px">
                                                                                                    <a-button type="primary" @click="saveAlarmWindows">
                                                                                                      {{ " "+$t("AlarmTips.Save")+" " }}</a-button>
                                                                                                    </a-form-item>
                                                                                                  </a-form>
                                                                                                </template>
                                                                                                <template v-else>
                                                                                                </template>
                                                                                              </a-tab-pane>
                                                                                              <a-tab-pane key="7">
                                                                                                <span slot="tab" style="font-size: 20px">
                                                                                                  <icon-font type="icon-shouji">
                                                                                                  </icon-font>
                                                                                                  {{ " "+$t("AlarmTips.Voice.title")+" " }}</span>
                                                                                                  <a-form :form="VoiceForm" layout="vertical" style="padding: 10px">
                                                                                                    <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t(&quot;AlarmTips.Voice.NoticeEnable&quot;)">
                                                                                                      <a-switch :checked-children="$t(&quot;AlarmTips.WEBSpeech.Enable&quot;)" :un-checked-children="$t(&quot;AlarmTips.WEBSpeech.Disable&quot;)" v-decorator="[&quot;PhoneNoticeEnable&quot;,{initialValue:true,valuePropName:&quot;checked&quot;,rules:[{required:false,message:$t(&quot;AlarmTips.Voice.EmailNotice&quot;)}]}]">
                                                                                                      </a-switch>
                                                                                                    </a-form-item>
                                                                                                    <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                      <span slot="label">
                                                                                                        {{ " "+$t("AlarmTips.Voice.SMSFactory")+"\xA0 " }}</span>
                                                                                                        <a-select v-decorator="[&quot;SmsType&quot;,{initialValue:&quot;1&quot;,rules:[{required:false,message:$t(&quot;AlarmTips.Voice.SMSFactory&quot;)}]}]" style="width: 100%">
                                                                                                          <a-select-option value="1">
                                                                                                            {{ " "+$t("AlarmTips.Voice.AliYunSms")+" " }}</a-select-option>
                                                                                                          </a-select>
                                                                                                        </a-form-item>
                                                                                                        <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                          <span slot="label">
                                                                                                            {{ " "+$t("AlarmTips.Voice.AccessKeyId")+"\xA0 " }}</span>
                                                                                                            <a-input autocomplete="autocomplete" v-decorator="[&quot;AccessKeyId&quot;,{rules:[{required:true,message:$t(&quot;AlarmTips.Voice.AccessKeyId&quot;),whitespace:true}]}]">
                                                                                                            </a-input>
                                                                                                          </a-form-item>
                                                                                                          <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                            <span slot="label">
                                                                                                              {{ " "+$t("AlarmTips.Voice.AccessKeySecret")+"\xA0 " }}</span>
                                                                                                              <a-input autocomplete="autocomplete" v-decorator="[&quot;AccessKeySecret&quot;,{rules:[{required:true,message:$t(&quot;AlarmTips.Voice.AccessKeySecret&quot;),whitespace:true}]}]">
                                                                                                              </a-input>
                                                                                                            </a-form-item>
                                                                                                            <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                              <span slot="label">
                                                                                                                {{ " "+$t("AlarmTips.Voice.TemplateCode")+"\xA0 " }}</span>
                                                                                                                <a-input autocomplete="autocomplete" v-decorator="[&quot;TemplateCode&quot;,{rules:[{required:true,message:$t(&quot;AlarmTips.Voice.TemplateCode&quot;),whitespace:true}]}]">
                                                                                                                </a-input>
                                                                                                              </a-form-item>
                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                                <span slot="label">
                                                                                                                  {{ " "+$t("AlarmTips.Voice.EveryDayCount")+"\xA0 " }}</span>
                                                                                                                  <a-input autocomplete="autocomplete" v-decorator="[&quot;EveryDayCount&quot;,{rules:[{required:true,message:$t(&quot;AlarmTips.Voice.EveryDayCount&quot;),whitespace:true}]}]" style="width: 100%">
                                                                                                                  </a-input>
                                                                                                                </a-form-item>
                                                                                                                <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                                  <span slot="label">
                                                                                                                    {{ " "+$t("AlarmTips.Voice.SendAlarmLevel")+"\xA0 " }}</span>
                                                                                                                    <a-select mode="multiple" :allowClear="true" v-model="showAlarmVoiceItems" style="width: 100%">
                                                                                                                      <a-select-option value="0">
                                                                                                                        {{ $t("dataModel.alarm.Tips") }}</a-select-option>
                                                                                                                        <a-select-option value="1">
                                                                                                                          {{ $t("dataModel.alarm.Minor") }}</a-select-option>
                                                                                                                          <a-select-option value="2">
                                                                                                                            {{ $t("dataModel.alarm.Importance") }}</a-select-option>
                                                                                                                            <a-select-option value="3">
                                                                                                                              {{ $t("dataModel.alarm.Urgency") }}</a-select-option>
                                                                                                                              <a-select-option value="4">
                                                                                                                                {{ $t("dataModel.alarm.Deadly") }}</a-select-option>
                                                                                                                              </a-select>
                                                                                                                            </a-form-item>
                                                                                                                            <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                                              <span slot="label">
                                                                                                                                {{ " "+$t("AlarmTips.Voice.SendPhoneNumbers")+"\xA0 " }}
                                                                                                                                <a-tooltip :title="$t(&quot;AlarmTips.Voice.SendPhoneNumbersTips&quot;)">
                                                                                                                                  <a-icon type="question-circle-o">
                                                                                                                                  </a-icon>
                                                                                                                                </a-tooltip>
                                                                                                                              </span>
                                                                                                                              <a-input autocomplete="autocomplete" v-decorator="[&quot;SendPhoneNumbers&quot;,{rules:[{required:true,message:$t(&quot;AlarmTips.Voice.SendPhoneNumbers&quot;),whitespace:true}]}]" style="width: 100%">
                                                                                                                              </a-input>
                                                                                                                            </a-form-item>
                                                                                                                            <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}" style="margin-left: 100px">
                                                                                                                              <a-button type="primary" v-auth="`edit`" @click="(event311) => (UpdateAlarmNotice(&quot;IhiyiVoice&quot;))">
                                                                                                                                {{ " "+$t("AlarmTips.Save")+" " }}</a-button>
                                                                                                                                <a-button type="primary" style="margin-left: 10px" @click="TestVoice">
                                                                                                                                  {{ " "+$t("AlarmTips.Test")+" " }}</a-button>
                                                                                                                                </a-form-item>
                                                                                                                              </a-form>
                                                                                                                            </a-tab-pane>
                                                                                                                            <a-tab-pane key="8">
                                                                                                                              <span slot="tab" style="font-size: 20px">
                                                                                                                                <icon-font type="icon-gongjulan-zhihang">
                                                                                                                                </icon-font>
                                                                                                                                {{ " "+$t("AlarmTips.Script.title")+" " }}</span>
                                                                                                                                <a-form :form="ScriptForm" layout="vertical" style="padding: 10px">
                                                                                                                                  <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t(&quot;AlarmTips.Script.NoticeEnable&quot;)">
                                                                                                                                    <a-switch :checked-children="$t(&quot;AlarmTips.WEBSpeech.Enable&quot;)" :un-checked-children="$t(&quot;AlarmTips.WEBSpeech.Disable&quot;)" v-decorator="[&quot;ScriptNoticeEnable&quot;,{initialValue:true,valuePropName:&quot;checked&quot;,rules:[{required:false,message:$t(&quot;AlarmTips.Script.NoticeEnable&quot;)}]}]">
                                                                                                                                    </a-switch>
                                                                                                                                  </a-form-item>
                                                                                                                                  <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t(&quot;AlarmTips.Script.ExecuteWhen&quot;)">
                                                                                                                                    <a-checkbox v-model="ScriptSendOnAlarm">
                                                                                                                                      {{ $t("AlarmTips.Script.SendOnAlarm") }}</a-checkbox>
                                                                                                                                      <a-checkbox v-model="ScriptSendOnClear">
                                                                                                                                        {{ $t("AlarmTips.Script.SendOnClear") }}</a-checkbox>
                                                                                                                                      </a-form-item>
                                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t(&quot;AlarmTips.Script.SendAlarmLevel&quot;)">
                                                                                                                                        <a-select mode="multiple" :allowClear="true" v-model="showScriptAlarmItems" style="width: 100%">
                                                                                                                                          <a-select-option value="0">
                                                                                                                                            {{ $t("dataModel.alarm.Tips") }}</a-select-option>
                                                                                                                                            <a-select-option value="1">
                                                                                                                                              {{ $t("dataModel.alarm.Minor") }}</a-select-option>
                                                                                                                                              <a-select-option value="2">
                                                                                                                                                {{ $t("dataModel.alarm.Importance") }}</a-select-option>
                                                                                                                                                <a-select-option value="3">
                                                                                                                                                  {{ $t("dataModel.alarm.Urgency") }}</a-select-option>
                                                                                                                                                  <a-select-option value="4">
                                                                                                                                                    {{ $t("dataModel.alarm.Deadly") }}</a-select-option>
                                                                                                                                                  </a-select>
                                                                                                                                                </a-form-item>
                                                                                                                                                <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t(&quot;AlarmTips.Script.ScriptList&quot;)">
                                                                                                                                                  <a-select mode="multiple" :allowClear="true" :placeholder="$t(&quot;AlarmTips.Script.ScriptPlaceholder&quot;)" v-model="ScriptNoticeList" style="width: 100%">
                                                                                                                                                  </a-select>
                                                                                                                                                </a-form-item>
                                                                                                                                                <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}" style="margin-left: 100px">
                                                                                                                                                  <a-button type="primary" v-auth="`edit`" @click="(event323) => (UpdateAlarmNotice(&quot;Script&quot;))">
                                                                                                                                                    {{ " "+$t("AlarmTips.Save")+" " }}</a-button>
                                                                                                                                                  </a-form-item>
                                                                                                                                                </a-form>
                                                                                                                                              </a-tab-pane>
                                                                                                                                            </a-tabs>
                                                                                                                                          </a-spin>
                                                                                                                                        </a-card>
</template>

<script>import * as module_80 from "@/utils/runtime/c7eb.js";
import * as module_81 from "@/utils/runtime/1da1.js";
import * as module_82 from "@/constants/routes.js";
import * as module_83 from "@/api/services/b775.js";
import * as module_90 from "@/api/services/d21d.js";
import * as module_92 from "@/utils/modules/2877.js";
import * as __inline_d21d from "@/api/services/d21d.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_584b from "@/constants/modules/584b.js";
function fn84(param111) {
  return fn85.apply(this, arguments);
}
function fn85() {
  return (fn85 = module_81.a(module_80.a().mark(function fn114(param113) {
    return module_80.a().wrap(function (param117) {
      for (;;) switch (param117.prev = param117.next) {
        case 0:
          return param117.abrupt("return", module_83.g(module_82.GETALARMNOTICEPAMAMS, module_83.b.POST, param113));
        case 1:
        case "end":
          return param117.stop();
      }
    }, fn114);
  }))).apply(this, arguments);
}
function fn86(param119) {
  return fn87.apply(this, arguments);
}
function fn87() {
  return (fn87 = module_81.a(module_80.a().mark(function fn122(param121) {
    return module_80.a().wrap(function (param125) {
      for (;;) switch (param125.prev = param125.next) {
        case 0:
          return param125.abrupt("return", module_83.g(module_82.UPDATEALARMNOTICEPAMAMS, module_83.b.POST, param121));
        case 1:
        case "end":
          return param125.stop();
      }
    }, fn122);
  }))).apply(this, arguments);
}
function fn88(param127) {
  return fn89.apply(this, arguments);
}
function fn89() {
  return (fn89 = module_81.a(module_80.a().mark(function fn130(param129) {
    return module_80.a().wrap(function (param133) {
      for (;;) switch (param133.prev = param133.next) {
        case 0:
          return param133.abrupt("return", module_83.g(module_82.TESTESEND, module_83.b.POST, param129));
        case 1:
        case "end":
          return param133.stop();
      }
    }, fn130);
  }))).apply(this, arguments);
}
export default {
  name: "AlarmTips",
  data: function () {
    return {
      labelCol: {
        span: 2
      },
      WEBSpeechEnable: true,
      AlarmWindowsEnable: true,
      AlarmWindowsAutoClose: true,
      WEBSpeechSpeed: 1,
      tabKey: "1",
      messageShowLoad: false,
      EmailParams: null,
      DingTalkList: [],
      ScriptNoticeList: [],
      ScriptSendOnAlarm: true,
      ScriptSendOnClear: false,
      scriptList: [],
      showWindowsAlarmItems: [],
      showAlarmItems: [],
      showAlarmVoiceItems: [],
      showScriptAlarmItems: [],
      marks: {
        0: "0.1",
        26: "1",
        37: "2.01",
        100: {
          style: {
            color: "#f50"
          }
        }
      },
      wrapperCol: {
        span: 7
      },
      AlarmWindowsFrom: this.$form.createForm(this),
      SpeechFrom: this.$form.createForm(this),
      EmailForm: this.$form.createForm(this),
      weChatForm: this.$form.createForm(this),
      PhoneForm: this.$form.createForm(this),
      VoiceForm: this.$form.createForm(this),
      ScriptForm: this.$form.createForm(this)
    };
  },
  components: {},
  authorize: {
    saveSpeech: "edit",
    UpdateAlarmNotice: "edit",
    AddDingTalk: "add",
    DelDingTalk: "delete"
  },
  created: function () {
    if (this.tabKey == 1) {
      var local135 = localStorage.getItem("Speech");
      if ("null" == local135 || null == local135 || "" == local135) {
        this.WEBSpeechEnable = true;
        this.WEBSpeechSpeed = 1;
      } else {
        var local136 = JSON.parse(local135);
        this.WEBSpeechEnable = local136.enable;
        this.WEBSpeechSpeed = local136.speed;
      }
    }
    var local137 = localStorage.getItem("AlarmWindow");
    "null" == local137 || null == local137 || "" == local137 ? (this.AlarmWindowsEnable = true, this.AlarmWindowsAutoClose = true) : (local137 = JSON.parse(local137), this.AlarmWindowsEnable = local137.enable, this.showWindowsAlarmItems = local137.Level, this.AlarmWindowsAutoClose = local137.isClose);
  },
  methods: {
    DelDingTalk: function (param141) {
      this.DingTalkList.splice(param141, 1);
    },
    AddDingTalk: function () {
      this.DingTalkList instanceof Array == 0 && (this.DingTalkList = []);
      this.DingTalkList.push({
        IsEnable: true,
        Webhook: "",
        Secret: ""
      });
    },
    GetScriptList: function () {
      var vm143 = this;
      this.scriptList = [];
      module_90.e().then(function (param145) {
        param145.data.code == 200 && (vm143.scriptList = param145.data.list || []);
      });
    },
    GetAlarmNotice: function (param147) {
      var vm148 = this;
      vm148.dataSource = [];
      var record149 = {
        type: param147
      };
      this.messageShowLoad = true;
      fn84(record149).then(function (param153) {
        if (param153.data.code == 0) {
          var record154 = {};
          try {
            record154 = JSON.parse(param153.data.list.AlarmNoticeParams);
            "Mail" == param147 ? vm148.EmailForm.setFieldsValue({
              MailEnable: record154.IsEnable,
              MailServerIP: record154.MailServerIP,
              MailServerPort: record154.MailServerPort.toString(),
              MailSendUser: record154.MailSendUser,
              MailSendPassword: record154.MailSendPassword,
              MailSendAddress: record154.MailSendAddress,
              MailTo: record154.MailTo,
              TLS: record154.TLS,
              MailSendUserName: record154.MailSendUserName,
              MailSendSubject: record154.MailSendSubject
            }) : "weChat" == param147 ? vm148.weChatForm.setFieldsValue({
              WeChatEnable: record154.IsEnable,
              EnterpriseID: record154.EnterpriseID,
              AgentId: record154.AgentId.toString(),
              Secret: record154.Secret
            }) : "dingTalk" == param147 ? vm148.DingTalkList = record154 : "Phone" == param147 ? (vm148.PhoneForm.setFieldsValue({
              PhoneNoticeEnable: record154.IsEnable,
              SendPhoneNumbers: record154.PhoneNumbers,
              EveryDayCount: record154.EveryDayCount.toString(),
              AccessKeyId: record154.AliYunSms.AccessKeyId,
              AccessKeySecret: record154.AliYunSms.AccessKeySecret,
              SignName: record154.AliYunSms.SignName,
              TemplateCode: record154.AliYunSms.TemplateCode
            }), vm148.showAlarmItems = record154.SendAlarmLevel) : "IhiyiVoice" == param147 ? (vm148.VoiceForm.setFieldsValue({
              PhoneNoticeEnable: record154.IsEnable,
              SendPhoneNumbers: record154.PhoneNumbers,
              EveryDayCount: record154.EveryDayCount.toString(),
              AccessKeyId: record154.IhuyiVoice.AccessKeyId,
              AccessKeySecret: record154.IhuyiVoice.AccessKeySecret,
              TemplateCode: record154.IhuyiVoice.TemplateCode
            }), vm148.showAlarmVoiceItems = record154.SendAlarmLevel) : "Script" == param147 && (vm148.ScriptForm.setFieldsValue({
              ScriptNoticeEnable: record154.IsEnable
            }), vm148.ScriptNoticeList = record154.ScriptList || [], vm148.showScriptAlarmItems = record154.SendAlarmLevel || [], vm148.ScriptSendOnAlarm = false !== record154.SendOnAlarm, vm148.ScriptSendOnClear = true === record154.SendOnClear);
          } catch (local157) {}
        }
        vm148.messageShowLoad = false;
      }).catch(function (param159) {
        vm148.messageShowLoad = false;
        vm148.$message.error(vm148.$t("loginPage.serverError"), 3);
      });
    },
    UpdateAlarmNotice: function (param161) {
      var vm162 = this,
        vm163 = this,
        handler164 = function (param177) {
          var record178 = {
            type: param161,
            params: JSON.stringify(param177)
          };
          vm163.messageShowLoad = true;
          fn86(record178).then(function (param181) {
            param181.data.code == 0 ? vm163.$message.success(vm163.$t("AlarmTips.SaveSuccess")) : vm163.$message.error(vm163.$t("AlarmTips.SaveFailed"));
            vm163.messageShowLoad = false;
          }).catch(function (param183) {
            vm163.messageShowLoad = false;
            vm163.$message.error(vm163.$t("loginPage.serverError"), 3);
          });
        };
      if ("Mail" == param161) {
        var handler165 = function () {
          return {
            IsEnable: vm162.EmailForm.getFieldValue("MailEnable"),
            MailServerIP: vm162.EmailForm.getFieldValue("MailServerIP") || "",
            MailServerPort: parseInt(vm162.EmailForm.getFieldValue("MailServerPort")) ? parseInt(vm162.EmailForm.getFieldValue("MailServerPort")) : 25,
            MailSendUser: vm162.EmailForm.getFieldValue("MailSendUser") || "",
            MailSendPassword: vm162.EmailForm.getFieldValue("MailSendPassword") || "",
            MailSendAddress: vm162.EmailForm.getFieldValue("MailSendAddress") || "",
            MailTo: vm162.EmailForm.getFieldValue("MailTo") || "",
            TLS: vm162.EmailForm.getFieldValue("TLS"),
            MailSendUserName: vm162.EmailForm.getFieldValue("MailSendUserName") || "",
            MailSendSubject: vm162.EmailForm.getFieldValue("MailSendSubject") || ""
          };
        };
        return this.EmailForm.getFieldValue("MailEnable") ? void this.EmailForm.validateFields(function (param185) {
          param185 || handler164(handler165());
        }) : void handler164(handler165());
      }
      if ("weChat" == param161) {
        var handler166 = function () {
          return {
            IsEnable: vm162.weChatForm.getFieldValue("WeChatEnable"),
            EnterpriseID: vm162.weChatForm.getFieldValue("EnterpriseID") || "",
            AgentId: parseInt(vm162.weChatForm.getFieldValue("AgentId")) ? parseInt(vm162.weChatForm.getFieldValue("AgentId")) : 0,
            Secret: vm162.weChatForm.getFieldValue("Secret") || ""
          };
        };
        return this.weChatForm.getFieldValue("WeChatEnable") ? void this.weChatForm.validateFields(function (param187) {
          param187 || handler164(handler166());
        }) : void handler164(handler166());
      }
      if ("Phone" == param161) {
        var handler167 = function () {
          return {
            IsEnable: vm162.PhoneForm.getFieldValue("PhoneNoticeEnable"),
            SmsType: parseInt(vm162.PhoneForm.getFieldValue("SmsType")) ? parseInt(vm162.PhoneForm.getFieldValue("SmsType")) : 1,
            AliYunSms: {
              AccessKeyId: vm162.PhoneForm.getFieldValue("AccessKeyId") || "",
              AccessKeySecret: vm162.PhoneForm.getFieldValue("AccessKeySecret") || "",
              SignName: vm162.PhoneForm.getFieldValue("SignName") || "",
              TemplateCode: vm162.PhoneForm.getFieldValue("TemplateCode") || ""
            },
            SendAlarmLevel: vm162.showAlarmItems,
            PhoneNumbers: vm162.PhoneForm.getFieldValue("SendPhoneNumbers") || "",
            EveryDayCount: parseInt(vm162.PhoneForm.getFieldValue("EveryDayCount")) ? parseInt(vm162.PhoneForm.getFieldValue("EveryDayCount")) : 10
          };
        };
        return this.PhoneForm.getFieldValue("PhoneNoticeEnable") ? void this.PhoneForm.validateFields(function (param189) {
          param189 || handler164(handler167());
        }) : void handler164(handler167());
      }
      if ("dingTalk" != param161) {
        if ("IhiyiVoice" == param161) {
          var handler168 = function () {
            return {
              IsEnable: vm162.VoiceForm.getFieldValue("PhoneNoticeEnable"),
              VoiceType: parseInt(vm162.VoiceForm.getFieldValue("SmsType")) ? parseInt(vm162.VoiceForm.getFieldValue("SmsType")) : 1,
              IhuyiVoice: {
                AccessKeyId: vm162.VoiceForm.getFieldValue("AccessKeyId") || "",
                AccessKeySecret: vm162.VoiceForm.getFieldValue("AccessKeySecret") || "",
                TemplateCode: vm162.VoiceForm.getFieldValue("TemplateCode") || ""
              },
              SendAlarmLevel: vm162.showAlarmVoiceItems,
              PhoneNumbers: vm162.VoiceForm.getFieldValue("SendPhoneNumbers") || "",
              EveryDayCount: parseInt(vm162.VoiceForm.getFieldValue("EveryDayCount")) ? parseInt(vm162.VoiceForm.getFieldValue("EveryDayCount")) : 10
            };
          };
          return this.VoiceForm.getFieldValue("PhoneNoticeEnable") ? void this.VoiceForm.validateFields(function (param191) {
            param191 || handler164(handler168());
          }) : void handler164(handler168());
        }
        "Script" != param161 || this.ScriptForm.validateFields(function (param193) {
          param193 || handler164({
            IsEnable: vm162.ScriptForm.getFieldValue("ScriptNoticeEnable"),
            ScriptList: vm162.ScriptNoticeList,
            SendAlarmLevel: vm162.showScriptAlarmItems,
            SendOnAlarm: vm162.ScriptSendOnAlarm,
            SendOnClear: vm162.ScriptSendOnClear
          });
        });
      } else handler164(this.DingTalkList);
    },
    TestEmail: function () {
      var vm195 = this,
        vm196 = this;
      this.EmailForm.validateFields(function (param199) {
        if (!param199) {
          var record200 = {};
          record200.IsEnable = vm195.EmailForm.getFieldValue("MailEnable");
          record200.MailServerIP = vm195.EmailForm.getFieldValue("MailServerIP");
          record200.MailServerPort = parseInt(vm195.EmailForm.getFieldValue("MailServerPort"));
          record200.MailSendUser = vm195.EmailForm.getFieldValue("MailSendUser");
          record200.MailSendPassword = vm195.EmailForm.getFieldValue("MailSendPassword");
          record200.MailSendAddress = vm195.EmailForm.getFieldValue("MailSendAddress");
          record200.MailTo = vm195.EmailForm.getFieldValue("MailTo");
          record200.TLS = vm195.EmailForm.getFieldValue("TLS");
          record200.MailSendUserName = vm195.EmailForm.getFieldValue("MailSendUserName");
          record200.MailSendSubject = vm195.EmailForm.getFieldValue("MailSendSubject");
          var record201 = {
            type: "Mail",
            params: JSON.stringify(record200)
          };
          vm195.messageShowLoad = true;
          fn88(record201).then(function (param205) {
            param205.data.code == 0 ? vm196.$message.success(vm196.$t("AlarmTips.Email.SendSuccess")) : vm196.$message.error(vm196.$t("AlarmTips.Email.SendFailed"));
            vm196.messageShowLoad = false;
          }).catch(function (param207) {
            vm196.messageShowLoad = false;
            vm196.$message.error(vm196.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    TestWeChat: function () {
      var vm209 = this,
        vm210 = this;
      this.weChatForm.validateFields(function (param213) {
        if (!param213) {
          var record214 = {};
          record214.IsEnable = vm209.weChatForm.getFieldValue("WeChatEnable");
          record214.EnterpriseID = vm209.weChatForm.getFieldValue("EnterpriseID");
          record214.AgentId = parseInt(vm209.weChatForm.getFieldValue("AgentId"));
          record214.Secret = vm209.weChatForm.getFieldValue("Secret");
          var record215 = {
            type: "weChat",
            params: JSON.stringify(record214)
          };
          vm209.messageShowLoad = true;
          fn88(record215).then(function (param219) {
            param219.data.code == 0 ? vm210.$message.success(vm210.$t("AlarmTips.Email.SendSuccess")) : -6 == param219.data.code ? vm210.$message.error(param219.data.msg) : vm210.$message.error(vm210.$t("AlarmTips.Email.SendFailed"));
            vm210.messageShowLoad = false;
          }).catch(function (param221) {
            vm210.messageShowLoad = false;
            vm210.$message.error(vm210.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    TestSms: function () {
      var vm223 = this,
        vm224 = this;
      this.PhoneForm.validateFields(function (param227) {
        if (!param227) {
          var record228 = {};
          record228.IsEnable = vm223.PhoneForm.getFieldValue("PhoneNoticeEnable");
          record228.SmsType = parseInt(vm223.PhoneForm.getFieldValue("SmsType"));
          record228.AliYunSms = {
            AccessKeyId: vm223.PhoneForm.getFieldValue("AccessKeyId"),
            AccessKeySecret: vm223.PhoneForm.getFieldValue("AccessKeySecret"),
            SignName: vm223.PhoneForm.getFieldValue("SignName"),
            TemplateCode: vm223.PhoneForm.getFieldValue("TemplateCode")
          };
          record228.SendAlarmLevel = vm223.showAlarmItems;
          record228.PhoneNumbers = vm223.PhoneForm.getFieldValue("SendPhoneNumbers");
          record228.EveryDayCount = parseInt(vm223.PhoneForm.getFieldValue("EveryDayCount"));
          var record229 = {
            type: "Phone",
            params: JSON.stringify(record228)
          };
          vm223.messageShowLoad = true;
          fn88(record229).then(function (param233) {
            param233.data.code == 0 ? vm224.$message.success(vm224.$t("AlarmTips.Email.SendSuccess")) : -3 == param233.data.code ? vm224.$message.error(param233.data.msg) : vm224.$message.error(vm224.$t("AlarmTips.Email.SendFailed"));
            vm224.messageShowLoad = false;
          }).catch(function (param235) {
            vm224.messageShowLoad = false;
            vm224.$message.error(vm224.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    TestDingTalk: function (param237) {
      var vm238 = this,
        record239 = {
          type: "dingTalk",
          index: param237,
          params: JSON.stringify(this.DingTalkList)
        };
      this.messageShowLoad = true;
      fn88(record239).then(function (param243) {
        param243.data.code == 0 ? vm238.$message.success(vm238.$t("AlarmTips.Email.SendSuccess")) : -2 == param243.data.code ? vm238.$message.error(param243.data.msg) : -3 == param243.data.code ? vm238.$message.error(vm238.$t("AlarmTips.dingTalk.ParamError")) : vm238.$message.error(vm238.$t("AlarmTips.Email.SendFailed"));
        vm238.messageShowLoad = false;
      }).catch(function (param245) {
        vm238.messageShowLoad = false;
        vm238.$message.error(vm238.$t("loginPage.serverError"), 3);
      });
    },
    saveSpeech: function () {
      var record247 = {
        enable: this.WEBSpeechEnable,
        speed: this.WEBSpeechSpeed
      };
      localStorage.setItem("Speech", JSON.stringify(record247));
      this.$message.success(this.$t("AlarmTips.SaveSuccess"));
    },
    saveAlarmWindows: function () {
      var record249 = {
        enable: this.AlarmWindowsEnable,
        Level: this.showWindowsAlarmItems,
        isClose: this.AlarmWindowsAutoClose
      };
      localStorage.setItem("AlarmWindow", JSON.stringify(record249));
      this.$message.success(this.$t("AlarmTips.SaveSuccess"));
    },
    callback: function (param251) {
      if (this.tabKey = param251, param251 == 1) {
        var local252 = localStorage.getItem("Speech");
        if ("null" == local252 || null == local252 || "" == local252) {
          this.WEBSpeechEnable = true;
          this.WEBSpeechSpeed = 1;
        } else {
          var local253 = JSON.parse(local252);
          this.WEBSpeechEnable = local253.enable;
          this.WEBSpeechSpeed = local253.speed;
        }
      } else param251 == 2 ? this.GetAlarmNotice("Mail") : param251 == 3 ? this.GetAlarmNotice("Phone") : param251 == 4 ? this.GetAlarmNotice("dingTalk") : param251 == 5 ? this.GetAlarmNotice("weChat") : param251 == 7 ? this.GetAlarmNotice("IhiyiVoice") : param251 == 8 && (this.GetScriptList(), this.GetAlarmNotice("Script"));
    },
    TestVoice: function () {
      var vm257 = this,
        vm258 = this;
      this.VoiceForm.validateFields(function (param261) {
        if (!param261) {
          var record262 = {};
          record262.IsEnable = vm257.VoiceForm.getFieldValue("PhoneNoticeEnable");
          record262.VoiceType = parseInt(vm257.VoiceForm.getFieldValue("SmsType")) ? parseInt(vm257.VoiceForm.getFieldValue("SmsType")) : 1;
          record262.IhuyiVoice = {
            AccessKeyId: vm257.VoiceForm.getFieldValue("AccessKeyId"),
            AccessKeySecret: vm257.VoiceForm.getFieldValue("AccessKeySecret"),
            TemplateCode: vm257.VoiceForm.getFieldValue("TemplateCode")
          };
          record262.SendAlarmLevel = vm257.showAlarmVoiceItems;
          record262.PhoneNumbers = vm257.VoiceForm.getFieldValue("SendPhoneNumbers");
          record262.EveryDayCount = parseInt(vm257.VoiceForm.getFieldValue("EveryDayCount")) ? parseInt(vm257.VoiceForm.getFieldValue("EveryDayCount")) : 10;
          var record263 = {
            type: "IhiyiVoice",
            params: JSON.stringify(record262)
          };
          vm257.messageShowLoad = true;
          fn88(record263).then(function (param267) {
            param267.data.code == 0 ? vm258.$message.success(vm258.$t("AlarmTips.Email.SendSuccess")) : -3 == param267.data.code ? vm258.$message.error(param267.data.msg) : vm258.$message.error(vm258.$t("AlarmTips.Email.SendFailed"));
            vm258.messageShowLoad = false;
          }).catch(function (param269) {
            vm258.messageShowLoad = false;
            vm258.$message.error(vm258.$t("loginPage.serverError"), 3);
          });
        }
      });
    }
  }
};</script>
<style src="@/styles/chunks/chunk-4d69e510.css"></style>
