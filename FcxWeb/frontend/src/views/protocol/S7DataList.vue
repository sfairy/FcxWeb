<template>

<div class="view-s7-data-list">
  <a-card class="u-min-height-400px">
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
            <a-spin wrapper-class-name="u-padding-1px" :spinning="messageShowLoad" tip="Loading...">
              <a-table class="ant-table-tbody" :pagination="pagination" rowKey="name" :columns="registerGroupColumns" :data-source="registerGroupDataSource">
                <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
                  <template #filterDropdown="{ setSelectedKeys, selectedKeys, confirm, clearFilters, column }">
                    <div class="u-padding-8px">
                      <a-input class="u-width-188px-margin-bottom-8px-display-block" :placeholder="'Search '.concat(column.dataIndex)" :value="selectedKeys[0]" v-ant-ref="function(value){return searchInput=value;}" @change="(event) => { return setSelectedKeys(event.target.value?[event.target.value]:[]); }" @pressEnter="handleSearch(selectedKeys,confirm,column.dataIndex)">
                      </a-input>
                      <a-button class="u-width-90px-margin-right-8px" type="primary" icon="search" size="small" @click="handleSearch(selectedKeys,confirm,column.dataIndex)">
                        {{ $t('readData.Search') }}</a-button>
                        <a-button class="u-width-90px" size="small" @click="handleReset(clearFilters)">
                          {{ $t('readData.Reset') }}</a-button>
                        </div>
                      </template>
                      <template #filterIcon="filtered">
                        <AppIcon :class="{'is-active-color':filtered}" name="search">
                        </AppIcon>
                      </template>
                      <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;name&quot;) || column.key === &quot;name&quot; || column.dataIndex === &quot;name&quot; || column.slotName === &quot;name&quot;">
                        <template v-if="searchText&amp;&amp;searchedColumn===column.dataIndex">
                          <span>
                            <template v-for="(item, index) in text.toString().split(new RegExp('(?<='.concat(searchText,')|(?=').concat(searchText,')'),'i'))">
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
                              {{ $t(text) }}</template>
                                      </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;DataFrom&quot;) || column.key === &quot;DataFrom&quot; || column.dataIndex === &quot;DataFrom&quot; || column.slotName === &quot;DataFrom&quot;">
                              <template v-if="0==text">
                                <span>
                                  {{ $t('dataModel.SimS7Model.DB') }}</span>
                                </template>
                                <template v-if="1==text">
                                  <span>
                                    {{ $t('dataModel.SimS7Model.InputArea') }}</span>
                                  </template>
                                  <template v-if="2==text">
                                    <span>
                                      {{ $t('dataModel.SimS7Model.OutputArea') }}</span>
                                    </template>
                                    <template v-if="3==text">
                                      <span>
                                        {{ $t('dataModel.SimS7Model.MemoryArea') }}</span>
                                      </template>
                                              </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;NodeIDDataType&quot;) || column.key === &quot;NodeIDDataType&quot; || column.dataIndex === &quot;NodeIDDataType&quot; || column.slotName === &quot;NodeIDDataType&quot;">
                                      <template v-if="0==text">
                                        <span>
                                          Bool</span>
                                        </template>
                                        <template v-else>
                                          <template v-if="1==text">
                                            <span>
                                              Byte</span>
                                            </template>
                                            <template v-else>
                                              <template v-if="2==text">
                                                <span>
                                                  SINT</span>
                                                </template>
                                                <template v-else>
                                                  <template v-if="3==text">
                                                    <span>
                                                      INT</span>
                                                    </template>
                                                    <template v-else>
                                                      <template v-if="4==text">
                                                        <span>
                                                          DINT</span>
                                                        </template>
                                                        <template v-else>
                                                          <template v-if="5==text">
                                                            <span>
                                                              USINT</span>
                                                            </template>
                                                            <template v-else>
                                                              <template v-if="6==text">
                                                                <span>
                                                                  UINT</span>
                                                                </template>
                                                                <template v-else>
                                                                  <template v-if="7==text">
                                                                    <span>
                                                                      UDINT</span>
                                                                    </template>
                                                                    <template v-else>
                                                                      <template v-if="8==text">
                                                                        <span>
                                                                          LINT</span>
                                                                        </template>
                                                                        <template v-else>
                                                                          <template v-if="9==text">
                                                                            <span>
                                                                              REAL</span>
                                                                            </template>
                                                                            <template v-else>
                                                                              <template v-if="10==text">
                                                                                <span>
                                                                                  LREAL</span>
                                                                                </template>
                                                                                <template v-else>
                                                                                  <template v-if="11==text">
                                                                                    <span>
                                                                                      TIME</span>
                                                                                    </template>
                                                                                    <template v-else>
                                                                                      <template v-if="12==text">
                                                                                        <span>
                                                                                          LTIME</span>
                                                                                        </template>
                                                                                        <template v-else>
                                                                                          <template v-if="13==text">
                                                                                            <span>
                                                                                              S5TIME</span>
                                                                                            </template>
                                                                                            <template v-else>
                                                                                              <template v-if="14==text">
                                                                                                <span>
                                                                                                  DATE</span>
                                                                                                </template>
                                                                                                <template v-else>
                                                                                                  <template v-if="15==text">
                                                                                                    <span>
                                                                                                      DATE_AND_TIME</span>
                                                                                                    </template>
                                                                                                    <template v-else>
                                                                                                      <template v-if="16==text">
                                                                                                        <span>
                                                                                                          WSTRING</span>
                                                                                                        </template>
                                                                                                        <template v-else>
                                                                                                          <template v-if="17==text">
                                                                                                            <span>
                                                                                                              String</span>
                                                                                                            </template>
                                                                                                            <template v-else>
                                                                                                              <template v-if="18==text">
                                                                                                                <span>
                                                                                                                  ULINT</span>
                                                                                                                </template>
                                                                                                                <template v-else>
                                                                                                                  <template v-if="19==text">
                                                                                                                    <span>
                                                                                                                      WORD</span>
                                                                                                                    </template>
                                                                                                                    <template v-else>
                                                                                                                      <template v-if="20==text">
                                                                                                                        <span>
                                                                                                                          DWORD</span>
                                                                                                                        </template>
                                                                                                                        <template v-else>
                                                                                                                          <template v-if="21==text">
                                                                                                                            <span>
                                                                                                                              LWORD</span>
                                                                                                                            </template>
                                                                                                                            <template v-else>
                                                                                                                              <template v-if="22==text">
                                                                                                                                <span>
                                                                                                                                  CHAR</span>
                                                                                                                                </template>
                                                                                                                                <template v-else>
                                                                                                                                  <template v-if="23==text">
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
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;auth&quot;) || column.key === &quot;auth&quot; || column.dataIndex === &quot;auth&quot; || column.slotName === &quot;auth&quot;">
                                                                                      <template v-if="'ReadOnly'==text">
                                                                                        <span>
                                                                                          ReadOnly</span>
                                                                                        </template>
                                                                                        <template v-else>
                                                                                          <template v-if="'ReadWrite'==text">
                                                                                            <span>
                                                                                              ReadWrite</span>
                                                                                            </template>
                                                                                            <template v-else>
                                                                                              <template v-if="'WriteOnly'==text">
                                                                                                <span>
                                                                                                  WriteOnly</span>
                                                                                                </template>
                                                                                              </template>
                                                                                            </template>
                                                                                                    </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;action&quot;) || column.key === &quot;action&quot; || column.dataIndex === &quot;action&quot; || column.slotName === &quot;action&quot;">
                                                                                            <div class="editable-row-operations">
                                                                                              <span>
                                                                                                <a @click="edit(record)">
                                                                                                  <AppIcon name="edit">
                                                                                                  </AppIcon>
                                                                                                  {{ $t('dataModel.opcuaModel.NodeIDEdit') }}</a>
                                                                                                </span>
                                                                                                <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(record.uuid,record.muid)">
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
                                                                                        </a-card>
                                                                                        <a-drawer :title="isEdit?$t('dataModel.opcuaModel.EditNodeID'):$t('dataModel.opcuaModel.AddNodeID')" :width="720" :open="RegisterVisible" root-class-name="drawer-body-bottom-80" @close="onClose">
                                                                                          <a-spin wrapper-class-name="u-padding-1px" :spinning="ShowRegisterLoading" tip="Loading...">
                                                                                            <a-form ref="__form_ref_RegisterForm" :model="RegisterForm.model"  layout="vertical" @submit="AddNodeId">
                                                                                              <a-alert class="u-margin-bottom-24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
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
                                                                                                                                                                                                        <a-input class="u-width-100pct" v-model:value="RegisterForm.model['dataRecordChargeValue']" :min="1" autocomplete="autocomplete" >
                                                                                                                                                                                                        </a-input>
                                                                                                                                                                                                      </a-form-item>
                                                                                                                                                                                                    </a-col>
                                                                                                                                                                                                  </template>
                                                                                                                                                                                                  <template v-if="recordStatus&amp;&amp;1==DataRecordType">
                                                                                                                                                                                                    <a-col :span="12">
                                                                                                                                                                                                      <a-form-item :name="'dataRecordTime'" :rules="[{required:true,message:$t('dataModel.editData.dataRecordTime')}]" :label="$t('dataModel.editData.dataRecordTime')">
                                                                                                                                                                                                        <a-input-number class="u-width-100pct" v-model:value="RegisterForm.model['dataRecordTime']" :min="1" autocomplete="autocomplete" >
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
                                                                                                                                                                                        <div class="drawer-footer-bar">
                                                                                                                                                                                          <template v-if="isEdit">
                                                                                                                                                                                            <a-button class="u-margin-right-8px" type="primary" key="submit" @click="save">
                                                                                                                                                                                              {{ $t('component.deviceDataModel.Edit') }}</a-button>
                                                                                                                                                                                            </template>
                                                                                                                                                                                            <template v-else>
                                                                                                                                                                                              <a-button class="u-margin-right-8px" type="primary" key="submit" @click="AddNodeId">
                                                                                                                                                                                                {{ $t('component.deviceDataModel.submit') }}</a-button>
                                                                                                                                                                                              </template>
                                                                                                                                                                                              <a-button key="back" @click="(event) => { RegisterVisible=false; }">
                                                                                                                                                                                                {{ $t('component.deviceDataModel.cancel') }}</a-button>
                                                                                                                                                                                              </div>
                                                                                                                                                                                            </a-drawer>
                                                                                                                                                                                          </div>

