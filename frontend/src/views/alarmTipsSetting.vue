<template>
<a-card>
  <a-spin :spinning="messageShowLoad">
    <a-tabs default-active-key="1" @change="callback">
      <a-tab-pane key="1">
        <span style="font-size: 20px" slot="tab">
          <icon-font type="icon-speech">
          </icon-font>
          {{ $t('AlarmTips.WEBSpeech.title') }}</span>
          <template v-if="1==tabKey">
            <a-form style="padding: 100px" :form="SpeechFrom" layout="vertical">
              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('AlarmTips.WEBSpeech.title')">
                <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model="WEBSpeechEnable">
                </a-switch>
              </a-form-item>
              <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                <span slot="label">
                  {{ $t('AlarmTips.WEBSpeech.Speed') }}
                  <a-tooltip :title="$t('AlarmTips.WEBSpeech.SpeedTips')">
                    <a-icon type="question-circle-o">
                    </a-icon>
                  </a-tooltip>
                </span>
                <a-slider :marks="marks" :tooltip-visible="true" :min="0.1" :max="2.01" :step="0.1" v-model="WEBSpeechSpeed">
                </a-slider>
              </a-form-item>
              <a-form-item style="margin-left: 100px" :label-col="{span:3}" :wrapper-col="{span:7}">
                <a-button type="primary" v-auth:role="'edit'" @click="saveSpeech">
                  {{ $t('AlarmTips.Save') }}</a-button>
                </a-form-item>
              </a-form>
            </template>
          </a-tab-pane>
          <a-tab-pane force-render="" key="2">
            <span style="font-size: 20px" slot="tab">
              <a-icon type="mail">
              </a-icon>
              {{ $t('AlarmTips.Email.title') }}</span>
              <template v-if="2==tabKey">
                <div style="padding: 20px">
                  <a-form style="padding: 10px" :form="EmailForm" layout="vertical">
                    <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t('AlarmTips.Email.EmailNotice')">
                      <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-decorator="['MailEnable',{initialValue:true,valuePropName:'checked',rules:[{required:false,message:$t('AlarmTips.Email.EmailNotice')}]}]">
                      </a-switch>
                    </a-form-item>
                    <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                      <span slot="label">
                        {{ $t('AlarmTips.Email.MailServer') }}</span>
                        <a-input autocomplete="autocomplete" v-decorator="['MailServerIP',{rules:[{required:true,message:$t('AlarmTips.Email.MailServer'),whitespace:true}]}]">
                        </a-input>
                      </a-form-item>
                      <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                        <span slot="label">
                          {{ $t('AlarmTips.Email.MailServerPort') }}</span>
                          <a-input autocomplete="autocomplete" v-decorator="['MailServerPort',{rules:[{required:true,message:$t('AlarmTips.Email.MailServerPort'),whitespace:true}]}]">
                          </a-input>
                        </a-form-item>
                        <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                          <span slot="label">
                            {{ $t('AlarmTips.Email.MailUser') }}</span>
                            <a-input autocomplete="autocomplete" v-decorator="['MailSendUser',{rules:[{required:true,message:$t('AlarmTips.Email.MailUser'),whitespace:true}]}]">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                            <span slot="label">
                              {{ $t('AlarmTips.Email.MailPassword') }}</span>
                              <a-input-password autocomplete="autocomplete" v-decorator="['MailSendPassword',{rules:[{required:true,message:$t('AlarmTips.Email.MailPassword'),whitespace:true}]}]">
                              </a-input-password>
                            </a-form-item>
                            <a-form-item style="display: none" :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t('AlarmTips.Email.TLS')">
                              <a-switch :checked-children="$t('AlarmTips.Email.TLSEnable')" :un-checked-children="$t('AlarmTips.Email.TLSDisable')" v-decorator="['TLS',{initialValue:true,valuePropName:'checked',rules:[{required:false,message:$t('AlarmTips.Email.TLS')}]}]">
                              </a-switch>
                            </a-form-item>
                            <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                              <span slot="label">
                                {{ $t('AlarmTips.Email.MailTo') }}
                                <a-tooltip :title="$t('AlarmTips.Email.MailToTips')">
                                  <a-icon type="question-circle-o">
                                  </a-icon>
                                </a-tooltip>
                              </span>
                              <a-input autocomplete="autocomplete" v-decorator="['MailTo',{rules:[{required:false,message:$t('AlarmTips.Email.MailTo'),whitespace:true}]}]">
                              </a-input>
                            </a-form-item>
                            <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                              <span slot="label">
                                {{ $t('AlarmTips.Email.MailSendUserName') }}</span>
                                <a-input autocomplete="autocomplete" v-decorator="['MailSendUserName',{rules:[{required:true,message:$t('AlarmTips.Email.MailSendUserName'),whitespace:true}]}]">
                                </a-input>
                              </a-form-item>
                              <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                <span slot="label">
                                  {{ $t('AlarmTips.Email.MailSendSubject') }}</span>
                                  <a-input autocomplete="autocomplete" v-decorator="['MailSendSubject',{rules:[{required:true,message:$t('AlarmTips.Email.MailSendSubject'),whitespace:true}]}]">
                                  </a-input>
                                </a-form-item>
                                <a-form-item style="margin-left: 100px" :label-col="{span:3}" :wrapper-col="{span:7}">
                                  <a-button type="primary" v-auth:role="'edit'" @click="UpdateAlarmNotice('Mail')">
                                    {{ $t('AlarmTips.Save') }}</a-button>
                                    <a-button style="margin-left: 10px" type="primary" @click="TestEmail">
                                      {{ $t('AlarmTips.Test') }}</a-button>
                                    </a-form-item>
                                  </a-form>
                                </div>
                              </template>
                            </a-tab-pane>
                            <a-tab-pane key="3">
                              <span style="font-size: 20px" slot="tab">
                                <icon-font type="icon-duanxin">
                                </icon-font>
                                {{ $t('AlarmTips.Phone.title') }}</span>
                                <a-form style="padding: 10px" :form="PhoneForm" layout="vertical">
                                  <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t('AlarmTips.Phone.NoticeEnable')">
                                    <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-decorator="['PhoneNoticeEnable',{initialValue:true,valuePropName:'checked',rules:[{required:false,message:$t('AlarmTips.Phone.EmailNotice')}]}]">
                                    </a-switch>
                                  </a-form-item>
                                  <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                    <span slot="label">
                                      {{ $t('AlarmTips.Phone.SMSFactory') }}</span>
                                      <a-select style="width: 100%" v-decorator="['SmsType',{initialValue:'1',rules:[{required:false,message:$t('AlarmTips.Phone.SMSFactory')}]}]">
                                        <a-select-option value="1">
                                          {{ $t('AlarmTips.Phone.AliYunSms') }}</a-select-option>
                                        </a-select>
                                      </a-form-item>
                                      <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                        <span slot="label">
                                          {{ $t('AlarmTips.Phone.AccessKeyId') }}</span>
                                          <a-input autocomplete="autocomplete" v-decorator="['AccessKeyId',{rules:[{required:true,message:$t('AlarmTips.Phone.AccessKeyId'),whitespace:true}]}]">
                                          </a-input>
                                        </a-form-item>
                                        <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                          <span slot="label">
                                            {{ $t('AlarmTips.Phone.AccessKeySecret') }}</span>
                                            <a-input autocomplete="autocomplete" v-decorator="['AccessKeySecret',{rules:[{required:true,message:$t('AlarmTips.Phone.AccessKeySecret'),whitespace:true}]}]">
                                            </a-input>
                                          </a-form-item>
                                          <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                            <span slot="label">
                                              {{ $t('AlarmTips.Phone.SignName') }}</span>
                                              <a-input autocomplete="autocomplete" v-decorator="['SignName',{rules:[{required:true,message:$t('AlarmTips.Phone.SignName'),whitespace:true}]}]">
                                              </a-input>
                                            </a-form-item>
                                            <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                              <span slot="label">
                                                {{ $t('AlarmTips.Phone.TemplateCode') }}</span>
                                                <a-input autocomplete="autocomplete" v-decorator="['TemplateCode',{rules:[{required:true,message:$t('AlarmTips.Phone.TemplateCode'),whitespace:true}]}]">
                                                </a-input>
                                              </a-form-item>
                                              <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                <span slot="label">
                                                  {{ $t('AlarmTips.Phone.EveryDayCount') }}</span>
                                                  <a-input style="width: 100%" autocomplete="autocomplete" v-decorator="['EveryDayCount',{rules:[{required:true,message:$t('AlarmTips.Phone.EveryDayCount'),whitespace:true}]}]">
                                                  </a-input>
                                                </a-form-item>
                                                <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                  <span slot="label">
                                                    {{ $t('AlarmTips.Phone.SendAlarmLevel') }}</span>
                                                    <a-select style="width: 100%" mode="multiple" :allowClear="true" v-model="showAlarmItems">
                                                      <a-select-option value="0">
                                                        {{ $t('dataModel.alarm.Tips') }}</a-select-option>
                                                        <a-select-option value="1">
                                                          {{ $t('dataModel.alarm.Minor') }}</a-select-option>
                                                          <a-select-option value="2">
                                                            {{ $t('dataModel.alarm.Importance') }}</a-select-option>
                                                            <a-select-option value="3">
                                                              {{ $t('dataModel.alarm.Urgency') }}</a-select-option>
                                                              <a-select-option value="4">
                                                                {{ $t('dataModel.alarm.Deadly') }}</a-select-option>
                                                              </a-select>
                                                            </a-form-item>
                                                            <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                              <span slot="label">
                                                                {{ $t('AlarmTips.Phone.SendPhoneNumbers') }}
                                                                <a-tooltip :title="$t('AlarmTips.Phone.SendPhoneNumbersTips')">
                                                                  <a-icon type="question-circle-o">
                                                                  </a-icon>
                                                                </a-tooltip>
                                                              </span>
                                                              <a-input style="width: 100%" autocomplete="autocomplete" v-decorator="['SendPhoneNumbers',{rules:[{required:true,message:$t('AlarmTips.Phone.SendPhoneNumbers'),whitespace:true}]}]">
                                                              </a-input>
                                                            </a-form-item>
                                                            <a-form-item style="margin-left: 100px" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                              <a-button type="primary" v-auth:role="'edit'" @click="UpdateAlarmNotice('Phone')">
                                                                {{ $t('AlarmTips.Save') }}</a-button>
                                                                <a-button style="margin-left: 10px" type="primary" @click="TestSms">
                                                                  {{ $t('AlarmTips.Test') }}</a-button>
                                                                </a-form-item>
                                                              </a-form>
                                                            </a-tab-pane>
                                                            <a-tab-pane key="4">
                                                              <span style="font-size: 20px" slot="tab">
                                                                <icon-font type="icon-dingtalk">
                                                                </icon-font>
                                                                {{ $t('AlarmTips.dingTalk.title') }}</span>
                                                                <a-button type="primary" icon="save" v-auth:role="'edit'" @click="UpdateAlarmNotice('dingTalk')">
                                                                  {{ $t('AlarmTips.Save') }}</a-button>
                                                                  <a-divider type="vertical">
                                                                  </a-divider>
                                                                  <a-button icon="plus" v-auth:role="'add'" @click="AddDingTalk">
                                                                    {{ $t('AlarmTips.dingTalk.New') }}</a-button>
                                                                    <template v-if="4==tabKey">
                                                                      <div style="padding: 20px">
                                                                        <template v-for="(item, index) in DingTalkList">
                                                                          <a-form layout="inline" :key="index">
                                                                            <a-form-item :label="$t('AlarmTips.dingTalk.DingTalkEnable')">
                                                                              <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model="item.IsEnable">
                                                                              </a-switch>
                                                                            </a-form-item>
                                                                            <a-form-item>
                                                                              <span slot="label">
                                                                                {{ $t('AlarmTips.dingTalk.Webhook') }}</span>
                                                                                <a-input autocomplete="autocomplete" v-model="item.Webhook">
                                                                                </a-input>
                                                                              </a-form-item>
                                                                              <a-form-item>
                                                                                <span slot="label">
                                                                                  {{ $t('AlarmTips.dingTalk.Secret') }}</span>
                                                                                  <a-input autocomplete="autocomplete" v-model="item.Secret">
                                                                                  </a-input>
                                                                                </a-form-item>
                                                                                <a-form-item>
                                                                                  <a-button style="margin-left: 10px" type="primary" icon="arrow-right" @click="TestDingTalk(index)">
                                                                                    {{ $t('AlarmTips.Test') }}</a-button>
                                                                                    <a-popconfirm :title="$t('AlarmTips.dingTalk.DeleteTips')" v-auth:role="'delete'" @confirm="DelDingTalk(index)">
                                                                                      <a-button style="margin-left: 10px" type="danger" icon="close">
                                                                                        {{ $t('AlarmTips.dingTalk.Delete') }}</a-button>
                                                                                      </a-popconfirm>
                                                                                    </a-form-item>
                                                                                  </a-form>
                                                                                </template>
                                                                              </div>
                                                                            </template>
                                                                          </a-tab-pane>
                                                                          <a-tab-pane key="5">
                                                                            <span style="font-size: 20px" slot="tab">
                                                                              <a-icon type="wechat">
                                                                              </a-icon>
                                                                              {{ $t('AlarmTips.Wechat.title') }}</span>
                                                                              <a-form style="padding: 10px" :form="weChatForm" layout="vertical">
                                                                                <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t('AlarmTips.Wechat.Enable')">
                                                                                  <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-decorator="['WeChatEnable',{initialValue:true,valuePropName:'checked',rules:[{required:false,message:$t('AlarmTips.Email.EmailNotice')}]}]">
                                                                                  </a-switch>
                                                                                </a-form-item>
                                                                                <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                  <span slot="label">
                                                                                    {{ $t('AlarmTips.Wechat.EnterpriseID') }}</span>
                                                                                    <a-input autocomplete="autocomplete" v-decorator="['EnterpriseID',{rules:[{required:true,message:$t('AlarmTips.Wechat.EnterpriseID'),whitespace:true}]}]">
                                                                                    </a-input>
                                                                                  </a-form-item>
                                                                                  <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                    <span slot="label">
                                                                                      {{ $t('AlarmTips.Wechat.AgentId') }}</span>
                                                                                      <a-input autocomplete="autocomplete" v-decorator="['AgentId',{rules:[{required:true,message:$t('AlarmTips.Wechat.AgentId'),whitespace:true}]}]">
                                                                                      </a-input>
                                                                                    </a-form-item>
                                                                                    <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                      <span slot="label">
                                                                                        {{ $t('AlarmTips.Wechat.Secret') }}</span>
                                                                                        <a-input autocomplete="autocomplete" v-decorator="['Secret',{rules:[{required:true,message:$t('AlarmTips.Wechat.Secret'),whitespace:true}]}]">
                                                                                        </a-input>
                                                                                      </a-form-item>
                                                                                      <a-form-item style="margin-left: 100px" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                        <a-button type="primary" v-auth:role="'edit'" @click="UpdateAlarmNotice('weChat')">
                                                                                          {{ $t('AlarmTips.Save') }}</a-button>
                                                                                          <a-button style="margin-left: 10px" type="primary" @click="TestWeChat">
                                                                                            {{ $t('AlarmTips.Test') }}</a-button>
                                                                                          </a-form-item>
                                                                                        </a-form>
                                                                                      </a-tab-pane>
                                                                                      <a-tab-pane key="6">
                                                                                        <span style="font-size: 20px" slot="tab">
                                                                                          <icon-font type="icon-guzhangyuce">
                                                                                          </icon-font>
                                                                                          {{ $t('AlarmTips.AlarmWindows.title') }}</span>
                                                                                          <template v-if="6==tabKey">
                                                                                            <a-form style="padding: 100px" :form="AlarmWindowsFrom" layout="vertical">
                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('AlarmTips.AlarmWindows.title')">
                                                                                                <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model="AlarmWindowsEnable">
                                                                                                </a-switch>
                                                                                              </a-form-item>
                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                <span slot="label">
                                                                                                  {{ $t('AlarmTips.AlarmWindows.OpenLevel') }}</span>
                                                                                                  <a-select style="width: 100%" mode="multiple" :allowClear="true" v-model="showWindowsAlarmItems">
                                                                                                    <a-select-option value="0">
                                                                                                      {{ $t('dataModel.alarm.Tips') }}</a-select-option>
                                                                                                      <a-select-option value="1">
                                                                                                        {{ $t('dataModel.alarm.Minor') }}</a-select-option>
                                                                                                        <a-select-option value="2">
                                                                                                          {{ $t('dataModel.alarm.Importance') }}</a-select-option>
                                                                                                          <a-select-option value="3">
                                                                                                            {{ $t('dataModel.alarm.Urgency') }}</a-select-option>
                                                                                                            <a-select-option value="4">
                                                                                                              {{ $t('dataModel.alarm.Deadly') }}</a-select-option>
                                                                                                            </a-select>
                                                                                                          </a-form-item>
                                                                                                          <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('AlarmTips.AlarmWindows.AutoClose')">
                                                                                                            <a-switch :checked-children="$t('AlarmTips.AlarmWindows.AutoCloseOpen')" :un-checked-children="$t('AlarmTips.AlarmWindows.AutoCloseTrue')" v-model="AlarmWindowsAutoClose">
                                                                                                            </a-switch>
                                                                                                          </a-form-item>
                                                                                                          <a-form-item style="margin-left: 100px" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                            <a-button type="primary" @click="saveAlarmWindows">
                                                                                                              {{ $t('AlarmTips.Save') }}</a-button>
                                                                                                            </a-form-item>
                                                                                                          </a-form>
                                                                                                        </template>
                                                                                                      </a-tab-pane>
                                                                                                      <a-tab-pane key="7">
                                                                                                        <span style="font-size: 20px" slot="tab">
                                                                                                          <icon-font type="icon-shouji">
                                                                                                          </icon-font>
                                                                                                          {{ $t('AlarmTips.Voice.title') }}</span>
                                                                                                          <a-form style="padding: 10px" :form="VoiceForm" layout="vertical">
                                                                                                            <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t('AlarmTips.Voice.NoticeEnable')">
                                                                                                              <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-decorator="['PhoneNoticeEnable',{initialValue:true,valuePropName:'checked',rules:[{required:false,message:$t('AlarmTips.Voice.EmailNotice')}]}]">
                                                                                                              </a-switch>
                                                                                                            </a-form-item>
                                                                                                            <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                              <span slot="label">
                                                                                                                {{ $t('AlarmTips.Voice.SMSFactory') }}</span>
                                                                                                                <a-select style="width: 100%" v-decorator="['SmsType',{initialValue:'1',rules:[{required:false,message:$t('AlarmTips.Voice.SMSFactory')}]}]">
                                                                                                                  <a-select-option value="1">
                                                                                                                    {{ $t('AlarmTips.Voice.AliYunSms') }}</a-select-option>
                                                                                                                  </a-select>
                                                                                                                </a-form-item>
                                                                                                                <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                                  <span slot="label">
                                                                                                                    {{ $t('AlarmTips.Voice.AccessKeyId') }}</span>
                                                                                                                    <a-input autocomplete="autocomplete" v-decorator="['AccessKeyId',{rules:[{required:true,message:$t('AlarmTips.Voice.AccessKeyId'),whitespace:true}]}]">
                                                                                                                    </a-input>
                                                                                                                  </a-form-item>
                                                                                                                  <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                                    <span slot="label">
                                                                                                                      {{ $t('AlarmTips.Voice.AccessKeySecret') }}</span>
                                                                                                                      <a-input autocomplete="autocomplete" v-decorator="['AccessKeySecret',{rules:[{required:true,message:$t('AlarmTips.Voice.AccessKeySecret'),whitespace:true}]}]">
                                                                                                                      </a-input>
                                                                                                                    </a-form-item>
                                                                                                                    <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                                      <span slot="label">
                                                                                                                        {{ $t('AlarmTips.Voice.TemplateCode') }}</span>
                                                                                                                        <a-input autocomplete="autocomplete" v-decorator="['TemplateCode',{rules:[{required:true,message:$t('AlarmTips.Voice.TemplateCode'),whitespace:true}]}]">
                                                                                                                        </a-input>
                                                                                                                      </a-form-item>
                                                                                                                      <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                                        <span slot="label">
                                                                                                                          {{ $t('AlarmTips.Voice.EveryDayCount') }}</span>
                                                                                                                          <a-input style="width: 100%" autocomplete="autocomplete" v-decorator="['EveryDayCount',{rules:[{required:true,message:$t('AlarmTips.Voice.EveryDayCount'),whitespace:true}]}]">
                                                                                                                          </a-input>
                                                                                                                        </a-form-item>
                                                                                                                        <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                                          <span slot="label">
                                                                                                                            {{ $t('AlarmTips.Voice.SendAlarmLevel') }}</span>
                                                                                                                            <a-select style="width: 100%" mode="multiple" :allowClear="true" v-model="showAlarmVoiceItems">
                                                                                                                              <a-select-option value="0">
                                                                                                                                {{ $t('dataModel.alarm.Tips') }}</a-select-option>
                                                                                                                                <a-select-option value="1">
                                                                                                                                  {{ $t('dataModel.alarm.Minor') }}</a-select-option>
                                                                                                                                  <a-select-option value="2">
                                                                                                                                    {{ $t('dataModel.alarm.Importance') }}</a-select-option>
                                                                                                                                    <a-select-option value="3">
                                                                                                                                      {{ $t('dataModel.alarm.Urgency') }}</a-select-option>
                                                                                                                                      <a-select-option value="4">
                                                                                                                                        {{ $t('dataModel.alarm.Deadly') }}</a-select-option>
                                                                                                                                      </a-select>
                                                                                                                                    </a-form-item>
                                                                                                                                    <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                                                      <span slot="label">
                                                                                                                                        {{ $t('AlarmTips.Voice.SendPhoneNumbers') }}
                                                                                                                                        <a-tooltip :title="$t('AlarmTips.Voice.SendPhoneNumbersTips')">
                                                                                                                                          <a-icon type="question-circle-o">
                                                                                                                                          </a-icon>
                                                                                                                                        </a-tooltip>
                                                                                                                                      </span>
                                                                                                                                      <a-input style="width: 100%" autocomplete="autocomplete" v-decorator="['SendPhoneNumbers',{rules:[{required:true,message:$t('AlarmTips.Voice.SendPhoneNumbers'),whitespace:true}]}]">
                                                                                                                                      </a-input>
                                                                                                                                    </a-form-item>
                                                                                                                                    <a-form-item style="margin-left: 100px" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                                                      <a-button type="primary" v-auth:role="'edit'" @click="UpdateAlarmNotice('IhiyiVoice')">
                                                                                                                                        {{ $t('AlarmTips.Save') }}</a-button>
                                                                                                                                        <a-button style="margin-left: 10px" type="primary" @click="TestVoice">
                                                                                                                                          {{ $t('AlarmTips.Test') }}</a-button>
                                                                                                                                        </a-form-item>
                                                                                                                                      </a-form>
                                                                                                                                    </a-tab-pane>
                                                                                                                                    <a-tab-pane key="8">
                                                                                                                                      <span style="font-size: 20px" slot="tab">
                                                                                                                                        <icon-font type="icon-gongjulan-zhihang">
                                                                                                                                        </icon-font>
                                                                                                                                        {{ $t('AlarmTips.Script.title') }}</span>
                                                                                                                                        <a-form style="padding: 10px" :form="ScriptForm" layout="vertical">
                                                                                                                                          <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t('AlarmTips.Script.NoticeEnable')">
                                                                                                                                            <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-decorator="['ScriptNoticeEnable',{initialValue:true,valuePropName:'checked',rules:[{required:false,message:$t('AlarmTips.Script.NoticeEnable')}]}]">
                                                                                                                                            </a-switch>
                                                                                                                                          </a-form-item>
                                                                                                                                          <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t('AlarmTips.Script.ExecuteWhen')">
                                                                                                                                            <a-checkbox v-model="ScriptSendOnAlarm">
                                                                                                                                              {{ $t('AlarmTips.Script.SendOnAlarm') }}</a-checkbox>
                                                                                                                                              <a-checkbox v-model="ScriptSendOnClear">
                                                                                                                                                {{ $t('AlarmTips.Script.SendOnClear') }}</a-checkbox>
                                                                                                                                              </a-form-item>
                                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t('AlarmTips.Script.SendAlarmLevel')">
                                                                                                                                                <a-select style="width: 100%" mode="multiple" :allowClear="true" v-model="showScriptAlarmItems">
                                                                                                                                                  <a-select-option value="0">
                                                                                                                                                    {{ $t('dataModel.alarm.Tips') }}</a-select-option>
                                                                                                                                                    <a-select-option value="1">
                                                                                                                                                      {{ $t('dataModel.alarm.Minor') }}</a-select-option>
                                                                                                                                                      <a-select-option value="2">
                                                                                                                                                        {{ $t('dataModel.alarm.Importance') }}</a-select-option>
                                                                                                                                                        <a-select-option value="3">
                                                                                                                                                          {{ $t('dataModel.alarm.Urgency') }}</a-select-option>
                                                                                                                                                          <a-select-option value="4">
                                                                                                                                                            {{ $t('dataModel.alarm.Deadly') }}</a-select-option>
                                                                                                                                                          </a-select>
                                                                                                                                                        </a-form-item>
                                                                                                                                                        <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t('AlarmTips.Script.ScriptList')">
                                                                                                                                                          <a-select style="width: 100%" mode="multiple" :allowClear="true" :placeholder="$t('AlarmTips.Script.ScriptPlaceholder')" v-model="ScriptNoticeList">
                                                                                                                                                            <template v-for="item in scriptList">
                                                                                                                                                              <a-select-option :value="item.ScriptUuid" :key="item.ScriptUuid">
                                                                                                                                                                {{ item.ScriptName }}</a-select-option>
                                                                                                                                                              </template>
                                                                                                                                                            </a-select>
                                                                                                                                                          </a-form-item>
                                                                                                                                                          <a-form-item style="margin-left: 100px" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                                                                            <a-button type="primary" v-auth:role="'edit'" @click="UpdateAlarmNotice('Script')">
                                                                                                                                                              {{ $t('AlarmTips.Save') }}</a-button>
                                                                                                                                                            </a-form-item>
                                                                                                                                                          </a-form>
                                                                                                                                                        </a-tab-pane>
                                                                                                                                                      </a-tabs>
                                                                                                                                                    </a-spin>
                                                                                                                                                  </a-card>
