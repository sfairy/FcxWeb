<template>

<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="(event) => { addVisible=true,isEdit=false; }">
      {{ $t('dataModel.newModel') }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="refresh()">
        {{ $t('dataModel.refModel') }}</a-button>
      </a-space>
      <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
        <a-table rowKey="InterfaceName" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
            <template #InterfaceType="slotScope">
              <div>
                <template v-if="1==slotScope">
                  <span>
                    {{ $t('ISMDataInterface.InterfaceUrl') }}</span>
                  </template>
                  <template v-else>
                    <template v-if="2==slotScope">
                      <span>
                        {{ $t('ISMDataInterface.InterfaceUrlPush') }}</span>
                      </template>
                      <template v-else>
                        <template v-if="3==slotScope">
                          <span>
                            {{ $t('ISMDataInterface.InterfaceMqttPush') }}</span>
                          </template>
                          <template v-else>
                            <template v-if="4==slotScope">
                              <span>
                                {{ $t('ISMDataInterface.InterfaceIEC104') }}</span>
                              </template>
                              <template v-else>
                                <template v-if="5==slotScope">
                                  <span>
                                    {{ $t('ISMDataInterface.InterfaceModbusTcp') }}</span>
                                  </template>
                                  <template v-else>
                                    <template v-if="6==slotScope">
                                      <span>
                                        {{ $t('ISMDataInterface.InterfaceModbusRTU') }}</span>
                                      </template>
                                    </template>
                                  </template>
                                </template>
                              </template>
                            </template>
                          </div>
                        </template>
                        <template #InterfaceStatus="slotScope, slotData">
                          <div>
                            <a-switch :checked="0!=slotScope" @change="(event) => { return onChangeStatus(event,slotData); }">
                              <template #checkedChildren><AppIcon name="check" >
                              </AppIcon></template>
                              <template #unCheckedChildren><AppIcon name="close" >
                              </AppIcon></template>
                            </a-switch>
                          </div>
                        </template>
                        <template #action="slotScope, slotData">
                          <div>
                            <a style="color: #13C2C2" @click="GoToEdit(slotData)">
                              <AppIcon name="edit">
                              </AppIcon>
                              {{ $t('dataModel.modelDetail') }}</a>
                              |
                              <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(slotData.InterfaceUuid,slotData.InterfaceType)">
                                <template #icon><AppIcon style="color: red" name="question-circle-o" >
                                </AppIcon></template>
                                <AppIcon name="delete" theme="twoTone" two-tone-color="#eb2f96">
                                </AppIcon>
                                <a style="color: #eb2f96">
                                  {{ $t('dataModel.delete') }}</a>
                                </a-popconfirm>
                              </div>
                            </template>
                          </a-table>
                        </a-spin>
                        <a-drawer :title="isEdit?$t('ISMDataInterface.editData'):$t('ISMDataInterface.addData')" :width="800" :open="addVisible" :body-style="{paddingBottom:'80px'}" @close="onClose">
                          <a-form ref="__form_ref_PlanForm" :model="PlanForm.model"  layout="vertical">
                            <a-row :gutter="16">
                              <a-col :span="8">
                                <a-form-item :name="'InterfaceName'" :rules="[{required:true,message:$t('ISMDataInterface.InterfaceName'),whitespace:true}]" :label="$t('ISMDataInterface.InterfaceName')">
                                  <a-input v-model:value="PlanForm.model['InterfaceName']" autocomplete="autocomplete" >
                                  </a-input>
                                </a-form-item>
                              </a-col>
                              <a-col :span="8">
                                <a-form-item :name="'InterfaceType'" :rules="[{required:true,message:$t('ISMDataInterface.InterfaceType')}]" :label="$t('ISMDataInterface.InterfaceType')">
                                  <a-select v-model:value="PlanForm.model['InterfaceType']"  @change="changeInterfaceType">
                                    <template :key="index" v-for="(item, index) in supportTypeList">
                                      <a-select-option :value="item.type" >
                                        {{ $t(item.name) }}</a-select-option>
                                      </template>
                                    </a-select>
                                  </a-form-item>
                                </a-col>
                                <a-col :span="8">
                                  <a-form-item :name="'InterfaceDataTemplete'" :rules="[{required:true,message:$t('ISMDataInterface.InterfaceDataTemplete')}]" :label="$t('ISMDataInterface.InterfaceDataTemplete')">
                                    <a-select v-model:value="PlanForm.model['InterfaceDataTemplete']" mode="multiple" >
                                      <template :key="index" v-for="(item, index) in DataTempleteList">
                                        <a-select-option :value="item.TempleteUuid" >
                                          {{ $t(item.TempleteName) }}</a-select-option>
                                        </template>
                                      </a-select>
                                    </a-form-item>
                                  </a-col>
                                </a-row>
                                <template v-if="1==InterfaceType">
                                  <a-row :gutter="16">
                                    <a-col :span="12">
                                      <a-form-item :name="'InterfaceAPIUrl'" :rules="[{required:true,message:$t('ISMDataInterface.InterfaceAPIUrl'),whitespace:true}]" :label="$t('ISMDataInterface.InterfaceAPIUrl')">
                                        <a-input v-model:value="PlanForm.model['InterfaceAPIUrl']" autocomplete="autocomplete" >
                                        </a-input>
                                      </a-form-item>
                                    </a-col>
                                    <a-col :span="12">
                                      <a-form-item :name="'InterfaceDataType'" :rules="[{required:true,message:$t('ISMDataInterface.InterfaceDataType')}]" :label="$t('ISMDataInterface.InterfaceDataType')">
                                        <a-select v-model:value="PlanForm.model['InterfaceDataType']" >
                                          <template :key="index" v-for="(item, index) in supportDataTypeList">
                                            <a-select-option :value="item.type" >
                                              {{ $t(item.name) }}</a-select-option>
                                            </template>
                                          </a-select>
                                        </a-form-item>
                                      </a-col>
                                    </a-row>
                                  </template>
                                  <template v-if="2==InterfaceType">
                                    <a-row :gutter="16">
                                      <a-col :span="8">
                                        <a-form-item :name="'InterfaceAPIPushUrl'" :rules="[{required:true,message:$t('ISMDataInterface.InterfaceAPIUrl'),whitespace:true}]" :label="$t('ISMDataInterface.InterfaceAPIPushUrl')">
                                          <a-input v-model:value="PlanForm.model['InterfaceAPIPushUrl']" autocomplete="autocomplete" >
                                          </a-input>
                                        </a-form-item>
                                      </a-col>
                                      <a-col :span="5">
                                        <a-form-item :name="'InterfaceAPIPushMethod'" :rules="[{required:true,message:$t('ISMDataInterface.InterfaceAPIPushMethod')}]" :label="$t('ISMDataInterface.InterfaceAPIPushMethod')">
                                          <a-select v-model:value="PlanForm.model['InterfaceAPIPushMethod']" >
                                            <template :key="index" v-for="(item, index) in supportMethods">
                                              <a-select-option :value="item.type" >
                                                {{ $t(item.name) }}</a-select-option>
                                              </template>
                                            </a-select>
                                          </a-form-item>
                                        </a-col>
                                        <a-col :span="5">
                                          <a-form-item :name="'InterfaceDataType'" :rules="[{required:true,message:$t('ISMDataInterface.InterfaceDataType')}]" :label="$t('ISMDataInterface.InterfaceDataType')">
                                            <a-select v-model:value="PlanForm.model['InterfaceDataType']" >
                                              <template :key="index" v-for="(item, index) in supportDataTypeList">
                                                <a-select-option :value="item.type" >
                                                  {{ $t(item.name) }}</a-select-option>
                                                </template>
                                              </a-select>
                                            </a-form-item>
                                          </a-col>
                                          <a-col :span="5">
                                            <a-form-item :name="'InterfaceAPIPushInterval'" :rules="[{required:true,message:$t('ISMDataInterface.InterfaceAPIPushInterval')}]" :label="$t('ISMDataInterface.InterfaceAPIPushInterval')">
                                              <a-input v-model:value="PlanForm.model['InterfaceAPIPushInterval']" >
                                              </a-input>
                                            </a-form-item>
                                          </a-col>
                                        </a-row>
                                      </template>
                                      <template v-if="2==InterfaceType">
                                        <a-row :gutter="16">
                                          <a-card :title="$t('ISMDataInterface.InterfaceAPIPushHeader')">
                                            <template #extra><a  @click="addHeader">
                                              {{ $t('ISMDataInterface.InterfaceAPIPushHeaderAdd') }}</a></template>
                                              <template :key="index" v-for="(item, index) in HeaderList">
                                                <div >
                                                  <a-col :span="7">
                                                    <a-form-item :label="$t('ISMDataInterface.InterfaceAPIPushHeaderName')">
                                                      <a-input autocomplete="autocomplete" v-model:value="item.HeaderName">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="7">
                                                    <a-form-item :label="$t('ISMDataInterface.InterfaceAPIPushHeaderValue')">
                                                      <a-input autocomplete="autocomplete" v-model:value="item.HeaderValue">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="7">
                                                    <a-form-item :label="$t('ISMDataInterface.InterfaceAPIPushHeaderDes')">
                                                      <a-input autocomplete="autocomplete" v-model:value="item.HeaderDes">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="3">
                                                    <a-form-item :label="$t('ISMDataInterface.InterfaceAPIPushHeaderOpt')">
                                                      <a-button @click="DelHeader(index)">
                                                        {{ $t('ISMDataInterface.InterfaceAPIPushHeaderDel') }}</a-button>
                                                      </a-form-item>
                                                    </a-col>
                                                  </div>
                                                </template>
                                              </a-card>
                                            </a-row>
                                          </template>
                                          <template v-if="2==InterfaceType">
                                            <a-row style="margin-top: 10px" :gutter="16">
                                              <a-card :title="$t('ISMDataInterface.InterfaceAPIPushCookie')">
                                                <template #extra><a  @click="addCookie">
                                                  {{ $t('ISMDataInterface.InterfaceAPIPushHeaderAdd') }}</a></template>
                                                  <template :key="index" v-for="(item, index) in CookieList">
                                                    <div >
                                                      <a-col :span="7">
                                                        <a-form-item :label="$t('ISMDataInterface.InterfaceAPIPushHeaderName')">
                                                          <a-input autocomplete="autocomplete" v-model:value="item.CookieName">
                                                          </a-input>
                                                        </a-form-item>
                                                      </a-col>
                                                      <a-col :span="7">
                                                        <a-form-item :label="$t('ISMDataInterface.InterfaceAPIPushHeaderValue')">
                                                          <a-input autocomplete="autocomplete" v-model:value="item.CookieValue">
                                                          </a-input>
                                                        </a-form-item>
                                                      </a-col>
                                                      <a-col :span="7">
                                                        <a-form-item :label="$t('ISMDataInterface.InterfaceAPIPushHeaderDes')">
                                                          <a-input autocomplete="autocomplete" v-model:value="item.CookieDes">
                                                          </a-input>
                                                        </a-form-item>
                                                      </a-col>
                                                      <a-col :span="3">
                                                        <a-form-item :label="$t('ISMDataInterface.InterfaceAPIPushHeaderOpt')">
                                                          <a-button @click="DelCookie(index)">
                                                            {{ $t('ISMDataInterface.InterfaceAPIPushHeaderDel') }}</a-button>
                                                          </a-form-item>
                                                        </a-col>
                                                      </div>
                                                    </template>
                                                  </a-card>
                                                </a-row>
                                              </template>
                                              <template v-if="3==InterfaceType">
                                                <a-row :gutter="16">
                                                  <a-col :span="8">
                                                    <a-form-item :name="'InterfaceMqttUrl'" :rules="[{required:true,message:$t('ISMDataInterface.InterfaceMqttUrl'),whitespace:true}]" :label="$t('ISMDataInterface.InterfaceMqttUrl')">
                                                      <a-input v-model:value="PlanForm.model['InterfaceMqttUrl']" autocomplete="autocomplete" >
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="8">
                                                    <a-form-item :name="'InterfaceMqttPort'" :rules="[{required:true,message:$t('ISMDataInterface.InterfaceMqttPort'),whitespace:true}]" :label="$t('ISMDataInterface.InterfaceMqttPort')">
                                                      <a-input v-model:value="PlanForm.model['InterfaceMqttPort']" autocomplete="autocomplete" >
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="8">
                                                    <a-form-item :name="'InterfaceMqttID'" :rules="[{required:true,message:$t('ISMDataInterface.InterfaceMqttID'),whitespace:true}]" :label="$t('ISMDataInterface.InterfaceMqttID')">
                                                      <a-input v-model:value="PlanForm.model['InterfaceMqttID']" autocomplete="autocomplete" >
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="8">
                                                    <a-form-item :name="'InterfaceMqttUser'" :rules="[{required:false,message:$t('ISMDataInterface.InterfaceMqttUser'),whitespace:true}]" :label="$t('ISMDataInterface.InterfaceMqttUser')">
                                                      <a-input v-model:value="PlanForm.model['InterfaceMqttUser']" autocomplete="autocomplete" >
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="8">
                                                    <a-form-item :name="'InterfaceMqttPw'" :rules="[{required:false,message:$t('ISMDataInterface.InterfaceMqttPw'),whitespace:true}]" :label="$t('ISMDataInterface.InterfaceMqttPw')">
                                                      <a-input v-model:value="PlanForm.model['InterfaceMqttPw']" autocomplete="autocomplete" >
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="8">
                                                    <a-form-item :name="'InterfaceAPIPushInterval'" :rules="[{required:true,message:$t('ISMDataInterface.InterfaceAPIPushInterval')}]" :label="$t('ISMDataInterface.InterfaceAPIPushInterval')">
                                                      <a-input v-model:value="PlanForm.model['InterfaceAPIPushInterval']" >
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                </a-row>
                                              </template>
                                              <template v-if="3==InterfaceType">
                                                <a-row :gutter="16">
                                                  <a-col :span="24">
                                                    <a-form-item :name="'InterfaceMqttSub'" :rules="[{required:true,message:$t('ISMDataInterface.InterfaceMqttSub'),whitespace:true}]" :label="$t('ISMDataInterface.InterfaceMqttSub')" :tooltip="$t('ISMDataInterface.InterfaceMqttSubTips')">
                                                      <a-input v-model:value="PlanForm.model['InterfaceMqttSub']" autocomplete="autocomplete" >
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                </a-row>
                                              </template>
                                              <template v-if="4==InterfaceType">
                                                <a-row :gutter="16">
                                                  <a-col :span="8">
                                                    <a-form-item :name="'InterfaceIEC104Port'" :rules="[{required:true,message:$t('ISMDataInterface.InterfaceIEC104Port'),whitespace:true}]" :label="$t('ISMDataInterface.InterfaceIEC104Port')">
                                                      <a-input v-model:value="PlanForm.model['InterfaceIEC104Port']" autocomplete="autocomplete" >
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="8">
                                                    <a-form-item :name="'InterfaceIEC104Addr'" :rules="[{required:true,message:$t('ISMDataInterface.InterfaceIEC104Addr'),whitespace:true}]" :label="$t('ISMDataInterface.InterfaceIEC104Addr')">
                                                      <a-input v-model:value="PlanForm.model['InterfaceIEC104Addr']" autocomplete="autocomplete" >
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                </a-row>
                                              </template>
                                              <template v-if="5==InterfaceType">
                                                <a-row :gutter="16">
                                                  <a-col :span="8">
                                                    <a-form-item :name="'InterfaceModbusTcpPort'" :rules="[{required:true,message:$t('ISMDataInterface.InterfaceModbusTcpPort'),whitespace:true}]" :label="$t('ISMDataInterface.InterfaceModbusTcpPort')">
                                                      <a-input v-model:value="PlanForm.model['InterfaceModbusTcpPort']" autocomplete="autocomplete" >
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="8">
                                                    <a-form-item :name="'InterfaceModbusTcpAddr'" :rules="[{required:true,message:$t('ISMDataInterface.InterfaceModbusTcpAddr'),whitespace:true}]" :label="$t('ISMDataInterface.InterfaceModbusTcpAddr')">
                                                      <a-input v-model:value="PlanForm.model['InterfaceModbusTcpAddr']" autocomplete="autocomplete" >
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                </a-row>
                                              </template>
                                              <template v-if="6==InterfaceType">
                                                <a-row :gutter="24">
                                                  <a-col :span="8">
                                                    <a-form-item :name="'InterfaceModbusTcpAddr'" :rules="[{required:true,message:$t('ISMDataInterface.InterfaceModbusTcpAddr'),whitespace:true}]" :label="$t('ISMDataInterface.InterfaceModbusTcpAddr')">
                                                      <a-input v-model:value="PlanForm.model['InterfaceModbusTcpAddr']" autocomplete="autocomplete" >
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="8">
                                                    <a-form-item :name="'SerialPort'" :rules="[{required:true,message:$t('dataModel.modbusModel.SerialConnection'),whitespace:true}]" :label="$t('dataModel.modbusModel.SerialConnection')">
                                                      <a-select v-model:value="PlanForm.model['SerialPort']" >
                                                        <template :key="item" v-for="item in COMList">
                                                          <a-select-option :value="item" >
                                                            {{ item }}</a-select-option>
                                                          </template>
                                                        </a-select>
                                                      </a-form-item>
                                                    </a-col>
                                                    <a-col :span="8">
                                                      <a-form-item :name="'SerialPortBaud'" :rules="[{required:true,message:$t('dataModel.modbusModel.SerialBaud'),whitespace:true}]" :label="$t('dataModel.modbusModel.SerialBaud')">
                                                        <a-select v-model:value="PlanForm.model['SerialPortBaud']" >
                                                          <template :key="item" v-for="item in BaudList">
                                                            <a-select-option :value="item" >
                                                              {{ item }}</a-select-option>
                                                            </template>
                                                          </a-select>
                                                        </a-form-item>
                                                      </a-col>
                                                      <a-col :span="8">
                                                        <a-form-item :name="'SerialPortDataBit'" :rules="[{required:true,message:$t('dataModel.modbusModel.SerialPortDataBit'),whitespace:true}]" :label="$t('dataModel.modbusModel.SerialPortDataBit')">
                                                          <a-select v-model:value="PlanForm.model['SerialPortDataBit']" >
                                                            <template :key="item" v-for="item in SerialDataBitList">
                                                              <a-select-option :value="item" >
                                                                {{ item }}</a-select-option>
                                                              </template>
                                                            </a-select>
                                                          </a-form-item>
                                                        </a-col>
                                                        <a-col :span="8">
                                                          <a-form-item :name="'SerialPortVerifyBit'" :rules="[{required:true,message:$t('dataModel.modbusModel.SerialPortVerifyBit'),whitespace:true}]" :label="$t('dataModel.modbusModel.SerialPortVerifyBit')">
                                                            <a-select v-model:value="PlanForm.model['SerialPortVerifyBit']" >
                                                              <template :key="item" v-for="item in SerialVerifyList">
                                                                <a-select-option :value="item" >
                                                                  {{ item }}</a-select-option>
                                                                </template>
                                                              </a-select>
                                                            </a-form-item>
                                                          </a-col>
                                                          <a-col :span="8">
                                                            <a-form-item :name="'SerialPortStopBit'" :rules="[{required:true,message:$t('dataModel.modbusModel.SerialPortStopBit'),whitespace:true}]" :label="$t('dataModel.modbusModel.SerialPortStopBit')">
                                                              <a-select v-model:value="PlanForm.model['SerialPortStopBit']" >
                                                                <template :key="item" v-for="item in SerialStopBitList">
                                                                  <a-select-option :value="item" >
                                                                    {{ item }}</a-select-option>
                                                                  </template>
                                                                </a-select>
                                                              </a-form-item>
                                                            </a-col>
                                                            <a-col :span="8">
                                                              <a-form-item :name="'SerialPortFlow'" :rules="[{required:true,message:$t('dataModel.modbusModel.SerialPortFlow'),whitespace:true}]" :label="$t('dataModel.modbusModel.SerialPortFlow')">
                                                                <a-select v-model:value="PlanForm.model['SerialPortFlow']" >
                                                                  <template :key="item" v-for="item in SerialFlowList">
                                                                    <a-select-option :value="item" >
                                                                      {{ item }}</a-select-option>
                                                                    </template>
                                                                  </a-select>
                                                                </a-form-item>
                                                              </a-col>
                                                            </a-row>
                                                          </template>
                                                        </a-form>
                                                        <div :style="{position:'absolute',right:0,bottom:0,width:'100%',borderTop:'1px solid #e9e9e9',padding:'10px 16px',background:'#fff',textAlign:'right',zIndex:1}">
                                                          <template v-if="!(isEdit)">
                                                            <a-button :style="{marginRight:'8px'}" type="primary" @click="AddScript()">
                                                              {{ $t('TaskPlan.TaskAdd') }}</a-button>
                                                            </template>
                                                            <template v-if="isEdit">
                                                              <a-button :style="{marginRight:'8px'}" type="primary" @click="EditScript()">
                                                                {{ $t('TaskPlan.TaskEdit') }}</a-button>
                                                              </template>
                                                              <a-button @click="onClose">
                                                                {{ $t('device.CancelButton') }}</a-button>
                                                              </div>
                                                            </a-drawer>
                                                          </a-card>

</template>

<script setup lang="ts">
import { useProtocolDataInterfaceLogic } from "@/composables/legacy/protocol/DataInterfaceLogic";
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import * as modbusApi from "@/api/services/ModbusApi";
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import * as dateFormat from "@/utils/modules/DateFormat";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/ViewApi";
import * as dataTemplateApi from "@/api/services/DataTemplateApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "DataInterface" });
const __emitDecl = defineEmits([]);
const { __getPath, resolveValue, aResult, resolveValueSecondary, aResultSecondary, resolveValueTertiary, aResultTertiary, resolveValueQuaternary, aResultQuaternary, __route, __router, __t, __te, __locale, __vuex, __form_ref_PlanForm, __form_ref_editForm, PlanForm, editForm, COMList, InterfaceType, InterfaceStatus, DataTempleteList, BaudList, SerialDataBitList, SerialStopBitList, SerialFlowList, SerialVerifyList, InterfaceApiServer, supportTypeList, supportDataTypeList, supportMethods, pagination, HeaderList, CookieList, ScriptType, isCharge, CodeContent, isEdit, messageShowLoad, advanced, refIconLoading, columns, dataSource, addVisible, error, editUuid, editVisible, textAreValue, componentContext, fieldValue, getCommList, onChangeStatus, addHeader, DelHeader, addCookie, DelCookie, GetTempleteList, changeInterfaceType, onClose, GetInterfaceList, AddScript, EditScript, GoToEdit, refresh, deleteRecord, formatDate, __state, __refsList, __refs, __i18nProxy, sfcVm } = useProtocolDataInterfaceLogic(__emitDecl);
defineExpose(sfcVm);
</script>
<style src="@/styles/views/protocol/DataInterface.css"></style>
