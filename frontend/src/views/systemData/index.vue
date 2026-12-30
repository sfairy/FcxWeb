<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="(event101) => { addVisible=true; }">
      {{ $t("dataModel.newModel") }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="(event103) => (refresh())">
        {{ $t("dataModel.refModel") }}</a-button>
      </a-space>
      <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
        <a-table rowKey="Name" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template v-for="(event161, event162) in columns">
            <template>
              <span :key="event162">
                {{ $t(event161.slotName) }}</span>
              </template>
            </template>
            <template #serial="slotProps">
              {{ " "+(slotItem+1)+" " }}</template>
              <template #filterDropdown="slotProps">
                <div style="padding: 8px">
                  <a-input :placeholder="&quot;Search &quot;.concat(value116.dataIndex)" :value="value113[0]" v-ant-ref="function(event123){return searchInput=event123;}" style="width: 188px; margin-bottom: 8px; display: block" @change="(event125) => (value112(event125.target.value?[event125.target.value]:[]))" @pressEnter="() => (handleSearch(value113,value114,dataIndex))">
                  </a-input>
                  <a-button type="primary" icon="search" size="small" style="width: 90px; margin-right: 8px" @click="() => (handleSearch(value113,value114,dataIndex))">
                    {{ " "+$t("readData.Search")+" " }}</a-button>
                    <a-button size="small" style="width: 90px" @click="() => (handleReset(value115))">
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
                        <template v-for="(event137, event138) in slotProps.toString().split(new RegExp(&quot;(?<=&quot;.concat(searchText,&quot;)|(?=&quot;).concat(searchText,&quot;)&quot;),&quot;i&quot;))">
                          <template v-if="event137.toLowerCase()===searchText.toLowerCase()">
                            <mark :key="event138" class="highlight">
                              {{ $t(event137) }}</mark>
                            </template>
                            <template v-else>
                              {{ $t(event137) }}</template>
                            </template>
                          </span>
                        </template>
                        <template v-else>
                          {{ " "+$t(slotProps)+" " }}</template>
                        </template>
                        <template #DataType="slotProps">
                          <div>
                            <template v-for="(event143, event144) in DataTypeList">
                              <template v-if="event143.value===slotProps">
                                <span :key="event144" class="highlight">
                                  {{ " "+event143.name+" " }}</span>
                                </template>
                                <template v-else>
                                </template>
                              </template>
                            </div>
                          </template>
                          <template #DataDeviceType="slotProps">
                            <div>
                              <template v-for="(event149, event150) in supportDeviceList">
                                <template v-if="event149.type==slotProps">
                                  <span :key="event150" class="highlight">
                                    {{ " "+$t(event149.name)+" " }}</span>
                                  </template>
                                  <template v-else>
                                  </template>
                                </template>
                              </div>
                            </template>
                            <template #action="slotProps">
                              <div>
                                <a style="color: #13C2C2" @click="(event157) => (GoToEdit(slotIndex))">
                                  <a-icon type="edit">
                                  </a-icon>
                                  {{ $t("dataModel.modelDetail") }}</a>
                                  |
                                  <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event159) => (deleteRecord(slotIndex.key))">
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
                            <a-modal :title="$t(&quot;configComponent.video.AddVideo&quot;)" v-model="addVisible" @ok="onSubmit">
                              <a-form :form="form" :label-col="{span:7}" :wrapper-col="{span:15}">
                                <a-alert type="error" :closable="true" :message="error" showIcon="" v-show="error" style="margin-bottom: 24px">
                                </a-alert>
                                <a-form-item :label="$t(&quot;dataModel.static.DataName&quot;)">
                                  <a-input autocomplete="autocomplete" v-decorator="[&quot;name&quot;,{rules:[{required:true,message:$t(&quot;dataModel.static.DataName&quot;),whitespace:true}]}]">
                                  </a-input>
                                </a-form-item>
                                <a-form-item :label="$t(&quot;dataModel.static.DataType&quot;)">
                                  <a-select autocomplete="autocomplete" v-decorator="[&quot;DataType&quot;,{initialValue:&quot;1&quot;,rules:[{required:true,message:$t(&quot;dataModel.static.DataType&quot;),whitespace:true}]}]">
                                  </a-select>
                                </a-form-item>
                                <a-form-item>
                                  <span slot="label">
                                    {{ " "+$t("dataModel.static.DataDeviceType")+"\xA0 " }}
                                    <a-tooltip :title="$t(&quot;dataModel.static.DataDevicePublicTips&quot;)">
                                      <a-icon type="question-circle-o">
                                      </a-icon>
                                    </a-tooltip>
                                  </span>
                                  <a-select autocomplete="autocomplete" v-decorator="[&quot;DataDeviceType&quot;,{initialValue:&quot;158&quot;,rules:[{required:true,message:$t(&quot;dataModel.static.DataDeviceType&quot;),whitespace:true}]}]">
                                  </a-select>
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
                                                            <a-form-item :label="$t(&quot;dataModel.DataAddCount&quot;)">
                                                              <a-input autocomplete="autocomplete" v-decorator="[&quot;DataAddCount&quot;,{initialValue:&quot;1&quot;,rules:[{required:true,message:$t(&quot;dataModel.DataAddCount&quot;),whitespace:true}]}]">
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
                                                              <a-input autocomplete="autocomplete" v-decorator="[&quot;name&quot;,{rules:[{required:true,message:$t(&quot;dataModel.static.DataName&quot;),whitespace:true}]}]">
                                                              </a-input>
                                                            </a-form-item>
                                                            <a-form-item :label="$t(&quot;dataModel.static.DataType&quot;)">
                                                              <a-select autocomplete="autocomplete" v-decorator="[&quot;DataType&quot;,{initialValue:&quot;1&quot;,rules:[{required:true,message:$t(&quot;dataModel.static.DataType&quot;),whitespace:true}]}]">
                                                              </a-select>
                                                            </a-form-item>
                                                            <a-form-item>
                                                              <span slot="label">
                                                                {{ " "+$t("dataModel.static.DataDeviceType")+"\xA0 " }}
                                                                <a-tooltip :title="$t(&quot;dataModel.static.DataDevicePublicTips&quot;)">
                                                                  <a-icon type="question-circle-o">
                                                                  </a-icon>
                                                                </a-tooltip>
                                                              </span>
                                                              <a-select autocomplete="autocomplete" disabled="" v-decorator="[&quot;DataDeviceType&quot;,{initialValue:&quot;158&quot;,rules:[{required:true,message:$t(&quot;dataModel.static.DataDeviceType&quot;),whitespace:true}]}]">
                                                              </a-select>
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
                                                                                  </a-card>
