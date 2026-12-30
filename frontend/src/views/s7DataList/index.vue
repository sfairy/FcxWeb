<template>
<div>
  <a-card style="min-height: 400px">
    <a-space class="operator">
      <a-button type="primary" @click="(event153) => { RegisterVisible=true,isEdit=false; }">
        <a-icon type="plus">
        </a-icon>
        {{ " "+$t("dataModel.SimS7Model.AddData") }}</a-button>
        <a-button type="default" @click="(event155) => (onBlackCLK())">
          <a-icon type="backward">
          </a-icon>
          {{ " "+$t("dataModel.opcuaModel.Back") }}</a-button>
          <a-button type="link" @click="handleExport">
            <a-icon type="export">
            </a-icon>
            {{ $t("dataModel.export") }}</a-button>
            <a-upload name="file" :multiple="false" :action="localUpgradeUrl" :showUploadList="false" :beforeUpload="beforeUpload" @change="localUpgradeCharge">
              <a-button type="link">
                <a-icon type="import">
                </a-icon>
                {{ " "+$t("dataModel.import")+" " }}</a-button>
              </a-upload>
            </a-space>
            <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
              <a-table :pagination="pagination" rowKey="name" :columns="registerGroupColumns" :data-source="registerGroupDataSource" class="ant-table-tbody">
                <template v-for="(event199, event200) in registerGroupColumns">
                  <template>
                    <span :key="event200">
                      {{ $t(event199.slotName) }}</span>
                    </template>
                  </template>
                  <template #filterDropdown="slotProps">
                    <div style="padding: 8px">
                      <a-input :placeholder="&quot;Search &quot;.concat(value162.dataIndex)" :value="value159[0]" v-ant-ref="function(event169){return searchInput=event169;}" style="width: 188px; margin-bottom: 8px; display: block" @change="(event171) => (value158(event171.target.value?[event171.target.value]:[]))" @pressEnter="() => (handleSearch(value159,value160,dataIndex))">
                      </a-input>
                      <a-button type="primary" icon="search" size="small" style="width: 90px; margin-right: 8px" @click="() => (handleSearch(value159,value160,dataIndex))">
                        {{ " "+$t("readData.Search")+" " }}</a-button>
                        <a-button size="small" style="width: 90px" @click="() => (handleReset(value161))">
                          {{ " "+$t("readData.Reset")+" " }}</a-button>
                        </div>
                      </template>
                      <template #filterIcon="slotProps">
                        <a-icon :style="{color:slotProps?&quot;#108ee9&quot;:void 0}" type="search">
                        </a-icon>
                      </template>
                      <template #name="slotProps">
                        <template v-if="searchText&&searchedColumn===slotMeta.dataIndex">
                          <span>
                            <template v-for="(event183, event184) in slotProps.toString().split(new RegExp(&quot;(?<=&quot;.concat(searchText,&quot;)|(?=&quot;).concat(searchText,&quot;)&quot;),&quot;i&quot;))">
                              <template v-if="event183.toLowerCase()===searchText.toLowerCase()">
                                <mark :key="event184" class="highlight">
                                  {{ $t(event183) }}</mark>
                                </template>
                                <template v-else>
                                  {{ $t(event183) }}</template>
                                </template>
                              </span>
                            </template>
                            <template v-else>
                              {{ " "+$t(slotProps)+" " }}</template>
                            </template>
                            <template #DataFrom="slotProps">
                              <template v-if="0==slotProps">
                                <span>
                                  {{ " "+$t("dataModel.SimS7Model.DB") }}</span>
                                </template>
                                <template v-else>
                                </template>
                                <template v-if="1==slotProps">
                                  <span>
                                    {{ " "+$t("dataModel.SimS7Model.InputArea") }}</span>
                                  </template>
                                  <template v-else>
                                  </template>
                                  <template v-if="2==slotProps">
                                    <span>
                                      {{ " "+$t("dataModel.SimS7Model.OutputArea") }}</span>
                                    </template>
                                    <template v-else>
                                    </template>
                                    <template v-if="3==slotProps">
                                      <span>
                                        {{ " "+$t("dataModel.SimS7Model.MemoryArea") }}</span>
                                      </template>
                                      <template v-else>
                                      </template>
                                    </template>
                                    <template #NodeIDDataType="slotProps">
                                      <template v-if="0==slotProps">
                                        <span>
                                          Bool</span>
                                        </template>
                                        <template v-else>
                                          <template v-if="1==slotProps">
                                            <span>
                                              Byte</span>
                                            </template>
                                            <template v-else>
                                              <template v-if="2==slotProps">
                                                <span>
                                                  SINT</span>
                                                </template>
                                                <template v-else>
                                                  <template v-if="3==slotProps">
                                                    <span>
                                                      INT</span>
                                                    </template>
                                                    <template v-else>
                                                      <template v-if="4==slotProps">
                                                        <span>
                                                          DINT</span>
                                                        </template>
                                                        <template v-else>
                                                          <template v-if="5==slotProps">
                                                            <span>
                                                              USINT</span>
                                                            </template>
                                                            <template v-else>
                                                              <template v-if="6==slotProps">
                                                                <span>
                                                                  UINT</span>
                                                                </template>
                                                                <template v-else>
                                                                  <template v-if="7==slotProps">
                                                                    <span>
                                                                      UDINT</span>
                                                                    </template>
                                                                    <template v-else>
                                                                      <template v-if="8==slotProps">
                                                                        <span>
                                                                          LINT</span>
                                                                        </template>
                                                                        <template v-else>
                                                                          <template v-if="9==slotProps">
                                                                            <span>
                                                                              REAL</span>
                                                                            </template>
                                                                            <template v-else>
                                                                              <template v-if="10==slotProps">
                                                                                <span>
                                                                                  LREAL</span>
                                                                                </template>
                                                                                <template v-else>
                                                                                  <template v-if="11==slotProps">
                                                                                    <span>
                                                                                      TIME</span>
                                                                                    </template>
                                                                                    <template v-else>
                                                                                      <template v-if="12==slotProps">
                                                                                        <span>
                                                                                          LTIME</span>
                                                                                        </template>
                                                                                        <template v-else>
                                                                                          <template v-if="13==slotProps">
                                                                                            <span>
                                                                                              S5TIME</span>
                                                                                            </template>
                                                                                            <template v-else>
                                                                                              <template v-if="14==slotProps">
                                                                                                <span>
                                                                                                  DATE</span>
                                                                                                </template>
                                                                                                <template v-else>
                                                                                                  <template v-if="15==slotProps">
                                                                                                    <span>
                                                                                                      DATE_AND_TIME</span>
                                                                                                    </template>
                                                                                                    <template v-else>
                                                                                                      <template v-if="16==slotProps">
                                                                                                        <span>
                                                                                                          WSTRING</span>
                                                                                                        </template>
                                                                                                        <template v-else>
                                                                                                          <template v-if="17==slotProps">
                                                                                                            <span>
                                                                                                              String</span>
                                                                                                            </template>
                                                                                                            <template v-else>
                                                                                                              <template v-if="18==slotProps">
                                                                                                                <span>
                                                                                                                  ULINT</span>
                                                                                                                </template>
                                                                                                                <template v-else>
                                                                                                                  <template v-if="19==slotProps">
                                                                                                                    <span>
                                                                                                                      WORD</span>
                                                                                                                    </template>
                                                                                                                    <template v-else>
                                                                                                                      <template v-if="20==slotProps">
                                                                                                                        <span>
                                                                                                                          DWORD</span>
                                                                                                                        </template>
                                                                                                                        <template v-else>
                                                                                                                          <template v-if="21==slotProps">
                                                                                                                            <span>
                                                                                                                              LWORD</span>
                                                                                                                            </template>
                                                                                                                            <template v-else>
                                                                                                                              <template v-if="22==slotProps">
                                                                                                                                <span>
                                                                                                                                  CHAR</span>
                                                                                                                                </template>
                                                                                                                                <template v-else>
                                                                                                                                  <template v-if="23==slotProps">
                                                                                                                                    <span>
                                                                                                                                      WCHAR</span>
                                                                                                                                    </template>
                                                                                                                                    <template v-else>
                                                                                                                                    </template>
                                                                                                                                  </template>
                                                                                                                                </template>
                                                                                                                              </template>
                                                                                                                            </template>
                                                                                                                          </template>
                                                                                                                        </template>
                                                                                                                      </template>
                                                                                                                    </template>
                                                                                                                  </template>
                                                                                                                </template>
                                                                                                              </template>
                                                                                                            </template>
                                                                                                          </template>
                                                                                                        </template>
                                                                                                      </template>
                                                                                                    </template>
                                                                                                  </template>
                                                                                                </template>
                                                                                              </template>
                                                                                            </template>
                                                                                          </template>
                                                                                        </template>
                                                                                      </template>
                                                                                    </template>
                                                                                    <template #auth="slotProps">
                                                                                      <template v-if="&quot;ReadOnly&quot;==slotProps">
                                                                                        <span>
                                                                                          ReadOnly</span>
                                                                                        </template>
                                                                                        <template v-else>
                                                                                          <template v-if="&quot;ReadWrite&quot;==slotProps">
                                                                                            <span>
                                                                                              ReadWrite</span>
                                                                                            </template>
                                                                                            <template v-else>
                                                                                              <template v-if="&quot;WriteOnly&quot;==slotProps">
                                                                                                <span>
                                                                                                  WriteOnly</span>
                                                                                                </template>
                                                                                                <template v-else>
                                                                                                </template>
                                                                                              </template>
                                                                                            </template>
                                                                                          </template>
                                                                                          <template #action="slotProps">
                                                                                            <div class="editable-row-operations">
                                                                                              <span>
                                                                                                <a @click="() => (edit(slotIndex))">
                                                                                                  <a-icon type="edit">
                                                                                                  </a-icon>
                                                                                                  {{ " "+$t("dataModel.opcuaModel.NodeIDEdit") }}</a>
                                                                                                </span>
                                                                                                <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event197) => (deleteRecord(slotIndex.uuid,slotIndex.muid))">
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
                                                                                        </a-card>
                                                                                        <a-drawer :title="isEdit?$t(&quot;dataModel.opcuaModel.EditNodeID&quot;):$t(&quot;dataModel.opcuaModel.AddNodeID&quot;)" width="720" :visible="RegisterVisible" :body-style="{paddingBottom:&quot;80px&quot;}" @close="onClose">
                                                                                          <a-spin :spinning="ShowRegisterLoading" tip="Loading..." style="padding: 1px">
                                                                                            <a-form :form="RegisterForm" layout="vertical" @submit="AddNodeId">
                                                                                              <a-alert type="error" :closable="true" :message="error" showIcon="" v-show="error" style="margin-bottom: 24px">
                                                                                              </a-alert>
                                                                                              <a-row gutter="16">
                                                                                                <a-col span="12">
                                                                                                  <a-form-item :label="$t(&quot;dataModel.opcuaModel.NodeIDName&quot;)">
                                                                                                    <a-input autocomplete="autocomplete" v-decorator="[&quot;NodeIDName&quot;,{rules:[{required:true,validator:isValidateTxtNonSpec,message:$t(&quot;device.deviceNameVal&quot;),whitespace:true}]}]">
                                                                                                    </a-input>
                                                                                                  </a-form-item>
                                                                                                </a-col>
                                                                                                <a-col span="12">
                                                                                                  <a-form-item :label="$t(&quot;dataModel.SimS7Model.DataFrom&quot;)">
                                                                                                    <a-select autocomplete="autocomplete" v-decorator="[&quot;DataFromType&quot;,{initialValue:0,rules:[{required:true,type:&quot;number&quot;,message:$t(&quot;dataModel.SimS7Model.DataFrom&quot;),whitespace:true}]}]" @change="DataFromCharge">
                                                                                                    </a-select>
                                                                                                  </a-form-item>
                                                                                                </a-col>
                                                                                                <template v-if="0==DataFrom">
                                                                                                  <a-col span="12">
                                                                                                    <a-form-item :label="$t(&quot;dataModel.SimS7Model.DBIndex&quot;)">
                                                                                                      <a-input autocomplete="autocomplete" v-decorator="[&quot;DBIndex&quot;,{rules:[{required:true,message:$t(&quot;dataModel.SimS7Model.DBIndex&quot;),whitespace:true}]}]">
                                                                                                      </a-input>
                                                                                                    </a-form-item>
                                                                                                  </a-col>
                                                                                                </template>
                                                                                                <template v-else>
                                                                                                </template>
                                                                                                <a-col span="12">
                                                                                                  <a-form-item :label="0==DataFrom?$t(&quot;dataModel.SimS7Model.DBOffset&quot;):$t(&quot;dataModel.SimS7Model.DBAddress&quot;)">
                                                                                                    <a-input autocomplete="autocomplete" v-decorator="[&quot;DBOffset&quot;,{rules:[{required:true,message:0==DataFrom?$t(&quot;dataModel.SimS7Model.DBOffset&quot;):$t(&quot;dataModel.SimS7Model.DBAddress&quot;),whitespace:true}]}]">
                                                                                                    </a-input>
                                                                                                  </a-form-item>
                                                                                                </a-col>
                                                                                                <a-col span="12">
                                                                                                  <a-form-item :label="$t(&quot;dataModel.opcuaModel.NodeIDDataType&quot;)">
                                                                                                    <a-select autocomplete="autocomplete" v-decorator="[&quot;NodeIDDataType&quot;,{rules:[{required:true,message:$t(&quot;dataModel.opcuaModel.NodeIDDataType&quot;),whitespace:true}]}]" class="DataType" @change="DataTypeCharge">
                                                                                                      <a-select-option value="0">
                                                                                                        Bool</a-select-option>
                                                                                                        <a-select-option value="1">
                                                                                                          Byte</a-select-option>
                                                                                                          <a-select-option value="2">
                                                                                                            SINT</a-select-option>
                                                                                                            <a-select-option value="3">
                                                                                                              INT</a-select-option>
                                                                                                              <a-select-option value="4">
                                                                                                                DINT</a-select-option>
                                                                                                                <a-select-option value="5">
                                                                                                                  USINT</a-select-option>
                                                                                                                  <a-select-option value="6">
                                                                                                                    UINT</a-select-option>
                                                                                                                    <a-select-option value="7">
                                                                                                                      UDINT</a-select-option>
                                                                                                                      <a-select-option value="8">
                                                                                                                        LINT</a-select-option>
                                                                                                                        <a-select-option value="18">
                                                                                                                          ULINT</a-select-option>
                                                                                                                          <a-select-option value="19">
                                                                                                                            WORD</a-select-option>
                                                                                                                            <a-select-option value="20">
                                                                                                                              DWORD</a-select-option>
                                                                                                                              <a-select-option value="21">
                                                                                                                                LWORD</a-select-option>
                                                                                                                                <a-select-option value="9">
                                                                                                                                  REAL</a-select-option>
                                                                                                                                  <a-select-option value="10">
                                                                                                                                    LREAL</a-select-option>
                                                                                                                                    <a-select-option value="16">
                                                                                                                                      WSTRING</a-select-option>
                                                                                                                                      <a-select-option value="17">
                                                                                                                                        STRING</a-select-option>
                                                                                                                                        <a-select-option value="11">
                                                                                                                                          TIME</a-select-option>
                                                                                                                                          <a-select-option value="12">
                                                                                                                                            LTIME</a-select-option>
                                                                                                                                            <a-select-option value="13">
                                                                                                                                              S5TIME</a-select-option>
                                                                                                                                              <a-select-option value="14">
                                                                                                                                                DATE</a-select-option>
                                                                                                                                                <a-select-option value="15">
                                                                                                                                                  DATE_AND_TIME</a-select-option>
                                                                                                                                                  <a-select-option value="22">
                                                                                                                                                    CHAR</a-select-option>
                                                                                                                                                    <a-select-option value="23">
                                                                                                                                                      WCHAR</a-select-option>
                                                                                                                                                    </a-select>
                                                                                                                                                  </a-form-item>
                                                                                                                                                </a-col>
                                                                                                                                                <template v-if="&quot;16&quot;==S7DataType||&quot;17&quot;==S7DataType">
                                                                                                                                                  <a-col span="12">
                                                                                                                                                    <a-form-item :label="$t(&quot;dataModel.SimS7Model.StringLength&quot;)">
                                                                                                                                                      <a-tooltip placement="top">
                                                                                                                                                        <template>
                                                                                                                                                          <span>
                                                                                                                                                            {{ $t("dataModel.SimS7Model.StringLength") }}</span>
                                                                                                                                                          </template>
                                                                                                                                                          <a-input autocomplete="autocomplete" v-decorator="[&quot;StringLength&quot;,{initialValue:&quot;254&quot;,rules:[{required:true,message:$t(&quot;dataModel.SimS7Model.StringLength&quot;)}]}]">
                                                                                                                                                          </a-input>
                                                                                                                                                        </a-tooltip>
                                                                                                                                                      </a-form-item>
                                                                                                                                                    </a-col>
                                                                                                                                                  </template>
                                                                                                                                                  <template v-else>
                                                                                                                                                  </template>
                                                                                                                                                  <template v-if="&quot;20&quot;==S7DataType||&quot;21&quot;==S7DataType||&quot;1&quot;==S7DataType||&quot;19&quot;==S7DataType">
                                                                                                                                                    <a-col span="12">
                                                                                                                                                      <a-form-item :label="$t(&quot;dataModel.SimS7Model.IsHaveUnsigned&quot;)">
                                                                                                                                                        <a-tooltip placement="top">
                                                                                                                                                          <template>
                                                                                                                                                            <span>
                                                                                                                                                              {{ $t("dataModel.SimS7Model.IsHaveUnsigned") }}</span>
                                                                                                                                                            </template>
                                                                                                                                                            <a-select autocomplete="autocomplete" v-decorator="[&quot;IsHaveUnsigned&quot;,{initialValue:&quot;0&quot;,rules:[{required:true,message:$t(&quot;dataModel.SimS7Model.IsHaveUnsigned&quot;)}]}]">
                                                                                                                                                              <a-select-option value="0">
                                                                                                                                                                {{ $t("dataModel.SimS7Model.IsSigned") }}</a-select-option>
                                                                                                                                                                <a-select-option value="1">
                                                                                                                                                                  {{ $t("dataModel.SimS7Model.IsUnsigned") }}</a-select-option>
                                                                                                                                                                </a-select>
                                                                                                                                                              </a-tooltip>
                                                                                                                                                            </a-form-item>
                                                                                                                                                          </a-col>
                                                                                                                                                        </template>
                                                                                                                                                        <template v-else>
                                                                                                                                                        </template>
                                                                                                                                                        <a-col span="12">
                                                                                                                                                          <a-form-item :label="$t(&quot;dataModel.opcuaModel.NodeIDAccessLevel&quot;)">
                                                                                                                                                            <a-select autocomplete="autocomplete" v-decorator="[&quot;NodeIDAccessLevel&quot;,{rules:[{required:true,message:$t(&quot;dataModel.opcuaModel.NodeIDAccessLevel&quot;),whitespace:true}]}]" class="DataType">
                                                                                                                                                              <a-select-option value="ReadOnly">
                                                                                                                                                                ReadOnly</a-select-option>
                                                                                                                                                                <a-select-option value="ReadWrite">
                                                                                                                                                                  ReadWrite</a-select-option>
                                                                                                                                                                  <a-select-option value="WriteOnly">
                                                                                                                                                                    WriteOnly</a-select-option>
                                                                                                                                                                  </a-select>
                                                                                                                                                                </a-form-item>
                                                                                                                                                              </a-col>
                                                                                                                                                              <a-col span="12">
                                                                                                                                                                <a-form-item :label="$t(&quot;dataModel.modbusModel.ConversionExpression&quot;)">
                                                                                                                                                                  <a-tooltip placement="top">
                                                                                                                                                                    <template>
                                                                                                                                                                      <span>
                                                                                                                                                                        {{ $t("dataModel.modbusModel.ConversionExpressionTips") }}</span>
                                                                                                                                                                      </template>
                                                                                                                                                                      <a-input autocomplete="autocomplete" v-decorator="[&quot;ConversionExpression&quot;,{rules:[{required:false,message:$t(&quot;dataModel.modbusModel.ConversionExpression&quot;)}]}]">
                                                                                                                                                                      </a-input>
                                                                                                                                                                    </a-tooltip>
                                                                                                                                                                  </a-form-item>
                                                                                                                                                                </a-col>
                                                                                                                                                                <a-col span="12">
                                                                                                                                                                  <a-form-item :label="$t(&quot;dataModel.editData.dataUnit&quot;)">
                                                                                                                                                                    <a-input autocomplete="autocomplete" v-decorator="[&quot;dataUnit&quot;,{rules:[{required:false,message:$t(&quot;dataModel.editData.dataUnit&quot;)}]}]">
                                                                                                                                                                    </a-input>
                                                                                                                                                                  </a-form-item>
                                                                                                                                                                </a-col>
                                                                                                                                                                <a-col span="12">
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
                                                                                                                                                                      </a-col>
                                                                                                                                                                      <template v-if="alarmStatus">
                                                                                                                                                                        <div>
                                                                                                                                                                          <a-col span="12">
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
                                                                                                                                                                                    </a-col>
                                                                                                                                                                                    <a-col span="12">
                                                                                                                                                                                      <a-form-item :label="$t(&quot;dataModel.editData.AlarmMessage&quot;)">
                                                                                                                                                                                        <a-input autocomplete="autocomplete" v-decorator="[&quot;AlarmMessage&quot;,{rules:[{required:true,message:$t(&quot;dataModel.editData.AlarmMessage&quot;)}]}]">
                                                                                                                                                                                        </a-input>
                                                                                                                                                                                      </a-form-item>
                                                                                                                                                                                    </a-col>
                                                                                                                                                                                    <a-col span="12">
                                                                                                                                                                                      <a-form-item :label="$t(&quot;dataModel.editData.AlarmClearMessage&quot;)">
                                                                                                                                                                                        <a-input autocomplete="autocomplete" v-decorator="[&quot;AlarmClearMessage&quot;,{rules:[{required:false,message:$t(&quot;dataModel.editData.AlarmClearMessage&quot;)}]}]">
                                                                                                                                                                                        </a-input>
                                                                                                                                                                                      </a-form-item>
                                                                                                                                                                                    </a-col>
                                                                                                                                                                                  </div>
                                                                                                                                                                                </template>
                                                                                                                                                                                <template v-else>
                                                                                                                                                                                  <div>
                                                                                                                                                                                    <a-col span="12">
                                                                                                                                                                                      <a-form-item :label="$t(&quot;dataModel.editData.dataRecord&quot;)">
                                                                                                                                                                                        <a-select autocomplete="autocomplete" v-decorator="[&quot;dataRecord&quot;,{rules:[{required:true,message:$t(&quot;dataModel.editData.dataRecord&quot;)}]}]" @change="recordCharge">
                                                                                                                                                                                          <a-select-option value="1" selectd="">
                                                                                                                                                                                            {{ $t("dataModel.editData.dataAlarmYes") }}</a-select-option>
                                                                                                                                                                                            <a-select-option value="0">
                                                                                                                                                                                              {{ $t("dataModel.editData.dataAlarmNo") }}</a-select-option>
                                                                                                                                                                                            </a-select>
                                                                                                                                                                                          </a-form-item>
                                                                                                                                                                                        </a-col>
                                                                                                                                                                                        <template v-if="recordStatus">
                                                                                                                                                                                          <a-col span="12">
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
                                                                                                                                                                                                  </a-col>
                                                                                                                                                                                                </template>
                                                                                                                                                                                                <template v-else>
                                                                                                                                                                                                </template>
                                                                                                                                                                                                <template v-if="!recordStatus||0!=DataRecordType&&3!=DataRecordType">
                                                                                                                                                                                                </template>
                                                                                                                                                                                                <template v-else>
                                                                                                                                                                                                  <a-col span="12">
                                                                                                                                                                                                    <a-form-item :label="0==DataRecordType?$t(&quot;dataModel.dataRecordChargeValue&quot;):$t(&quot;dataModel.dataRecordChangeRateValue&quot;)">
                                                                                                                                                                                                      <a-input min="1" autocomplete="autocomplete" v-decorator="[&quot;dataRecordChargeValue&quot;,{rules:[{required:true,message:$t(&quot;dataModel.dataRecordChargeValue&quot;)}]}]" style="width: 100%">
                                                                                                                                                                                                      </a-input>
                                                                                                                                                                                                    </a-form-item>
                                                                                                                                                                                                  </a-col>
                                                                                                                                                                                                </template>
                                                                                                                                                                                                <template v-if="recordStatus&&1==DataRecordType">
                                                                                                                                                                                                  <a-col span="12">
                                                                                                                                                                                                    <a-form-item :label="$t(&quot;dataModel.editData.dataRecordTime&quot;)">
                                                                                                                                                                                                      <a-input-number min="1" autocomplete="autocomplete" v-decorator="[&quot;dataRecordTime&quot;,{rules:[{required:true,message:$t(&quot;dataModel.editData.dataRecordTime&quot;)}]}]" style="width: 100%">
                                                                                                                                                                                                      </a-input-number>
                                                                                                                                                                                                    </a-form-item>
                                                                                                                                                                                                  </a-col>
                                                                                                                                                                                                </template>
                                                                                                                                                                                                <template v-else>
                                                                                                                                                                                                </template>
                                                                                                                                                                                              </div>
                                                                                                                                                                                            </template>
                                                                                                                                                                                          </a-row>
                                                                                                                                                                                          <a-row gutter="16">
                                                                                                                                                                                            <a-col span="24">
                                                                                                                                                                                              <a-form-item :label="$t(&quot;dataModel.opcuaModel.NodeIDDec&quot;)">
                                                                                                                                                                                                <a-textarea autocomplete="autocomplete" v-decorator="[&quot;NodeIDDec&quot;,{rules:[{required:false,message:$t(&quot;dataModel.opcuaModel.NodeIDDec&quot;),whitespace:true}]}]">
                                                                                                                                                                                                </a-textarea>
                                                                                                                                                                                              </a-form-item>
                                                                                                                                                                                            </a-col>
                                                                                                                                                                                          </a-row>
                                                                                                                                                                                        </a-form>
                                                                                                                                                                                      </a-spin>
                                                                                                                                                                                      <div :style="{position:&quot;absolute&quot;,right:0,bottom:0,width:&quot;100%&quot;,borderTop:&quot;1px solid #e9e9e9&quot;,padding:&quot;10px 16px&quot;,background:&quot;#fff&quot;,textAlign:&quot;right&quot;,zIndex:1}">
                                                                                                                                                                                        <template v-if="isEdit">
                                                                                                                                                                                          <a-button key="submit" :style="{marginRight:&quot;8px&quot;}" type="primary" @click="save">
                                                                                                                                                                                            {{ " "+$t("component.deviceDataModel.Edit")+" " }}</a-button>
                                                                                                                                                                                          </template>
                                                                                                                                                                                          <template v-else>
                                                                                                                                                                                            <a-button key="submit" :style="{marginRight:&quot;8px&quot;}" type="primary" @click="AddNodeId">
                                                                                                                                                                                              {{ " "+$t("component.deviceDataModel.submit")+" " }}</a-button>
                                                                                                                                                                                            </template>
                                                                                                                                                                                            <a-button key="back" @click="(event205) => { RegisterVisible=false; }">
                                                                                                                                                                                              {{ " "+$t("component.deviceDataModel.cancel")+" " }}</a-button>
                                                                                                                                                                                            </div>
                                                                                                                                                                                          </a-drawer>
                                                                                                                                                                                        </div>
