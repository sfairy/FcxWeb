<template>

<a-card class="view-alarm-tips-setting">
  <a-spin :spinning="messageShowLoad">
    <a-tabs default-active-key="1" @change="callback">
      <a-tab-pane key="1">
        <template #tab><span class="u-font-size-20px" >
          <icon-font type="icon-speech">
          </icon-font>
          {{ $t('AlarmTips.WEBSpeech.title') }}</span></template>
          <template v-if="1==tabKey">
            <a-form class="u-padding-100px" ref="__form_ref_SpeechFrom" :model="SpeechFrom.model"  layout="vertical">
              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('AlarmTips.WEBSpeech.title')">
                <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model:checked="WEBSpeechEnable">
                </a-switch>
              </a-form-item>
              <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t('AlarmTips.WEBSpeech.Speed')" :tooltip="$t('AlarmTips.WEBSpeech.SpeedTips')">
                <a-slider :marks="marks" :tooltip-visible="true" :min="0.1" :max="2.01" :step="0.1" v-model:value="WEBSpeechSpeed">
                </a-slider>
              </a-form-item>
              <a-form-item class="u-margin-left-100px" :label-col="{span:3}" :wrapper-col="{span:7}">
                <a-button type="primary" v-auth:role="'edit'" @click="saveSpeech">
                  {{ $t('AlarmTips.Save') }}</a-button>
                </a-form-item>
              </a-form>
            </template>
          </a-tab-pane>
          <a-tab-pane force-render="" key="2">
            <template #tab><span class="u-font-size-20px" >
              <AppIcon name="mail">
              </AppIcon>
              {{ $t('AlarmTips.Email.title') }}</span></template>
              <template v-if="2==tabKey">
                <div class="u-padding-20px">
                  <a-form class="u-padding-10px" ref="__form_ref_EmailForm" :model="EmailForm.model"  layout="vertical">
                    <a-form-item :name="'MailEnable'" :rules="[{required:false,message:$t('AlarmTips.Email.EmailNotice')}]" :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t('AlarmTips.Email.EmailNotice')">
                      <a-switch v-model:checked="EmailForm.model['MailEnable']" :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" >
                      </a-switch>
                    </a-form-item>
                    <a-form-item :name="'MailServerIP'" :rules="[{required:true,message:$t('AlarmTips.Email.MailServer'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                      <a-input v-model:value="EmailForm.model['MailServerIP']" autocomplete="autocomplete" >
                        </a-input>
                      </a-form-item>
                      <a-form-item :name="'MailServerPort'" :rules="[{required:true,message:$t('AlarmTips.Email.MailServerPort'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                        <a-input v-model:value="EmailForm.model['MailServerPort']" autocomplete="autocomplete" >
                          </a-input>
                        </a-form-item>
                        <a-form-item :name="'MailSendUser'" :rules="[{required:true,message:$t('AlarmTips.Email.MailUser'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                          <a-input v-model:value="EmailForm.model['MailSendUser']" autocomplete="autocomplete" >
                            </a-input>
                          </a-form-item>
                          <a-form-item :name="'MailSendPassword'" :rules="[{required:true,message:$t('AlarmTips.Email.MailPassword'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                            <a-input-password v-model:value="EmailForm.model['MailSendPassword']" autocomplete="autocomplete" >
                              </a-input-password>
                            </a-form-item>
                            <a-form-item class="u-display-none" :name="'TLS'" :rules="[{required:false,message:$t('AlarmTips.Email.TLS')}]" :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t('AlarmTips.Email.TLS')">
                              <a-switch v-model:checked="EmailForm.model['TLS']" :checked-children="$t('AlarmTips.Email.TLSEnable')" :un-checked-children="$t('AlarmTips.Email.TLSDisable')" >
                              </a-switch>
                            </a-form-item>
                            <a-form-item :name="'MailTo'" :rules="[{required:false,message:$t('AlarmTips.Email.MailTo'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                              <a-input v-model:value="EmailForm.model['MailTo']" autocomplete="autocomplete" >
                              </a-input>
                            </a-form-item>
                            <a-form-item :name="'MailSendUserName'" :rules="[{required:true,message:$t('AlarmTips.Email.MailSendUserName'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                              <a-input v-model:value="EmailForm.model['MailSendUserName']" autocomplete="autocomplete" >
                                </a-input>
                              </a-form-item>
                              <a-form-item :name="'MailSendSubject'" :rules="[{required:true,message:$t('AlarmTips.Email.MailSendSubject'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                <a-input v-model:value="EmailForm.model['MailSendSubject']" autocomplete="autocomplete" >
                                  </a-input>
                                </a-form-item>
                                <a-form-item class="u-margin-left-100px" :label-col="{span:3}" :wrapper-col="{span:7}">
                                  <a-button type="primary" v-auth:role="'edit'" @click="UpdateAlarmNotice('Mail')">
                                    {{ $t('AlarmTips.Save') }}</a-button>
                                    <a-button class="u-margin-left-10px" type="primary" @click="TestEmail">
                                      {{ $t('AlarmTips.Test') }}</a-button>
                                    </a-form-item>
                                  </a-form>
                                </div>
                              </template>
                            </a-tab-pane>
                            <a-tab-pane key="3">
                              <template #tab><span class="u-font-size-20px" >
                                <icon-font type="icon-duanxin">
                                </icon-font>
                                {{ $t('AlarmTips.Phone.title') }}</span></template>
                                <a-form class="u-padding-10px" ref="__form_ref_PhoneForm" :model="PhoneForm.model"  layout="vertical">
                                  <a-form-item :name="'PhoneNoticeEnable'" :rules="[{required:false,message:$t('AlarmTips.Phone.EmailNotice')}]" :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t('AlarmTips.Phone.NoticeEnable')">
                                    <a-switch v-model:checked="PhoneForm.model['PhoneNoticeEnable']" :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" >
                                    </a-switch>
                                  </a-form-item>
                                  <a-form-item :name="'SmsType'" :rules="[{required:false,message:$t('AlarmTips.Phone.SMSFactory')}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                    <a-select class="u-width-100pct" v-model:value="PhoneForm.model['SmsType']" >
                                        <a-select-option value="1">
                                          {{ $t('AlarmTips.Phone.AliYunSms') }}</a-select-option>
                                        </a-select>
                                      </a-form-item>
                                      <a-form-item :name="'AccessKeyId'" :rules="[{required:true,message:$t('AlarmTips.Phone.AccessKeyId'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                        <a-input v-model:value="PhoneForm.model['AccessKeyId']" autocomplete="autocomplete" >
                                          </a-input>
                                        </a-form-item>
                                        <a-form-item :name="'AccessKeySecret'" :rules="[{required:true,message:$t('AlarmTips.Phone.AccessKeySecret'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                          <a-input v-model:value="PhoneForm.model['AccessKeySecret']" autocomplete="autocomplete" >
                                            </a-input>
                                          </a-form-item>
                                          <a-form-item :name="'SignName'" :rules="[{required:true,message:$t('AlarmTips.Phone.SignName'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                            <a-input v-model:value="PhoneForm.model['SignName']" autocomplete="autocomplete" >
                                              </a-input>
                                            </a-form-item>
                                            <a-form-item :name="'TemplateCode'" :rules="[{required:true,message:$t('AlarmTips.Phone.TemplateCode'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                              <a-input v-model:value="PhoneForm.model['TemplateCode']" autocomplete="autocomplete" >
                                                </a-input>
                                              </a-form-item>
                                              <a-form-item :name="'EveryDayCount'" :rules="[{required:true,message:$t('AlarmTips.Phone.EveryDayCount'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                <a-input class="u-width-100pct" v-model:value="PhoneForm.model['EveryDayCount']" autocomplete="autocomplete" >
                                                  </a-input>
                                                </a-form-item>
                                                <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                  <a-select class="u-width-100pct" mode="multiple" :allowClear="true" v-model:value="showAlarmItems">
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
                                                            <a-form-item :name="'SendPhoneNumbers'" :rules="[{required:true,message:$t('AlarmTips.Phone.SendPhoneNumbers'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                              <a-input class="u-width-100pct" v-model:value="PhoneForm.model['SendPhoneNumbers']" autocomplete="autocomplete" >
                                                              </a-input>
                                                            </a-form-item>
                                                            <a-form-item class="u-margin-left-100px" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                              <a-button type="primary" v-auth:role="'edit'" @click="UpdateAlarmNotice('Phone')">
                                                                {{ $t('AlarmTips.Save') }}</a-button>
                                                                <a-button class="u-margin-left-10px" type="primary" @click="TestSms">
                                                                  {{ $t('AlarmTips.Test') }}</a-button>
                                                                </a-form-item>
                                                              </a-form>
                                                            </a-tab-pane>
                                                            <a-tab-pane key="4">
                                                              <template #tab><span class="u-font-size-20px" >
                                                                <icon-font type="icon-dingtalk">
                                                                </icon-font>
                                                                {{ $t('AlarmTips.dingTalk.title') }}</span></template>
                                                                <a-button type="primary" icon="save" v-auth:role="'edit'" @click="UpdateAlarmNotice('dingTalk')">
                                                                  {{ $t('AlarmTips.Save') }}</a-button>
                                                                  <a-divider type="vertical">
                                                                  </a-divider>
                                                                  <a-button icon="plus" v-auth:role="'add'" @click="AddDingTalk">
                                                                    {{ $t('AlarmTips.dingTalk.New') }}</a-button>
                                                                    <template v-if="4==tabKey">
                                                                      <div class="u-padding-20px">
                                                                        <template :key="index" v-for="(item, index) in DingTalkList">
                                                                          <a-form layout="inline" >
                                                                            <a-form-item :label="$t('AlarmTips.dingTalk.DingTalkEnable')">
                                                                              <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model:checked="item.IsEnable">
                                                                              </a-switch>
                                                                            </a-form-item>
                                                                            <a-form-item>
                                                                              <a-input autocomplete="autocomplete" v-model:value="item.Webhook">
                                                                                </a-input>
                                                                              </a-form-item>
                                                                              <a-form-item>
                                                                                <a-input autocomplete="autocomplete" v-model:value="item.Secret">
                                                                                  </a-input>
                                                                                </a-form-item>
                                                                                <a-form-item>
                                                                                  <a-button class="u-margin-left-10px" type="primary" icon="arrow-right" @click="TestDingTalk(index)">
                                                                                    {{ $t('AlarmTips.Test') }}</a-button>
                                                                                    <a-popconfirm :title="$t('AlarmTips.dingTalk.DeleteTips')" v-auth:role="'delete'" @confirm="DelDingTalk(index)">
                                                                                      <a-button class="u-margin-left-10px" type="danger" icon="close">
                                                                                        {{ $t('AlarmTips.dingTalk.Delete') }}</a-button>
                                                                                      </a-popconfirm>
                                                                                    </a-form-item>
                                                                                  </a-form>
                                                                                </template>
                                                                              </div>
                                                                            </template>
                                                                          </a-tab-pane>
                                                                          <a-tab-pane key="5">
                                                                            <template #tab><span class="u-font-size-20px" >
                                                                              <AppIcon name="wechat">
                                                                              </AppIcon>
                                                                              {{ $t('AlarmTips.Wechat.title') }}</span></template>
                                                                              <a-form class="u-padding-10px" ref="__form_ref_weChatForm" :model="weChatForm.model"  layout="vertical">
                                                                                <a-form-item :name="'WeChatEnable'" :rules="[{required:false,message:$t('AlarmTips.Email.EmailNotice')}]" :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t('AlarmTips.Wechat.Enable')">
                                                                                  <a-switch v-model:checked="weChatForm.model['WeChatEnable']" :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" >
                                                                                  </a-switch>
                                                                                </a-form-item>
                                                                                <a-form-item :name="'EnterpriseID'" :rules="[{required:true,message:$t('AlarmTips.Wechat.EnterpriseID'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                  <a-input v-model:value="weChatForm.model['EnterpriseID']" autocomplete="autocomplete" >
                                                                                    </a-input>
                                                                                  </a-form-item>
                                                                                  <a-form-item :name="'AgentId'" :rules="[{required:true,message:$t('AlarmTips.Wechat.AgentId'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                    <a-input v-model:value="weChatForm.model['AgentId']" autocomplete="autocomplete" >
                                                                                      </a-input>
                                                                                    </a-form-item>
                                                                                    <a-form-item :name="'Secret'" :rules="[{required:true,message:$t('AlarmTips.Wechat.Secret'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                      <a-input v-model:value="weChatForm.model['Secret']" autocomplete="autocomplete" >
                                                                                        </a-input>
                                                                                      </a-form-item>
                                                                                      <a-form-item class="u-margin-left-100px" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                        <a-button type="primary" v-auth:role="'edit'" @click="UpdateAlarmNotice('weChat')">
                                                                                          {{ $t('AlarmTips.Save') }}</a-button>
                                                                                          <a-button class="u-margin-left-10px" type="primary" @click="TestWeChat">
                                                                                            {{ $t('AlarmTips.Test') }}</a-button>
                                                                                          </a-form-item>
                                                                                        </a-form>
                                                                                      </a-tab-pane>
                                                                                      <a-tab-pane key="6">
                                                                                        <template #tab><span class="u-font-size-20px" >
                                                                                          <icon-font type="icon-guzhangyuce">
                                                                                          </icon-font>
                                                                                          {{ $t('AlarmTips.AlarmWindows.title') }}</span></template>
                                                                                          <template v-if="6==tabKey">
                                                                                            <a-form class="u-padding-100px" ref="__form_ref_AlarmWindowsFrom" :model="AlarmWindowsFrom.model"  layout="vertical">
                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('AlarmTips.AlarmWindows.title')">
                                                                                                <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model:checked="AlarmWindowsEnable">
                                                                                                </a-switch>
                                                                                              </a-form-item>
                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                <a-select class="u-width-100pct" mode="multiple" :allowClear="true" v-model:value="showWindowsAlarmItems">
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
                                                                                                            <a-switch :checked-children="$t('AlarmTips.AlarmWindows.AutoCloseOpen')" :un-checked-children="$t('AlarmTips.AlarmWindows.AutoCloseTrue')" v-model:checked="AlarmWindowsAutoClose">
                                                                                                            </a-switch>
                                                                                                          </a-form-item>
                                                                                                          <a-form-item class="u-margin-left-100px" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                            <a-button type="primary" @click="saveAlarmWindows">
                                                                                                              {{ $t('AlarmTips.Save') }}</a-button>
                                                                                                            </a-form-item>
                                                                                                          </a-form>
                                                                                                        </template>
                                                                                                      </a-tab-pane>
                                                                                                      <a-tab-pane key="7">
                                                                                                        <template #tab><span class="u-font-size-20px" >
                                                                                                          <icon-font type="icon-shouji">
                                                                                                          </icon-font>
                                                                                                          {{ $t('AlarmTips.Voice.title') }}</span></template>
                                                                                                          <a-form class="u-padding-10px" ref="__form_ref_VoiceForm" :model="VoiceForm.model"  layout="vertical">
                                                                                                            <a-form-item :name="'PhoneNoticeEnable'" :rules="[{required:false,message:$t('AlarmTips.Voice.EmailNotice')}]" :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t('AlarmTips.Voice.NoticeEnable')">
                                                                                                              <a-switch v-model:checked="VoiceForm.model['PhoneNoticeEnable']" :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" >
                                                                                                              </a-switch>
                                                                                                            </a-form-item>
                                                                                                            <a-form-item :name="'SmsType'" :rules="[{required:false,message:$t('AlarmTips.Voice.SMSFactory')}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                              <a-select class="u-width-100pct" v-model:value="VoiceForm.model['SmsType']" >
                                                                                                                  <a-select-option value="1">
                                                                                                                    {{ $t('AlarmTips.Voice.AliYunSms') }}</a-select-option>
                                                                                                                  </a-select>
                                                                                                                </a-form-item>
                                                                                                                <a-form-item :name="'AccessKeyId'" :rules="[{required:true,message:$t('AlarmTips.Voice.AccessKeyId'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                                  <a-input v-model:value="VoiceForm.model['AccessKeyId']" autocomplete="autocomplete" >
                                                                                                                    </a-input>
                                                                                                                  </a-form-item>
                                                                                                                  <a-form-item :name="'AccessKeySecret'" :rules="[{required:true,message:$t('AlarmTips.Voice.AccessKeySecret'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                                    <a-input v-model:value="VoiceForm.model['AccessKeySecret']" autocomplete="autocomplete" >
                                                                                                                      </a-input>
                                                                                                                    </a-form-item>
                                                                                                                    <a-form-item :name="'TemplateCode'" :rules="[{required:true,message:$t('AlarmTips.Voice.TemplateCode'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                                      <a-input v-model:value="VoiceForm.model['TemplateCode']" autocomplete="autocomplete" >
                                                                                                                        </a-input>
                                                                                                                      </a-form-item>
                                                                                                                      <a-form-item :name="'EveryDayCount'" :rules="[{required:true,message:$t('AlarmTips.Voice.EveryDayCount'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                                        <a-input class="u-width-100pct" v-model:value="VoiceForm.model['EveryDayCount']" autocomplete="autocomplete" >
                                                                                                                          </a-input>
                                                                                                                        </a-form-item>
                                                                                                                        <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                                          <a-select class="u-width-100pct" mode="multiple" :allowClear="true" v-model:value="showAlarmVoiceItems">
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
                                                                                                                                    <a-form-item :name="'SendPhoneNumbers'" :rules="[{required:true,message:$t('AlarmTips.Voice.SendPhoneNumbers'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                                                      <a-input class="u-width-100pct" v-model:value="VoiceForm.model['SendPhoneNumbers']" autocomplete="autocomplete" >
                                                                                                                                      </a-input>
                                                                                                                                    </a-form-item>
                                                                                                                                    <a-form-item class="u-margin-left-100px" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                                                      <a-button type="primary" v-auth:role="'edit'" @click="UpdateAlarmNotice('IhiyiVoice')">
                                                                                                                                        {{ $t('AlarmTips.Save') }}</a-button>
                                                                                                                                        <a-button class="u-margin-left-10px" type="primary" @click="TestVoice">
                                                                                                                                          {{ $t('AlarmTips.Test') }}</a-button>
                                                                                                                                        </a-form-item>
                                                                                                                                      </a-form>
                                                                                                                                    </a-tab-pane>
                                                                                                                                    <a-tab-pane key="8">
                                                                                                                                      <template #tab><span class="u-font-size-20px" >
                                                                                                                                        <icon-font type="icon-gongjulan-zhihang">
                                                                                                                                        </icon-font>
                                                                                                                                        {{ $t('AlarmTips.Script.title') }}</span></template>
                                                                                                                                        <a-form class="u-padding-10px" ref="__form_ref_ScriptForm" :model="ScriptForm.model"  layout="vertical">
                                                                                                                                          <a-form-item :name="'ScriptNoticeEnable'" :rules="[{required:false,message:$t('AlarmTips.Script.NoticeEnable')}]" :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t('AlarmTips.Script.NoticeEnable')">
                                                                                                                                            <a-switch v-model:checked="ScriptForm.model['ScriptNoticeEnable']" :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" >
                                                                                                                                            </a-switch>
                                                                                                                                          </a-form-item>
                                                                                                                                          <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t('AlarmTips.Script.ExecuteWhen')">
                                                                                                                                            <a-checkbox v-model:checked="ScriptSendOnAlarm">
                                                                                                                                              {{ $t('AlarmTips.Script.SendOnAlarm') }}</a-checkbox>
                                                                                                                                              <a-checkbox v-model:checked="ScriptSendOnClear">
                                                                                                                                                {{ $t('AlarmTips.Script.SendOnClear') }}</a-checkbox>
                                                                                                                                              </a-form-item>
                                                                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t('AlarmTips.Script.SendAlarmLevel')">
                                                                                                                                                <a-select class="u-width-100pct" mode="multiple" :allowClear="true" v-model:value="showScriptAlarmItems">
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
                                                                                                                                                          <a-select class="u-width-100pct" mode="multiple" :allowClear="true" :placeholder="$t('AlarmTips.Script.ScriptPlaceholder')" v-model:value="ScriptNoticeList">
                                                                                                                                                            <template :key="item.ScriptUuid" v-for="item in scriptList">
                                                                                                                                                              <a-select-option :value="item.ScriptUuid" >
                                                                                                                                                                {{ item.ScriptName }}</a-select-option>
                                                                                                                                                              </template>
                                                                                                                                                            </a-select>
                                                                                                                                                          </a-form-item>
                                                                                                                                                          <a-form-item class="u-margin-left-100px" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                                                                            <a-button type="primary" v-auth:role="'edit'" @click="UpdateAlarmNotice('Script')">
                                                                                                                                                              {{ $t('AlarmTips.Save') }}</a-button>
                                                                                                                                                            </a-form-item>
                                                                                                                                                          </a-form>
                                                                                                                                                        </a-tab-pane>
                                                                                                                                                      </a-tabs>
                                                                                                                                                    </a-spin>
                                                                                                                                                  </a-card>

