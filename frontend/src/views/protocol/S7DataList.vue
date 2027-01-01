<template>

<div>
  <a-card style="min-height: 400px">
    <a-space class="operator">
      <a-button type="primary" @click="(event) => { RegisterVisible=true,isEdit=false; }">
        <AppIcon name="plus">
        </AppIcon>
        {{ $t('dataModel.SimS7Model.AddData') }}</a-button>
        <a-button type="default" @click="onBlackCLK()">
          <AppIcon name="backward">
          </AppIcon>
          {{ $t('dataModel.opcuaModel.Back') }}</a-button>
          <a-button type="link" @click="handleExport">
            <AppIcon name="export">
            </AppIcon>
            {{ $t('dataModel.export') }}</a-button>
            <a-upload name="file" :multiple="false" :action="localUpgradeUrl" :showUploadList="false" :beforeUpload="beforeUpload" @change="localUpgradeCharge">
              <a-button type="link">
                <AppIcon name="import">
                </AppIcon>
                {{ $t('dataModel.import') }}</a-button>
              </a-upload>
            </a-space>
            <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
              <a-table class="ant-table-tbody" :pagination="pagination" rowKey="name" :columns="registerGroupColumns" :data-source="registerGroupDataSource">
                <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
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
                        <AppIcon :style="{color:slotScope?'#108ee9':void 0}" name="search">
                        </AppIcon>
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
                                                                                                  <AppIcon name="edit">
                                                                                                  </AppIcon>
                                                                                                  {{ $t('dataModel.opcuaModel.NodeIDEdit') }}</a>
                                                                                                </span>
                                                                                                <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(slotData.uuid,slotData.muid)">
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
                                                                                        </a-card>
                                                                                        <a-drawer :title="isEdit?$t('dataModel.opcuaModel.EditNodeID'):$t('dataModel.opcuaModel.AddNodeID')" :width="720" :open="RegisterVisible" :body-style="{paddingBottom:'80px'}" @close="onClose">
                                                                                          <a-spin style="padding: 1px" :spinning="ShowRegisterLoading" tip="Loading...">
                                                                                            <a-form ref="__form_ref_RegisterForm" :model="RegisterForm.model"  layout="vertical" @submit="AddNodeId">
                                                                                              <a-alert style="margin-bottom: 24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
                                                                                              </a-alert>
                                                                                              <a-row :gutter="16">
                                                                                                <a-col :span="12">
                                                                                                  <a-form-item :name="'NodeIDName'" :rules="[{required:true,validator:isValidateTxtNonSpec,message:$t('device.deviceNameVal'),whitespace:true}]" :label="$t('dataModel.opcuaModel.NodeIDName')">
                                                                                                    <a-input v-model:value="RegisterForm.model['NodeIDName']" autocomplete="autocomplete" >
                                                                                                    </a-input>
                                                                                                  </a-form-item>
                                                                                                </a-col>
                                                                                                <a-col :span="12">
                                                                                                  <a-form-item :name="'DataFromType'" :rules="[{required:true,type:'number',message:$t('dataModel.SimS7Model.DataFrom'),whitespace:true}]" :label="$t('dataModel.SimS7Model.DataFrom')">
                                                                                                    <a-select v-model:value="RegisterForm.model['DataFromType']" autocomplete="autocomplete"  @change="DataFromCharge">
                                                                                                      <template :key="item.value" v-for="item in [{name:'dataModel.SimS7Model.DB',value:0},{name:'dataModel.SimS7Model.InputArea',value:1},{name:'dataModel.SimS7Model.OutputArea',value:2},{name:'dataModel.SimS7Model.MemoryArea',value:3}]">
                                                                                                        <a-select-option :value="item.value" >
                                                                                                          {{ $t(item.name) }}</a-select-option>
                                                                                                        </template>
                                                                                                      </a-select>
                                                                                                    </a-form-item>
                                                                                                  </a-col>
                                                                                                  <template v-if="0==DataFrom">
                                                                                                    <a-col :span="12">
                                                                                                      <a-form-item :name="'DBIndex'" :rules="[{required:true,message:$t('dataModel.SimS7Model.DBIndex'),whitespace:true}]" :label="$t('dataModel.SimS7Model.DBIndex')">
                                                                                                        <a-input v-model:value="RegisterForm.model['DBIndex']" autocomplete="autocomplete" >
                                                                                                        </a-input>
                                                                                                      </a-form-item>
                                                                                                    </a-col>
                                                                                                  </template>
                                                                                                  <a-col :span="12">
                                                                                                    <a-form-item :name="'DBOffset'" :rules="[{required:true,message:0==DataFrom?$t('dataModel.SimS7Model.DBOffset'):$t('dataModel.SimS7Model.DBAddress'),whitespace:true}]" :label="0==DataFrom?$t('dataModel.SimS7Model.DBOffset'):$t('dataModel.SimS7Model.DBAddress')">
                                                                                                      <a-input v-model:value="RegisterForm.model['DBOffset']" autocomplete="autocomplete" >
                                                                                                      </a-input>
                                                                                                    </a-form-item>
                                                                                                  </a-col>
                                                                                                  <a-col :span="12">
                                                                                                    <a-form-item :name="'NodeIDDataType'" :rules="[{required:true,message:$t('dataModel.opcuaModel.NodeIDDataType'),whitespace:true}]" :label="$t('dataModel.opcuaModel.NodeIDDataType')">
                                                                                                      <a-select v-model:value="RegisterForm.model['NodeIDDataType']" class="DataType" autocomplete="autocomplete"  @change="DataTypeCharge">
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
                                                                                                                                                      <a-form-item :name="'StringLength'" :rules="[{required:true,message:$t('dataModel.SimS7Model.StringLength')}]" :label="$t('dataModel.SimS7Model.StringLength')">
                                                                                                                                                        <a-tooltip placement="top">
                                                                                                                                                          <template #title>
                                                                                                                                                            <span>
                                                                                                                                                              {{ $t('dataModel.SimS7Model.StringLength') }}</span>
                                                                                                                                                            </template>
                                                                                                                                                            <a-input v-model:value="RegisterForm.model['StringLength']" autocomplete="autocomplete" >
                                                                                                                                                            </a-input>
                                                                                                                                                          </a-tooltip>
                                                                                                                                                        </a-form-item>
                                                                                                                                                      </a-col>
                                                                                                                                                    </template>
                                                                                                                                                    <template v-if="'20'==S7DataType||'21'==S7DataType||'1'==S7DataType||'19'==S7DataType">
                                                                                                                                                      <a-col :span="12">
                                                                                                                                                        <a-form-item :name="'IsHaveUnsigned'" :rules="[{required:true,message:$t('dataModel.SimS7Model.IsHaveUnsigned')}]" :label="$t('dataModel.SimS7Model.IsHaveUnsigned')">
                                                                                                                                                          <a-tooltip placement="top">
                                                                                                                                                            <template #title>
                                                                                                                                                              <span>
                                                                                                                                                                {{ $t('dataModel.SimS7Model.IsHaveUnsigned') }}</span>
                                                                                                                                                              </template>
                                                                                                                                                              <a-select v-model:value="RegisterForm.model['IsHaveUnsigned']" autocomplete="autocomplete" >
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
                                                                                                                                                            <a-form-item :name="'NodeIDAccessLevel'" :rules="[{required:true,message:$t('dataModel.opcuaModel.NodeIDAccessLevel'),whitespace:true}]" :label="$t('dataModel.opcuaModel.NodeIDAccessLevel')">
                                                                                                                                                              <a-select v-model:value="RegisterForm.model['NodeIDAccessLevel']" class="DataType" autocomplete="autocomplete" >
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
                                                                                                                                                                  <a-form-item :name="'ConversionExpression'" :rules="[{required:false,message:$t('dataModel.modbusModel.ConversionExpression')}]" :label="$t('dataModel.modbusModel.ConversionExpression')">
                                                                                                                                                                    <a-tooltip placement="top">
                                                                                                                                                                      <template #title>
                                                                                                                                                                        <span>
                                                                                                                                                                          {{ $t('dataModel.modbusModel.ConversionExpressionTips') }}</span>
                                                                                                                                                                        </template>
                                                                                                                                                                        <a-input v-model:value="RegisterForm.model['ConversionExpression']" autocomplete="autocomplete" >
                                                                                                                                                                        </a-input>
                                                                                                                                                                      </a-tooltip>
                                                                                                                                                                    </a-form-item>
                                                                                                                                                                  </a-col>
                                                                                                                                                                  <a-col :span="12">
                                                                                                                                                                    <a-form-item :name="'dataUnit'" :rules="[{required:false,message:$t('dataModel.editData.dataUnit')}]" :label="$t('dataModel.editData.dataUnit')">
                                                                                                                                                                      <a-input v-model:value="RegisterForm.model['dataUnit']" autocomplete="autocomplete" >
                                                                                                                                                                      </a-input>
                                                                                                                                                                    </a-form-item>
                                                                                                                                                                  </a-col>
                                                                                                                                                                  <a-col :span="12">
                                                                                                                                                                    <a-form-item :name="'dataAlarm'" :rules="[{required:true,message:$t('dataModel.editData.dataAlarm')}]" :label="$t('dataModel.editData.dataAlarm')">
                                                                                                                                                                      <a-tooltip placement="top">
                                                                                                                                                                        <template #title>
                                                                                                                                                                          <span>
                                                                                                                                                                            {{ $t('dataModel.editData.dataAlarmTips') }}</span>
                                                                                                                                                                          </template>
                                                                                                                                                                          <a-select v-model:value="RegisterForm.model['dataAlarm']" autocomplete="autocomplete"  @change="alarmCharge">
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
                                                                                                                                                                              <a-form-item :name="'AlarmLevel'" :rules="[{required:true,message:$t('dataModel.AlarmLevel')}]" :label="$t('dataModel.AlarmLevel')">
                                                                                                                                                                                <a-select v-model:value="RegisterForm.model['AlarmLevel']" autocomplete="autocomplete" >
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
                                                                                                                                                                                        <a-form-item :name="'AlarmMessage'" :rules="[{required:true,message:$t('dataModel.editData.AlarmMessage')}]" :label="$t('dataModel.editData.AlarmMessage')">
                                                                                                                                                                                          <a-input v-model:value="RegisterForm.model['AlarmMessage']" autocomplete="autocomplete" >
                                                                                                                                                                                          </a-input>
                                                                                                                                                                                        </a-form-item>
                                                                                                                                                                                      </a-col>
                                                                                                                                                                                      <a-col :span="12">
                                                                                                                                                                                        <a-form-item :name="'AlarmClearMessage'" :rules="[{required:false,message:$t('dataModel.editData.AlarmClearMessage')}]" :label="$t('dataModel.editData.AlarmClearMessage')">
                                                                                                                                                                                          <a-input v-model:value="RegisterForm.model['AlarmClearMessage']" autocomplete="autocomplete" >
                                                                                                                                                                                          </a-input>
                                                                                                                                                                                        </a-form-item>
                                                                                                                                                                                      </a-col>
                                                                                                                                                                                    </div>
                                                                                                                                                                                  </template>
                                                                                                                                                                                  <template v-else>
                                                                                                                                                                                    <div>
                                                                                                                                                                                      <a-col :span="12">
                                                                                                                                                                                        <a-form-item :name="'dataRecord'" :rules="[{required:true,message:$t('dataModel.editData.dataRecord')}]" :label="$t('dataModel.editData.dataRecord')">
                                                                                                                                                                                          <a-select v-model:value="RegisterForm.model['dataRecord']" autocomplete="autocomplete"  @change="recordCharge">
                                                                                                                                                                                            <a-select-option value="1" selectd="">
                                                                                                                                                                                              {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                                                                                                                                                                              <a-select-option value="0">
                                                                                                                                                                                                {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                                                                                                                                                                              </a-select>
                                                                                                                                                                                            </a-form-item>
                                                                                                                                                                                          </a-col>
                                                                                                                                                                                          <template v-if="recordStatus">
                                                                                                                                                                                            <a-col :span="12">
                                                                                                                                                                                              <a-form-item :name="'dataRecordType'" :rules="[{required:true,message:$t('dataModel.dataRecordType')}]" :label="$t('dataModel.dataRecordType')">
                                                                                                                                                                                                <a-select v-model:value="RegisterForm.model['dataRecordType']" autocomplete="autocomplete"  @change="chargeDataRecordType">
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
                                                                                                                                                                                                      <a-form-item :name="'dataRecordChargeValue'" :rules="[{required:true,message:$t('dataModel.dataRecordChargeValue')}]" :label="0==DataRecordType?$t('dataModel.dataRecordChargeValue'):$t('dataModel.dataRecordChangeRateValue')">
                                                                                                                                                                                                        <a-input v-model:value="RegisterForm.model['dataRecordChargeValue']" style="width: 100%" :min="1" autocomplete="autocomplete" >
                                                                                                                                                                                                        </a-input>
                                                                                                                                                                                                      </a-form-item>
                                                                                                                                                                                                    </a-col>
                                                                                                                                                                                                  </template>
                                                                                                                                                                                                  <template v-if="recordStatus&amp;&amp;1==DataRecordType">
                                                                                                                                                                                                    <a-col :span="12">
                                                                                                                                                                                                      <a-form-item :name="'dataRecordTime'" :rules="[{required:true,message:$t('dataModel.editData.dataRecordTime')}]" :label="$t('dataModel.editData.dataRecordTime')">
                                                                                                                                                                                                        <a-input-number v-model:value="RegisterForm.model['dataRecordTime']" style="width: 100%" :min="1" autocomplete="autocomplete" >
                                                                                                                                                                                                        </a-input-number>
                                                                                                                                                                                                      </a-form-item>
                                                                                                                                                                                                    </a-col>
                                                                                                                                                                                                  </template>
                                                                                                                                                                                                </div>
                                                                                                                                                                                              </template>
                                                                                                                                                                                            </a-row>
                                                                                                                                                                                            <a-row :gutter="16">
                                                                                                                                                                                              <a-col :span="24">
                                                                                                                                                                                                <a-form-item :name="'NodeIDDec'" :rules="[{required:false,message:$t('dataModel.opcuaModel.NodeIDDec'),whitespace:true}]" :label="$t('dataModel.opcuaModel.NodeIDDec')">
                                                                                                                                                                                                  <a-textarea v-model:value="RegisterForm.model['NodeIDDec']" autocomplete="autocomplete" >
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

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createVuexCompatible as __createVuexCompatible } from "@/stores/vuex-compat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { toArray } from "@/utils/common/collection";
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import { typeOfValue } from "@/utils/common/collection";
import * as s7Api from "@/api/services/S7Api";
import * as routes from "@/constants/Routes";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "SimS7DataList" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
var itemList: DynamicValue[] = [];
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createVuexCompatible();
const __form_ref_RegisterForm = __ref(null);
const __form_ref_EditForm = __ref(null);
const RegisterForm = __createLegacyForm({ formRef: __form_ref_RegisterForm }) as unknown as Record<string, DynamicValue>;
const EditForm = __createLegacyForm({ formRef: __form_ref_EditForm }) as unknown as Record<string, DynamicValue>;
const isEdit = __ref(undefined);
const pagination = __ref(undefined);
const localUpgradeUrl = __ref(undefined);
const json_fields_cn = __ref(undefined);
const json_meta = __ref(undefined);
const exportName = __ref(undefined);
const DataFrom = __ref(undefined);
const DataRecordType = __ref(undefined);
const registerGroupListTable = __ref(undefined);
const error = __ref(undefined);
const NodeIDAccessLevel = __ref(undefined);
const ShowRegisterLoading = __ref(undefined);
const alarmStatus = __ref(undefined);
const recordStatus = __ref(undefined);
const selectDataTableUuid = __ref(undefined);
const rowSelection = __ref(undefined);
const searchText = __ref(undefined);
const searchInput = __ref(undefined);
const searchedColumn = __ref(undefined);
const S7DataType = __ref(undefined);
const RegisterVisible = __ref(undefined);
const editVisible = __ref(undefined);
const messageShowLoad = __ref(undefined);
const RegisterMessageShowLoad = __ref(undefined);
const registerGroupColumns = __ref(undefined);
const dataSource = __ref(undefined);
const registerGroupDataSource = __ref(undefined);
const selectedRows = __ref(undefined);
function handleExport() {
  var componentInstanceSecondary = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValue() {
    var localValue: DynamicValue;
    return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return localValue = componentInstanceSecondary.registerGroupDataSource.map(function (entryItem?: DynamicValue) {
            var resultRecord: DynamicValue = {};
            for (var currentValueSecondary in componentInstanceSecondary.json_fields_cn) {
              var localValue2Value = componentInstanceSecondary.json_fields_cn[currentValueSecondary];
              if ("string" == typeof localValue2Value) resultRecord[currentValueSecondary] = entryItem[localValue2Value];else {
                if ("object" === typeOfValue(localValue2Value) && localValue2Value.field) {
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
}
function beforeUpload() {
  __message.loading({
    content: __vm.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
    loadingKey: "updatable",
    duration: 0
  });
}
function isSpec(resultValue) {
  return /[~!@#$%^&*<>|'-]/gi.test(resultValue);
}
function isValidateTxtNonSpec(selectedValue, charAtValue, cellValue) {
  if (null != charAtValue && "" !== charAtValue) {
    var charAtValueSecondary = charAtValue.charAt(0);
    __vm.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValueSecondary)) && isFinite(charAtValueSecondary) ? cellValue(new Error(__vm.$t("status.noSpecialCharOrSpace"))) : cellValue();
  } else cellValue();
}
function localUpgradeCharge(fileValue) {
  if (__vm.dataSource = [], __vm.messageShowLoad = true, "done" === fileValue.file.status) {
    var responseValue = fileValue.file.response;
    __message.destroy();
    responseValue.Code == 0 ? (__message.success("".concat(fileValue.file.name, " ") + __vm.$t("dataModel.importSuccess")), __vm.NodeIdList(__vm.registerUUID)) : -2 == responseValue.Code ? __message.error("".concat(fileValue.file.name, " ") + __vm.$t("dataModel.FormatError")) : __message.error("".concat(fileValue.file.name, " ") + __vm.$t("SystemUpgrade.UpgradeFileSaveError"));
  } else fileValue.file.status;
  __vm.messageShowLoad = false;
}
function handleSearch(rowValue, payloadValue, fieldValueTertiary) {
  payloadValue();
  __vm.searchText = rowValue[0];
  __vm.searchedColumn = fieldValueTertiary;
}
function handleReset(fieldValueQuaternary) {
  fieldValueQuaternary();
  __vm.searchText = "";
}
function DataFromCharge(fieldValueQuinary) {
  __vm.DataFrom = fieldValueQuinary;
}
function DataTypeCharge(fieldValueSenary) {
  __vm.S7DataType = fieldValueSenary;
}
function chargeDataRecordType(fieldValueSeptenary) {
  __vm.DataRecordType = parseInt(fieldValueSeptenary);
}
function onClose() {
  __vm.RegisterVisible = false;
}
function edit(recordItem) {
  var componentInstanceTertiary = __vm;
  __vm.isEdit = true;
  __vm.RegisterVisible = true;
  __vm.editingKey = recordItem.uuid;
  __vm.alarmStatus = recordItem.alarm;
  __vm.recordStatus = recordItem.record;
  __vm.ShowRegisterLoading = true;
  __vm.DataRecordType = recordItem.RecordType;
  __vm.DataFrom = recordItem.DataFromType;
  recordItem.recordInterval == 0 && (recordItem.recordInterval = 1);
  __vm.S7DataType = recordItem.type;
  setTimeout(function () {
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
  __vm.editVisible = true;
}
function save() {
  var componentInstanceQuaternary = __vm;
  __vm.RegisterForm.validateFields(function (fieldValueOctonary?: DynamicValue) {
    if (!fieldValueOctonary) {
      var uuidRecord: Record<string, DynamicValue> = {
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
      s7Api.editS7Data(uuidRecord).then(function (response?: DynamicValue) {
        if (response.data.code == 2002) {
          var computedValue = toArray(currentValueTertiary.registerGroupDataSource),
            memberValueSecondary = computedValue.filter(function (entryItemSecondary?: DynamicValue) {
              return currentValueTertiary.editingKey === entryItemSecondary.uuid;
            })[0];
          memberValueSecondary && (currentValueTertiary.DataFrom = parseInt(currentValueTertiary.RegisterForm.getFieldValue("DataFromType")), memberValueSecondary.name = currentValueTertiary.RegisterForm.getFieldValue("NodeIDName"), memberValueSecondary.NodeIDPath = currentValueTertiary.RegisterForm.getFieldValue("NodeIDPath"), memberValueSecondary.DataFromType = parseInt(currentValueTertiary.RegisterForm.getFieldValue("DataFromType")), memberValueSecondary.DBIndex = parseInt(currentValueTertiary.RegisterForm.getFieldValue("DBIndex")), memberValueSecondary.DBOffset = currentValueTertiary.RegisterForm.getFieldValue("DBOffset"), memberValueSecondary.StringMaxLength = parseInt(currentValueTertiary.RegisterForm.getFieldValue("StringLength")), memberValueSecondary.IsHaveUnsigned = parseInt(currentValueTertiary.RegisterForm.getFieldValue("IsHaveUnsigned")), memberValueSecondary.auth = currentValueTertiary.RegisterForm.getFieldValue("NodeIDAccessLevel"), memberValueSecondary.type = currentValueTertiary.RegisterForm.getFieldValue("NodeIDDataType"), memberValueSecondary.unit = currentValueTertiary.RegisterForm.getFieldValue("dataUnit"), memberValueSecondary.conversionExpression = currentValueTertiary.RegisterForm.getFieldValue("ConversionExpression"), memberValueSecondary.alarm = parseInt(currentValueTertiary.RegisterForm.getFieldValue("dataAlarm")), memberValueSecondary.alarmLevel = parseInt(currentValueTertiary.RegisterForm.getFieldValue("AlarmLevel")), memberValueSecondary.AlarmMessage = currentValueTertiary.RegisterForm.getFieldValue("AlarmMessage"), memberValueSecondary.AlarmClearMessage = currentValueTertiary.RegisterForm.getFieldValue("AlarmClearMessage"), memberValueSecondary.record = parseInt(currentValueTertiary.RegisterForm.getFieldValue("dataRecord")), memberValueSecondary.RecordType = parseInt(currentValueTertiary.RegisterForm.getFieldValue("dataRecordType")), memberValueSecondary.recordInterval = parseInt(currentValueTertiary.RegisterForm.getFieldValue("dataRecordTime")), memberValueSecondary.RecordDataCharge = currentValueTertiary.RegisterForm.getFieldValue("dataRecordChargeValue") ? currentValueTertiary.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "", currentValueTertiary.registerGroupDataSource = computedValue);
          __message.success(currentValueTertiary.$t("dataModel.saveSuccess"));
          currentValueTertiary.RegisterVisible = false;
        } else __message.error(currentValueTertiary.$t("dataModel.saveFailed"));
      });
    }
  });
}
function NodeIdList() {
  __vm.messageShowLoad = true;
  var muidRecord: Record<string, DynamicValue> = {
    muid: __vm.$route.params.uid
  };
  __vm.RegisterVisible = false;
  var componentInstanceQuinary = __vm;
  componentInstanceQuinary.registerGroupDataSource = [];
  s7Api.getS7DataList(muidRecord).then(function (responseSecondary?: DynamicValue) {
    componentInstanceQuinary.messageShowLoad = false;
    responseSecondary.data.code == 0 && (componentInstanceQuinary.registerGroupDataSource = responseSecondary.data.list);
  }).catch(function () {
    componentInstanceQuinary.messageShowLoad = false;
    __message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
  });
}
function AddNodeId() {
  var componentInstanceSenary = __vm;
  __vm.RegisterForm.validateFields(function (fieldValueNonary?: DynamicValue) {
    if (!fieldValueNonary) {
      componentInstanceSenary.messageShowLoad = true;
      var muidRecordSecondary: Record<string, DynamicValue> = {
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
      s7Api.addS7Data(muidRecordSecondary).then(function (responseTertiary?: DynamicValue) {
        currentValueQuaternary.messageShowLoad = false;
        responseTertiary.data.code == 2002 ? (currentValueQuaternary.NodeIdList(), __message.success(currentValueQuaternary.$t("dataModel.saveSuccess"))) : responseTertiary.data.code == 2001 ? __message.error(currentValueQuaternary.$t("dataModel.modbusModel.RegisterExist")) : __message.error(currentValueQuaternary.$t("dataModel.saveFailed"));
      }).catch(function () {
        currentValueQuaternary.messageShowLoad = false;
        __message.error(currentValueQuaternary.$t("loginPage.serverError"), 3);
      });
    }
  });
}
function deleteRecord(fieldValueDenary, fieldValueAuxiliary) {
  var componentInstanceSeptenary = __vm,
    uuidRecordSecondary: Record<string, DynamicValue> = {
      uuid: fieldValueDenary,
      muid: fieldValueAuxiliary
    };
  s7Api.delS7Data(uuidRecordSecondary).then(function (responseQuaternary?: DynamicValue) {
    responseQuaternary.data.code == 200 ? (__message.success(componentInstanceSeptenary.$t("dataModel.deleteSuccess")), componentInstanceSeptenary.NodeIdList()) : __message.error(componentInstanceSeptenary.$t("dataModel.deleteFailed"));
  });
}
function onBlackCLK() {
  __vm.$router.push("/DeviceModel/SiemensS7Model");
}
function alarmCharge(fieldValueAlternate) {
  __vm.alarmStatus = parseInt(fieldValueAlternate);
  var componentInstanceOctonary = __vm;
  __nextTick(function () {
    componentInstanceOctonary.RegisterForm.setFieldsValue({
      AlarmLevel: "0"
    });
  });
}
function recordCharge(fieldValueBackup) {
  __vm.recordStatus = parseInt(fieldValueBackup);
}
const __state: Record<string, DynamicValue> = {
  get isEdit() {return isEdit.value;},
  set isEdit(v: DynamicValue) {isEdit.value = v;},
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
  get localUpgradeUrl() {return localUpgradeUrl.value;},
  set localUpgradeUrl(v: DynamicValue) {localUpgradeUrl.value = v;},
  get json_fields_cn() {return json_fields_cn.value;},
  set json_fields_cn(v: DynamicValue) {json_fields_cn.value = v;},
  get json_meta() {return json_meta.value;},
  set json_meta(v: DynamicValue) {json_meta.value = v;},
  get exportName() {return exportName.value;},
  set exportName(v: DynamicValue) {exportName.value = v;},
  get DataFrom() {return DataFrom.value;},
  set DataFrom(v: DynamicValue) {DataFrom.value = v;},
  get DataRecordType() {return DataRecordType.value;},
  set DataRecordType(v: DynamicValue) {DataRecordType.value = v;},
  get registerGroupListTable() {return registerGroupListTable.value;},
  set registerGroupListTable(v: DynamicValue) {registerGroupListTable.value = v;},
  get error() {return error.value;},
  set error(v: DynamicValue) {error.value = v;},
  get NodeIDAccessLevel() {return NodeIDAccessLevel.value;},
  set NodeIDAccessLevel(v: DynamicValue) {NodeIDAccessLevel.value = v;},
  get ShowRegisterLoading() {return ShowRegisterLoading.value;},
  set ShowRegisterLoading(v: DynamicValue) {ShowRegisterLoading.value = v;},
  get alarmStatus() {return alarmStatus.value;},
  set alarmStatus(v: DynamicValue) {alarmStatus.value = v;},
  get recordStatus() {return recordStatus.value;},
  set recordStatus(v: DynamicValue) {recordStatus.value = v;},
  get selectDataTableUuid() {return selectDataTableUuid.value;},
  set selectDataTableUuid(v: DynamicValue) {selectDataTableUuid.value = v;},
  get rowSelection() {return rowSelection.value;},
  set rowSelection(v: DynamicValue) {rowSelection.value = v;},
  get searchText() {return searchText.value;},
  set searchText(v: DynamicValue) {searchText.value = v;},
  get searchInput() {return searchInput.value;},
  set searchInput(v: DynamicValue) {searchInput.value = v;},
  get searchedColumn() {return searchedColumn.value;},
  set searchedColumn(v: DynamicValue) {searchedColumn.value = v;},
  get S7DataType() {return S7DataType.value;},
  set S7DataType(v: DynamicValue) {S7DataType.value = v;},
  get RegisterVisible() {return RegisterVisible.value;},
  set RegisterVisible(v: DynamicValue) {RegisterVisible.value = v;},
  get editVisible() {return editVisible.value;},
  set editVisible(v: DynamicValue) {editVisible.value = v;},
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get RegisterMessageShowLoad() {return RegisterMessageShowLoad.value;},
  set RegisterMessageShowLoad(v: DynamicValue) {RegisterMessageShowLoad.value = v;},
  get registerGroupColumns() {return registerGroupColumns.value;},
  set registerGroupColumns(v: DynamicValue) {registerGroupColumns.value = v;},
  get dataSource() {return dataSource.value;},
  set dataSource(v: DynamicValue) {dataSource.value = v;},
  get registerGroupDataSource() {return registerGroupDataSource.value;},
  set registerGroupDataSource(v: DynamicValue) {registerGroupDataSource.value = v;},
  get selectedRows() {return selectedRows.value;},
  set selectedRows(v: DynamicValue) {selectedRows.value = v;},
  get RegisterForm() {return RegisterForm;},
  get EditForm() {return EditForm;},
  handleExport: handleExport,
  beforeUpload: beforeUpload,
  isSpec: isSpec,
  isValidateTxtNonSpec: isValidateTxtNonSpec,
  localUpgradeCharge: localUpgradeCharge,
  handleSearch: handleSearch,
  handleReset: handleReset,
  DataFromCharge: DataFromCharge,
  DataTypeCharge: DataTypeCharge,
  chargeDataRecordType: chargeDataRecordType,
  onClose: onClose,
  edit: edit,
  save: save,
  NodeIdList: NodeIdList,
  AddNodeId: AddNodeId,
  deleteRecord: deleteRecord,
  onBlackCLK: onBlackCLK,
  alarmCharge: alarmCharge,
  recordCharge: recordCharge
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
isEdit.value = false;
pagination.value = {
  pageSize: 15,
  showSizeChanger: true
};
localUpgradeUrl.value = routes.LOCALUPGATEDATAMODEL + "/" + __vm.$route.params.uid;
json_fields_cn.value = {
  "数据名称": "name",
  "数据来源": {
    field: "DataFromType",
    callback: function (fieldValueSecondary?: DynamicValue) {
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
    callback: function (itemValue?: DynamicValue) {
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
    callback: function (currentValue?: DynamicValue) {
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
    callback: function (fieldValue?: DynamicValue) {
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
    callback: function (entryValue?: DynamicValue) {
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
    callback: function (dataValue?: DynamicValue) {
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
    callback: function (optionValue?: DynamicValue) {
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
};
json_meta.value = [[{
  " key ": " charset ",
  " value ": " utf- 8 "
}]];
exportName.value = "西门子S7数据模板";
DataFrom.value = 0;
DataRecordType.value = 0;
registerGroupListTable.value = true;
error.value = "";
NodeIDAccessLevel.value = [];
ShowRegisterLoading.value = false;
alarmStatus.value = 0;
recordStatus.value = 0;
selectDataTableUuid.value = [];
rowSelection.value = {
  onSelect: __vm.onDataTableSelect,
  onSelectAll: __vm.onDataTableSelectAll
};
searchText.value = "";
searchInput.value = null;
searchedColumn.value = "";
S7DataType.value = 0;
RegisterVisible.value = false;
editVisible.value = false;
messageShowLoad.value = false;
RegisterMessageShowLoad.value = false;
registerGroupColumns.value = [{
  slotName: __vm.$t("dataModel.opcuaModel.NodeIDName"),
  scopedSlots: {
    filterDropdown: "filterDropdown",
    filterIcon: "filterIcon",
    customRender: "name",
    title: __vm.$t("dataModel.opcuaModel.NodeIDName")
  },
  width: "15%",
  dataIndex: "name",
  onFilter: function (toLowerCaseValue?: DynamicValue, recordData?: DynamicValue) {
    return recordData.name.toString().toLowerCase().includes(toLowerCaseValue.toLowerCase());
  },
  onFilterDropdownVisibleChange: function (inputValue?: DynamicValue) {
    inputValue && setTimeout(function () {
      componentInstance.searchInput.focus();
    }, 0);
  }
}, {
  slotName: __vm.$t("dataModel.SimS7Model.DataFrom"),
  scopedSlots: {
    customRender: "DataFrom",
    title: __vm.$t("dataModel.SimS7Model.DataFrom")
  },
  width: "15%",
  align: "left",
  dataIndex: "DataFromType"
}, {
  slotName: __vm.$t("dataModel.opcuaModel.NodeIDDataType"),
  scopedSlots: {
    customRender: "NodeIDDataType",
    title: __vm.$t("dataModel.opcuaModel.NodeIDDataType")
  },
  width: "15%",
  align: "center",
  dataIndex: "type"
}, {
  slotName: __vm.$t("dataModel.opcuaModel.NodeIDAccessLevel"),
  scopedSlots: {
    customRender: "NodeIDAccessLevel",
    title: __vm.$t("dataModel.opcuaModel.NodeIDAccessLevel")
  },
  width: "15%",
  align: "center",
  dataIndex: "auth"
}, {
  title: __vm.$t("dataModel.modelTableOpt"),
  width: "15%",
  scopedSlots: {
    customRender: "action"
  }
}];
dataSource.value = itemList;
registerGroupDataSource.value = [];
selectedRows.value = [];
(RegisterForm as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "DataFromType": 0, "StringLength": '254', "IsHaveUnsigned": '0', "dataRecordType": '0' });
__onMounted(function () {

});
__onActivated(function () {

});
(() => {
  __vm.NodeIdList();
  __vm.registerGroupListTable = true;
})();
defineExpose(__vm);</script>
<style src="@/styles/views/protocol/S7DataList.css"></style>
