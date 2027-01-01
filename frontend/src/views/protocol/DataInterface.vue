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
                                                    <a-form-item :name="'InterfaceMqttSub'" :rules="[{required:true,message:$t('ISMDataInterface.InterfaceMqttSub'),whitespace:true}]">
                                                      <template #label><span >
                                                        {{ $t('ISMDataInterface.InterfaceMqttSub') }}
                                                        <a-tooltip :title="$t('ISMDataInterface.InterfaceMqttSubTips')">
                                                          <AppIcon name="question-circle-o">
                                                          </AppIcon>
                                                        </a-tooltip>
                                                      </span></template>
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
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createVuexCompatible as __createVuexCompatible } from "@/stores/vuex-compat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import * as modbusApi from "@/api/services/ModbusApi";
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import * as dateFormat from "@/utils/modules/DateFormat";
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
import * as dataTemplateApi from "@/api/services/DataTemplateApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "DataInterface" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
function resolveValue(itemValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResult.apply(__vm, arguments as DynamicValue);
}
var aResult: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueQuinary(currentValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
    for (;;) switch (prevValue.prev = prevValue.next) {
      case 0:
        return prevValue.abrupt("return", request.request(routes.ADDINTERFACEDATA, request.httpMethods.POST, currentValue));
      case 1:
      case "end":
        return prevValue.stop();
    }
  }, resolveValueQuinary);
}));
function resolveValueSecondary(fieldValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultSecondary.apply(__vm, arguments as DynamicValue);
}
var aResultSecondary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueSenary(entryValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (iteratorState?: DynamicValue) {
    for (;;) switch (iteratorState.prev = iteratorState.next) {
      case 0:
        return iteratorState.abrupt("return", request.request(routes.DELINTERFACEDATA, request.httpMethods.POST, entryValue));
      case 1:
      case "end":
        return iteratorState.stop();
    }
  }, resolveValueSenary);
}));
function resolveValueTertiary(dataValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultTertiary.apply(__vm, arguments as DynamicValue);
}
var aResultTertiary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueSeptenary(optionValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (iteratorStateSecondary?: DynamicValue) {
    for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
      case 0:
        return iteratorStateSecondary.abrupt("return", request.request(routes.EDITINTERFACEDATA, request.httpMethods.POST, optionValue));
      case 1:
      case "end":
        return iteratorStateSecondary.stop();
    }
  }, resolveValueSeptenary);
}));
function resolveValueQuaternary(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultQuaternary.apply(__vm, arguments as DynamicValue);
}
var aResultQuaternary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueOctonary() {
  return getAsyncRuntime().wrap(function (iteratorStateTertiary?: DynamicValue) {
    for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
      case 0:
        return iteratorStateTertiary.abrupt("return", request.request(routes.INTERFACEDATALIST, request.httpMethods.POST));
      case 1:
      case "end":
        return iteratorStateTertiary.stop();
    }
  }, resolveValueOctonary);
}));
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createVuexCompatible();
const __form_ref_PlanForm = __ref(null);
const __form_ref_editForm = __ref(null);
const PlanForm = __createLegacyForm({ formRef: __form_ref_PlanForm }) as unknown as Record<string, DynamicValue>;
const editForm = __createLegacyForm({ formRef: __form_ref_editForm }) as unknown as Record<string, DynamicValue>;
const COMList = __ref(undefined);
const InterfaceType = __ref(undefined);
const InterfaceStatus = __ref(undefined);
const DataTempleteList = __ref(undefined);
const BaudList = __ref(undefined);
const SerialDataBitList = __ref(undefined);
const SerialStopBitList = __ref(undefined);
const SerialFlowList = __ref(undefined);
const SerialVerifyList = __ref(undefined);
const InterfaceApiServer = __ref(undefined);
const supportTypeList = __ref(undefined);
const supportDataTypeList = __ref(undefined);
const supportMethods = __ref(undefined);
const pagination = __ref(undefined);
const HeaderList = __ref(undefined);
const CookieList = __ref(undefined);
const ScriptType = __ref(undefined);
const isCharge = __ref(undefined);
const CodeContent = __ref(undefined);
const isEdit = __ref(undefined);
const messageShowLoad = __ref(undefined);
const advanced = __ref(undefined);
const refIconLoading = __ref(undefined);
const columns = __ref(undefined);
const dataSource = __ref(undefined);
const addVisible = __ref(undefined);
const error = __ref(undefined);
const editUuid = __ref(undefined);
const editVisible = __ref(undefined);
const textAreValue = __ref(undefined);
const componentContext = __ref(undefined);
const fieldValue = __ref(undefined);
function getCommList() {
  var componentInstance = __vm;
  componentInstance.messageShowLoad = true;
  __nextTick(function () {
    componentInstance.PlanForm.setFieldsValue({
      SerialPort: componentInstance.COMList[0],
      SerialPortBaud: "9600",
      SerialPortDataBit: "8",
      SerialPortVerifyBit: "None",
      SerialPortStopBit: "1",
      SerialPortFlow: "None"
    });
  });
  modbusApi.comlist().then(function (response?: DynamicValue) {
    componentInstance.COMList = response.data;
    componentInstance.PlanForm.setFieldsValue({
      SerialPort: componentInstance.COMList[0],
      SerialPortBaud: "9600",
      SerialPortDataBit: "8",
      SerialPortVerifyBit: "None",
      SerialPortStopBit: "1",
      SerialPortFlow: "None"
    });
    componentInstance.messageShowLoad = false;
  });
}
function onChangeStatus(resultValue, interfaceStatusValue) {
  var componentInstanceSecondary = __vm;
  interfaceStatusValue.InterfaceStatus = resultValue ? 1 : 0;
  resolveValueTertiary({
    uuid: interfaceStatusValue.InterfaceUuid,
    data: interfaceStatusValue
  }).then(function (responseSecondary?: DynamicValue) {
    responseSecondary.data.code == 200 ? (componentInstanceSecondary.GetInterfaceList(), __message.success(componentInstanceSecondary.$t("dataModel.static.EditSuccess"), 3)) : __message.error(componentInstanceSecondary.$t("dataModel.static.EditFailed"), 3);
  });
}
function addHeader() {
  __vm.HeaderList.push({
    HeaderName: "",
    HeaderValue: "",
    HeaderDes: ""
  });
}
function DelHeader(selectedValue) {
  __vm.HeaderList.splice(selectedValue, 1);
}
function addCookie() {
  __vm.CookieList.push({
    CookieName: "",
    CookieValue: "",
    CookieDes: ""
  });
}
function DelCookie(cellValue) {
  __vm.CookieList.splice(cellValue, 1);
}
function GetTempleteList() {
  var componentInstanceTertiary = __vm;
  __vm.DataTempleteList = [];
  dataTemplateApi.getSystemDataTemplete().then(function (responseTertiary?: DynamicValue) {
    responseTertiary.data.code == 200 ? componentInstanceTertiary.DataTempleteList = responseTertiary.data.list : responseTertiary.data.code == 2001 ? __message.error(componentInstanceTertiary.$t("displayModel.ModelExist"), 3) : responseTertiary.data.code == 2003 && __message.error(componentInstanceTertiary.$t("displayModel.AddModelFailed"), 3);
  });
}
function changeInterfaceType(rowValue) {
  __vm.InterfaceType = rowValue;
  __vm.InterfaceType == 6 && __vm.getCommList();
}
function onClose() {
  __vm.addVisible = false;
}
function GetInterfaceList() {
  var componentInstanceQuaternary = __vm;
  __vm.dataSource = [];
  resolveValueQuaternary().then(function (responseQuaternary?: DynamicValue) {
    componentInstanceQuaternary.refIconLoading = false;
    responseQuaternary.data.code == 200 ? (componentInstanceQuaternary.dataSource = responseQuaternary.data.list, componentInstanceQuaternary.addVisible = false) : responseQuaternary.data.code == 2001 ? __message.error(componentInstanceQuaternary.$t("displayModel.ModelExist"), 3) : responseQuaternary.data.code == 2003 && __message.error(componentInstanceQuaternary.$t("displayModel.AddModelFailed"), 3);
  });
}
function AddScript() {
  var componentInstanceQuinary = __vm;
  __vm.PlanForm.validateFields(function (payloadValue?: DynamicValue) {
    if (!payloadValue) {
      var getFieldValueValue = componentInstanceQuinary.PlanForm.getFieldValue("InterfaceDataTemplete"),
        interfaceNameRecord: Record<string, DynamicValue> = {
          InterfaceName: componentInstanceQuinary.PlanForm.getFieldValue("InterfaceName"),
          InterfaceType: componentInstanceQuinary.InterfaceType,
          InterfaceStatus: 1,
          InterfaceDataUuid: getFieldValueValue.join(",")
        };
      if (componentInstanceQuinary.InterfaceType == 1) interfaceNameRecord.InterfaceContent = JSON.stringify({
        url: componentInstanceQuinary.PlanForm.getFieldValue("InterfaceAPIUrl"),
        type: componentInstanceQuinary.PlanForm.getFieldValue("InterfaceDataType")
      });else {
        if (componentInstanceQuinary.InterfaceType == 2) interfaceNameRecord.InterfaceContent = JSON.stringify({
          url: componentInstanceQuinary.PlanForm.getFieldValue("InterfaceAPIPushUrl"),
          type: componentInstanceQuinary.PlanForm.getFieldValue("InterfaceDataType"),
          method: parseInt(componentInstanceQuinary.PlanForm.getFieldValue("InterfaceAPIPushMethod")),
          interval: parseInt(componentInstanceQuinary.PlanForm.getFieldValue("InterfaceAPIPushInterval")),
          header: componentInstanceQuinary.HeaderList,
          cookie: componentInstanceQuinary.CookieList
        });else {
          if (componentInstanceQuinary.InterfaceType == 3) interfaceNameRecord.InterfaceContent = JSON.stringify({
            host: componentInstanceQuinary.PlanForm.getFieldValue("InterfaceMqttUrl"),
            port: componentInstanceQuinary.PlanForm.getFieldValue("InterfaceMqttPort"),
            id: componentInstanceQuinary.PlanForm.getFieldValue("InterfaceMqttID"),
            user: componentInstanceQuinary.PlanForm.getFieldValue("InterfaceMqttUser"),
            password: componentInstanceQuinary.PlanForm.getFieldValue("InterfaceMqttPw"),
            interval: parseInt(componentInstanceQuinary.PlanForm.getFieldValue("InterfaceAPIPushInterval")),
            subject: componentInstanceQuinary.PlanForm.getFieldValue("InterfaceMqttSub")
          });else {
            if (componentInstanceQuinary.InterfaceType == 4) interfaceNameRecord.InterfaceContent = JSON.stringify({
              addr: parseInt(componentInstanceQuinary.PlanForm.getFieldValue("InterfaceIEC104Addr")),
              port: parseInt(componentInstanceQuinary.PlanForm.getFieldValue("InterfaceIEC104Port"))
            });else {
              if (componentInstanceQuinary.InterfaceType == 5) interfaceNameRecord.InterfaceContent = JSON.stringify({
                addr: parseInt(componentInstanceQuinary.PlanForm.getFieldValue("InterfaceModbusTcpAddr")),
                port: parseInt(componentInstanceQuinary.PlanForm.getFieldValue("InterfaceModbusTcpPort"))
              });else {
                if (componentInstanceQuinary.InterfaceType != 6) return;
                interfaceNameRecord.InterfaceContent = JSON.stringify({
                  addr: parseInt(componentInstanceQuinary.PlanForm.getFieldValue("InterfaceModbusTcpAddr")),
                  SerialPort: componentInstanceQuinary.PlanForm.getFieldValue("SerialPort"),
                  SerialPortBaud: parseInt(componentInstanceQuinary.PlanForm.getFieldValue("SerialPortBaud")),
                  SerialPortDataBit: parseInt(componentInstanceQuinary.PlanForm.getFieldValue("SerialPortDataBit")),
                  SerialPortVerifyBit: componentInstanceQuinary.PlanForm.getFieldValue("SerialPortVerifyBit"),
                  SerialPortStopBit: componentInstanceQuinary.PlanForm.getFieldValue("SerialPortStopBit"),
                  SerialPortFlow: componentInstanceQuinary.PlanForm.getFieldValue("SerialPortFlow")
                });
              }
            }
          }
        }
      }
      resolveValue(interfaceNameRecord).then(function (responseQuinary?: DynamicValue) {
        responseQuinary.data.code == 2002 ? (componentInstanceQuinary.GetInterfaceList(), componentInstanceQuinary.addVisible = false, __message.success(componentInstanceQuinary.$t("ISMDataTemplete.AddSuccess"), 3)) : __message.error(componentInstanceQuinary.$t("ISMDataTemplete.AddFailed"), 3);
      });
    }
  });
}
function EditScript() {
  var componentInstanceSenary = __vm;
  __vm.PlanForm.validateFields(function (fieldValueSecondary?: DynamicValue) {
    if (!fieldValueSecondary) {
      var getFieldValueValueSecondary = componentInstanceSenary.PlanForm.getFieldValue("InterfaceDataTemplete"),
        uuidRecord: Record<string, DynamicValue> = {
          uuid: componentInstanceSenary.EditUUid,
          data: {
            InterfaceName: componentInstanceSenary.PlanForm.getFieldValue("InterfaceName"),
            InterfaceType: componentInstanceSenary.InterfaceType,
            InterfaceStatus: componentInstanceSenary.InterfaceStatus,
            InterfaceDataUuid: getFieldValueValueSecondary.join(",")
          }
        };
      componentInstanceSenary.InterfaceType == 1 ? uuidRecord.data.InterfaceContent = JSON.stringify({
        url: componentInstanceSenary.PlanForm.getFieldValue("InterfaceAPIUrl"),
        type: componentInstanceSenary.PlanForm.getFieldValue("InterfaceDataType")
      }) : componentInstanceSenary.InterfaceType == 2 ? uuidRecord.data.InterfaceContent = JSON.stringify({
        url: componentInstanceSenary.PlanForm.getFieldValue("InterfaceAPIPushUrl"),
        type: componentInstanceSenary.PlanForm.getFieldValue("InterfaceDataType"),
        method: parseInt(componentInstanceSenary.PlanForm.getFieldValue("InterfaceAPIPushMethod")),
        interval: parseInt(componentInstanceSenary.PlanForm.getFieldValue("InterfaceAPIPushInterval")),
        header: componentInstanceSenary.HeaderList,
        cookie: componentInstanceSenary.CookieList
      }) : componentInstanceSenary.InterfaceType == 3 ? uuidRecord.data.InterfaceContent = JSON.stringify({
        host: componentInstanceSenary.PlanForm.getFieldValue("InterfaceMqttUrl"),
        port: componentInstanceSenary.PlanForm.getFieldValue("InterfaceMqttPort"),
        id: componentInstanceSenary.PlanForm.getFieldValue("InterfaceMqttID"),
        user: componentInstanceSenary.PlanForm.getFieldValue("InterfaceMqttUser"),
        password: componentInstanceSenary.PlanForm.getFieldValue("InterfaceMqttPw"),
        interval: parseInt(componentInstanceSenary.PlanForm.getFieldValue("InterfaceAPIPushInterval")),
        subject: componentInstanceSenary.PlanForm.getFieldValue("InterfaceMqttSub")
      }) : componentInstanceSenary.InterfaceType == 4 ? uuidRecord.data.InterfaceContent = JSON.stringify({
        addr: parseInt(componentInstanceSenary.PlanForm.getFieldValue("InterfaceIEC104Addr")),
        port: parseInt(componentInstanceSenary.PlanForm.getFieldValue("InterfaceIEC104Port"))
      }) : componentInstanceSenary.InterfaceType == 5 ? uuidRecord.data.InterfaceContent = JSON.stringify({
        addr: parseInt(componentInstanceSenary.PlanForm.getFieldValue("InterfaceModbusTcpAddr")),
        port: parseInt(componentInstanceSenary.PlanForm.getFieldValue("InterfaceModbusTcpPort"))
      }) : componentInstanceSenary.InterfaceType == 6 && (componentInstanceSenary.getCommList(), uuidRecord.data.InterfaceContent = JSON.stringify({
        addr: parseInt(componentInstanceSenary.PlanForm.getFieldValue("InterfaceModbusTcpAddr")),
        SerialPort: componentInstanceSenary.PlanForm.getFieldValue("SerialPort"),
        SerialPortBaud: parseInt(componentInstanceSenary.PlanForm.getFieldValue("SerialPortBaud")),
        SerialPortDataBit: parseInt(componentInstanceSenary.PlanForm.getFieldValue("SerialPortDataBit")),
        SerialPortVerifyBit: componentInstanceSenary.PlanForm.getFieldValue("SerialPortVerifyBit"),
        SerialPortStopBit: componentInstanceSenary.PlanForm.getFieldValue("SerialPortStopBit"),
        SerialPortFlow: componentInstanceSenary.PlanForm.getFieldValue("SerialPortFlow")
      }));
      resolveValueTertiary(uuidRecord).then(function (responseSenary?: DynamicValue) {
        responseSenary.data.code == 200 ? (componentInstanceSenary.GetInterfaceList(), componentInstanceSenary.addVisible = false, __message.success(componentInstanceSenary.$t("ISMDataTemplete.EditSuccess"), 3)) : __message.error(componentInstanceSenary.$t("ISMDataTemplete.EditFailed"), 3);
      });
    }
  });
}
function GoToEdit(interfaceTypeValue) {
  var componentInstanceSeptenary = __vm;
  componentInstanceSeptenary.isCharge = false;
  __vm.isEdit = true;
  __vm.addVisible = true;
  componentInstanceSeptenary.InterfaceType = interfaceTypeValue.InterfaceType;
  componentInstanceSeptenary.EditUUid = interfaceTypeValue.InterfaceUuid;
  componentInstanceSeptenary.InterfaceStatus = interfaceTypeValue.InterfaceStatus;
  setTimeout(function () {
    componentInstanceSeptenary.isCharge = true;
    var derivedList = interfaceTypeValue.InterfaceDataUuid.split(",");
    if (componentInstanceSeptenary.PlanForm.setFieldsValue({
      InterfaceName: interfaceTypeValue.InterfaceName,
      InterfaceType: componentInstanceSeptenary.InterfaceType,
      InterfaceDataTemplete: derivedList
    }), componentInstanceSeptenary.InterfaceType == 1) try {
      var parsedData = JSON.parse(interfaceTypeValue.InterfaceContent);
      componentInstanceSeptenary.PlanForm.setFieldsValue({
        InterfaceAPIUrl: parsedData.url,
        InterfaceDataType: parsedData.type
      });
    } catch (localValue: DynamicValue) {
      componentInstanceSeptenary.PlanForm.setFieldsValue({
        InterfaceAPIUrl: "",
        InterfaceDataType: ""
      });
    } else {
      if (componentInstanceSeptenary.InterfaceType == 2) try {
        var parsedDataSecondary = JSON.parse(interfaceTypeValue.InterfaceContent);
        componentInstanceSeptenary.PlanForm.setFieldsValue({
          InterfaceAPIPushUrl: parsedDataSecondary.url,
          InterfaceDataType: parsedDataSecondary.type,
          InterfaceAPIPushMethod: parsedDataSecondary.method,
          InterfaceAPIPushInterval: parsedDataSecondary.interval
        });
        componentInstanceSeptenary.HeaderList = parsedDataSecondary.header;
        componentInstanceSeptenary.CookieList = parsedDataSecondary.cookie;
      } catch (currentValueSecondary: DynamicValue) {
        componentInstanceSeptenary.HeaderList = [];
        componentInstanceSeptenary.CookieList = [];
        componentInstanceSeptenary.PlanForm.setFieldsValue({
          InterfaceAPIUrl: "",
          InterfaceDataType: "",
          InterfaceAPIPushMethod: "",
          InterfaceAPIPushInterval: 0
        });
      } else {
        if (componentInstanceSeptenary.InterfaceType == 3) try {
          var parsedDataTertiary = JSON.parse(interfaceTypeValue.InterfaceContent);
          componentInstanceSeptenary.PlanForm.setFieldsValue({
            InterfaceMqttUrl: parsedDataTertiary.host,
            InterfaceMqttPort: parsedDataTertiary.port,
            InterfaceMqttID: parsedDataTertiary.id,
            InterfaceMqttUser: parsedDataTertiary.user,
            InterfaceMqttPw: parsedDataTertiary.password,
            InterfaceAPIPushInterval: parsedDataTertiary.interval,
            InterfaceMqttSub: parsedDataTertiary.subject
          });
        } catch (currentValueTertiary: DynamicValue) {
          componentInstanceSeptenary.HeaderList = [];
          componentInstanceSeptenary.CookieList = [];
          componentInstanceSeptenary.PlanForm.setFieldsValue({
            InterfaceMqttUrl: "",
            InterfaceMqttPort: "",
            InterfaceMqttID: "",
            InterfaceMqttUser: "",
            InterfaceMqttPw: "",
            InterfaceAPIPushInterval: 1000,
            InterfaceMqttSub: ""
          });
        } else {
          if (componentInstanceSeptenary.InterfaceType == 4) try {
            var parsedDataQuaternary = JSON.parse(interfaceTypeValue.InterfaceContent);
            componentInstanceSeptenary.PlanForm.setFieldsValue({
              InterfaceIEC104Addr: parsedDataQuaternary.addr.toString(),
              InterfaceIEC104Port: parsedDataQuaternary.port.toString()
            });
          } catch (currentValueQuaternary: DynamicValue) {} else {
            if (componentInstanceSeptenary.InterfaceType == 5) try {
              var parsedDataQuinary = JSON.parse(interfaceTypeValue.InterfaceContent);
              componentInstanceSeptenary.PlanForm.setFieldsValue({
                InterfaceModbusTcpAddr: parsedDataQuinary.addr.toString(),
                InterfaceModbusTcpPort: parsedDataQuinary.port.toString()
              });
            } catch (currentValueQuinary: DynamicValue) {} else {
              if (componentInstanceSeptenary.InterfaceType == 6) try {
                var parsedDataSenary = JSON.parse(interfaceTypeValue.InterfaceContent);
                componentInstanceSeptenary.PlanForm.setFieldsValue({
                  InterfaceModbusTcpAddr: parsedDataSenary.addr.toString(),
                  SerialPort: parsedDataSenary.SerialPort,
                  SerialPortBaud: parsedDataSenary.SerialPortBaud.toString(),
                  SerialPortDataBit: parsedDataSenary.SerialPortDataBit.toString(),
                  SerialPortVerifyBit: parsedDataSenary.SerialPortVerifyBit,
                  SerialPortStopBit: parsedDataSenary.SerialPortStopBit,
                  SerialPortFlow: parsedDataSenary.SerialPortFlow
                });
              } catch (currentValueSenary: DynamicValue) {}
            }
          }
        }
      }
    }
  }, 200);
}
function refresh() {
  __vm.refIconLoading = true;
  __vm.GetInterfaceList();
}
function deleteRecord(fieldValueTertiary, fieldValueQuaternary) {
  var componentInstanceOctonary = __vm;
  resolveValueSecondary({
    InterfaceUuid: fieldValueTertiary,
    InterfaceType: fieldValueQuaternary
  }).then(function (responseSeptenary?: DynamicValue) {
    responseSeptenary.data.code == 200 ? (componentInstanceOctonary.GetInterfaceList(), componentInstanceOctonary.addVisible = false, __message.success(componentInstanceOctonary.$t("ISMDataTemplete.DelSuccess"), 3)) : __message.error(componentInstanceOctonary.$t("ISMDataTemplete.DelFailed"), 3);
  });
}
function formatDate(inputValue) {
  return dateFormat.formatDateTimeValue(inputValue, "yyyy-MM-dd hh:mm:ss");
}
const __state: Record<string, DynamicValue> = {
  get COMList() {return COMList.value;},
  set COMList(v: DynamicValue) {COMList.value = v;},
  get InterfaceType() {return InterfaceType.value;},
  set InterfaceType(v: DynamicValue) {InterfaceType.value = v;},
  get InterfaceStatus() {return InterfaceStatus.value;},
  set InterfaceStatus(v: DynamicValue) {InterfaceStatus.value = v;},
  get DataTempleteList() {return DataTempleteList.value;},
  set DataTempleteList(v: DynamicValue) {DataTempleteList.value = v;},
  get BaudList() {return BaudList.value;},
  set BaudList(v: DynamicValue) {BaudList.value = v;},
  get SerialDataBitList() {return SerialDataBitList.value;},
  set SerialDataBitList(v: DynamicValue) {SerialDataBitList.value = v;},
  get SerialStopBitList() {return SerialStopBitList.value;},
  set SerialStopBitList(v: DynamicValue) {SerialStopBitList.value = v;},
  get SerialFlowList() {return SerialFlowList.value;},
  set SerialFlowList(v: DynamicValue) {SerialFlowList.value = v;},
  get SerialVerifyList() {return SerialVerifyList.value;},
  set SerialVerifyList(v: DynamicValue) {SerialVerifyList.value = v;},
  get InterfaceApiServer() {return InterfaceApiServer.value;},
  set InterfaceApiServer(v: DynamicValue) {InterfaceApiServer.value = v;},
  get supportTypeList() {return supportTypeList.value;},
  set supportTypeList(v: DynamicValue) {supportTypeList.value = v;},
  get supportDataTypeList() {return supportDataTypeList.value;},
  set supportDataTypeList(v: DynamicValue) {supportDataTypeList.value = v;},
  get supportMethods() {return supportMethods.value;},
  set supportMethods(v: DynamicValue) {supportMethods.value = v;},
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
  get HeaderList() {return HeaderList.value;},
  set HeaderList(v: DynamicValue) {HeaderList.value = v;},
  get CookieList() {return CookieList.value;},
  set CookieList(v: DynamicValue) {CookieList.value = v;},
  get ScriptType() {return ScriptType.value;},
  set ScriptType(v: DynamicValue) {ScriptType.value = v;},
  get isCharge() {return isCharge.value;},
  set isCharge(v: DynamicValue) {isCharge.value = v;},
  get CodeContent() {return CodeContent.value;},
  set CodeContent(v: DynamicValue) {CodeContent.value = v;},
  get isEdit() {return isEdit.value;},
  set isEdit(v: DynamicValue) {isEdit.value = v;},
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get advanced() {return advanced.value;},
  set advanced(v: DynamicValue) {advanced.value = v;},
  get refIconLoading() {return refIconLoading.value;},
  set refIconLoading(v: DynamicValue) {refIconLoading.value = v;},
  get columns() {return columns.value;},
  set columns(v: DynamicValue) {columns.value = v;},
  get dataSource() {return dataSource.value;},
  set dataSource(v: DynamicValue) {dataSource.value = v;},
  get addVisible() {return addVisible.value;},
  set addVisible(v: DynamicValue) {addVisible.value = v;},
  get error() {return error.value;},
  set error(v: DynamicValue) {error.value = v;},
  get editUuid() {return editUuid.value;},
  set editUuid(v: DynamicValue) {editUuid.value = v;},
  get editVisible() {return editVisible.value;},
  set editVisible(v: DynamicValue) {editVisible.value = v;},
  get textAreValue() {return textAreValue.value;},
  set textAreValue(v: DynamicValue) {textAreValue.value = v;},
  get componentContext() {return componentContext.value;},
  set componentContext(v: DynamicValue) {componentContext.value = v;},
  get fieldValue() {return fieldValue.value;},
  set fieldValue(v: DynamicValue) {fieldValue.value = v;},
  get PlanForm() {return PlanForm;},
  get editForm() {return editForm;},
  getCommList: getCommList,
  onChangeStatus: onChangeStatus,
  addHeader: addHeader,
  DelHeader: DelHeader,
  addCookie: addCookie,
  DelCookie: DelCookie,
  GetTempleteList: GetTempleteList,
  changeInterfaceType: changeInterfaceType,
  onClose: onClose,
  GetInterfaceList: GetInterfaceList,
  AddScript: AddScript,
  EditScript: EditScript,
  GoToEdit: GoToEdit,
  refresh: refresh,
  deleteRecord: deleteRecord,
  formatDate: formatDate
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
COMList.value = [];
InterfaceType.value = 1;
InterfaceStatus.value = 1;
DataTempleteList.value = [];
BaudList.value = ["1200", "2400", "4800", "9600", "19200", "38400", "115200"];
SerialDataBitList.value = ["5", "6", "7", "8"];
SerialStopBitList.value = ["1", "2", "1.5"];
SerialFlowList.value = ["None", "XOn/XOff", "RTS/CTS"];
SerialVerifyList.value = ["None", "Even", "Odd"];
InterfaceApiServer.value = {
  url: "",
  type: ""
};
supportTypeList.value = [{
  type: 1,
  name: "ISMDataInterface.InterfaceUrl"
}, {
  type: 2,
  name: "ISMDataInterface.InterfaceUrlPush"
}, {
  type: 3,
  name: "ISMDataInterface.InterfaceMqttPush"
}, {
  type: 4,
  name: "ISMDataInterface.InterfaceIEC104"
}, {
  type: 5,
  name: "ISMDataInterface.InterfaceModbusTcp"
}, {
  type: 6,
  name: "ISMDataInterface.InterfaceModbusRTU"
}];
supportDataTypeList.value = [{
  type: "application/json",
  name: "ISMDataInterface.InterfaceDataTypeJSON"
}, {
  type: "application/xml",
  name: "ISMDataInterface.InterfaceDataTypeXML"
}, {
  type: "text/plain",
  name: "ISMDataInterface.InterfaceDataTypeText"
}, {
  type: "text/html",
  name: "ISMDataInterface.InterfaceDataTypeHtml"
}];
supportMethods.value = [{
  type: 1,
  name: "GET"
}, {
  type: 2,
  name: "POST"
}];
pagination.value = {
  pageSize: 15,
  showSizeChanger: true
};
HeaderList.value = [{
  HeaderName: "",
  HeaderValue: "",
  HeaderDes: ""
}];
CookieList.value = [{
  CookieName: "",
  CookieValue: "",
  CookieDes: ""
}];
ScriptType.value = 0;
isCharge.value = true;
CodeContent.value = "";
isEdit.value = false;
messageShowLoad.value = false;
advanced.value = true;
refIconLoading.value = false;
columns.value = [{
  width: "20%",
  slotName: "ISMDataInterface.InterfaceName",
  scopedSlots: {
    customRender: "InterfaceName",
    title: "ISMDataInterface.InterfaceName"
  },
  dataIndex: "InterfaceName"
}, {
  slotName: "ISMDataInterface.InterfaceType",
  width: "30%",
  scopedSlots: {
    customRender: "InterfaceType",
    title: "ISMDataInterface.InterfaceType"
  },
  dataIndex: "InterfaceType"
}, {
  width: "10%",
  slotName: "ISMDataInterface.InterfaceStatus",
  scopedSlots: {
    customRender: "InterfaceStatus",
    title: "ISMDataInterface.InterfaceStatus"
  },
  dataIndex: "InterfaceStatus"
}, {
  width: "10%",
  slotName: "dataModel.modelTableOpt",
  scopedSlots: {
    customRender: "action",
    title: "dataModel.modelTableOpt"
  }
}];
dataSource.value = [];
addVisible.value = false;
error.value = "";
editUuid.value = "";
editVisible.value = false;
textAreValue.value = "";
componentContext.value = this;
fieldValue.value = 1;
__onMounted(function () {
  __vm.GetTempleteList();
  __vm.GetInterfaceList();
});
__onActivated(function () {
  __vm._hasBeenActivated && (__vm.GetTempleteList(), __vm.GetInterfaceList());
  __vm._hasBeenActivated = true;
});
(() => {

})();
defineExpose(__vm);</script>
<style src="@/styles/views/protocol/DataInterface.css"></style>
