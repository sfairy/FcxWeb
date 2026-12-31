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
          <template v-for="(item, index) in columns">
            <template :slot="item.slotName">
              <span :key="index">
                {{ $t(item.slotName) }}</span>
              </template>
            </template>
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
                              <a-icon type="check" slot="checkedChildren">
                              </a-icon>
                              <a-icon type="close" slot="unCheckedChildren">
                              </a-icon>
                            </a-switch>
                          </div>
                        </template>
                        <template #action="slotScope, slotData">
                          <div>
                            <a style="color: #13C2C2" @click="GoToEdit(slotData)">
                              <a-icon type="edit">
                              </a-icon>
                              {{ $t('dataModel.modelDetail') }}</a>
                              |
                              <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(slotData.InterfaceUuid,slotData.InterfaceType)">
                                <a-icon style="color: red" type="question-circle-o" slot="icon">
                                </a-icon>
                                <a-icon type="delete" theme="twoTone" two-tone-color="#eb2f96">
                                </a-icon>
                                <a style="color: #eb2f96">
                                  {{ $t('dataModel.delete') }}</a>
                                </a-popconfirm>
                              </div>
                            </template>
                          </a-table>
                        </a-spin>
                        <a-drawer :title="isEdit?$t('ISMDataInterface.editData'):$t('ISMDataInterface.addData')" :width="800" :visible="addVisible" :body-style="{paddingBottom:'80px'}" @close="onClose">
                          <a-form :form="PlanForm" layout="vertical">
                            <a-row :gutter="16">
                              <a-col :span="8">
                                <a-form-item :label="$t('ISMDataInterface.InterfaceName')">
                                  <a-input autocomplete="autocomplete" v-decorator="['InterfaceName',{rules:[{required:true,message:$t('ISMDataInterface.InterfaceName'),whitespace:true}]}]">
                                  </a-input>
                                </a-form-item>
                              </a-col>
                              <a-col :span="8">
                                <a-form-item :label="$t('ISMDataInterface.InterfaceType')">
                                  <a-select v-decorator="['InterfaceType',{rules:[{required:true,message:$t('ISMDataInterface.InterfaceType')}]}]" @change="changeInterfaceType">
                                    <template v-for="(item, index) in supportTypeList">
                                      <a-select-option :value="item.type" :key="index">
                                        {{ $t(item.name) }}</a-select-option>
                                      </template>
                                    </a-select>
                                  </a-form-item>
                                </a-col>
                                <a-col :span="8">
                                  <a-form-item :label="$t('ISMDataInterface.InterfaceDataTemplete')">
                                    <a-select mode="multiple" v-decorator="['InterfaceDataTemplete',{rules:[{required:true,message:$t('ISMDataInterface.InterfaceDataTemplete')}]}]">
                                      <template v-for="(item, index) in DataTempleteList">
                                        <a-select-option :value="item.TempleteUuid" :key="index">
                                          {{ $t(item.TempleteName) }}</a-select-option>
                                        </template>
                                      </a-select>
                                    </a-form-item>
                                  </a-col>
                                </a-row>
                                <template v-if="1==InterfaceType">
                                  <a-row :gutter="16">
                                    <a-col :span="12">
                                      <a-form-item :label="$t('ISMDataInterface.InterfaceAPIUrl')">
                                        <a-input autocomplete="autocomplete" v-decorator="['InterfaceAPIUrl',{rules:[{required:true,message:$t('ISMDataInterface.InterfaceAPIUrl'),whitespace:true}]}]">
                                        </a-input>
                                      </a-form-item>
                                    </a-col>
                                    <a-col :span="12">
                                      <a-form-item :label="$t('ISMDataInterface.InterfaceDataType')">
                                        <a-select v-decorator="['InterfaceDataType',{rules:[{required:true,message:$t('ISMDataInterface.InterfaceDataType')}]}]">
                                          <template v-for="(item, index) in supportDataTypeList">
                                            <a-select-option :value="item.type" :key="index">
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
                                        <a-form-item :label="$t('ISMDataInterface.InterfaceAPIPushUrl')">
                                          <a-input autocomplete="autocomplete" v-decorator="['InterfaceAPIPushUrl',{rules:[{required:true,message:$t('ISMDataInterface.InterfaceAPIUrl'),whitespace:true}]}]">
                                          </a-input>
                                        </a-form-item>
                                      </a-col>
                                      <a-col :span="5">
                                        <a-form-item :label="$t('ISMDataInterface.InterfaceAPIPushMethod')">
                                          <a-select v-decorator="['InterfaceAPIPushMethod',{rules:[{required:true,message:$t('ISMDataInterface.InterfaceAPIPushMethod')}]}]">
                                            <template v-for="(item, index) in supportMethods">
                                              <a-select-option :value="item.type" :key="index">
                                                {{ $t(item.name) }}</a-select-option>
                                              </template>
                                            </a-select>
                                          </a-form-item>
                                        </a-col>
                                        <a-col :span="5">
                                          <a-form-item :label="$t('ISMDataInterface.InterfaceDataType')">
                                            <a-select v-decorator="['InterfaceDataType',{rules:[{required:true,message:$t('ISMDataInterface.InterfaceDataType')}]}]">
                                              <template v-for="(item, index) in supportDataTypeList">
                                                <a-select-option :value="item.type" :key="index">
                                                  {{ $t(item.name) }}</a-select-option>
                                                </template>
                                              </a-select>
                                            </a-form-item>
                                          </a-col>
                                          <a-col :span="5">
                                            <a-form-item :label="$t('ISMDataInterface.InterfaceAPIPushInterval')">
                                              <a-input v-decorator="['InterfaceAPIPushInterval',{rules:[{required:true,message:$t('ISMDataInterface.InterfaceAPIPushInterval')}]}]">
                                              </a-input>
                                            </a-form-item>
                                          </a-col>
                                        </a-row>
                                      </template>
                                      <template v-if="2==InterfaceType">
                                        <a-row :gutter="16">
                                          <a-card :title="$t('ISMDataInterface.InterfaceAPIPushHeader')">
                                            <a slot="extra" @click="addHeader">
                                              {{ $t('ISMDataInterface.InterfaceAPIPushHeaderAdd') }}</a>
                                              <template v-for="(item, index) in HeaderList">
                                                <div :key="index">
                                                  <a-col :span="7">
                                                    <a-form-item :label="$t('ISMDataInterface.InterfaceAPIPushHeaderName')">
                                                      <a-input autocomplete="autocomplete" v-model="item.HeaderName">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="7">
                                                    <a-form-item :label="$t('ISMDataInterface.InterfaceAPIPushHeaderValue')">
                                                      <a-input autocomplete="autocomplete" v-model="item.HeaderValue">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="7">
                                                    <a-form-item :label="$t('ISMDataInterface.InterfaceAPIPushHeaderDes')">
                                                      <a-input autocomplete="autocomplete" v-model="item.HeaderDes">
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
                                                <a slot="extra" @click="addCookie">
                                                  {{ $t('ISMDataInterface.InterfaceAPIPushHeaderAdd') }}</a>
                                                  <template v-for="(item, index) in CookieList">
                                                    <div :key="index">
                                                      <a-col :span="7">
                                                        <a-form-item :label="$t('ISMDataInterface.InterfaceAPIPushHeaderName')">
                                                          <a-input autocomplete="autocomplete" v-model="item.CookieName">
                                                          </a-input>
                                                        </a-form-item>
                                                      </a-col>
                                                      <a-col :span="7">
                                                        <a-form-item :label="$t('ISMDataInterface.InterfaceAPIPushHeaderValue')">
                                                          <a-input autocomplete="autocomplete" v-model="item.CookieValue">
                                                          </a-input>
                                                        </a-form-item>
                                                      </a-col>
                                                      <a-col :span="7">
                                                        <a-form-item :label="$t('ISMDataInterface.InterfaceAPIPushHeaderDes')">
                                                          <a-input autocomplete="autocomplete" v-model="item.CookieDes">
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
                                                    <a-form-item :label="$t('ISMDataInterface.InterfaceMqttUrl')">
                                                      <a-input autocomplete="autocomplete" v-decorator="['InterfaceMqttUrl',{rules:[{required:true,message:$t('ISMDataInterface.InterfaceMqttUrl'),whitespace:true}]}]">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="8">
                                                    <a-form-item :label="$t('ISMDataInterface.InterfaceMqttPort')">
                                                      <a-input autocomplete="autocomplete" v-decorator="['InterfaceMqttPort',{rules:[{required:true,message:$t('ISMDataInterface.InterfaceMqttPort'),whitespace:true}]}]">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="8">
                                                    <a-form-item :label="$t('ISMDataInterface.InterfaceMqttID')">
                                                      <a-input autocomplete="autocomplete" v-decorator="['InterfaceMqttID',{rules:[{required:true,message:$t('ISMDataInterface.InterfaceMqttID'),whitespace:true}]}]">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="8">
                                                    <a-form-item :label="$t('ISMDataInterface.InterfaceMqttUser')">
                                                      <a-input autocomplete="autocomplete" v-decorator="['InterfaceMqttUser',{rules:[{required:false,message:$t('ISMDataInterface.InterfaceMqttUser'),whitespace:true}]}]">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="8">
                                                    <a-form-item :label="$t('ISMDataInterface.InterfaceMqttPw')">
                                                      <a-input autocomplete="autocomplete" v-decorator="['InterfaceMqttPw',{rules:[{required:false,message:$t('ISMDataInterface.InterfaceMqttPw'),whitespace:true}]}]">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="8">
                                                    <a-form-item :label="$t('ISMDataInterface.InterfaceAPIPushInterval')">
                                                      <a-input v-decorator="['InterfaceAPIPushInterval',{rules:[{required:true,message:$t('ISMDataInterface.InterfaceAPIPushInterval')}]}]">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                </a-row>
                                              </template>
                                              <template v-if="3==InterfaceType">
                                                <a-row :gutter="16">
                                                  <a-col :span="24">
                                                    <a-form-item>
                                                      <span slot="label">
                                                        {{ $t('ISMDataInterface.InterfaceMqttSub') }}
                                                        <a-tooltip :title="$t('ISMDataInterface.InterfaceMqttSubTips')">
                                                          <a-icon type="question-circle-o">
                                                          </a-icon>
                                                        </a-tooltip>
                                                      </span>
                                                      <a-input autocomplete="autocomplete" v-decorator="['InterfaceMqttSub',{rules:[{required:true,message:$t('ISMDataInterface.InterfaceMqttSub'),whitespace:true}]}]">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                </a-row>
                                              </template>
                                              <template v-if="4==InterfaceType">
                                                <a-row :gutter="16">
                                                  <a-col :span="8">
                                                    <a-form-item :label="$t('ISMDataInterface.InterfaceIEC104Port')">
                                                      <a-input autocomplete="autocomplete" v-decorator="['InterfaceIEC104Port',{rules:[{required:true,message:$t('ISMDataInterface.InterfaceIEC104Port'),whitespace:true}]}]">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="8">
                                                    <a-form-item :label="$t('ISMDataInterface.InterfaceIEC104Addr')">
                                                      <a-input autocomplete="autocomplete" v-decorator="['InterfaceIEC104Addr',{rules:[{required:true,message:$t('ISMDataInterface.InterfaceIEC104Addr'),whitespace:true}]}]">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                </a-row>
                                              </template>
                                              <template v-if="5==InterfaceType">
                                                <a-row :gutter="16">
                                                  <a-col :span="8">
                                                    <a-form-item :label="$t('ISMDataInterface.InterfaceModbusTcpPort')">
                                                      <a-input autocomplete="autocomplete" v-decorator="['InterfaceModbusTcpPort',{rules:[{required:true,message:$t('ISMDataInterface.InterfaceModbusTcpPort'),whitespace:true}]}]">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="8">
                                                    <a-form-item :label="$t('ISMDataInterface.InterfaceModbusTcpAddr')">
                                                      <a-input autocomplete="autocomplete" v-decorator="['InterfaceModbusTcpAddr',{rules:[{required:true,message:$t('ISMDataInterface.InterfaceModbusTcpAddr'),whitespace:true}]}]">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                </a-row>
                                              </template>
                                              <template v-if="6==InterfaceType">
                                                <a-row :gutter="24">
                                                  <a-col :span="8">
                                                    <a-form-item :label="$t('ISMDataInterface.InterfaceModbusTcpAddr')">
                                                      <a-input autocomplete="autocomplete" v-decorator="['InterfaceModbusTcpAddr',{rules:[{required:true,message:$t('ISMDataInterface.InterfaceModbusTcpAddr'),whitespace:true}]}]">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col :span="8">
                                                    <a-form-item :label="$t('dataModel.modbusModel.SerialConnection')">
                                                      <a-select v-decorator="['SerialPort',{rules:[{required:true,message:$t('dataModel.modbusModel.SerialConnection'),whitespace:true}]}]">
                                                        <template v-for="item in COMList">
                                                          <a-select-option :value="item" :key="item">
                                                            {{ item }}</a-select-option>
                                                          </template>
                                                        </a-select>
                                                      </a-form-item>
                                                    </a-col>
                                                    <a-col :span="8">
                                                      <a-form-item :label="$t('dataModel.modbusModel.SerialBaud')">
                                                        <a-select v-decorator="['SerialPortBaud',{rules:[{required:true,message:$t('dataModel.modbusModel.SerialBaud'),whitespace:true}]}]">
                                                          <template v-for="item in BaudList">
                                                            <a-select-option :value="item" :key="item">
                                                              {{ item }}</a-select-option>
                                                            </template>
                                                          </a-select>
                                                        </a-form-item>
                                                      </a-col>
                                                      <a-col :span="8">
                                                        <a-form-item :label="$t('dataModel.modbusModel.SerialPortDataBit')">
                                                          <a-select v-decorator="['SerialPortDataBit',{rules:[{required:true,message:$t('dataModel.modbusModel.SerialPortDataBit'),whitespace:true}]}]">
                                                            <template v-for="item in SerialDataBitList">
                                                              <a-select-option :value="item" :key="item">
                                                                {{ item }}</a-select-option>
                                                              </template>
                                                            </a-select>
                                                          </a-form-item>
                                                        </a-col>
                                                        <a-col :span="8">
                                                          <a-form-item :label="$t('dataModel.modbusModel.SerialPortVerifyBit')">
                                                            <a-select v-decorator="['SerialPortVerifyBit',{rules:[{required:true,message:$t('dataModel.modbusModel.SerialPortVerifyBit'),whitespace:true}]}]">
                                                              <template v-for="item in SerialVerifyList">
                                                                <a-select-option :value="item" :key="item">
                                                                  {{ item }}</a-select-option>
                                                                </template>
                                                              </a-select>
                                                            </a-form-item>
                                                          </a-col>
                                                          <a-col :span="8">
                                                            <a-form-item :label="$t('dataModel.modbusModel.SerialPortStopBit')">
                                                              <a-select v-decorator="['SerialPortStopBit',{rules:[{required:true,message:$t('dataModel.modbusModel.SerialPortStopBit'),whitespace:true}]}]">
                                                                <template v-for="item in SerialStopBitList">
                                                                  <a-select-option :value="item" :key="item">
                                                                    {{ item }}</a-select-option>
                                                                  </template>
                                                                </a-select>
                                                              </a-form-item>
                                                            </a-col>
                                                            <a-col :span="8">
                                                              <a-form-item :label="$t('dataModel.modbusModel.SerialPortFlow')">
                                                                <a-select v-decorator="['SerialPortFlow',{rules:[{required:true,message:$t('dataModel.modbusModel.SerialPortFlow'),whitespace:true}]}]">
                                                                  <template v-for="item in SerialFlowList">
                                                                    <a-select-option :value="item" :key="item">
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

