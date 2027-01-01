<template>
<div>
  <a-card style="min-height: 400px">
    <a-space class="operator">
      <a-button type="primary" @click="(event) => { RegisterVisible=true,isEdit=false; }">
        <a-icon type="plus">
        </a-icon>
        {{ $t('dataModel.SimS7Model.AddData') }}</a-button>
        <a-button type="default" @click="onBlackCLK()">
          <a-icon type="backward">
          </a-icon>
          {{ $t('dataModel.opcuaModel.Back') }}</a-button>
          <a-button type="link" @click="handleExport">
            <a-icon type="export">
            </a-icon>
            {{ $t('dataModel.export') }}</a-button>
            <a-upload name="file" :multiple="false" :action="localUpgradeUrl" :showUploadList="false" :beforeUpload="beforeUpload" @change="localUpgradeCharge">
              <a-button type="link">
                <a-icon type="import">
                </a-icon>
                {{ $t('dataModel.import') }}</a-button>
              </a-upload>
            </a-space>
            <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
              <a-table class="ant-table-tbody" :pagination="pagination" rowKey="name" :columns="registerGroupColumns" :data-source="registerGroupDataSource">
                <template v-for="(item, index) in registerGroupColumns">
                  <template :slot="item.slotName">
                    <span :key="index">
                      {{ $t(item.slotName) }}</span>
                    </template>
                  </template>
                  <template #filterDropdown="{ setSelectedKeys, selectedKeys, confirm, clearFilters, column }">
                    <div style="padding: 8px">
                      <a-input style="width: 188px; margin-bottom: 8px; display: block" :placeholder="'Search '.concat(column.dataIndex)" :value="selectedKeys[0]" v-ant-ref="function(value){return searchInput=value;}" @change="(event) => { return setSelectedKeys(event.target.value?[event.target.value]:[]); }" @pressEnter="handleSearch(selectedKeys,confirm,column.dataIndex)">
                      </a-input>
                      <a-button style="width: 90px; margin-right: 8px" type="primary" icon="search" size="small" @click="handleSearch(selectedKeys,confirm,column.dataIndex)">
                        {{ $t('readData.Search') }}</a-button>
                        <a-button style="width: 90px" size="small" @click="handleReset(clearFilters)">
                          {{ $t('readData.Reset') }}</a-button>
                        </div>
                      </template>
                      <template #filterIcon="slotScope">
                        <a-icon :style="{color:slotScope?'#108ee9':void 0}" type="search">
                        </a-icon>
                      </template>
                      <template #name="slotScope, slotData, slotPosition, slotMeta">
                        <template v-if="searchText&amp;&amp;searchedColumn===slotMeta.dataIndex">
                          <span>
                            <template v-for="(item, index) in slotScope.toString().split(new RegExp('(?<='.concat(searchText,')|(?=').concat(searchText,')'),'i'))">
                              <template v-if="item.toLowerCase()===searchText.toLowerCase()">
                                <mark class="highlight" :key="index">
                                  {{ $t(item) }}</mark>
                                </template>
                                <template v-else>
                                  {{ $t(item) }}</template>
                                </template>
                              </span>
                            </template>
                            <template v-else>
                              {{ $t(slotScope) }}</template>
                            </template>
                            <template #DataFrom="slotScope">
                              <template v-if="0==slotScope">
                                <span>
                                  {{ $t('dataModel.SimS7Model.DB') }}</span>
                                </template>
                                <template v-if="1==slotScope">
                                  <span>
                                    {{ $t('dataModel.SimS7Model.InputArea') }}</span>
                                  </template>
                                  <template v-if="2==slotScope">
                                    <span>
                                      {{ $t('dataModel.SimS7Model.OutputArea') }}</span>
                                    </template>
                                    <template v-if="3==slotScope">
                                      <span>
                                        {{ $t('dataModel.SimS7Model.MemoryArea') }}</span>
                                      </template>
                                    </template>
                                    <template #NodeIDDataType="slotScope">
                                      <template v-if="0==slotScope">
                                        <span>
                                          Bool</span>
                                        </template>
                                        <template v-else>
                                          <template v-if="1==slotScope">
                                            <span>
                                              Byte</span>
                                            </template>
                                            <template v-else>
                                              <template v-if="2==slotScope">
                                                <span>
                                                  SINT</span>
                                                </template>
                                                <template v-else>
                                                  <template v-if="3==slotScope">
                                                    <span>
                                                      INT</span>
                                                    </template>
                                                    <template v-else>
                                                      <template v-if="4==slotScope">
                                                        <span>
                                                          DINT</span>
                                                        </template>
                                                        <template v-else>
                                                          <template v-if="5==slotScope">
                                                            <span>
                                                              USINT</span>
                                                            </template>
                                                            <template v-else>
                                                              <template v-if="6==slotScope">
                                                                <span>
                                                                  UINT</span>
                                                                </template>
                                                                <template v-else>
                                                                  <template v-if="7==slotScope">
                                                                    <span>
                                                                      UDINT</span>
                                                                    </template>
                                                                    <template v-else>
                                                                      <template v-if="8==slotScope">
                                                                        <span>
                                                                          LINT</span>
                                                                        </template>
                                                                        <template v-else>
                                                                          <template v-if="9==slotScope">
                                                                            <span>
                                                                              REAL</span>
                                                                            </template>
                                                                            <template v-else>
                                                                              <template v-if="10==slotScope">
                                                                                <span>
                                                                                  LREAL</span>
                                                                                </template>
                                                                                <template v-else>
                                                                                  <template v-if="11==slotScope">
                                                                                    <span>
                                                                                      TIME</span>
                                                                                    </template>
                                                                                    <template v-else>
                                                                                      <template v-if="12==slotScope">
                                                                                        <span>
                                                                                          LTIME</span>
                                                                                        </template>
                                                                                        <template v-else>
                                                                                          <template v-if="13==slotScope">
                                                                                            <span>
                                                                                              S5TIME</span>
                                                                                            </template>
                                                                                            <template v-else>
                                                                                              <template v-if="14==slotScope">
                                                                                                <span>
                                                                                                  DATE</span>
                                                                                                </template>
                                                                                                <template v-else>
                                                                                                  <template v-if="15==slotScope">
                                                                                                    <span>
                                                                                                      DATE_AND_TIME</span>
                                                                                                    </template>
                                                                                                    <template v-else>
                                                                                                      <template v-if="16==slotScope">
                                                                                                        <span>
                                                                                                          WSTRING</span>
                                                                                                        </template>
                                                                                                        <template v-else>
                                                                                                          <template v-if="17==slotScope">
                                                                                                            <span>
                                                                                                              String</span>
                                                                                                            </template>
                                                                                                            <template v-else>
                                                                                                              <template v-if="18==slotScope">
                                                                                                                <span>
                                                                                                                  ULINT</span>
                                                                                                                </template>
                                                                                                                <template v-else>
                                                                                                                  <template v-if="19==slotScope">
                                                                                                                    <span>
                                                                                                                      WORD</span>
                                                                                                                    </template>
                                                                                                                    <template v-else>
                                                                                                                      <template v-if="20==slotScope">
                                                                                                                        <span>
                                                                                                                          DWORD</span>
                                                                                                                        </template>
                                                                                                                        <template v-else>
                                                                                                                          <template v-if="21==slotScope">
                                                                                                                            <span>
                                                                                                                              LWORD</span>
                                                                                                                            </template>
                                                                                                                            <template v-else>
                                                                                                                              <template v-if="22==slotScope">
                                                                                                                                <span>
                                                                                                                                  CHAR</span>
                                                                                                                                </template>
                                                                                                                                <template v-else>
                                                                                                                                  <template v-if="23==slotScope">
                                                                                                                                    <span>
                                                                                                                                      WCHAR</span>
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
                                                                                    <template #auth="slotScope">
                                                                                      <template v-if="'ReadOnly'==slotScope">
                                                                                        <span>
                                                                                          ReadOnly</span>
                                                                                        </template>
                                                                                        <template v-else>
                                                                                          <template v-if="'ReadWrite'==slotScope">
                                                                                            <span>
                                                                                              ReadWrite</span>
                                                                                            </template>
                                                                                            <template v-else>
                                                                                              <template v-if="'WriteOnly'==slotScope">
                                                                                                <span>
                                                                                                  WriteOnly</span>
                                                                                                </template>
                                                                                              </template>
                                                                                            </template>
                                                                                          </template>
                                                                                          <template #action="slotScope, slotData">
                                                                                            <div class="editable-row-operations">
                                                                                              <span>
                                                                                                <a @click="edit(slotData)">
                                                                                                  <a-icon type="edit">
                                                                                                  </a-icon>
                                                                                                  {{ $t('dataModel.opcuaModel.NodeIDEdit') }}</a>
                                                                                                </span>
                                                                                                <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(slotData.uuid,slotData.muid)">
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
                                                                                        </a-card>
                                                                                        <a-drawer :title="isEdit?$t('dataModel.opcuaModel.EditNodeID'):$t('dataModel.opcuaModel.AddNodeID')" :width="720" :visible="RegisterVisible" :body-style="{paddingBottom:'80px'}" @close="onClose">
                                                                                          <a-spin style="padding: 1px" :spinning="ShowRegisterLoading" tip="Loading...">
                                                                                            <a-form :form="RegisterForm" layout="vertical" @submit="AddNodeId">
                                                                                              <a-alert style="margin-bottom: 24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
                                                                                              </a-alert>
                                                                                              <a-row :gutter="16">
                                                                                                <a-col :span="12">
                                                                                                  <a-form-item :label="$t('dataModel.opcuaModel.NodeIDName')">
                                                                                                    <a-input autocomplete="autocomplete" v-decorator="['NodeIDName',{rules:[{required:true,validator:isValidateTxtNonSpec,message:$t('device.deviceNameVal'),whitespace:true}]}]">
                                                                                                    </a-input>
                                                                                                  </a-form-item>
                                                                                                </a-col>
                                                                                                <a-col :span="12">
                                                                                                  <a-form-item :label="$t('dataModel.SimS7Model.DataFrom')">
                                                                                                    <a-select autocomplete="autocomplete" v-decorator="['DataFromType',{initialValue:0,rules:[{required:true,type:'number',message:$t('dataModel.SimS7Model.DataFrom'),whitespace:true}]}]" @change="DataFromCharge">
                                                                                                      <template v-for="item in [{name:'dataModel.SimS7Model.DB',value:0},{name:'dataModel.SimS7Model.InputArea',value:1},{name:'dataModel.SimS7Model.OutputArea',value:2},{name:'dataModel.SimS7Model.MemoryArea',value:3}]">
                                                                                                        <a-select-option :value="item.value" :key="item.value">
                                                                                                          {{ $t(item.name) }}</a-select-option>
                                                                                                        </template>
                                                                                                      </a-select>
                                                                                                    </a-form-item>
                                                                                                  </a-col>
                                                                                                  <template v-if="0==DataFrom">
                                                                                                    <a-col :span="12">
                                                                                                      <a-form-item :label="$t('dataModel.SimS7Model.DBIndex')">
                                                                                                        <a-input autocomplete="autocomplete" v-decorator="['DBIndex',{rules:[{required:true,message:$t('dataModel.SimS7Model.DBIndex'),whitespace:true}]}]">
                                                                                                        </a-input>
                                                                                                      </a-form-item>
                                                                                                    </a-col>
                                                                                                  </template>
                                                                                                  <a-col :span="12">
                                                                                                    <a-form-item :label="0==DataFrom?$t('dataModel.SimS7Model.DBOffset'):$t('dataModel.SimS7Model.DBAddress')">
                                                                                                      <a-input autocomplete="autocomplete" v-decorator="['DBOffset',{rules:[{required:true,message:0==DataFrom?$t('dataModel.SimS7Model.DBOffset'):$t('dataModel.SimS7Model.DBAddress'),whitespace:true}]}]">
                                                                                                      </a-input>
                                                                                                    </a-form-item>
                                                                                                  </a-col>
                                                                                                  <a-col :span="12">
                                                                                                    <a-form-item :label="$t('dataModel.opcuaModel.NodeIDDataType')">
                                                                                                      <a-select class="DataType" autocomplete="autocomplete" v-decorator="['NodeIDDataType',{rules:[{required:true,message:$t('dataModel.opcuaModel.NodeIDDataType'),whitespace:true}]}]" @change="DataTypeCharge">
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
                                                                                                                                                  <template v-if="'16'==S7DataType||'17'==S7DataType">
                                                                                                                                                    <a-col :span="12">
                                                                                                                                                      <a-form-item :label="$t('dataModel.SimS7Model.StringLength')">
                                                                                                                                                        <a-tooltip placement="top">
                                                                                                                                                          <template slot="title">
                                                                                                                                                            <span>
                                                                                                                                                              {{ $t('dataModel.SimS7Model.StringLength') }}</span>
                                                                                                                                                            </template>
                                                                                                                                                            <a-input autocomplete="autocomplete" v-decorator="['StringLength',{initialValue:'254',rules:[{required:true,message:$t('dataModel.SimS7Model.StringLength')}]}]">
                                                                                                                                                            </a-input>
                                                                                                                                                          </a-tooltip>
                                                                                                                                                        </a-form-item>
                                                                                                                                                      </a-col>
                                                                                                                                                    </template>
                                                                                                                                                    <template v-if="'20'==S7DataType||'21'==S7DataType||'1'==S7DataType||'19'==S7DataType">
                                                                                                                                                      <a-col :span="12">
                                                                                                                                                        <a-form-item :label="$t('dataModel.SimS7Model.IsHaveUnsigned')">
                                                                                                                                                          <a-tooltip placement="top">
                                                                                                                                                            <template slot="title">
                                                                                                                                                              <span>
                                                                                                                                                                {{ $t('dataModel.SimS7Model.IsHaveUnsigned') }}</span>
                                                                                                                                                              </template>
                                                                                                                                                              <a-select autocomplete="autocomplete" v-decorator="['IsHaveUnsigned',{initialValue:'0',rules:[{required:true,message:$t('dataModel.SimS7Model.IsHaveUnsigned')}]}]">
                                                                                                                                                                <a-select-option value="0">
                                                                                                                                                                  {{ $t('dataModel.SimS7Model.IsSigned') }}</a-select-option>
                                                                                                                                                                  <a-select-option value="1">
                                                                                                                                                                    {{ $t('dataModel.SimS7Model.IsUnsigned') }}</a-select-option>
                                                                                                                                                                  </a-select>
                                                                                                                                                                </a-tooltip>
                                                                                                                                                              </a-form-item>
                                                                                                                                                            </a-col>
                                                                                                                                                          </template>
                                                                                                                                                          <a-col :span="12">
                                                                                                                                                            <a-form-item :label="$t('dataModel.opcuaModel.NodeIDAccessLevel')">
                                                                                                                                                              <a-select class="DataType" autocomplete="autocomplete" v-decorator="['NodeIDAccessLevel',{rules:[{required:true,message:$t('dataModel.opcuaModel.NodeIDAccessLevel'),whitespace:true}]}]">
                                                                                                                                                                <a-select-option value="ReadOnly">
                                                                                                                                                                  ReadOnly</a-select-option>
                                                                                                                                                                  <a-select-option value="ReadWrite">
                                                                                                                                                                    ReadWrite</a-select-option>
                                                                                                                                                                    <a-select-option value="WriteOnly">
                                                                                                                                                                      WriteOnly</a-select-option>
                                                                                                                                                                    </a-select>
                                                                                                                                                                  </a-form-item>
                                                                                                                                                                </a-col>
                                                                                                                                                                <a-col :span="12">
                                                                                                                                                                  <a-form-item :label="$t('dataModel.modbusModel.ConversionExpression')">
                                                                                                                                                                    <a-tooltip placement="top">
                                                                                                                                                                      <template slot="title">
                                                                                                                                                                        <span>
                                                                                                                                                                          {{ $t('dataModel.modbusModel.ConversionExpressionTips') }}</span>
                                                                                                                                                                        </template>
                                                                                                                                                                        <a-input autocomplete="autocomplete" v-decorator="['ConversionExpression',{rules:[{required:false,message:$t('dataModel.modbusModel.ConversionExpression')}]}]">
                                                                                                                                                                        </a-input>
                                                                                                                                                                      </a-tooltip>
                                                                                                                                                                    </a-form-item>
                                                                                                                                                                  </a-col>
                                                                                                                                                                  <a-col :span="12">
                                                                                                                                                                    <a-form-item :label="$t('dataModel.editData.dataUnit')">
                                                                                                                                                                      <a-input autocomplete="autocomplete" v-decorator="['dataUnit',{rules:[{required:false,message:$t('dataModel.editData.dataUnit')}]}]">
                                                                                                                                                                      </a-input>
                                                                                                                                                                    </a-form-item>
                                                                                                                                                                  </a-col>
                                                                                                                                                                  <a-col :span="12">
                                                                                                                                                                    <a-form-item :label="$t('dataModel.editData.dataAlarm')">
                                                                                                                                                                      <a-tooltip placement="top">
                                                                                                                                                                        <template slot="title">
                                                                                                                                                                          <span>
                                                                                                                                                                            {{ $t('dataModel.editData.dataAlarmTips') }}</span>
                                                                                                                                                                          </template>
                                                                                                                                                                          <a-select autocomplete="autocomplete" v-decorator="['dataAlarm',{rules:[{required:true,message:$t('dataModel.editData.dataAlarm')}]}]" @change="alarmCharge">
                                                                                                                                                                            <a-select-option value="1">
                                                                                                                                                                              {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                                                                                                                                                              <a-select-option value="0">
                                                                                                                                                                                {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                                                                                                                                                              </a-select>
                                                                                                                                                                            </a-tooltip>
                                                                                                                                                                          </a-form-item>
                                                                                                                                                                        </a-col>
                                                                                                                                                                        <template v-if="alarmStatus">
                                                                                                                                                                          <div>
                                                                                                                                                                            <a-col :span="12">
                                                                                                                                                                              <a-form-item :label="$t('dataModel.AlarmLevel')">
                                                                                                                                                                                <a-select autocomplete="autocomplete" v-decorator="['AlarmLevel',{rules:[{required:true,message:$t('dataModel.AlarmLevel')}]}]">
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
                                                                                                                                                                                      </a-col>
                                                                                                                                                                                      <a-col :span="12">
                                                                                                                                                                                        <a-form-item :label="$t('dataModel.editData.AlarmMessage')">
                                                                                                                                                                                          <a-input autocomplete="autocomplete" v-decorator="['AlarmMessage',{rules:[{required:true,message:$t('dataModel.editData.AlarmMessage')}]}]">
                                                                                                                                                                                          </a-input>
                                                                                                                                                                                        </a-form-item>
                                                                                                                                                                                      </a-col>
                                                                                                                                                                                      <a-col :span="12">
                                                                                                                                                                                        <a-form-item :label="$t('dataModel.editData.AlarmClearMessage')">
                                                                                                                                                                                          <a-input autocomplete="autocomplete" v-decorator="['AlarmClearMessage',{rules:[{required:false,message:$t('dataModel.editData.AlarmClearMessage')}]}]">
                                                                                                                                                                                          </a-input>
                                                                                                                                                                                        </a-form-item>
                                                                                                                                                                                      </a-col>
                                                                                                                                                                                    </div>
                                                                                                                                                                                  </template>
                                                                                                                                                                                  <template v-else>
                                                                                                                                                                                    <div>
                                                                                                                                                                                      <a-col :span="12">
                                                                                                                                                                                        <a-form-item :label="$t('dataModel.editData.dataRecord')">
                                                                                                                                                                                          <a-select autocomplete="autocomplete" v-decorator="['dataRecord',{rules:[{required:true,message:$t('dataModel.editData.dataRecord')}]}]" @change="recordCharge">
                                                                                                                                                                                            <a-select-option value="1" selectd="">
                                                                                                                                                                                              {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                                                                                                                                                                              <a-select-option value="0">
                                                                                                                                                                                                {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                                                                                                                                                                              </a-select>
                                                                                                                                                                                            </a-form-item>
                                                                                                                                                                                          </a-col>
                                                                                                                                                                                          <template v-if="recordStatus">
                                                                                                                                                                                            <a-col :span="12">
                                                                                                                                                                                              <a-form-item :label="$t('dataModel.dataRecordType')">
                                                                                                                                                                                                <a-select autocomplete="autocomplete" v-decorator="['dataRecordType',{rules:[{required:true,message:$t('dataModel.dataRecordType')}],initialValue:'0'}]" @change="chargeDataRecordType">
                                                                                                                                                                                                  <a-select-option value="1">
                                                                                                                                                                                                    {{ $t('dataModel.dataRecordTimely') }}</a-select-option>
                                                                                                                                                                                                    <a-select-option value="0">
                                                                                                                                                                                                      {{ $t('dataModel.dataRecordCharge') }}</a-select-option>
                                                                                                                                                                                                      <a-select-option value="2">
                                                                                                                                                                                                        {{ $t('dataModel.dataRecordNow') }}</a-select-option>
                                                                                                                                                                                                        <a-select-option value="3">
                                                                                                                                                                                                          {{ $t('dataModel.dataRecordChangeRate') }}</a-select-option>
                                                                                                                                                                                                        </a-select>
                                                                                                                                                                                                      </a-form-item>
                                                                                                                                                                                                    </a-col>
                                                                                                                                                                                                  </template>
                                                                                                                                                                                                  <template v-if="!(!recordStatus||0!=DataRecordType&amp;&amp;3!=DataRecordType)">
                                                                                                                                                                                                    <a-col :span="12">
                                                                                                                                                                                                      <a-form-item :label="0==DataRecordType?$t('dataModel.dataRecordChargeValue'):$t('dataModel.dataRecordChangeRateValue')">
                                                                                                                                                                                                        <a-input style="width: 100%" :min="1" autocomplete="autocomplete" v-decorator="['dataRecordChargeValue',{rules:[{required:true,message:$t('dataModel.dataRecordChargeValue')}]}]">
                                                                                                                                                                                                        </a-input>
                                                                                                                                                                                                      </a-form-item>
                                                                                                                                                                                                    </a-col>
                                                                                                                                                                                                  </template>
                                                                                                                                                                                                  <template v-if="recordStatus&amp;&amp;1==DataRecordType">
                                                                                                                                                                                                    <a-col :span="12">
                                                                                                                                                                                                      <a-form-item :label="$t('dataModel.editData.dataRecordTime')">
                                                                                                                                                                                                        <a-input-number style="width: 100%" :min="1" autocomplete="autocomplete" v-decorator="['dataRecordTime',{rules:[{required:true,message:$t('dataModel.editData.dataRecordTime')}]}]">
                                                                                                                                                                                                        </a-input-number>
                                                                                                                                                                                                      </a-form-item>
                                                                                                                                                                                                    </a-col>
                                                                                                                                                                                                  </template>
                                                                                                                                                                                                </div>
                                                                                                                                                                                              </template>
                                                                                                                                                                                            </a-row>
                                                                                                                                                                                            <a-row :gutter="16">
                                                                                                                                                                                              <a-col :span="24">
                                                                                                                                                                                                <a-form-item :label="$t('dataModel.opcuaModel.NodeIDDec')">
                                                                                                                                                                                                  <a-textarea autocomplete="autocomplete" v-decorator="['NodeIDDec',{rules:[{required:false,message:$t('dataModel.opcuaModel.NodeIDDec'),whitespace:true}]}]">
                                                                                                                                                                                                  </a-textarea>
                                                                                                                                                                                                </a-form-item>
                                                                                                                                                                                              </a-col>
                                                                                                                                                                                            </a-row>
                                                                                                                                                                                          </a-form>
                                                                                                                                                                                        </a-spin>
                                                                                                                                                                                        <div :style="{position:'absolute',right:0,bottom:0,width:'100%',borderTop:'1px solid #e9e9e9',padding:'10px 16px',background:'#fff',textAlign:'right',zIndex:1}">
                                                                                                                                                                                          <template v-if="isEdit">
                                                                                                                                                                                            <a-button :style="{marginRight:'8px'}" type="primary" key="submit" @click="save">
                                                                                                                                                                                              {{ $t('component.deviceDataModel.Edit') }}</a-button>
                                                                                                                                                                                            </template>
                                                                                                                                                                                            <template v-else>
                                                                                                                                                                                              <a-button :style="{marginRight:'8px'}" type="primary" key="submit" @click="AddNodeId">
                                                                                                                                                                                                {{ $t('component.deviceDataModel.submit') }}</a-button>
                                                                                                                                                                                              </template>
                                                                                                                                                                                              <a-button key="back" @click="(event) => { RegisterVisible=false; }">
                                                                                                                                                                                                {{ $t('component.deviceDataModel.cancel') }}</a-button>
                                                                                                                                                                                              </div>
                                                                                                                                                                                            </a-drawer>
                                                                                                                                                                                          </div>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
import * as s7Api from "@/api/services/S7Api";
import * as routes from "@/constants/Routes";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
var itemList: any[] = [];
export default defineLooseComponent({
  name: "SimS7DataList",
  data: function(this: any) {
    var componentInstance = this;
    return {
      isEdit: false,
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      localUpgradeUrl: routes.LOCALUPGATEDATAMODEL + "/" + this.$route.params.uid,
      json_fields_cn: {
        "数据名称": "name",
        "数据来源": {
          field: "DataFromType",
          callback: function(this: any, fieldValueSecondary?: any) {
            switch (fieldValueSecondary) {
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
          callback: function(this: any, itemValue?: any) {
            switch (itemValue) {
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
          callback: function(this: any, currentValue?: any) {
            switch (currentValue) {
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
          callback: function(this: any, fieldValue?: any) {
            switch (fieldValue) {
              case 0:
                return "否";
              case 1:
                return "是";
            }
          }
        },
        "告警等级(提示、次要、重要、紧急、致命)": {
          field: "alarmLevel",
          callback: function(this: any, entryValue?: any) {
            switch (entryValue) {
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
          callback: function(this: any, dataValue?: any) {
            switch (dataValue) {
              case 0:
                return "否";
              case 1:
                return "是";
            }
          }
        },
        "存储类型(变化存储、定时存储、即时存储)": {
          field: "RecordType",
          callback: function(this: any, optionValue?: any) {
            switch (optionValue) {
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
        onFilter: function(this: any, toLowerCaseValue?: any, recordData?: any) {
          return recordData.name.toString().toLowerCase().includes(toLowerCaseValue.toLowerCase());
        },
        onFilterDropdownVisibleChange: function(this: any, inputValue?: any) {
          inputValue && setTimeout(function(this: any) {
            componentInstance.searchInput.focus();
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
      dataSource: itemList,
      registerGroupDataSource: [],
      selectedRows: []
    };
  },
  created: function(this: any) {
    this.NodeIdList();
    this.registerGroupListTable = true;
  },
  activated: function(this: any) {},
  mounted: function(this: any) {},
  computed: {},
  authorize: {
    deleteRecord: "delete"
  },
  methods: {
    handleExport: function(this: any) {
      var componentInstanceSecondary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(this: any) {
        var localValue: any;
        return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return localValue = componentInstanceSecondary.registerGroupDataSource.map(function(this: any, entryItem?: any) {
                var resultRecord: any = {};
                for (var currentValueSecondary in componentInstanceSecondary.json_fields_cn) {
                  var localValue2Value = componentInstanceSecondary.json_fields_cn[currentValueSecondary];
                  if ("string" == typeof localValue2Value) resultRecord[currentValueSecondary] = entryItem[localValue2Value];else {
                    if ("object" === typeofValue(localValue2Value) && localValue2Value.field) {
                      var memberValue = entryItem[localValue2Value.field];
                      localValue2Value.callback ? resultRecord[currentValueSecondary] = localValue2Value.callback(memberValue) : resultRecord[currentValueSecondary] = memberValue;
                    }
                  }
                }
                return resultRecord;
              }), prevValue.next = 3, excelExportUtils.cloneExportDescriptor(localValue, componentInstanceSecondary.json_fields_cn, componentInstanceSecondary.exportName, "", false);
            case 3:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue);
      }))();
    },
    beforeUpload: function(this: any) {
      this.$message.loading({
        content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
        loadingKey: "updatable",
        duration: 0
      });
    },
    isSpec: function(this: any, resultValue?: any) {
      return /[~!@#$%^&*<>|'-]/gi.test(resultValue);
    },
    isValidateTxtNonSpec: function(this: any, selectedValue?: any, charAtValue?: any, cellValue?: any) {
      if (null != charAtValue && "" !== charAtValue) {
        var charAtValueSecondary = charAtValue.charAt(0);
        this.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValueSecondary)) && isFinite(charAtValueSecondary) ? cellValue(new Error(this.$t("status.noSpecialCharOrSpace"))) : cellValue();
      } else cellValue();
    },
    localUpgradeCharge: function(this: any, fileValue?: any) {
      if (this.dataSource = [], this.messageShowLoad = true, "done" === fileValue.file.status) {
        var responseValue = fileValue.file.response;
        this.$message.destroy();
        responseValue.Code == 0 ? (this.$message.success("".concat(fileValue.file.name, " ") + this.$t("dataModel.importSuccess")), this.NodeIdList(this.registerUUID)) : -2 == responseValue.Code ? this.$message.error("".concat(fileValue.file.name, " ") + this.$t("dataModel.FormatError")) : this.$message.error("".concat(fileValue.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else fileValue.file.status;
      this.messageShowLoad = false;
    },
    handleSearch: function(this: any, rowValue?: any, payloadValue?: any, fieldValueTertiary?: any) {
      payloadValue();
      this.searchText = rowValue[0];
      this.searchedColumn = fieldValueTertiary;
    },
    handleReset: function(this: any, fieldValueQuaternary?: any) {
      fieldValueQuaternary();
      this.searchText = "";
    },
    DataFromCharge: function(this: any, fieldValueQuinary?: any) {
      this.DataFrom = fieldValueQuinary;
    },
    DataTypeCharge: function(this: any, fieldValueSenary?: any) {
      this.S7DataType = fieldValueSenary;
    },
    chargeDataRecordType: function(this: any, fieldValueSeptenary?: any) {
      this.DataRecordType = parseInt(fieldValueSeptenary);
    },
    onClose: function(this: any) {
      this.RegisterVisible = false;
    },
    edit: function(this: any, recordItem?: any) {
      var componentInstanceTertiary = this;
      this.isEdit = true;
      this.RegisterVisible = true;
      this.editingKey = recordItem.uuid;
      this.alarmStatus = recordItem.alarm;
      this.recordStatus = recordItem.record;
      this.ShowRegisterLoading = true;
      this.DataRecordType = recordItem.RecordType;
      this.DataFrom = recordItem.DataFromType;
      recordItem.recordInterval == 0 && (recordItem.recordInterval = 1);
      this.S7DataType = recordItem.type;
      setTimeout(function(this: any) {
        componentInstanceTertiary.RegisterForm.setFieldsValue({
          NodeIDName: recordItem.name,
          DataFromType: recordItem.DataFromType,
          NodeIDDataType: recordItem.type,
          NodeIDAccessLevel: recordItem.auth,
          dataUnit: recordItem.unit,
          DBOffset: recordItem.DBOffset,
          StringLength: recordItem.StringMaxLength,
          IsHaveUnsigned: recordItem.IsHaveUnsigned ? recordItem.IsHaveUnsigned.toString() : "0",
          ConversionExpression: recordItem.conversionExpression,
          NodeIDDec: recordItem.Description
        });
        recordItem.alarm == 1 ? componentInstanceTertiary.RegisterForm.setFieldsValue({
          dataAlarm: recordItem.alarm.toString(),
          AlarmLevel: recordItem.alarmLevel.toString(),
          dataRecord: recordItem.record.toString(),
          AlarmMessage: recordItem.AlarmMessage,
          AlarmClearMessage: recordItem.AlarmClearMessage
        }) : recordItem.record == 1 ? componentInstanceTertiary.RegisterForm.setFieldsValue({
          dataAlarm: recordItem.alarm.toString(),
          dataRecord: recordItem.record.toString(),
          dataRecordType: recordItem.RecordType.toString(),
          dataRecordChargeValue: recordItem.RecordDataCharge.toString(),
          dataRecordTime: recordItem.recordInterval.toString()
        }) : componentInstanceTertiary.RegisterForm.setFieldsValue({
          dataRecord: recordItem.record.toString(),
          dataAlarm: recordItem.alarm.toString()
        });
        componentInstanceTertiary.DataFrom == 0 && componentInstanceTertiary.RegisterForm.setFieldsValue({
          DBIndex: recordItem.DBIndex.toString()
        });
        componentInstanceTertiary.ShowRegisterLoading = false;
      }, 500);
      this.editVisible = true;
    },
    save: function(this: any) {
      var componentInstanceQuaternary = this;
      this.RegisterForm.validateFields(function(this: any, fieldValueOctonary?: any) {
        if (!fieldValueOctonary) {
          var uuidRecord: Record<string, any> = {
            uuid: componentInstanceQuaternary.editingKey,
            muid: componentInstanceQuaternary.$route.params.uid,
            data: {
              name: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDName"),
              DataFromType: componentInstanceQuaternary.RegisterForm.getFieldValue("DataFromType"),
              auth: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDAccessLevel"),
              type: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDDataType"),
              unit: componentInstanceQuaternary.RegisterForm.getFieldValue("dataUnit"),
              DBOffset: componentInstanceQuaternary.RegisterForm.getFieldValue("DBOffset"),
              StringMaxLength: parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("StringLength")),
              IsHaveUnsigned: parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("IsHaveUnsigned")),
              conversionExpression: componentInstanceQuaternary.RegisterForm.getFieldValue("ConversionExpression"),
              alarm: parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataAlarm")),
              record: parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecord")),
              Description: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDDec")
            }
          };
          uuidRecord.data.alarm == 1 && (uuidRecord.data.alarmLevel = parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("AlarmLevel")), uuidRecord.data.AlarmMessage = componentInstanceQuaternary.RegisterForm.getFieldValue("AlarmMessage"), uuidRecord.data.AlarmClearMessage = componentInstanceQuaternary.RegisterForm.getFieldValue("AlarmClearMessage"));
          uuidRecord.data.record == 1 && (uuidRecord.data.recordInterval = parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordTime")), uuidRecord.data.RecordType = parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordType")), uuidRecord.data.recordInterval = parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordTime")), uuidRecord.data.RecordDataCharge = componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordChargeValue") ? componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "");
          componentInstanceQuaternary.DataFrom == 0 && (uuidRecord.data.DBIndex = parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("DBIndex")));
          var currentValueTertiary = componentInstanceQuaternary;
          s7Api.editS7Data(uuidRecord).then(function(this: any, response?: any) {
            if (response.data.code == 2002) {
              var computedValue = toConsumableArray(currentValueTertiary.registerGroupDataSource),
                memberValueSecondary = computedValue.filter(function(this: any, entryItemSecondary?: any) {
                  return currentValueTertiary.editingKey === entryItemSecondary.uuid;
                })[0];
              memberValueSecondary && (currentValueTertiary.DataFrom = parseInt(currentValueTertiary.RegisterForm.getFieldValue("DataFromType")), memberValueSecondary.name = currentValueTertiary.RegisterForm.getFieldValue("NodeIDName"), memberValueSecondary.NodeIDPath = currentValueTertiary.RegisterForm.getFieldValue("NodeIDPath"), memberValueSecondary.DataFromType = parseInt(currentValueTertiary.RegisterForm.getFieldValue("DataFromType")), memberValueSecondary.DBIndex = parseInt(currentValueTertiary.RegisterForm.getFieldValue("DBIndex")), memberValueSecondary.DBOffset = currentValueTertiary.RegisterForm.getFieldValue("DBOffset"), memberValueSecondary.StringMaxLength = parseInt(currentValueTertiary.RegisterForm.getFieldValue("StringLength")), memberValueSecondary.IsHaveUnsigned = parseInt(currentValueTertiary.RegisterForm.getFieldValue("IsHaveUnsigned")), memberValueSecondary.auth = currentValueTertiary.RegisterForm.getFieldValue("NodeIDAccessLevel"), memberValueSecondary.type = currentValueTertiary.RegisterForm.getFieldValue("NodeIDDataType"), memberValueSecondary.unit = currentValueTertiary.RegisterForm.getFieldValue("dataUnit"), memberValueSecondary.conversionExpression = currentValueTertiary.RegisterForm.getFieldValue("ConversionExpression"), memberValueSecondary.alarm = parseInt(currentValueTertiary.RegisterForm.getFieldValue("dataAlarm")), memberValueSecondary.alarmLevel = parseInt(currentValueTertiary.RegisterForm.getFieldValue("AlarmLevel")), memberValueSecondary.AlarmMessage = currentValueTertiary.RegisterForm.getFieldValue("AlarmMessage"), memberValueSecondary.AlarmClearMessage = currentValueTertiary.RegisterForm.getFieldValue("AlarmClearMessage"), memberValueSecondary.record = parseInt(currentValueTertiary.RegisterForm.getFieldValue("dataRecord")), memberValueSecondary.RecordType = parseInt(currentValueTertiary.RegisterForm.getFieldValue("dataRecordType")), memberValueSecondary.recordInterval = parseInt(currentValueTertiary.RegisterForm.getFieldValue("dataRecordTime")), memberValueSecondary.RecordDataCharge = currentValueTertiary.RegisterForm.getFieldValue("dataRecordChargeValue") ? currentValueTertiary.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "", currentValueTertiary.registerGroupDataSource = computedValue);
              currentValueTertiary.$message.success(currentValueTertiary.$t("dataModel.saveSuccess"));
              currentValueTertiary.RegisterVisible = false;
            } else currentValueTertiary.$message.error(currentValueTertiary.$t("dataModel.saveFailed"));
          });
        }
      });
    },
    NodeIdList: function(this: any) {
      this.messageShowLoad = true;
      var muidRecord: Record<string, any> = {
        muid: this.$route.params.uid
      };
      this.RegisterVisible = false;
      var componentInstanceQuinary = this;
      componentInstanceQuinary.registerGroupDataSource = [];
      s7Api.getS7DataList(muidRecord).then(function(this: any, responseSecondary?: any) {
        componentInstanceQuinary.messageShowLoad = false;
        responseSecondary.data.code == 0 && (componentInstanceQuinary.registerGroupDataSource = responseSecondary.data.list);
      }).catch(function(this: any) {
        componentInstanceQuinary.messageShowLoad = false;
        componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
      });
    },
    AddNodeId: function(this: any) {
      var componentInstanceSenary = this;
      this.RegisterForm.validateFields(function(this: any, fieldValueNonary?: any) {
        if (!fieldValueNonary) {
          componentInstanceSenary.messageShowLoad = true;
          var muidRecordSecondary: Record<string, any> = {
            muid: componentInstanceSenary.$route.params.uid,
            modeltype: 15,
            name: componentInstanceSenary.RegisterForm.getFieldValue("NodeIDName"),
            DataFromType: componentInstanceSenary.RegisterForm.getFieldValue("DataFromType"),
            DBIndex: parseInt(componentInstanceSenary.RegisterForm.getFieldValue("DBIndex")),
            DBOffset: componentInstanceSenary.RegisterForm.getFieldValue("DBOffset"),
            StringMaxLength: parseInt(componentInstanceSenary.RegisterForm.getFieldValue("StringLength")),
            IsHaveUnsigned: parseInt(componentInstanceSenary.RegisterForm.getFieldValue("IsHaveUnsigned")),
            auth: componentInstanceSenary.RegisterForm.getFieldValue("NodeIDAccessLevel"),
            type: componentInstanceSenary.RegisterForm.getFieldValue("NodeIDDataType"),
            unit: componentInstanceSenary.RegisterForm.getFieldValue("dataUnit"),
            conversionExpression: componentInstanceSenary.RegisterForm.getFieldValue("ConversionExpression"),
            alarm: parseInt(componentInstanceSenary.RegisterForm.getFieldValue("dataAlarm")),
            alarmLevel: parseInt(componentInstanceSenary.RegisterForm.getFieldValue("AlarmLevel")),
            AlarmMessage: componentInstanceSenary.RegisterForm.getFieldValue("AlarmMessage"),
            AlarmClearMessage: componentInstanceSenary.RegisterForm.getFieldValue("AlarmClearMessage"),
            record: parseInt(componentInstanceSenary.RegisterForm.getFieldValue("dataRecord")),
            RecordType: componentInstanceSenary.RegisterForm.getFieldValue("dataRecordType") ? parseInt(componentInstanceSenary.RegisterForm.getFieldValue("dataRecordType")) : 0,
            recordInterval: componentInstanceSenary.RegisterForm.getFieldValue("dataRecordTime") ? parseInt(componentInstanceSenary.RegisterForm.getFieldValue("dataRecordTime")) : 0,
            RecordDataCharge: componentInstanceSenary.RegisterForm.getFieldValue("dataRecordChargeValue") ? componentInstanceSenary.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "",
            Description: componentInstanceSenary.RegisterForm.getFieldValue("NodeIDDec")
          };
          componentInstanceSenary.RegisterVisible = false;
          var currentValueQuaternary = componentInstanceSenary;
          s7Api.addS7Data(muidRecordSecondary).then(function(this: any, responseTertiary?: any) {
            currentValueQuaternary.messageShowLoad = false;
            responseTertiary.data.code == 2002 ? (currentValueQuaternary.NodeIdList(), currentValueQuaternary.$message.success(currentValueQuaternary.$t("dataModel.saveSuccess"))) : responseTertiary.data.code == 2001 ? currentValueQuaternary.$message.error(currentValueQuaternary.$t("dataModel.modbusModel.RegisterExist")) : currentValueQuaternary.$message.error(currentValueQuaternary.$t("dataModel.saveFailed"));
          }).catch(function(this: any) {
            currentValueQuaternary.messageShowLoad = false;
            currentValueQuaternary.$message.error(currentValueQuaternary.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    deleteRecord: function(this: any, fieldValueDenary?: any, fieldValueAuxiliary?: any) {
      var componentInstanceSeptenary = this,
        uuidRecordSecondary: Record<string, any> = {
          uuid: fieldValueDenary,
          muid: fieldValueAuxiliary
        };
      s7Api.delS7Data(uuidRecordSecondary).then(function(this: any, responseQuaternary?: any) {
        responseQuaternary.data.code == 200 ? (componentInstanceSeptenary.$message.success(componentInstanceSeptenary.$t("dataModel.deleteSuccess")), componentInstanceSeptenary.NodeIdList()) : componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("dataModel.deleteFailed"));
      });
    },
    onBlackCLK: function(this: any) {
      this.$router.push("/DeviceModel/SiemensS7Model");
    },
    alarmCharge: function(this: any, fieldValueAlternate?: any) {
      this.alarmStatus = parseInt(fieldValueAlternate);
      var componentInstanceOctonary = this;
      this.$nextTick(function(this: any) {
        componentInstanceOctonary.RegisterForm.setFieldsValue({
          AlarmLevel: "0"
        });
      });
    },
    recordCharge: function(this: any, fieldValueBackup?: any) {
      this.recordStatus = parseInt(fieldValueBackup);
    }
  }
});
</script>
<style src="@/styles/views/protocol/S7DataList.css"></style>
