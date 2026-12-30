<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="(event203) => { addVisible=true; }">
      {{ $t("dataModel.newModel") }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="(event205) => (refresh())">
        {{ $t("dataModel.refModel") }}</a-button>
      </a-space>
      <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
        <a-table rowKey="no" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template v-for="(event257, event258) in columns">
            <template>
              <span :key="event258">
                {{ $t(event257.slotName) }}</span>
              </template>
            </template>
            <template #filterDropdown="slotProps">
              <div style="padding: 8px">
                <a-input :placeholder="&quot;Search &quot;.concat(value212.dataIndex)" :value="value209[0]" v-ant-ref="function(event219){return searchInput=event219;}" style="width: 188px; margin-bottom: 8px; display: block" @change="(event221) => (value208(event221.target.value?[event221.target.value]:[]))" @pressEnter="() => (handleSearch(value209,value210,dataIndex))">
                </a-input>
                <a-button type="primary" icon="search" size="small" style="width: 90px; margin-right: 8px" @click="() => (handleSearch(value209,value210,dataIndex))">
                  {{ " "+$t("readData.Search")+" " }}</a-button>
                  <a-button size="small" style="width: 90px" @click="() => (handleReset(value211))">
                    {{ " "+$t("readData.Reset")+" " }}</a-button>
                  </div>
                </template>
                <template #filterIcon="slotProps">
                  <a-icon :style="{color:slotProps?&quot;#108ee9&quot;:void 0}" type="search">
                  </a-icon>
                </template>
                <template #Name="slotProps">
                  <template v-if="searchText&&searchedColumn===slotMeta.dataIndex">
                    <span>
                      <template v-for="(event233, event234) in slotProps.toString().split(new RegExp(&quot;(?<=&quot;.concat(searchText,&quot;)|(?=&quot;).concat(searchText,&quot;)&quot;),&quot;i&quot;))">
                        <template v-if="event233.toLowerCase()===searchText.toLowerCase()">
                          <mark :key="event234" class="highlight">
                            {{ $t(event233) }}</mark>
                          </template>
                          <template v-else>
                            {{ $t(event233) }}</template>
                          </template>
                        </span>
                      </template>
                      <template v-else>
                        {{ " "+$t(slotProps)+" " }}</template>
                      </template>
                      <template #DataType="slotProps">
                        <div>
                          <template v-for="(event239, event240) in DataTypeList">
                            <template v-if="event239.value===slotProps">
                              <span :key="event240" class="highlight">
                                {{ " "+event239.name+" " }}</span>
                              </template>
                              <template v-else>
                              </template>
                            </template>
                          </div>
                        </template>
                        <template #DataDeviceType="slotProps">
                          <div>
                            <template v-for="(event245, event246) in supportDeviceList">
                              <template v-if="event245.type==slotProps">
                                <span :key="event246" class="highlight">
                                  {{ " "+$t(event245.name)+" " }}</span>
                                </template>
                                <template v-else>
                                </template>
                              </template>
                            </div>
                          </template>
                          <template #action="slotProps">
                            <div>
                              <a style="color: #13C2C2" @click="(event253) => (GoToEdit(slotIndex))">
                                <a-icon type="edit">
                                </a-icon>
                                {{ $t("dataModel.modelDetail") }}</a>
                                |
                                <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event255) => (deleteRecord(slotIndex.key))">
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
                          <a-modal :title="$t(&quot;configComponent.video.AddVideo&quot;)" v-model="addVisible" v-drag-modal="" @ok="addCustomData">
                            <a-form :form="form" :label-col="{span:7}" :wrapper-col="{span:15}">
                              <a-alert type="error" :closable="true" :message="error" showIcon="" v-show="error" style="margin-bottom: 24px">
                              </a-alert>
                              <a-form-item :label="$t(&quot;dataModel.static.DataName&quot;)">
                                <a-input autocomplete="autocomplete" v-decorator="[&quot;name&quot;,{rules:[{required:true,validator:isValidateTxtNonSpec,message:$t(&quot;device.deviceNameVal&quot;),whitespace:true}]}]">
                                </a-input>
                              </a-form-item>
                              <a-form-item :label="$t(&quot;dataModel.static.DataType&quot;)">
                                <a-select autocomplete="autocomplete" v-decorator="[&quot;DataType&quot;,{initialValue:&quot;1&quot;,rules:[{required:true,message:$t(&quot;dataModel.static.DataType&quot;),whitespace:true}]}]">
                                </a-select>
                              </a-form-item>
                              <a-form-item :label="$t(&quot;dataModel.CustomData.DataFrom&quot;)">
                                <a-input v-decorator="[&quot;DataFrom&quot;,{rules:[{required:true,message:$t(&quot;dataModel.static.DataType&quot;),whitespace:true}]}]">
                                  <a-tooltip slot="addonAfter" placement="top">
                                    <template>
                                      <span>
                                        {{ $t("displayConfig.Properties.SelectValue") }}</span>
                                      </template>
                                      <icon-font type="icon-xuanzeshuju" @click="(event265) => (ShowDeviceDataModel())">
                                      </icon-font>
                                    </a-tooltip>
                                  </a-input>
                                </a-form-item>
                                <a-form-item :label="$t(&quot;dataModel.modbusModel.ConversionExpression&quot;)">
                                  <a-tooltip placement="top">
                                    <template>
                                      <span>
                                        {{ $t("dataModel.CustomData.ExpressTips") }}</span>
                                      </template>
                                      <a-input autocomplete="autocomplete" v-decorator="[&quot;ConversionExpression&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.ConversionExpression&quot;)}]}]">
                                      </a-input>
                                    </a-tooltip>
                                  </a-form-item>
                                  <a-form-item :label="$t(&quot;dataModel.static.DataDefaultValue&quot;)">
                                    <a-input autocomplete="autocomplete" v-decorator="[&quot;DataDefaultValue&quot;,{rules:[{required:true,message:$t(&quot;dataModel.static.DataDefaultValue&quot;),whitespace:true,initialValue:162}]}]">
                                    </a-input>
                                  </a-form-item>
                                  <a-form-item :label="$t(&quot;dataModel.editData.dataAlarm&quot;)">
                                    <a-tooltip placement="top">
                                      <template>
                                        <span>
                                          {{ $t("dataModel.editData.dataAlarmTips") }}</span>
                                        </template>
                                        <a-select autocomplete="autocomplete" v-decorator="[&quot;dataAlarm&quot;,{rules:[{required:true,message:$t(&quot;dataModel.editData.dataAlarm&quot;)}]}]" @change="alarmCharge">
                                          <a-select-option value="1">
                                            {{ $t("dataModel.editData.dataAlarmYes") }}</a-select-option>
                                            <a-select-option value="0">
                                              {{ $t("dataModel.editData.dataAlarmNo") }}</a-select-option>
                                            </a-select>
                                          </a-tooltip>
                                        </a-form-item>
                                        <template v-if="1==alarmStatus">
                                          <div>
                                            <a-form-item :label="$t(&quot;dataModel.AlarmLevel&quot;)">
                                              <a-select autocomplete="autocomplete" v-decorator="[&quot;AlarmLevel&quot;,{rules:[{required:true,message:$t(&quot;dataModel.AlarmLevel&quot;)}]}]">
                                                <a-select-option value="0">
                                                  {{ $t("dataModel.alarm.Tips") }}</a-select-option>
                                                  <a-select-option value="1">
                                                    {{ $t("dataModel.alarm.Minor") }}</a-select-option>
                                                    <a-select-option value="2">
                                                      {{ $t("dataModel.alarm.Importance") }}</a-select-option>
                                                      <a-select-option value="3">
                                                        {{ $t("dataModel.alarm.Urgency") }}</a-select-option>
                                                        <a-select-option value="4">
                                                          {{ $t("dataModel.alarm.Deadly") }}</a-select-option>
                                                        </a-select>
                                                      </a-form-item>
                                                      <a-form-item :label="$t(&quot;dataModel.editData.AlarmMessage&quot;)">
                                                        <a-input autocomplete="autocomplete" v-decorator="[&quot;AlarmMessage&quot;,{rules:[{required:true,message:$t(&quot;dataModel.editData.AlarmMessage&quot;)}]}]">
                                                        </a-input>
                                                      </a-form-item>
                                                      <a-form-item :label="$t(&quot;dataModel.editData.AlarmClearMessage&quot;)">
                                                        <a-input autocomplete="autocomplete" v-decorator="[&quot;AlarmClearMessage&quot;,{rules:[{required:false,message:$t(&quot;dataModel.editData.AlarmClearMessage&quot;)}]}]">
                                                        </a-input>
                                                      </a-form-item>
                                                    </div>
                                                  </template>
                                                  <template v-else>
                                                  </template>
                                                  <template v-if="0==alarmStatus">
                                                    <div>
                                                      <a-form-item :label="$t(&quot;dataModel.editData.dataRecord&quot;)">
                                                        <a-select autocomplete="autocomplete" v-decorator="[&quot;dataRecord&quot;,{rules:[{required:true,message:$t(&quot;dataModel.editData.dataRecord&quot;)}]}]" @change="recordCharge">
                                                          <a-select-option value="1" selectd="">
                                                            {{ $t("dataModel.editData.dataAlarmYes") }}</a-select-option>
                                                            <a-select-option value="0">
                                                              {{ $t("dataModel.editData.dataAlarmNo") }}</a-select-option>
                                                            </a-select>
                                                          </a-form-item>
                                                          <template v-if="recordStatus">
                                                            <div>
                                                              <a-form-item :label="$t(&quot;dataModel.dataRecordType&quot;)">
                                                                <a-select autocomplete="autocomplete" v-decorator="[&quot;dataRecordType&quot;,{rules:[{required:true,message:$t(&quot;dataModel.dataRecordType&quot;)}],initialValue:&quot;0&quot;}]" @change="chargeDataRecordType">
                                                                  <a-select-option value="1">
                                                                    {{ $t("dataModel.dataRecordTimely") }}</a-select-option>
                                                                    <a-select-option value="0">
                                                                      {{ $t("dataModel.dataRecordCharge") }}</a-select-option>
                                                                      <a-select-option value="2">
                                                                        {{ $t("dataModel.dataRecordNow") }}</a-select-option>
                                                                        <a-select-option value="3">
                                                                          {{ $t("dataModel.dataRecordChangeRate") }}</a-select-option>
                                                                        </a-select>
                                                                      </a-form-item>
                                                                    </div>
                                                                  </template>
                                                                  <template v-else>
                                                                  </template>
                                                                  <template v-if="!recordStatus||0!=DataRecordType&&3!=DataRecordType">
                                                                  </template>
                                                                  <template v-else>
                                                                    <div span="12">
                                                                      <a-form-item :label="$t(&quot;dataModel.dataRecordChargeValue&quot;)">
                                                                        <a-input min="1" autocomplete="autocomplete" v-decorator="[&quot;dataRecordChargeValue&quot;,{rules:[{required:true,message:$t(&quot;dataModel.dataRecordChargeValue&quot;)}]}]" style="width: 100%">
                                                                        </a-input>
                                                                      </a-form-item>
                                                                    </div>
                                                                  </template>
                                                                  <template v-if="recordStatus&&1==DataRecordType">
                                                                    <div>
                                                                      <a-form-item :label="$t(&quot;dataModel.editData.dataRecordTime&quot;)">
                                                                        <a-input-number min="1" autocomplete="autocomplete" v-decorator="[&quot;dataRecordTime&quot;,{rules:[{required:true,message:$t(&quot;dataModel.editData.dataRecordTime&quot;)}]}]" style="width: 100%">
                                                                        </a-input-number>
                                                                      </a-form-item>
                                                                    </div>
                                                                  </template>
                                                                  <template v-else>
                                                                  </template>
                                                                </div>
                                                              </template>
                                                              <template v-else>
                                                              </template>
                                                              <a-form-item :label="$t(&quot;dataModel.static.DataUnit&quot;)">
                                                                <a-input autocomplete="autocomplete" v-decorator="[&quot;DataUnit&quot;,{rules:[{required:false,message:$t(&quot;dataModel.static.DataUnit&quot;),whitespace:true}]}]">
                                                                </a-input>
                                                              </a-form-item>
                                                              <a-form-item :label="$t(&quot;dataModel.static.DataDec&quot;)">
                                                                <Mtextarea rows="2" :showWordLimit="true" maxLength="100" :autoSize="false" v-model="textAreValue" v-decorator="[&quot;description&quot;,{rules:[{required:true,message:$t(&quot;dataModel.static.DataDec&quot;)}]}]">
                                                                </Mtextarea>
                                                              </a-form-item>
                                                            </a-form>
                                                          </a-modal>
                                                          <a-modal :title="$t(&quot;dataModel.static.EditTitle&quot;)" v-model="editVisible" @ok="onEditSubmit">
                                                            <a-form :form="editForm" :label-col="{span:7}" :wrapper-col="{span:15}">
                                                              <a-alert type="error" :closable="true" :message="error" showIcon="" v-show="error" style="margin-bottom: 24px">
                                                              </a-alert>
                                                              <a-form-item :label="$t(&quot;dataModel.static.DataName&quot;)">
                                                                <a-input autocomplete="autocomplete" v-decorator="[&quot;name&quot;,{rules:[{required:true,validator:isValidateTxtNonSpec,message:$t(&quot;device.deviceNameVal&quot;),whitespace:true}]}]">
                                                                </a-input>
                                                              </a-form-item>
                                                              <a-form-item :label="$t(&quot;dataModel.static.DataType&quot;)">
                                                                <a-select autocomplete="autocomplete" v-decorator="[&quot;DataType&quot;,{initialValue:&quot;1&quot;,rules:[{required:true,message:$t(&quot;dataModel.static.DataType&quot;),whitespace:true}]}]">
                                                                </a-select>
                                                              </a-form-item>
                                                              <a-form-item :label="$t(&quot;dataModel.CustomData.DataFrom&quot;)">
                                                                <a-input disabled="" v-decorator="[&quot;DataFrom&quot;,{rules:[{required:true,message:$t(&quot;dataModel.static.DataType&quot;),whitespace:true}]}]">
                                                                  <a-tooltip slot="addonAfter" placement="top">
                                                                    <template>
                                                                      <span>
                                                                        {{ $t("displayConfig.Properties.SelectValue") }}</span>
                                                                      </template>
                                                                      <icon-font type="icon-xuanzeshuju" @click="(event273) => (ShowDeviceDataModel())">
                                                                      </icon-font>
                                                                    </a-tooltip>
                                                                  </a-input>
                                                                </a-form-item>
                                                                <a-form-item :label="$t(&quot;dataModel.modbusModel.ConversionExpression&quot;)">
                                                                  <a-tooltip placement="top">
                                                                    <template>
                                                                      <span>
                                                                        {{ $t("dataModel.CustomData.ExpressTips") }}</span>
                                                                      </template>
                                                                      <a-input autocomplete="autocomplete" v-decorator="[&quot;ConversionExpression&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.ConversionExpression&quot;)}]}]">
                                                                      </a-input>
                                                                    </a-tooltip>
                                                                  </a-form-item>
                                                                  <a-form-item :label="$t(&quot;dataModel.static.DataDefaultValue&quot;)">
                                                                    <a-input autocomplete="autocomplete" v-decorator="[&quot;DataDefaultValue&quot;,{rules:[{required:true,message:$t(&quot;dataModel.static.DataDefaultValue&quot;),whitespace:true,initialValue:162}]}]">
                                                                    </a-input>
                                                                  </a-form-item>
                                                                  <a-form-item :label="$t(&quot;dataModel.editData.dataAlarm&quot;)">
                                                                    <a-tooltip placement="top">
                                                                      <template>
                                                                        <span>
                                                                          {{ $t("dataModel.editData.dataAlarmTips") }}</span>
                                                                        </template>
                                                                        <a-select autocomplete="autocomplete" v-decorator="[&quot;dataAlarm&quot;,{rules:[{required:true,message:$t(&quot;dataModel.editData.dataAlarm&quot;)}]}]" @change="alarmCharge">
                                                                          <a-select-option value="1">
                                                                            {{ $t("dataModel.editData.dataAlarmYes") }}</a-select-option>
                                                                            <a-select-option value="0">
                                                                              {{ $t("dataModel.editData.dataAlarmNo") }}</a-select-option>
                                                                            </a-select>
                                                                          </a-tooltip>
                                                                        </a-form-item>
                                                                        <template v-if="1==alarmStatus">
                                                                          <div>
                                                                            <a-form-item :label="$t(&quot;dataModel.AlarmLevel&quot;)">
                                                                              <a-select autocomplete="autocomplete" v-decorator="[&quot;AlarmLevel&quot;,{rules:[{required:true,message:$t(&quot;dataModel.AlarmLevel&quot;)}]}]">
                                                                                <a-select-option value="0">
                                                                                  {{ $t("dataModel.alarm.Tips") }}</a-select-option>
                                                                                  <a-select-option value="1">
                                                                                    {{ $t("dataModel.alarm.Minor") }}</a-select-option>
                                                                                    <a-select-option value="2">
                                                                                      {{ $t("dataModel.alarm.Importance") }}</a-select-option>
                                                                                      <a-select-option value="3">
                                                                                        {{ $t("dataModel.alarm.Urgency") }}</a-select-option>
                                                                                        <a-select-option value="4">
                                                                                          {{ $t("dataModel.alarm.Deadly") }}</a-select-option>
                                                                                        </a-select>
                                                                                      </a-form-item>
                                                                                      <a-form-item :label="$t(&quot;dataModel.editData.AlarmMessage&quot;)">
                                                                                        <a-input autocomplete="autocomplete" v-decorator="[&quot;AlarmMessage&quot;,{rules:[{required:true,message:$t(&quot;dataModel.editData.AlarmMessage&quot;)}]}]">
                                                                                        </a-input>
                                                                                      </a-form-item>
                                                                                      <a-form-item :label="$t(&quot;dataModel.editData.AlarmClearMessage&quot;)">
                                                                                        <a-input autocomplete="autocomplete" v-decorator="[&quot;AlarmClearMessage&quot;,{rules:[{required:false,message:$t(&quot;dataModel.editData.AlarmClearMessage&quot;)}]}]">
                                                                                        </a-input>
                                                                                      </a-form-item>
                                                                                    </div>
                                                                                  </template>
                                                                                  <template v-else>
                                                                                  </template>
                                                                                  <template v-if="0==alarmStatus">
                                                                                    <div>
                                                                                      <a-form-item :label="$t(&quot;dataModel.editData.dataRecord&quot;)">
                                                                                        <a-select autocomplete="autocomplete" v-decorator="[&quot;dataRecord&quot;,{rules:[{required:true,message:$t(&quot;dataModel.editData.dataRecord&quot;)}]}]" @change="recordCharge">
                                                                                          <a-select-option value="1" selectd="">
                                                                                            {{ $t("dataModel.editData.dataAlarmYes") }}</a-select-option>
                                                                                            <a-select-option value="0">
                                                                                              {{ $t("dataModel.editData.dataAlarmNo") }}</a-select-option>
                                                                                            </a-select>
                                                                                          </a-form-item>
                                                                                          <template v-if="recordStatus">
                                                                                            <div>
                                                                                              <a-form-item :label="$t(&quot;dataModel.dataRecordType&quot;)">
                                                                                                <a-select autocomplete="autocomplete" v-decorator="[&quot;dataRecordType&quot;,{rules:[{required:true,message:$t(&quot;dataModel.dataRecordType&quot;)}],initialValue:&quot;0&quot;}]" @change="chargeDataRecordType">
                                                                                                  <a-select-option value="1">
                                                                                                    {{ $t("dataModel.dataRecordTimely") }}</a-select-option>
                                                                                                    <a-select-option value="0">
                                                                                                      {{ $t("dataModel.dataRecordCharge") }}</a-select-option>
                                                                                                      <a-select-option value="2">
                                                                                                        {{ $t("dataModel.dataRecordNow") }}</a-select-option>
                                                                                                        <a-select-option value="3">
                                                                                                          {{ $t("dataModel.dataRecordChangeRate") }}</a-select-option>
                                                                                                        </a-select>
                                                                                                      </a-form-item>
                                                                                                    </div>
                                                                                                  </template>
                                                                                                  <template v-else>
                                                                                                  </template>
                                                                                                  <template v-if="!recordStatus||0!=DataRecordType&&3!=DataRecordType">
                                                                                                  </template>
                                                                                                  <template v-else>
                                                                                                    <div>
                                                                                                      <a-form-item :label="0==DataRecordType?$t(&quot;dataModel.dataRecordChargeValue&quot;):$t(&quot;dataModel.dataRecordChangeRateValue&quot;)">
                                                                                                        <a-input min="1" autocomplete="autocomplete" v-decorator="[&quot;dataRecordChargeValue&quot;,{rules:[{required:true,message:$t(&quot;dataModel.dataRecordChargeValue&quot;)}]}]" style="width: 100%">
                                                                                                        </a-input>
                                                                                                      </a-form-item>
                                                                                                    </div>
                                                                                                  </template>
                                                                                                  <template v-if="recordStatus&&1==DataRecordType">
                                                                                                    <div>
                                                                                                      <a-form-item :label="$t(&quot;dataModel.editData.dataRecordTime&quot;)">
                                                                                                        <a-input-number min="1" autocomplete="autocomplete" v-decorator="[&quot;dataRecordTime&quot;,{rules:[{required:true,message:$t(&quot;dataModel.editData.dataRecordTime&quot;)}]}]" style="width: 100%">
                                                                                                        </a-input-number>
                                                                                                      </a-form-item>
                                                                                                    </div>
                                                                                                  </template>
                                                                                                  <template v-else>
                                                                                                  </template>
                                                                                                </div>
                                                                                              </template>
                                                                                              <template v-else>
                                                                                              </template>
                                                                                              <a-form-item :label="$t(&quot;dataModel.static.DataUnit&quot;)">
                                                                                                <a-input autocomplete="autocomplete" v-decorator="[&quot;DataUnit&quot;,{rules:[{required:false,message:$t(&quot;dataModel.static.DataUnit&quot;),whitespace:true}]}]">
                                                                                                </a-input>
                                                                                              </a-form-item>
                                                                                              <a-form-item :label="$t(&quot;dataModel.static.DataDec&quot;)">
                                                                                                <Mtextarea rows="4" :showWordLimit="true" maxLength="100" :autoSize="false" v-model="textAreValue" v-decorator="[&quot;description&quot;,{rules:[{required:true,message:$t(&quot;dataModel.static.DataDec&quot;)}]}]">
                                                                                                </Mtextarea>
                                                                                              </a-form-item>
                                                                                            </a-form>
                                                                                          </a-modal>
                                                                                          <device-data-model ref="&quot;deviceDataModel&quot;" @onSelectDataModel="onSelectData">
                                                                                          </device-data-model>
                                                                                        </a-card>
