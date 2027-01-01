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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
import * as scriptApi from "@/api/services/ScriptApi";
function resolveValue(this: any, fieldValueSecondary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResult.apply(this, arguments as any);
}
var aResult: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuaternary(this: any, itemValue?: any) {
    return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request.request(routes.GETALARMNOTICEPAMAMS, request.httpMethods.POST, itemValue));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValueQuaternary);
  }));
function resolveValueSecondary(this: any, currentValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResultSecondary.apply(this, arguments as any);
}
var aResultSecondary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuinary(this: any, fieldValue?: any) {
    return regeneratorRuntime.a().wrap(function(this: any, iteratorState?: any) {
      for (;;) switch (iteratorState.prev = iteratorState.next) {
        case 0:
          return iteratorState.abrupt("return", request.request(routes.UPDATEALARMNOTICEPAMAMS, request.httpMethods.POST, fieldValue));
        case 1:
        case "end":
          return iteratorState.stop();
      }
    }, resolveValueQuinary);
  }));
function resolveValueTertiary(this: any, entryValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResultTertiary.apply(this, arguments as any);
}
var aResultTertiary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSenary(this: any, dataValue?: any) {
    return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSecondary?: any) {
      for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
        case 0:
          return iteratorStateSecondary.abrupt("return", request.request(routes.TESTESEND, request.httpMethods.POST, dataValue));
        case 1:
        case "end":
          return iteratorStateSecondary.stop();
      }
    }, resolveValueSenary);
  }));