</template>

<script setup lang="ts">
import { useOpsAlarmTipsSettingLogic } from "@/features/ops/alarms/AlarmTipsSettingLogic";
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/ViewApi";
import * as scriptApi from "@/api/services/ScriptApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "AlarmTips" });
const __emitDecl = defineEmits([]);
const {__getPath, resolveValue, aResult, resolveValueSecondary: resolveValue2, aResultSecondary: aResult2, resolveValueTertiary: resolveValue3, aResultTertiary: aResult3, __route, __router, __t, __te, __locale, __vuex, __form_ref_SpeechFrom, __form_ref_EmailForm, __form_ref_PhoneForm, __form_ref_form, __form_ref_weChatForm, __form_ref_AlarmWindowsFrom, __form_ref_VoiceForm, __form_ref_ScriptForm, SpeechFrom, EmailForm, PhoneForm, form, weChatForm, AlarmWindowsFrom, VoiceForm, ScriptForm, labelCol, WEBSpeechEnable, AlarmWindowsEnable, AlarmWindowsAutoClose, WEBSpeechSpeed, tabKey, messageShowLoad, EmailParams, DingTalkList, ScriptNoticeList, ScriptSendOnAlarm, ScriptSendOnClear, scriptList, showWindowsAlarmItems, showAlarmItems, showAlarmVoiceItems, showScriptAlarmItems, marks, wrapperCol, DelDingTalk, AddDingTalk, GetScriptList, GetAlarmNotice, UpdateAlarmNotice, TestEmail, TestWeChat, TestSms, TestDingTalk, saveSpeech, saveAlarmWindows, callback, TestVoice, __refsList, __refs, __i18nProxy, __state} = useOpsAlarmTipsSettingLogic(__emitDecl);
defineExpose(__state);
</script>
<style src="@/styles/views/ops/AlarmTipsSetting.css"></style>