</template>

<script setup lang="ts">
import { useProtocolS7DataListLogic } from "@/features/protocol/s7/S7DataListLogic";
import { ref as __ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm as __confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { toArray } from "@/utils/common/collection";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { typeOfValue } from "@/utils/common/collection";
import * as s7Api from "@/api/services/S7Api";
import * as routes from "@/constants/Routes";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "SimS7DataList" });
const __emitDecl = defineEmits([]);
const {__getPath, itemList, __route, __router, __t, __te, __locale, __vuex, __form_ref_RegisterForm, __form_ref_EditForm, RegisterForm, EditForm, isEdit, pagination, localUpgradeUrl, json_fields_cn, json_meta, exportName, DataFrom, DataRecordType, registerGroupListTable, error, NodeIDAccessLevel, ShowRegisterLoading, alarmStatus, recordStatus, selectDataTableUuid, rowSelection, searchText, searchInput, searchedColumn, S7DataType, RegisterVisible, editVisible, messageShowLoad, RegisterMessageShowLoad, registerGroupColumns, dataSource, registerGroupDataSource, selectedRows, handleExport, beforeUpload, isSpec, isValidateTxtNonSpec, localUpgradeCharge, handleSearch, handleReset, DataFromCharge, DataTypeCharge, chargeDataRecordType, onClose, edit, save, NodeIdList, AddNodeId, deleteRecord, onBlackCLK, alarmCharge, recordCharge, refsList, refs, __i18nProxy, state} = useProtocolS7DataListLogic(__emitDecl);
defineExpose(state);
</script>
<style src="@/styles/views/protocol/S7DataList.css"></style>
