<template>

<a-card class="view-data-interface">
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="(event) => { addVisible=true,isEdit=false; }">
      {{ $t('dataModel.newModel') }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="refresh()">
        {{ $t('dataModel.refModel') }}</a-button>
      </a-space>
      <a-spin wrapper-class-name="u-padding-1px" :spinning="messageShowLoad" tip="Loading...">
        <a-table rowKey="InterfaceName" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
            <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;InterfaceType&quot;) || column.key === &quot;InterfaceType&quot; || column.dataIndex === &quot;InterfaceType&quot; || column.slotName === &quot;InterfaceType&quot;">
              <div>
                <template v-if="1==text">
                  <span>
                    {{ $t('FcxWebDataInterface.InterfaceUrl') }}</span>
                  </template>
                  <template v-else>
                    <template v-if="2==text">
                      <span>
                        {{ $t('FcxWebDataInterface.InterfaceUrlPush') }}</span>
                      </template>
                      <template v-else>
                        <template v-if="3==text">
                          <span>
                            {{ $t('FcxWebDataInterface.InterfaceMqttPush') }}</span>
                          </template>
                          <template v-else>
                            <template v-if="4==text">
                              <span>
                                {{ $t('FcxWebDataInterface.InterfaceIEC104') }}</span>
                              </template>
                              <template v-else>
                                <template v-if="5==text">
                                  <span>
                                    {{ $t('FcxWebDataInterface.InterfaceModbusTcp') }}</span>
                                  </template>
                                  <template v-else>
                                    <template v-if="6==text">
                                      <span>
                                        {{ $t('FcxWebDataInterface.InterfaceModbusRTU') }}</span>
                                      </template>
                                    </template>
                                  </template>
                                </template>
                              </template>
                            </template>
                          </div>
                                  </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;InterfaceStatus&quot;) || column.key === &quot;InterfaceStatus&quot; || column.dataIndex === &quot;InterfaceStatus&quot; || column.slotName === &quot;InterfaceStatus&quot;">
                          <div>
                            <a-switch :checked="0!=text" @change="(event) => { return onChangeStatus(event,record); }">
                              <template #checkedChildren><AppIcon name="check" >
                              </AppIcon></template>
                              <template #unCheckedChildren><AppIcon name="close" >
                              </AppIcon></template>
                            </a-switch>
                          </div>
                                  </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;action&quot;) || column.key === &quot;action&quot; || column.dataIndex === &quot;action&quot; || column.slotName === &quot;action&quot;">
                          <div>
                            <a class="u-color-13c2c2" @click="GoToEdit(record)">
                              <AppIcon name="edit">
                              </AppIcon>
                              {{ $t('dataModel.modelDetail') }}</a>
                              |
                              <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(record.InterfaceUuid,record.InterfaceType)">
                                <template #icon><AppIcon class="u-color-red" name="question-circle-o" >
                                </AppIcon></template>
                                <AppIcon name="delete" theme="twoTone" two-tone-color="#eb2f96">
                                </AppIcon>
                                <a class="u-color-eb2f96">
                                  {{ $t('dataModel.delete') }}</a>
                                </a-popconfirm>
                              </div>
                                      </template>
            </template>
                        
                        
                          </a-table>
                        </a-spin>
                        <a-drawer :title="isEdit?$t('FcxWebDataInterface.editData'):$t('FcxWebDataInterface.addData')" :width="800" :open="addVisible" root-class-name="drawer-body-bottom-80" @close="onClose">
                          <a-form ref="__form_ref_PlanForm" :model="PlanForm.model"  layout="vertical">
                            <a-row :gutter="16">
                              <a-col :span="8">
                                <a-form-item :name="'InterfaceName'" :rules="[{required:true,message:$t('FcxWebDataInterface.InterfaceName'),whitespace:true}]" :label="$t('FcxWebDataInterface.InterfaceName')">
                                  <a-input v-model:value="PlanForm.model['InterfaceName']" autocomplete="autocomplete" >
                                  </a-input>
                                </a-form-item>
                              </a-col>
                              <a-col :span="8">
                                <a-form-item :name="'InterfaceType'" :rules="[{required:true,message:$t('FcxWebDataInterface.InterfaceType')}]" :label="$t('FcxWebDataInterface.InterfaceType')">
                                  <a-select v-model:value="PlanForm.model['InterfaceType']"  @change="changeInterfaceType">
                                    <template :key="index" v-for="(item, index) in supportTypeList">
                                      <a-select-option :value="item.type" >
                                        {{ $t(item.name) }}</a-select-option>
                                      </template>
                                    </a-select>
                                  </a-form-item>
                                </a-col>
                                <a-col :span="8">
                                  <a-form-item :name="'InterfaceDataTemplete'" :rules="[{required:true,message:$t('FcxWebDataInterface.InterfaceDataTemplete')}]" :label="$t('FcxWebDataInterface.InterfaceDataTemplete')">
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
                                      <a-form-item :name="'InterfaceAPIUrl'" :rules="[{required:true,message:$t('FcxWebDataInterface.InterfaceAPIUrl'),whitespace:true}]" :label="$t('FcxWebDataInterface.InterfaceAPIUrl')">
                                        <a-input v-model:value="PlanForm.model['InterfaceAPIUrl']" autocomplete="autocomplete" >
                                        </a-input>
                                      </a-form-item>
                                    </a-col>
                                    <a-col :span="12">
                                      <a-form-item :name="'InterfaceDataType'" :rules="[{required:true,message:$t('FcxWebDataInterface.InterfaceDataType')}]" :label="$t('FcxWebDataInterface.InterfaceDataType')">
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
                                        <a-form-item :name="'InterfaceAPIPushUrl'" :rules="[{required:true,message:$t('FcxWebDataInterface.InterfaceAPIUrl'),whitespace:true}]" :label="$t('FcxWebDataInterface.InterfaceAPIPushUrl')">
                                          <a-input v-model:value="PlanForm.model['InterfaceAPIPushUrl']" autocomplete="autocomplete" >
                                          </a-input>
                                        </a-form-item>
                                      </a-col>
                                      <a-col :span="5">
                                        <a-form-item :name="'InterfaceAPIPushMethod'" :rules="[{required:true,message:$t('FcxWebDataInterface.InterfaceAPIPushMethod')}]" :label="$t('FcxWebDataInterface.InterfaceAPIPushMethod')">
                                          <a-select v-model:value="PlanForm.model['InterfaceAPIPushMethod']" >
                                            <template :key="index" v-for="(item, index) in supportMethods">
                                              <a-select-option :value="item.type" >
                                                {{ $t(item.name) }}</a-select-option>
                                              </template>
                                            </a-select>
                                          </a-form-item>
                                        </a-col>
                                        <a-col :span="5">
                                          <a-form-item :name="'InterfaceDataType'" :rules="[{required:true,message:$t('FcxWebDataInterface.InterfaceDataType')}]" :label="$t('FcxWebDataInterface.InterfaceDataType')">
                                            <a-select v-model:value="PlanForm.model['InterfaceDataType']" >
                                              <template :key="index" v-for="(item, index) in supportDataTypeList">
                                                <a-select-option :value="item.type" >
                                                  {{ $t(item.name) }}</a-select-option>
                                                </template>
                                              </a-select>
                                            </a-form-item>
                                          </a-col>
                                          <a-col :span="5">
                                            <a-form-item :name="'InterfaceAPIPushInterval'" :rules="[{required:true,message:$t('FcxWebDataInterface.InterfaceAPIPushInterval')}]" :label="$t('FcxWebDataInterface.InterfaceAPIPushInterval')">
                                              <a-input v-model:value="PlanForm.model['InterfaceAPIPushInterval']" >
                                              </a-input>
                                            </a-form-item>
                                          </a-col>
                                        </a-row>
                                      </template>
                                      <template v-if="2==InterfaceType">
                                        <a-row :gutter="16">
                                          <a-card :title="$t('FcxWebDataInterface.InterfaceAPIPushHeader')">
                                            <template #extra><a  @click="addHeader">
                                              {{ $t('FcxWebDataInterface.InterfaceAPIPushHeaderAdd') }}</a></template>
                                              <template :key="index" v-for="(item, index) in HeaderList">
                                                <div >
                                                  <a-col :span="7">
                                                    <a-form-item :label="$t('FcxWebDataInterface.InterfaceAPIPushHeaderName')">
                                                      <a-input autocomplete="autocomplete" v-model:value="item.HeaderName">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="7">
                                                    <a-form-item :label="$t('FcxWebDataInterface.InterfaceAPIPushHeaderValue')">
                                                      <a-input autocomplete="autocomplete" v-model:value="item.HeaderValue">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="7">
                                                    <a-form-item :label="$t('FcxWebDataInterface.InterfaceAPIPushHeaderDes')">
                                                      <a-input autocomplete="autocomplete" v-model:value="item.HeaderDes">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="3">
                                                    <a-form-item :label="$t('FcxWebDataInterface.InterfaceAPIPushHeaderOpt')">
                                                      <a-button @click="DelHeader(index)">
                                                        {{ $t('FcxWebDataInterface.InterfaceAPIPushHeaderDel') }}</a-button>
                                                      </a-form-item>
                                                    </a-col>
                                                  </div>
                                                </template>
                                              </a-card>
                                            </a-row>
                                          </template>
                                          <template v-if="2==InterfaceType">
                                            <a-row class="u-margin-top-10px" :gutter="16">
                                              <a-card :title="$t('FcxWebDataInterface.InterfaceAPIPushCookie')">
                                                <template #extra><a  @click="addCookie">
                                                  {{ $t('FcxWebDataInterface.InterfaceAPIPushHeaderAdd') }}</a></template>
                                                  <template :key="index" v-for="(item, index) in CookieList">
                                                    <div >
                                                      <a-col :span="7">
                                                        <a-form-item :label="$t('FcxWebDataInterface.InterfaceAPIPushHeaderName')">
                                                          <a-input autocomplete="autocomplete" v-model:value="item.CookieName">
                                                          </a-input>
                                                        </a-form-item>
                                                      </a-col>
                                                      <a-col :span="7">
                                                        <a-form-item :label="$t('FcxWebDataInterface.InterfaceAPIPushHeaderValue')">
                                                          <a-input autocomplete="autocomplete" v-model:value="item.CookieValue">
                                                          </a-input>
                                                        </a-form-item>
                                                      </a-col>
                                                      <a-col :span="7">
                                                        <a-form-item :label="$t('FcxWebDataInterface.InterfaceAPIPushHeaderDes')">
                                                          <a-input autocomplete="autocomplete" v-model:value="item.CookieDes">
                                                          </a-input>
                                                        </a-form-item>
                                                      </a-col>
                                                      <a-col :span="3">
                                                        <a-form-item :label="$t('FcxWebDataInterface.InterfaceAPIPushHeaderOpt')">
                                                          <a-button @click="DelCookie(index)">
                                                            {{ $t('FcxWebDataInterface.InterfaceAPIPushHeaderDel') }}</a-button>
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
                                                    <a-form-item :name="'InterfaceMqttUrl'" :rules="[{required:true,message:$t('FcxWebDataInterface.InterfaceMqttUrl'),whitespace:true}]" :label="$t('FcxWebDataInterface.InterfaceMqttUrl')">
                                                      <a-input v-model:value="PlanForm.model['InterfaceMqttUrl']" autocomplete="autocomplete" >
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="8">
                                                    <a-form-item :name="'InterfaceMqttPort'" :rules="[{required:true,message:$t('FcxWebDataInterface.InterfaceMqttPort'),whitespace:true}]" :label="$t('FcxWebDataInterface.InterfaceMqttPort')">
                                                      <a-input v-model:value="PlanForm.model['InterfaceMqttPort']" autocomplete="autocomplete" >
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="8">
                                                    <a-form-item :name="'InterfaceMqttID'" :rules="[{required:true,message:$t('FcxWebDataInterface.InterfaceMqttID'),whitespace:true}]" :label="$t('FcxWebDataInterface.InterfaceMqttID')">
                                                      <a-input v-model:value="PlanForm.model['InterfaceMqttID']" autocomplete="autocomplete" >
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="8">
                                                    <a-form-item :name="'InterfaceMqttUser'" :rules="[{required:false,message:$t('FcxWebDataInterface.InterfaceMqttUser'),whitespace:true}]" :label="$t('FcxWebDataInterface.InterfaceMqttUser')">
                                                      <a-input v-model:value="PlanForm.model['InterfaceMqttUser']" autocomplete="autocomplete" >
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="8">
                                                    <a-form-item :name="'InterfaceMqttPw'" :rules="[{required:false,message:$t('FcxWebDataInterface.InterfaceMqttPw'),whitespace:true}]" :label="$t('FcxWebDataInterface.InterfaceMqttPw')">
                                                      <a-input v-model:value="PlanForm.model['InterfaceMqttPw']" autocomplete="autocomplete" >
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="8">
                                                    <a-form-item :name="'InterfaceAPIPushInterval'" :rules="[{required:true,message:$t('FcxWebDataInterface.InterfaceAPIPushInterval')}]" :label="$t('FcxWebDataInterface.InterfaceAPIPushInterval')">
                                                      <a-input v-model:value="PlanForm.model['InterfaceAPIPushInterval']" >
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                </a-row>
                                              </template>
                                              <template v-if="3==InterfaceType">
                                                <a-row :gutter="16">
                                                  <a-col :span="24">
                                                    <a-form-item :name="'InterfaceMqttSub'" :rules="[{required:true,message:$t('FcxWebDataInterface.InterfaceMqttSub'),whitespace:true}]" :label="$t('FcxWebDataInterface.InterfaceMqttSub')" :tooltip="$t('FcxWebDataInterface.InterfaceMqttSubTips')">
                                                      <a-input v-model:value="PlanForm.model['InterfaceMqttSub']" autocomplete="autocomplete" >
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                </a-row>
                                              </template>
                                              <template v-if="4==InterfaceType">
                                                <a-row :gutter="16">
                                                  <a-col :span="8">
                                                    <a-form-item :name="'InterfaceIEC104Port'" :rules="[{required:true,message:$t('FcxWebDataInterface.InterfaceIEC104Port'),whitespace:true}]" :label="$t('FcxWebDataInterface.InterfaceIEC104Port')">
                                                      <a-input v-model:value="PlanForm.model['InterfaceIEC104Port']" autocomplete="autocomplete" >
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="8">
                                                    <a-form-item :name="'InterfaceIEC104Addr'" :rules="[{required:true,message:$t('FcxWebDataInterface.InterfaceIEC104Addr'),whitespace:true}]" :label="$t('FcxWebDataInterface.InterfaceIEC104Addr')">
                                                      <a-input v-model:value="PlanForm.model['InterfaceIEC104Addr']" autocomplete="autocomplete" >
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                </a-row>
                                              </template>
                                              <template v-if="5==InterfaceType">
                                                <a-row :gutter="16">
                                                  <a-col :span="8">
                                                    <a-form-item :name="'InterfaceModbusTcpPort'" :rules="[{required:true,message:$t('FcxWebDataInterface.InterfaceModbusTcpPort'),whitespace:true}]" :label="$t('FcxWebDataInterface.InterfaceModbusTcpPort')">
                                                      <a-input v-model:value="PlanForm.model['InterfaceModbusTcpPort']" autocomplete="autocomplete" >
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="8">
                                                    <a-form-item :name="'InterfaceModbusTcpAddr'" :rules="[{required:true,message:$t('FcxWebDataInterface.InterfaceModbusTcpAddr'),whitespace:true}]" :label="$t('FcxWebDataInterface.InterfaceModbusTcpAddr')">
                                                      <a-input v-model:value="PlanForm.model['InterfaceModbusTcpAddr']" autocomplete="autocomplete" >
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                </a-row>
                                              </template>
                                              <template v-if="6==InterfaceType">
                                                <a-row :gutter="24">
                                                  <a-col :span="8">
                                                    <a-form-item :name="'InterfaceModbusTcpAddr'" :rules="[{required:true,message:$t('FcxWebDataInterface.InterfaceModbusTcpAddr'),whitespace:true}]" :label="$t('FcxWebDataInterface.InterfaceModbusTcpAddr')">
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
                                                        <div class="drawer-footer-bar">
                                                          <template v-if="!(isEdit)">
                                                            <a-button class="u-margin-right-8px" type="primary" @click="AddScript()">
                                                              {{ $t('TaskPlan.TaskAdd') }}</a-button>
                                                            </template>
                                                            <template v-if="isEdit">
                                                              <a-button class="u-margin-right-8px" type="primary" @click="EditScript()">
                                                                {{ $t('TaskPlan.TaskEdit') }}</a-button>
                                                              </template>
                                                              <a-button @click="onClose">
                                                                {{ $t('device.CancelButton') }}</a-button>
                                                              </div>
                                                            </a-drawer>
                                                          </a-card>