</template>

<script>import * as module_4 from "@/utils/modules/2909.js";
import * as module_5 from "@/utils/runtime/c7eb.js";
import * as module_6 from "@/utils/modules/53ca.js";
import * as module_7 from "@/utils/runtime/1da1.js";
import * as module_8 from "@/api/services/ff68.js";
import * as module_9 from "@/constants/routes.js";
import * as module_10 from "@/utils/modules/e39e.js";
import * as module_13 from "@/utils/modules/2877.js";
import * as __inline_ff68 from "@/api/services/ff68.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_da02 from "@/constants/modules/da02.js";
var list11 = [];
export default {
  name: "SimS7DataList",
  data: function () {
    var vm29 = this;
    return {
      isEdit: false,
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      localUpgradeUrl: module_9.LOCALUPGATEDATAMODEL + "/" + this.$route.params.uid,
      json_fields_cn: {
        "数据名称": "name",
        "数据来源": {
          field: "DataFromType",
          callback: function (param31) {
            switch (param31) {
              case 0:
                return "DB";
              case 1:
                return "I区";
              case 2:
                return "Q区";
              case 3:
                return "M区";
            }
          }
        },
        "数据块序号": "DBIndex",
        "数据偏移": "DBOffset",
        "字符串长度": "StringMaxLength",
        "是否有符号": {
          field: "IsHaveUnsigned",
          callback: function (param33) {
            switch (param33) {
              case 0:
                return "有符号";
              case 1:
                return "无符号";
            }
          }
        },
        "权限(ReadOnly,ReadWrite)": "auth",
        "类型": {
          field: "type",
          callback: function (param35) {
            switch (param35) {
              case "0":
                return "Bool";
              case "1":
                return "Byte";
              case "2":
                return "SINT";
              case "3":
                return "INT";
              case "4":
                return "DINT";
              case "5":
                return "USINT";
              case "6":
                return "UINT";
              case "7":
                return "UDINT";
              case "8":
                return "LINT";
              case "9":
                return "REAL";
              case "10":
                return "LREAL";
              case "11":
                return "TIME";
              case "12":
                return "LTIME";
              case "13":
                return "S5TIME";
              case "14":
                return "DATE";
              case "15":
                return "DATE_AND_TIME";
              case "16":
                return "WSTRING";
              case "17":
                return "String";
              case "18":
                return "ULINT";
              case "19":
                return "WORD";
              case "20":
                return "DWORD";
              case "21":
                return "LWORD";
              case "22":
                return "CHAR";
              case "23":
                return "WCHAR";
            }
          }
        },
        "单位": "unit",
        "转换关系": "conversionExpression",
        "是否告警(是,否)": {
          field: "alarm",
          callback: function (param37) {
            switch (param37) {
              case 0:
                return "否";
              case 1:
                return "是";
            }
          }
        },
        "告警等级(提示、次要、重要、紧急、致命)": {
          field: "alarmLevel",
          callback: function (param39) {
            switch (param39) {
              case 0:
                return "提示";
              case 1:
                return "次要";
              case 2:
                return "重要";
              case 3:
                return "紧急";
              case 4:
                return "致命";
            }
          }
        },
        "告警消息": "AlarmMessage",
        "告警消除消息": "AlarmClearMessage",
        "是否存储(是,否)": {
          field: "record",
          callback: function (param41) {
            switch (param41) {
              case 0:
                return "否";
              case 1:
                return "是";
            }
          }
        },
        "存储类型(变化存储、定时存储、即时存储)": {
          field: "RecordType",
          callback: function (param43) {
            switch (param43) {
              case 0:
                return "变化存储";
              case 1:
                return "定时存储";
              case 2:
                return "即时存储";
            }
          }
        },
        "定时时间": "recordInterval",
        "变化值": "RecordDataCharge",
        "保留小数": "FloatAccuracy",
        "模型类型(勿修改)": "modeltype",
        "数据ID(勿修改，留空即可新增)": "uuid"
      },
      json_meta: [[{
        " key ": " charset ",
        " value ": " utf- 8 "
      }]],
      exportName: "西门子S7数据模板",
      DataFrom: 0,
      DataRecordType: 0,
      registerGroupListTable: true,
      error: "",
      NodeIDAccessLevel: [],
      ShowRegisterLoading: false,
      alarmStatus: 0,
      recordStatus: 0,
      EditForm: this.$form.createForm(this),
      RegisterForm: this.$form.createForm(this),
      selectDataTableUuid: [],
      rowSelection: {
        onSelect: this.onDataTableSelect,
        onSelectAll: this.onDataTableSelectAll
      },
      searchText: "",
      searchInput: null,
      searchedColumn: "",
      S7DataType: 0,
      RegisterVisible: false,
      editVisible: false,
      messageShowLoad: false,
      RegisterMessageShowLoad: false,
      registerGroupColumns: [{
        slotName: this.$t("dataModel.opcuaModel.NodeIDName"),
        scopedSlots: {
          filterDropdown: "filterDropdown",
          filterIcon: "filterIcon",
          customRender: "name",
          title: this.$t("dataModel.opcuaModel.NodeIDName")
        },
        width: "15%",
        dataIndex: "name",
        onFilter: function (param45, param46) {
          return param46.name.toString().toLowerCase().includes(param45.toLowerCase());
        },
        onFilterDropdownVisibleChange: function (param49) {
          param49 && setTimeout(function () {
            vm29.searchInput.focus();
          }, 0);
        }
      }, {
        slotName: this.$t("dataModel.SimS7Model.DataFrom"),
        scopedSlots: {
          customRender: "DataFrom",
          title: this.$t("dataModel.SimS7Model.DataFrom")
        },
        width: "15%",
        align: "left",
        dataIndex: "DataFromType"
      }, {
        slotName: this.$t("dataModel.opcuaModel.NodeIDDataType"),
        scopedSlots: {
          customRender: "NodeIDDataType",
          title: this.$t("dataModel.opcuaModel.NodeIDDataType")
        },
        width: "15%",
        align: "center",
        dataIndex: "type"
      }, {
        slotName: this.$t("dataModel.opcuaModel.NodeIDAccessLevel"),
        scopedSlots: {
          customRender: "NodeIDAccessLevel",
          title: this.$t("dataModel.opcuaModel.NodeIDAccessLevel")
        },
        width: "15%",
        align: "center",
        dataIndex: "auth"
      }, {
        title: this.$t("dataModel.modelTableOpt"),
        width: "15%",
        scopedSlots: {
          customRender: "action"
        }
      }],
      dataSource: list11,
      registerGroupDataSource: [],
      selectedRows: []
    };
  },
  created: function () {
    this.NodeIdList();
    this.registerGroupListTable = true;
  },
  activated: function () {},
  mounted: function () {},
  computed: {},
  authorize: {
    deleteRecord: "delete"
  },
  methods: {
    handleExport: function () {
      var vm51 = this;
      return module_7.a(module_5.a().mark(function fn53() {
        var local54;
        return module_5.a().wrap(function (param57) {
          for (;;) switch (param57.prev = param57.next) {
            case 0:
              return local54 = vm51.registerGroupDataSource.map(function (param59) {
                var record60 = {};
                for (var local61 in vm51.json_fields_cn) {
                  var local62 = vm51.json_fields_cn[local61];
                  if ("string" == typeof local62) record60[local61] = param59[local62];else {
                    if ("object" === module_6.a(local62) && local62.field) {
                      var local63 = param59[local62.field];
                      local62.callback ? record60[local61] = local62.callback(local63) : record60[local61] = local63;
                    }
                  }
                }
                return record60;
              }), param57.next = 3, module_10.b(local54, vm51.json_fields_cn, vm51.exportName, "", false);
            case 3:
            case "end":
              return param57.stop();
          }
        }, fn53);
      }))();
    },
    beforeUpload: function () {
      this.$message.loading({
        content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
        loadingKey: "updatable",
        duration: 0
      });
    },
    isSpec: function (param69) {
      return /[~!@#$%^&*<>|'-]/gi.test(param69);
    },
    isValidateTxtNonSpec: function (param71, param72, param73) {
      if (null != param72 && "" !== param72) {
        var local74 = param72.charAt(0);
        this.isSpec(param72) || -1 !== param72.indexOf(" ") || !isNaN(parseFloat(local74)) && isFinite(local74) ? param73(new Error(this.$t("status.noSpecialCharOrSpace"))) : param73();
      } else param73();
    },
    localUpgradeCharge: function (param79) {
      if (this.dataSource = [], this.messageShowLoad = true, "done" === param79.file.status) {
        var local80 = param79.file.response;
        this.$message.destroy();
        local80.Code == 0 ? (this.$message.success("".concat(param79.file.name, " ") + this.$t("dataModel.importSuccess")), this.NodeIdList(this.registerUUID)) : -2 == local80.Code ? this.$message.error("".concat(param79.file.name, " ") + this.$t("dataModel.FormatError")) : this.$message.error("".concat(param79.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else param79.file.status;
      this.messageShowLoad = false;
    },
    handleSearch: function (param83, param84, param85) {
      param84();
      this.searchText = param83[0];
      this.searchedColumn = param85;
    },
    handleReset: function (param89) {
      param89();
      this.searchText = "";
    },
    DataFromCharge: function (param91) {
      this.DataFrom = param91;
    },
    DataTypeCharge: function (param93) {
      this.S7DataType = param93;
    },
    chargeDataRecordType: function (param95) {
      this.DataRecordType = parseInt(param95);
    },
    onClose: function () {
      this.RegisterVisible = false;
    },
    edit: function (param97) {
      var vm98 = this;
      this.isEdit = true;
      this.RegisterVisible = true;
      this.editingKey = param97.uuid;
      this.alarmStatus = param97.alarm;
      this.recordStatus = param97.record;
      this.ShowRegisterLoading = true;
      this.DataRecordType = param97.RecordType;
      this.DataFrom = param97.DataFromType;
      param97.recordInterval == 0 && (param97.recordInterval = 1);
      this.S7DataType = param97.type;
      setTimeout(function () {
        vm98.RegisterForm.setFieldsValue({
          NodeIDName: param97.name,
          DataFromType: param97.DataFromType,
          NodeIDDataType: param97.type,
          NodeIDAccessLevel: param97.auth,
          dataUnit: param97.unit,
          DBOffset: param97.DBOffset,
          StringLength: param97.StringMaxLength,
          IsHaveUnsigned: param97.IsHaveUnsigned ? param97.IsHaveUnsigned.toString() : "0",
          ConversionExpression: param97.conversionExpression,
          NodeIDDec: param97.Description
        });
        param97.alarm == 1 ? vm98.RegisterForm.setFieldsValue({
          dataAlarm: param97.alarm.toString(),
          AlarmLevel: param97.alarmLevel.toString(),
          dataRecord: param97.record.toString(),
          AlarmMessage: param97.AlarmMessage,
          AlarmClearMessage: param97.AlarmClearMessage
        }) : param97.record == 1 ? vm98.RegisterForm.setFieldsValue({
          dataAlarm: param97.alarm.toString(),
          dataRecord: param97.record.toString(),
          dataRecordType: param97.RecordType.toString(),
          dataRecordChargeValue: param97.RecordDataCharge.toString(),
          dataRecordTime: param97.recordInterval.toString()
        }) : vm98.RegisterForm.setFieldsValue({
          dataRecord: param97.record.toString(),
          dataAlarm: param97.alarm.toString()
        });
        vm98.DataFrom == 0 && vm98.RegisterForm.setFieldsValue({
          DBIndex: param97.DBIndex.toString()
        });
        vm98.ShowRegisterLoading = false;
      }, 500);
      this.editVisible = true;
    },
    save: function () {
      var vm101 = this;
      this.RegisterForm.validateFields(function (param103) {
        if (!param103) {
          var record104 = {
            uuid: vm101.editingKey,
            muid: vm101.$route.params.uid,
            data: {
              name: vm101.RegisterForm.getFieldValue("NodeIDName"),
              DataFromType: vm101.RegisterForm.getFieldValue("DataFromType"),
              auth: vm101.RegisterForm.getFieldValue("NodeIDAccessLevel"),
              type: vm101.RegisterForm.getFieldValue("NodeIDDataType"),
              unit: vm101.RegisterForm.getFieldValue("dataUnit"),
              DBOffset: vm101.RegisterForm.getFieldValue("DBOffset"),
              StringMaxLength: parseInt(vm101.RegisterForm.getFieldValue("StringLength")),
              IsHaveUnsigned: parseInt(vm101.RegisterForm.getFieldValue("IsHaveUnsigned")),
              conversionExpression: vm101.RegisterForm.getFieldValue("ConversionExpression"),
              alarm: parseInt(vm101.RegisterForm.getFieldValue("dataAlarm")),
              record: parseInt(vm101.RegisterForm.getFieldValue("dataRecord")),
              Description: vm101.RegisterForm.getFieldValue("NodeIDDec")
            }
          };
          record104.data.alarm == 1 && (record104.data.alarmLevel = parseInt(vm101.RegisterForm.getFieldValue("AlarmLevel")), record104.data.AlarmMessage = vm101.RegisterForm.getFieldValue("AlarmMessage"), record104.data.AlarmClearMessage = vm101.RegisterForm.getFieldValue("AlarmClearMessage"));
          record104.data.record == 1 && (record104.data.recordInterval = parseInt(vm101.RegisterForm.getFieldValue("dataRecordTime")), record104.data.RecordType = parseInt(vm101.RegisterForm.getFieldValue("dataRecordType")), record104.data.recordInterval = parseInt(vm101.RegisterForm.getFieldValue("dataRecordTime")), record104.data.RecordDataCharge = vm101.RegisterForm.getFieldValue("dataRecordChargeValue") ? vm101.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "");
          vm101.DataFrom == 0 && (record104.data.DBIndex = parseInt(vm101.RegisterForm.getFieldValue("DBIndex")));
          var local105 = vm101;
          module_8.d(record104).then(function (param109) {
            if (param109.data.code == 2002) {
              var local110 = module_4.a(local105.registerGroupDataSource),
                local111 = local110.filter(function (param115) {
                  return local105.editingKey === param115.uuid;
                })[0];
              local111 && (local105.DataFrom = parseInt(local105.RegisterForm.getFieldValue("DataFromType")), local111.name = local105.RegisterForm.getFieldValue("NodeIDName"), local111.NodeIDPath = local105.RegisterForm.getFieldValue("NodeIDPath"), local111.DataFromType = parseInt(local105.RegisterForm.getFieldValue("DataFromType")), local111.DBIndex = parseInt(local105.RegisterForm.getFieldValue("DBIndex")), local111.DBOffset = local105.RegisterForm.getFieldValue("DBOffset"), local111.StringMaxLength = parseInt(local105.RegisterForm.getFieldValue("StringLength")), local111.IsHaveUnsigned = parseInt(local105.RegisterForm.getFieldValue("IsHaveUnsigned")), local111.auth = local105.RegisterForm.getFieldValue("NodeIDAccessLevel"), local111.type = local105.RegisterForm.getFieldValue("NodeIDDataType"), local111.unit = local105.RegisterForm.getFieldValue("dataUnit"), local111.conversionExpression = local105.RegisterForm.getFieldValue("ConversionExpression"), local111.alarm = parseInt(local105.RegisterForm.getFieldValue("dataAlarm")), local111.alarmLevel = parseInt(local105.RegisterForm.getFieldValue("AlarmLevel")), local111.AlarmMessage = local105.RegisterForm.getFieldValue("AlarmMessage"), local111.AlarmClearMessage = local105.RegisterForm.getFieldValue("AlarmClearMessage"), local111.record = parseInt(local105.RegisterForm.getFieldValue("dataRecord")), local111.RecordType = parseInt(local105.RegisterForm.getFieldValue("dataRecordType")), local111.recordInterval = parseInt(local105.RegisterForm.getFieldValue("dataRecordTime")), local111.RecordDataCharge = local105.RegisterForm.getFieldValue("dataRecordChargeValue") ? local105.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "", local105.registerGroupDataSource = local110);
              local105.$message.success(local105.$t("dataModel.saveSuccess"));
              local105.RegisterVisible = false;
            } else local105.$message.error(local105.$t("dataModel.saveFailed"));
          });
        }
      });
    },
    NodeIdList: function () {
      this.messageShowLoad = true;
      var record117 = {
        muid: this.$route.params.uid
      };
      this.RegisterVisible = false;
      var vm118 = this;
      vm118.registerGroupDataSource = [];
      module_8.e(record117).then(function (param121) {
        vm118.messageShowLoad = false;
        param121.data.code == 0 && (vm118.registerGroupDataSource = param121.data.list);
      }).catch(function () {
        vm118.messageShowLoad = false;
        vm118.$message.error(vm118.$t("loginPage.serverError"), 3);
      });
    },
    AddNodeId: function () {
      var vm123 = this;
      this.RegisterForm.validateFields(function (param125) {
        if (!param125) {
          vm123.messageShowLoad = true;
          var record126 = {
            muid: vm123.$route.params.uid,
            modeltype: 15,
            name: vm123.RegisterForm.getFieldValue("NodeIDName"),
            DataFromType: vm123.RegisterForm.getFieldValue("DataFromType"),
            DBIndex: parseInt(vm123.RegisterForm.getFieldValue("DBIndex")),
            DBOffset: vm123.RegisterForm.getFieldValue("DBOffset"),
            StringMaxLength: parseInt(vm123.RegisterForm.getFieldValue("StringLength")),
            IsHaveUnsigned: parseInt(vm123.RegisterForm.getFieldValue("IsHaveUnsigned")),
            auth: vm123.RegisterForm.getFieldValue("NodeIDAccessLevel"),
            type: vm123.RegisterForm.getFieldValue("NodeIDDataType"),
            unit: vm123.RegisterForm.getFieldValue("dataUnit"),
            conversionExpression: vm123.RegisterForm.getFieldValue("ConversionExpression"),
            alarm: parseInt(vm123.RegisterForm.getFieldValue("dataAlarm")),
            alarmLevel: parseInt(vm123.RegisterForm.getFieldValue("AlarmLevel")),
            AlarmMessage: vm123.RegisterForm.getFieldValue("AlarmMessage"),
            AlarmClearMessage: vm123.RegisterForm.getFieldValue("AlarmClearMessage"),
            record: parseInt(vm123.RegisterForm.getFieldValue("dataRecord")),
            RecordType: vm123.RegisterForm.getFieldValue("dataRecordType") ? parseInt(vm123.RegisterForm.getFieldValue("dataRecordType")) : 0,
            recordInterval: vm123.RegisterForm.getFieldValue("dataRecordTime") ? parseInt(vm123.RegisterForm.getFieldValue("dataRecordTime")) : 0,
            RecordDataCharge: vm123.RegisterForm.getFieldValue("dataRecordChargeValue") ? vm123.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "",
            Description: vm123.RegisterForm.getFieldValue("NodeIDDec")
          };
          vm123.RegisterVisible = false;
          var local127 = vm123;
          module_8.b(record126).then(function (param131) {
            local127.messageShowLoad = false;
            param131.data.code == 2002 ? (local127.NodeIdList(), local127.$message.success(local127.$t("dataModel.saveSuccess"))) : param131.data.code == 2001 ? local127.$message.error(local127.$t("dataModel.modbusModel.RegisterExist")) : local127.$message.error(local127.$t("dataModel.saveFailed"));
          }).catch(function () {
            local127.messageShowLoad = false;
            local127.$message.error(local127.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    deleteRecord: function (param133, param134) {
      var vm135 = this,
        record136 = {
          uuid: param133,
          muid: param134
        };
      module_8.c(record136).then(function (param141) {
        param141.data.code == 200 ? (vm135.$message.success(vm135.$t("dataModel.deleteSuccess")), vm135.NodeIdList()) : vm135.$message.error(vm135.$t("dataModel.deleteFailed"));
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/SiemensS7Model");
    },
    alarmCharge: function (param143) {
      this.alarmStatus = parseInt(param143);
      var vm144 = this;
      this.$nextTick(function () {
        vm144.RegisterForm.setFieldsValue({
          AlarmLevel: "0"
        });
      });
    },
    recordCharge: function (param147) {
      this.recordStatus = parseInt(param147);
    }
  }
};</script>
<style src="@/styles/chunks/chunk-cbfe987c.css"></style>
