<template>

<a-card>
  <a-spin :spinning="messageShowLoad">
    <a-tabs default-active-key="1" @change="callback">
      <a-tab-pane key="1">
        <template #tab><span style="font-size: 20px" >
          <icon-font type="icon-speech">
          </icon-font>
          {{ $t('AlarmTips.WEBSpeech.title') }}</span></template>
          <template v-if="1==tabKey">
            <a-form ref="__form_ref_SpeechFrom" :model="SpeechFrom.model" style="padding: 100px"  layout="vertical">
              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('AlarmTips.WEBSpeech.title')">
                <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model:checked="WEBSpeechEnable">
                </a-switch>
              </a-form-item>
              <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                <template #label><span >
                  {{ $t('AlarmTips.WEBSpeech.Speed') }}
                  <a-tooltip :title="$t('AlarmTips.WEBSpeech.SpeedTips')">
                    <AppIcon name="question-circle-o">
                    </AppIcon>
                  </a-tooltip>
                </span></template>
                <a-slider :marks="marks" :tooltip-visible="true" :min="0.1" :max="2.01" :step="0.1" v-model:value="WEBSpeechSpeed">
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
            <template #tab><span style="font-size: 20px" >
              <AppIcon name="mail">
              </AppIcon>
              {{ $t('AlarmTips.Email.title') }}</span></template>
              <template v-if="2==tabKey">
                <div style="padding: 20px">
                  <a-form ref="__form_ref_EmailForm" :model="EmailForm.model" style="padding: 10px"  layout="vertical">
                    <a-form-item :name="'MailEnable'" :rules="[{required:false,message:$t('AlarmTips.Email.EmailNotice')}]" :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t('AlarmTips.Email.EmailNotice')">
                      <a-switch v-model:checked="EmailForm.model['MailEnable']" :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" >
                      </a-switch>
                    </a-form-item>
                    <a-form-item :name="'MailServerIP'" :rules="[{required:true,message:$t('AlarmTips.Email.MailServer'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                      <template #label><span >
                        {{ $t('AlarmTips.Email.MailServer') }}</span></template>
                        <a-input v-model:value="EmailForm.model['MailServerIP']" autocomplete="autocomplete" >
                        </a-input>
                      </a-form-item>
                      <a-form-item :name="'MailServerPort'" :rules="[{required:true,message:$t('AlarmTips.Email.MailServerPort'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                        <template #label><span >
                          {{ $t('AlarmTips.Email.MailServerPort') }}</span></template>
                          <a-input v-model:value="EmailForm.model['MailServerPort']" autocomplete="autocomplete" >
                          </a-input>
                        </a-form-item>
                        <a-form-item :name="'MailSendUser'" :rules="[{required:true,message:$t('AlarmTips.Email.MailUser'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                          <template #label><span >
                            {{ $t('AlarmTips.Email.MailUser') }}</span></template>
                            <a-input v-model:value="EmailForm.model['MailSendUser']" autocomplete="autocomplete" >
                            </a-input>
                          </a-form-item>
                          <a-form-item :name="'MailSendPassword'" :rules="[{required:true,message:$t('AlarmTips.Email.MailPassword'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                            <template #label><span >
                              {{ $t('AlarmTips.Email.MailPassword') }}</span></template>
                              <a-input-password v-model:value="EmailForm.model['MailSendPassword']" autocomplete="autocomplete" >
                              </a-input-password>
                            </a-form-item>
                            <a-form-item :name="'TLS'" :rules="[{required:false,message:$t('AlarmTips.Email.TLS')}]" style="display: none" :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t('AlarmTips.Email.TLS')">
                              <a-switch v-model:checked="EmailForm.model['TLS']" :checked-children="$t('AlarmTips.Email.TLSEnable')" :un-checked-children="$t('AlarmTips.Email.TLSDisable')" >
                              </a-switch>
                            </a-form-item>
                            <a-form-item :name="'MailTo'" :rules="[{required:false,message:$t('AlarmTips.Email.MailTo'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                              <template #label><span >
                                {{ $t('AlarmTips.Email.MailTo') }}
                                <a-tooltip :title="$t('AlarmTips.Email.MailToTips')">
                                  <AppIcon name="question-circle-o">
                                  </AppIcon>
                                </a-tooltip>
                              </span></template>
                              <a-input v-model:value="EmailForm.model['MailTo']" autocomplete="autocomplete" >
                              </a-input>
                            </a-form-item>
                            <a-form-item :name="'MailSendUserName'" :rules="[{required:true,message:$t('AlarmTips.Email.MailSendUserName'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                              <template #label><span >
                                {{ $t('AlarmTips.Email.MailSendUserName') }}</span></template>
                                <a-input v-model:value="EmailForm.model['MailSendUserName']" autocomplete="autocomplete" >
                                </a-input>
                              </a-form-item>
                              <a-form-item :name="'MailSendSubject'" :rules="[{required:true,message:$t('AlarmTips.Email.MailSendSubject'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                <template #label><span >
                                  {{ $t('AlarmTips.Email.MailSendSubject') }}</span></template>
                                  <a-input v-model:value="EmailForm.model['MailSendSubject']" autocomplete="autocomplete" >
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
                              <template #tab><span style="font-size: 20px" >
                                <icon-font type="icon-duanxin">
                                </icon-font>
                                {{ $t('AlarmTips.Phone.title') }}</span></template>
                                <a-form ref="__form_ref_PhoneForm" :model="PhoneForm.model" style="padding: 10px"  layout="vertical">
                                  <a-form-item :name="'PhoneNoticeEnable'" :rules="[{required:false,message:$t('AlarmTips.Phone.EmailNotice')}]" :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t('AlarmTips.Phone.NoticeEnable')">
                                    <a-switch v-model:checked="PhoneForm.model['PhoneNoticeEnable']" :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" >
                                    </a-switch>
                                  </a-form-item>
                                  <a-form-item :name="'SmsType'" :rules="[{required:false,message:$t('AlarmTips.Phone.SMSFactory')}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                    <template #label><span >
                                      {{ $t('AlarmTips.Phone.SMSFactory') }}</span></template>
                                      <a-select v-model:value="PhoneForm.model['SmsType']" style="width: 100%" >
                                        <a-select-option value="1">
                                          {{ $t('AlarmTips.Phone.AliYunSms') }}</a-select-option>
                                        </a-select>
                                      </a-form-item>
                                      <a-form-item :name="'AccessKeyId'" :rules="[{required:true,message:$t('AlarmTips.Phone.AccessKeyId'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                        <template #label><span >
                                          {{ $t('AlarmTips.Phone.AccessKeyId') }}</span></template>
                                          <a-input v-model:value="PhoneForm.model['AccessKeyId']" autocomplete="autocomplete" >
                                          </a-input>
                                        </a-form-item>
                                        <a-form-item :name="'AccessKeySecret'" :rules="[{required:true,message:$t('AlarmTips.Phone.AccessKeySecret'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                          <template #label><span >
                                            {{ $t('AlarmTips.Phone.AccessKeySecret') }}</span></template>
                                            <a-input v-model:value="PhoneForm.model['AccessKeySecret']" autocomplete="autocomplete" >
                                            </a-input>
                                          </a-form-item>
                                          <a-form-item :name="'SignName'" :rules="[{required:true,message:$t('AlarmTips.Phone.SignName'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                            <template #label><span >
                                              {{ $t('AlarmTips.Phone.SignName') }}</span></template>
                                              <a-input v-model:value="PhoneForm.model['SignName']" autocomplete="autocomplete" >
                                              </a-input>
                                            </a-form-item>
                                            <a-form-item :name="'TemplateCode'" :rules="[{required:true,message:$t('AlarmTips.Phone.TemplateCode'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                              <template #label><span >
                                                {{ $t('AlarmTips.Phone.TemplateCode') }}</span></template>
                                                <a-input v-model:value="PhoneForm.model['TemplateCode']" autocomplete="autocomplete" >
                                                </a-input>
                                              </a-form-item>
                                              <a-form-item :name="'EveryDayCount'" :rules="[{required:true,message:$t('AlarmTips.Phone.EveryDayCount'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                <template #label><span >
                                                  {{ $t('AlarmTips.Phone.EveryDayCount') }}</span></template>
                                                  <a-input v-model:value="PhoneForm.model['EveryDayCount']" style="width: 100%" autocomplete="autocomplete" >
                                                  </a-input>
                                                </a-form-item>
                                                <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                  <template #label><span >
                                                    {{ $t('AlarmTips.Phone.SendAlarmLevel') }}</span></template>
                                                    <a-select style="width: 100%" mode="multiple" :allowClear="true" v-model:value="showAlarmItems">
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
                                                              <template #label><span >
                                                                {{ $t('AlarmTips.Phone.SendPhoneNumbers') }}
                                                                <a-tooltip :title="$t('AlarmTips.Phone.SendPhoneNumbersTips')">
                                                                  <AppIcon name="question-circle-o">
                                                                  </AppIcon>
                                                                </a-tooltip>
                                                              </span></template>
                                                              <a-input v-model:value="PhoneForm.model['SendPhoneNumbers']" style="width: 100%" autocomplete="autocomplete" >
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
                                                              <template #tab><span style="font-size: 20px" >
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
                                                                      <div style="padding: 20px">
                                                                        <template :key="index" v-for="(item, index) in DingTalkList">
                                                                          <a-form layout="inline" >
                                                                            <a-form-item :label="$t('AlarmTips.dingTalk.DingTalkEnable')">
                                                                              <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model:checked="item.IsEnable">
                                                                              </a-switch>
                                                                            </a-form-item>
                                                                            <a-form-item>
                                                                              <template #label><span >
                                                                                {{ $t('AlarmTips.dingTalk.Webhook') }}</span></template>
                                                                                <a-input autocomplete="autocomplete" v-model:value="item.Webhook">
                                                                                </a-input>
                                                                              </a-form-item>
                                                                              <a-form-item>
                                                                                <template #label><span >
                                                                                  {{ $t('AlarmTips.dingTalk.Secret') }}</span></template>
                                                                                  <a-input autocomplete="autocomplete" v-model:value="item.Secret">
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
                                                                            <template #tab><span style="font-size: 20px" >
                                                                              <AppIcon name="wechat">
                                                                              </AppIcon>
                                                                              {{ $t('AlarmTips.Wechat.title') }}</span></template>
                                                                              <a-form ref="__form_ref_weChatForm" :model="weChatForm.model" style="padding: 10px"  layout="vertical">
                                                                                <a-form-item :name="'WeChatEnable'" :rules="[{required:false,message:$t('AlarmTips.Email.EmailNotice')}]" :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t('AlarmTips.Wechat.Enable')">
                                                                                  <a-switch v-model:checked="weChatForm.model['WeChatEnable']" :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" >
                                                                                  </a-switch>
                                                                                </a-form-item>
                                                                                <a-form-item :name="'EnterpriseID'" :rules="[{required:true,message:$t('AlarmTips.Wechat.EnterpriseID'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                  <template #label><span >
                                                                                    {{ $t('AlarmTips.Wechat.EnterpriseID') }}</span></template>
                                                                                    <a-input v-model:value="weChatForm.model['EnterpriseID']" autocomplete="autocomplete" >
                                                                                    </a-input>
                                                                                  </a-form-item>
                                                                                  <a-form-item :name="'AgentId'" :rules="[{required:true,message:$t('AlarmTips.Wechat.AgentId'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                    <template #label><span >
                                                                                      {{ $t('AlarmTips.Wechat.AgentId') }}</span></template>
                                                                                      <a-input v-model:value="weChatForm.model['AgentId']" autocomplete="autocomplete" >
                                                                                      </a-input>
                                                                                    </a-form-item>
                                                                                    <a-form-item :name="'Secret'" :rules="[{required:true,message:$t('AlarmTips.Wechat.Secret'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                      <template #label><span >
                                                                                        {{ $t('AlarmTips.Wechat.Secret') }}</span></template>
                                                                                        <a-input v-model:value="weChatForm.model['Secret']" autocomplete="autocomplete" >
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
                                                                                        <template #tab><span style="font-size: 20px" >
                                                                                          <icon-font type="icon-guzhangyuce">
                                                                                          </icon-font>
                                                                                          {{ $t('AlarmTips.AlarmWindows.title') }}</span></template>
                                                                                          <template v-if="6==tabKey">
                                                                                            <a-form ref="__form_ref_AlarmWindowsFrom" :model="AlarmWindowsFrom.model" style="padding: 100px"  layout="vertical">
                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="wrapperCol" :label="$t('AlarmTips.AlarmWindows.title')">
                                                                                                <a-switch :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" v-model:checked="AlarmWindowsEnable">
                                                                                                </a-switch>
                                                                                              </a-form-item>
                                                                                              <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                <template #label><span >
                                                                                                  {{ $t('AlarmTips.AlarmWindows.OpenLevel') }}</span></template>
                                                                                                  <a-select style="width: 100%" mode="multiple" :allowClear="true" v-model:value="showWindowsAlarmItems">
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
                                                                                                          <a-form-item style="margin-left: 100px" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                            <a-button type="primary" @click="saveAlarmWindows">
                                                                                                              {{ $t('AlarmTips.Save') }}</a-button>
                                                                                                            </a-form-item>
                                                                                                          </a-form>
                                                                                                        </template>
                                                                                                      </a-tab-pane>
                                                                                                      <a-tab-pane key="7">
                                                                                                        <template #tab><span style="font-size: 20px" >
                                                                                                          <icon-font type="icon-shouji">
                                                                                                          </icon-font>
                                                                                                          {{ $t('AlarmTips.Voice.title') }}</span></template>
                                                                                                          <a-form ref="__form_ref_VoiceForm" :model="VoiceForm.model" style="padding: 10px"  layout="vertical">
                                                                                                            <a-form-item :name="'PhoneNoticeEnable'" :rules="[{required:false,message:$t('AlarmTips.Voice.EmailNotice')}]" :label-col="{span:3}" :wrapper-col="{span:7}" :label="$t('AlarmTips.Voice.NoticeEnable')">
                                                                                                              <a-switch v-model:checked="VoiceForm.model['PhoneNoticeEnable']" :checked-children="$t('AlarmTips.WEBSpeech.Enable')" :un-checked-children="$t('AlarmTips.WEBSpeech.Disable')" >
                                                                                                              </a-switch>
                                                                                                            </a-form-item>
                                                                                                            <a-form-item :name="'SmsType'" :rules="[{required:false,message:$t('AlarmTips.Voice.SMSFactory')}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                              <template #label><span >
                                                                                                                {{ $t('AlarmTips.Voice.SMSFactory') }}</span></template>
                                                                                                                <a-select v-model:value="VoiceForm.model['SmsType']" style="width: 100%" >
                                                                                                                  <a-select-option value="1">
                                                                                                                    {{ $t('AlarmTips.Voice.AliYunSms') }}</a-select-option>
                                                                                                                  </a-select>
                                                                                                                </a-form-item>
                                                                                                                <a-form-item :name="'AccessKeyId'" :rules="[{required:true,message:$t('AlarmTips.Voice.AccessKeyId'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                                  <template #label><span >
                                                                                                                    {{ $t('AlarmTips.Voice.AccessKeyId') }}</span></template>
                                                                                                                    <a-input v-model:value="VoiceForm.model['AccessKeyId']" autocomplete="autocomplete" >
                                                                                                                    </a-input>
                                                                                                                  </a-form-item>
                                                                                                                  <a-form-item :name="'AccessKeySecret'" :rules="[{required:true,message:$t('AlarmTips.Voice.AccessKeySecret'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                                    <template #label><span >
                                                                                                                      {{ $t('AlarmTips.Voice.AccessKeySecret') }}</span></template>
                                                                                                                      <a-input v-model:value="VoiceForm.model['AccessKeySecret']" autocomplete="autocomplete" >
                                                                                                                      </a-input>
                                                                                                                    </a-form-item>
                                                                                                                    <a-form-item :name="'TemplateCode'" :rules="[{required:true,message:$t('AlarmTips.Voice.TemplateCode'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                                      <template #label><span >
                                                                                                                        {{ $t('AlarmTips.Voice.TemplateCode') }}</span></template>
                                                                                                                        <a-input v-model:value="VoiceForm.model['TemplateCode']" autocomplete="autocomplete" >
                                                                                                                        </a-input>
                                                                                                                      </a-form-item>
                                                                                                                      <a-form-item :name="'EveryDayCount'" :rules="[{required:true,message:$t('AlarmTips.Voice.EveryDayCount'),whitespace:true}]" :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                                        <template #label><span >
                                                                                                                          {{ $t('AlarmTips.Voice.EveryDayCount') }}</span></template>
                                                                                                                          <a-input v-model:value="VoiceForm.model['EveryDayCount']" style="width: 100%" autocomplete="autocomplete" >
                                                                                                                          </a-input>
                                                                                                                        </a-form-item>
                                                                                                                        <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}">
                                                                                                                          <template #label><span >
                                                                                                                            {{ $t('AlarmTips.Voice.SendAlarmLevel') }}</span></template>
                                                                                                                            <a-select style="width: 100%" mode="multiple" :allowClear="true" v-model:value="showAlarmVoiceItems">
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
                                                                                                                                      <template #label><span >
                                                                                                                                        {{ $t('AlarmTips.Voice.SendPhoneNumbers') }}
                                                                                                                                        <a-tooltip :title="$t('AlarmTips.Voice.SendPhoneNumbersTips')">
                                                                                                                                          <AppIcon name="question-circle-o">
                                                                                                                                          </AppIcon>
                                                                                                                                        </a-tooltip>
                                                                                                                                      </span></template>
                                                                                                                                      <a-input v-model:value="VoiceForm.model['SendPhoneNumbers']" style="width: 100%" autocomplete="autocomplete" >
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
                                                                                                                                      <template #tab><span style="font-size: 20px" >
                                                                                                                                        <icon-font type="icon-gongjulan-zhihang">
                                                                                                                                        </icon-font>
                                                                                                                                        {{ $t('AlarmTips.Script.title') }}</span></template>
                                                                                                                                        <a-form ref="__form_ref_ScriptForm" :model="ScriptForm.model" style="padding: 10px"  layout="vertical">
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
                                                                                                                                                <a-select style="width: 100%" mode="multiple" :allowClear="true" v-model:value="showScriptAlarmItems">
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
                                                                                                                                                          <a-select style="width: 100%" mode="multiple" :allowClear="true" :placeholder="$t('AlarmTips.Script.ScriptPlaceholder')" v-model:value="ScriptNoticeList">
                                                                                                                                                            <template :key="item.ScriptUuid" v-for="item in scriptList">
                                                                                                                                                              <a-select-option :value="item.ScriptUuid" >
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

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createVuexCompatible as __createVuexCompatible } from "@/stores/vuex-compat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
import * as scriptApi from "@/api/services/ScriptApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "AlarmTips" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
function resolveValue(fieldValueSecondary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResult.apply(__vm, arguments as DynamicValue);
}
var aResult: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueQuaternary(itemValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
    for (;;) switch (prevValue.prev = prevValue.next) {
      case 0:
        return prevValue.abrupt("return", request.request(routes.GETALARMNOTICEPAMAMS, request.httpMethods.POST, itemValue));
      case 1:
      case "end":
        return prevValue.stop();
    }
  }, resolveValueQuaternary);
}));
function resolveValueSecondary(currentValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultSecondary.apply(__vm, arguments as DynamicValue);
}
var aResultSecondary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueQuinary(fieldValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (iteratorState?: DynamicValue) {
    for (;;) switch (iteratorState.prev = iteratorState.next) {
      case 0:
        return iteratorState.abrupt("return", request.request(routes.UPDATEALARMNOTICEPAMAMS, request.httpMethods.POST, fieldValue));
      case 1:
      case "end":
        return iteratorState.stop();
    }
  }, resolveValueQuinary);
}));
function resolveValueTertiary(entryValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultTertiary.apply(__vm, arguments as DynamicValue);
}
var aResultTertiary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueSenary(dataValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (iteratorStateSecondary?: DynamicValue) {
    for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
      case 0:
        return iteratorStateSecondary.abrupt("return", request.request(routes.TESTESEND, request.httpMethods.POST, dataValue));
      case 1:
      case "end":
        return iteratorStateSecondary.stop();
    }
  }, resolveValueSenary);
}));
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createVuexCompatible();
const __form_ref_SpeechFrom = __ref(null);
const __form_ref_EmailForm = __ref(null);
const __form_ref_PhoneForm = __ref(null);
const __form_ref_form = __ref(null);
const __form_ref_weChatForm = __ref(null);
const __form_ref_AlarmWindowsFrom = __ref(null);
const __form_ref_VoiceForm = __ref(null);
const __form_ref_ScriptForm = __ref(null);
const SpeechFrom = __createLegacyForm({ formRef: __form_ref_SpeechFrom }) as unknown as Record<string, DynamicValue>;
const EmailForm = __createLegacyForm({ formRef: __form_ref_EmailForm }) as unknown as Record<string, DynamicValue>;
const PhoneForm = __createLegacyForm({ formRef: __form_ref_PhoneForm }) as unknown as Record<string, DynamicValue>;
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const weChatForm = __createLegacyForm({ formRef: __form_ref_weChatForm }) as unknown as Record<string, DynamicValue>;
const AlarmWindowsFrom = __createLegacyForm({ formRef: __form_ref_AlarmWindowsFrom }) as unknown as Record<string, DynamicValue>;
const VoiceForm = __createLegacyForm({ formRef: __form_ref_VoiceForm }) as unknown as Record<string, DynamicValue>;
const ScriptForm = __createLegacyForm({ formRef: __form_ref_ScriptForm }) as unknown as Record<string, DynamicValue>;
const labelCol = __ref(undefined);
const WEBSpeechEnable = __ref(undefined);
const AlarmWindowsEnable = __ref(undefined);
const AlarmWindowsAutoClose = __ref(undefined);
const WEBSpeechSpeed = __ref(undefined);
const tabKey = __ref(undefined);
const messageShowLoad = __ref(undefined);
const EmailParams = __ref(undefined);
const DingTalkList = __ref(undefined);
const ScriptNoticeList = __ref(undefined);
const ScriptSendOnAlarm = __ref(undefined);
const ScriptSendOnClear = __ref(undefined);
const scriptList = __ref(undefined);
const showWindowsAlarmItems = __ref(undefined);
const showAlarmItems = __ref(undefined);
const showAlarmVoiceItems = __ref(undefined);
const showScriptAlarmItems = __ref(undefined);
const marks = __ref(undefined);
const wrapperCol = __ref(undefined);
function DelDingTalk(optionValue) {
  __vm.DingTalkList.splice(optionValue, 1);
}
function AddDingTalk() {
  !(__vm.DingTalkList instanceof Array) && (__vm.DingTalkList = []);
  __vm.DingTalkList.push({
    IsEnable: true,
    Webhook: "",
    Secret: ""
  });
}
function GetScriptList() {
  var componentInstance = __vm;
  __vm.scriptList = [];
  scriptApi.getScriptList().then(function (response?: DynamicValue) {
    response.data.code == 200 && (componentInstance.scriptList = response.data.list || []);
  });
}
function GetAlarmNotice(inputValue) {
  var componentInstanceSecondary = __vm;
  componentInstanceSecondary.dataSource = [];
  var entityRecord: Record<string, DynamicValue> = {
    type: inputValue
  };
  __vm.messageShowLoad = true;
  resolveValue(entityRecord).then(function (responseSecondary?: DynamicValue) {
    if (responseSecondary.data.code == 0) {
      var resultRecord: DynamicValue = {};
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
      } catch (localValue: DynamicValue) {}
    }
    componentInstanceSecondary.messageShowLoad = false;
  }).catch(function (resultValue?: DynamicValue) {
    componentInstanceSecondary.messageShowLoad = false;
    __message.error(componentInstanceSecondary.$t("loginPage.serverError"), 3);
  });
}
function UpdateAlarmNotice(selectedValue) {
  var componentInstanceTertiary = __vm,
    componentInstanceQuaternary = __vm,
    handleAction = function (cellValue?: DynamicValue) {
      var requestRecord: Record<string, DynamicValue> = {
        type: selectedValue,
        params: JSON.stringify(cellValue)
      };
      componentInstanceQuaternary.messageShowLoad = true;
      resolveValueSecondary(requestRecord).then(function (responseTertiary?: DynamicValue) {
        responseTertiary.data.code == 0 ? __message.success(componentInstanceQuaternary.$t("AlarmTips.SaveSuccess")) : __message.error(componentInstanceQuaternary.$t("AlarmTips.SaveFailed"));
        componentInstanceQuaternary.messageShowLoad = false;
      }).catch(function (rowValue?: DynamicValue) {
        componentInstanceQuaternary.messageShowLoad = false;
        __message.error(componentInstanceQuaternary.$t("loginPage.serverError"), 3);
      });
    };
  if ("Mail" == selectedValue) {
    var handleActionSecondary = function () {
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
    return __vm.EmailForm.getFieldValue("MailEnable") ? void __vm.EmailForm.validateFields(function (payloadValue?: DynamicValue) {
      payloadValue || handleAction(handleActionSecondary());
    }) : void handleAction(handleActionSecondary());
  }
  if ("weChat" == selectedValue) {
    var handleActionTertiary = function () {
      return {
        IsEnable: componentInstanceTertiary.weChatForm.getFieldValue("WeChatEnable"),
        EnterpriseID: componentInstanceTertiary.weChatForm.getFieldValue("EnterpriseID") || "",
        AgentId: parseInt(componentInstanceTertiary.weChatForm.getFieldValue("AgentId")) ? parseInt(componentInstanceTertiary.weChatForm.getFieldValue("AgentId")) : 0,
        Secret: componentInstanceTertiary.weChatForm.getFieldValue("Secret") || ""
      };
    };
    return __vm.weChatForm.getFieldValue("WeChatEnable") ? void __vm.weChatForm.validateFields(function (fieldValueTertiary?: DynamicValue) {
      fieldValueTertiary || handleAction(handleActionTertiary());
    }) : void handleAction(handleActionTertiary());
  }
  if ("Phone" == selectedValue) {
    var handleActionQuaternary = function () {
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
    return __vm.PhoneForm.getFieldValue("PhoneNoticeEnable") ? void __vm.PhoneForm.validateFields(function (fieldValueQuaternary?: DynamicValue) {
      fieldValueQuaternary || handleAction(handleActionQuaternary());
    }) : void handleAction(handleActionQuaternary());
  }
  if ("dingTalk" != selectedValue) {
    if ("IhiyiVoice" == selectedValue) {
      var handleActionQuinary = function () {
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
      return __vm.VoiceForm.getFieldValue("PhoneNoticeEnable") ? void __vm.VoiceForm.validateFields(function (fieldValueQuinary?: DynamicValue) {
        fieldValueQuinary || handleAction(handleActionQuinary());
      }) : void handleAction(handleActionQuinary());
    }
    "Script" != selectedValue || __vm.ScriptForm.validateFields(function (fieldValueSenary?: DynamicValue) {
      fieldValueSenary || handleAction({
        IsEnable: componentInstanceTertiary.ScriptForm.getFieldValue("ScriptNoticeEnable"),
        ScriptList: componentInstanceTertiary.ScriptNoticeList,
        SendAlarmLevel: componentInstanceTertiary.showScriptAlarmItems,
        SendOnAlarm: componentInstanceTertiary.ScriptSendOnAlarm,
        SendOnClear: componentInstanceTertiary.ScriptSendOnClear
      });
    });
  } else handleAction(__vm.DingTalkList);
}
function TestEmail() {
  var componentInstanceQuinary = __vm,
    componentInstanceSenary = __vm;
  __vm.EmailForm.validateFields(function (fieldValueSeptenary?: DynamicValue) {
    if (!fieldValueSeptenary) {
      var resultRecordSecondary: DynamicValue = {};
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
      var requestRecordSecondary: Record<string, DynamicValue> = {
        type: "Mail",
        params: JSON.stringify(resultRecordSecondary)
      };
      componentInstanceQuinary.messageShowLoad = true;
      resolveValueTertiary(requestRecordSecondary).then(function (responseQuaternary?: DynamicValue) {
        responseQuaternary.data.code == 0 ? __message.success(componentInstanceSenary.$t("AlarmTips.Email.SendSuccess")) : __message.error(componentInstanceSenary.$t("AlarmTips.Email.SendFailed"));
        componentInstanceSenary.messageShowLoad = false;
      }).catch(function (fieldValueOctonary?: DynamicValue) {
        componentInstanceSenary.messageShowLoad = false;
        __message.error(componentInstanceSenary.$t("loginPage.serverError"), 3);
      });
    }
  });
}
function TestWeChat() {
  var componentInstanceSeptenary = __vm,
    componentInstanceOctonary = __vm;
  __vm.weChatForm.validateFields(function (fieldValueNonary?: DynamicValue) {
    if (!fieldValueNonary) {
      var resultRecordTertiary: DynamicValue = {};
      resultRecordTertiary.IsEnable = componentInstanceSeptenary.weChatForm.getFieldValue("WeChatEnable");
      resultRecordTertiary.EnterpriseID = componentInstanceSeptenary.weChatForm.getFieldValue("EnterpriseID");
      resultRecordTertiary.AgentId = parseInt(componentInstanceSeptenary.weChatForm.getFieldValue("AgentId"));
      resultRecordTertiary.Secret = componentInstanceSeptenary.weChatForm.getFieldValue("Secret");
      var requestRecordTertiary: Record<string, DynamicValue> = {
        type: "weChat",
        params: JSON.stringify(resultRecordTertiary)
      };
      componentInstanceSeptenary.messageShowLoad = true;
      resolveValueTertiary(requestRecordTertiary).then(function (responseQuinary?: DynamicValue) {
        responseQuinary.data.code == 0 ? __message.success(componentInstanceOctonary.$t("AlarmTips.Email.SendSuccess")) : -6 == responseQuinary.data.code ? __message.error(responseQuinary.data.msg) : __message.error(componentInstanceOctonary.$t("AlarmTips.Email.SendFailed"));
        componentInstanceOctonary.messageShowLoad = false;
      }).catch(function (fieldValueDenary?: DynamicValue) {
        componentInstanceOctonary.messageShowLoad = false;
        __message.error(componentInstanceOctonary.$t("loginPage.serverError"), 3);
      });
    }
  });
}
function TestSms() {
  var componentInstanceNonary = __vm,
    componentInstanceDenary = __vm;
  __vm.PhoneForm.validateFields(function (fieldValueAuxiliary?: DynamicValue) {
    if (!fieldValueAuxiliary) {
      var resultRecordQuaternary: DynamicValue = {};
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
      var requestRecordQuaternary: Record<string, DynamicValue> = {
        type: "Phone",
        params: JSON.stringify(resultRecordQuaternary)
      };
      componentInstanceNonary.messageShowLoad = true;
      resolveValueTertiary(requestRecordQuaternary).then(function (responseSenary?: DynamicValue) {
        responseSenary.data.code == 0 ? __message.success(componentInstanceDenary.$t("AlarmTips.Email.SendSuccess")) : -3 == responseSenary.data.code ? __message.error(responseSenary.data.msg) : __message.error(componentInstanceDenary.$t("AlarmTips.Email.SendFailed"));
        componentInstanceDenary.messageShowLoad = false;
      }).catch(function (fieldValueAlternate?: DynamicValue) {
        componentInstanceDenary.messageShowLoad = false;
        __message.error(componentInstanceDenary.$t("loginPage.serverError"), 3);
      });
    }
  });
}
function TestDingTalk(fieldValueBackup) {
  var componentInstanceAuxiliary = __vm,
    requestRecordQuinary: Record<string, DynamicValue> = {
      type: "dingTalk",
      index: fieldValueBackup,
      params: JSON.stringify(__vm.DingTalkList)
    };
  __vm.messageShowLoad = true;
  resolveValueTertiary(requestRecordQuinary).then(function (responseSeptenary?: DynamicValue) {
    responseSeptenary.data.code == 0 ? __message.success(componentInstanceAuxiliary.$t("AlarmTips.Email.SendSuccess")) : -2 == responseSeptenary.data.code ? __message.error(responseSeptenary.data.msg) : -3 == responseSeptenary.data.code ? __message.error(componentInstanceAuxiliary.$t("AlarmTips.dingTalk.ParamError")) : __message.error(componentInstanceAuxiliary.$t("AlarmTips.Email.SendFailed"));
    componentInstanceAuxiliary.messageShowLoad = false;
  }).catch(function (fieldValueCached?: DynamicValue) {
    componentInstanceAuxiliary.messageShowLoad = false;
    __message.error(componentInstanceAuxiliary.$t("loginPage.serverError"), 3);
  });
}
function saveSpeech() {
  var enableRecord: Record<string, DynamicValue> = {
    enable: __vm.WEBSpeechEnable,
    speed: __vm.WEBSpeechSpeed
  };
  localStorage.setItem("Speech", JSON.stringify(enableRecord));
  __message.success(__vm.$t("AlarmTips.SaveSuccess"));
}
function saveAlarmWindows() {
  var enableRecordSecondary: Record<string, DynamicValue> = {
    enable: __vm.AlarmWindowsEnable,
    Level: __vm.showWindowsAlarmItems,
    isClose: __vm.AlarmWindowsAutoClose
  };
  localStorage.setItem("AlarmWindow", JSON.stringify(enableRecordSecondary));
  __message.success(__vm.$t("AlarmTips.SaveSuccess"));
}
function callback(fieldValueCandidate) {
  if (__vm.tabKey = fieldValueCandidate, fieldValueCandidate == 1) {
    var cachedValueTertiary = localStorage.getItem("Speech");
    if ("null" == cachedValueTertiary || null == cachedValueTertiary || "" == cachedValueTertiary) {
      __vm.WEBSpeechEnable = true;
      __vm.WEBSpeechSpeed = 1;
    } else {
      var parsedDataSecondary = JSON.parse(cachedValueTertiary);
      __vm.WEBSpeechEnable = parsedDataSecondary.enable;
      __vm.WEBSpeechSpeed = parsedDataSecondary.speed;
    }
  } else fieldValueCandidate == 2 ? __vm.GetAlarmNotice("Mail") : fieldValueCandidate == 3 ? __vm.GetAlarmNotice("Phone") : fieldValueCandidate == 4 ? __vm.GetAlarmNotice("dingTalk") : fieldValueCandidate == 5 ? __vm.GetAlarmNotice("weChat") : fieldValueCandidate == 7 ? __vm.GetAlarmNotice("IhiyiVoice") : fieldValueCandidate == 8 && (__vm.GetScriptList(), __vm.GetAlarmNotice("Script"));
}
function TestVoice() {
  var componentInstanceAlternate = __vm,
    componentInstanceBackup = __vm;
  __vm.VoiceForm.validateFields(function (fieldValueCaptured?: DynamicValue) {
    if (!fieldValueCaptured) {
      var resultRecordQuinary: DynamicValue = {};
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
      var requestRecordSenary: Record<string, DynamicValue> = {
        type: "IhiyiVoice",
        params: JSON.stringify(resultRecordQuinary)
      };
      componentInstanceAlternate.messageShowLoad = true;
      resolveValueTertiary(requestRecordSenary).then(function (responseOctonary?: DynamicValue) {
        responseOctonary.data.code == 0 ? __message.success(componentInstanceBackup.$t("AlarmTips.Email.SendSuccess")) : -3 == responseOctonary.data.code ? __message.error(responseOctonary.data.msg) : __message.error(componentInstanceBackup.$t("AlarmTips.Email.SendFailed"));
        componentInstanceBackup.messageShowLoad = false;
      }).catch(function (fieldValueCombined?: DynamicValue) {
        componentInstanceBackup.messageShowLoad = false;
        __message.error(componentInstanceBackup.$t("loginPage.serverError"), 3);
      });
    }
  });
}
const __state: Record<string, DynamicValue> = {
  get labelCol() {return labelCol.value;},
  set labelCol(v: DynamicValue) {labelCol.value = v;},
  get WEBSpeechEnable() {return WEBSpeechEnable.value;},
  set WEBSpeechEnable(v: DynamicValue) {WEBSpeechEnable.value = v;},
  get AlarmWindowsEnable() {return AlarmWindowsEnable.value;},
  set AlarmWindowsEnable(v: DynamicValue) {AlarmWindowsEnable.value = v;},
  get AlarmWindowsAutoClose() {return AlarmWindowsAutoClose.value;},
  set AlarmWindowsAutoClose(v: DynamicValue) {AlarmWindowsAutoClose.value = v;},
  get WEBSpeechSpeed() {return WEBSpeechSpeed.value;},
  set WEBSpeechSpeed(v: DynamicValue) {WEBSpeechSpeed.value = v;},
  get tabKey() {return tabKey.value;},
  set tabKey(v: DynamicValue) {tabKey.value = v;},
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get EmailParams() {return EmailParams.value;},
  set EmailParams(v: DynamicValue) {EmailParams.value = v;},
  get DingTalkList() {return DingTalkList.value;},
  set DingTalkList(v: DynamicValue) {DingTalkList.value = v;},
  get ScriptNoticeList() {return ScriptNoticeList.value;},
  set ScriptNoticeList(v: DynamicValue) {ScriptNoticeList.value = v;},
  get ScriptSendOnAlarm() {return ScriptSendOnAlarm.value;},
  set ScriptSendOnAlarm(v: DynamicValue) {ScriptSendOnAlarm.value = v;},
  get ScriptSendOnClear() {return ScriptSendOnClear.value;},
  set ScriptSendOnClear(v: DynamicValue) {ScriptSendOnClear.value = v;},
  get scriptList() {return scriptList.value;},
  set scriptList(v: DynamicValue) {scriptList.value = v;},
  get showWindowsAlarmItems() {return showWindowsAlarmItems.value;},
  set showWindowsAlarmItems(v: DynamicValue) {showWindowsAlarmItems.value = v;},
  get showAlarmItems() {return showAlarmItems.value;},
  set showAlarmItems(v: DynamicValue) {showAlarmItems.value = v;},
  get showAlarmVoiceItems() {return showAlarmVoiceItems.value;},
  set showAlarmVoiceItems(v: DynamicValue) {showAlarmVoiceItems.value = v;},
  get showScriptAlarmItems() {return showScriptAlarmItems.value;},
  set showScriptAlarmItems(v: DynamicValue) {showScriptAlarmItems.value = v;},
  get marks() {return marks.value;},
  set marks(v: DynamicValue) {marks.value = v;},
  get wrapperCol() {return wrapperCol.value;},
  set wrapperCol(v: DynamicValue) {wrapperCol.value = v;},
  get SpeechFrom() {return SpeechFrom;},
  get EmailForm() {return EmailForm;},
  get PhoneForm() {return PhoneForm;},
  get form() {return form;},
  get weChatForm() {return weChatForm;},
  get AlarmWindowsFrom() {return AlarmWindowsFrom;},
  get VoiceForm() {return VoiceForm;},
  get ScriptForm() {return ScriptForm;},
  DelDingTalk: DelDingTalk,
  AddDingTalk: AddDingTalk,
  GetScriptList: GetScriptList,
  GetAlarmNotice: GetAlarmNotice,
  UpdateAlarmNotice: UpdateAlarmNotice,
  TestEmail: TestEmail,
  TestWeChat: TestWeChat,
  TestSms: TestSms,
  TestDingTalk: TestDingTalk,
  saveSpeech: saveSpeech,
  saveAlarmWindows: saveAlarmWindows,
  callback: callback,
  TestVoice: TestVoice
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
labelCol.value = {
  span: 2
};
WEBSpeechEnable.value = true;
AlarmWindowsEnable.value = true;
AlarmWindowsAutoClose.value = true;
WEBSpeechSpeed.value = 1;
tabKey.value = "1";
messageShowLoad.value = false;
EmailParams.value = null;
DingTalkList.value = [];
ScriptNoticeList.value = [];
ScriptSendOnAlarm.value = true;
ScriptSendOnClear.value = false;
scriptList.value = [];
showWindowsAlarmItems.value = [];
showAlarmItems.value = [];
showAlarmVoiceItems.value = [];
showScriptAlarmItems.value = [];
marks.value = {
  0: "0.1",
  26: "1",
  37: "2.01",
  100: {
    style: {
      color: "#f50"
    }
  }
};
wrapperCol.value = {
  span: 7
};
(EmailForm as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "MailEnable": true, "TLS": true });
(PhoneForm as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "PhoneNoticeEnable": true, "SmsType": '1' });
(weChatForm as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "WeChatEnable": true });
(VoiceForm as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "PhoneNoticeEnable": true, "SmsType": '1' });
(ScriptForm as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "ScriptNoticeEnable": true });
(() => {
  if (__vm.tabKey == 1) {
    var cachedValue = localStorage.getItem("Speech");
    if ("null" == cachedValue || null == cachedValue || "" == cachedValue) {
      __vm.WEBSpeechEnable = true;
      __vm.WEBSpeechSpeed = 1;
    } else {
      var parsedData = JSON.parse(cachedValue);
      __vm.WEBSpeechEnable = parsedData.enable;
      __vm.WEBSpeechSpeed = parsedData.speed;
    }
  }
  var cachedValueSecondary: DynamicValue = localStorage.getItem("AlarmWindow");
  "null" == cachedValueSecondary || null == cachedValueSecondary || "" == cachedValueSecondary ? (__vm.AlarmWindowsEnable = true, __vm.AlarmWindowsAutoClose = true) : (cachedValueSecondary = JSON.parse(cachedValueSecondary), __vm.AlarmWindowsEnable = cachedValueSecondary.enable, __vm.showWindowsAlarmItems = cachedValueSecondary.Level, __vm.AlarmWindowsAutoClose = cachedValueSecondary.isClose);
})();
defineExpose(__vm);</script>
<style src="@/styles/views/ops/AlarmTipsSetting.css"></style>
