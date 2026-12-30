<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="(event397) => { addVisible=true,isEdit=false; }">
      {{ $t("dataModel.newModel") }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="(event399) => (refresh())">
        {{ $t("dataModel.refModel") }}</a-button>
      </a-space>
      <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
        <a-table rowKey="InterfaceName" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template v-for="(event417, event418) in columns">
            <template>
              <span :key="event418">
                {{ $t(event417.slotName) }}</span>
              </template>
            </template>
            <template #InterfaceType="slotProps">
              <div>
                <template v-if="1==slotProps">
                  <span>
                    {{ $t("ISMDataInterface.InterfaceUrl") }}</span>
                  </template>
                  <template v-else>
                    <template v-if="2==slotProps">
                      <span>
                        {{ $t("ISMDataInterface.InterfaceUrlPush") }}</span>
                      </template>
                      <template v-else>
                        <template v-if="3==slotProps">
                          <span>
                            {{ $t("ISMDataInterface.InterfaceMqttPush") }}</span>
                          </template>
                          <template v-else>
                            <template v-if="4==slotProps">
                              <span>
                                {{ $t("ISMDataInterface.InterfaceIEC104") }}</span>
                              </template>
                              <template v-else>
                                <template v-if="5==slotProps">
                                  <span>
                                    {{ $t("ISMDataInterface.InterfaceModbusTcp") }}</span>
                                  </template>
                                  <template v-else>
                                    <template v-if="6==slotProps">
                                      <span>
                                        {{ $t("ISMDataInterface.InterfaceModbusRTU") }}</span>
                                      </template>
                                      <template v-else>
                                      </template>
                                    </template>
                                  </template>
                                </template>
                              </template>
                            </template>
                          </div>
                        </template>
                        <template #InterfaceStatus="slotProps">
                          <div>
                            <a-switch :checked="0!=slotProps" @change="(event407) => (onChangeStatus(event407,slotIndex))">
                              <a-icon slot="checkedChildren" type="check">
                              </a-icon>
                              <a-icon slot="unCheckedChildren" type="close">
                              </a-icon>
                            </a-switch>
                          </div>
                        </template>
                        <template #action="slotProps">
                          <div>
                            <a style="color: #13C2C2" @click="(event413) => (GoToEdit(slotIndex))">
                              <a-icon type="edit">
                              </a-icon>
                              {{ $t("dataModel.modelDetail") }}</a>
                              |
                              <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event415) => (deleteRecord(slotIndex.InterfaceUuid,slotIndex.InterfaceType))">
                                <a-icon slot="icon" type="question-circle-o" style="color: red">
                                </a-icon>
                                <a-icon type="delete" theme="twoTone" two-tone-color="#eb2f96">
                                </a-icon>
                                <a style="color: #eb2f96">
                                  {{ $t("dataModel.delete") }}</a>
                                </a-popconfirm>
                              </div>
                            </template>
                          </a-table>
                        </a-spin>
                        <a-drawer :title="isEdit?$t(&quot;ISMDataInterface.editData&quot;):$t(&quot;ISMDataInterface.addData&quot;)" width="800" :visible="addVisible" :body-style="{paddingBottom:&quot;80px&quot;}" @close="onClose">
                          <a-form :form="PlanForm" layout="vertical">
                            <a-row gutter="16">
                              <a-col span="8">
                                <a-form-item :label="$t(&quot;ISMDataInterface.InterfaceName&quot;)">
                                  <a-input autocomplete="autocomplete" v-decorator="[&quot;InterfaceName&quot;,{rules:[{required:true,message:$t(&quot;ISMDataInterface.InterfaceName&quot;),whitespace:true}]}]">
                                  </a-input>
                                </a-form-item>
                              </a-col>
                              <a-col span="8">
                                <a-form-item :label="$t(&quot;ISMDataInterface.InterfaceType&quot;)">
                                  <a-select v-decorator="[&quot;InterfaceType&quot;,{rules:[{required:true,message:$t(&quot;ISMDataInterface.InterfaceType&quot;)}]}]" @change="changeInterfaceType">
                                  </a-select>
                                </a-form-item>
                              </a-col>
                              <a-col span="8">
                                <a-form-item :label="$t(&quot;ISMDataInterface.InterfaceDataTemplete&quot;)">
                                  <a-select mode="multiple" v-decorator="[&quot;InterfaceDataTemplete&quot;,{rules:[{required:true,message:$t(&quot;ISMDataInterface.InterfaceDataTemplete&quot;)}]}]">
                                  </a-select>
                                </a-form-item>
                              </a-col>
                            </a-row>
                            <template v-if="1==InterfaceType">
                              <a-row gutter="16">
                                <a-col span="12">
                                  <a-form-item :label="$t(&quot;ISMDataInterface.InterfaceAPIUrl&quot;)">
                                    <a-input autocomplete="autocomplete" v-decorator="[&quot;InterfaceAPIUrl&quot;,{rules:[{required:true,message:$t(&quot;ISMDataInterface.InterfaceAPIUrl&quot;),whitespace:true}]}]">
                                    </a-input>
                                  </a-form-item>
                                </a-col>
                                <a-col span="12">
                                  <a-form-item :label="$t(&quot;ISMDataInterface.InterfaceDataType&quot;)">
                                    <a-select v-decorator="[&quot;InterfaceDataType&quot;,{rules:[{required:true,message:$t(&quot;ISMDataInterface.InterfaceDataType&quot;)}]}]">
                                    </a-select>
                                  </a-form-item>
                                </a-col>
                              </a-row>
                            </template>
                            <template v-else>
                            </template>
                            <template v-if="2==InterfaceType">
                              <a-row gutter="16">
                                <a-col span="8">
                                  <a-form-item :label="$t(&quot;ISMDataInterface.InterfaceAPIPushUrl&quot;)">
                                    <a-input autocomplete="autocomplete" v-decorator="[&quot;InterfaceAPIPushUrl&quot;,{rules:[{required:true,message:$t(&quot;ISMDataInterface.InterfaceAPIUrl&quot;),whitespace:true}]}]">
                                    </a-input>
                                  </a-form-item>
                                </a-col>
                                <a-col span="5">
                                  <a-form-item :label="$t(&quot;ISMDataInterface.InterfaceAPIPushMethod&quot;)">
                                    <a-select v-decorator="[&quot;InterfaceAPIPushMethod&quot;,{rules:[{required:true,message:$t(&quot;ISMDataInterface.InterfaceAPIPushMethod&quot;)}]}]">
                                    </a-select>
                                  </a-form-item>
                                </a-col>
                                <a-col span="5">
                                  <a-form-item :label="$t(&quot;ISMDataInterface.InterfaceDataType&quot;)">
                                    <a-select v-decorator="[&quot;InterfaceDataType&quot;,{rules:[{required:true,message:$t(&quot;ISMDataInterface.InterfaceDataType&quot;)}]}]">
                                    </a-select>
                                  </a-form-item>
                                </a-col>
                                <a-col span="5">
                                  <a-form-item :label="$t(&quot;ISMDataInterface.InterfaceAPIPushInterval&quot;)">
                                    <a-input v-decorator="[&quot;InterfaceAPIPushInterval&quot;,{rules:[{required:true,message:$t(&quot;ISMDataInterface.InterfaceAPIPushInterval&quot;)}]}]">
                                    </a-input>
                                  </a-form-item>
                                </a-col>
                              </a-row>
                            </template>
                            <template v-else>
                            </template>
                            <template v-if="2==InterfaceType">
                              <a-row gutter="16">
                                <a-card :title="$t(&quot;ISMDataInterface.InterfaceAPIPushHeader&quot;)">
                                  <a slot="extra" @click="addHeader">
                                    {{ $t("ISMDataInterface.InterfaceAPIPushHeaderAdd") }}</a>
                                    <template v-for="(event441, event442) in HeaderList">
                                      <div :key="event442">
                                        <a-col span="7">
                                          <a-form-item :label="$t(&quot;ISMDataInterface.InterfaceAPIPushHeaderName&quot;)">
                                            <a-input autocomplete="autocomplete" v-model="device.HeaderName">
                                            </a-input>
                                          </a-form-item>
                                        </a-col>
                                        <a-col span="7">
                                          <a-form-item :label="$t(&quot;ISMDataInterface.InterfaceAPIPushHeaderValue&quot;)">
                                            <a-input autocomplete="autocomplete" v-model="device.HeaderValue">
                                            </a-input>
                                          </a-form-item>
                                        </a-col>
                                        <a-col span="7">
                                          <a-form-item :label="$t(&quot;ISMDataInterface.InterfaceAPIPushHeaderDes&quot;)">
                                            <a-input autocomplete="autocomplete" v-model="device.HeaderDes">
                                            </a-input>
                                          </a-form-item>
                                        </a-col>
                                        <a-col span="3">
                                          <a-form-item :label="$t(&quot;ISMDataInterface.InterfaceAPIPushHeaderOpt&quot;)">
                                            <a-button @click="(event451) => (DelHeader(event442))">
                                              {{ $t("ISMDataInterface.InterfaceAPIPushHeaderDel") }}</a-button>
                                            </a-form-item>
                                          </a-col>
                                        </div>
                                      </template>
                                    </a-card>
                                  </a-row>
                                </template>
                                <template v-else>
                                </template>
                                <template v-if="2==InterfaceType">
                                  <a-row gutter="16" style="margin-top: 10px">
                                    <a-card :title="$t(&quot;ISMDataInterface.InterfaceAPIPushCookie&quot;)">
                                      <a slot="extra" @click="addCookie">
                                        {{ $t("ISMDataInterface.InterfaceAPIPushHeaderAdd") }}</a>
                                        <template v-for="(event453, event454) in CookieList">
                                          <div :key="event454">
                                            <a-col span="7">
                                              <a-form-item :label="$t(&quot;ISMDataInterface.InterfaceAPIPushHeaderName&quot;)">
                                                <a-input autocomplete="autocomplete" v-model="device.CookieName">
                                                </a-input>
                                              </a-form-item>
                                            </a-col>
                                            <a-col span="7">
                                              <a-form-item :label="$t(&quot;ISMDataInterface.InterfaceAPIPushHeaderValue&quot;)">
                                                <a-input autocomplete="autocomplete" v-model="device.CookieValue">
                                                </a-input>
                                              </a-form-item>
                                            </a-col>
                                            <a-col span="7">
                                              <a-form-item :label="$t(&quot;ISMDataInterface.InterfaceAPIPushHeaderDes&quot;)">
                                                <a-input autocomplete="autocomplete" v-model="device.CookieDes">
                                                </a-input>
                                              </a-form-item>
                                            </a-col>
                                            <a-col span="3">
                                              <a-form-item :label="$t(&quot;ISMDataInterface.InterfaceAPIPushHeaderOpt&quot;)">
                                                <a-button @click="(event463) => (DelCookie(event454))">
                                                  {{ $t("ISMDataInterface.InterfaceAPIPushHeaderDel") }}</a-button>
                                                </a-form-item>
                                              </a-col>
                                            </div>
                                          </template>
                                        </a-card>
                                      </a-row>
                                    </template>
                                    <template v-else>
                                    </template>
                                    <template v-if="3==InterfaceType">
                                      <a-row gutter="16">
                                        <a-col span="8">
                                          <a-form-item :label="$t(&quot;ISMDataInterface.InterfaceMqttUrl&quot;)">
                                            <a-input autocomplete="autocomplete" v-decorator="[&quot;InterfaceMqttUrl&quot;,{rules:[{required:true,message:$t(&quot;ISMDataInterface.InterfaceMqttUrl&quot;),whitespace:true}]}]">
                                            </a-input>
                                          </a-form-item>
                                        </a-col>
                                        <a-col span="8">
                                          <a-form-item :label="$t(&quot;ISMDataInterface.InterfaceMqttPort&quot;)">
                                            <a-input autocomplete="autocomplete" v-decorator="[&quot;InterfaceMqttPort&quot;,{rules:[{required:true,message:$t(&quot;ISMDataInterface.InterfaceMqttPort&quot;),whitespace:true}]}]">
                                            </a-input>
                                          </a-form-item>
                                        </a-col>
                                        <a-col span="8">
                                          <a-form-item :label="$t(&quot;ISMDataInterface.InterfaceMqttID&quot;)">
                                            <a-input autocomplete="autocomplete" v-decorator="[&quot;InterfaceMqttID&quot;,{rules:[{required:true,message:$t(&quot;ISMDataInterface.InterfaceMqttID&quot;),whitespace:true}]}]">
                                            </a-input>
                                          </a-form-item>
                                        </a-col>
                                        <a-col span="8">
                                          <a-form-item :label="$t(&quot;ISMDataInterface.InterfaceMqttUser&quot;)">
                                            <a-input autocomplete="autocomplete" v-decorator="[&quot;InterfaceMqttUser&quot;,{rules:[{required:false,message:$t(&quot;ISMDataInterface.InterfaceMqttUser&quot;),whitespace:true}]}]">
                                            </a-input>
                                          </a-form-item>
                                        </a-col>
                                        <a-col span="8">
                                          <a-form-item :label="$t(&quot;ISMDataInterface.InterfaceMqttPw&quot;)">
                                            <a-input autocomplete="autocomplete" v-decorator="[&quot;InterfaceMqttPw&quot;,{rules:[{required:false,message:$t(&quot;ISMDataInterface.InterfaceMqttPw&quot;),whitespace:true}]}]">
                                            </a-input>
                                          </a-form-item>
                                        </a-col>
                                        <a-col span="8">
                                          <a-form-item :label="$t(&quot;ISMDataInterface.InterfaceAPIPushInterval&quot;)">
                                            <a-input v-decorator="[&quot;InterfaceAPIPushInterval&quot;,{rules:[{required:true,message:$t(&quot;ISMDataInterface.InterfaceAPIPushInterval&quot;)}]}]">
                                            </a-input>
                                          </a-form-item>
                                        </a-col>
                                      </a-row>
                                    </template>
                                    <template v-else>
                                    </template>
                                    <template v-if="3==InterfaceType">
                                      <a-row gutter="16">
                                        <a-col span="24">
                                          <a-form-item>
                                            <span slot="label">
                                              {{ " "+$t("ISMDataInterface.InterfaceMqttSub")+"\xA0 " }}
                                              <a-tooltip :title="$t(&quot;ISMDataInterface.InterfaceMqttSubTips&quot;)">
                                                <a-icon type="question-circle-o">
                                                </a-icon>
                                              </a-tooltip>
                                            </span>
                                            <a-input autocomplete="autocomplete" v-decorator="[&quot;InterfaceMqttSub&quot;,{rules:[{required:true,message:$t(&quot;ISMDataInterface.InterfaceMqttSub&quot;),whitespace:true}]}]">
                                            </a-input>
                                          </a-form-item>
                                        </a-col>
                                      </a-row>
                                    </template>
                                    <template v-else>
                                    </template>
                                    <template v-if="4==InterfaceType">
                                      <a-row gutter="16">
                                        <a-col span="8">
                                          <a-form-item :label="$t(&quot;ISMDataInterface.InterfaceIEC104Port&quot;)">
                                            <a-input autocomplete="autocomplete" v-decorator="[&quot;InterfaceIEC104Port&quot;,{rules:[{required:true,message:$t(&quot;ISMDataInterface.InterfaceIEC104Port&quot;),whitespace:true}]}]">
                                            </a-input>
                                          </a-form-item>
                                        </a-col>
                                        <a-col span="8">
                                          <a-form-item :label="$t(&quot;ISMDataInterface.InterfaceIEC104Addr&quot;)">
                                            <a-input autocomplete="autocomplete" v-decorator="[&quot;InterfaceIEC104Addr&quot;,{rules:[{required:true,message:$t(&quot;ISMDataInterface.InterfaceIEC104Addr&quot;),whitespace:true}]}]">
                                            </a-input>
                                          </a-form-item>
                                        </a-col>
                                      </a-row>
                                    </template>
                                    <template v-else>
                                    </template>
                                    <template v-if="5==InterfaceType">
                                      <a-row gutter="16">
                                        <a-col span="8">
                                          <a-form-item :label="$t(&quot;ISMDataInterface.InterfaceModbusTcpPort&quot;)">
                                            <a-input autocomplete="autocomplete" v-decorator="[&quot;InterfaceModbusTcpPort&quot;,{rules:[{required:true,message:$t(&quot;ISMDataInterface.InterfaceModbusTcpPort&quot;),whitespace:true}]}]">
                                            </a-input>
                                          </a-form-item>
                                        </a-col>
                                        <a-col span="8">
                                          <a-form-item :label="$t(&quot;ISMDataInterface.InterfaceModbusTcpAddr&quot;)">
                                            <a-input autocomplete="autocomplete" v-decorator="[&quot;InterfaceModbusTcpAddr&quot;,{rules:[{required:true,message:$t(&quot;ISMDataInterface.InterfaceModbusTcpAddr&quot;),whitespace:true}]}]">
                                            </a-input>
                                          </a-form-item>
                                        </a-col>
                                      </a-row>
                                    </template>
                                    <template v-else>
                                    </template>
                                    <template v-if="6==InterfaceType">
                                      <a-row gutter="24">
                                        <a-col span="8">
                                          <a-form-item :label="$t(&quot;ISMDataInterface.InterfaceModbusTcpAddr&quot;)">
                                            <a-input autocomplete="autocomplete" v-decorator="[&quot;InterfaceModbusTcpAddr&quot;,{rules:[{required:true,message:$t(&quot;ISMDataInterface.InterfaceModbusTcpAddr&quot;),whitespace:true}]}]">
                                            </a-input>
                                          </a-form-item>
                                        </a-col>
                                        <a-col span="8">
                                          <a-form-item :label="$t(&quot;dataModel.modbusModel.SerialConnection&quot;)">
                                            <a-select v-decorator="[&quot;SerialPort&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.SerialConnection&quot;),whitespace:true}]}]">
                                            </a-select>
                                          </a-form-item>
                                        </a-col>
                                        <a-col span="8">
                                          <a-form-item :label="$t(&quot;dataModel.modbusModel.SerialBaud&quot;)">
                                            <a-select v-decorator="[&quot;SerialPortBaud&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.SerialBaud&quot;),whitespace:true}]}]">
                                            </a-select>
                                          </a-form-item>
                                        </a-col>
                                        <a-col span="8">
                                          <a-form-item :label="$t(&quot;dataModel.modbusModel.SerialPortDataBit&quot;)">
                                            <a-select v-decorator="[&quot;SerialPortDataBit&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.SerialPortDataBit&quot;),whitespace:true}]}]">
                                            </a-select>
                                          </a-form-item>
                                        </a-col>
                                        <a-col span="8">
                                          <a-form-item :label="$t(&quot;dataModel.modbusModel.SerialPortVerifyBit&quot;)">
                                            <a-select v-decorator="[&quot;SerialPortVerifyBit&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.SerialPortVerifyBit&quot;),whitespace:true}]}]">
                                            </a-select>
                                          </a-form-item>
                                        </a-col>
                                        <a-col span="8">
                                          <a-form-item :label="$t(&quot;dataModel.modbusModel.SerialPortStopBit&quot;)">
                                            <a-select v-decorator="[&quot;SerialPortStopBit&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.SerialPortStopBit&quot;),whitespace:true}]}]">
                                            </a-select>
                                          </a-form-item>
                                        </a-col>
                                        <a-col span="8">
                                          <a-form-item :label="$t(&quot;dataModel.modbusModel.SerialPortFlow&quot;)">
                                            <a-select v-decorator="[&quot;SerialPortFlow&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.SerialPortFlow&quot;),whitespace:true}]}]">
                                            </a-select>
                                          </a-form-item>
                                        </a-col>
                                      </a-row>
                                    </template>
                                    <template v-else>
                                    </template>
                                  </a-form>
                                  <div :style="{position:&quot;absolute&quot;,right:0,bottom:0,width:&quot;100%&quot;,borderTop:&quot;1px solid #e9e9e9&quot;,padding:&quot;10px 16px&quot;,background:&quot;#fff&quot;,textAlign:&quot;right&quot;,zIndex:1}">
                                    <template v-if="isEdit">
                                    </template>
                                    <template v-else>
                                      <a-button :style="{marginRight:&quot;8px&quot;}" type="primary" @click="(event477) => (AddScript())">
                                        {{ " "+$t("TaskPlan.TaskAdd")+" " }}</a-button>
                                      </template>
                                      <template v-if="isEdit">
                                        <a-button :style="{marginRight:&quot;8px&quot;}" type="primary" @click="(event479) => (EditScript())">
                                          {{ " "+$t("TaskPlan.TaskEdit")+" " }}</a-button>
                                        </template>
                                        <template v-else>
                                        </template>
                                        <a-button @click="onClose">
                                          {{ " "+$t("device.CancelButton")+" " }}</a-button>
                                        </div>
                                      </a-drawer>
                                    </a-card>