</template>

<script>import * as module_90 from "@/api/services/bb23.js";
import * as module_91 from "@/constants/modules/600d.js";
import * as module_92 from "@/constants/modules/comp_daf8.js";
import * as module_93 from "@/constants/modules/comp_a2db0.js";
import * as module_95 from "@/utils/modules/2877.js";
import * as __inline_bb23 from "@/api/services/bb23.js";
import * as __inline_daf8 from "@/constants/modules/daf8.js";
import * as __inline_a2db0 from "@/utils/modules/a2db0.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_1607 from "@/constants/modules/1607.js";
export default {
  name: "CustomDataModel",
  data: function () {
    var vm107 = this;
    return {
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      DataRecordType: 0,
      DataFromInfo: {
        DeviceSN: "",
        IsDevice: false,
        name: this.$t("dataModel.custom.powerOnOff"),
        uuid: ""
      },
      searchText: "",
      searchInput: null,
      searchedColumn: "",
      alarmStatus: 2,
      recordStatus: 0,
      messageShowLoad: false,
      advanced: true,
      refIconLoading: false,
      columns: [{
        width: "10%",
        slotName: "dataModel.modelTableIndex",
        scopedSlots: {
          customRender: "serial",
          title: "dataModel.modelTableIndex"
        },
        dataIndex: "no"
      }, {
        width: "20%",
        slotName: "dataModel.static.DataName",
        scopedSlots: {
          filterDropdown: "filterDropdown",
          filterIcon: "filterIcon",
          customRender: "Name",
          title: "dataModel.static.DataName"
        },
        dataIndex: "Name",
        onFilter: function (param109, param110) {
          return param110.name.toString().toLowerCase().includes(param109.toLowerCase());
        },
        onFilterDropdownVisibleChange: function (param113) {
          param113 && setTimeout(function () {
            vm107.searchInput.focus();
          }, 0);
        }
      }, {
        slotName: "dataModel.static.DataDeviceType",
        width: "10%",
        scopedSlots: {
          customRender: "DataDeviceType",
          title: "dataModel.static.DataDeviceType"
        },
        dataIndex: "DataDeviceType"
      }, {
        width: "10%",
        slotName: "dataModel.static.DataType",
        scopedSlots: {
          customRender: "DataType",
          title: "dataModel.static.DataType"
        },
        dataIndex: "DataType"
      }, {
        width: "8%",
        slotName: "dataModel.static.DataUnit",
        scopedSlots: {
          customRender: "DataUnit",
          title: "dataModel.static.DataUnit"
        },
        dataIndex: "DataUnit"
      }, {
        width: "15%",
        slotName: "dataModel.static.DataDefaultValue",
        scopedSlots: {
          customRender: "DataDefaultValue",
          title: "dataModel.static.DataDefaultValue"
        },
        dataIndex: "DataDefaultValue"
      }, {
        width: "15%",
        slotName: "dataModel.modelTableOpt",
        scopedSlots: {
          customRender: "action",
          title: "dataModel.modelTableOpt"
        }
      }],
      DataTypeList: [{
        name: this.$t("dataModel.static.DataTypeBool"),
        value: 2
      }, {
        name: this.$t("dataModel.static.DataTypeBit"),
        value: 3
      }, {
        name: this.$t("dataModel.static.DataTypeInt"),
        value: 1
      }, {
        name: this.$t("dataModel.static.DataTypeDouble"),
        value: 4
      }],
      supportDeviceList: [],
      dataSource: [],
      selectedRows: [],
      addVisible: false,
      error: "",
      editUuid: "",
      editVisible: false,
      form: this.$form.createForm(this),
      editForm: this.$form.createForm(this),
      textAreValue: "",
      value: 1
    };
  },
  components: {
    Mtextarea: module_92.a,
    deviceDataModel: module_93.a
  },
  authorize: {
    deleteRecord: "delete"
  },
  mounted: function () {},
  activated: function () {
    this._hasBeenActivated && (this.dataSource = [], this.getModelList());
    this._hasBeenActivated = true;
  },
  created: function () {
    this.getSupportDevice();
    this.dataSource = [];
    this.getModelList();
  },
  methods: {
    isSpec: function (param115) {
      return /[~!@#$%^&*<>|'-]/gi.test(param115);
    },
    isValidateTxtNonSpec: function (param117, param118, param119) {
      if (null != param118 && "" !== param118) {
        var local120 = param118.charAt(0);
        this.isSpec(param118) || -1 !== param118.indexOf(" ") || !isNaN(parseFloat(local120)) && isFinite(local120) ? param119(new Error(this.$t("status.noSpecialCharOrSpace"))) : param119();
      } else param119();
    },
    handleSearch: function (param125, param126, param127) {
      param126();
      this.searchText = param125[0];
      this.searchedColumn = param127;
    },
    handleReset: function (param131) {
      param131();
      this.searchText = "";
    },
    chargeDataRecordType: function (param133) {
      this.DataRecordType = parseInt(param133);
    },
    alarmCharge: function (param135) {
      this.alarmStatus = parseInt(param135);
    },
    recordCharge: function (param137) {
      this.recordStatus = parseInt(param137);
    },
    getSupportDevice: function () {
      var vm139 = this;
      module_91.m().then(function (param141) {
        vm139.supportDeviceList = param141.data.list;
        vm139.supportDeviceList.push({
          name: "dataModel.static.DataDevicePublic",
          type: "158"
        });
      });
    },
    refresh: function () {
      this.refIconLoading = true;
      this.getModelList();
    },
    getModelList: function () {
      this.dataSource = [];
      var vm143 = this;
      this.messageShowLoad = true;
      module_90.d({
        DisplayType: 1
      }).then(function (param145) {
        var record146 = {};
        if (vm143.refIconLoading = false, vm143.messageShowLoad = false, null != param145.data.list) {
          for (var local147 = 0; local147 < param145.data.list.length; local147++) {
            record146.key = param145.data.list[local147].uuid;
            record146.no = param145.data.list[local147].ID;
            record146.Name = param145.data.list[local147].name;
            record146.DataType = param145.data.list[local147].DataType;
            record146.DataDeviceType = param145.data.list[local147].DeviceType.toString();
            record146.DataUnit = param145.data.list[local147].unit;
            record146.DataDefaultValue = param145.data.list[local147].DataDefaultValue;
            record146.DataDescription = param145.data.list[local147].DataDescription;
            record146.tag = param145.data.list[local147];
            vm143.dataSource.push(record146);
            record146 = {};
          }
        }
      });
    },
    deleteRecord: function (param151) {
      var record152 = {
          uuid: param151
        },
        vm153 = this;
      module_90.b(record152).then(function (param157) {
        param157.data.code == 0 ? (vm153.dataSource = vm153.dataSource.filter(function (param159) {
          return param159.key !== param151;
        }), vm153.selectedRows = vm153.selectedRows.filter(function (param161) {
          return param161.key !== param151;
        })) : vm153.$message.error(vm153.$t("dataModel.modelBand"));
      });
    },
    addCustomData: function (param163) {
      var vm164 = this;
      param163.preventDefault();
      this.form.validateFields(function (param167) {
        if (!param167) {
          vm164.logging = true;
          var record168 = {
            Name: vm164.form.getFieldValue("name"),
            DataType: parseInt(vm164.form.getFieldValue("DataType")),
            DataDefaultValue: vm164.form.getFieldValue("DataDefaultValue"),
            unit: vm164.form.getFieldValue("DataUnit"),
            DataFromName: vm164.form.getFieldValue("DataFrom"),
            conversionExpression: vm164.form.getFieldValue("ConversionExpression"),
            DataDescription: vm164.form.getFieldValue("description"),
            DeviceSN: vm164.DataFromInfo.DeviceSN,
            IsDevice: vm164.DataFromInfo.IsDevice ? 1 : 0,
            DataUuid: vm164.DataFromInfo.DataUuid,
            DeviceType: vm164.DataFromInfo.DeviceType,
            SelectDataModelUUid: vm164.DataFromInfo.selectDataModelUUid
          };
          vm164.alarmStatus == 1 ? (record168.dataAlarm = parseInt(vm164.form.getFieldValue("dataAlarm")), record168.AlarmLevel = parseInt(vm164.form.getFieldValue("AlarmLevel")), record168.dataRecord = 0, record168.AlarmMessage = vm164.form.getFieldValue("AlarmMessage"), record168.AlarmClearMessage = vm164.form.getFieldValue("AlarmClearMessage")) : vm164.recordStatus == 1 ? (record168.dataAlarm = 0, record168.DataRecord = parseInt(vm164.form.getFieldValue("dataRecord")), record168.recordInterval = vm164.form.getFieldValue("dataRecordTime") ? parseInt(vm164.form.getFieldValue("dataRecordTime")) : 0, record168.RecordType = vm164.form.getFieldValue("dataRecordType") ? parseInt(vm164.form.getFieldValue("dataRecordType")) : 0, record168.RecordDataCharge = vm164.form.getFieldValue("dataRecordChargeValue") ? vm164.form.getFieldValue("dataRecordChargeValue") : "0") : (record168.dataRecord = 0, record168.dataAlarm = 0);
          module_90.a(record168).then(vm164.addResponse);
        }
      });
    },
    onEditSubmit: function (param171) {
      var vm172 = this;
      param171.preventDefault();
      var vm173 = this;
      this.editForm.validateFields(function (param177) {
        if (!param177) {
          vm172.logging = true;
          var record178 = {
            Name: vm172.editForm.getFieldValue("name"),
            DataType: parseInt(vm172.editForm.getFieldValue("DataType")),
            DataDefaultValue: vm172.editForm.getFieldValue("DataDefaultValue"),
            unit: vm172.editForm.getFieldValue("DataUnit"),
            DataFromName: vm172.editForm.getFieldValue("DataFrom"),
            conversionExpression: vm172.editForm.getFieldValue("ConversionExpression"),
            DataDescription: vm172.editForm.getFieldValue("description")
          };
          vm172.alarmStatus == 1 ? (record178.dataAlarm = parseInt(vm172.editForm.getFieldValue("dataAlarm")), record178.AlarmLevel = parseInt(vm172.editForm.getFieldValue("AlarmLevel")), record178.dataRecord = 0, record178.AlarmMessage = vm172.editForm.getFieldValue("AlarmMessage"), record178.AlarmClearMessage = vm172.editForm.getFieldValue("AlarmClearMessage")) : vm172.recordStatus == 1 ? (record178.dataAlarm = 0, record178.dataRecord = parseInt(vm172.editForm.getFieldValue("dataRecord")), record178.recordInterval = vm172.editForm.getFieldValue("dataRecordTime") ? parseInt(vm172.editForm.getFieldValue("dataRecordTime")) : 0, record178.RecordType = vm172.editForm.getFieldValue("dataRecordType") ? parseInt(vm172.editForm.getFieldValue("dataRecordType")) : 0, record178.RecordDataCharge = vm172.editForm.getFieldValue("dataRecordChargeValue") ? vm172.editForm.getFieldValue("dataRecordChargeValue").toString() : "") : (record178.dataRecord = 0, record178.dataAlarm = 0);
          var record179 = {
            uuid: vm173.editUuid,
            Data: record178
          };
          module_90.c(record179).then(function (param183) {
            vm173.logging = false;
            param183.data.code == 0 ? (vm173.$message.success(vm173.$t("dataModel.static.EditSuccess"), 2), vm173.getModelList(), vm173.editVisible = false) : param183.data.code == 3001 ? vm173.$message.error(vm173.$t("dataModel.modelNameRepeat"), 2) : vm173.$message.error(vm173.$t("dataModel.static.EditFailed"), 2);
          });
        }
      });
    },
    addResponse: function (param185) {
      this.logging = false;
      param185.data.code == 0 ? (this.$message.success(this.$t("dataModel.modelAddSuccess"), 3), this.getModelList(), this.addVisible = false) : param185.data.code == 3001 ? this.$message.error(this.$t("dataModel.modelNameRepeat"), 3) : this.$message.error(this.$t("dataModel.modelAddFailed"), 3);
    },
    handleMenuClick: function (param187) {
      "delete" === param187.key && this.remove();
    },
    GoToEdit: function (param189) {
      this.editVisible = true;
      this.editUuid = param189.key;
      var vm190 = this;
      this.$message.loading(this.$t("monitor.loading"), 0.2);
      this.alarmStatus = param189.tag.dataAlarm;
      this.recordStatus = param189.tag.dataRecord;
      this.DataRecordType = param189.tag.RecordType ? param189.tag.RecordType : 0;
      setTimeout(function () {
        vm190.textAreValue = param189.DataDescription;
        vm190.editForm.setFieldsValue({
          name: param189.Name,
          DataFrom: param189.tag.DataFromName,
          DataType: param189.DataType.toString(),
          DataDefaultValue: param189.DataDefaultValue,
          DataUnit: param189.DataUnit,
          ConversionExpression: param189.tag.conversionExpression,
          dataAlarm: param189.tag.dataAlarm.toString(),
          AlarmLevel: param189.tag.AlarmLevel.toString(),
          AlarmMessage: param189.tag.AlarmMessage,
          AlarmClearMessage: param189.tag.AlarmClearMessage,
          dataRecord: param189.tag.dataRecord.toString(),
          dataRecordTime: param189.tag.recordInterval,
          description: param189.tag.DataDescription
        });
        param189.tag.dataAlarm == 1 ? vm190.editForm.setFieldsValue({
          dataAlarm: param189.tag.dataAlarm.toString(),
          AlarmLevel: param189.tag.AlarmLevel.toString(),
          dataRecord: param189.tag.dataRecord.toString(),
          AlarmMessage: param189.tag.AlarmMessage,
          AlarmClearMessage: param189.tag.AlarmClearMessage
        }) : param189.tag.dataRecord == 1 ? vm190.editForm.setFieldsValue({
          dataAlarm: param189.tag.dataAlarm.toString(),
          dataRecord: param189.tag.dataRecord.toString(),
          dataRecordType: param189.tag.RecordType.toString(),
          dataRecordChargeValue: param189.tag.RecordDataCharge.toString(),
          dataRecordTime: param189.tag.recordInterval.toString()
        }) : vm190.editForm.setFieldsValue({
          dataRecord: param189.tag.dataRecord.toString(),
          dataAlarm: param189.tag.dataAlarm.toString()
        });
      }, 500);
    },
    onSelectData: function (param193) {
      this.DataFromInfo.DeviceSN = param193.DeviceSN;
      this.DataFromInfo.IsDevice = param193.IsDevice;
      this.DataFromInfo.DataUuid = param193.uuid;
      this.DataFromInfo.DeviceType = param193.DeviceType;
      this.DataFromInfo.selectDataModelUUid = param193.selectDataModelUUid;
      -1 != param193.DeviceType ? this.form.setFieldsValue({
        DataFrom: param193.name
      }) : this.$message.error(this.$t("dataModel.CustomData.DataErrorTips"), 3);
    },
    ShowDeviceDataModel: function (param195, param196) {
      this.$refs.deviceDataModel.showDataModal();
    }
  }
};</script>
<style src="@/styles/chunks/chunk-268c84ec.css"></style>