export default defineLooseComponent({
  name: "AlarmTips",
  data: function(this: any) {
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
  created: function(this: any) {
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
    var cachedValueSecondary: any = localStorage.getItem("AlarmWindow");
    "null" == cachedValueSecondary || null == cachedValueSecondary || "" == cachedValueSecondary ? (this.AlarmWindowsEnable = true, this.AlarmWindowsAutoClose = true) : (cachedValueSecondary = JSON.parse(cachedValueSecondary), this.AlarmWindowsEnable = cachedValueSecondary.enable, this.showWindowsAlarmItems = cachedValueSecondary.Level, this.AlarmWindowsAutoClose = cachedValueSecondary.isClose);
  },
  methods: {
    DelDingTalk: function(this: any, optionValue?: any) {
      this.DingTalkList.splice(optionValue, 1);
    },
    AddDingTalk: function(this: any) {
      !(this.DingTalkList instanceof Array) && (this.DingTalkList = []);
      this.DingTalkList.push({
        IsEnable: true,
        Webhook: "",
        Secret: ""
      });
    },
    GetScriptList: function(this: any) {
      var componentInstance = this;
      this.scriptList = [];
      scriptApi.getScriptList().then(function(this: any, response?: any) {
        response.data.code == 200 && (componentInstance.scriptList = response.data.list || []);
      });
    },
    GetAlarmNotice: function(this: any, inputValue?: any) {
      var componentInstanceSecondary = this;
      componentInstanceSecondary.dataSource = [];
      var entityRecord: Record<string, any> = {
        type: inputValue
      };
      this.messageShowLoad = true;
      resolveValue(entityRecord).then(function(this: any, responseSecondary?: any) {
        if (responseSecondary.data.code == 0) {
          var resultRecord: any = {};
          try {
            resultRecord = JSON.parse(responseSecondary.data.list.AlarmNoticeParams);
            "Mail" == inputValue ? componentInstanceSecondary.EmailForm.setFieldsValue({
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
            }) : "weChat" == inputValue ? componentInstanceSecondary.weChatForm.setFieldsValue({
              WeChatEnable: resultRecord.IsEnable,
              EnterpriseID: resultRecord.EnterpriseID,
              AgentId: resultRecord.AgentId.toString(),
              Secret: resultRecord.Secret
            }) : "dingTalk" == inputValue ? componentInstanceSecondary.DingTalkList = resultRecord : "Phone" == inputValue ? (componentInstanceSecondary.PhoneForm.setFieldsValue({
              PhoneNoticeEnable: resultRecord.IsEnable,
              SendPhoneNumbers: resultRecord.PhoneNumbers,
              EveryDayCount: resultRecord.EveryDayCount.toString(),
              AccessKeyId: resultRecord.AliYunSms.AccessKeyId,
              AccessKeySecret: resultRecord.AliYunSms.AccessKeySecret,
              SignName: resultRecord.AliYunSms.SignName,
              TemplateCode: resultRecord.AliYunSms.TemplateCode
            }), componentInstanceSecondary.showAlarmItems = resultRecord.SendAlarmLevel) : "IhiyiVoice" == inputValue ? (componentInstanceSecondary.VoiceForm.setFieldsValue({
              PhoneNoticeEnable: resultRecord.IsEnable,
              SendPhoneNumbers: resultRecord.PhoneNumbers,
              EveryDayCount: resultRecord.EveryDayCount.toString(),
              AccessKeyId: resultRecord.IhuyiVoice.AccessKeyId,
              AccessKeySecret: resultRecord.IhuyiVoice.AccessKeySecret,
              TemplateCode: resultRecord.IhuyiVoice.TemplateCode
            }), componentInstanceSecondary.showAlarmVoiceItems = resultRecord.SendAlarmLevel) : "Script" == inputValue && (componentInstanceSecondary.ScriptForm.setFieldsValue({
              ScriptNoticeEnable: resultRecord.IsEnable
            }), componentInstanceSecondary.ScriptNoticeList = resultRecord.ScriptList || [], componentInstanceSecondary.showScriptAlarmItems = resultRecord.SendAlarmLevel || [], componentInstanceSecondary.ScriptSendOnAlarm = false !== resultRecord.SendOnAlarm, componentInstanceSecondary.ScriptSendOnClear = true === resultRecord.SendOnClear);
          } catch (localValue: any) {}
        }
        componentInstanceSecondary.messageShowLoad = false;
      }).catch(function(this: any, resultValue?: any) {
        componentInstanceSecondary.messageShowLoad = false;
        componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("loginPage.serverError"), 3);
      });
    },
    UpdateAlarmNotice: function(this: any, selectedValue?: any) {
      var componentInstanceTertiary = this,
        componentInstanceQuaternary = this,
        handleAction = function(this: any, cellValue?: any) {
          var requestRecord: Record<string, any> = {
            type: selectedValue,
            params: JSON.stringify(cellValue)
          };
          componentInstanceQuaternary.messageShowLoad = true;
          resolveValueSecondary(requestRecord).then(function(this: any, responseTertiary?: any) {
            responseTertiary.data.code == 0 ? componentInstanceQuaternary.$message.success(componentInstanceQuaternary.$t("AlarmTips.SaveSuccess")) : componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("AlarmTips.SaveFailed"));
            componentInstanceQuaternary.messageShowLoad = false;
          }).catch(function(this: any, rowValue?: any) {
            componentInstanceQuaternary.messageShowLoad = false;
            componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("loginPage.serverError"), 3);
          });
        };
      if ("Mail" == selectedValue) {
        var handleActionSecondary = function(this: any) {
          return {
            IsEnable: componentInstanceTertiary.EmailForm.getFieldValue("MailEnable"),
            MailServerIP: componentInstanceTertiary.EmailForm.getFieldValue("MailServerIP") || "",
            MailServerPort: parseInt(componentInstanceTertiary.EmailForm.getFieldValue("MailServerPort")) ? parseInt(componentInstanceTertiary.EmailForm.getFieldValue("MailServerPort")) : 25,
            MailSendUser: componentInstanceTertiary.EmailForm.getFieldValue("MailSendUser") || "",
            MailSendPassword: componentInstanceTertiary.EmailForm.getFieldValue("MailSendPassword") || "",
            MailSendAddress: componentInstanceTertiary.EmailForm.getFieldValue("MailSendAddress") || "",
            MailTo: componentInstanceTertiary.EmailForm.getFieldValue("MailTo") || "",
            TLS: componentInstanceTertiary.EmailForm.getFieldValue("TLS"),
            MailSendUserName: componentInstanceTertiary.EmailForm.getFieldValue("MailSendUserName") || "",
            MailSendSubject: componentInstanceTertiary.EmailForm.getFieldValue("MailSendSubject") || ""
          };
        };
        return this.EmailForm.getFieldValue("MailEnable") ? void this.EmailForm.validateFields(function(this: any, payloadValue?: any) {
          payloadValue || handleAction(handleActionSecondary());
        }) : void handleAction(handleActionSecondary());
      }
      if ("weChat" == selectedValue) {
        var handleActionTertiary = function(this: any) {
          return {
            IsEnable: componentInstanceTertiary.weChatForm.getFieldValue("WeChatEnable"),
            EnterpriseID: componentInstanceTertiary.weChatForm.getFieldValue("EnterpriseID") || "",
            AgentId: parseInt(componentInstanceTertiary.weChatForm.getFieldValue("AgentId")) ? parseInt(componentInstanceTertiary.weChatForm.getFieldValue("AgentId")) : 0,
            Secret: componentInstanceTertiary.weChatForm.getFieldValue("Secret") || ""
          };
        };
        return this.weChatForm.getFieldValue("WeChatEnable") ? void this.weChatForm.validateFields(function(this: any, fieldValueTertiary?: any) {
          fieldValueTertiary || handleAction(handleActionTertiary());
        }) : void handleAction(handleActionTertiary());
      }
      if ("Phone" == selectedValue) {
        var handleActionQuaternary = function(this: any) {
          return {
            IsEnable: componentInstanceTertiary.PhoneForm.getFieldValue("PhoneNoticeEnable"),
            SmsType: parseInt(componentInstanceTertiary.PhoneForm.getFieldValue("SmsType")) ? parseInt(componentInstanceTertiary.PhoneForm.getFieldValue("SmsType")) : 1,
            AliYunSms: {
              AccessKeyId: componentInstanceTertiary.PhoneForm.getFieldValue("AccessKeyId") || "",
              AccessKeySecret: componentInstanceTertiary.PhoneForm.getFieldValue("AccessKeySecret") || "",
              SignName: componentInstanceTertiary.PhoneForm.getFieldValue("SignName") || "",
              TemplateCode: componentInstanceTertiary.PhoneForm.getFieldValue("TemplateCode") || ""
            },
            SendAlarmLevel: componentInstanceTertiary.showAlarmItems,
            PhoneNumbers: componentInstanceTertiary.PhoneForm.getFieldValue("SendPhoneNumbers") || "",
            EveryDayCount: parseInt(componentInstanceTertiary.PhoneForm.getFieldValue("EveryDayCount")) ? parseInt(componentInstanceTertiary.PhoneForm.getFieldValue("EveryDayCount")) : 10
          };
        };
        return this.PhoneForm.getFieldValue("PhoneNoticeEnable") ? void this.PhoneForm.validateFields(function(this: any, fieldValueQuaternary?: any) {
          fieldValueQuaternary || handleAction(handleActionQuaternary());
        }) : void handleAction(handleActionQuaternary());
      }
      if ("dingTalk" != selectedValue) {
        if ("IhiyiVoice" == selectedValue) {
          var handleActionQuinary = function(this: any) {
            return {
              IsEnable: componentInstanceTertiary.VoiceForm.getFieldValue("PhoneNoticeEnable"),
              VoiceType: parseInt(componentInstanceTertiary.VoiceForm.getFieldValue("SmsType")) ? parseInt(componentInstanceTertiary.VoiceForm.getFieldValue("SmsType")) : 1,
              IhuyiVoice: {
                AccessKeyId: componentInstanceTertiary.VoiceForm.getFieldValue("AccessKeyId") || "",
                AccessKeySecret: componentInstanceTertiary.VoiceForm.getFieldValue("AccessKeySecret") || "",
                TemplateCode: componentInstanceTertiary.VoiceForm.getFieldValue("TemplateCode") || ""
              },
              SendAlarmLevel: componentInstanceTertiary.showAlarmVoiceItems,
              PhoneNumbers: componentInstanceTertiary.VoiceForm.getFieldValue("SendPhoneNumbers") || "",
              EveryDayCount: parseInt(componentInstanceTertiary.VoiceForm.getFieldValue("EveryDayCount")) ? parseInt(componentInstanceTertiary.VoiceForm.getFieldValue("EveryDayCount")) : 10
            };
          };
          return this.VoiceForm.getFieldValue("PhoneNoticeEnable") ? void this.VoiceForm.validateFields(function(this: any, fieldValueQuinary?: any) {
            fieldValueQuinary || handleAction(handleActionQuinary());
          }) : void handleAction(handleActionQuinary());
        }
        "Script" != selectedValue || this.ScriptForm.validateFields(function(this: any, fieldValueSenary?: any) {
          fieldValueSenary || handleAction({
            IsEnable: componentInstanceTertiary.ScriptForm.getFieldValue("ScriptNoticeEnable"),
            ScriptList: componentInstanceTertiary.ScriptNoticeList,
            SendAlarmLevel: componentInstanceTertiary.showScriptAlarmItems,
            SendOnAlarm: componentInstanceTertiary.ScriptSendOnAlarm,
            SendOnClear: componentInstanceTertiary.ScriptSendOnClear
          });
        });
      } else handleAction(this.DingTalkList);
    },
    TestEmail: function(this: any) {
      var componentInstanceQuinary = this,
        componentInstanceSenary = this;
      this.EmailForm.validateFields(function(this: any, fieldValueSeptenary?: any) {
        if (!fieldValueSeptenary) {
          var resultRecordSecondary: any = {};
          resultRecordSecondary.IsEnable = componentInstanceQuinary.EmailForm.getFieldValue("MailEnable");
          resultRecordSecondary.MailServerIP = componentInstanceQuinary.EmailForm.getFieldValue("MailServerIP");
          resultRecordSecondary.MailServerPort = parseInt(componentInstanceQuinary.EmailForm.getFieldValue("MailServerPort"));
          resultRecordSecondary.MailSendUser = componentInstanceQuinary.EmailForm.getFieldValue("MailSendUser");
          resultRecordSecondary.MailSendPassword = componentInstanceQuinary.EmailForm.getFieldValue("MailSendPassword");
          resultRecordSecondary.MailSendAddress = componentInstanceQuinary.EmailForm.getFieldValue("MailSendAddress");
          resultRecordSecondary.MailTo = componentInstanceQuinary.EmailForm.getFieldValue("MailTo");
          resultRecordSecondary.TLS = componentInstanceQuinary.EmailForm.getFieldValue("TLS");
          resultRecordSecondary.MailSendUserName = componentInstanceQuinary.EmailForm.getFieldValue("MailSendUserName");
          resultRecordSecondary.MailSendSubject = componentInstanceQuinary.EmailForm.getFieldValue("MailSendSubject");
          var requestRecordSecondary: Record<string, any> = {
            type: "Mail",
            params: JSON.stringify(resultRecordSecondary)
          };
          componentInstanceQuinary.messageShowLoad = true;
          resolveValueTertiary(requestRecordSecondary).then(function(this: any, responseQuaternary?: any) {
            responseQuaternary.data.code == 0 ? componentInstanceSenary.$message.success(componentInstanceSenary.$t("AlarmTips.Email.SendSuccess")) : componentInstanceSenary.$message.error(componentInstanceSenary.$t("AlarmTips.Email.SendFailed"));
            componentInstanceSenary.messageShowLoad = false;
          }).catch(function(this: any, fieldValueOctonary?: any) {
            componentInstanceSenary.messageShowLoad = false;
            componentInstanceSenary.$message.error(componentInstanceSenary.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    TestWeChat: function(this: any) {
      var componentInstanceSeptenary = this,
        componentInstanceOctonary = this;
      this.weChatForm.validateFields(function(this: any, fieldValueNonary?: any) {
        if (!fieldValueNonary) {
          var resultRecordTertiary: any = {};
          resultRecordTertiary.IsEnable = componentInstanceSeptenary.weChatForm.getFieldValue("WeChatEnable");
          resultRecordTertiary.EnterpriseID = componentInstanceSeptenary.weChatForm.getFieldValue("EnterpriseID");
          resultRecordTertiary.AgentId = parseInt(componentInstanceSeptenary.weChatForm.getFieldValue("AgentId"));
          resultRecordTertiary.Secret = componentInstanceSeptenary.weChatForm.getFieldValue("Secret");
          var requestRecordTertiary: Record<string, any> = {
            type: "weChat",
            params: JSON.stringify(resultRecordTertiary)
          };
          componentInstanceSeptenary.messageShowLoad = true;
          resolveValueTertiary(requestRecordTertiary).then(function(this: any, responseQuinary?: any) {
            responseQuinary.data.code == 0 ? componentInstanceOctonary.$message.success(componentInstanceOctonary.$t("AlarmTips.Email.SendSuccess")) : -6 == responseQuinary.data.code ? componentInstanceOctonary.$message.error(responseQuinary.data.msg) : componentInstanceOctonary.$message.error(componentInstanceOctonary.$t("AlarmTips.Email.SendFailed"));
            componentInstanceOctonary.messageShowLoad = false;
          }).catch(function(this: any, fieldValueDenary?: any) {
            componentInstanceOctonary.messageShowLoad = false;
            componentInstanceOctonary.$message.error(componentInstanceOctonary.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    TestSms: function(this: any) {
      var componentInstanceNonary = this,
        componentInstanceDenary = this;
      this.PhoneForm.validateFields(function(this: any, fieldValueAuxiliary?: any) {
        if (!fieldValueAuxiliary) {
          var resultRecordQuaternary: any = {};
          resultRecordQuaternary.IsEnable = componentInstanceNonary.PhoneForm.getFieldValue("PhoneNoticeEnable");
          resultRecordQuaternary.SmsType = parseInt(componentInstanceNonary.PhoneForm.getFieldValue("SmsType"));
          resultRecordQuaternary.AliYunSms = {
            AccessKeyId: componentInstanceNonary.PhoneForm.getFieldValue("AccessKeyId"),
            AccessKeySecret: componentInstanceNonary.PhoneForm.getFieldValue("AccessKeySecret"),
            SignName: componentInstanceNonary.PhoneForm.getFieldValue("SignName"),
            TemplateCode: componentInstanceNonary.PhoneForm.getFieldValue("TemplateCode")
          };
          resultRecordQuaternary.SendAlarmLevel = componentInstanceNonary.showAlarmItems;
          resultRecordQuaternary.PhoneNumbers = componentInstanceNonary.PhoneForm.getFieldValue("SendPhoneNumbers");
          resultRecordQuaternary.EveryDayCount = parseInt(componentInstanceNonary.PhoneForm.getFieldValue("EveryDayCount"));
          var requestRecordQuaternary: Record<string, any> = {
            type: "Phone",
            params: JSON.stringify(resultRecordQuaternary)
          };
          componentInstanceNonary.messageShowLoad = true;
          resolveValueTertiary(requestRecordQuaternary).then(function(this: any, responseSenary?: any) {
            responseSenary.data.code == 0 ? componentInstanceDenary.$message.success(componentInstanceDenary.$t("AlarmTips.Email.SendSuccess")) : -3 == responseSenary.data.code ? componentInstanceDenary.$message.error(responseSenary.data.msg) : componentInstanceDenary.$message.error(componentInstanceDenary.$t("AlarmTips.Email.SendFailed"));
            componentInstanceDenary.messageShowLoad = false;
          }).catch(function(this: any, fieldValueAlternate?: any) {
            componentInstanceDenary.messageShowLoad = false;
            componentInstanceDenary.$message.error(componentInstanceDenary.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    TestDingTalk: function(this: any, fieldValueBackup?: any) {
      var componentInstanceAuxiliary = this,
        requestRecordQuinary: Record<string, any> = {
          type: "dingTalk",
          index: fieldValueBackup,
          params: JSON.stringify(this.DingTalkList)
        };
      this.messageShowLoad = true;
      resolveValueTertiary(requestRecordQuinary).then(function(this: any, responseSeptenary?: any) {
        responseSeptenary.data.code == 0 ? componentInstanceAuxiliary.$message.success(componentInstanceAuxiliary.$t("AlarmTips.Email.SendSuccess")) : -2 == responseSeptenary.data.code ? componentInstanceAuxiliary.$message.error(responseSeptenary.data.msg) : -3 == responseSeptenary.data.code ? componentInstanceAuxiliary.$message.error(componentInstanceAuxiliary.$t("AlarmTips.dingTalk.ParamError")) : componentInstanceAuxiliary.$message.error(componentInstanceAuxiliary.$t("AlarmTips.Email.SendFailed"));
        componentInstanceAuxiliary.messageShowLoad = false;
      }).catch(function(this: any, fieldValueCached?: any) {
        componentInstanceAuxiliary.messageShowLoad = false;
        componentInstanceAuxiliary.$message.error(componentInstanceAuxiliary.$t("loginPage.serverError"), 3);
      });
    },
    saveSpeech: function(this: any) {
      var enableRecord: Record<string, any> = {
        enable: this.WEBSpeechEnable,
        speed: this.WEBSpeechSpeed
      };
      localStorage.setItem("Speech", JSON.stringify(enableRecord));
      this.$message.success(this.$t("AlarmTips.SaveSuccess"));
    },
    saveAlarmWindows: function(this: any) {
      var enableRecordSecondary: Record<string, any> = {
        enable: this.AlarmWindowsEnable,
        Level: this.showWindowsAlarmItems,
        isClose: this.AlarmWindowsAutoClose
      };
      localStorage.setItem("AlarmWindow", JSON.stringify(enableRecordSecondary));
      this.$message.success(this.$t("AlarmTips.SaveSuccess"));
    },
    callback: function(this: any, fieldValueCandidate?: any) {
      if (this.tabKey = fieldValueCandidate, fieldValueCandidate == 1) {
        var cachedValueTertiary = localStorage.getItem("Speech");
        if ("null" == cachedValueTertiary || null == cachedValueTertiary || "" == cachedValueTertiary) {
          this.WEBSpeechEnable = true;
          this.WEBSpeechSpeed = 1;
        } else {
          var parsedDataSecondary = JSON.parse(cachedValueTertiary);
          this.WEBSpeechEnable = parsedDataSecondary.enable;
          this.WEBSpeechSpeed = parsedDataSecondary.speed;
        }
      } else fieldValueCandidate == 2 ? this.GetAlarmNotice("Mail") : fieldValueCandidate == 3 ? this.GetAlarmNotice("Phone") : fieldValueCandidate == 4 ? this.GetAlarmNotice("dingTalk") : fieldValueCandidate == 5 ? this.GetAlarmNotice("weChat") : fieldValueCandidate == 7 ? this.GetAlarmNotice("IhiyiVoice") : fieldValueCandidate == 8 && (this.GetScriptList(), this.GetAlarmNotice("Script"));
    },
    TestVoice: function(this: any) {
      var componentInstanceAlternate = this,
        componentInstanceBackup = this;
      this.VoiceForm.validateFields(function(this: any, fieldValueCaptured?: any) {
        if (!fieldValueCaptured) {
          var resultRecordQuinary: any = {};
          resultRecordQuinary.IsEnable = componentInstanceAlternate.VoiceForm.getFieldValue("PhoneNoticeEnable");
          resultRecordQuinary.VoiceType = parseInt(componentInstanceAlternate.VoiceForm.getFieldValue("SmsType")) ? parseInt(componentInstanceAlternate.VoiceForm.getFieldValue("SmsType")) : 1;
          resultRecordQuinary.IhuyiVoice = {
            AccessKeyId: componentInstanceAlternate.VoiceForm.getFieldValue("AccessKeyId"),
            AccessKeySecret: componentInstanceAlternate.VoiceForm.getFieldValue("AccessKeySecret"),
            TemplateCode: componentInstanceAlternate.VoiceForm.getFieldValue("TemplateCode")
          };
          resultRecordQuinary.SendAlarmLevel = componentInstanceAlternate.showAlarmVoiceItems;
          resultRecordQuinary.PhoneNumbers = componentInstanceAlternate.VoiceForm.getFieldValue("SendPhoneNumbers");
          resultRecordQuinary.EveryDayCount = parseInt(componentInstanceAlternate.VoiceForm.getFieldValue("EveryDayCount")) ? parseInt(componentInstanceAlternate.VoiceForm.getFieldValue("EveryDayCount")) : 10;
          var requestRecordSenary: Record<string, any> = {
            type: "IhiyiVoice",
            params: JSON.stringify(resultRecordQuinary)
          };
          componentInstanceAlternate.messageShowLoad = true;
          resolveValueTertiary(requestRecordSenary).then(function(this: any, responseOctonary?: any) {
            responseOctonary.data.code == 0 ? componentInstanceBackup.$message.success(componentInstanceBackup.$t("AlarmTips.Email.SendSuccess")) : -3 == responseOctonary.data.code ? componentInstanceBackup.$message.error(responseOctonary.data.msg) : componentInstanceBackup.$message.error(componentInstanceBackup.$t("AlarmTips.Email.SendFailed"));
            componentInstanceBackup.messageShowLoad = false;
          }).catch(function(this: any, fieldValueCombined?: any) {
            componentInstanceBackup.messageShowLoad = false;
            componentInstanceBackup.$message.error(componentInstanceBackup.$t("loginPage.serverError"), 3);
          });
        }
      });
    }
  }
});
</script>
<style src="@/styles/views/ops/AlarmTipsSetting.css"></style>