</template>

<script>import * as module_240 from "@/api/services/63c5.js";
import * as module_241 from "@/utils/modules/cf45.js";
import * as module_242 from "@/utils/runtime/c7eb.js";
import * as module_243 from "@/utils/runtime/1da1.js";
import * as module_244 from "@/constants/routes.js";
import * as module_245 from "@/api/services/b775.js";
import * as module_254 from "@/api/services/8851.js";
import * as module_256 from "@/utils/modules/2877.js";
import * as __inline_63c5 from "@/api/services/63c5.js";
import * as __inline_8851 from "@/api/services/8851.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_b021 from "@/constants/modules/b021.js";
function fn246(param279) {
  return fn247.apply(this, arguments);
}
function fn247() {
  return (fn247 = module_243.a(module_242.a().mark(function fn282(param281) {
    return module_242.a().wrap(function (param285) {
      for (;;) switch (param285.prev = param285.next) {
        case 0:
          return param285.abrupt("return", module_245.g(module_244.ADDINTERFACEDATA, module_245.b.POST, param281));
        case 1:
        case "end":
          return param285.stop();
      }
    }, fn282);
  }))).apply(this, arguments);
}
function fn248(param287) {
  return fn249.apply(this, arguments);
}
function fn249() {
  return (fn249 = module_243.a(module_242.a().mark(function fn290(param289) {
    return module_242.a().wrap(function (param293) {
      for (;;) switch (param293.prev = param293.next) {
        case 0:
          return param293.abrupt("return", module_245.g(module_244.DELINTERFACEDATA, module_245.b.POST, param289));
        case 1:
        case "end":
          return param293.stop();
      }
    }, fn290);
  }))).apply(this, arguments);
}
function fn250(param295) {
  return fn251.apply(this, arguments);
}
function fn251() {
  return (fn251 = module_243.a(module_242.a().mark(function fn298(param297) {
    return module_242.a().wrap(function (param301) {
      for (;;) switch (param301.prev = param301.next) {
        case 0:
          return param301.abrupt("return", module_245.g(module_244.EDITINTERFACEDATA, module_245.b.POST, param297));
        case 1:
        case "end":
          return param301.stop();
      }
    }, fn298);
  }))).apply(this, arguments);
}
function fn252() {
  return fn253.apply(this, arguments);
}
function fn253() {
  return (fn253 = module_243.a(module_242.a().mark(function fn303() {
    return module_242.a().wrap(function (param305) {
      for (;;) switch (param305.prev = param305.next) {
        case 0:
          return param305.abrupt("return", module_245.g(module_244.INTERFACEDATALIST, module_245.b.POST));
        case 1:
        case "end":
          return param305.stop();
      }
    }, fn303);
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
    formatDate: function (param307) {
      return module_241.a(param307, "yyyy-MM-dd hh:mm:ss");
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
      var vm309 = this;
      vm309.messageShowLoad = true;
      this.$nextTick(function () {
        vm309.PlanForm.setFieldsValue({
          SerialPort: vm309.COMList[0],
          SerialPortBaud: "9600",
          SerialPortDataBit: "8",
          SerialPortVerifyBit: "None",
          SerialPortStopBit: "1",
          SerialPortFlow: "None"
        });
      });
      module_240.a().then(function (param311) {
        vm309.COMList = param311.data;
        vm309.PlanForm.setFieldsValue({
          SerialPort: vm309.COMList[0],
          SerialPortBaud: "9600",
          SerialPortDataBit: "8",
          SerialPortVerifyBit: "None",
          SerialPortStopBit: "1",
          SerialPortFlow: "None"
        });
        vm309.messageShowLoad = false;
      });
    },
    onChangeStatus: function (param313, param314) {
      var vm315 = this;
      param314.InterfaceStatus = param313 ? 1 : 0;
      fn250({
        uuid: param314.InterfaceUuid,
        data: param314
      }).then(function (param319) {
        param319.data.code == 200 ? (vm315.GetInterfaceList(), vm315.$message.success(vm315.$t("dataModel.static.EditSuccess"), 3)) : vm315.$message.error(vm315.$t("dataModel.static.EditFailed"), 3);
      });
    },
    addHeader: function () {
      this.HeaderList.push({
        HeaderName: "",
        HeaderValue: "",
        HeaderDes: ""
      });
    },
    DelHeader: function (param321) {
      this.HeaderList.splice(param321, 1);
    },
    addCookie: function () {
      this.CookieList.push({
        CookieName: "",
        CookieValue: "",
        CookieDes: ""
      });
    },
    DelCookie: function (param323) {
      this.CookieList.splice(param323, 1);
    },
    GetTempleteList: function () {
      var vm325 = this;
      this.DataTempleteList = [];
      module_254.d().then(function (param327) {
        param327.data.code == 200 ? vm325.DataTempleteList = param327.data.list : param327.data.code == 2001 ? vm325.$message.error(vm325.$t("displayModel.ModelExist"), 3) : param327.data.code == 2003 && vm325.$message.error(vm325.$t("displayModel.AddModelFailed"), 3);
      });
    },
    changeInterfaceType: function (param329) {
      this.InterfaceType = param329;
      this.InterfaceType == 6 && this.getCommList();
    },
    onClose: function () {
      this.addVisible = false;
    },
    GetInterfaceList: function () {
      var vm331 = this;
      this.dataSource = [];
      fn252().then(function (param333) {
        vm331.refIconLoading = false;
        param333.data.code == 200 ? (vm331.dataSource = param333.data.list, vm331.addVisible = false) : param333.data.code == 2001 ? vm331.$message.error(vm331.$t("displayModel.ModelExist"), 3) : param333.data.code == 2003 && vm331.$message.error(vm331.$t("displayModel.AddModelFailed"), 3);
      });
    },
    AddScript: function () {
      var vm335 = this;
      this.PlanForm.validateFields(function (param337) {
        if (!param337) {
          var local338 = vm335.PlanForm.getFieldValue("InterfaceDataTemplete"),
            record339 = {
              InterfaceName: vm335.PlanForm.getFieldValue("InterfaceName"),
              InterfaceType: vm335.InterfaceType,
              InterfaceStatus: 1,
              InterfaceDataUuid: local338.join(",")
            };
          if (vm335.InterfaceType == 1) record339.InterfaceContent = JSON.stringify({
            url: vm335.PlanForm.getFieldValue("InterfaceAPIUrl"),
            type: vm335.PlanForm.getFieldValue("InterfaceDataType")
          });else {
            if (vm335.InterfaceType == 2) record339.InterfaceContent = JSON.stringify({
              url: vm335.PlanForm.getFieldValue("InterfaceAPIPushUrl"),
              type: vm335.PlanForm.getFieldValue("InterfaceDataType"),
              method: parseInt(vm335.PlanForm.getFieldValue("InterfaceAPIPushMethod")),
              interval: parseInt(vm335.PlanForm.getFieldValue("InterfaceAPIPushInterval")),
              header: vm335.HeaderList,
              cookie: vm335.CookieList
            });else {
              if (vm335.InterfaceType == 3) record339.InterfaceContent = JSON.stringify({
                host: vm335.PlanForm.getFieldValue("InterfaceMqttUrl"),
                port: vm335.PlanForm.getFieldValue("InterfaceMqttPort"),
                id: vm335.PlanForm.getFieldValue("InterfaceMqttID"),
                user: vm335.PlanForm.getFieldValue("InterfaceMqttUser"),
                password: vm335.PlanForm.getFieldValue("InterfaceMqttPw"),
                interval: parseInt(vm335.PlanForm.getFieldValue("InterfaceAPIPushInterval")),
                subject: vm335.PlanForm.getFieldValue("InterfaceMqttSub")
              });else {
                if (vm335.InterfaceType == 4) record339.InterfaceContent = JSON.stringify({
                  addr: parseInt(vm335.PlanForm.getFieldValue("InterfaceIEC104Addr")),
                  port: parseInt(vm335.PlanForm.getFieldValue("InterfaceIEC104Port"))
                });else {
                  if (vm335.InterfaceType == 5) record339.InterfaceContent = JSON.stringify({
                    addr: parseInt(vm335.PlanForm.getFieldValue("InterfaceModbusTcpAddr")),
                    port: parseInt(vm335.PlanForm.getFieldValue("InterfaceModbusTcpPort"))
                  });else {
                    if (vm335.InterfaceType != 6) return;
                    record339.InterfaceContent = JSON.stringify({
                      addr: parseInt(vm335.PlanForm.getFieldValue("InterfaceModbusTcpAddr")),
                      SerialPort: vm335.PlanForm.getFieldValue("SerialPort"),
                      SerialPortBaud: parseInt(vm335.PlanForm.getFieldValue("SerialPortBaud")),
                      SerialPortDataBit: parseInt(vm335.PlanForm.getFieldValue("SerialPortDataBit")),
                      SerialPortVerifyBit: vm335.PlanForm.getFieldValue("SerialPortVerifyBit"),
                      SerialPortStopBit: vm335.PlanForm.getFieldValue("SerialPortStopBit"),
                      SerialPortFlow: vm335.PlanForm.getFieldValue("SerialPortFlow")
                    });
                  }
                }
              }
            }
          }
          fn246(record339).then(function (param343) {
            param343.data.code == 2002 ? (vm335.GetInterfaceList(), vm335.addVisible = false, vm335.$message.success(vm335.$t("ISMDataTemplete.AddSuccess"), 3)) : vm335.$message.error(vm335.$t("ISMDataTemplete.AddFailed"), 3);
          });
        }
      });
    },
    EditScript: function () {
      var vm345 = this;
      this.PlanForm.validateFields(function (param347) {
        if (!param347) {
          var local348 = vm345.PlanForm.getFieldValue("InterfaceDataTemplete"),
            record349 = {
              uuid: vm345.EditUUid,
              data: {
                InterfaceName: vm345.PlanForm.getFieldValue("InterfaceName"),
                InterfaceType: vm345.InterfaceType,
                InterfaceStatus: vm345.InterfaceStatus,
                InterfaceDataUuid: local348.join(",")
              }
            };
          vm345.InterfaceType == 1 ? record349.data.InterfaceContent = JSON.stringify({
            url: vm345.PlanForm.getFieldValue("InterfaceAPIUrl"),
            type: vm345.PlanForm.getFieldValue("InterfaceDataType")
          }) : vm345.InterfaceType == 2 ? record349.data.InterfaceContent = JSON.stringify({
            url: vm345.PlanForm.getFieldValue("InterfaceAPIPushUrl"),
            type: vm345.PlanForm.getFieldValue("InterfaceDataType"),
            method: parseInt(vm345.PlanForm.getFieldValue("InterfaceAPIPushMethod")),
            interval: parseInt(vm345.PlanForm.getFieldValue("InterfaceAPIPushInterval")),
            header: vm345.HeaderList,
            cookie: vm345.CookieList
          }) : vm345.InterfaceType == 3 ? record349.data.InterfaceContent = JSON.stringify({
            host: vm345.PlanForm.getFieldValue("InterfaceMqttUrl"),
            port: vm345.PlanForm.getFieldValue("InterfaceMqttPort"),
            id: vm345.PlanForm.getFieldValue("InterfaceMqttID"),
            user: vm345.PlanForm.getFieldValue("InterfaceMqttUser"),
            password: vm345.PlanForm.getFieldValue("InterfaceMqttPw"),
            interval: parseInt(vm345.PlanForm.getFieldValue("InterfaceAPIPushInterval")),
            subject: vm345.PlanForm.getFieldValue("InterfaceMqttSub")
          }) : vm345.InterfaceType == 4 ? record349.data.InterfaceContent = JSON.stringify({
            addr: parseInt(vm345.PlanForm.getFieldValue("InterfaceIEC104Addr")),
            port: parseInt(vm345.PlanForm.getFieldValue("InterfaceIEC104Port"))
          }) : vm345.InterfaceType == 5 ? record349.data.InterfaceContent = JSON.stringify({
            addr: parseInt(vm345.PlanForm.getFieldValue("InterfaceModbusTcpAddr")),
            port: parseInt(vm345.PlanForm.getFieldValue("InterfaceModbusTcpPort"))
          }) : vm345.InterfaceType == 6 && (vm345.getCommList(), record349.data.InterfaceContent = JSON.stringify({
            addr: parseInt(vm345.PlanForm.getFieldValue("InterfaceModbusTcpAddr")),
            SerialPort: vm345.PlanForm.getFieldValue("SerialPort"),
            SerialPortBaud: parseInt(vm345.PlanForm.getFieldValue("SerialPortBaud")),
            SerialPortDataBit: parseInt(vm345.PlanForm.getFieldValue("SerialPortDataBit")),
            SerialPortVerifyBit: vm345.PlanForm.getFieldValue("SerialPortVerifyBit"),
            SerialPortStopBit: vm345.PlanForm.getFieldValue("SerialPortStopBit"),
            SerialPortFlow: vm345.PlanForm.getFieldValue("SerialPortFlow")
          }));
          fn250(record349).then(function (param353) {
            param353.data.code == 200 ? (vm345.GetInterfaceList(), vm345.addVisible = false, vm345.$message.success(vm345.$t("ISMDataTemplete.EditSuccess"), 3)) : vm345.$message.error(vm345.$t("ISMDataTemplete.EditFailed"), 3);
          });
        }
      });
    },
    GoToEdit: function (param355) {
      var vm356 = this;
      vm356.isCharge = false;
      this.isEdit = true;
      this.addVisible = true;
      vm356.InterfaceType = param355.InterfaceType;
      vm356.EditUUid = param355.InterfaceUuid;
      vm356.InterfaceStatus = param355.InterfaceStatus;
      setTimeout(function () {
        vm356.isCharge = true;
        var local359 = param355.InterfaceDataUuid.split(",");
        if (vm356.PlanForm.setFieldsValue({
          InterfaceName: param355.InterfaceName,
          InterfaceType: vm356.InterfaceType,
          InterfaceDataTemplete: local359
        }), vm356.InterfaceType == 1) try {
          var local360 = JSON.parse(param355.InterfaceContent);
          vm356.PlanForm.setFieldsValue({
            InterfaceAPIUrl: local360.url,
            InterfaceDataType: local360.type
          });
        } catch (local373) {
          vm356.PlanForm.setFieldsValue({
            InterfaceAPIUrl: "",
            InterfaceDataType: ""
          });
        } else {
          if (vm356.InterfaceType == 2) try {
            var local361 = JSON.parse(param355.InterfaceContent);
            vm356.PlanForm.setFieldsValue({
              InterfaceAPIPushUrl: local361.url,
              InterfaceDataType: local361.type,
              InterfaceAPIPushMethod: local361.method,
              InterfaceAPIPushInterval: local361.interval
            });
            vm356.HeaderList = local361.header;
            vm356.CookieList = local361.cookie;
          } catch (local375) {
            vm356.HeaderList = [];
            vm356.CookieList = [];
            vm356.PlanForm.setFieldsValue({
              InterfaceAPIUrl: "",
              InterfaceDataType: "",
              InterfaceAPIPushMethod: "",
              InterfaceAPIPushInterval: 0
            });
          } else {
            if (vm356.InterfaceType == 3) try {
              var local362 = JSON.parse(param355.InterfaceContent);
              vm356.PlanForm.setFieldsValue({
                InterfaceMqttUrl: local362.host,
                InterfaceMqttPort: local362.port,
                InterfaceMqttID: local362.id,
                InterfaceMqttUser: local362.user,
                InterfaceMqttPw: local362.password,
                InterfaceAPIPushInterval: local362.interval,
                InterfaceMqttSub: local362.subject
              });
            } catch (local377) {
              vm356.HeaderList = [];
              vm356.CookieList = [];
              vm356.PlanForm.setFieldsValue({
                InterfaceMqttUrl: "",
                InterfaceMqttPort: "",
                InterfaceMqttID: "",
                InterfaceMqttUser: "",
                InterfaceMqttPw: "",
                InterfaceAPIPushInterval: 1000,
                InterfaceMqttSub: ""
              });
            } else {
              if (vm356.InterfaceType == 4) try {
                var local363 = JSON.parse(param355.InterfaceContent);
                vm356.PlanForm.setFieldsValue({
                  InterfaceIEC104Addr: local363.addr.toString(),
                  InterfaceIEC104Port: local363.port.toString()
                });
              } catch (local379) {} else {
                if (vm356.InterfaceType == 5) try {
                  var local364 = JSON.parse(param355.InterfaceContent);
                  vm356.PlanForm.setFieldsValue({
                    InterfaceModbusTcpAddr: local364.addr.toString(),
                    InterfaceModbusTcpPort: local364.port.toString()
                  });
                } catch (local381) {} else {
                  if (vm356.InterfaceType == 6) try {
                    var local365 = JSON.parse(param355.InterfaceContent);
                    vm356.PlanForm.setFieldsValue({
                      InterfaceModbusTcpAddr: local365.addr.toString(),
                      SerialPort: local365.SerialPort,
                      SerialPortBaud: local365.SerialPortBaud.toString(),
                      SerialPortDataBit: local365.SerialPortDataBit.toString(),
                      SerialPortVerifyBit: local365.SerialPortVerifyBit,
                      SerialPortStopBit: local365.SerialPortStopBit,
                      SerialPortFlow: local365.SerialPortFlow
                    });
                  } catch (local383) {}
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
    deleteRecord: function (param385, param386) {
      var vm387 = this;
      fn248({
        InterfaceUuid: param385,
        InterfaceType: param386
      }).then(function (param391) {
        param391.data.code == 200 ? (vm387.GetInterfaceList(), vm387.addVisible = false, vm387.$message.success(vm387.$t("ISMDataTemplete.DelSuccess"), 3)) : vm387.$message.error(vm387.$t("ISMDataTemplete.DelFailed"), 3);
      });
    }
  }
};</script>
<style src="@/styles/chunks/chunk-bb19547e.css"></style>