</template>

<script>import * as module_4 from "@/api/services/abcc.js";
import * as module_5 from "@/constants/modules/600d.js";
import * as module_6 from "@/constants/modules/comp_daf8.js";
import * as module_8 from "@/utils/modules/2877.js";
import * as __inline_abcc from "@/api/services/abcc.js";
import * as __inline_daf8 from "@/constants/modules/daf8.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_5799 from "@/constants/modules/5799.js";
export default {
  name: "StaticModel",
  data: function () {
    var vm19 = this;
    return {
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      searchText: "",
      searchInput: null,
      searchedColumn: "",
      DataRecordType: 0,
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
        onFilter: function (param21, param22) {
          return param22.Name.toString().toLowerCase().includes(param21.toLowerCase());
        },
        onFilterDropdownVisibleChange: function (param25) {
          param25 && setTimeout(function () {
            vm19.searchInput.focus();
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
        name: this.$t("dataModel.static.DataTypeInt"),
        value: 1
      }, {
        name: this.$t("dataModel.static.DataTypeString"),
        value: 2
      }, {
        name: this.$t("dataModel.static.DataTypeDouble"),
        value: 3
      }, {
        name: this.$t("dataModel.static.DataTypeJson"),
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
    Mtextarea: module_6.a
  },
  authorize: {
    deleteRecord: "delete"
  },
  mounted: function () {
    this.getSupportDevice();
    this.dataSource = [];
    this.getModelList();
  },
  activated: function () {
    this._hasBeenActivated && (this.dataSource = [], this.getModelList());
    this._hasBeenActivated = true;
  },
  created: function () {},
  methods: {
    handleSearch: function (param27, param28, param29) {
      param28();
      this.searchText = param27[0];
      this.searchedColumn = param29;
    },
    handleReset: function (param33) {
      param33();
      this.searchText = "";
    },
    recordCharge: function (param35) {
      this.recordStatus = parseInt(param35);
    },
    chargeDataRecordType: function (param37) {
      this.DataRecordType = parseInt(param37);
    },
    alarmCharge: function (param39) {
      this.alarmStatus = parseInt(param39);
    },
    getSupportDevice: function () {
      var vm41 = this;
      module_5.m().then(function (param43) {
        for (var local44 = 0; local44 < param43.data.list.length; local44++) param43.data.list[local44].type != 7 && param43.data.list[local44].type != 6 && vm41.supportDeviceList.push(param43.data.list[local44]);
        vm41.supportDeviceList.push({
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
      var vm47 = this;
      this.messageShowLoad = true;
      module_4.a({
        DisplayType: 1
      }).then(function (param49) {
        var record50 = {};
        if (vm47.refIconLoading = false, vm47.messageShowLoad = false, null != param49.data.list) {
          for (var local51 = 0; local51 < param49.data.list.length; local51++) {
            record50.key = param49.data.list[local51].uuid;
            record50.no = param49.data.list[local51].ID;
            record50.Name = param49.data.list[local51].name;
            record50.DataType = param49.data.list[local51].DataType;
            record50.DataDeviceType = param49.data.list[local51].DataDeviceType.toString();
            record50.DataUnit = param49.data.list[local51].DataUnit;
            record50.DataDefaultValue = param49.data.list[local51].DataDefaultValue;
            record50.DataDescription = param49.data.list[local51].DataDescription;
            record50.dataAlarm = param49.data.list[local51].dataAlarm;
            record50.dataRecord = param49.data.list[local51].dataRecord;
            record50.RecordType = param49.data.list[local51].RecordType;
            record50.AlarmLevel = param49.data.list[local51].AlarmLevel;
            record50.AlarmMessage = param49.data.list[local51].AlarmMessage;
            record50.AlarmClearMessage = param49.data.list[local51].AlarmClearMessage;
            record50.recordInterval = param49.data.list[local51].recordInterval;
            record50.RecordDataCharge = param49.data.list[local51].RecordDataCharge;
            vm47.dataSource.push(record50);
            record50 = {};
          }
        }
      });
    },
    deleteRecord: function (param55) {
      var record56 = {
          uuid: param55
        },
        vm57 = this;
      module_4.c(record56).then(function (param61) {
        param61.data.code == 0 ? (vm57.dataSource = vm57.dataSource.filter(function (param63) {
          return param63.key !== param55;
        }), vm57.selectedRows = vm57.selectedRows.filter(function (param65) {
          return param65.key !== param55;
        })) : vm57.$message.error(vm57.$t("dataModel.modelBand"));
      });
    },
    onSubmit: function (param67) {
      var vm68 = this;
      param67.preventDefault();
      this.form.validateFields(function (param71) {
        if (!param71) {
          vm68.logging = true;
          var record72 = {
            name: vm68.form.getFieldValue("name"),
            DataDeviceType: parseInt(vm68.form.getFieldValue("DataDeviceType")),
            DataType: parseInt(vm68.form.getFieldValue("DataType")),
            DataDefaultValue: vm68.form.getFieldValue("DataDefaultValue"),
            DataUnit: vm68.form.getFieldValue("DataUnit"),
            Count: parseInt(vm68.form.getFieldValue("DataAddCount")),
            DataDescription: vm68.form.getFieldValue("description")
          };
          vm68.alarmStatus == 1 ? (record72.dataAlarm = parseInt(vm68.form.getFieldValue("dataAlarm")), record72.AlarmLevel = parseInt(vm68.form.getFieldValue("AlarmLevel")), record72.dataRecord = 0, record72.AlarmMessage = vm68.form.getFieldValue("AlarmMessage"), record72.AlarmClearMessage = vm68.form.getFieldValue("AlarmClearMessage")) : vm68.recordStatus == 1 ? (record72.dataAlarm = 0, record72.DataRecord = parseInt(vm68.form.getFieldValue("dataRecord")), record72.RecordInterval = vm68.form.getFieldValue("dataRecordTime") ? parseInt(vm68.form.getFieldValue("dataRecordTime")) : 0, record72.RecordType = vm68.form.getFieldValue("dataRecordType") ? parseInt(vm68.form.getFieldValue("dataRecordType")) : 0, record72.RecordDataCharge = vm68.form.getFieldValue("dataRecordChargeValue") ? vm68.form.getFieldValue("dataRecordChargeValue").toString() : "0") : (record72.dataRecord = 0, record72.dataAlarm = 0);
          module_4.b(record72).then(vm68.addResponse);
        }
      });
    },
    onEditSubmit: function (param75) {
      var vm76 = this;
      param75.preventDefault();
      var vm77 = this;
      this.editForm.validateFields(function (param81) {
        if (!param81) {
          vm76.logging = true;
          var record82 = {
            name: vm76.editForm.getFieldValue("name"),
            DataDeviceType: parseInt(vm76.editForm.getFieldValue("DataDeviceType")),
            DataType: parseInt(vm76.editForm.getFieldValue("DataType")),
            DataDefaultValue: vm76.editForm.getFieldValue("DataDefaultValue"),
            DataUnit: vm76.editForm.getFieldValue("DataUnit"),
            DataDescription: vm76.editForm.getFieldValue("description")
          };
          vm76.alarmStatus == 1 ? (record82.dataAlarm = parseInt(vm76.editForm.getFieldValue("dataAlarm")), record82.AlarmLevel = parseInt(vm76.editForm.getFieldValue("AlarmLevel")), record82.dataRecord = 0, record82.AlarmMessage = vm76.editForm.getFieldValue("AlarmMessage"), record82.AlarmClearMessage = vm76.editForm.getFieldValue("AlarmClearMessage")) : vm76.recordStatus == 1 ? (record82.dataAlarm = 0, record82.dataRecord = parseInt(vm76.editForm.getFieldValue("dataRecord")), record82.RecordInterval = vm76.editForm.getFieldValue("dataRecordTime") ? parseInt(vm76.editForm.getFieldValue("dataRecordTime")) : 0, record82.RecordType = vm76.editForm.getFieldValue("dataRecordType") ? parseInt(vm76.editForm.getFieldValue("dataRecordType")) : 0, record82.RecordDataCharge = vm76.editForm.getFieldValue("dataRecordChargeValue") ? vm76.editForm.getFieldValue("dataRecordChargeValue").toString() : "") : (record82.dataRecord = 0, record82.dataAlarm = 0);
          var record83 = {
            uuid: vm77.editUuid,
            Data: record82
          };
          module_4.d(record83).then(function (param87) {
            vm77.logging = false;
            param87.data.code == 0 ? (vm77.$message.success(vm77.$t("dataModel.static.EditSuccess"), 2), vm77.getModelList(), vm77.editVisible = false) : param87.data.code == 3001 ? vm77.$message.error(vm77.$t("dataModel.modelNameRepeat"), 2) : vm77.$message.error(vm77.$t("dataModel.static.EditFailed"), 2);
          });
        }
      });
    },
    addResponse: function (param89) {
      this.logging = false;
      param89.data.code == 0 ? (this.$message.success(this.$t("dataModel.modelAddSuccess"), 3), this.getModelList(), this.addVisible = false) : param89.data.code == 3001 ? this.$message.error(this.$t("dataModel.modelNameRepeat"), 3) : this.$message.error(this.$t("dataModel.modelAddFailed"), 3);
    },
    handleMenuClick: function (param91) {
      "delete" === param91.key && this.remove();
    },
    GoToEdit: function (param93) {
      this.editVisible = true;
      this.editUuid = param93.key;
      var vm94 = this;
      this.alarmStatus = param93.dataAlarm;
      this.recordStatus = param93.dataRecord;
      this.DataRecordType = param93.RecordType ? param93.RecordType : 0;
      this.$message.loading(this.$t("monitor.loading"), 0.2);
      setTimeout(function () {
        vm94.textAreValue = param93.DataDescription;
        vm94.editForm.setFieldsValue({
          name: param93.Name,
          DataDeviceType: param93.DataDeviceType.toString(),
          DataType: param93.DataType.toString(),
          DataDefaultValue: param93.DataDefaultValue,
          DataUnit: param93.DataUnit,
          description: param93.DataDescription,
          dataAlarm: param93.dataAlarm.toString(),
          AlarmLevel: param93.AlarmLevel.toString(),
          AlarmMessage: param93.AlarmMessage,
          AlarmClearMessage: param93.AlarmClearMessage,
          dataRecord: param93.dataRecord.toString(),
          dataRecordTime: param93.recordInterval
        });
        param93.dataAlarm == 1 ? vm94.editForm.setFieldsValue({
          dataAlarm: param93.dataAlarm.toString(),
          AlarmLevel: param93.AlarmLevel.toString(),
          dataRecord: param93.dataRecord.toString(),
          AlarmMessage: param93.AlarmMessage,
          AlarmClearMessage: param93.AlarmClearMessage
        }) : param93.dataRecord == 1 ? vm94.editForm.setFieldsValue({
          dataAlarm: param93.dataAlarm.toString(),
          dataRecord: param93.dataRecord.toString(),
          dataRecordType: param93.RecordType.toString(),
          dataRecordChargeValue: param93.RecordDataCharge.toString(),
          dataRecordTime: param93.recordInterval.toString()
        }) : vm94.editForm.setFieldsValue({
          dataRecord: param93.dataRecord.toString(),
          dataAlarm: param93.dataAlarm.toString()
        });
      }, 500);
    }
  }
};</script>
<style src="@/styles/chunks/chunk-08638ec8.css"></style>
<style src="@/styles/chunks/chunk-0f1374f1.css"></style>