</template>

<script setup lang="ts">
import { useProtocolDataInterfaceLogic } from "@/features/protocol/datainterface/DataInterfaceLogic";
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import * as modbusApi from "@/api/services/ModbusApi";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/ViewApi";
import * as dataTemplateApi from "@/api/services/DataTemplateApi";
import type { DynamicValue } from "@/types/dynamic";
import * as dateUtils from "@/utils/date";
defineOptions({ name: "DataInterface" });
const __emitDecl = defineEmits([]);
const {__getPath, resolveValue, aResult, resolveValue2: resolveValue2, aResult2: aResult2, resolveValue3: resolveValue3, aResult3: aResult3, resolveValue4: resolveValue4, aResult4: aResult4, __route, __router, __t, __te, __locale, __vuex, __form_ref_PlanForm, __form_ref_editForm, PlanForm, editForm, COMList, InterfaceType, InterfaceStatus, DataTempleteList, BaudList, SerialDataBitList, SerialStopBitList, SerialFlowList, SerialVerifyList, InterfaceApiServer, supportTypeList, supportDataTypeList, supportMethods, pagination, HeaderList, CookieList, ScriptType, isCharge, CodeContent, isEdit, messageShowLoad, advanced, refIconLoading, columns, dataSource, addVisible, error, editUuid, editVisible, textAreValue, componentContext, fieldValue, getCommList, onChangeStatus, addHeader, DelHeader, addCookie, DelCookie, GetTempleteList, changeInterfaceType, onClose, GetInterfaceList, AddScript, EditScript, GoToEdit, refresh, deleteRecord, formatDate, refsList, refs, __i18nProxy, state} = useProtocolDataInterfaceLogic(__emitDecl);
defineExpose(state);
</script>
<style src="@/styles/views/protocol/DataInterface.css"></style>