</template>

<script>import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import * as routes from "@/constants/routes.js";
import * as request2 from "@/api/services/request.js";
import * as scriptApi from "@/api/services/scriptApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
function resolveValue(value) {
  return aResult.apply(this, arguments);
}
function aResult() {
  return (aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue4(itemValue) {
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request2.request(routes.GETALARMNOTICEPAMAMS, request2.httpMethods.POST, itemValue));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue4);
  }))).apply(this, arguments);
}
function resolveValue2(currentValue) {
  return aResult2.apply(this, arguments);
}
function aResult2() {
  return (aResult2 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue5(fieldValue) {
    return regeneratorRuntime.a().wrap(function (prevValue2) {
      for (;;) switch (prevValue2.prev = prevValue2.next) {
        case 0:
          return prevValue2.abrupt("return", request2.request(routes.UPDATEALARMNOTICEPAMAMS, request2.httpMethods.POST, fieldValue));
        case 1:
        case "end":
          return prevValue2.stop();
      }
    }, resolveValue5);
  }))).apply(this, arguments);
}
function resolveValue3(entryValue) {
  return aResult3.apply(this, arguments);
}
function aResult3() {
  return (aResult3 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue6(dataValue) {
    return regeneratorRuntime.a().wrap(function (prevValue3) {
      for (;;) switch (prevValue3.prev = prevValue3.next) {
        case 0:
          return prevValue3.abrupt("return", request2.request(routes.TESTESEND, request2.httpMethods.POST, dataValue));
        case 1:
        case "end":
          return prevValue3.stop();
      }
    }, resolveValue6);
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
      var cachedValue = localStorage.getItem("Speech");
      if ("null" == cachedValue || null == cachedValue || "" == cachedValue) {
        this.WEBSpeechEnable = true;
        this.WEBSpeechSpeed = 1;
      } else {
        var parsedData = JSON.parse(cachedValue);
        this.WEBSpeechEnable = parsedData.enable;
        this.WEBSpeechSpeed = parsedData.speed;
      }
    }
    var cachedValue2 = localStorage.getItem("AlarmWindow");
    "null" == cachedValue2 || null == cachedValue2 || "" == cachedValue2 ? (this.AlarmWindowsEnable = true, this.AlarmWindowsAutoClose = true) : (cachedValue2 = JSON.parse(cachedValue2), this.AlarmWindowsEnable = cachedValue2.enable, this.showWindowsAlarmItems = cachedValue2.Level, this.AlarmWindowsAutoClose = cachedValue2.isClose);
  },
  methods: {
    DelDingTalk: function (optionValue) {
      this.DingTalkList.splice(optionValue, 1);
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
      var componentInstance = this;
      this.scriptList = [];
      scriptApi.getScriptList().then(function (response) {
        response.data.code == 200 && (componentInstance.scriptList = response.data.list || []);
      });
    },
    GetAlarmNotice: function (inputValue) {
      var componentInstance2 = this;
      componentInstance2.dataSource = [];
      var entityRecord = {
        type: inputValue
      };
      this.messageShowLoad = true;
      resolveValue(entityRecord).then(function (response2) {
        if (response2.data.code == 0) {
          var resultRecord = {};
          try {
            resultRecord = JSON.parse(response2.data.list.AlarmNoticeParams);
            "Mail" == inputValue ? componentInstance2.EmailForm.setFieldsValue({
              MailEnable: resultRecord.IsEnable,
              MailServerIP: resultRecord.MailServerIP,
              MailServerPort: resultRecord.MailServerPort.toString(),
              MailSendUser: resultRecord.MailSendUser,
              MailSendPassword: resultRecord.MailSendPassword,
              MailSendAddress: resultRecord.MailSendAddress,
              MailTo: resultRecord.MailTo,
              TLS: resultRecord.TLS,
              MailSendUserName: resultRecord.MailSendUserName,
              MailSendSubject: resultRecord.MailSendSubject
            }) : "weChat" == inputValue ? componentInstance2.weChatForm.setFieldsValue({
              WeChatEnable: resultRecord.IsEnable,
              EnterpriseID: resultRecord.EnterpriseID,
              AgentId: resultRecord.AgentId.toString(),
              Secret: resultRecord.Secret
            }) : "dingTalk" == inputValue ? componentInstance2.DingTalkList = resultRecord : "Phone" == inputValue ? (componentInstance2.PhoneForm.setFieldsValue({
              PhoneNoticeEnable: resultRecord.IsEnable,
              SendPhoneNumbers: resultRecord.PhoneNumbers,
              EveryDayCount: resultRecord.EveryDayCount.toString(),
              AccessKeyId: resultRecord.AliYunSms.AccessKeyId,
              AccessKeySecret: resultRecord.AliYunSms.AccessKeySecret,
              SignName: resultRecord.AliYunSms.SignName,
              TemplateCode: resultRecord.AliYunSms.TemplateCode
            }), componentInstance2.showAlarmItems = resultRecord.SendAlarmLevel) : "IhiyiVoice" == inputValue ? (componentInstance2.VoiceForm.setFieldsValue({
              PhoneNoticeEnable: resultRecord.IsEnable,
              SendPhoneNumbers: resultRecord.PhoneNumbers,
              EveryDayCount: resultRecord.EveryDayCount.toString(),
              AccessKeyId: resultRecord.IhuyiVoice.AccessKeyId,
              AccessKeySecret: resultRecord.IhuyiVoice.AccessKeySecret,
              TemplateCode: resultRecord.IhuyiVoice.TemplateCode
            }), componentInstance2.showAlarmVoiceItems = resultRecord.SendAlarmLevel) : "Script" == inputValue && (componentInstance2.ScriptForm.setFieldsValue({
              ScriptNoticeEnable: resultRecord.IsEnable
            }), componentInstance2.ScriptNoticeList = resultRecord.ScriptList || [], componentInstance2.showScriptAlarmItems = resultRecord.SendAlarmLevel || [], componentInstance2.ScriptSendOnAlarm = false !== resultRecord.SendOnAlarm, componentInstance2.ScriptSendOnClear = true === resultRecord.SendOnClear);
          } catch (localValue) {}
        }
        componentInstance2.messageShowLoad = false;
      }).catch(function (resultValue) {
        componentInstance2.messageShowLoad = false;
        componentInstance2.$message.error(componentInstance2.$t("loginPage.serverError"), 3);
      });
    },
    UpdateAlarmNotice: function (selectedValue) {
      var componentInstance3 = this,
        componentInstance4 = this,
        handleAction = function (cellValue) {
          var requestRecord = {
            type: selectedValue,
            params: JSON.stringify(cellValue)
          };
          componentInstance4.messageShowLoad = true;
          resolveValue2(requestRecord).then(function (response3) {
            response3.data.code == 0 ? componentInstance4.$message.success(componentInstance4.$t("AlarmTips.SaveSuccess")) : componentInstance4.$message.error(componentInstance4.$t("AlarmTips.SaveFailed"));
            componentInstance4.messageShowLoad = false;
          }).catch(function (rowValue) {
            componentInstance4.messageShowLoad = false;
            componentInstance4.$message.error(componentInstance4.$t("loginPage.serverError"), 3);
          });
        };
      if ("Mail" == selectedValue) {
        var handleAction2 = function () {
          return {
            IsEnable: componentInstance3.EmailForm.getFieldValue("MailEnable"),
            MailServerIP: componentInstance3.EmailForm.getFieldValue("MailServerIP") || "",
            MailServerPort: parseInt(componentInstance3.EmailForm.getFieldValue("MailServerPort")) ? parseInt(componentInstance3.EmailForm.getFieldValue("MailServerPort")) : 25,
            MailSendUser: componentInstance3.EmailForm.getFieldValue("MailSendUser") || "",
            MailSendPassword: componentInstance3.EmailForm.getFieldValue("MailSendPassword") || "",
            MailSendAddress: componentInstance3.EmailForm.getFieldValue("MailSendAddress") || "",
            MailTo: componentInstance3.EmailForm.getFieldValue("MailTo") || "",
            TLS: componentInstance3.EmailForm.getFieldValue("TLS"),
            MailSendUserName: componentInstance3.EmailForm.getFieldValue("MailSendUserName") || "",
            MailSendSubject: componentInstance3.EmailForm.getFieldValue("MailSendSubject") || ""
          };
        };
        return this.EmailForm.getFieldValue("MailEnable") ? void this.EmailForm.validateFields(function (payloadValue) {
          payloadValue || handleAction(handleAction2());
        }) : void handleAction(handleAction2());
      }
      if ("weChat" == selectedValue) {
        var handleAction3 = function () {
          return {
            IsEnable: componentInstance3.weChatForm.getFieldValue("WeChatEnable"),
            EnterpriseID: componentInstance3.weChatForm.getFieldValue("EnterpriseID") || "",
            AgentId: parseInt(componentInstance3.weChatForm.getFieldValue("AgentId")) ? parseInt(componentInstance3.weChatForm.getFieldValue("AgentId")) : 0,
            Secret: componentInstance3.weChatForm.getFieldValue("Secret") || ""
          };
        };
        return this.weChatForm.getFieldValue("WeChatEnable") ? void this.weChatForm.validateFields(function (valueA) {
          valueA || handleAction(handleAction3());
        }) : void handleAction(handleAction3());
      }
      if ("Phone" == selectedValue) {
        var handleAction4 = function () {
          return {
            IsEnable: componentInstance3.PhoneForm.getFieldValue("PhoneNoticeEnable"),
            SmsType: parseInt(componentInstance3.PhoneForm.getFieldValue("SmsType")) ? parseInt(componentInstance3.PhoneForm.getFieldValue("SmsType")) : 1,
            AliYunSms: {
              AccessKeyId: componentInstance3.PhoneForm.getFieldValue("AccessKeyId") || "",
              AccessKeySecret: componentInstance3.PhoneForm.getFieldValue("AccessKeySecret") || "",
              SignName: componentInstance3.PhoneForm.getFieldValue("SignName") || "",
              TemplateCode: componentInstance3.PhoneForm.getFieldValue("TemplateCode") || ""
            },
            SendAlarmLevel: componentInstance3.showAlarmItems,
            PhoneNumbers: componentInstance3.PhoneForm.getFieldValue("SendPhoneNumbers") || "",
            EveryDayCount: parseInt(componentInstance3.PhoneForm.getFieldValue("EveryDayCount")) ? parseInt(componentInstance3.PhoneForm.getFieldValue("EveryDayCount")) : 10
          };
        };
        return this.PhoneForm.getFieldValue("PhoneNoticeEnable") ? void this.PhoneForm.validateFields(function (valueB) {
          valueB || handleAction(handleAction4());
        }) : void handleAction(handleAction4());
      }
      if ("dingTalk" != selectedValue) {
        if ("IhiyiVoice" == selectedValue) {
          var handleAction5 = function () {
            return {
              IsEnable: componentInstance3.VoiceForm.getFieldValue("PhoneNoticeEnable"),
              VoiceType: parseInt(componentInstance3.VoiceForm.getFieldValue("SmsType")) ? parseInt(componentInstance3.VoiceForm.getFieldValue("SmsType")) : 1,
              IhuyiVoice: {
                AccessKeyId: componentInstance3.VoiceForm.getFieldValue("AccessKeyId") || "",
                AccessKeySecret: componentInstance3.VoiceForm.getFieldValue("AccessKeySecret") || "",
                TemplateCode: componentInstance3.VoiceForm.getFieldValue("TemplateCode") || ""
              },
              SendAlarmLevel: componentInstance3.showAlarmVoiceItems,
              PhoneNumbers: componentInstance3.VoiceForm.getFieldValue("SendPhoneNumbers") || "",
              EveryDayCount: parseInt(componentInstance3.VoiceForm.getFieldValue("EveryDayCount")) ? parseInt(componentInstance3.VoiceForm.getFieldValue("EveryDayCount")) : 10
            };
          };
          return this.VoiceForm.getFieldValue("PhoneNoticeEnable") ? void this.VoiceForm.validateFields(function (valueC) {
            valueC || handleAction(handleAction5());
          }) : void handleAction(handleAction5());
        }
        "Script" != selectedValue || this.ScriptForm.validateFields(function (valueD) {
          valueD || handleAction({
            IsEnable: componentInstance3.ScriptForm.getFieldValue("ScriptNoticeEnable"),
            ScriptList: componentInstance3.ScriptNoticeList,
            SendAlarmLevel: componentInstance3.showScriptAlarmItems,
            SendOnAlarm: componentInstance3.ScriptSendOnAlarm,
            SendOnClear: componentInstance3.ScriptSendOnClear
          });
        });
      } else handleAction(this.DingTalkList);
    },
    TestEmail: function () {
      var componentInstance5 = this,
        componentInstance6 = this;
      this.EmailForm.validateFields(function (valueE) {
        if (!valueE) {
          var resultRecord2 = {};
          resultRecord2.IsEnable = componentInstance5.EmailForm.getFieldValue("MailEnable");
          resultRecord2.MailServerIP = componentInstance5.EmailForm.getFieldValue("MailServerIP");
          resultRecord2.MailServerPort = parseInt(componentInstance5.EmailForm.getFieldValue("MailServerPort"));
          resultRecord2.MailSendUser = componentInstance5.EmailForm.getFieldValue("MailSendUser");
          resultRecord2.MailSendPassword = componentInstance5.EmailForm.getFieldValue("MailSendPassword");
          resultRecord2.MailSendAddress = componentInstance5.EmailForm.getFieldValue("MailSendAddress");
          resultRecord2.MailTo = componentInstance5.EmailForm.getFieldValue("MailTo");
          resultRecord2.TLS = componentInstance5.EmailForm.getFieldValue("TLS");
          resultRecord2.MailSendUserName = componentInstance5.EmailForm.getFieldValue("MailSendUserName");
          resultRecord2.MailSendSubject = componentInstance5.EmailForm.getFieldValue("MailSendSubject");
          var requestRecord2 = {
            type: "Mail",
            params: JSON.stringify(resultRecord2)
          };
          componentInstance5.messageShowLoad = true;
          resolveValue3(requestRecord2).then(function (response4) {
            response4.data.code == 0 ? componentInstance6.$message.success(componentInstance6.$t("AlarmTips.Email.SendSuccess")) : componentInstance6.$message.error(componentInstance6.$t("AlarmTips.Email.SendFailed"));
            componentInstance6.messageShowLoad = false;
          }).catch(function (valueF) {
            componentInstance6.messageShowLoad = false;
            componentInstance6.$message.error(componentInstance6.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    TestWeChat: function () {
      var componentInstance7 = this,
        componentInstance8 = this;
      this.weChatForm.validateFields(function (valueG) {
        if (!valueG) {
          var resultRecord3 = {};
          resultRecord3.IsEnable = componentInstance7.weChatForm.getFieldValue("WeChatEnable");
          resultRecord3.EnterpriseID = componentInstance7.weChatForm.getFieldValue("EnterpriseID");
          resultRecord3.AgentId = parseInt(componentInstance7.weChatForm.getFieldValue("AgentId"));
          resultRecord3.Secret = componentInstance7.weChatForm.getFieldValue("Secret");
          var requestRecord3 = {
            type: "weChat",
            params: JSON.stringify(resultRecord3)
          };
          componentInstance7.messageShowLoad = true;
          resolveValue3(requestRecord3).then(function (response5) {
            response5.data.code == 0 ? componentInstance8.$message.success(componentInstance8.$t("AlarmTips.Email.SendSuccess")) : -6 == response5.data.code ? componentInstance8.$message.error(response5.data.msg) : componentInstance8.$message.error(componentInstance8.$t("AlarmTips.Email.SendFailed"));
            componentInstance8.messageShowLoad = false;
          }).catch(function (valueH) {
            componentInstance8.messageShowLoad = false;
            componentInstance8.$message.error(componentInstance8.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    TestSms: function () {
      var componentInstance9 = this,
        componentInstance10 = this;
      this.PhoneForm.validateFields(function (valueJ) {
        if (!valueJ) {
          var resultRecord4 = {};
          resultRecord4.IsEnable = componentInstance9.PhoneForm.getFieldValue("PhoneNoticeEnable");
          resultRecord4.SmsType = parseInt(componentInstance9.PhoneForm.getFieldValue("SmsType"));
          resultRecord4.AliYunSms = {
            AccessKeyId: componentInstance9.PhoneForm.getFieldValue("AccessKeyId"),
            AccessKeySecret: componentInstance9.PhoneForm.getFieldValue("AccessKeySecret"),
            SignName: componentInstance9.PhoneForm.getFieldValue("SignName"),
            TemplateCode: componentInstance9.PhoneForm.getFieldValue("TemplateCode")
          };
          resultRecord4.SendAlarmLevel = componentInstance9.showAlarmItems;
          resultRecord4.PhoneNumbers = componentInstance9.PhoneForm.getFieldValue("SendPhoneNumbers");
          resultRecord4.EveryDayCount = parseInt(componentInstance9.PhoneForm.getFieldValue("EveryDayCount"));
          var requestRecord4 = {
            type: "Phone",
            params: JSON.stringify(resultRecord4)
          };
          componentInstance9.messageShowLoad = true;
          resolveValue3(requestRecord4).then(function (response6) {
            response6.data.code == 0 ? componentInstance10.$message.success(componentInstance10.$t("AlarmTips.Email.SendSuccess")) : -3 == response6.data.code ? componentInstance10.$message.error(response6.data.msg) : componentInstance10.$message.error(componentInstance10.$t("AlarmTips.Email.SendFailed"));
            componentInstance10.messageShowLoad = false;
          }).catch(function (valueK) {
            componentInstance10.messageShowLoad = false;
            componentInstance10.$message.error(componentInstance10.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    TestDingTalk: function (valueL) {
      var componentInstance11 = this,
        requestRecord5 = {
          type: "dingTalk",
          index: valueL,
          params: JSON.stringify(this.DingTalkList)
        };
      this.messageShowLoad = true;
      resolveValue3(requestRecord5).then(function (response7) {
        response7.data.code == 0 ? componentInstance11.$message.success(componentInstance11.$t("AlarmTips.Email.SendSuccess")) : -2 == response7.data.code ? componentInstance11.$message.error(response7.data.msg) : -3 == response7.data.code ? componentInstance11.$message.error(componentInstance11.$t("AlarmTips.dingTalk.ParamError")) : componentInstance11.$message.error(componentInstance11.$t("AlarmTips.Email.SendFailed"));
        componentInstance11.messageShowLoad = false;
      }).catch(function (valueM) {
        componentInstance11.messageShowLoad = false;
        componentInstance11.$message.error(componentInstance11.$t("loginPage.serverError"), 3);
      });
    },
    saveSpeech: function () {
      var enableRecord = {
        enable: this.WEBSpeechEnable,
        speed: this.WEBSpeechSpeed
      };
      localStorage.setItem("Speech", JSON.stringify(enableRecord));
      this.$message.success(this.$t("AlarmTips.SaveSuccess"));
    },
    saveAlarmWindows: function () {
      var enableRecord2 = {
        enable: this.AlarmWindowsEnable,
        Level: this.showWindowsAlarmItems,
        isClose: this.AlarmWindowsAutoClose
      };
      localStorage.setItem("AlarmWindow", JSON.stringify(enableRecord2));
      this.$message.success(this.$t("AlarmTips.SaveSuccess"));
    },
    callback: function (valueN) {
      if (this.tabKey = valueN, valueN == 1) {
        var cachedValue3 = localStorage.getItem("Speech");
        if ("null" == cachedValue3 || null == cachedValue3 || "" == cachedValue3) {
          this.WEBSpeechEnable = true;
          this.WEBSpeechSpeed = 1;
        } else {
          var parsedData2 = JSON.parse(cachedValue3);
          this.WEBSpeechEnable = parsedData2.enable;
          this.WEBSpeechSpeed = parsedData2.speed;
        }
      } else valueN == 2 ? this.GetAlarmNotice("Mail") : valueN == 3 ? this.GetAlarmNotice("Phone") : valueN == 4 ? this.GetAlarmNotice("dingTalk") : valueN == 5 ? this.GetAlarmNotice("weChat") : valueN == 7 ? this.GetAlarmNotice("IhiyiVoice") : valueN == 8 && (this.GetScriptList(), this.GetAlarmNotice("Script"));
    },
    TestVoice: function () {
      var componentInstance12 = this,
        componentInstance13 = this;
      this.VoiceForm.validateFields(function (valueP) {
        if (!valueP) {
          var resultRecord5 = {};
          resultRecord5.IsEnable = componentInstance12.VoiceForm.getFieldValue("PhoneNoticeEnable");
          resultRecord5.VoiceType = parseInt(componentInstance12.VoiceForm.getFieldValue("SmsType")) ? parseInt(componentInstance12.VoiceForm.getFieldValue("SmsType")) : 1;
          resultRecord5.IhuyiVoice = {
            AccessKeyId: componentInstance12.VoiceForm.getFieldValue("AccessKeyId"),
            AccessKeySecret: componentInstance12.VoiceForm.getFieldValue("AccessKeySecret"),
            TemplateCode: componentInstance12.VoiceForm.getFieldValue("TemplateCode")
          };
          resultRecord5.SendAlarmLevel = componentInstance12.showAlarmVoiceItems;
          resultRecord5.PhoneNumbers = componentInstance12.VoiceForm.getFieldValue("SendPhoneNumbers");
          resultRecord5.EveryDayCount = parseInt(componentInstance12.VoiceForm.getFieldValue("EveryDayCount")) ? parseInt(componentInstance12.VoiceForm.getFieldValue("EveryDayCount")) : 10;
          var requestRecord6 = {
            type: "IhiyiVoice",
            params: JSON.stringify(resultRecord5)
          };
          componentInstance12.messageShowLoad = true;
          resolveValue3(requestRecord6).then(function (response8) {
            response8.data.code == 0 ? componentInstance13.$message.success(componentInstance13.$t("AlarmTips.Email.SendSuccess")) : -3 == response8.data.code ? componentInstance13.$message.error(response8.data.msg) : componentInstance13.$message.error(componentInstance13.$t("AlarmTips.Email.SendFailed"));
            componentInstance13.messageShowLoad = false;
          }).catch(function (valueQ) {
            componentInstance13.messageShowLoad = false;
            componentInstance13.$message.error(componentInstance13.$t("loginPage.serverError"), 3);
          });
        }
      });
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-4d69e510.css */
.ant-form-item {
  margin-bottom: 2px;
}
</style>