<script>import * as modbusApi from "@/api/services/ModbusApi";
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as dateFormat from "@/utils/modules/DateFormat";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
import * as dataTemplateApi from "@/api/services/DataTemplateApi";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
function resolveValue(itemValue) {
  return aResult.apply(this, arguments);
}
function aResult() {
  return (aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuinary(currentValue) {
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request.request(routes.ADDINTERFACEDATA, request.httpMethods.POST, currentValue));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValueQuinary);
  }))).apply(this, arguments);
}
function resolveValueSecondary(fieldValue) {
  return aResultSecondary.apply(this, arguments);
}
function aResultSecondary() {
  return (aResultSecondary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSenary(entryValue) {
    return regeneratorRuntime.a().wrap(function (iteratorState) {
      for (;;) switch (iteratorState.prev = iteratorState.next) {
        case 0:
          return iteratorState.abrupt("return", request.request(routes.DELINTERFACEDATA, request.httpMethods.POST, entryValue));
        case 1:
        case "end":
          return iteratorState.stop();
      }
    }, resolveValueSenary);
  }))).apply(this, arguments);
}
function resolveValueTertiary(dataValue) {
  return aResultTertiary.apply(this, arguments);
}
function aResultTertiary() {
  return (aResultTertiary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSeptenary(optionValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateSecondary) {
      for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
        case 0:
          return iteratorStateSecondary.abrupt("return", request.request(routes.EDITINTERFACEDATA, request.httpMethods.POST, optionValue));
        case 1:
        case "end":
          return iteratorStateSecondary.stop();
      }
    }, resolveValueSeptenary);
  }))).apply(this, arguments);
}
function resolveValueQuaternary() {
  return aResultQuaternary.apply(this, arguments);
}
function aResultQuaternary() {
  return (aResultQuaternary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueOctonary() {
    return regeneratorRuntime.a().wrap(function (iteratorStateTertiary) {
      for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
        case 0:
          return iteratorStateTertiary.abrupt("return", request.request(routes.INTERFACEDATALIST, request.httpMethods.POST));
        case 1:
        case "end":
          return iteratorStateTertiary.stop();
      }
    }, resolveValueOctonary);
  }))).apply(this, arguments);
}
export default {
  name: "DataInterface",
  data: function () {
    return {
      COMList: [],
      InterfaceType: 1,
      InterfaceStatus: 1,
      DataTempleteList: [],
      BaudList: ["1200", "2400", "4800", "9600", "19200", "38400", "115200"],
      SerialDataBitList: ["5", "6", "7", "8"],
      SerialStopBitList: ["1", "2", "1.5"],
      SerialFlowList: ["None", "XOn/XOff", "RTS/CTS"],
      SerialVerifyList: ["None", "Even", "Odd"],
      InterfaceApiServer: {
        url: "",
        type: ""
      },
      supportTypeList: [{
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
      }],
      supportDataTypeList: [{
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
      }],
      supportMethods: [{
        type: 1,
        name: "GET"
      }, {
        type: 2,
        name: "POST"
      }],
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      HeaderList: [{
        HeaderName: "",
        HeaderValue: "",
        HeaderDes: ""
      }],
      CookieList: [{
        CookieName: "",
        CookieValue: "",
        CookieDes: ""
      }],
      ScriptType: 0,
      isCharge: true,
      CodeContent: "",
      isEdit: false,
      messageShowLoad: false,
      advanced: true,
      refIconLoading: false,
      columns: [{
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
      }],
      dataSource: [],
      addVisible: false,
      error: "",
      editUuid: "",
      editVisible: false,
      PlanForm: this.$form.createForm(this),
      editForm: this.$form.createForm(this),
      textAreValue: "",
      componentContext: this,
      fieldValue: 1
    };
  },
  components: {},
  authorize: {
    addHeader: "edit",
    DelHeader: "edit",
    addCookie: "edit",
    DelCookie: "edit",
    deleteRecord: "delete"
  },
  filters: {
    formatDate: function (inputValue) {
      return dateFormat.formatDateTimeValue(inputValue, "yyyy-MM-dd hh:mm:ss");
    }
  },
  mounted: function () {
    this.GetTempleteList();
    this.GetInterfaceList();
  },
  activated: function () {
    this._hasBeenActivated && (this.GetTempleteList(), this.GetInterfaceList());
    this._hasBeenActivated = true;
  },
  created: function () {},
  methods: {
    getCommList: function () {
      var componentInstance = this;
      componentInstance.messageShowLoad = true;
      this.$nextTick(function () {
        componentInstance.PlanForm.setFieldsValue({
          SerialPort: componentInstance.COMList[0],
          SerialPortBaud: "9600",
          SerialPortDataBit: "8",
          SerialPortVerifyBit: "None",
          SerialPortStopBit: "1",
          SerialPortFlow: "None"
        });
      });
      modbusApi.comlist().then(function (response) {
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
    },
    onChangeStatus: function (resultValue, interfaceStatusValue) {
      var componentInstanceSecondary = this;
      interfaceStatusValue.InterfaceStatus = resultValue ? 1 : 0;
      resolveValueTertiary({
        uuid: interfaceStatusValue.InterfaceUuid,
        data: interfaceStatusValue
      }).then(function (responseSecondary) {
        responseSecondary.data.code == 200 ? (componentInstanceSecondary.GetInterfaceList(), componentInstanceSecondary.$message.success(componentInstanceSecondary.$t("dataModel.static.EditSuccess"), 3)) : componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("dataModel.static.EditFailed"), 3);
      });
    },
    addHeader: function () {
      this.HeaderList.push({
        HeaderName: "",
        HeaderValue: "",
        HeaderDes: ""
      });
    },
    DelHeader: function (selectedValue) {
      this.HeaderList.splice(selectedValue, 1);
    },
    addCookie: function () {
      this.CookieList.push({
        CookieName: "",
        CookieValue: "",
        CookieDes: ""
      });
    },
    DelCookie: function (cellValue) {
      this.CookieList.splice(cellValue, 1);
    },
    GetTempleteList: function () {
      var componentInstanceTertiary = this;
      this.DataTempleteList = [];
      dataTemplateApi.getSystemDataTemplete().then(function (responseTertiary) {
        responseTertiary.data.code == 200 ? componentInstanceTertiary.DataTempleteList = responseTertiary.data.list : responseTertiary.data.code == 2001 ? componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("displayModel.ModelExist"), 3) : responseTertiary.data.code == 2003 && componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("displayModel.AddModelFailed"), 3);
      });
    },
    changeInterfaceType: function (rowValue) {
      this.InterfaceType = rowValue;
      this.InterfaceType == 6 && this.getCommList();
    },
    onClose: function () {
      this.addVisible = false;
    },
    GetInterfaceList: function () {
      var componentInstanceQuaternary = this;
      this.dataSource = [];
      resolveValueQuaternary().then(function (responseQuaternary) {
        componentInstanceQuaternary.refIconLoading = false;
        responseQuaternary.data.code == 200 ? (componentInstanceQuaternary.dataSource = responseQuaternary.data.list, componentInstanceQuaternary.addVisible = false) : responseQuaternary.data.code == 2001 ? componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("displayModel.ModelExist"), 3) : responseQuaternary.data.code == 2003 && componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("displayModel.AddModelFailed"), 3);
      });
    },
    AddScript: function () {
      var componentInstanceQuinary = this;
      this.PlanForm.validateFields(function (payloadValue) {
        if (!payloadValue) {
          var getFieldValueValue = componentInstanceQuinary.PlanForm.getFieldValue("InterfaceDataTemplete"),
            interfaceNameRecord = {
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
          resolveValue(interfaceNameRecord).then(function (responseQuinary) {
            responseQuinary.data.code == 2002 ? (componentInstanceQuinary.GetInterfaceList(), componentInstanceQuinary.addVisible = false, componentInstanceQuinary.$message.success(componentInstanceQuinary.$t("ISMDataTemplete.AddSuccess"), 3)) : componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("ISMDataTemplete.AddFailed"), 3);
          });
        }
      });
    },
    EditScript: function () {
      var componentInstanceSenary = this;
      this.PlanForm.validateFields(function (fieldValueSecondary) {
        if (!fieldValueSecondary) {
          var getFieldValueValueSecondary = componentInstanceSenary.PlanForm.getFieldValue("InterfaceDataTemplete"),
            uuidRecord = {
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
          resolveValueTertiary(uuidRecord).then(function (responseSenary) {
            responseSenary.data.code == 200 ? (componentInstanceSenary.GetInterfaceList(), componentInstanceSenary.addVisible = false, componentInstanceSenary.$message.success(componentInstanceSenary.$t("ISMDataTemplete.EditSuccess"), 3)) : componentInstanceSenary.$message.error(componentInstanceSenary.$t("ISMDataTemplete.EditFailed"), 3);
          });
        }
      });
    },
    GoToEdit: function (interfaceTypeValue) {
      var componentInstanceSeptenary = this;
      componentInstanceSeptenary.isCharge = false;
      this.isEdit = true;
      this.addVisible = true;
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
        } catch (localValue) {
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
          } catch (currentValueSecondary) {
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
            } catch (currentValueTertiary) {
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
              } catch (currentValueQuaternary) {} else {
                if (componentInstanceSeptenary.InterfaceType == 5) try {
                  var parsedDataQuinary = JSON.parse(interfaceTypeValue.InterfaceContent);
                  componentInstanceSeptenary.PlanForm.setFieldsValue({
                    InterfaceModbusTcpAddr: parsedDataQuinary.addr.toString(),
                    InterfaceModbusTcpPort: parsedDataQuinary.port.toString()
                  });
                } catch (currentValueQuinary) {} else {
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
                  } catch (currentValueSenary) {}
                }
              }
            }
          }
        }
      }, 200);
    },
    refresh: function () {
      this.refIconLoading = true;
      this.GetInterfaceList();
    },
    deleteRecord: function (fieldValueTertiary, fieldValueQuaternary) {
      var componentInstanceOctonary = this;
      resolveValueSecondary({
        InterfaceUuid: fieldValueTertiary,
        InterfaceType: fieldValueQuaternary
      }).then(function (responseSeptenary) {
        responseSeptenary.data.code == 200 ? (componentInstanceOctonary.GetInterfaceList(), componentInstanceOctonary.addVisible = false, componentInstanceOctonary.$message.success(componentInstanceOctonary.$t("ISMDataTemplete.DelSuccess"), 3)) : componentInstanceOctonary.$message.error(componentInstanceOctonary.$t("ISMDataTemplete.DelFailed"), 3);
      });
    }
  }
};</script>
<style>
.week-mode[data-v-40171340]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-40171340]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-40171340]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-40171340]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-40171340]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-40171340],.ant-select-dropdown-menu[data-v-40171340],.ant-select-tree[data-v-40171340]{-ms-overflow-style:none}.ant-cascader-menu[data-v-40171340]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-40171340]::-webkit-scrollbar,.ant-select-tree[data-v-40171340]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-40171340]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-40171340]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-40171340]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-40171340]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-40171340]::-webkit-scrollbar-track,.ant-select-tree[data-v-40171340]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-40171340]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-40171340]::-webkit-scrollbar-button,.ant-select-tree[data-v-40171340]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-40171340]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-40171340]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-40171340]{pointer-events:none}#nprogress .bar[data-v-40171340]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-40171340]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-40171340]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-40171340]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-40171340 .4s linear infinite;animation:nprogress-spinner-40171340 .4s linear infinite}.nprogress-custom-parent[data-v-40171340]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-40171340],.nprogress-custom-parent #nprogress .spinner[data-v-40171340]{position:absolute}@-webkit-keyframes nprogress-spinner-40171340{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-40171340{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}[data-v-40171340] .search{margin-bottom:54px}[data-v-40171340] .ant-form-item,[data-v-40171340] .ant-row .ant-form-item{margin-bottom:1px}[data-v-40171340] .fold{width:calc(100% - 216px);display:inline-block}[data-v-40171340] .operator{margin-bottom:18px}@media screen and (max-width:900px){.fold[data-v-40171340]{width:100%}}[data-v-40171340] .ant-form-item{margin-bottom:10px}[data-v-40171340] .ant-table-thead>tr>th{padding:10px 10px;overflow-wrap:break-word}[data-v-40171340] .ant-table-tbody>tr>td{padding:7px 5px;overflow-wrap:break-word}[data-v-40171340] .ant-table-thead>tr>th{color:#909399;font-weight:500;text-align:left;-webkit-transition:background .3s ease;transition:background .3s ease}
</style>
