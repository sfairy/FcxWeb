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

<script>import * as modbusApi from "@/api/services/modbusApi.js";
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as dateFormat from "@/utils/modules/dateFormat.js";
import * as routes from "@/constants/routes.js";
import * as request2 from "@/api/services/request.js";
import * as dataTemplateApi from "@/api/services/dataTemplateApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
function resolveValue(itemValue) {
  return aResult.apply(this, arguments);
}
function aResult() {
  return (aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue5(currentValue) {
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request2.request(routes.ADDINTERFACEDATA, request2.httpMethods.POST, currentValue));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue5);
  }))).apply(this, arguments);
}
function resolveValue2(fieldValue) {
  return aResult2.apply(this, arguments);
}
function aResult2() {
  return (aResult2 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue6(entryValue) {
    return regeneratorRuntime.a().wrap(function (prevValue2) {
      for (;;) switch (prevValue2.prev = prevValue2.next) {
        case 0:
          return prevValue2.abrupt("return", request2.request(routes.DELINTERFACEDATA, request2.httpMethods.POST, entryValue));
        case 1:
        case "end":
          return prevValue2.stop();
      }
    }, resolveValue6);
  }))).apply(this, arguments);
}
function resolveValue3(dataValue) {
  return aResult3.apply(this, arguments);
}
function aResult3() {
  return (aResult3 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue7(optionValue) {
    return regeneratorRuntime.a().wrap(function (prevValue3) {
      for (;;) switch (prevValue3.prev = prevValue3.next) {
        case 0:
          return prevValue3.abrupt("return", request2.request(routes.EDITINTERFACEDATA, request2.httpMethods.POST, optionValue));
        case 1:
        case "end":
          return prevValue3.stop();
      }
    }, resolveValue7);
  }))).apply(this, arguments);
}
function resolveValue4() {
  return aResult4.apply(this, arguments);
}
function aResult4() {
  return (aResult4 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue8() {
    return regeneratorRuntime.a().wrap(function (prevValue4) {
      for (;;) switch (prevValue4.prev = prevValue4.next) {
        case 0:
          return prevValue4.abrupt("return", request2.request(routes.INTERFACEDATALIST, request2.httpMethods.POST));
        case 1:
        case "end":
          return prevValue4.stop();
      }
    }, resolveValue8);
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
      that: this,
      value: 1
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
      var componentInstance2 = this;
      interfaceStatusValue.InterfaceStatus = resultValue ? 1 : 0;
      resolveValue3({
        uuid: interfaceStatusValue.InterfaceUuid,
        data: interfaceStatusValue
      }).then(function (response2) {
        response2.data.code == 200 ? (componentInstance2.GetInterfaceList(), componentInstance2.$message.success(componentInstance2.$t("dataModel.static.EditSuccess"), 3)) : componentInstance2.$message.error(componentInstance2.$t("dataModel.static.EditFailed"), 3);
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
      var componentInstance3 = this;
      this.DataTempleteList = [];
      dataTemplateApi.getSystemDataTemplete().then(function (response3) {
        response3.data.code == 200 ? componentInstance3.DataTempleteList = response3.data.list : response3.data.code == 2001 ? componentInstance3.$message.error(componentInstance3.$t("displayModel.ModelExist"), 3) : response3.data.code == 2003 && componentInstance3.$message.error(componentInstance3.$t("displayModel.AddModelFailed"), 3);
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
      var componentInstance4 = this;
      this.dataSource = [];
      resolveValue4().then(function (response4) {
        componentInstance4.refIconLoading = false;
        response4.data.code == 200 ? (componentInstance4.dataSource = response4.data.list, componentInstance4.addVisible = false) : response4.data.code == 2001 ? componentInstance4.$message.error(componentInstance4.$t("displayModel.ModelExist"), 3) : response4.data.code == 2003 && componentInstance4.$message.error(componentInstance4.$t("displayModel.AddModelFailed"), 3);
      });
    },
    AddScript: function () {
      var componentInstance5 = this;
      this.PlanForm.validateFields(function (payloadValue) {
        if (!payloadValue) {
          var getFieldValueValue = componentInstance5.PlanForm.getFieldValue("InterfaceDataTemplete"),
            interfaceNameRecord = {
              InterfaceName: componentInstance5.PlanForm.getFieldValue("InterfaceName"),
              InterfaceType: componentInstance5.InterfaceType,
              InterfaceStatus: 1,
              InterfaceDataUuid: getFieldValueValue.join(",")
            };
          if (componentInstance5.InterfaceType == 1) interfaceNameRecord.InterfaceContent = JSON.stringify({
            url: componentInstance5.PlanForm.getFieldValue("InterfaceAPIUrl"),
            type: componentInstance5.PlanForm.getFieldValue("InterfaceDataType")
          });else {
            if (componentInstance5.InterfaceType == 2) interfaceNameRecord.InterfaceContent = JSON.stringify({
              url: componentInstance5.PlanForm.getFieldValue("InterfaceAPIPushUrl"),
              type: componentInstance5.PlanForm.getFieldValue("InterfaceDataType"),
              method: parseInt(componentInstance5.PlanForm.getFieldValue("InterfaceAPIPushMethod")),
              interval: parseInt(componentInstance5.PlanForm.getFieldValue("InterfaceAPIPushInterval")),
              header: componentInstance5.HeaderList,
              cookie: componentInstance5.CookieList
            });else {
              if (componentInstance5.InterfaceType == 3) interfaceNameRecord.InterfaceContent = JSON.stringify({
                host: componentInstance5.PlanForm.getFieldValue("InterfaceMqttUrl"),
                port: componentInstance5.PlanForm.getFieldValue("InterfaceMqttPort"),
                id: componentInstance5.PlanForm.getFieldValue("InterfaceMqttID"),
                user: componentInstance5.PlanForm.getFieldValue("InterfaceMqttUser"),
                password: componentInstance5.PlanForm.getFieldValue("InterfaceMqttPw"),
                interval: parseInt(componentInstance5.PlanForm.getFieldValue("InterfaceAPIPushInterval")),
                subject: componentInstance5.PlanForm.getFieldValue("InterfaceMqttSub")
              });else {
                if (componentInstance5.InterfaceType == 4) interfaceNameRecord.InterfaceContent = JSON.stringify({
                  addr: parseInt(componentInstance5.PlanForm.getFieldValue("InterfaceIEC104Addr")),
                  port: parseInt(componentInstance5.PlanForm.getFieldValue("InterfaceIEC104Port"))
                });else {
                  if (componentInstance5.InterfaceType == 5) interfaceNameRecord.InterfaceContent = JSON.stringify({
                    addr: parseInt(componentInstance5.PlanForm.getFieldValue("InterfaceModbusTcpAddr")),
                    port: parseInt(componentInstance5.PlanForm.getFieldValue("InterfaceModbusTcpPort"))
                  });else {
                    if (componentInstance5.InterfaceType != 6) return;
                    interfaceNameRecord.InterfaceContent = JSON.stringify({
                      addr: parseInt(componentInstance5.PlanForm.getFieldValue("InterfaceModbusTcpAddr")),
                      SerialPort: componentInstance5.PlanForm.getFieldValue("SerialPort"),
                      SerialPortBaud: parseInt(componentInstance5.PlanForm.getFieldValue("SerialPortBaud")),
                      SerialPortDataBit: parseInt(componentInstance5.PlanForm.getFieldValue("SerialPortDataBit")),
                      SerialPortVerifyBit: componentInstance5.PlanForm.getFieldValue("SerialPortVerifyBit"),
                      SerialPortStopBit: componentInstance5.PlanForm.getFieldValue("SerialPortStopBit"),
                      SerialPortFlow: componentInstance5.PlanForm.getFieldValue("SerialPortFlow")
                    });
                  }
                }
              }
            }
          }
          resolveValue(interfaceNameRecord).then(function (response5) {
            response5.data.code == 2002 ? (componentInstance5.GetInterfaceList(), componentInstance5.addVisible = false, componentInstance5.$message.success(componentInstance5.$t("ISMDataTemplete.AddSuccess"), 3)) : componentInstance5.$message.error(componentInstance5.$t("ISMDataTemplete.AddFailed"), 3);
          });
        }
      });
    },
    EditScript: function () {
      var componentInstance6 = this;
      this.PlanForm.validateFields(function (valueA) {
        if (!valueA) {
          var getFieldValueValue2 = componentInstance6.PlanForm.getFieldValue("InterfaceDataTemplete"),
            uuidRecord = {
              uuid: componentInstance6.EditUUid,
              data: {
                InterfaceName: componentInstance6.PlanForm.getFieldValue("InterfaceName"),
                InterfaceType: componentInstance6.InterfaceType,
                InterfaceStatus: componentInstance6.InterfaceStatus,
                InterfaceDataUuid: getFieldValueValue2.join(",")
              }
            };
          componentInstance6.InterfaceType == 1 ? uuidRecord.data.InterfaceContent = JSON.stringify({
            url: componentInstance6.PlanForm.getFieldValue("InterfaceAPIUrl"),
            type: componentInstance6.PlanForm.getFieldValue("InterfaceDataType")
          }) : componentInstance6.InterfaceType == 2 ? uuidRecord.data.InterfaceContent = JSON.stringify({
            url: componentInstance6.PlanForm.getFieldValue("InterfaceAPIPushUrl"),
            type: componentInstance6.PlanForm.getFieldValue("InterfaceDataType"),
            method: parseInt(componentInstance6.PlanForm.getFieldValue("InterfaceAPIPushMethod")),
            interval: parseInt(componentInstance6.PlanForm.getFieldValue("InterfaceAPIPushInterval")),
            header: componentInstance6.HeaderList,
            cookie: componentInstance6.CookieList
          }) : componentInstance6.InterfaceType == 3 ? uuidRecord.data.InterfaceContent = JSON.stringify({
            host: componentInstance6.PlanForm.getFieldValue("InterfaceMqttUrl"),
            port: componentInstance6.PlanForm.getFieldValue("InterfaceMqttPort"),
            id: componentInstance6.PlanForm.getFieldValue("InterfaceMqttID"),
            user: componentInstance6.PlanForm.getFieldValue("InterfaceMqttUser"),
            password: componentInstance6.PlanForm.getFieldValue("InterfaceMqttPw"),
            interval: parseInt(componentInstance6.PlanForm.getFieldValue("InterfaceAPIPushInterval")),
            subject: componentInstance6.PlanForm.getFieldValue("InterfaceMqttSub")
          }) : componentInstance6.InterfaceType == 4 ? uuidRecord.data.InterfaceContent = JSON.stringify({
            addr: parseInt(componentInstance6.PlanForm.getFieldValue("InterfaceIEC104Addr")),
            port: parseInt(componentInstance6.PlanForm.getFieldValue("InterfaceIEC104Port"))
          }) : componentInstance6.InterfaceType == 5 ? uuidRecord.data.InterfaceContent = JSON.stringify({
            addr: parseInt(componentInstance6.PlanForm.getFieldValue("InterfaceModbusTcpAddr")),
            port: parseInt(componentInstance6.PlanForm.getFieldValue("InterfaceModbusTcpPort"))
          }) : componentInstance6.InterfaceType == 6 && (componentInstance6.getCommList(), uuidRecord.data.InterfaceContent = JSON.stringify({
            addr: parseInt(componentInstance6.PlanForm.getFieldValue("InterfaceModbusTcpAddr")),
            SerialPort: componentInstance6.PlanForm.getFieldValue("SerialPort"),
            SerialPortBaud: parseInt(componentInstance6.PlanForm.getFieldValue("SerialPortBaud")),
            SerialPortDataBit: parseInt(componentInstance6.PlanForm.getFieldValue("SerialPortDataBit")),
            SerialPortVerifyBit: componentInstance6.PlanForm.getFieldValue("SerialPortVerifyBit"),
            SerialPortStopBit: componentInstance6.PlanForm.getFieldValue("SerialPortStopBit"),
            SerialPortFlow: componentInstance6.PlanForm.getFieldValue("SerialPortFlow")
          }));
          resolveValue3(uuidRecord).then(function (response6) {
            response6.data.code == 200 ? (componentInstance6.GetInterfaceList(), componentInstance6.addVisible = false, componentInstance6.$message.success(componentInstance6.$t("ISMDataTemplete.EditSuccess"), 3)) : componentInstance6.$message.error(componentInstance6.$t("ISMDataTemplete.EditFailed"), 3);
          });
        }
      });
    },
    GoToEdit: function (interfaceTypeValue) {
      var componentInstance7 = this;
      componentInstance7.isCharge = false;
      this.isEdit = true;
      this.addVisible = true;
      componentInstance7.InterfaceType = interfaceTypeValue.InterfaceType;
      componentInstance7.EditUUid = interfaceTypeValue.InterfaceUuid;
      componentInstance7.InterfaceStatus = interfaceTypeValue.InterfaceStatus;
      setTimeout(function () {
        componentInstance7.isCharge = true;
        var derivedList = interfaceTypeValue.InterfaceDataUuid.split(",");
        if (componentInstance7.PlanForm.setFieldsValue({
          InterfaceName: interfaceTypeValue.InterfaceName,
          InterfaceType: componentInstance7.InterfaceType,
          InterfaceDataTemplete: derivedList
        }), componentInstance7.InterfaceType == 1) try {
          var parsedData = JSON.parse(interfaceTypeValue.InterfaceContent);
          componentInstance7.PlanForm.setFieldsValue({
            InterfaceAPIUrl: parsedData.url,
            InterfaceDataType: parsedData.type
          });
        } catch (localValue) {
          componentInstance7.PlanForm.setFieldsValue({
            InterfaceAPIUrl: "",
            InterfaceDataType: ""
          });
        } else {
          if (componentInstance7.InterfaceType == 2) try {
            var parsedData2 = JSON.parse(interfaceTypeValue.InterfaceContent);
            componentInstance7.PlanForm.setFieldsValue({
              InterfaceAPIPushUrl: parsedData2.url,
              InterfaceDataType: parsedData2.type,
              InterfaceAPIPushMethod: parsedData2.method,
              InterfaceAPIPushInterval: parsedData2.interval
            });
            componentInstance7.HeaderList = parsedData2.header;
            componentInstance7.CookieList = parsedData2.cookie;
          } catch (localValue2) {
            componentInstance7.HeaderList = [];
            componentInstance7.CookieList = [];
            componentInstance7.PlanForm.setFieldsValue({
              InterfaceAPIUrl: "",
              InterfaceDataType: "",
              InterfaceAPIPushMethod: "",
              InterfaceAPIPushInterval: 0
            });
          } else {
            if (componentInstance7.InterfaceType == 3) try {
              var parsedData3 = JSON.parse(interfaceTypeValue.InterfaceContent);
              componentInstance7.PlanForm.setFieldsValue({
                InterfaceMqttUrl: parsedData3.host,
                InterfaceMqttPort: parsedData3.port,
                InterfaceMqttID: parsedData3.id,
                InterfaceMqttUser: parsedData3.user,
                InterfaceMqttPw: parsedData3.password,
                InterfaceAPIPushInterval: parsedData3.interval,
                InterfaceMqttSub: parsedData3.subject
              });
            } catch (localValue3) {
              componentInstance7.HeaderList = [];
              componentInstance7.CookieList = [];
              componentInstance7.PlanForm.setFieldsValue({
                InterfaceMqttUrl: "",
                InterfaceMqttPort: "",
                InterfaceMqttID: "",
                InterfaceMqttUser: "",
                InterfaceMqttPw: "",
                InterfaceAPIPushInterval: 1000,
                InterfaceMqttSub: ""
              });
            } else {
              if (componentInstance7.InterfaceType == 4) try {
                var parsedData4 = JSON.parse(interfaceTypeValue.InterfaceContent);
                componentInstance7.PlanForm.setFieldsValue({
                  InterfaceIEC104Addr: parsedData4.addr.toString(),
                  InterfaceIEC104Port: parsedData4.port.toString()
                });
              } catch (localValue4) {} else {
                if (componentInstance7.InterfaceType == 5) try {
                  var parsedData5 = JSON.parse(interfaceTypeValue.InterfaceContent);
                  componentInstance7.PlanForm.setFieldsValue({
                    InterfaceModbusTcpAddr: parsedData5.addr.toString(),
                    InterfaceModbusTcpPort: parsedData5.port.toString()
                  });
                } catch (localValue5) {} else {
                  if (componentInstance7.InterfaceType == 6) try {
                    var parsedData6 = JSON.parse(interfaceTypeValue.InterfaceContent);
                    componentInstance7.PlanForm.setFieldsValue({
                      InterfaceModbusTcpAddr: parsedData6.addr.toString(),
                      SerialPort: parsedData6.SerialPort,
                      SerialPortBaud: parsedData6.SerialPortBaud.toString(),
                      SerialPortDataBit: parsedData6.SerialPortDataBit.toString(),
                      SerialPortVerifyBit: parsedData6.SerialPortVerifyBit,
                      SerialPortStopBit: parsedData6.SerialPortStopBit,
                      SerialPortFlow: parsedData6.SerialPortFlow
                    });
                  } catch (localValue6) {}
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
    deleteRecord: function (valueB, valueC) {
      var componentInstance8 = this;
      resolveValue2({
        InterfaceUuid: valueB,
        InterfaceType: valueC
      }).then(function (response7) {
        response7.data.code == 200 ? (componentInstance8.GetInterfaceList(), componentInstance8.addVisible = false, componentInstance8.$message.success(componentInstance8.$t("ISMDataTemplete.DelSuccess"), 3)) : componentInstance8.$message.error(componentInstance8.$t("ISMDataTemplete.DelFailed"), 3);
      });
    }
  }
};</script>
<style>
.week-mode[data-v-40171340]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-40171340]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-40171340]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-40171340]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-40171340]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-40171340],.ant-select-dropdown-menu[data-v-40171340],.ant-select-tree[data-v-40171340]{-ms-overflow-style:none}.ant-cascader-menu[data-v-40171340]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-40171340]::-webkit-scrollbar,.ant-select-tree[data-v-40171340]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-40171340]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-40171340]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-40171340]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-40171340]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-40171340]::-webkit-scrollbar-track,.ant-select-tree[data-v-40171340]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-40171340]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-40171340]::-webkit-scrollbar-button,.ant-select-tree[data-v-40171340]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-40171340]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-40171340]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-40171340]{pointer-events:none}#nprogress .bar[data-v-40171340]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-40171340]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-40171340]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-40171340]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-40171340 .4s linear infinite;animation:nprogress-spinner-40171340 .4s linear infinite}.nprogress-custom-parent[data-v-40171340]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-40171340],.nprogress-custom-parent #nprogress .spinner[data-v-40171340]{position:absolute}@-webkit-keyframes nprogress-spinner-40171340{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-40171340{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}[data-v-40171340] .search{margin-bottom:54px}[data-v-40171340] .ant-form-item,[data-v-40171340] .ant-row .ant-form-item{margin-bottom:1px}[data-v-40171340] .fold{width:calc(100% - 216px);display:inline-block}[data-v-40171340] .operator{margin-bottom:18px}@media screen and (max-width:900px){.fold[data-v-40171340]{width:100%}}[data-v-40171340] .ant-form-item{margin-bottom:10px}[data-v-40171340] .ant-table-thead>tr>th{padding:10px 10px;overflow-wrap:break-word}[data-v-40171340] .ant-table-tbody>tr>td{padding:7px 5px;overflow-wrap:break-word}[data-v-40171340] .ant-table-thead>tr>th{color:#909399;font-weight:500;text-align:left;-webkit-transition:background .3s ease;transition:background .3s ease}
</style>
