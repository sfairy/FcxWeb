<template>
<div class="flow-page" :class="{'standalone-designer':standaloneDesigner}">
  <template v-if="editorVisible">
    <header class="flow-toolbar">
      <div class="toolbar-leading">
        <a-button class="toolbar-back" :title="$t('FlowManager.backToList')" shape="circle" icon="arrow-left" @click="closeEditor">
        </a-button>
        <span class="toolbar-divider">
        </span>
        <a-button class="toolbar-command" :title="$t('FlowManager.toolbox')" icon="appstore" :type="paletteCollapsed?'default':'primary'" @click="togglePalette">
          {{ $t('FlowManager.toolbox') }}</a-button>
          <a-button class="toolbar-command" :title="$t('FlowManager.properties')" icon="setting" :type="propertiesVisible?'primary':'default'" @click="toggleProperties">
            {{ $t('FlowManager.properties') }}</a-button>
            <span class="toolbar-divider">
            </span>
            <a-button class="toolbar-command" :title="$t('FlowManager.validate')" icon="check-circle" :disabled="!current" @click="validateCurrent">
              {{ $t('FlowManager.validate') }}</a-button>
              <a-button class="toolbar-command" :title="$t('FlowManager.publish')" icon="cloud-upload" :disabled="!current||!current.FlowUuid" @click="publishCurrent">
                {{ $t('FlowManager.publish') }}</a-button>
                <span class="toolbar-divider">
                </span>
                <a-button class="toolbar-command" :title="$t('FlowManager.undo')" icon="undo" @click="(event) => { graph&amp;&amp;graph.undo&amp;&amp;graph.undo(); }">
                  {{ $t('FlowManager.undo') }}</a-button>
                  <a-button class="toolbar-command" :title="$t('FlowManager.redo')" icon="redo" @click="(event) => { graph&amp;&amp;graph.redo&amp;&amp;graph.redo(); }">
                    {{ $t('FlowManager.redo') }}</a-button>
                    <a-button class="toolbar-command" :title="$t('FlowManager.zoomToFit')" icon="fullscreen" @click="(event) => { graph&amp;&amp;graph.zoomToFit({padding:40}); }">
                      {{ $t('FlowManager.zoomToFit') }}</a-button>
                      <div class="header-confirm-actions">
                        <a-button class="header-save toolbar-command" :title="$t('FlowManager.save')" icon="check" :loading="saving" @click="saveCurrent">
                          {{ $t('FlowManager.save') }}</a-button>
                          <a-button class="header-cancel toolbar-command" :title="$t('FlowManager.cancel')" icon="close" @click="(event) => { current&amp;&amp;loadDSL(current.DraftJSON); }">
                            {{ $t('FlowManager.cancel') }}</a-button>
                          </div>
                        </div>
                        <template v-if="current">
                          <div class="flow-title">
                            <div class="flow-title-main">
                              <span class="run-dot" :class="1===current.Status?'online':'offline'">
                              </span>
                              <strong>
                                {{ current.Name }}</strong>
                              </div>
                              <div class="flow-title-meta">
                                <span class="flow-status" :class="1===current.Status?'is-online':'is-draft'">
                                  {{ 1===current.Status?$t('FlowManager.running'):$t('FlowManager.unpublished') }}
                                </span>
                                <span class="flow-meta-divider">
                                </span>
                                <small>
                                  {{ $t('FlowManager.version') }} {{ current.Version||0 }}</small>
                                </div>
                              </div>
                            </template>
                            <template v-else>
                              <div class="flow-title">
                                <strong>
                                  {{ $t('FlowManager.title') }}</strong>
                                </div>
                              </template>
                              <div class="toolbar-actions">
                                <a-button class="toolbar-text-button" :title="$t('FlowManager.debugHint')" icon="bug" :disabled="!current" @click="openDebug">
                                  {{ $t('FlowManager.debug') }}</a-button>
                                  <a-button class="toolbar-text-button" :title="$t('FlowManager.helpHint')" icon="question-circle" @click="openHelp()">
                                    {{ $t('FlowManager.help') }}</a-button>
                                  </div>
                                </header>
                                <div class="flow-workspace">
                                  <template v-if="paletteCollapsed">
                                    <aside class="collapsed-panel collapsed-panel-left" @click="togglePalette">
                                      <a-icon type="double-right">
                                      </a-icon>
                                      <span>
                                        {{ $t('FlowManager.toolbox') }}</span>
                                      </aside>
                                    </template>
                                    <template v-else>
                                      <aside class="component-palette">
                                        <div class="panel-header">
                                          <strong>
                                            {{ $t('FlowManager.toolbox') }}</strong>
                                            <a-button type="link" icon="double-left" :title="$t('displayConfig.collapse')" @click="togglePalette">
                                            </a-button>
                                          </div>
                                          <div class="palette-body">
                                            <nav class="palette-categories">
                                              <template v-for="item in catalogCategories">
                                                <a-tooltip placement="right" :key="item.category">
                                                  <template slot="title">
                                                    {{ categoryLabel(item.category) }}（{{ item.count }}）</template>
                                                    <button :class="{active:selectedCategory===item.category}" @click="selectCategory(item.category)">
                                                      <a-icon :type="categoryIcon(item.category)">
                                                      </a-icon>
                                                      <span>
                                                        {{ item.count }}</span>
                                                      </button>
                                                    </a-tooltip>
                                                  </template>
                                                </nav>
                                                <div class="palette-content">
                                                  <a-input class="palette-search" allow-clear="" :placeholder="$t('FlowManager.searchComponents')" v-model="paletteSearch">
                                                    <a-icon type="search" slot="prefix">
                                                    </a-icon>
                                                  </a-input>
                                                  <div class="palette-heading">
                                                    <span>
                                                      <a-icon :type="categoryIcon(activeCatalogCategory)">
                                                      </a-icon>
                                                      {{ activeCatalogTitle }}</span>
                                                      <small>
                                                        {{ visibleComponents.length }}</small>
                                                      </div>
                                                      <template v-if="visibleComponents.length">
                                                        <div class="palette-grid">
                                                          <template v-for="item in visibleComponents">
                                                            <button class="palette-node" :class="categoryClass(componentCategory(item))" :title="item.unsafe?$t('FlowManager.unsafeComponent'):item.desc||item.type" :disabled="item.unsafe" :draggable="!item.unsafe" :key="item.type" @dragstart="(event) => { return startComponentDrag(item,event); }" @dragend="(event) => { draggingComponent=null; }" @click="addCatalogNode(item)">
                                                              <span class="node-icon">
                                                                <a-icon :type="componentIcon(item)">
                                                                </a-icon>
                                                              </span>
                                                              <span class="node-copy">
                                                                <strong>
                                                                  {{ componentLabel(item) }}</strong>
                                                                  <small>
                                                                    {{ componentSourceLabel(item) }}</small>
                                                                  </span>
                                                                  <template v-if="item.unsafe">
                                                                    <a-icon class="node-lock" type="lock">
                                                                    </a-icon>
                                                                  </template>
                                                                </button>
                                                              </template>
                                                            </div>
                                                          </template>
                                                          <template v-else>
                                                            <a-empty :description="$t('FlowManager.noComponents')">
                                                            </a-empty>
                                                          </template>
                                                        </div>
                                                      </div>
                                                    </aside>
                                                  </template>
                                                  <main class="designer" ref="designer" @dragover="(event) => { event.preventDefault(); }" @drop.prevent="dropComponent">
                                                    <div class="graph" ref="graph">
                                                    </div>
                                                    <div class="canvas-toolbar" @mousedown="(event) => { event.stopPropagation(); }" @click="(event) => { event.stopPropagation(); }">
                                                      <span class="canvas-toolbar-label">
                                                        <a-icon type="deployment-unit">
                                                        </a-icon>
                                                        {{ $t('FlowManager.title') }}</span>
                                                        <template v-if="debugPlaybackSteps.length">
                                                          <span class="debug-playback-status" :class="'is-'.concat(debugPlaybackState)">
                                                            <span class="debug-playback-dot">
                                                            </span>
                                                            <strong>
                                                              {{ debugPlaybackLabel }}</strong>
                                                              <small>
                                                                {{ Math.min(debugPlaybackIndex+1,debugPlaybackSteps.length) }}/{{ debugPlaybackSteps.length }}
                                                              </small>
                                                            </span>
                                                            <a-tooltip :title="'playing'===debugPlaybackState?$t('FlowManager.pausePlayback'):$t('FlowManager.resumePlayback')">
                                                              <a-button shape="circle" :icon="'playing'===debugPlaybackState?'pause':'caret-right'" :disabled="'completed'===debugPlaybackState" @click="toggleDebugPlayback">
                                                              </a-button>
                                                            </a-tooltip>
                                                            <a-tooltip :title="$t('FlowManager.replayPlayback')">
                                                              <a-button shape="circle" icon="reload" @click="replayDebugPlayback">
                                                              </a-button>
                                                            </a-tooltip>
                                                            <a-tooltip :title="$t('FlowManager.clearPlayback')">
                                                              <a-button shape="circle" icon="close" @click="clearDebugPlayback">
                                                              </a-button>
                                                            </a-tooltip>
                                                          </template>
                                                          <span class="canvas-toolbar-divider">
                                                          </span>
                                                          <a-button shape="circle" icon="fullscreen" :title="$t('FlowManager.zoomToFit')" @click="(event) => { graph&amp;&amp;graph.zoomToFit({padding:40}); }">
                                                          </a-button>
                                                        </div>
                                                        <template v-if="selectedNode">
                                                          <div class="node-action-toolbar" :style="nodeActionStyle" @mousedown="(event) => { event.stopPropagation(); }" @click="(event) => { event.stopPropagation(); }">
                                                            <a-tooltip :title="$t('FlowManager.editNode')">
                                                              <a-button class="node-action-edit" shape="circle" icon="edit" @click="editSelectedNode">
                                                              </a-button>
                                                            </a-tooltip>
                                                            <a-tooltip :title="$t('FlowManager.deleteNode')">
                                                              <a-button class="node-action-delete" shape="circle" icon="delete" @click="deleteSelected">
                                                              </a-button>
                                                            </a-tooltip>
                                                            <a-tooltip :title="selectedNodeIsEndpoint?$t('FlowManager.endpointRunUnsupported'):$t('FlowManager.runFromNode')">
                                                              <a-button class="node-action-run" shape="circle" icon="play-circle" :disabled="selectedNodeIsEndpoint||nodeExecuting" :loading="nodeExecuting&amp;&amp;'from'===nodeExecutionMode" @click="runSelectedNode(false)">
                                                              </a-button>
                                                            </a-tooltip>
                                                            <a-tooltip :title="selectedNodeIsEndpoint?$t('FlowManager.endpointRunUnsupported'):$t('FlowManager.runOnlyNode')">
                                                              <a-button class="node-action-only" shape="circle" icon="caret-right" :disabled="selectedNodeIsEndpoint||nodeExecuting" :loading="nodeExecuting&amp;&amp;'only'===nodeExecutionMode" @click="runSelectedNode(true)">
                                                              </a-button>
                                                            </a-tooltip>
                                                          </div>
                                                        </template>
                                                        <div class="canvas-status">
                                                          <span class="canvas-status-dot">
                                                          </span>
                                                          {{ current?$t('FlowManager.version')+' '+(current.Version||0):$t('FlowManager.title') }}
                                                        </div>
                                                      </main>
                                                      <template v-if="propertiesVisible">
                                                        <aside class="flow-properties">
                                                          <div class="panel-header">
                                                            <strong>
                                                              {{ $t('FlowManager.properties') }}</strong>
                                                              <span class="panel-header-actions">
                                                                <template v-if="selectedNode">
                                                                  <a-button type="link" icon="question-circle" :title="$t('FlowManager.componentHelp')" @click="openHelp(nodeForm.type)">
                                                                  </a-button>
                                                                </template>
                                                                <a-button type="link" icon="double-right" :title="$t('displayConfig.collapse')" @click="toggleProperties">
                                                                </a-button>
                                                              </span>
                                                            </div>
                                                            <div class="properties-content">
                                                              <template v-if="selectedNode">
                                                                <a-form layout="vertical">
                                                                  <a-form-item :label="$t('FlowManager.nodeName')">
                                                                    <a-input v-model="nodeForm.name" @change="applyNodeForm">
                                                                    </a-input>
                                                                  </a-form-item>
                                                                  <template v-if="deviceDataBindingNode">
                                                                    <a-form-item :label="deviceDataPointFieldLabel" required="" :help="deviceDataPointHelp">
                                                                      <a-button class="data-point-selector" block="" @click="openDevicePointSelector">
                                                                        <a-icon type="database">
                                                                        </a-icon>
                                                                        <span>
                                                                          {{ deviceDataPointDisplay||deviceDataPointPlaceholder }}</span>
                                                                          <a-icon type="right">
                                                                          </a-icon>
                                                                        </a-button>
                                                                      </a-form-item>
                                                                    </template>
                                                                    <template v-if="nodePrimaryRefField">
                                                                      <a-form-item :label="$t('FlowManager.connectionMode')">
                                                                        <a-select style="width: 100%" :value="nodeRefMode" @change="setNodeRefMode">
                                                                          <a-select-option value="custom">
                                                                            {{ $t('FlowManager.customConnection') }}</a-select-option>
                                                                            <a-select-option value="shared">
                                                                              {{ $t('FlowManager.sharedConnection') }}</a-select-option>
                                                                            </a-select>
                                                                          </a-form-item>
                                                                          <template v-if="'shared'===nodeRefMode">
                                                                            <a-form-item :label="fieldText(nodePrimaryRefField,'label')">
                                                                              <a-select style="width: 100%" :value="sharedRefId" show-search="" allow-clear="" option-filter-prop="children" @change="setSharedRef">
                                                                                <template v-for="item in sharedRefOptions">
                                                                                  <a-select-option :value="item.value" :key="item.value">
                                                                                    {{ item.label }}</a-select-option>
                                                                                  </template>
                                                                                </a-select>
                                                                              </a-form-item>
                                                                            </template>
                                                                          </template>
                                                                          <template v-for="item in visibleNodeFields">
                                                                            <a-form-item :label="fieldText(item,'label')" :required="fieldIsRequired(item)" :help="fieldText(item,'desc')" :key="item.name">
                                                                              <flow-field-editor :field="item" :value="nodeForm.configuration[item.name]" :labeler="fieldLabeler" :option-labeler="fieldOptionLabeler" :rule-chain-options="flowRuleChainOptions" :node-options="fieldNodeOptions(item)" :tool-options="nodeForm.toolOptions||[]" @input="(event) => { return setNodeField(item.name,event); }">
                                                                              </flow-field-editor>
                                                                            </a-form-item>
                                                                          </template>
                                                                          <template v-if="selectedNodeIsEndpoint&amp;&amp;endpointRouterFields.length">
                                                                            <a-divider orientation="left">
                                                                              {{ $t('FlowManager.endpointRoute') }}</a-divider>
                                                                              <template v-for="item in endpointRouterFields">
                                                                                <a-form-item :label="fieldText(item,'label')" :required="fieldIsRequired(item)" :help="fieldText(item,'desc')" :key="'router-'.concat(item.name)">
                                                                                  <flow-field-editor :field="item" :value="endpointRouterConfiguration[item.name]" :labeler="fieldLabeler" :option-labeler="fieldOptionLabeler" :rule-chain-options="flowRuleChainOptions" :node-options="flowNodeOptions" @input="(event) => { return setEndpointRouterField(item.name,event); }">
                                                                                  </flow-field-editor>
                                                                                </a-form-item>
                                                                              </template>
                                                                            </template>
                                                                            <template v-if="selectedNodeIsEndpoint&amp;&amp;endpointRouteVisible">
                                                                              <div class="endpoint-router-toolbar">
                                                                                <strong>
                                                                                  {{ $t('FlowManager.endpointRoutes') }}</strong>
                                                                                  <a-button type="primary" size="small" icon="plus" @click="addEndpointRouter">
                                                                                    {{ $t('FlowManager.addRoute') }}</a-button>
                                                                                  </div>
                                                                                  <template v-if="nodeForm.routers&amp;&amp;nodeForm.routers.length">
                                                                                    <a-list class="endpoint-router-list" size="small" bordered="">
                                                                                      <template v-for="item in nodeForm.routers">
                                                                                        <a-list-item :key="item.id">
                                                                                          <div class="endpoint-router-row">
                                                                                            <span class="endpoint-router-label">
                                                                                              {{ endpointRouterLabel(item,nodeForm.type)||item.id }}</span>
                                                                                              <span>
                                                                                                <a-button type="link" size="small" icon="edit" @click="editEndpointRouter(item)">
                                                                                                </a-button>
                                                                                                <a-button class="danger-link" type="link" size="small" icon="delete" @click="removeEndpointRouter(item)">
                                                                                                </a-button>
                                                                                              </span>
                                                                                            </div>
                                                                                          </a-list-item>
                                                                                        </template>
                                                                                      </a-list>
                                                                                    </template>
                                                                                    <template v-if="'endpoint/http'===nodeForm.type">
                                                                                      <a-form-item :label="$t('FlowManager.endpointMethod')">
                                                                                        <a-select style="width: 100%" :value="endpointMethod" @change="(event) => { return setEndpointRouteProperty('method',event); }">
                                                                                          <template v-for="item in endpointHttpMethods">
                                                                                            <a-select-option :value="item" :key="item">
                                                                                              {{ item }}</a-select-option>
                                                                                            </template>
                                                                                          </a-select>
                                                                                        </a-form-item>
                                                                                      </template>
                                                                                      <template v-if="endpointShowFromProcessors">
                                                                                        <a-form-item :label="$t('FlowManager.endpointFromProcessors')">
                                                                                          <a-select style="width: 100%" :value="endpointFromProcessors" mode="tags" @change="(event) => { return setEndpointRouteProperty('fromProcessors',event); }">
                                                                                            <template v-for="item in endpointProcessorOptions('inProcessors')">
                                                                                              <a-select-option :value="item" :key="item">
                                                                                                {{ item }}</a-select-option>
                                                                                              </template>
                                                                                            </a-select>
                                                                                          </a-form-item>
                                                                                        </template>
                                                                                        <template v-if="endpointShowToProcessors">
                                                                                          <a-form-item :label="$t('FlowManager.endpointToProcessors')">
                                                                                            <a-select style="width: 100%" :value="endpointToProcessors" mode="tags" @change="(event) => { return setEndpointRouteProperty('toProcessors',event); }">
                                                                                              <template v-for="item in endpointProcessorOptions('outProcessors')">
                                                                                                <a-select-option :value="item" :key="item">
                                                                                                  {{ item }}</a-select-option>
                                                                                                </template>
                                                                                              </a-select>
                                                                                            </a-form-item>
                                                                                          </template>
                                                                                          <template v-if="'endpoint/http'===nodeForm.type">
                                                                                            <a-form-item :label="$t('FlowManager.endpointWait')">
                                                                                              <a-switch :checked="endpointWait" @change="(event) => { return setEndpointRouteProperty('wait',event); }">
                                                                                              </a-switch>
                                                                                            </a-form-item>
                                                                                          </template>
                                                                                          <template v-if="'endpoint/schedule'===nodeForm.type">
                                                                                            <a-form-item :label="$t('FlowManager.endpointScheduleMessage')">
                                                                                              <a-textarea :value="endpointScheduleMessage" :rows="3" @change="(event) => { return setEndpointRouteProperty('scheduleMessage',event.target.value); }">
                                                                                              </a-textarea>
                                                                                            </a-form-item>
                                                                                            <a-form-item :label="$t('FlowManager.endpointScheduleType')">
                                                                                              <a-select style="width: 100%" :value="endpointScheduleType" @change="(event) => { return setEndpointRouteProperty('scheduleType',event); }">
                                                                                                <a-select-option value="JSON">
                                                                                                  JSON</a-select-option>
                                                                                                  <a-select-option value="TEXT">
                                                                                                    TEXT</a-select-option>
                                                                                                  </a-select>
                                                                                                </a-form-item>
                                                                                              </template>
                                                                                              <template v-if="'endpoint/mcpServer'===nodeForm.type">
                                                                                                <a-form-item :label="$t('FlowManager.endpointMcpDescription')">
                                                                                                  <a-textarea :value="endpointMcpDescription" :rows="3" @change="(event) => { return setEndpointRouteProperty('mcpDescription',event.target.value); }">
                                                                                                  </a-textarea>
                                                                                                </a-form-item>
                                                                                              </template>
                                                                                              <template v-if="'endpoint/mcpServer'===nodeForm.type">
                                                                                                <a-form-item :label="$t('FlowManager.endpointMcpSchema')">
                                                                                                  <a-textarea class="code-editor" :value="endpointMcpInputSchema" :rows="8" @change="(event) => { return setEndpointRouteProperty('mcpInputSchema',event.target.value); }">
                                                                                                  </a-textarea>
                                                                                                </a-form-item>
                                                                                              </template>
                                                                                            </template>
                                                                                            <a-button type="danger" icon="delete" block="" @click="deleteSelected">
                                                                                              {{ $t('FlowManager.deleteNode') }}</a-button>
                                                                                            </a-form>
                                                                                          </template>
                                                                                          <template v-else>
                                                                                            <template v-if="selectedEdge">
                                                                                              <a-form layout="vertical">
                                                                                                <a-form-item :label="$t('FlowManager.relationship')">
                                                                                                  <template v-if="edgeRelationAllowCreate">
                                                                                                    <a-select style="width: 100%" :value="edgeRelation" mode="combobox" show-search="" @change="setEdgeRelation">
                                                                                                      <template v-for="item in edgeRelations">
                                                                                                        <a-select-option :value="item" :key="item">
                                                                                                          {{ relationText(item) }}</a-select-option>
                                                                                                        </template>
                                                                                                      </a-select>
                                                                                                    </template>
                                                                                                    <template v-else>
                                                                                                      <a-select style="width: 100%" :value="edgeRelation" @change="setEdgeRelation">
                                                                                                        <template v-for="item in edgeRelations">
                                                                                                          <a-select-option :value="item" :key="item">
                                                                                                            {{ relationText(item) }}</a-select-option>
                                                                                                          </template>
                                                                                                        </a-select>
                                                                                                      </template>
                                                                                                    </a-form-item>
                                                                                                    <a-button type="danger" icon="delete" block="" @click="deleteSelectedEdge">
                                                                                                      {{ $t('FlowManager.deleteConnection') }}</a-button>
                                                                                                    </a-form>
                                                                                                  </template>
                                                                                                  <template v-else>
                                                                                                    <template v-if="current">
                                                                                                      <a-form layout="vertical">
                                                                                                        <a-form-item :label="$t('FlowManager.flowName')">
                                                                                                          <a-input v-model="current.Name">
                                                                                                          </a-input>
                                                                                                        </a-form-item>
                                                                                                        <a-form-item :label="$t('FlowManager.description')">
                                                                                                          <a-textarea :rows="4" v-model="current.Description">
                                                                                                          </a-textarea>
                                                                                                        </a-form-item>
                                                                                                        <a-form-item :label="$t('FlowManager.status')">
                                                                                                          <a-tag :color="1===current.Status?'green':'default'">
                                                                                                            {{ 1===current.Status?$t('FlowManager.running'):$t('FlowManager.unpublished') }}
                                                                                                          </a-tag>
                                                                                                          <template v-if="1===current.Status">
                                                                                                            <a-button type="link" @click="stopCurrent">
                                                                                                              {{ $t('FlowManager.disable') }}</a-button>
                                                                                                            </template>
                                                                                                          </a-form-item>
                                                                                                        </a-form>
                                                                                                      </template>
                                                                                                      <template v-else>
                                                                                                        <a-empty :description="$t('FlowManager.empty')">
                                                                                                        </a-empty>
                                                                                                      </template>
                                                                                                    </template>
                                                                                                  </template>
                                                                                                </div>
                                                                                              </aside>
                                                                                            </template>
                                                                                            <template v-else>
                                                                                              <aside class="collapsed-panel collapsed-panel-right" @click="toggleProperties">
                                                                                                <a-icon type="double-left">
                                                                                                </a-icon>
                                                                                                <span>
                                                                                                  {{ $t('FlowManager.properties') }}</span>
                                                                                                </aside>
                                                                                              </template>
                                                                                            </div>
                                                                                          </template>
                                                                                          <template v-else>
                                                                                            <div class="flow-list-page">
                                                                                              <div class="flow-list-actions">
                                                                                                <a-button type="primary" icon="plus" @click="newFlow">
                                                                                                  {{ $t('FlowManager.newFlow') }}</a-button>
                                                                                                  <a-button icon="reload" :loading="loading" @click="refresh">
                                                                                                    {{ $t('FlowManager.refresh') }}</a-button>
                                                                                                  </div>
                                                                                                  <a-table :columns="flowColumns" :data-source="flows" :row-key="function(value){return value.FlowUuid;}" :loading="loading" :pagination="false" bordered="">
                                                                                                    <template #status="slotScope">
                                                                                                      <a-tag :color="1===slotScope?'green':'orange'">
                                                                                                        {{ 1===slotScope?$t('FlowManager.running'):$t('FlowManager.unpublished') }}
                                                                                                      </a-tag>
                                                                                                    </template>
                                                                                                    <template #updatedAt="slotScope">
                                                                                                      {{ formatDateTime(slotScope) }}</template>
                                                                                                      <template #operation="slotScope, slotData">
                                                                                                        <span class="flow-operation-actions">
                                                                                                          <a-button type="link" icon="edit" @click="openQuickEdit(slotData)">
                                                                                                            {{ $t('FlowManager.edit') }}</a-button>
                                                                                                            <span class="flow-operation-divider" aria-hidden="true">
                                                                                                            </span>
                                                                                                            <a-button type="link" icon="branches" @click="openFlow(slotData)">
                                                                                                              {{ $t('FlowManager.design') }}</a-button>
                                                                                                              <span class="flow-operation-divider" aria-hidden="true">
                                                                                                              </span>
                                                                                                              <template v-if="1===slotData.Status">
                                                                                                                <a-button type="link" icon="stop" @click="stopFlow(slotData)">
                                                                                                                  {{ $t('FlowManager.disable') }}</a-button>
                                                                                                                  <span class="flow-operation-divider" aria-hidden="true">
                                                                                                                  </span>
                                                                                                                </template>
                                                                                                                <a-popconfirm :title="$t('FlowManager.deleteConfirm')" @confirm="removeFlow(slotData)">
                                                                                                                  <a-button class="danger-link" type="link" icon="delete">
                                                                                                                    {{ $t('FlowManager.delete') }}</a-button>
                                                                                                                  </a-popconfirm>
                                                                                                                </span>
                                                                                                              </template>
                                                                                                            </a-table>
                                                                                                          </div>
                                                                                                        </template>
                                                                                                        <a-drawer :title="$t('FlowManager.flows')" placement="left" :width="300" :visible="flowDrawer" @close="(event) => { flowDrawer=false; }">
                                                                                                          <a-spin :spinning="loading">
                                                                                                            <template v-for="item in flows">
                                                                                                              <button class="flow-row" :class="{active:current&amp;&amp;current.FlowUuid===item.FlowUuid}" :key="item.FlowUuid" @click="(event) => { openFlow(item),flowDrawer=false; }">
                                                                                                                <span class="status" :class="1===item.Status?'online':'offline'">
                                                                                                                </span>
                                                                                                                <span class="flow-name">
                                                                                                                  {{ item.Name }}</span>
                                                                                                                  <a-icon class="delete" type="delete" @click.stop="removeFlow(item)">
                                                                                                                  </a-icon>
                                                                                                                </button>
                                                                                                              </template>
                                                                                                            </a-spin>
                                                                                                          </a-drawer>
                                                                                                          <a-drawer class="flow-debug-drawer" :title="$t('FlowManager.debugTitle')" placement="right" :width="debugDrawerWidth" :visible="debugVisible" :mask-closable="false" @close="closeDebug">
                                                                                                            <div class="debug-drawer-content">
                                                                                                              <div class="debug-drawer-toolbar">
                                                                                                                <a-alert :message="$t('FlowManager.debugDraftHint')" type="info" show-icon="">
                                                                                                                </a-alert>
                                                                                                                <a-button type="primary" icon="play-circle" :loading="debugging||debugInputLoading" :disabled="!current||debugInputLoading" @click="runDebug">
                                                                                                                  {{ $t('FlowManager.sendDebug') }}</a-button>
                                                                                                                </div>
                                                                                                                <div class="debug-request-response">
                                                                                                                  <section class="debug-panel">
                                                                                                                    <div class="debug-panel-heading">
                                                                                                                      <h3>
                                                                                                                        {{ $t('FlowManager.realtimeInput') }}</h3>
                                                                                                                        <a-button size="small" icon="reload" :loading="debugInputLoading" @click="refreshDebugInputs">
                                                                                                                          {{ $t('FlowManager.refreshRealtime') }}</a-button>
                                                                                                                        </div>
                                                                                                                        <a-spin :spinning="debugInputLoading">
                                                                                                                          <template v-if="debugInputs.length">
                                                                                                                            <a-select class="debug-source-select" v-model="debugInputKey">
                                                                                                                              <template v-for="item in debugInputs">
                                                                                                                                <a-select-option :value="item.key" :disabled="!item.available" :key="item.key">
                                                                                                                                  {{ debugInputLabel(item) }}</a-select-option>
                                                                                                                                </template>
                                                                                                                              </a-select>
                                                                                                                              <template v-if="debugSelectedInput">
                                                                                                                                <div class="debug-realtime-card">
                                                                                                                                  <div class="debug-realtime-value">
                                                                                                                                    <span>
                                                                                                                                      {{ debugInputValueLabel(debugSelectedInput) }}</span>
                                                                                                                                      <strong>
                                                                                                                                        {{ displayRealtimeValue(debugSelectedInput) }}</strong>
                                                                                                                                        <em>
                                                                                                                                          {{ debugSelectedInput.unit||'' }}</em>
                                                                                                                                        </div>
                                                                                                                                        <dl>
                                                                                                                                          <dt>
                                                                                                                                            {{ $t('FlowManager.device') }}</dt>
                                                                                                                                            <dd>
                                                                                                                                              {{ debugSelectedInput.deviceName||debugSelectedInput.deviceUuid }}
                                                                                                                                            </dd>
                                                                                                                                            <dt>
                                                                                                                                              {{ $t('FlowManager.dataPoint') }}</dt>
                                                                                                                                              <dd>
                                                                                                                                                {{ debugSelectedInput.dataName||debugSelectedInput.dataUuid }}
                                                                                                                                              </dd>
                                                                                                                                              <dt>
                                                                                                                                                {{ $t('FlowManager.updateTime') }}</dt>
                                                                                                                                                <dd>
                                                                                                                                                  {{ debugSelectedInput.updatedAt||'-' }}</dd>
                                                                                                                                                </dl>
                                                                                                                                                <strong class="debug-payload-title">
                                                                                                                                                  {{ $t('FlowManager.actualPayload') }}</strong>
                                                                                                                                                  <pre class="debug-realtime-payload">
                                                                                                                                                    {{ formatDebugValue(debugSelectedPreview) }}</pre>
                                                                                                                                                  </div>
                                                                                                                                                </template>
                                                                                                                                              </template>
                                                                                                                                              <template v-else>
                                                                                                                                                <a-alert :message="$t('FlowManager.noConfiguredRealtimeInput')" type="warning" show-icon="">
                                                                                                                                                </a-alert>
                                                                                                                                              </template>
                                                                                                                                            </a-spin>
                                                                                                                                          </section>
                                                                                                                                          <section class="debug-panel debug-response-panel">
                                                                                                                                            <div class="debug-panel-heading">
                                                                                                                                              <h3>
                                                                                                                                                {{ $t('FlowManager.responseResult') }}</h3>
                                                                                                                                                <template v-if="debugStatus">
                                                                                                                                                  <a-tag :color="'success'===debugStatus?'green':'red'">
                                                                                                                                                    {{ $t('success'===debugStatus?'FlowManager.debugSuccess':'FlowManager.debugFailed') }}
                                                                                                                                                  </a-tag>
                                                                                                                                                </template>
                                                                                                                                              </div>
                                                                                                                                              <template v-if="debugResponseText">
                                                                                                                                                <pre class="debug-json-output">
                                                                                                                                                  {{ debugResponseText }}</pre>
                                                                                                                                                </template>
                                                                                                                                                <template v-else>
                                                                                                                                                  <a-empty :description="$t('FlowManager.noDebugResult')">
                                                                                                                                                  </a-empty>
                                                                                                                                                </template>
                                                                                                                                              </section>
                                                                                                                                            </div>
                                                                                                                                            <section class="debug-trace-panel">
                                                                                                                                              <div class="debug-panel-heading">
                                                                                                                                                <h3>
                                                                                                                                                  {{ $t('FlowManager.nodeTrace') }}</h3>
                                                                                                                                                  <template v-if="debugTraceGroups.length">
                                                                                                                                                    <a-tag>
                                                                                                                                                      {{ $t('FlowManager.traceCount',{count:debugTraceGroups.length}) }}
                                                                                                                                                    </a-tag>
                                                                                                                                                  </template>
                                                                                                                                                </div>
                                                                                                                                                <template v-if="debugTraceGroups.length">
                                                                                                                                                  <a-collapse accordion="">
                                                                                                                                                    <template v-for="(item, index) in debugTraceGroups">
                                                                                                                                                      <a-collapse-panel :key="''.concat(item.nodeId,'-').concat(index)">
                                                                                                                                                        <template slot="header">
                                                                                                                                                          <span class="debug-trace-title">
                                                                                                                                                            <a-icon :class="debugTraceClass(item)" :type="debugTraceIcon(item)">
                                                                                                                                                            </a-icon>
                                                                                                                                                            <strong>
                                                                                                                                                              {{ debugNodeName(item.nodeId) }}</strong>
                                                                                                                                                              <code>
                                                                                                                                                                {{ debugNodeType(item.nodeId) }}</code>
                                                                                                                                                                <template v-if="item.relation">
                                                                                                                                                                  <a-tag :color="debugRelationColor(item.relation,item.error)">
                                                                                                                                                                    {{ relationText(item.relation,item.nodeId) }}</a-tag>
                                                                                                                                                                  </template>
                                                                                                                                                                  <template v-if="null!==debugDuration(item)">
                                                                                                                                                                    <small>
                                                                                                                                                                      {{ debugDuration(item) }} ms</small>
                                                                                                                                                                    </template>
                                                                                                                                                                  </span>
                                                                                                                                                                </template>
                                                                                                                                                                <div class="debug-event-detail">
                                                                                                                                                                  <div>
                                                                                                                                                                    <strong>
                                                                                                                                                                      {{ $t('FlowManager.nodeInput') }}</strong>
                                                                                                                                                                      <pre>
                                                                                                                                                                        {{ formatDebugPayload(item.input&&item.input.messageData) }}</pre>
                                                                                                                                                                      </div>
                                                                                                                                                                      <div>
                                                                                                                                                                        <strong>
                                                                                                                                                                          {{ $t('FlowManager.nodeOutput') }}</strong>
                                                                                                                                                                          <pre>
                                                                                                                                                                            {{ formatDebugPayload(item.output&&item.output.messageData) }}
                                                                                                                                                                          </pre>
                                                                                                                                                                        </div>
                                                                                                                                                                        <div>
                                                                                                                                                                          <strong>
                                                                                                                                                                            {{ $t('FlowManager.nodeMetadata') }}</strong>
                                                                                                                                                                            <pre>
                                                                                                                                                                              {{ formatDebugValue((item.output||item.input||{}).metadata||{}) }}
                                                                                                                                                                            </pre>
                                                                                                                                                                          </div>
                                                                                                                                                                          <template v-if="item.error">
                                                                                                                                                                            <a-alert :message="item.error" type="error" show-icon="">
                                                                                                                                                                            </a-alert>
                                                                                                                                                                          </template>
                                                                                                                                                                        </div>
                                                                                                                                                                      </a-collapse-panel>
                                                                                                                                                                    </template>
                                                                                                                                                                  </a-collapse>
                                                                                                                                                                </template>
                                                                                                                                                                <template v-else>
                                                                                                                                                                  <a-empty :description="$t('FlowManager.noNodeTrace')">
                                                                                                                                                                  </a-empty>
                                                                                                                                                                </template>
                                                                                                                                                              </section>
                                                                                                                                                            </div>
                                                                                                                                                          </a-drawer>
                                                                                                                                                          <a-modal :title="$t('FlowManager.edit')" :visible="quickEditVisible" :confirm-loading="quickEditing" @cancel="(event) => { quickEditVisible=false; }" @ok="saveQuickEdit">
                                                                                                                                                            <a-form layout="vertical">
                                                                                                                                                              <a-form-item :label="$t('FlowManager.flowName')">
                                                                                                                                                                <a-input v-model="quickEditForm.Name">
                                                                                                                                                                </a-input>
                                                                                                                                                              </a-form-item>
                                                                                                                                                              <a-form-item :label="$t('FlowManager.description')">
                                                                                                                                                                <a-textarea :rows="3" v-model="quickEditForm.Description">
                                                                                                                                                                </a-textarea>
                                                                                                                                                              </a-form-item>
                                                                                                                                                            </a-form>
                                                                                                                                                          </a-modal>
                                                                                                                                                          <a-modal :title="deviceDataPointPlaceholder" :visible="devicePointVisible" :mask-closable="false" @cancel="(event) => { devicePointVisible=false; }" @ok="confirmDevicePoint">
                                                                                                                                                            <a-spin :spinning="deviceCatalogLoading">
                                                                                                                                                              <a-form layout="vertical">
                                                                                                                                                                <a-form-item :label="$t('FlowManager.chooseDevice')" required="">
                                                                                                                                                                  <a-tree-select style="width: 100%" :tree-data="outputDeviceTree" :replace-fields="{value:'key',title:'text',children:'children'}" tree-default-expand-all="" show-search="" tree-node-filter-prop="title" :placeholder="$t('FlowManager.chooseDevice')" v-model="devicePointForm.deviceUuid" @change="selectOutputDevice">
                                                                                                                                                                  </a-tree-select>
                                                                                                                                                                </a-form-item>
                                                                                                                                                                <template v-if="!(deviceOnlyBindingNode)">
                                                                                                                                                                  <a-form-item :label="deviceDataMultiSelect?$t('FlowManager.chooseDataPoints'):$t('FlowManager.chooseDataPoint')" required="">
                                                                                                                                                                    <a-select style="width: 100%" :value="deviceDataMultiSelect?devicePointForm.dataUuids:devicePointForm.dataUuid" :mode="deviceDataMultiSelect?'multiple':'default'" show-search="" option-filter-prop="children" :disabled="!devicePointForm.deviceUuid" :placeholder="devicePointForm.deviceUuid?deviceDataMultiSelect?$t('FlowManager.chooseDataPoints'):$t('FlowManager.chooseDataPoint'):$t('FlowManager.selectDeviceFirst')" @change="selectOutputPoint">
                                                                                                                                                                      <template v-for="item in outputDataPoints">
                                                                                                                                                                        <a-select-option :value="item.dataUuid" :key="item.dataUuid">
                                                                                                                                                                          {{ dataPointName(item.name) }}</a-select-option>
                                                                                                                                                                        </template>
                                                                                                                                                                      </a-select>
                                                                                                                                                                    </a-form-item>
                                                                                                                                                                  </template>
                                                                                                                                                                </a-form>
                                                                                                                                                              </a-spin>
                                                                                                                                                            </a-modal>
                                                                                                                                                            <a-modal :title="endpointRouterEditing?$t('FlowManager.editRoute'):$t('FlowManager.addRoute')" :visible="endpointRouterVisible" :mask-closable="false" @cancel="(event) => { endpointRouterVisible=false; }" @ok="saveEndpointRouter">
                                                                                                                                                              <a-form layout="vertical">
                                                                                                                                                                <a-form-item :label="endpointRoutePathLabel" required="">
                                                                                                                                                                  <a-input v-model="endpointRouterForm.from.path">
                                                                                                                                                                  </a-input>
                                                                                                                                                                </a-form-item>
                                                                                                                                                                <template v-if="'endpoint/http'===nodeForm.type">
                                                                                                                                                                  <a-form-item :label="$t('FlowManager.endpointMethod')">
                                                                                                                                                                    <a-select style="width: 100%" v-model="endpointRouterForm.params[0]">
                                                                                                                                                                      <template v-for="item in endpointHttpMethods">
                                                                                                                                                                        <a-select-option :value="item" :key="item">
                                                                                                                                                                          {{ item }}</a-select-option>
                                                                                                                                                                        </template>
                                                                                                                                                                      </a-select>
                                                                                                                                                                    </a-form-item>
                                                                                                                                                                  </template>
                                                                                                                                                                  <template v-if="endpointRouterShowProcessors('from')">
                                                                                                                                                                    <a-form-item :label="$t('FlowManager.endpointFromProcessors')">
                                                                                                                                                                      <a-select style="width: 100%" mode="tags" v-model="endpointRouterForm.from.processors">
                                                                                                                                                                        <template v-for="item in endpointProcessorOptions('inProcessors')">
                                                                                                                                                                          <a-select-option :value="item" :key="item">
                                                                                                                                                                            {{ item }}</a-select-option>
                                                                                                                                                                          </template>
                                                                                                                                                                        </a-select>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                    </template>
                                                                                                                                                                    <template v-if="endpointRouterShowProcessors('to')">
                                                                                                                                                                      <a-form-item :label="$t('FlowManager.endpointToProcessors')">
                                                                                                                                                                        <a-select style="width: 100%" mode="tags" v-model="endpointRouterForm.to.processors">
                                                                                                                                                                          <template v-for="item in endpointProcessorOptions('outProcessors')">
                                                                                                                                                                            <a-select-option :value="item" :key="item">
                                                                                                                                                                              {{ item }}</a-select-option>
                                                                                                                                                                            </template>
                                                                                                                                                                          </a-select>
                                                                                                                                                                        </a-form-item>
                                                                                                                                                                      </template>
                                                                                                                                                                      <template v-if="'endpoint/http'===nodeForm.type">
                                                                                                                                                                        <a-form-item :label="$t('FlowManager.endpointWait')">
                                                                                                                                                                          <a-switch v-model="endpointRouterForm.to.wait">
                                                                                                                                                                          </a-switch>
                                                                                                                                                                        </a-form-item>
                                                                                                                                                                      </template>
                                                                                                                                                                      <template v-if="'endpoint/schedule'===nodeForm.type">
                                                                                                                                                                        <a-form-item :label="$t('FlowManager.endpointScheduleMessage')">
                                                                                                                                                                          <a-textarea :rows="3" v-model="endpointRouterForm.params[0]">
                                                                                                                                                                          </a-textarea>
                                                                                                                                                                        </a-form-item>
                                                                                                                                                                        <a-form-item :label="$t('FlowManager.endpointScheduleType')">
                                                                                                                                                                          <a-select style="width: 100%" v-model="endpointRouterForm.params[1]">
                                                                                                                                                                            <a-select-option value="JSON">
                                                                                                                                                                              JSON</a-select-option>
                                                                                                                                                                              <a-select-option value="TEXT">
                                                                                                                                                                                TEXT</a-select-option>
                                                                                                                                                                              </a-select>
                                                                                                                                                                            </a-form-item>
                                                                                                                                                                          </template>
                                                                                                                                                                          <template v-if="'endpoint/mcpServer'===nodeForm.type">
                                                                                                                                                                            <a-form-item :label="$t('FlowManager.endpointMcpDescription')" required="">
                                                                                                                                                                              <a-textarea :rows="3" v-model="endpointRouterForm.params[0]">
                                                                                                                                                                              </a-textarea>
                                                                                                                                                                            </a-form-item>
                                                                                                                                                                            <a-form-item :label="$t('FlowManager.endpointMcpSchema')">
                                                                                                                                                                              <a-textarea class="code-editor" :rows="8" v-model="endpointRouterForm.params[1]">
                                                                                                                                                                              </a-textarea>
                                                                                                                                                                            </a-form-item>
                                                                                                                                                                          </template>
                                                                                                                                                                        </a-form>
                                                                                                                                                                      </a-modal>
                                                                                                                                                                    </div>
</template>

<script>import createForOfIteratorHelper from "@babel/runtime/helpers/esm/createForOfIteratorHelper";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
import * as x6 from "@antv/x6";
import * as flowApi from "@/api/services/flowApi.js";
import * as monitorApi from "@/api/services/monitorApi.js";
import * as alarmApi from "@/api/services/alarmApi.js";
import * as endpointI18nMessages from "@/utils/modules/endpointI18nMessages.js";
import * as endpointLabels from "@/utils/modules/endpointLabels.js";
import objectSpread from "@babel/runtime/helpers/esm/objectSpread2";
import slicedToArray from "@babel/runtime/helpers/esm/slicedToArray";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
export default {
  name: "FlowManager",
  components: {
    FlowFieldEditor: componentNormalizer.normalizeComponent({}, function () {
      var componentInstance = this,
        cValue = componentInstance._self._c;
      return cValue("div", {
        staticClass: "flow-field-editor",
        class: "editor-".concat(componentInstance.editorType)
      }, ["bool" === componentInstance.editorType ? cValue("a-switch", {
        attrs: {
          checked: Boolean(componentInstance.value),
          disabled: componentInstance.field.disabled
        },
        on: {
          change: componentInstance.emitValue
        }
      }) : "slider" === componentInstance.editorType ? cValue("div", {
        staticClass: "slider-editor"
      }, [cValue("a-slider", {
        attrs: {
          value: componentInstance.numberValue,
          min: componentInstance.component.min,
          max: componentInstance.component.max,
          step: componentInstance.component.step,
          disabled: componentInstance.field.disabled
        },
        on: {
          change: componentInstance.emitValue
        }
      }), false !== componentInstance.component.showInput ? cValue("a-input-number", {
        attrs: {
          value: componentInstance.numberValue,
          min: componentInstance.component.min,
          max: componentInstance.component.max,
          step: componentInstance.component.step,
          disabled: componentInstance.field.disabled
        },
        on: {
          change: componentInstance.emitValue
        }
      }) : componentInstance._e()], 1) : "number" === componentInstance.editorType ? cValue("a-input-number", {
        staticStyle: {
          width: "100%"
        },
        attrs: {
          value: componentInstance.numberValue,
          min: componentInstance.component.min,
          max: componentInstance.component.max,
          step: componentInstance.component.step,
          disabled: componentInstance.field.disabled
        },
        on: {
          change: componentInstance.emitValue
        }
      }) : "select" === componentInstance.editorType ? cValue("a-select", {
        staticStyle: {
          width: "100%"
        },
        attrs: {
          value: componentInstance.selectValue,
          mode: componentInstance.selectMode,
          "show-search": false !== componentInstance.component.filterable,
          "allow-clear": false !== componentInstance.component.clearable && !componentInstance.field.required,
          disabled: componentInstance.field.disabled,
          placeholder: componentInstance.component.placeholder || componentInstance.field.label,
          "option-filter-prop": "children"
        },
        on: {
          change: componentInstance.handleSelect
        }
      }, componentInstance._l(componentInstance.selectOptions, function (record) {
        return cValue("a-select-option", {
          key: String(record.value),
          attrs: {
            value: record.value
          }
        }, [componentInstance._v(" " + componentInstance._s(componentInstance.optionText(record)) + " ")]);
      }), 1) : "ruleChainSelector" === componentInstance.editorType ? cValue("a-select", {
        staticStyle: {
          width: "100%"
        },
        attrs: {
          value: componentInstance.value,
          "show-search": "",
          "allow-clear": "",
          "option-filter-prop": "children",
          disabled: componentInstance.field.disabled
        },
        on: {
          change: componentInstance.emitValue
        }
      }, componentInstance._l(componentInstance.ruleChainOptions, function (recordData) {
        return cValue("a-select-option", {
          key: recordData.value,
          attrs: {
            value: recordData.value
          }
        }, [componentInstance._v(" " + componentInstance._s(recordData.label) + " ")]);
      }), 1) : "textarea" === componentInstance.editorType || "code" === componentInstance.editorType || "json" === componentInstance.editorType ? cValue("a-textarea", {
        class: {
          "code-editor": "code" === componentInstance.editorType || "json" === componentInstance.editorType
        },
        attrs: {
          value: componentInstance.stringValue,
          rows: componentInstance.component.rows || ("code" === componentInstance.editorType || "json" === componentInstance.editorType ? 8 : 4),
          placeholder: componentInstance.component.placeholder,
          disabled: componentInstance.field.disabled
        },
        on: {
          change: function (event) {
            "json" === componentInstance.editorType || "json-editor" === componentInstance.component.type || "tools" === componentInstance.component.type || "subAgents" === componentInstance.component.type ? componentInstance.emitStructured(event.target.value) : componentInstance.emitValue(event.target.value);
          }
        }
      }) : "struct" === componentInstance.editorType ? cValue("div", {
        staticClass: "nested-editor"
      }, componentInstance._l(componentInstance.nestedFields, function (recordItem) {
        return cValue("div", {
          key: recordItem.name,
          staticClass: "nested-field"
        }, [cValue("label", [componentInstance._v(componentInstance._s(componentInstance.labelText(recordItem))), componentInstance.isRequired(recordItem) ? cValue("span", {
          staticClass: "required"
        }, [componentInstance._v(" *")]) : componentInstance._e()]), cValue("flow-field-editor", {
          attrs: {
            field: recordItem,
            value: componentInstance.objectValue[recordItem.name],
            labeler: componentInstance.labeler,
            "option-labeler": componentInstance.optionLabeler,
            "rule-chain-options": componentInstance.ruleChainOptions,
            "node-options": componentInstance.nodeOptions,
            "tool-options": componentInstance.toolOptions
          },
          on: {
            input: function (itemValue) {
              return componentInstance.setObjectField(recordItem.name, itemValue);
            }
          }
        }), componentInstance.descText(recordItem) ? cValue("small", [componentInstance._v(componentInstance._s(componentInstance.descText(recordItem)))]) : componentInstance._e()], 1);
      }), 0) : "tools" === componentInstance.editorType ? cValue("div", {
        staticClass: "tools-editor"
      }, [componentInstance._l(componentInstance.toolsValue, function (recordInfo, itemIndex) {
        return cValue("div", {
          key: itemIndex,
          staticClass: "tool-row-card"
        }, [cValue("div", {
          staticClass: "tool-row-head"
        }, [cValue("a-select", {
          staticStyle: {
            width: "110px"
          },
          attrs: {
            value: recordInfo.type || "builtin"
          },
          on: {
            change: function (currentValue) {
              return componentInstance.setTool(itemIndex, "type", currentValue);
            }
          }
        }, [cValue("a-select-option", {
          attrs: {
            value: "builtin"
          }
        }, [componentInstance._v(componentInstance._s(componentInstance.$t("FlowManager.toolBuiltin")))]), cValue("a-select-option", {
          attrs: {
            value: "rulechain"
          }
        }, [componentInstance._v(componentInstance._s(componentInstance.$t("FlowManager.toolRuleChain")))])], 1), "builtin" === (recordInfo.type || "builtin") ? cValue("a-select", {
          staticStyle: {
            flex: "1"
          },
          attrs: {
            value: recordInfo.name,
            "show-search": "",
            "allow-clear": "",
            "option-filter-prop": "children"
          },
          on: {
            change: function (entryValue) {
              return componentInstance.setBuiltinTool(itemIndex, entryValue);
            }
          }
        }, componentInstance._l(componentInstance.toolOptions, function (dataValue) {
          return cValue("a-select-option", {
            key: componentInstance.toolOptionValue(dataValue),
            attrs: {
              value: componentInstance.toolOptionValue(dataValue)
            }
          }, [componentInstance._v(componentInstance._s(componentInstance.toolOptionLabel(dataValue)))]);
        }), 1) : cValue("a-select", {
          staticStyle: {
            flex: "1"
          },
          attrs: {
            value: recordInfo.targetId,
            "show-search": "",
            "allow-clear": "",
            "option-filter-prop": "children"
          },
          on: {
            change: function (optionValue) {
              return componentInstance.setRuleChainToolTarget(itemIndex, optionValue);
            }
          }
        }, componentInstance._l(componentInstance.ruleChainOptions, function (recordEntry) {
          return cValue("a-select-option", {
            key: recordEntry.value,
            attrs: {
              value: recordEntry.value
            }
          }, [componentInstance._v(componentInstance._s(recordEntry.label))]);
        }), 1), cValue("a-button", {
          attrs: {
            icon: "delete"
          },
          on: {
            click: function (resultValue) {
              return componentInstance.removeTool(itemIndex);
            }
          }
        })], 1), cValue("div", {
          staticClass: "tool-detail-fields"
        }, [cValue("label", [componentInstance._v(componentInstance._s(componentInstance.$t("FlowManager.toolName")))]), cValue("a-input", {
          attrs: {
            value: recordInfo.name,
            disabled: "builtin" === (recordInfo.type || "builtin")
          },
          on: {
            change: function (eventInfo) {
              return componentInstance.setTool(itemIndex, "name", eventInfo.target.value);
            }
          }
        }), cValue("label", [componentInstance._v(componentInstance._s(componentInstance.$t("FlowManager.description")))]), cValue("a-textarea", {
          attrs: {
            value: recordInfo.description,
            rows: 2
          },
          on: {
            change: function (eventData) {
              return componentInstance.setTool(itemIndex, "description", eventData.target.value);
            }
          }
        }), "builtin" !== (recordInfo.type || "builtin") ? [cValue("label", [componentInstance._v(componentInstance._s(componentInstance.$t("FlowManager.toolParameters")))]), cValue("a-textarea", {
          staticClass: "code-editor",
          attrs: {
            value: recordInfo.parameters || "{}",
            rows: 5
          },
          on: {
            change: function (eventObject) {
              return componentInstance.setTool(itemIndex, "parameters", eventObject.target.value);
            }
          }
        })] : componentInstance._e(), componentInstance.toolFields(recordInfo).length ? [cValue("label", [componentInstance._v(componentInstance._s(componentInstance.$t("FlowManager.toolConfiguration")))]), cValue("div", {
          staticClass: "nested-editor"
        }, componentInstance._l(componentInstance.toolFields(recordInfo), function (entityRecord) {
          return cValue("div", {
            key: entityRecord.name,
            staticClass: "nested-field"
          }, [cValue("label", [componentInstance._v(componentInstance._s(componentInstance.labelText(entityRecord))), componentInstance.isRequired(entityRecord) ? cValue("span", {
            staticClass: "required"
          }, [componentInstance._v(" *")]) : componentInstance._e()]), cValue("flow-field-editor", {
            attrs: {
              field: entityRecord,
              value: (recordInfo.config || {})[entityRecord.name],
              labeler: componentInstance.labeler,
              "option-labeler": componentInstance.optionLabeler,
              "rule-chain-options": componentInstance.ruleChainOptions,
              "node-options": componentInstance.nodeOptions,
              "tool-options": componentInstance.toolOptions
            },
            on: {
              input: function (rowValue) {
                return componentInstance.setToolConfigField(itemIndex, entityRecord.name, rowValue);
              }
            }
          }), componentInstance.descText(entityRecord) ? cValue("small", [componentInstance._v(componentInstance._s(componentInstance.descText(entityRecord)))]) : componentInstance._e()], 1);
        }), 0)] : componentInstance._e()], 2)]);
      }), cValue("a-button", {
        attrs: {
          block: "",
          icon: "plus"
        },
        on: {
          click: componentInstance.addTool
        }
      }, [componentInstance._v(componentInstance._s(componentInstance.addText))])], 2) : "table" === componentInstance.editorType ? cValue("div", {
        staticClass: "table-editor"
      }, [componentInstance._l(componentInstance.arrayValue, function (payloadValue, itemIndex2) {
        return cValue("div", {
          key: itemIndex2,
          staticClass: "table-row-card"
        }, [cValue("div", {
          staticClass: "table-row-head"
        }, [cValue("span", [componentInstance._v(componentInstance._s(itemIndex2 + 1))]), cValue("a-button", {
          staticClass: "remove-row",
          attrs: {
            type: "link",
            icon: "delete"
          },
          on: {
            click: function (valueA) {
              return componentInstance.removeArrayRow(itemIndex2);
            }
          }
        })], 1), componentInstance._l(componentInstance.tableFields, function (optionRecord) {
          return cValue("div", {
            key: optionRecord.name,
            staticClass: "nested-field"
          }, [cValue("label", [componentInstance._v(componentInstance._s(componentInstance.labelText(optionRecord))), componentInstance.isRequired(optionRecord) ? cValue("span", {
            staticClass: "required"
          }, [componentInstance._v(" *")]) : componentInstance._e()]), cValue("flow-field-editor", {
            attrs: {
              field: optionRecord,
              value: payloadValue && payloadValue[optionRecord.name],
              labeler: componentInstance.labeler,
              "option-labeler": componentInstance.optionLabeler,
              "rule-chain-options": componentInstance.ruleChainOptions,
              "node-options": componentInstance.nodeOptions,
              "tool-options": componentInstance.toolOptions
            },
            on: {
              input: function (valueB) {
                return componentInstance.setTableCell(itemIndex2, optionRecord.name, valueB);
              }
            }
          }), componentInstance.descText(optionRecord) ? cValue("small", [componentInstance._v(componentInstance._s(componentInstance.descText(optionRecord)))]) : componentInstance._e()], 1);
        })], 2);
      }), cValue("a-button", {
        attrs: {
          block: "",
          icon: "plus"
        },
        on: {
          click: componentInstance.addArrayRow
        }
      }, [componentInstance._v(componentInstance._s(componentInstance.addText))])], 2) : "array" === componentInstance.editorType ? cValue("a-select", {
        staticStyle: {
          width: "100%"
        },
        attrs: {
          value: componentInstance.arrayValue,
          mode: "tags",
          disabled: componentInstance.field.disabled
        },
        on: {
          change: componentInstance.emitValue
        }
      }) : "map" === componentInstance.editorType ? cValue("div", {
        staticClass: "map-editor"
      }, [componentInstance._l(componentInstance.mapEntries, function (currentRecord, itemIndex3) {
        return cValue("div", {
          key: "".concat(currentRecord.key, "-").concat(itemIndex3),
          staticClass: "map-row"
        }, [cValue("a-input", {
          attrs: {
            value: currentRecord.key,
            placeholder: componentInstance.mapKeyText
          },
          on: {
            change: function (eventTarget) {
              return componentInstance.setMapEntry(itemIndex3, "key", eventTarget.target.value);
            }
          }
        }), cValue("a-input", {
          attrs: {
            value: currentRecord.value,
            placeholder: componentInstance.mapValueText
          },
          on: {
            change: function (nodeEvent) {
              return componentInstance.setMapEntry(itemIndex3, "value", nodeEvent.target.value);
            }
          }
        }), cValue("a-button", {
          attrs: {
            icon: "delete"
          },
          on: {
            click: function (valueC) {
              return componentInstance.removeMapEntry(itemIndex3);
            }
          }
        })], 1);
      }), cValue("a-button", {
        attrs: {
          block: "",
          icon: "plus"
        },
        on: {
          click: componentInstance.addMapEntry
        }
      }, [componentInstance._v(componentInstance._s(componentInstance.addText))])], 2) : cValue("a-input", {
        attrs: {
          value: componentInstance.stringValue,
          type: componentInstance.isPassword ? "password" : "text",
          placeholder: componentInstance.component.placeholder,
          disabled: componentInstance.field.disabled
        },
        on: {
          change: function (eventA) {
            return componentInstance.emitValue(eventA.target.value);
          }
        }
      })], 1);
    }, [], false, null, "a08f70ee", null).exports
  },
  data: function () {
    return {
      graph: null,
      flows: [],
      components: [],
      current: null,
      selectedNode: null,
      selectedEdge: null,
      draggingComponent: null,
      editorVisible: this.$route && "FlowDesigner" === this.$route.name,
      nodeForm: {},
      loading: false,
      saving: false,
      paletteSearch: "",
      paletteCollapsed: false,
      selectedCategory: "ism",
      flowDrawer: false,
      propertiesVisible: false,
      debugVisible: false,
      debugging: false,
      debugStatus: "",
      debugEvents: [],
      debugResponse: null,
      debugTrace: "debug-".concat(Date.now()),
      debugInputLoading: false,
      debugInputs: [],
      debugInputKey: "",
      debugPlaybackSteps: [],
      debugPlaybackIndex: -1,
      debugPlaybackState: "idle",
      debugPlaybackTimer: null,
      debugPlaybackActiveEdges: [],
      nodeActionStyle: {
        visibility: "hidden"
      },
      nodeExecuting: false,
      nodeExecutionMode: "",
      quickEditVisible: false,
      quickEditing: false,
      quickEditForm: {},
      endpointRouterVisible: false,
      endpointRouterEditing: false,
      endpointRouterIndex: -1,
      endpointRouterForm: {
        id: "",
        params: [],
        from: {
          path: "",
          configuration: {},
          processors: []
        },
        to: {
          path: "",
          configuration: {},
          processors: [],
          wait: false
        }
      },
      devicePointVisible: false,
      deviceCatalogLoading: false,
      outputDeviceTree: [],
      outputDataPoints: [],
      devicePointForm: {
        deviceUuid: "",
        dataUuid: "",
        dataUuids: [],
        deviceName: "",
        dataName: "",
        unit: "",
        dataPoints: []
      }
    };
  },
  computed: {
    standaloneDesigner: function () {
      return this.$route && "FlowDesigner" === this.$route.name;
    },
    debugDrawerWidth: function () {
      return "undefined" != typeof window && window.innerWidth < 1100 ? "96%" : 920;
    },
    debugPlaybackLabel: function () {
      var memberValue = this.debugPlaybackSteps[this.debugPlaybackIndex];
      if (!memberValue) return this.$t("FlowManager.playbackReady");
      var debugNodeNameValue = this.debugNodeName(memberValue.nodeId);
      return "completed" === this.debugPlaybackState ? this.$t("FlowManager.playbackCompleted") : "route" === memberValue.type && memberValue.relation ? "".concat(debugNodeNameValue, " · ").concat(this.relationText(memberValue.relation, memberValue.nodeId)) : this.$t("FlowManager.playbackAtNode", {
        node: debugNodeNameValue
      });
    },
    debugResponseText: function () {
      return this.debugResponse ? this.formatDebugValue(this.debugResponse) : "";
    },
    debugSelectedInput: function () {
      var componentInstance2 = this;
      return this.debugInputs.find(function (item) {
        return item.key === componentInstance2.debugInputKey;
      }) || null;
    },
    debugSelectedPayload: function () {
      var debugSelectedInputValue = this.debugSelectedInput;
      return debugSelectedInputValue && debugSelectedInputValue.available ? debugSelectedInputValue.eventPayload ? debugSelectedInputValue.eventPayload : {
        deviceUuid: debugSelectedInputValue.deviceUuid,
        deviceName: debugSelectedInputValue.deviceName || "",
        dataUuid: debugSelectedInputValue.dataUuid,
        dataName: debugSelectedInputValue.dataName || "",
        value: debugSelectedInputValue.value
      } : null;
    },
    debugSelectedPreview: function () {
      var debugSelectedInputValue2 = this.debugSelectedInput;
      return debugSelectedInputValue2 ? ["historyData", "historyAlarm"].includes(debugSelectedInputValue2.sourceType) ? {
        sourceNodeId: debugSelectedInputValue2.nodeId,
        configuration: debugSelectedInputValue2.queryConfiguration
      } : this.debugSelectedPayload : null;
    },
    debugTraceGroups: function () {
      var itemList = [];
      return (this.debugEvents || []).forEach(function (item2) {
        var normalizedText = String(item2.flowType || "").toUpperCase();
        if ("IN" !== normalizedText) {
          for (var literalValue = null, computedValue = itemList.length - 1; computedValue >= 0; computedValue -= 1) if (itemList[computedValue].nodeId === item2.nodeId && !itemList[computedValue].output) {
            literalValue = itemList[computedValue];
            break;
          }
          literalValue || (literalValue = {
            nodeId: item2.nodeId,
            input: null,
            output: null,
            logs: [],
            relation: "",
            error: ""
          }, itemList.push(literalValue));
          "OUT" === normalizedText ? (literalValue.output = item2, literalValue.relation = item2.relation || "") : literalValue.logs.push(item2);
          item2.error && (literalValue.error = item2.error);
        } else itemList.push({
          nodeId: item2.nodeId,
          input: item2,
          output: null,
          logs: [],
          relation: "",
          error: item2.error || ""
        });
      }), itemList;
    },
    deviceDataBindingNode: function () {
      return ["ism/deviceInput", "ism/deviceOutput", "ism/realtimeAlarm", "ism/historyData", "ism/historyAlarm", "ism/writeAndConfirm", "ism/deviceStatusInput", "ism/staleDetector", "ism/derivedDataOutput", "ism/alarmAction", "ism/historyStats"].includes(this.nodeForm.type);
    },
    deviceDataMultiSelect: function () {
      return ["ism/deviceInput", "ism/realtimeAlarm", "ism/historyData", "ism/historyAlarm", "ism/staleDetector", "ism/historyStats"].includes(this.nodeForm.type);
    },
    deviceOnlyBindingNode: function () {
      return "ism/deviceStatusInput" === this.nodeForm.type;
    },
    selectedNodeIsEndpoint: function () {
      return Boolean(this.selectedNode && "ec" === (this.selectedNode.getData() || {}).componentKind);
    },
    flowRuleChainOptions: function () {
      return (this.flows || []).map(function (item3) {
        var selectedValue = item3.AdditionalInfo || item3.additionalInfo || {},
          inputSchemaValue = selectedValue.inputSchema;
        return {
          value: item3.FlowUuid,
          label: item3.Name || item3.FlowUuid,
          description: item3.Description || selectedValue.description || "",
          parameters: "string" == typeof inputSchemaValue ? inputSchemaValue : inputSchemaValue ? JSON.stringify(inputSchemaValue, null, 2) : "{}"
        };
      });
    },
    flowNodeOptions: function () {
      var componentInstance3 = this;
      return this.graph ? this.graph.getNodes().filter(function (item4) {
        return !componentInstance3.selectedNode || item4.id !== componentInstance3.selectedNode.id;
      }).map(function (item5) {
        var selectedValue2 = item5.getData() || {};
        return {
          value: item5.id,
          label: selectedValue2.name || selectedValue2.type || item5.id
        };
      }) : [];
    },
    endpointRouterFields: function () {
      if (!this.selectedNodeIsEndpoint || !this.nodeForm.routerForm || this.nodeForm.routerForm.hide) return [];
      var routerFormValue = this.nodeForm.routerForm,
        itemList2 = [];
      return routerFormValue.from && routerFormValue.from.path && routerFormValue.from.path.name && itemList2.push(routerFormValue.from.path), itemList2;
    },
    nodePrimaryRefField: function () {
      return (this.nodeForm.fields || []).find(function (item6) {
        return item6 && "primary" === item6.ref;
      }) || null;
    },
    nodeRefMode: function () {
      var nodePrimaryRefFieldValue = this.nodePrimaryRefField,
        selectedValue3 = nodePrimaryRefFieldValue && this.nodeForm.configuration && this.nodeForm.configuration[nodePrimaryRefFieldValue.name];
      return selectedValue3 && String(selectedValue3).startsWith("ref://") ? "shared" : "custom";
    },
    sharedRefId: function () {
      var nodePrimaryRefFieldValue2 = this.nodePrimaryRefField,
        selectedValue4 = nodePrimaryRefFieldValue2 && this.nodeForm.configuration && this.nodeForm.configuration[nodePrimaryRefFieldValue2.name];
      return selectedValue4 && String(selectedValue4).startsWith("ref://") ? String(selectedValue4).slice(6) : "";
    },
    sharedRefOptions: function () {
      var nodePrimaryRefFieldValue3 = this.nodePrimaryRefField;
      if (!nodePrimaryRefFieldValue3) return [];
      if (Array.isArray(nodePrimaryRefFieldValue3.refCanvasEndpoints) && nodePrimaryRefFieldValue3.refCanvasEndpoints.length) return this.fieldNodeOptions(nodePrimaryRefFieldValue3);
      var selectedValue5 = nodePrimaryRefFieldValue3.component && nodePrimaryRefFieldValue3.component.options;
      return Array.isArray(selectedValue5) ? selectedValue5.map(function (item7) {
        return "object" === typeofValue(item7) ? item7 : {
          label: item7,
          value: item7
        };
      }) : [];
    },
    endpointRouterConfiguration: function () {
      var selectedValue6 = this.nodeForm.routers && this.nodeForm.routers[0] || {};
      return {
        path: selectedValue6.from && null != selectedValue6.from.path ? selectedValue6.from.path : "",
        params: Array.isArray(selectedValue6.params) ? selectedValue6.params : []
      };
    },
    endpointRouteVisible: function () {
      return Boolean(this.selectedNodeIsEndpoint && this.nodeForm.routerForm && !this.nodeForm.routerForm.hide);
    },
    endpointRoutePathLabel: function () {
      var selectedValue7 = this.nodeForm.routerForm && this.nodeForm.routerForm.from && this.nodeForm.routerForm.from.path;
      return this.fieldText(selectedValue7 || {
        name: "path",
        label: "Path"
      }, "label") || "Path";
    },
    endpointHttpMethods: function () {
      return ["POST", "GET", "DELETE", "PUT", "PATCH"];
    },
    endpointMethod: function () {
      return this.endpointRouterConfiguration.params[0] || "POST";
    },
    endpointFromProcessors: function () {
      var selectedValue8 = this.nodeForm.routers && this.nodeForm.routers[0];
      return selectedValue8 && selectedValue8.from && Array.isArray(selectedValue8.from.processors) ? selectedValue8.from.processors : [];
    },
    endpointToProcessors: function () {
      var selectedValue9 = this.nodeForm.routers && this.nodeForm.routers[0];
      return selectedValue9 && selectedValue9.to && Array.isArray(selectedValue9.to.processors) ? selectedValue9.to.processors : [];
    },
    endpointShowFromProcessors: function () {
      var selectedValue10 = this.nodeForm.routerForm && this.nodeForm.routerForm.from && this.nodeForm.routerForm.from.processors;
      return Boolean(this.endpointRouteVisible && (!selectedValue10 || true !== selectedValue10.hide));
    },
    endpointShowToProcessors: function () {
      var selectedValue11 = this.nodeForm.routerForm && this.nodeForm.routerForm.to && this.nodeForm.routerForm.to.processors;
      return Boolean(this.endpointRouteVisible && (!selectedValue11 || true !== selectedValue11.hide));
    },
    endpointWait: function () {
      var selectedValue12 = this.nodeForm.routers && this.nodeForm.routers[0];
      return Boolean(selectedValue12 && selectedValue12.to && selectedValue12.to.wait);
    },
    endpointScheduleMessage: function () {
      return this.endpointRouterConfiguration.params[0] || "";
    },
    endpointScheduleType: function () {
      return this.endpointRouterConfiguration.params[1] || "";
    },
    endpointMcpDescription: function () {
      var selectedValue13 = this.nodeForm.routers && this.nodeForm.routers[0];
      return selectedValue13 && (Array.isArray(selectedValue13.params) && selectedValue13.params[0] || selectedValue13.from && selectedValue13.from.desc || selectedValue13.from && selectedValue13.from.configuration && selectedValue13.from.configuration.description) || "";
    },
    endpointMcpInputSchema: function () {
      var selectedValue14 = this.nodeForm.routers && this.nodeForm.routers[0];
      return selectedValue14 && (Array.isArray(selectedValue14.params) && selectedValue14.params[1] || selectedValue14.from && selectedValue14.from.inputSchema) || "";
    },
    fieldLabeler: function () {
      var componentInstance4 = this;
      return function (valueD, valueE) {
        return componentInstance4.fieldText(valueD, valueE);
      };
    },
    fieldOptionLabeler: function () {
      var componentInstance5 = this;
      return function (valueF, valueG) {
        return componentInstance5.fieldOptionText(valueF, valueG);
      };
    },
    deviceDataPointFieldLabel: function () {
      var selectedValue15 = {
        "ism/deviceInput": "inputDataPoint",
        "ism/deviceOutput": "outputDataPoint",
        "ism/realtimeAlarm": "alarmDataPoint",
        "ism/historyData": "historyDataPoint",
        "ism/historyAlarm": "historyAlarmDataPoint",
        "ism/deviceStatusInput": "statusDevice",
        "ism/staleDetector": "staleDataPoint",
        "ism/historyStats": "historyStatsDataPoint"
      }[this.nodeForm.type] || "targetDataPoint";
      return this.$t("FlowManager.".concat(selectedValue15));
    },
    deviceDataPointHelp: function () {
      var selectedValue16 = {
        "ism/deviceInput": "inputDataPointHelp",
        "ism/deviceOutput": "outputDataPointHelp",
        "ism/realtimeAlarm": "alarmDataPointHelp",
        "ism/historyData": "historyDataPointHelp",
        "ism/historyAlarm": "historyAlarmDataPointHelp",
        "ism/deviceStatusInput": "statusDeviceHelp",
        "ism/staleDetector": "staleDataPointHelp",
        "ism/historyStats": "historyStatsDataPointHelp"
      }[this.nodeForm.type] || "targetDataPointHelp";
      return this.$t("FlowManager.".concat(selectedValue16));
    },
    deviceDataPointPlaceholder: function () {
      var selectedValue17 = {
        "ism/deviceInput": "selectInputDataPoint",
        "ism/deviceOutput": "selectOutputDataPoint",
        "ism/realtimeAlarm": "selectAlarmDataPoint",
        "ism/historyData": "selectHistoryDataPoint",
        "ism/historyAlarm": "selectHistoryAlarmDataPoint",
        "ism/deviceStatusInput": "selectStatusDevice",
        "ism/staleDetector": "selectStaleDataPoint",
        "ism/historyStats": "selectHistoryStatsDataPoint"
      }[this.nodeForm.type] || "selectTargetDataPoint";
      return this.$t("FlowManager.".concat(selectedValue17));
    },
    visibleNodeFields: function () {
      var componentInstance6 = this,
        derivedList = (this.nodeForm.fields || []).filter(function (item8) {
          return !item8.hide && componentInstance6.isFieldVisible(item8) && (!componentInstance6.isPrimaryRefField(item8) || "custom" === componentInstance6.nodeRefMode);
        });
      return this.deviceDataBindingNode ? derivedList.filter(function (item9) {
        return !["deviceUuid", "dataUuid", "dataUuids"].includes(item9.name);
      }) : derivedList;
    },
    deviceDataPointDisplay: function () {
      var componentInstance7 = this;
      if (!this.deviceDataBindingNode) return "";
      var selectedValue18 = this.nodeForm.additionalInfo || {},
        selectedValue19 = selectedValue18.deviceDataBinding || selectedValue18.deviceOutputBinding || {},
        selectedValue20 = Array.isArray(selectedValue19.dataPoints) ? selectedValue19.dataPoints : [];
      if (selectedValue19.deviceName && selectedValue20.length) return "".concat(selectedValue19.deviceName, " / ").concat(selectedValue20.map(function (item10) {
        return componentInstance7.dataPointName(item10.dataName);
      }).filter(Boolean).join("、"));
      if (selectedValue19.deviceName && selectedValue19.dataName) return "".concat(selectedValue19.deviceName, " / ").concat(this.dataPointName(selectedValue19.dataName));
      var selectedValue21 = this.nodeForm.configuration || {};
      return this.deviceOnlyBindingNode && selectedValue21.deviceUuid ? selectedValue19.deviceName || this.$t("FlowManager.selectedDevice") : selectedValue21.deviceUuid && Array.isArray(selectedValue21.dataUuids) && selectedValue21.dataUuids.length ? this.$t("FlowManager.selectedDataPoints", {
        count: selectedValue21.dataUuids.length
      }) : selectedValue21.deviceUuid && selectedValue21.dataUuid ? this.$t("FlowManager.selectedDataPoint") : "";
    },
    flowColumns: function () {
      return [{
        title: this.$t("FlowManager.flowName"),
        dataIndex: "Name",
        width: 220
      }, {
        title: this.$t("FlowManager.description"),
        dataIndex: "Description",
        width: 240
      }, {
        title: this.$t("FlowManager.version"),
        dataIndex: "Version",
        width: 100
      }, {
        title: this.$t("FlowManager.status"),
        dataIndex: "Status",
        width: 120,
        scopedSlots: {
          customRender: "status"
        }
      }, {
        title: this.$t("FlowManager.updatedAt"),
        dataIndex: "UpdatedAt",
        width: 190,
        scopedSlots: {
          customRender: "updatedAt"
        }
      }, {
        title: this.$t("tableCommon.operation"),
        width: 250,
        scopedSlots: {
          customRender: "operation"
        }
      }];
    },
    catalogCategories: function () {
      var componentInstance8 = this,
        resultRecord = {};
      this.components.forEach(function (item11) {
        var componentCategoryValue = componentInstance8.componentCategory(item11);
        resultRecord[componentCategoryValue] = (resultRecord[componentCategoryValue] || 0) + 1;
      });
      var itemList3 = ["ism", "endpoint", "common", "filter", "transform", "flow", "action", "external", "ai", "ci", "iot", "stats", "storage", "file", "knowledge", "other"];
      return Object.keys(resultRecord).sort(function (leftItem, leftItem2) {
        var indexOfValue = itemList3.indexOf(leftItem),
          indexOfValue2 = itemList3.indexOf(leftItem2);
        return (indexOfValue < 0 ? itemList3.length : indexOfValue) - (indexOfValue2 < 0 ? itemList3.length : indexOfValue2);
      }).map(function (item12) {
        return {
          category: item12,
          count: resultRecord[item12]
        };
      });
    },
    activeCatalogCategory: function () {
      return this.selectedCategory || this.catalogCategories[0] && this.catalogCategories[0].category || "other";
    },
    activeCatalogTitle: function () {
      return this.paletteSearch.trim() ? this.$t("FlowManager.searchComponents") : this.categoryLabel(this.activeCatalogCategory);
    },
    visibleComponents: function () {
      var componentInstance9 = this,
        normalizedText2 = this.paletteSearch.trim().toLowerCase();
      return this.components.filter(function (item13) {
        return !(!normalizedText2 && componentInstance9.componentCategory(item13) !== componentInstance9.activeCatalogCategory) && (!normalizedText2 || "".concat(componentInstance9.componentLabel(item13), " ").concat(item13.type, " ").concat(item13.category, " ").concat(item13.sourceCategory).toLowerCase().includes(normalizedText2));
      }).sort(function (leftItem3, leftItem4) {
        return componentInstance9.componentLabel(leftItem3).localeCompare(componentInstance9.componentLabel(leftItem4));
      });
    },
    edgeRelation: function () {
      return this.selectedEdge ? (this.selectedEdge.getData() || {}).relation || "Success" : "";
    },
    edgeRelations: function () {
      var componentInstance10 = this;
      if (!this.selectedEdge) return [];
      var getCellByIdValue = this.graph.getCellById(this.selectedEdge.getSourceCellId()),
        selectedValue22 = getCellByIdValue && (getCellByIdValue.getData() || {});
      if (selectedValue22 && "ec" === selectedValue22.componentKind) {
        var valueSet = new Set(this.graph.getEdges().filter(function (item14) {
            return item14 !== componentInstance10.selectedEdge && item14.getSourceCellId() === getCellByIdValue.id;
          }).map(function (item15) {
            return (item15.getData() || {}).routerId;
          }).filter(Boolean)),
          selectedValue23 = Array.isArray(selectedValue22.routers) ? selectedValue22.routers.map(function (item16) {
            return item16 && item16.id;
          }).filter(function (item17) {
            return item17 && !valueSet.has(item17);
          }) : [];
        return this.edgeRelation && !selectedValue23.includes(this.edgeRelation) && selectedValue23.push(this.edgeRelation), selectedValue23;
      }
      var selectedValue24 = selectedValue22 && selectedValue22.relationTypes,
        selectedValue25 = selectedValue24 && selectedValue24.length ? toConsumableArray(selectedValue24) : ["Success", "Failure"];
      return this.edgeRelation && !selectedValue25.includes(this.edgeRelation) && selectedValue25.push(this.edgeRelation), selectedValue25;
    },
    edgeRelationAllowCreate: function () {
      if (!this.selectedEdge || !this.graph) return false;
      var getCellByIdValue2 = this.graph.getCellById(this.selectedEdge.getSourceCellId()),
        selectedValue26 = getCellByIdValue2 && (getCellByIdValue2.getData() || {});
      return Boolean(selectedValue26 && (selectedValue26.relationTypeAllowCreate || !Array.isArray(selectedValue26.relationTypes) || !selectedValue26.relationTypes.length));
    }
  },
  watch: {
    "$i18n.locale": function () {
      var componentInstance11 = this;
      this.graph && this.graph.getEdges().forEach(function (item18) {
        var selectedValue27 = (item18.getData() || {}).relation || "Success";
        componentInstance11.updateEdgeLabel(item18, selectedValue27);
      });
    }
  },
  mounted: function () {
    var componentInstance12 = this;
    return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
      var localValue;
      return regeneratorRuntime.a().wrap(function (prevValue) {
        for (;;) switch (prevValue.prev = prevValue.next) {
          case 0:
            return window.addEventListener("keydown", componentInstance12.handleFlowKeydown), prevValue.next = 3, componentInstance12.loadComponents();
          case 3:
            if (!componentInstance12.standaloneDesigner) {
              prevValue.next = 12;
              break;
            }
            if ((localValue = componentInstance12.$route.params.flowUuid) && "new" !== localValue) {
              prevValue.next = 9;
              break;
            }
            componentInstance12.createNewFlow();
            prevValue.next = 11;
            break;
          case 9:
            return prevValue.next = 11, componentInstance12.loadFlow({
              FlowUuid: localValue
            });
          case 11:
            return prevValue.abrupt("return");
          case 12:
            return prevValue.next = 14, componentInstance12.refresh();
          case 14:
          case "end":
            return prevValue.stop();
        }
      }, resolveValue);
    }))();
  },
  beforeDestroy: function () {
    window.removeEventListener("keydown", this.handleFlowKeydown);
    this.stopDebugRealtimeListener();
    this.stopDebugPlaybackTimer();
    this.graph && this.graph.dispose();
  },
  methods: {
    clearGraphSelection: function () {
      (!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) && this.graph && this.graph.cleanSelection && this.graph.cleanSelection();
      this.selectedNode = null;
      this.selectedEdge = null;
      this.nodeActionStyle = {
        visibility: "hidden"
      };
    },
    getGraphSelectedCell: function (valueH) {
      if (!this.graph || !this.graph.getSelectedCells) return null;
      var getSelectedCellsValue = this.graph.getSelectedCells();
      return toConsumableArray(getSelectedCellsValue).reverse().find(function (item19) {
        return "node" === valueH ? item19 && item19.isNode && item19.isNode() : item19 && item19.isEdge && item19.isEdge();
      }) || null;
    },
    handleFlowKeydown: function (eventB) {
      if (this.editorVisible && "Delete" === eventB.key && !(this.debugVisible || this.devicePointVisible || this.quickEditVisible || this.endpointRouterVisible)) {
        var targetValue = eventB.target,
          selectedValue28 = targetValue && targetValue.tagName ? targetValue.tagName.toLowerCase() : "";
        ["input", "textarea", "select"].includes(selectedValue28) || targetValue && targetValue.isContentEditable || (this.getGraphSelectedCell("node") || this.selectedNode ? (eventB.preventDefault(), this.deleteSelected()) : (this.getGraphSelectedCell("edge") || this.selectedEdge) && (eventB.preventDefault(), this.deleteSelectedEdge()));
      }
    },
    initGraph: function () {
      var componentInstance13 = this;
      this.graph = new x6.Graph({
        container: this.$refs.graph,
        background: {
          color: "#f4f6f8"
        },
        grid: {
          visible: true,
          size: 16,
          args: {
            color: "#e1e6eb",
            thickness: 1
          }
        },
        autoResize: true,
        panning: true,
        mousewheel: {
          enabled: true,
          modifiers: ["ctrl", "meta"]
        },
        connecting: {
          allowBlank: false,
          allowLoop: false,
          snap: true,
          highlight: true,
          connector: "rounded",
          router: {
            name: "manhattan"
          },
          createEdge: function () {
            return new x6.Selection.Edge({
              attrs: {
                line: {
                  stroke: "#78909c",
                  strokeWidth: 2,
                  targetMarker: {
                    name: "block",
                    width: 8,
                    height: 6
                  }
                }
              }
            });
          }
        }
      });
      this.graph.use(new x6.Edge({
        enabled: true,
        multiple: false,
        rubberband: false,
        movable: true,
        showNodeSelectionBox: true,
        showEdgeSelectionBox: true
      }));
      this.graph.on("cell:selected", function (cellValue) {
        var cellValue2 = cellValue.cell;
        cellValue2 && cellValue2.isNode && cellValue2.isNode() ? componentInstance13.selectNode(cellValue2) : cellValue2 && cellValue2.isEdge && cellValue2.isEdge() && (componentInstance13.selectedNode = null, componentInstance13.selectedEdge = cellValue2, componentInstance13.propertiesVisible = true, componentInstance13.$nextTick(function () {
          return componentInstance13.updateNodeActionPosition();
        }));
      });
      this.graph.on("cell:unselected", function (cellValue3) {
        var cellValue4 = cellValue3.cell,
          selectedValue29 = cellValue4 && componentInstance13.selectedNode && cellValue4.id === componentInstance13.selectedNode.id,
          selectedValue30 = cellValue4 && componentInstance13.selectedEdge && cellValue4.id === componentInstance13.selectedEdge.id;
        (selectedValue29 || selectedValue30) && componentInstance13.clearGraphSelection(false);
      });
      this.graph.on("node:mousedown", function (nodeValue) {
        var nodeValue2 = nodeValue.node;
        componentInstance13.graph.resetSelection && componentInstance13.graph.resetSelection(nodeValue2);
        componentInstance13.selectedNode && componentInstance13.selectedNode.id === nodeValue2.id || componentInstance13.selectNode(nodeValue2);
      });
      this.graph.on("node:click", function (nodeValue3) {
        var nodeValue4 = nodeValue3.node;
        componentInstance13.selectedNode && componentInstance13.selectedNode.id === nodeValue4.id || componentInstance13.selectNode(nodeValue4);
      });
      this.graph.on("edge:click", function (edgeValue) {
        var edgeValue2 = edgeValue.edge;
        componentInstance13.selectedNode = null;
        componentInstance13.selectedEdge = edgeValue2;
        componentInstance13.propertiesVisible = true;
        componentInstance13.$nextTick(function () {
          return componentInstance13.updateNodeActionPosition();
        });
      });
      this.graph.on("blank:click", function () {
        return componentInstance13.clearGraphSelection();
      });
      this.graph.on("node:moved", function () {
        return componentInstance13.updateNodeActionPosition();
      });
      this.graph.on("node:change:position", function () {
        return componentInstance13.updateNodeActionPosition();
      });
      this.graph.on("node:removed", function (nodeValue5) {
        var nodeValue6 = nodeValue5.node;
        componentInstance13.selectedNode && componentInstance13.selectedNode.id === nodeValue6.id && componentInstance13.clearGraphSelection();
      });
      this.graph.on("scale", function () {
        return componentInstance13.updateNodeActionPosition();
      });
      this.graph.on("translate", function () {
        return componentInstance13.updateNodeActionPosition();
      });
      this.graph.on("edge:connected", function (edgeValue3) {
        var edgeValue4 = edgeValue3.edge,
          getCellByIdValue3 = componentInstance13.graph.getCellById(edgeValue4.getSourceCellId()),
          selectedValue31 = getCellByIdValue3 && (getCellByIdValue3.getData() || {});
        if (selectedValue31 && "ec" === selectedValue31.componentKind) componentInstance13.ensureEndpointEdgeRouter(edgeValue4);else {
          var selectedValue32 = selectedValue31 && selectedValue31.relationTypes;
          componentInstance13.updateEdgeLabel(edgeValue4, selectedValue32 && selectedValue32.length ? selectedValue32[0] : "Success");
        }
      });
    },
    loadComponents: function () {
      var componentInstance14 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2() {
        var localValue2;
        return regeneratorRuntime.a().wrap(function (prevValue2) {
          for (;;) switch (prevValue2.prev = prevValue2.next) {
            case 0:
              return prevValue2.prev = 0, prevValue2.next = 3, flowApi.flowComponents();
            case 3:
              localValue2 = prevValue2.sent;
              componentInstance14.components = Array.isArray(localValue2 && localValue2.data && localValue2.data.data) ? localValue2.data.data : [];
              componentInstance14.catalogCategories.some(function (item20) {
                return item20.category === componentInstance14.selectedCategory;
              }) || (componentInstance14.selectedCategory = componentInstance14.catalogCategories[0] && componentInstance14.catalogCategories[0].category || "other");
              prevValue2.next = 11;
              break;
            case 8:
              prevValue2.prev = 8;
              prevValue2.t0 = prevValue2.catch(0);
              componentInstance14.$message.error(componentInstance14.$t("FlowManager.componentsFailed"));
            case 11:
            case "end":
              return prevValue2.stop();
          }
        }, resolveValue2, null, [[0, 8]]);
      }))();
    },
    refresh: function () {
      var componentInstance15 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue3() {
        var localValue3;
        return regeneratorRuntime.a().wrap(function (prevValue3) {
          for (;;) switch (prevValue3.prev = prevValue3.next) {
            case 0:
              return componentInstance15.loading = true, prevValue3.prev = 1, prevValue3.next = 4, flowApi.flowList();
            case 4:
              localValue3 = prevValue3.sent;
              componentInstance15.flows = Array.isArray(localValue3 && localValue3.data && localValue3.data.data) ? localValue3.data.data : [];
            case 6:
              return prevValue3.prev = 6, componentInstance15.loading = false, prevValue3.finish(6);
            case 9:
            case "end":
              return prevValue3.stop();
          }
        }, resolveValue3, null, [[1,, 6, 9]]);
      }))();
    },
    showEditor: function (valueJ) {
      var componentInstance16 = this;
      this.editorVisible = true;
      this.$nextTick(function () {
        componentInstance16.graph || componentInstance16.initGraph();
        valueJ();
        componentInstance16.resizeGraph();
      });
    },
    resizeGraph: function () {
      var componentInstance17 = this;
      this.$nextTick(function () {
        componentInstance17.graph && componentInstance17.$refs.graph && (componentInstance17.graph.resize(componentInstance17.$refs.graph.clientWidth, componentInstance17.$refs.graph.clientHeight), componentInstance17.updateNodeActionPosition());
      });
    },
    togglePalette: function () {
      this.paletteCollapsed = !this.paletteCollapsed;
      this.resizeGraph();
    },
    toggleProperties: function () {
      this.propertiesVisible = !this.propertiesVisible;
      this.resizeGraph();
    },
    selectCategory: function (valueK) {
      this.selectedCategory = valueK;
      this.paletteSearch = "";
    },
    closeEditor: function () {
      if (this.clearDebugPlayback(), this.standaloneDesigner) return window.opener && !window.opener.closed ? void window.close() : void this.$router.push({
        name: "FlowManager"
      });
      this.graph && (this.graph.dispose(), this.graph = null);
      this.editorVisible = false;
      this.current = null;
      this.selectedNode = null;
      this.selectedEdge = null;
      this.refresh();
    },
    newFlow: function () {
      this.standaloneDesigner ? this.createNewFlow() : this.openDesigner("new");
    },
    createNewFlow: function () {
      var componentInstance18 = this;
      this.showEditor(function () {
        componentInstance18.current = {
          FlowUuid: "",
          Name: componentInstance18.$t("FlowManager.newFlowName"),
          Description: "",
          Status: 0,
          Version: 0
        };
        componentInstance18.clearDebugPlayback();
        componentInstance18.graph.clearCells();
        componentInstance18.selectedNode = null;
        componentInstance18.propertiesVisible = false;
        componentInstance18.addInput(180, 180);
      });
    },
    openFlow: function (flowUuidValue) {
      if (this.standaloneDesigner) return this.loadFlow(flowUuidValue);
      this.openDesigner(flowUuidValue.FlowUuid);
    },
    loadFlow: function (flowUuidValue2) {
      var componentInstance19 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue4() {
        var localValue4;
        return regeneratorRuntime.a().wrap(function (prevValue4) {
          for (;;) switch (prevValue4.prev = prevValue4.next) {
            case 0:
              return prevValue4.next = 2, flowApi.flowGet(flowUuidValue2.FlowUuid);
            case 2:
              localValue4 = prevValue4.sent;
              componentInstance19.showEditor(function () {
                componentInstance19.current = localValue4.data.data;
                componentInstance19.loadDSL(componentInstance19.current.DraftJSON);
                componentInstance19.selectedNode = null;
                componentInstance19.propertiesVisible = false;
              });
            case 4:
            case "end":
              return prevValue4.stop();
          }
        }, resolveValue4);
      }))();
    },
    openDesigner: function (valueL) {
      var resolveValue5 = this.$router.resolve({
        name: "FlowDesigner",
        params: {
          flowUuid: valueL || "new"
        }
      });
      window.open(resolveValue5.href, "_blank") || (window.location.href = resolveValue5.href);
    },
    openHelp: function () {
      var selectedValue33 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
        resolveValue6 = this.$router.resolve({
          name: "FlowDesignerHelp",
          query: selectedValue33 ? {
            component: selectedValue33
          } : {}
        });
      window.open(resolveValue6.href, "_blank") || (window.location.href = resolveValue6.href);
    },
    openDebug: function () {
      var componentInstance20 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue7() {
        return regeneratorRuntime.a().wrap(function (prevValue5) {
          for (;;) switch (prevValue5.prev = prevValue5.next) {
            case 0:
              return componentInstance20.debugVisible = true, componentInstance20.debugTrace = "debug-".concat(Date.now()), componentInstance20.debugStatus = "", componentInstance20.debugEvents = [], componentInstance20.debugResponse = null, componentInstance20.clearDebugPlayback(), prevValue5.next = 8, componentInstance20.refreshDebugInputs();
            case 8:
              componentInstance20.debugVisible && componentInstance20.startDebugRealtimeListener();
            case 9:
            case "end":
              return prevValue5.stop();
          }
        }, resolveValue7);
      }))();
    },
    closeDebug: function () {
      this.debugging || (this.debugVisible = false, this.stopDebugRealtimeListener());
    },
    startDebugRealtimeListener: function () {
      this.$EventBus && (this.$EventBus.$off("readDataPush", this.handleDebugRealtimePush), this.$EventBus.$off("RealAlarm", this.handleDebugRealtimeAlarm), this.$EventBus.$on("readDataPush", this.handleDebugRealtimePush), this.$EventBus.$on("RealAlarm", this.handleDebugRealtimeAlarm));
    },
    stopDebugRealtimeListener: function () {
      this.$EventBus && (this.$EventBus.$off("readDataPush", this.handleDebugRealtimePush), this.$EventBus.$off("RealAlarm", this.handleDebugRealtimeAlarm));
    },
    handleDebugRealtimePush: function (deviceUuidValue) {
      var componentInstance21 = this,
        selectedValue34 = deviceUuidValue && (deviceUuidValue.DeviceUuid || deviceUuidValue.deviceUuid),
        selectedValue35 = deviceUuidValue && (deviceUuidValue.Data || deviceUuidValue.data);
      if (selectedValue34 && Array.isArray(selectedValue35) && this.debugInputs.length) {
        var formatDateTimeValue = this.formatDateTime(new Date());
        this.debugInputs = this.debugInputs.map(function (item21) {
          if (item21.deviceUuid !== selectedValue34) return item21;
          var findValue = selectedValue35.find(function (item22) {
            return (item22 && (item22.ModelDataUuid || item22.modelDataUuid || item22.Uuid || item22.uuid)) === item21.dataUuid || item22 && (item22.Uuid === item21.dataUuid || item22.uuid === item21.dataUuid);
          });
          if (!findValue) return item21;
          var selectedValue36 = Object.prototype.hasOwnProperty.call(findValue, "Value") ? findValue.Value : findValue.value;
          return extendsHelper(extendsHelper({}, item21), {}, {
            value: componentInstance21.normalizeRealtimeValue(selectedValue36),
            rawValue: selectedValue36,
            updatedAt: formatDateTimeValue,
            available: true,
            error: ""
          });
        });
      }
    },
    handleDebugRealtimeAlarm: function (deviceUuidValue2) {
      var componentInstance22 = this,
        selectedValue37 = deviceUuidValue2 && (deviceUuidValue2.DeviceUuid || deviceUuidValue2.deviceUuid),
        selectedValue38 = deviceUuidValue2 && (deviceUuidValue2.ModelDataUuid || deviceUuidValue2.modelDataUuid || deviceUuidValue2.DataUuid || deviceUuidValue2.dataUuid);
      selectedValue37 && selectedValue38 && this.debugInputs.length && (this.debugInputs = this.debugInputs.map(function (item23) {
        if ("alarm" !== item23.sourceType || item23.deviceUuid !== selectedValue37 || item23.dataUuid !== selectedValue38) return item23;
        var alarmDebugPayloadValue = componentInstance22.alarmDebugPayload(deviceUuidValue2, item23);
        return extendsHelper(extendsHelper({}, item23), {}, {
          deviceName: alarmDebugPayloadValue.deviceName || item23.deviceName,
          dataName: alarmDebugPayloadValue.dataName || item23.dataName,
          value: componentInstance22.normalizeRealtimeValue(alarmDebugPayloadValue.realValue),
          rawValue: alarmDebugPayloadValue.realValue,
          updatedAt: alarmDebugPayloadValue.happenTime || componentInstance22.formatDateTime(new Date()),
          available: true,
          eventPayload: alarmDebugPayloadValue,
          error: ""
        });
      }));
    },
    alarmDebugPayload: function (valueM, dataUuidValue, valueN) {
      var handleAction = function (valueP, valueQ) {
          var selectedValue39 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          return valueM && Object.prototype.hasOwnProperty.call(valueM, valueP) ? valueM[valueP] : valueM && Object.prototype.hasOwnProperty.call(valueM, valueQ) ? valueM[valueQ] : selectedValue39;
        },
        computedValue2 = handleAction("ModelDataUuid", "modelDataUuid", handleAction("DataUuid", "dataUuid", dataUuidValue.dataUuid)),
        computedValue3 = handleAction("RealValue", "realValue", null == valueN ? "" : valueN);
      return {
        deviceUuid: handleAction("DeviceUuid", "deviceUuid", dataUuidValue.deviceUuid),
        deviceName: handleAction("DeviceName", "deviceName", dataUuidValue.deviceName || ""),
        dataUuid: computedValue2,
        dataName: handleAction("DataName", "dataName", dataUuidValue.dataName || ""),
        value: String(handleAction("Value", "value", "1")),
        alarmId: handleAction("ID", "id", handleAction("AlarmID", "alarmId", 0)),
        alarmLevel: handleAction("AlarmLevel", "alarmLevel", 0),
        alarmMessage: handleAction("AlarmMessage", "alarmMessage", ""),
        alarmClearMessage: handleAction("AlarmClearMessage", "alarmClearMessage", ""),
        realValue: null == computedValue3 ? "" : String(computedValue3),
        happenTime: handleAction("HappenTime", "happenTime", "")
      };
    },
    debugInputBindings: function () {
      var componentInstance23 = this;
      if (!this.graph) return [];
      var itemList4 = [];
      return this.graph.getNodes().forEach(function (item24) {
        var selectedValue40 = item24.getData() || {},
          selectedValue41 = selectedValue40.configuration || {},
          selectedValue42 = Array.isArray(selectedValue41.dataUuids) ? selectedValue41.dataUuids : selectedValue41.dataUuid ? [selectedValue41.dataUuid] : [],
          selectedValue43 = selectedValue40.additionalInfo || {},
          selectedValue44 = selectedValue43.deviceDataBinding || selectedValue43.deviceOutputBinding || {};
        if (["ism/historyData", "ism/historyAlarm", "ism/historyStats"].includes(selectedValue40.type)) {
          if ((componentInstance23.graph.getIncomingEdges(item24) || []).length || !selectedValue41.deviceUuid || !selectedValue42.filter(Boolean).length) return;
          itemList4.push({
            key: "".concat(item24.id, ":").concat(selectedValue41.deviceUuid, ":query"),
            nodeId: item24.id,
            sourceType: "ism/historyAlarm" === selectedValue40.type ? "historyAlarm" : "ism/historyStats" === selectedValue40.type ? "historyStats" : "historyData",
            deviceUuid: selectedValue41.deviceUuid,
            deviceName: selectedValue44.deviceName || "",
            dataUuid: selectedValue42.filter(Boolean)[0],
            dataUuids: selectedValue42.filter(Boolean),
            dataName: (selectedValue44.dataPoints || []).map(function (item25) {
              return item25 && item25.dataName;
            }).filter(Boolean).join("、"),
            unit: "",
            queryConfiguration: extendsHelper({}, selectedValue41)
          });
        } else "ism/deviceStatusInput" === selectedValue40.type && selectedValue41.deviceUuid ? itemList4.push({
          key: "".concat(item24.id, ":").concat(selectedValue41.deviceUuid, ":status"),
          nodeId: item24.id,
          sourceType: "status",
          deviceUuid: selectedValue41.deviceUuid,
          deviceName: selectedValue44.deviceName || "",
          dataUuid: "device-status",
          dataName: componentInstance23.$t("FlowManager.deviceStatusSource"),
          unit: ""
        }) : ["ism/deviceInput", "ism/realtimeAlarm", "ism/staleDetector"].includes(selectedValue40.type) && selectedValue42.filter(Boolean).forEach(function (item26) {
          var selectedValue45 = (selectedValue44.dataPoints || []).find(function (item27) {
            return item27 && item27.dataUuid === item26;
          }) || {};
          itemList4.push({
            key: "".concat(item24.id, ":").concat(selectedValue41.deviceUuid, ":").concat(item26),
            nodeId: item24.id,
            sourceType: "ism/realtimeAlarm" === selectedValue40.type ? "alarm" : "ism/staleDetector" === selectedValue40.type ? "stale" : "device",
            deviceUuid: selectedValue41.deviceUuid,
            deviceName: selectedValue44.deviceName || "",
            dataUuid: item26,
            dataName: selectedValue45.dataName || (selectedValue42.length === 1 ? selectedValue44.dataName : "") || "",
            unit: selectedValue45.unit || (selectedValue42.length === 1 ? selectedValue44.unit : "") || ""
          });
        });
      }), itemList4.filter(function (item28) {
        return item28.deviceUuid && item28.dataUuid;
      });
    },
    refreshDebugInputs: function () {
      var componentInstance24 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue8() {
        var localValue5, localValue6, localValue7, localValue8, localValue9, localValue10, localValue11, localValue12, localValue13, localValue14, localValue15, localValue16, localValue17;
        return regeneratorRuntime.a().wrap(function (prevValue6) {
          for (;;) switch (prevValue6.prev = prevValue6.next) {
            case 0:
              if (!componentInstance24.debugInputLoading) {
                prevValue6.next = 2;
                break;
              }
              return prevValue6.abrupt("return");
            case 2:
              if ((localValue5 = componentInstance24.debugInputBindings()).length) {
                prevValue6.next = 7;
                break;
              }
              return componentInstance24.debugInputs = [], componentInstance24.debugInputKey = "", prevValue6.abrupt("return");
            case 7:
              if (localValue6 = componentInstance24.debugInputKey, componentInstance24.debugInputLoading = true, prevValue6.prev = 9, componentInstance24.outputDeviceTree.length) {
                prevValue6.next = 13;
                break;
              }
              return prevValue6.next = 13, componentInstance24.loadOutputDeviceTree();
            case 13:
              return localValue7 = {}, localValue8 = localValue5.filter(function (item29) {
                return ["device", "alarm"].includes(item29.sourceType);
              }), prevValue6.next = 17, Promise.all(toConsumableArray(new Set(localValue8.map(function (item30) {
                return item30.deviceUuid;
              }))).map(function () {
                var resolvedValue = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue9(valueR) {
                  var localValue18, localValue19, localValue20, localValue21, localValue22;
                  return regeneratorRuntime.a().wrap(function (prevValue7) {
                    for (;;) switch (prevValue7.prev = prevValue7.next) {
                      case 0:
                        return localValue18 = componentInstance24.findOutputDevice(componentInstance24.outputDeviceTree, valueR), localValue19 = localValue18 && localValue18.value || {}, prevValue7.prev = 2, prevValue7.next = 5, monitorApi.k({
                          uuid: valueR,
                          IsRemoveGW: Boolean(localValue19.IsRemoteGw),
                          ProjectUuid: localValue19.ProjectUUID || ""
                        });
                      case 5:
                        localValue20 = prevValue7.sent;
                        localValue21 = localValue20.data && localValue20.data.code === 0;
                        localValue7[valueR] = {
                          device: localValue18,
                          data: localValue21 && localValue20.data.realData || [],
                          error: localValue21 ? "" : localValue20.data && localValue20.data.msg || componentInstance24.$t("FlowManager.realtimeReadFailed")
                        };
                        prevValue7.next = 14;
                        break;
                      case 10:
                        prevValue7.prev = 10;
                        prevValue7.t0 = prevValue7.catch(2);
                        localValue22 = prevValue7.t0.response && prevValue7.t0.response.data;
                        localValue7[valueR] = {
                          device: localValue18,
                          data: [],
                          error: localValue22 && localValue22.msg || prevValue7.t0.message || componentInstance24.$t("FlowManager.realtimeReadFailed")
                        };
                      case 14:
                      case "end":
                        return prevValue7.stop();
                    }
                  }, resolveValue9, null, [[2, 10]]);
                }));
                return function (valueS) {
                  return resolvedValue.apply(this, arguments);
                };
              }()));
            case 17:
              if (localValue9 = localValue5.filter(function (item31) {
                return "alarm" === item31.sourceType;
              }), localValue10 = [], localValue11 = "", !localValue9.length) {
                prevValue6.next = 32;
                break;
              }
              return prevValue6.prev = 21, prevValue6.next = 24, alarmApi.getCurrentAlarmList({
                deviceList: toConsumableArray(new Set(localValue9.map(function (item32) {
                  return item32.deviceUuid;
                }))),
                dataList: toConsumableArray(new Set(localValue9.map(function (item33) {
                  return item33.dataUuid;
                })))
              });
            case 24:
              (localValue12 = prevValue6.sent).data && localValue12.data.code === 0 ? localValue10 = localValue12.data.list || [] : localValue11 = localValue12.data && localValue12.data.msg || componentInstance24.$t("FlowManager.alarmReadFailed");
              prevValue6.next = 32;
              break;
            case 28:
              prevValue6.prev = 28;
              prevValue6.t0 = prevValue6.catch(21);
              localValue13 = prevValue6.t0.response && prevValue6.t0.response.data;
              localValue11 = localValue13 && localValue13.msg || prevValue6.t0.message || componentInstance24.$t("FlowManager.alarmReadFailed");
            case 32:
              componentInstance24.debugInputs = localValue5.map(function (item34) {
                if (["historyData", "historyAlarm", "historyStats"].includes(item34.sourceType)) {
                  var findOutputDeviceValue = componentInstance24.findOutputDevice(componentInstance24.outputDeviceTree, item34.deviceUuid);
                  return extendsHelper(extendsHelper({}, item34), {}, {
                    deviceName: item34.deviceName || findOutputDeviceValue && findOutputDeviceValue.text || item34.deviceUuid,
                    dataName: item34.dataName || componentInstance24.$t("FlowManager.selectedDataPoints", {
                      count: item34.dataUuids.length
                    }),
                    value: componentInstance24.$t("FlowManager.queryOnExecution"),
                    rawValue: null,
                    updatedAt: componentInstance24.$t("FlowManager.queryUsesCurrentTime"),
                    available: true,
                    eventPayload: {},
                    error: ""
                  });
                }
                if (["status", "stale"].includes(item34.sourceType)) {
                  var findOutputDeviceValue2 = componentInstance24.findOutputDevice(componentInstance24.outputDeviceTree, item34.deviceUuid),
                    selectedValue46 = item34.deviceName || findOutputDeviceValue2 && findOutputDeviceValue2.text || item34.deviceUuid,
                    selectedValue47 = "status" === item34.sourceType ? {
                      deviceUuid: item34.deviceUuid,
                      deviceName: selectedValue46,
                      status: "online",
                      statusCode: 1
                    } : {
                      deviceUuid: item34.deviceUuid,
                      deviceName: selectedValue46,
                      dataUuid: item34.dataUuid,
                      dataName: item34.dataName,
                      status: "stale"
                    };
                  return extendsHelper(extendsHelper({}, item34), {}, {
                    deviceName: selectedValue46,
                    value: "status" === item34.sourceType ? "online" : "stale",
                    rawValue: null,
                    updatedAt: componentInstance24.$t("FlowManager.queryUsesCurrentTime"),
                    available: true,
                    eventPayload: selectedValue47,
                    error: ""
                  });
                }
                var selectedValue48 = localValue7[item34.deviceUuid] || {
                    data: []
                  },
                  selectedValue49 = selectedValue48.data.find(function (item35) {
                    return item35.mduid === item34.dataUuid || item35.uuid === item34.dataUuid || item35.ModelDataUuid === item34.dataUuid;
                  }) || null,
                  selectedValue50 = selectedValue49 && Object.prototype.hasOwnProperty.call(selectedValue49, "value") ? selectedValue49.value : selectedValue49 && selectedValue49.Value,
                  selectedValue51 = "alarm" === item34.sourceType && localValue10.find(function (item36) {
                    var selectedValue54 = item36.DeviceUuid || item36.deviceUuid,
                      selectedValue55 = item36.ModelDataUuid || item36.modelDataUuid || item36.DataUuid || item36.dataUuid;
                    return selectedValue54 === item34.deviceUuid && selectedValue55 === item34.dataUuid;
                  }) || null,
                  selectedValue52 = selectedValue51 ? componentInstance24.alarmDebugPayload(selectedValue51, item34, selectedValue50) : null,
                  selectedValue53 = "alarm" === item34.sourceType ? Boolean(selectedValue51) : Boolean(selectedValue49);
                return extendsHelper(extendsHelper({}, item34), {}, {
                  deviceName: item34.deviceName || selectedValue48.device && selectedValue48.device.text || item34.deviceUuid,
                  dataName: selectedValue49 && (selectedValue49.name || selectedValue49.DataName) || item34.dataName || item34.dataUuid,
                  unit: selectedValue49 && (selectedValue49.unit || selectedValue49.Unit) || item34.unit || "",
                  value: selectedValue49 ? componentInstance24.normalizeRealtimeValue(selectedValue50) : selectedValue52 ? componentInstance24.normalizeRealtimeValue(selectedValue52.realValue) : null,
                  rawValue: selectedValue49 ? selectedValue50 : null,
                  updatedAt: selectedValue52 ? selectedValue52.happenTime : selectedValue49 && (selectedValue49.UpdatedAt || selectedValue49.updatedAt || selectedValue49.UpdateTime) || "",
                  available: selectedValue53,
                  eventPayload: selectedValue52,
                  error: "alarm" === item34.sourceType ? localValue11 || (selectedValue51 ? "" : componentInstance24.$t("FlowManager.noActiveAlarm")) : selectedValue48.error || ""
                });
              });
              localValue14 = componentInstance24.debugInputs.find(function (item37) {
                return item37.key === localValue6 && item37.available;
              });
              localValue15 = componentInstance24.debugInputs.find(function (item38) {
                return item38.available;
              });
              componentInstance24.debugInputKey = (localValue14 || localValue15 || componentInstance24.debugInputs[0] || {}).key || "";
              prevValue6.next = 44;
              break;
            case 38:
              prevValue6.prev = 38;
              prevValue6.t1 = prevValue6.catch(9);
              localValue16 = prevValue6.t1.response && prevValue6.t1.response.data;
              localValue17 = localValue16 && localValue16.msg || prevValue6.t1.message || componentInstance24.$t("FlowManager.realtimeReadFailed");
              componentInstance24.debugInputs = localValue5.map(function (item39) {
                return extendsHelper(extendsHelper({}, item39), {}, {
                  value: null,
                  rawValue: null,
                  updatedAt: "",
                  available: false,
                  error: localValue17
                });
              });
              componentInstance24.debugInputKey = (componentInstance24.debugInputs[0] || {}).key || "";
            case 44:
              return prevValue6.prev = 44, componentInstance24.debugInputLoading = false, prevValue6.finish(44);
            case 47:
            case "end":
              return prevValue6.stop();
          }
        }, resolveValue8, null, [[9, 38, 44, 47], [21, 28]]);
      }))();
    },
    normalizeRealtimeValue: function (trimValue) {
      if ("string" != typeof trimValue) return trimValue;
      var normalizedText3 = trimValue.trim();
      return "true" === normalizedText3 || "false" !== normalizedText3 && (/^-?\d+$/.test(normalizedText3) ? Number.parseInt(normalizedText3, 10) : /^-?(?:\d+\.\d*|\d*\.\d+)(?:e[+-]?\d+)?$/i.test(normalizedText3) ? Number.parseFloat(normalizedText3) : trimValue);
    },
    debugInputLabel: function (deviceNameValue) {
      var derivedList2 = "".concat(deviceNameValue.deviceName || deviceNameValue.deviceUuid, " / ").concat(deviceNameValue.dataName || deviceNameValue.dataUuid),
        selectedValue56 = {
          alarm: "realtimeAlarmSource",
          historyData: "historyDataSource",
          historyAlarm: "historyAlarmSource",
          historyStats: "historyStatsSource",
          status: "deviceStatusSource",
          stale: "staleSource"
        }[deviceNameValue.sourceType] || "deviceDataSource",
        $tValue = this.$t("FlowManager.".concat(selectedValue56));
      return deviceNameValue.available ? "[".concat($tValue, "] ").concat(derivedList2, " = ").concat(this.displayRealtimeValue(deviceNameValue)).concat(deviceNameValue.unit ? " ".concat(deviceNameValue.unit) : "") : "[".concat($tValue, "] ").concat(derivedList2, " (").concat(deviceNameValue.error || this.$t("FlowManager.realtimeUnavailable"), ")");
    },
    displayRealtimeValue: function (selectedRecord) {
      return selectedRecord && selectedRecord.available ? null === selectedRecord.value ? "null" : "object" === typeofValue(selectedRecord.value) ? this.formatDebugValue(selectedRecord.value) : String(selectedRecord.value) : "-";
    },
    debugInputValueLabel: function (sourceTypeValue) {
      return this.$t(["historyData", "historyAlarm", "historyStats"].includes(sourceTypeValue && sourceTypeValue.sourceType) ? "FlowManager.realtimeInput" : "FlowManager.currentValue");
    },
    realtimeDebugRequest: function () {
      var localValue23 = arguments,
        componentInstance25 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue10() {
        var localValue24, localValue25, localValue26, localValue27, localValue28, localValue29;
        return regeneratorRuntime.a().wrap(function (prevValue8) {
          for (;;) switch (prevValue8.prev = prevValue8.next) {
            case 0:
              return localValue24 = localValue23.length > 0 && void 0 !== localValue23[0] ? localValue23[0] : "debug", prevValue8.next = 3, componentInstance25.refreshDebugInputs();
            case 3:
              if (localValue25 = componentInstance25.debugSelectedInput) {
                prevValue8.next = 7;
                break;
              }
              return componentInstance25.$message.warning(componentInstance25.$t("FlowManager.noConfiguredRealtimeInput")), prevValue8.abrupt("return", null);
            case 7:
              if (localValue25.available) {
                prevValue8.next = 10;
                break;
              }
              return componentInstance25.$message.error(localValue25.error || componentInstance25.$t("FlowManager.realtimeUnavailable")), prevValue8.abrupt("return", null);
            case 10:
              return localValue26 = "".concat(localValue24, "-").concat(localValue25.dataUuid, "-").concat(Date.now()), componentInstance25.debugTrace = localValue26, localValue27 = ["historyData", "historyAlarm", "historyStats"].includes(localValue25.sourceType), localValue28 = ["status", "stale"].includes(localValue25.sourceType), localValue29 = {
                msgType: "alarm" === localValue25.sourceType ? "ISM_REALTIME_ALARM" : localValue27 ? "ISM_CONFIGURED_QUERY" : "status" === localValue25.sourceType ? "ISM_DEVICE_STATUS" : "stale" === localValue25.sourceType ? "ISM_DATA_STALE" : "ISM_DEVICE_DATA",
                traceId: localValue26,
                deviceUuid: localValue25.deviceUuid,
                deviceName: localValue25.deviceName || "",
                dataUuid: localValue25.dataUuid,
                dataName: localValue25.dataName || "",
                value: localValue25.value
              }, ("alarm" === localValue25.sourceType || localValue27 || localValue28) && (localValue29.payload = localValue25.eventPayload), localValue29.startNodeId = localValue25.nodeId, prevValue8.abrupt("return", localValue29);
            case 18:
            case "end":
              return prevValue8.stop();
          }
        }, resolveValue10);
      }))();
    },
    aggregateDebugRequests: function (traceIdValue) {
      var selectedValue57 = this.graph && this.graph.getNodes().some(function (item40) {
          return "ism/dataAggregate" === (item40.getData() || {}).type;
        }),
        debugSelectedInputValue3 = this.debugSelectedInput;
      if (!selectedValue57 || !debugSelectedInputValue3 || !["device", "alarm"].includes(debugSelectedInputValue3.sourceType)) return [];
      var derivedList3 = this.debugInputs.filter(function (item41) {
        return item41.nodeId === debugSelectedInputValue3.nodeId && item41.sourceType === debugSelectedInputValue3.sourceType && item41.available;
      });
      return derivedList3.length < 2 ? [] : derivedList3.map(function (item42) {
        var msgTypeRecord = {
          msgType: "alarm" === item42.sourceType ? "ISM_REALTIME_ALARM" : "ISM_DEVICE_DATA",
          traceId: traceIdValue.traceId,
          deviceUuid: item42.deviceUuid,
          deviceName: item42.deviceName || "",
          dataUuid: item42.dataUuid,
          dataName: item42.dataName || "",
          value: item42.value,
          startNodeId: item42.nodeId
        };
        return "alarm" === item42.sourceType && (msgTypeRecord.payload = item42.eventPayload), msgTypeRecord;
      });
    },
    runDebug: function () {
      var componentInstance26 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue11() {
        var localValue30, localValue31, localValue32, localValue33, localValue34, localValue35, localValue36;
        return regeneratorRuntime.a().wrap(function (prevValue9) {
          for (;;) switch (prevValue9.prev = prevValue9.next) {
            case 0:
              if (componentInstance26.current && !componentInstance26.debugging) {
                prevValue9.next = 2;
                break;
              }
              return prevValue9.abrupt("return");
            case 2:
              return prevValue9.next = 4, componentInstance26.realtimeDebugRequest("debug");
            case 4:
              if (localValue30 = prevValue9.sent) {
                prevValue9.next = 7;
                break;
              }
              return prevValue9.abrupt("return");
            case 7:
              return componentInstance26.debugging = true, componentInstance26.debugStatus = "", componentInstance26.debugEvents = [], componentInstance26.debugResponse = null, componentInstance26.clearDebugPlayback(), prevValue9.prev = 12, localValue31 = componentInstance26.aggregateDebugRequests(localValue30), prevValue9.next = 16, flowApi.flowTrigger(componentInstance26.current.FlowUuid || "", localValue30, componentInstance26.buildDSL(), localValue31);
            case 16:
              localValue32 = prevValue9.sent;
              localValue33 = localValue32.data || {};
              localValue34 = localValue33.data || {};
              componentInstance26.debugEvents = Array.isArray(localValue34.events) ? localValue34.events : [];
              localValue33.code === 0 ? (localValue35 = componentInstance26.debugEvents.slice().reverse().find(function (item43) {
                return "OUT" === String(item43.flowType || "").toUpperCase();
              }), componentInstance26.debugStatus = "success", componentInstance26.debugResponse = {
                message: localValue33.msg || componentInstance26.$t("FlowManager.debugSuccess"),
                output: localValue35 ? componentInstance26.parseDebugPayload(localValue35.messageData) : null,
                writes: localValue34.writes || []
              }) : (componentInstance26.debugStatus = "failed", componentInstance26.debugResponse = {
                code: localValue33.code,
                message: localValue33.msg || componentInstance26.$t("FlowManager.requestFailed")
              });
              prevValue9.next = 28;
              break;
            case 23:
              prevValue9.prev = 23;
              prevValue9.t0 = prevValue9.catch(12);
              localValue36 = prevValue9.t0.response && prevValue9.t0.response.data;
              componentInstance26.debugStatus = "failed";
              componentInstance26.debugResponse = {
                message: localValue36 && localValue36.msg || prevValue9.t0.message || componentInstance26.$t("FlowManager.requestFailed")
              };
            case 28:
              return prevValue9.prev = 28, componentInstance26.debugging = false, componentInstance26.startDebugPlayback(), prevValue9.finish(28);
            case 32:
            case "end":
              return prevValue9.stop();
          }
        }, resolveValue11, null, [[12, 23, 28, 32]]);
      }))();
    },
    parseDebugPayload: function (valueT) {
      if (null == valueT || "" === valueT) return null == valueT ? null : valueT;
      if ("string" != typeof valueT) return valueT;
      try {
        return JSON.parse(valueT);
      } catch (localValue37) {
        return valueT;
      }
    },
    formatDebugPayload: function (valueU) {
      return null == valueU || "" === valueU ? this.$t("FlowManager.noData") : this.formatDebugValue(this.parseDebugPayload(valueU));
    },
    formatDebugValue: function (valueV) {
      try {
        return JSON.stringify(valueV, null, 2);
      } catch (localValue38) {
        return String(null == valueV ? "" : valueV);
      }
    },
    debugNodeData: function (valueW) {
      var selectedValue58 = this.graph && this.graph.getCellById(valueW);
      return selectedValue58 && selectedValue58.isNode && selectedValue58.isNode() && selectedValue58.getData() || {};
    },
    debugNodeName: function (valueX) {
      return this.debugNodeData(valueX).name || valueX || this.$t("FlowManager.unknownNode");
    },
    debugNodeType: function (valueY) {
      return this.debugNodeData(valueY).type || "";
    },
    debugDuration: function (inputValue) {
      return inputValue.input && inputValue.output && inputValue.input.timestamp && inputValue.output.timestamp ? Math.max(0, inputValue.output.timestamp - inputValue.input.timestamp) : null;
    },
    debugTraceIcon: function (errorValue) {
      return errorValue.error ? "close-circle" : errorValue.output ? "check-circle" : "loading";
    },
    debugTraceClass: function (errorValue2) {
      return errorValue2.error ? "debug-trace-error" : errorValue2.output ? "debug-trace-success" : "debug-trace-running";
    },
    debugRelationColor: function (valueZ, valueAA) {
      return valueAA || ["Failure", "False"].includes(valueZ) ? "red" : ["Success", "True"].includes(valueZ) ? "green" : "blue";
    },
    buildDebugPlaybackSteps: function () {
      var componentInstance27 = this;
      if (!this.graph) return [];
      var itemList5 = [];
      return this.debugTraceGroups.forEach(function (item44) {
        var selectedValue59 = item44.relation || "",
          nodeIdRecord = {
            nodeId: item44.nodeId,
            relation: selectedValue59,
            error: item44.error || ""
          };
        if (itemList5.push(extendsHelper(extendsHelper({}, nodeIdRecord), {}, {
          type: "node"
        })), selectedValue59) {
          var derivedList4 = componentInstance27.graph.getEdges().filter(function (item45) {
            return item45.getSourceCellId() === item44.nodeId && ((item45.getData() || {}).relation || "Success") === selectedValue59;
          }).map(function (item46) {
            return item46.id;
          });
          derivedList4.length && itemList5.push(extendsHelper(extendsHelper({}, nodeIdRecord), {}, {
            type: "route",
            edgeIds: derivedList4
          }));
        }
      }), itemList5;
    },
    debugPlaybackColor: function (errorValue3) {
      return errorValue3 ? errorValue3.error || "Failure" === errorValue3.relation ? "#f5222d" : "Pending" === errorValue3.relation ? "#d48806" : ["Success", "True"].includes(errorValue3.relation) ? "#52c41a" : "#1677ff" : "#1677ff";
    },
    debugCellView: function (valueAB) {
      return this.graph && valueAB && this.graph.findViewByCell ? this.graph.findViewByCell(valueAB) : null;
    },
    clearDebugPlaybackClasses: function () {
      var componentInstance28 = this;
      this.graph && (this.graph.getNodes().forEach(function (item47) {
        var debugCellViewValue = componentInstance28.debugCellView(item47);
        debugCellViewValue && debugCellViewValue.removeClass(["flow-debug-node-current", "flow-debug-node-waiting", "flow-debug-node-error", "flow-debug-playback-paused"]);
      }), this.graph.getEdges().forEach(function (item48) {
        var debugCellViewValue2 = componentInstance28.debugCellView(item48);
        debugCellViewValue2 && debugCellViewValue2.removeClass(["flow-debug-edge-current", "flow-debug-playback-paused"]);
      }));
    },
    resetDebugPlaybackVisuals: function () {
      var componentInstance29 = this;
      this.graph && (this.clearDebugPlaybackClasses(), this.graph.getNodes().forEach(function (item49) {
        var selectedValue60 = item49.getData() || {},
          selectedValue61 = componentInstance29.components.find(function (item50) {
            return item50.type === selectedValue60.type;
          }) || {},
          nodeColorValue = componentInstance29.nodeColor(componentInstance29.componentCategory(selectedValue61), selectedValue60.type);
        item49.attr("body/stroke", nodeColorValue.stroke);
        item49.attr("body/strokeWidth", 1);
      }), this.graph.getEdges().forEach(function (item51) {
        item51.attr("line/stroke", "#909090");
        item51.attr("line/strokeWidth", 2);
        item51.attr("line/strokeDasharray", "");
        item51.attr("line/targetMarker/fill", "#909090");
        item51.attr("line/targetMarker/stroke", "#909090");
      }), this.debugPlaybackActiveEdges = []);
    },
    stopDebugPlaybackTimer: function () {
      this.debugPlaybackTimer && (window.clearTimeout(this.debugPlaybackTimer), this.debugPlaybackTimer = null);
    },
    startDebugPlayback: function () {
      this.stopDebugPlaybackTimer();
      this.resetDebugPlaybackVisuals();
      this.debugPlaybackSteps = this.buildDebugPlaybackSteps();
      this.debugPlaybackIndex = -1;
      this.debugPlaybackSteps.length ? (this.debugPlaybackState = "playing", this.playNextDebugStep()) : this.debugPlaybackState = "idle";
    },
    playNextDebugStep: function () {
      var componentInstance30 = this;
      if (this.stopDebugPlaybackTimer(), "playing" === this.debugPlaybackState) {
        this.debugPlaybackIndex >= 0 && this.settleDebugPlaybackStep(this.debugPlaybackSteps[this.debugPlaybackIndex]);
        var combinedText = this.debugPlaybackIndex + 1;
        combinedText >= this.debugPlaybackSteps.length ? this.debugPlaybackState = "completed" : (this.debugPlaybackIndex = combinedText, this.applyDebugPlaybackStep(this.debugPlaybackSteps[combinedText]), this.debugPlaybackTimer = window.setTimeout(function () {
          return componentInstance30.playNextDebugStep();
        }, 850));
      }
    },
    applyDebugPlaybackStep: function (recordA) {
      var componentInstance31 = this;
      if (this.graph && recordA) {
        var debugPlaybackColorValue = this.debugPlaybackColor(recordA),
          getCellByIdValue4 = this.graph.getCellById(recordA.nodeId);
        if (getCellByIdValue4 && getCellByIdValue4.isNode && getCellByIdValue4.isNode()) {
          getCellByIdValue4.attr("body/stroke", debugPlaybackColorValue);
          getCellByIdValue4.attr("body/strokeWidth", 4);
          var debugCellViewValue3 = this.debugCellView(getCellByIdValue4);
          debugCellViewValue3 && (debugCellViewValue3.addClass("flow-debug-node-current"), "Pending" === recordA.relation && debugCellViewValue3.addClass("flow-debug-node-waiting"), (recordA.error || "Failure" === recordA.relation) && debugCellViewValue3.addClass("flow-debug-node-error"));
        }
        "route" === recordA.type && (this.debugPlaybackActiveEdges = recordA.edgeIds || [], this.debugPlaybackActiveEdges.forEach(function (item52) {
          var getCellByIdValue5 = componentInstance31.graph.getCellById(item52);
          if (getCellByIdValue5 && getCellByIdValue5.isEdge && getCellByIdValue5.isEdge()) {
            getCellByIdValue5.attr("line/stroke", debugPlaybackColorValue);
            getCellByIdValue5.attr("line/strokeWidth", 3);
            getCellByIdValue5.attr("line/strokeDasharray", "9 7");
            getCellByIdValue5.attr("line/targetMarker/fill", debugPlaybackColorValue);
            getCellByIdValue5.attr("line/targetMarker/stroke", debugPlaybackColorValue);
            var debugCellViewValue4 = componentInstance31.debugCellView(getCellByIdValue5);
            debugCellViewValue4 && debugCellViewValue4.addClass("flow-debug-edge-current");
          }
        }));
      }
    },
    settleDebugPlaybackStep: function (nodeIdValue) {
      var componentInstance32 = this;
      if (this.graph && nodeIdValue) {
        var debugPlaybackColorValue2 = this.debugPlaybackColor(nodeIdValue),
          getCellByIdValue6 = this.graph.getCellById(nodeIdValue.nodeId);
        if (getCellByIdValue6 && getCellByIdValue6.isNode && getCellByIdValue6.isNode()) {
          getCellByIdValue6.attr("body/stroke", debugPlaybackColorValue2);
          getCellByIdValue6.attr("body/strokeWidth", 3);
          var debugCellViewValue5 = this.debugCellView(getCellByIdValue6);
          debugCellViewValue5 && debugCellViewValue5.removeClass(["flow-debug-node-current", "flow-debug-node-waiting", "flow-debug-node-error"]);
        }
        (nodeIdValue.edgeIds || []).forEach(function (item53) {
          var getCellByIdValue7 = componentInstance32.graph.getCellById(item53);
          if (getCellByIdValue7 && getCellByIdValue7.isEdge && getCellByIdValue7.isEdge()) {
            getCellByIdValue7.attr("line/stroke", debugPlaybackColorValue2);
            getCellByIdValue7.attr("line/strokeWidth", 3);
            getCellByIdValue7.attr("line/strokeDasharray", "");
            var debugCellViewValue6 = componentInstance32.debugCellView(getCellByIdValue7);
            debugCellViewValue6 && debugCellViewValue6.removeClass(["flow-debug-edge-current", "flow-debug-playback-paused"]);
          }
        });
        this.debugPlaybackActiveEdges = [];
      }
    },
    setDebugPlaybackPaused: function (valueAC) {
      var componentInstance33 = this,
        memberValue2 = this.debugPlaybackSteps[this.debugPlaybackIndex];
      if (memberValue2 && this.graph) {
        var getCellByIdValue8 = this.graph.getCellById(memberValue2.nodeId),
          selectedValue62 = getCellByIdValue8 && this.debugCellView(getCellByIdValue8);
        selectedValue62 && (valueAC ? selectedValue62.addClass("flow-debug-playback-paused") : selectedValue62.removeClass("flow-debug-playback-paused"));
        this.debugPlaybackActiveEdges.forEach(function (item54) {
          var getCellByIdValue9 = componentInstance33.graph.getCellById(item54);
          if (getCellByIdValue9) {
            var debugCellViewValue7 = componentInstance33.debugCellView(getCellByIdValue9);
            debugCellViewValue7 && (valueAC ? debugCellViewValue7.addClass("flow-debug-playback-paused") : debugCellViewValue7.removeClass("flow-debug-playback-paused"));
          }
        });
      }
    },
    toggleDebugPlayback: function () {
      var componentInstance34 = this;
      if ("playing" === this.debugPlaybackState) return this.debugPlaybackState = "paused", this.stopDebugPlaybackTimer(), void this.setDebugPlaybackPaused(true);
      "paused" === this.debugPlaybackState && (this.debugPlaybackState = "playing", this.setDebugPlaybackPaused(false), this.debugPlaybackTimer = window.setTimeout(function () {
        return componentInstance34.playNextDebugStep();
      }, 120));
    },
    replayDebugPlayback: function () {
      this.debugPlaybackSteps.length && (this.stopDebugPlaybackTimer(), this.resetDebugPlaybackVisuals(), this.debugPlaybackIndex = -1, this.debugPlaybackState = "playing", this.playNextDebugStep());
    },
    clearDebugPlayback: function () {
      this.stopDebugPlaybackTimer();
      this.resetDebugPlaybackVisuals();
      this.debugPlaybackSteps = [];
      this.debugPlaybackIndex = -1;
      this.debugPlaybackState = "idle";
    },
    openQuickEdit: function (flowUuidValue3) {
      var componentInstance35 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue12() {
        var localValue39;
        return regeneratorRuntime.a().wrap(function (prevValue10) {
          for (;;) switch (prevValue10.prev = prevValue10.next) {
            case 0:
              return prevValue10.next = 2, flowApi.flowGet(flowUuidValue3.FlowUuid);
            case 2:
              localValue39 = prevValue10.sent;
              componentInstance35.quickEditForm = extendsHelper({}, localValue39.data.data);
              componentInstance35.quickEditVisible = true;
            case 5:
            case "end":
              return prevValue10.stop();
          }
        }, resolveValue12);
      }))();
    },
    saveQuickEdit: function () {
      var componentInstance36 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue13() {
        var localValue40;
        return regeneratorRuntime.a().wrap(function (prevValue11) {
          for (;;) switch (prevValue11.prev = prevValue11.next) {
            case 0:
              if (componentInstance36.quickEditForm.Name && componentInstance36.quickEditForm.Name.trim()) {
                prevValue11.next = 2;
                break;
              }
              return prevValue11.abrupt("return");
            case 2:
              return componentInstance36.quickEditing = true, prevValue11.prev = 3, prevValue11.next = 6, flowApi.flowSave(componentInstance36.quickEditForm);
            case 6:
              (localValue40 = prevValue11.sent).data.code === 0 ? (componentInstance36.quickEditVisible = false, componentInstance36.$message.success(componentInstance36.$t("FlowManager.saveDraftSuccess")), componentInstance36.refresh()) : componentInstance36.$message.error(localValue40.data.msg || componentInstance36.$t("FlowManager.requestFailed"));
            case 8:
              return prevValue11.prev = 8, componentInstance36.quickEditing = false, prevValue11.finish(8);
            case 11:
            case "end":
              return prevValue11.stop();
          }
        }, resolveValue13, null, [[3,, 8, 11]]);
      }))();
    },
    ports: function () {
      var selectedValue63 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return {
        groups: {
          in: {
            position: "left",
            attrs: {
              circle: {
                r: 5,
                magnet: "passive",
                stroke: "#9aa8b5",
                strokeWidth: 1.5,
                fill: "#fff"
              }
            }
          },
          out: {
            position: "right",
            attrs: {
              circle: {
                r: 5,
                magnet: true,
                stroke: "#0f9d8c",
                strokeWidth: 1.5,
                fill: "#fff"
              }
            }
          }
        },
        items: [].concat(toConsumableArray(selectedValue63.notInput || "ec" === selectedValue63.componentKind ? [] : [{
          id: "in",
          group: "in"
        }]), toConsumableArray(selectedValue63.notOutput ? [] : [{
          id: "out",
          group: "out"
        }]))
      };
    },
    addCondition: function () {
      var selectedValue64 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 260,
        selectedValue65 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 220;
      return this.addNode("exprFilter", this.$t("FlowManager.conditionName"), {
        expr: "msg.value > 80"
      }, selectedValue64, selectedValue65);
    },
    addInput: function () {
      var selectedValue66 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 180,
        selectedValue67 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 220;
      return this.addNode("ism/deviceInput", this.$t("FlowManager.inputName"), {
        deviceUuid: "",
        dataUuids: []
      }, selectedValue66, selectedValue67);
    },
    addOutput: function () {
      var selectedValue68 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 520,
        selectedValue69 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 220;
      return this.addNode("ism/deviceOutput", this.$t("FlowManager.outputName"), {
        deviceUuid: "",
        dataUuid: "",
        value: "${msg.value}"
      }, selectedValue68, selectedValue69);
    },
    loadDemo: function () {
      var componentInstance37 = this,
        handleAction2 = function () {
          componentInstance37.graph.clearCells();
          var addConditionValue = componentInstance37.addCondition(180, 180),
            selectedValue70 = componentInstance37.components.find(function (item55) {
              return "metadataTransform" === item55.type;
            }) || {},
            selectedValue71 = componentInstance37.components.find(function (item56) {
              return "end" === item56.type;
            }) || {},
            addNodeValue = componentInstance37.addNode("metadataTransform", componentInstance37.componentLabel(selectedValue70) || "metadataTransform", {
              mapping: {
                alarm: "\"temperature_high\""
              },
              isNew: false
            }, 450, 120, null, selectedValue70),
            addNodeValue2 = componentInstance37.addNode("end", componentInstance37.$t("FlowManager.demoAlarmEnd"), {}, 720, 120, null, selectedValue71),
            addNodeValue3 = componentInstance37.addNode("end", componentInstance37.$t("FlowManager.demoNormalEnd"), {}, 450, 300, null, selectedValue71);
          componentInstance37.addDemoEdge(addConditionValue, addNodeValue, "True");
          componentInstance37.addDemoEdge(addConditionValue, addNodeValue3, "False");
          componentInstance37.addDemoEdge(addNodeValue, addNodeValue2, "Success");
        };
      if (!this.graph.getCells().length) return handleAction2();
      this.$confirm({
        title: this.$t("FlowManager.demoConfirm"),
        onOk: handleAction2
      });
    },
    addDemoEdge: function (recordB, recordC, valueAD) {
      var addEdgeValue = this.graph.addEdge({
        source: {
          cell: recordB.id,
          port: "out"
        },
        target: {
          cell: recordC.id,
          port: "in"
        },
        attrs: {
          line: {
            stroke: "#909090",
            strokeWidth: 2,
            targetMarker: {
              name: "block",
              width: 8,
              height: 6
            }
          }
        }
      });
      return this.updateEdgeLabel(addEdgeValue, valueAD), addEdgeValue;
    },
    addCatalogNode: function (recordD) {
      var componentInstance38 = this,
        resultRecord2 = {};
      return (recordD.fields || []).forEach(function (item57) {
        componentInstance38.hasOfficialDefault(item57.defaultValue) && (resultRecord2[item57.name] = componentInstance38.cloneFieldValue(item57.defaultValue));
      }), this.addNode(recordD.type, this.componentLabel(recordD), resultRecord2, 220 + 80 * Math.random(), 160 + 100 * Math.random(), null, recordD);
    },
    startComponentDrag: function (recordE, eventC) {
      if (recordE.unsafe) return eventC.preventDefault();
      this.draggingComponent = recordE;
      eventC.dataTransfer.effectAllowed = "copy";
      eventC.dataTransfer.setData("text/plain", recordE.type);
    },
    dropComponent: function (eventD) {
      var componentInstance39 = this,
        getDataValue = eventD.dataTransfer.getData("text/plain"),
        selectedValue72 = this.draggingComponent || this.components.find(function (item58) {
          return item58.type === getDataValue;
        });
      if (this.draggingComponent = null, selectedValue72 && !selectedValue72.unsafe && this.graph) {
        var clientToLocalValue = this.graph.clientToLocal(eventD.clientX, eventD.clientY),
          resultRecord3 = {};
        (selectedValue72.fields || []).forEach(function (item59) {
          componentInstance39.hasOfficialDefault(item59.defaultValue) && (resultRecord3[item59.name] = componentInstance39.cloneFieldValue(item59.defaultValue));
        });
        this.addNode(selectedValue72.type, this.componentLabel(selectedValue72), resultRecord3, clientToLocalValue.x - 85, clientToLocalValue.y - 27, null, selectedValue72);
      }
    },
    addNode: function (valueAE, valueAF, valueAG, valueAH, valueAJ, valueAK, relationTypesValue, valueAL) {
      relationTypesValue = relationTypesValue || this.components.find(function (item60) {
        return item60.type === valueAE;
      }) || {};
      valueAG = this.normalizeDataPointConfiguration(valueAE, valueAG);
      var resolveNodeRelationTypesValue = this.resolveNodeRelationTypes(valueAE, valueAG, relationTypesValue.relationTypes, relationTypesValue.relationTypeDynamics),
        nodeColorValue2 = this.nodeColor(this.componentCategory(relationTypesValue), valueAE);
      return this.graph.addNode({
        id: valueAK,
        x: valueAH,
        y: valueAJ,
        width: 184,
        height: 62,
        shape: "rect",
        ports: this.ports(relationTypesValue),
        attrs: {
          body: {
            fill: nodeColorValue2.fill,
            stroke: nodeColorValue2.stroke,
            strokeWidth: 1.5,
            rx: 10,
            ry: 10
          },
          label: {
            text: valueAF,
            fill: "#21313c",
            fontSize: 13,
            fontWeight: 600,
            refX: 92,
            refY: 31,
            textAnchor: "middle",
            textVerticalAnchor: "middle"
          }
        },
        data: {
          type: valueAE,
          name: valueAF,
          configuration: valueAG,
          fields: relationTypesValue.fields || [],
          toolOptions: relationTypesValue.toolOptions || [],
          aiProviders: relationTypesValue.aiProviders || [],
          aiEmbeddingProviders: relationTypesValue.aiEmbeddingProviders || [],
          relationTypes: resolveNodeRelationTypesValue,
          relationTypeDynamics: Boolean(relationTypesValue.relationTypeDynamics),
          relationTypeAllowCreate: Boolean(relationTypesValue.relationTypeAllowCreate),
          relationTypeLabels: relationTypesValue.relationTypeLabels || {},
          notInput: Boolean(relationTypesValue.notInput || "ec" === relationTypesValue.componentKind),
          notOutput: Boolean(relationTypesValue.notOutput),
          nodeType: relationTypesValue.nodeType || ("ec" === relationTypesValue.componentKind ? "endpoint-node" : "simple-node"),
          componentKind: relationTypesValue.componentKind || "",
          routerForm: relationTypesValue.routerForm || relationTypesValue.router || null,
          routers: relationTypesValue.routers || [],
          additionalInfo: valueAL || {}
        }
      });
    },
    selectNode: function (getDataValue2) {
      var componentInstance40 = this;
      this.selectedNode = getDataValue2;
      this.selectedEdge = null;
      var getDataValue3 = getDataValue2.getData(),
        computedValue4 = extendsHelper({}, getDataValue3.configuration || {});
      (getDataValue3.fields || []).forEach(function (item61) {
        !Object.prototype.hasOwnProperty.call(computedValue4, item61.name) && componentInstance40.hasOfficialDefault(item61.defaultValue) && (computedValue4[item61.name] = componentInstance40.cloneFieldValue(item61.defaultValue));
      });
      this.nodeForm = {
        type: getDataValue3.type,
        name: getDataValue3.name,
        configuration: computedValue4,
        fields: getDataValue3.fields || [],
        toolOptions: getDataValue3.toolOptions || [],
        aiProviders: getDataValue3.aiProviders || [],
        aiEmbeddingProviders: getDataValue3.aiEmbeddingProviders || [],
        relationTypes: getDataValue3.relationTypes || [],
        relationTypeDynamics: Boolean(getDataValue3.relationTypeDynamics),
        relationTypeAllowCreate: Boolean(getDataValue3.relationTypeAllowCreate),
        relationTypeLabels: getDataValue3.relationTypeLabels || {},
        componentKind: getDataValue3.componentKind || "",
        routerForm: JSON.parse(JSON.stringify(getDataValue3.routerForm || null)),
        routers: JSON.parse(JSON.stringify(getDataValue3.routers || [])),
        additionalInfo: JSON.parse(JSON.stringify(getDataValue3.additionalInfo || {}))
      };
      this.syncProviderModelOptions(computedValue4.provider);
      JSON.stringify(computedValue4) !== JSON.stringify(getDataValue3.configuration || {}) && getDataValue2.setData(extendsHelper(extendsHelper({}, getDataValue3), {}, {
        configuration: computedValue4
      }));
      this.propertiesVisible = true;
      this.$nextTick(function () {
        return componentInstance40.updateNodeActionPosition();
      });
    },
    updateNodeActionPosition: function () {
      if (this.graph && this.selectedNode && this.$refs.designer) {
        var localToClientValue = this.graph.localToClient(this.selectedNode.getBBox()),
          getBoundingClientRectValue = this.$refs.designer.getBoundingClientRect(),
          computedValue5 = localToClientValue.y - getBoundingClientRectValue.top >= 52;
        this.nodeActionStyle = {
          visibility: "visible",
          left: "".concat(localToClientValue.x - getBoundingClientRectValue.left + localToClientValue.width / 2, "px"),
          top: "".concat(computedValue5 ? localToClientValue.y - getBoundingClientRectValue.top - 8 : localToClientValue.y - getBoundingClientRectValue.top + localToClientValue.height + 8, "px"),
          transform: computedValue5 ? "translate(-50%, -100%)" : "translate(-50%, 0)"
        };
      } else this.nodeActionStyle = {
        visibility: "hidden"
      };
    },
    editSelectedNode: function () {
      this.selectedNode && (this.propertiesVisible = true, this.selectNode(this.selectedNode), this.resizeGraph());
    },
    runSelectedNode: function (valueAM) {
      var componentInstance41 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue14() {
        var localValue41, localValue42, localValue43, localValue44;
        return regeneratorRuntime.a().wrap(function (prevValue12) {
          for (;;) switch (prevValue12.prev = prevValue12.next) {
            case 0:
              if (componentInstance41.current && componentInstance41.selectedNode && !componentInstance41.selectedNodeIsEndpoint && !componentInstance41.nodeExecuting) {
                prevValue12.next = 2;
                break;
              }
              return prevValue12.abrupt("return");
            case 2:
              if (componentInstance41.validateRequiredFields()) {
                prevValue12.next = 4;
                break;
              }
              return prevValue12.abrupt("return");
            case 4:
              return componentInstance41.nodeExecuting = true, componentInstance41.nodeExecutionMode = valueAM ? "only" : "from", prevValue12.prev = 6, prevValue12.next = 9, componentInstance41.realtimeDebugRequest("node");
            case 9:
              if (localValue41 = prevValue12.sent) {
                prevValue12.next = 12;
                break;
              }
              return prevValue12.abrupt("return");
            case 12:
              return localValue42 = extendsHelper(extendsHelper({}, localValue41), {}, {
                startNodeId: componentInstance41.selectedNode.id,
                onlyNode: valueAM
              }), prevValue12.next = 15, flowApi.flowTrigger(componentInstance41.current.FlowUuid || "", localValue42, componentInstance41.buildDSL());
            case 15:
              (localValue43 = prevValue12.sent).data.code === 0 ? componentInstance41.$message.success(componentInstance41.$t(valueAM ? "FlowManager.runOnlyNodeSuccess" : "FlowManager.runFromNodeSuccess")) : componentInstance41.$message.error(localValue43.data.msg || componentInstance41.$t("FlowManager.nodeRunFailed"));
              prevValue12.next = 23;
              break;
            case 19:
              prevValue12.prev = 19;
              prevValue12.t0 = prevValue12.catch(6);
              localValue44 = prevValue12.t0.response && prevValue12.t0.response.data;
              componentInstance41.$message.error(localValue44 && localValue44.msg || prevValue12.t0.message || componentInstance41.$t("FlowManager.nodeRunFailed"));
            case 23:
              return prevValue12.prev = 23, componentInstance41.nodeExecuting = false, componentInstance41.nodeExecutionMode = "", prevValue12.finish(23);
            case 27:
            case "end":
              return prevValue12.stop();
          }
        }, resolveValue14, null, [[6, 19, 23, 27]]);
      }))();
    },
    applyNodeForm: function () {
      if (this.selectedNode) {
        var nodeFormValue = this.nodeForm,
          typeValue = nodeFormValue.type,
          nameValue = nodeFormValue.name,
          configurationValue = nodeFormValue.configuration,
          fieldsValue = nodeFormValue.fields,
          toolOptionsValue = nodeFormValue.toolOptions,
          aiProvidersValue = nodeFormValue.aiProviders,
          aiEmbeddingProvidersValue = nodeFormValue.aiEmbeddingProviders,
          additionalInfoValue = nodeFormValue.additionalInfo,
          componentKindValue = nodeFormValue.componentKind,
          routerFormValue2 = nodeFormValue.routerForm,
          routersValue = nodeFormValue.routers,
          relationTypeDynamicsValue = nodeFormValue.relationTypeDynamics,
          relationTypeAllowCreateValue = nodeFormValue.relationTypeAllowCreate,
          relationTypeLabelsValue = nodeFormValue.relationTypeLabels,
          getDataValue4 = this.selectedNode.getData(),
          resolveNodeRelationTypesValue2 = this.resolveNodeRelationTypes(typeValue, configurationValue, this.nodeForm.relationTypes || getDataValue4.relationTypes, relationTypeDynamicsValue);
        this.nodeForm.relationTypes = resolveNodeRelationTypesValue2;
        this.selectedNode.setData(extendsHelper(extendsHelper({}, getDataValue4), {}, {
          type: typeValue,
          name: nameValue,
          configuration: configurationValue,
          fields: fieldsValue,
          toolOptions: toolOptionsValue,
          aiProviders: aiProvidersValue,
          aiEmbeddingProviders: aiEmbeddingProvidersValue,
          additionalInfo: additionalInfoValue,
          componentKind: componentKindValue,
          routerForm: routerFormValue2,
          routers: routersValue,
          relationTypes: resolveNodeRelationTypesValue2,
          relationTypeDynamics: relationTypeDynamicsValue,
          relationTypeAllowCreate: relationTypeAllowCreateValue,
          relationTypeLabels: relationTypeLabelsValue
        }));
        this.selectedNode.attr("label/text", nameValue);
      }
    },
    resolveNodeRelationTypes: function (valueAN, casesValue, valueAP, valueAQ) {
      var derivedList5 = (Array.isArray(valueAP) ? valueAP : []).map(function (item62) {
        return "object" === typeofValue(item62) ? item62.value : item62;
      }).filter(Boolean);
      if (!valueAQ || !["switch", "inclusive"].includes(valueAN)) return toConsumableArray(new Set(derivedList5));
      var derivedList6 = (Array.isArray(casesValue && casesValue.cases) ? casesValue.cases : []).map(function (item63) {
        return item63 && null != item63.then ? String(item63.then).trim() : "";
      }).filter(Boolean);
      return toConsumableArray(new Set([].concat(toConsumableArray(derivedList6), ["Default", "Failure"])));
    },
    isMultiDataPointType: function (valueAR) {
      return ["ism/deviceInput", "ism/realtimeAlarm", "ism/historyData", "ism/historyAlarm", "ism/staleDetector", "ism/historyStats"].includes(valueAR);
    },
    dataPointName: function (valueAS) {
      return valueAS && this.$te && this.$te(valueAS) ? this.$t(valueAS) : valueAS || "";
    },
    normalizeDataPointConfiguration: function (valueAT, valueAU) {
      var computedValue6 = extendsHelper({}, valueAU || {});
      if (!this.isMultiDataPointType(valueAT)) return computedValue6;
      var selectedValue73 = Array.isArray(computedValue6.dataUuids) ? computedValue6.dataUuids : computedValue6.dataUuid ? [computedValue6.dataUuid] : [];
      return computedValue6.dataUuids = toConsumableArray(new Set(selectedValue73.filter(Boolean))), delete computedValue6.dataUuid, computedValue6;
    },
    openDevicePointSelector: function () {
      var componentInstance42 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue15() {
        var localValue45, localValue46, localValue47, localValue48;
        return regeneratorRuntime.a().wrap(function (prevValue13) {
          for (;;) switch (prevValue13.prev = prevValue13.next) {
            case 0:
              if (localValue45 = componentInstance42.nodeForm.configuration || {}, localValue46 = componentInstance42.nodeForm.additionalInfo || {}, localValue47 = localValue46.deviceDataBinding || localValue46.deviceOutputBinding || {}, localValue48 = Array.isArray(localValue45.dataUuids) ? localValue45.dataUuids : localValue45.dataUuid ? [localValue45.dataUuid] : [], componentInstance42.devicePointForm = {
                deviceUuid: localValue45.deviceUuid || "",
                dataUuid: componentInstance42.deviceDataMultiSelect ? "" : localValue48[0] || "",
                dataUuids: componentInstance42.deviceDataMultiSelect ? toConsumableArray(localValue48) : [],
                deviceName: localValue47.deviceName || "",
                dataName: localValue47.dataName || "",
                unit: localValue47.unit || "",
                dataPoints: Array.isArray(localValue47.dataPoints) ? toConsumableArray(localValue47.dataPoints) : []
              }, componentInstance42.devicePointVisible = true, componentInstance42.outputDeviceTree.length) {
                prevValue13.next = 9;
                break;
              }
              return prevValue13.next = 9, componentInstance42.loadOutputDeviceTree();
            case 9:
              if (!componentInstance42.devicePointForm.deviceUuid || componentInstance42.deviceOnlyBindingNode) {
                prevValue13.next = 12;
                break;
              }
              return prevValue13.next = 12, componentInstance42.loadOutputDataPoints(componentInstance42.devicePointForm.deviceUuid);
            case 12:
            case "end":
              return prevValue13.stop();
          }
        }, resolveValue15);
      }))();
    },
    loadOutputDeviceTree: function () {
      var componentInstance43 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue16() {
        var localValue49, localValue50;
        return regeneratorRuntime.a().wrap(function (prevValue14) {
          for (;;) switch (prevValue14.prev = prevValue14.next) {
            case 0:
              return componentInstance43.deviceCatalogLoading = true, prevValue14.prev = 1, prevValue14.next = 4, monitorApi.monitorTree();
            case 4:
              localValue49 = prevValue14.sent;
              localValue50 = localValue49.data && localValue49.data.code === 0 && localValue49.data.list || [];
              componentInstance43.outputDeviceTree = componentInstance43.prepareOutputDeviceTree(localValue50);
            case 7:
              return prevValue14.prev = 7, componentInstance43.deviceCatalogLoading = false, prevValue14.finish(7);
            case 10:
            case "end":
              return prevValue14.stop();
          }
        }, resolveValue16, null, [[1,, 7, 10]]);
      }))();
    },
    prepareOutputDeviceTree: function (valueAV) {
      var componentInstance44 = this;
      return (valueAV || []).map(function (item64) {
        return extendsHelper(extendsHelper({}, item64), {}, {
          selectable: Boolean(item64.value && item64.value.type === 1),
          children: componentInstance44.prepareOutputDeviceTree(item64.children || [])
        });
      });
    },
    findOutputDevice: function (valueAW, valueAX) {
      var localValue51,
        computedValue7 = createForOfIteratorHelper(valueAW || []);
      try {
        for (computedValue7.s(); !(localValue51 = computedValue7.n()).done;) {
          var fieldValue = localValue51.value;
          if (fieldValue.key === valueAX) return fieldValue;
          var findOutputDeviceValue3 = this.findOutputDevice(fieldValue.children || [], valueAX);
          if (findOutputDeviceValue3) return findOutputDeviceValue3;
        }
      } catch (localValue52) {
        computedValue7.e(localValue52);
      } finally {
        computedValue7.f();
      }
      return null;
    },
    selectOutputDevice: function (valueAY) {
      var componentInstance45 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue17() {
        var localValue53;
        return regeneratorRuntime.a().wrap(function (prevValue15) {
          for (;;) switch (prevValue15.prev = prevValue15.next) {
            case 0:
              if (localValue53 = componentInstance45.findOutputDevice(componentInstance45.outputDeviceTree, valueAY), componentInstance45.devicePointForm = {
                deviceUuid: valueAY || "",
                dataUuid: "",
                dataUuids: [],
                deviceName: localValue53 ? localValue53.text : "",
                dataName: "",
                unit: "",
                dataPoints: []
              }, componentInstance45.outputDataPoints = [], !valueAY || componentInstance45.deviceOnlyBindingNode) {
                prevValue15.next = 6;
                break;
              }
              return prevValue15.next = 6, componentInstance45.loadOutputDataPoints(valueAY);
            case 6:
            case "end":
              return prevValue15.stop();
          }
        }, resolveValue17);
      }))();
    },
    loadOutputDataPoints: function (valueAZ) {
      var componentInstance46 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue18() {
        var localValue54, localValue55, localValue56, localValue57, localValue58, localValue59;
        return regeneratorRuntime.a().wrap(function (prevValue16) {
          for (;;) switch (prevValue16.prev = prevValue16.next) {
            case 0:
              if (localValue54 = componentInstance46.findOutputDevice(componentInstance46.outputDeviceTree, valueAZ)) {
                prevValue16.next = 3;
                break;
              }
              return prevValue16.abrupt("return");
            case 3:
              return localValue55 = componentInstance46.deviceDataMultiSelect ? toConsumableArray(componentInstance46.devicePointForm.dataUuids || []) : componentInstance46.devicePointForm.dataUuid ? [componentInstance46.devicePointForm.dataUuid] : [], componentInstance46.deviceCatalogLoading = true, prevValue16.prev = 5, localValue56 = localValue54.value || {}, prevValue16.next = 9, monitorApi.k({
                uuid: valueAZ,
                IsRemoveGW: Boolean(localValue56.IsRemoteGw),
                ProjectUuid: localValue56.ProjectUUID || ""
              });
            case 9:
              localValue57 = prevValue16.sent;
              localValue58 = localValue57.data && localValue57.data.code === 0 && localValue57.data.realData || [];
              componentInstance46.outputDataPoints = localValue58.map(function (item65) {
                return {
                  dataUuid: item65.mduid,
                  name: item65.name,
                  value: item65.value,
                  unit: item65.unit || ""
                };
              });
              localValue59 = componentInstance46.outputDataPoints.filter(function (item66) {
                return localValue55.includes(item66.dataUuid);
              });
              componentInstance46.devicePointForm = extendsHelper(extendsHelper({}, componentInstance46.devicePointForm), {}, {
                deviceName: localValue54.text,
                dataUuid: componentInstance46.deviceDataMultiSelect ? "" : localValue59[0] ? localValue59[0].dataUuid : "",
                dataUuids: componentInstance46.deviceDataMultiSelect ? localValue59.map(function (item67) {
                  return item67.dataUuid;
                }) : [],
                dataName: localValue59[0] ? localValue59[0].name : "",
                unit: localValue59[0] ? localValue59[0].unit : "",
                dataPoints: localValue59.map(function (item68) {
                  return {
                    dataUuid: item68.dataUuid,
                    dataName: item68.name,
                    unit: item68.unit
                  };
                })
              });
            case 14:
              return prevValue16.prev = 14, componentInstance46.deviceCatalogLoading = false, prevValue16.finish(14);
            case 17:
            case "end":
              return prevValue16.stop();
          }
        }, resolveValue18, null, [[5,, 14, 17]]);
      }))();
    },
    selectOutputPoint: function (valueBA) {
      var selectedValue74 = this.deviceDataMultiSelect ? Array.isArray(valueBA) ? valueBA : [] : valueBA ? [valueBA] : [],
        derivedList7 = this.outputDataPoints.filter(function (item69) {
          return selectedValue74.includes(item69.dataUuid);
        });
      this.devicePointForm = extendsHelper(extendsHelper({}, this.devicePointForm), {}, {
        dataUuid: this.deviceDataMultiSelect ? "" : selectedValue74[0] || "",
        dataUuids: this.deviceDataMultiSelect ? selectedValue74 : [],
        dataName: derivedList7[0] ? derivedList7[0].name : "",
        unit: derivedList7[0] ? derivedList7[0].unit : "",
        dataPoints: derivedList7.map(function (item70) {
          return {
            dataUuid: item70.dataUuid,
            dataName: item70.name,
            unit: item70.unit
          };
        })
      });
    },
    confirmDevicePoint: function () {
      var devicePointFormValue = this.devicePointForm,
        selectedValue75 = this.deviceDataMultiSelect ? devicePointFormValue.dataUuids || [] : devicePointFormValue.dataUuid ? [devicePointFormValue.dataUuid] : [];
      if (!devicePointFormValue.deviceUuid || !this.deviceOnlyBindingNode && !selectedValue75.length) return this.$message.warning(this.$t(this.deviceOnlyBindingNode ? "FlowManager.deviceRequired" : "FlowManager.dataPointRequired"));
      this.$set(this.nodeForm.configuration, "deviceUuid", devicePointFormValue.deviceUuid);
      this.deviceOnlyBindingNode ? (this.$delete(this.nodeForm.configuration, "dataUuid"), this.$delete(this.nodeForm.configuration, "dataUuids")) : this.deviceDataMultiSelect ? (this.$set(this.nodeForm.configuration, "dataUuids", toConsumableArray(selectedValue75)), this.$delete(this.nodeForm.configuration, "dataUuid")) : (this.$set(this.nodeForm.configuration, "dataUuid", selectedValue75[0]), this.$delete(this.nodeForm.configuration, "dataUuids"));
      this.nodeForm.additionalInfo || this.$set(this.nodeForm, "additionalInfo", {});
      this.$set(this.nodeForm.additionalInfo, "deviceDataBinding", {
        deviceName: devicePointFormValue.deviceName,
        dataName: devicePointFormValue.dataName,
        unit: devicePointFormValue.unit,
        dataPoints: devicePointFormValue.dataPoints || []
      });
      this.nodeForm.additionalInfo.deviceOutputBinding && this.$delete(this.nodeForm.additionalInfo, "deviceOutputBinding");
      this.applyNodeForm();
      this.devicePointVisible = false;
    },
    deleteSelected: function () {
      var selectedValue76 = this.getGraphSelectedCell("node") || this.selectedNode;
      selectedValue76 && this.graph && this.graph.getCellById(selectedValue76.id) && (this.graph.removeNode(selectedValue76), this.clearGraphSelection());
    },
    buildDSL: function () {
      var getNodesValue = this.graph.getNodes(),
        selectedValue77 = this.current.FlowUuid || "draft-".concat(Date.now()),
        derivedList8 = getNodesValue.filter(function (item71) {
          return "ec" !== (item71.getData() || {}).componentKind;
        }).map(function (item72) {
          var getDataValue5 = item72.getData(),
            positionValue = item72.position();
          return {
            id: item72.id,
            type: getDataValue5.type,
            name: getDataValue5.name,
            debugMode: true,
            configuration: getDataValue5.configuration,
            additionalInfo: extendsHelper(extendsHelper({}, getDataValue5.additionalInfo || {}), {}, {
              layoutX: positionValue.x,
              layoutY: positionValue.y
            })
          };
        }),
        valueSet2 = new Set(getNodesValue.filter(function (item73) {
          return "ec" === (item73.getData() || {}).componentKind;
        }).map(function (item74) {
          return item74.id;
        })),
        getEdgesValue = this.graph.getEdges(),
        derivedList9 = getEdgesValue.filter(function (item75) {
          return !valueSet2.has(item75.getSourceCellId()) && !valueSet2.has(item75.getTargetCellId());
        }).map(function (item76) {
          return {
            fromId: item76.getSourceCellId(),
            toId: item76.getTargetCellId(),
            type: (item76.getData() || {}).relation || "Success"
          };
        }),
        derivedList10 = getNodesValue.filter(function (item77) {
          return valueSet2.has(item77.id);
        }).map(function (item78) {
          var getDataValue6 = item78.getData(),
            positionValue2 = item78.position(),
            derivedList11 = getEdgesValue.filter(function (item79) {
              return item79.getSourceCellId() === item78.id;
            }),
            derivedList12 = (getDataValue6.routers || []).map(function (item80) {
              return JSON.parse(JSON.stringify(item80));
            });
          !derivedList12.length && getDataValue6.routerForm && Array.isArray(getDataValue6.routerForm.defaultValue) && (derivedList12 = JSON.parse(JSON.stringify(getDataValue6.routerForm.defaultValue)));
          derivedList12.length || (derivedList12 = [{
            id: "".concat(item78.id, "-router"),
            params: [],
            from: {
              path: getDataValue6.routerForm && getDataValue6.routerForm.hide ? "*" : "",
              configuration: {},
              processors: []
            },
            to: {
              path: "",
              configuration: {},
              processors: []
            }
          }]);
          "endpoint/http" !== getDataValue6.type || Array.isArray(derivedList12[0].params) && derivedList12[0].params.length || (derivedList12[0].params = ["POST"]);
          "endpoint/schedule" === getDataValue6.type && (!Array.isArray(derivedList12[0].params) || derivedList12[0].params.length < 2) && (derivedList12[0].params = ["", ""]);
          var valueSet3 = new Set();
          return derivedList11.forEach(function (item81, itemIndex4) {
            var selectedValue78 = item81.getData() || {},
              selectedValue79 = selectedValue78.routerId || (derivedList12.some(function (item82) {
                return item82 && item82.id === selectedValue78.relation;
              }) ? selectedValue78.relation : ""),
              selectedValue80 = derivedList12.find(function (item83) {
                return item83 && item83.id === selectedValue79;
              }) || derivedList12[itemIndex4] || JSON.parse(JSON.stringify(derivedList12[0]));
            selectedValue80.id = selectedValue80.id || "".concat(item78.id, "-router-").concat(itemIndex4 + 1);
            selectedValue80.from = selectedValue80.from || {
              path: "",
              configuration: {},
              processors: []
            };
            selectedValue80.to = selectedValue80.to || {
              configuration: {},
              processors: []
            };
            "endpoint/mcpServer" === getDataValue6.type && (selectedValue80.params = Array.isArray(selectedValue80.params) ? selectedValue80.params : [], selectedValue80.params[0] || (selectedValue80.params[0] = selectedValue80.from.desc || selectedValue80.from.configuration && selectedValue80.from.configuration.description || ""), selectedValue80.params[1] || (selectedValue80.params[1] = selectedValue80.from.inputSchema || ""), delete selectedValue80.from.desc, delete selectedValue80.from.inputSchema);
            selectedValue80.to.path = "".concat(selectedValue77, ":").concat(item81.getTargetCellId());
            var findIndexValue = derivedList12.findIndex(function (item84) {
              return item84 && item84.id === selectedValue80.id;
            });
            findIndexValue >= 0 ? derivedList12[findIndexValue] = selectedValue80 : derivedList12.push(selectedValue80);
            valueSet3.add(selectedValue80.id);
          }), derivedList12 = derivedList12.filter(function (item85) {
            if (valueSet3.has(item85 && item85.id)) return true;
            var selectedValue81 = item85 && item85.to && (item85.to.path || item85.to.to);
            return Boolean(selectedValue81 && !/^node:/.test(selectedValue81) && !String(selectedValue81).startsWith("".concat(selectedValue77, ":")));
          }), {
            id: item78.id,
            type: getDataValue6.type,
            name: getDataValue6.name,
            debugMode: true,
            configuration: getDataValue6.configuration,
            additionalInfo: extendsHelper(extendsHelper({}, getDataValue6.additionalInfo || {}), {}, {
              layoutX: positionValue2.x,
              layoutY: positionValue2.y
            }),
            processors: [],
            routers: derivedList12
          };
        });
      return JSON.stringify({
        ruleChain: {
          id: selectedValue77,
          name: this.current.Name,
          root: true
        },
        metadata: {
          nodes: derivedList8,
          connections: derivedList9,
          endpoints: derivedList10
        }
      }, null, 2);
    },
    loadDSL: function (valueBB) {
      var componentInstance47 = this;
      if (this.clearDebugPlayback(), this.graph.clearCells(), valueBB) try {
        var parsedData = JSON.parse(valueBB);
        (parsedData.metadata.nodes || []).forEach(function (item86, itemIndex5) {
          return componentInstance47.addNode(item86.type, item86.name, item86.configuration || {}, null != item86.x ? item86.x : item86.additionalInfo && null != item86.additionalInfo.layoutX ? item86.additionalInfo.layoutX : 180 + 220 * itemIndex5, null != item86.y ? item86.y : item86.additionalInfo && null != item86.additionalInfo.layoutY ? item86.additionalInfo.layoutY : 180, item86.id, null, item86.additionalInfo);
        });
        (parsedData.metadata.endpoints || []).forEach(function (item87, itemIndex6) {
          return componentInstance47.addNode(item87.type, item87.name, item87.configuration || {}, null != item87.x ? item87.x : item87.additionalInfo && null != item87.additionalInfo.layoutX ? item87.additionalInfo.layoutX : 80, null != item87.y ? item87.y : item87.additionalInfo && null != item87.additionalInfo.layoutY ? item87.additionalInfo.layoutY : 120 + 90 * itemIndex6, item87.id, extendsHelper(extendsHelper({}, componentInstance47.components.find(function (item88) {
            return item88.type === item87.type;
          }) || {}), {}, {
            componentKind: "ec",
            routers: item87.routers || []
          }), item87.additionalInfo);
        });
        (parsedData.metadata.connections || []).forEach(function (item89) {
          var selectedValue82 = item89.type || "Success",
            addEdgeValue2 = componentInstance47.graph.addEdge({
              source: {
                cell: item89.fromId,
                port: "out"
              },
              target: {
                cell: item89.toId,
                port: "in"
              },
              data: {
                relation: selectedValue82
              },
              attrs: {
                line: {
                  stroke: "#909090",
                  strokeWidth: 2,
                  targetMarker: {
                    name: "block",
                    width: 8,
                    height: 6
                  }
                }
              }
            });
          componentInstance47.updateEdgeLabel(addEdgeValue2, selectedValue82);
        });
        (parsedData.metadata.endpoints || []).forEach(function (item90) {
          return (item90.routers || []).forEach(function (item91) {
            var selectedValue83 = item91.to && (item91.to.path || item91.to.to) || "",
              matchValue = selectedValue83.match(/^node:(.+)$/),
              selectedValue84 = matchValue ? matchValue[1] : selectedValue83.includes(":") ? selectedValue83.split(":").pop() : "";
            selectedValue84 && componentInstance47.graph.getCellById(selectedValue84) && componentInstance47.graph.addEdge({
              source: {
                cell: item90.id,
                port: "out"
              },
              target: {
                cell: selectedValue84,
                port: "in"
              },
              data: {
                relation: item91.id || "",
                routerId: item91.id || ""
              },
              labels: [{
                attrs: {
                  label: {
                    text: componentInstance47.endpointRouterLabel(item91, item90.type),
                    fill: "#0759a5"
                  },
                  body: {
                    fill: "#fff",
                    stroke: "#0759a5",
                    rx: 10,
                    ry: 10
                  }
                }
              }],
              attrs: {
                line: {
                  stroke: "#909090",
                  strokeWidth: 2,
                  targetMarker: {
                    name: "block",
                    width: 8,
                    height: 6
                  }
                }
              }
            });
          });
        });
      } catch (localValue60) {
        this.$message.error(this.$t("FlowManager.parseFailed"));
      }
    },
    saveCurrent: function () {
      var localValue61 = arguments,
        componentInstance48 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue19() {
        var localValue62, localValue63, localValue64, localValue65;
        return regeneratorRuntime.a().wrap(function (prevValue17) {
          for (;;) switch (prevValue17.prev = prevValue17.next) {
            case 0:
              if (localValue62 = localValue61.length > 0 && void 0 !== localValue61[0] ? localValue61[0] : {}, componentInstance48.current) {
                prevValue17.next = 3;
                break;
              }
              return prevValue17.abrupt("return", componentInstance48.newFlow());
            case 3:
              return localValue63 = false !== localValue62.notifyDraft, componentInstance48.saving = true, prevValue17.prev = 5, prevValue17.next = 8, flowApi.flowSave(extendsHelper(extendsHelper({}, componentInstance48.current), {}, {
                DraftJSON: componentInstance48.buildDSL()
              }));
            case 8:
              if ((localValue64 = prevValue17.sent).data.code !== 0) {
                prevValue17.next = 15;
                break;
              }
              return componentInstance48.current = localValue64.data.data, localValue63 && componentInstance48.$message.success(componentInstance48.$t("FlowManager.saveDraftSuccess")), prevValue17.next = 14, componentInstance48.refresh();
            case 14:
              return prevValue17.abrupt("return", true);
            case 15:
              return componentInstance48.$message.error(localValue64.data.msg || componentInstance48.$t("FlowManager.requestFailed")), prevValue17.abrupt("return", false);
            case 19:
              return prevValue17.prev = 19, prevValue17.t0 = prevValue17.catch(5), localValue65 = prevValue17.t0.response && prevValue17.t0.response.data, componentInstance48.$message.error(localValue65 && localValue65.msg || prevValue17.t0.message || componentInstance48.$t("FlowManager.requestFailed")), prevValue17.abrupt("return", false);
            case 24:
              return prevValue17.prev = 24, componentInstance48.saving = false, prevValue17.finish(24);
            case 27:
            case "end":
              return prevValue17.stop();
          }
        }, resolveValue19, null, [[5, 19, 24, 27]]);
      }))();
    },
    validateCurrent: function () {
      var componentInstance49 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue20() {
        var localValue66, localValue67;
        return regeneratorRuntime.a().wrap(function (prevValue18) {
          for (;;) switch (prevValue18.prev = prevValue18.next) {
            case 0:
              if (componentInstance49.validateRequiredFields()) {
                prevValue18.next = 2;
                break;
              }
              return prevValue18.abrupt("return");
            case 2:
              return prevValue18.prev = 2, prevValue18.next = 5, flowApi.flowValidate(componentInstance49.current.FlowUuid, componentInstance49.buildDSL());
            case 5:
              (localValue66 = prevValue18.sent).data.code === 0 ? componentInstance49.$message.success(componentInstance49.$t("FlowManager.validateSuccess")) : componentInstance49.$message.error(localValue66.data.msg || componentInstance49.$t("FlowManager.requestFailed"));
              prevValue18.next = 13;
              break;
            case 9:
              prevValue18.prev = 9;
              prevValue18.t0 = prevValue18.catch(2);
              localValue67 = prevValue18.t0.response && prevValue18.t0.response.data;
              componentInstance49.$message.error(localValue67 && localValue67.msg || prevValue18.t0.message || componentInstance49.$t("FlowManager.requestFailed"));
            case 13:
            case "end":
              return prevValue18.stop();
          }
        }, resolveValue20, null, [[2, 9]]);
      }))();
    },
    publishCurrent: function () {
      var componentInstance50 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue21() {
        var localValue68, localValue69;
        return regeneratorRuntime.a().wrap(function (prevValue19) {
          for (;;) switch (prevValue19.prev = prevValue19.next) {
            case 0:
              if (componentInstance50.validateRequiredFields()) {
                prevValue19.next = 2;
                break;
              }
              return prevValue19.abrupt("return");
            case 2:
              return prevValue19.next = 4, componentInstance50.saveCurrent({
                notifyDraft: false
              });
            case 4:
              if (prevValue19.sent) {
                prevValue19.next = 6;
                break;
              }
              return prevValue19.abrupt("return");
            case 6:
              return prevValue19.prev = 6, prevValue19.next = 9, flowApi.flowPublish(componentInstance50.current.FlowUuid);
            case 9:
              (localValue68 = prevValue19.sent).data.code === 0 ? (componentInstance50.current = localValue68.data.data, componentInstance50.$message.success(componentInstance50.$t("FlowManager.publishSuccess")), componentInstance50.refresh()) : componentInstance50.$message.error(localValue68.data.msg || componentInstance50.$t("FlowManager.requestFailed"));
              prevValue19.next = 17;
              break;
            case 13:
              prevValue19.prev = 13;
              prevValue19.t0 = prevValue19.catch(6);
              localValue69 = prevValue19.t0.response && prevValue19.t0.response.data;
              componentInstance50.$message.error(localValue69 && localValue69.msg || prevValue19.t0.message || componentInstance50.$t("FlowManager.requestFailed"));
            case 17:
            case "end":
              return prevValue19.stop();
          }
        }, resolveValue21, null, [[6, 13]]);
      }))();
    },
    stopCurrent: function () {
      var componentInstance51 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue22() {
        return regeneratorRuntime.a().wrap(function (prevValue20) {
          for (;;) switch (prevValue20.prev = prevValue20.next) {
            case 0:
              return prevValue20.next = 2, flowApi.flowDisable(componentInstance51.current.FlowUuid);
            case 2:
              prevValue20.sent.data.code === 0 && (componentInstance51.current.Status = 0, componentInstance51.$message.success(componentInstance51.$t("FlowManager.disableSuccess")), componentInstance51.refresh());
            case 4:
            case "end":
              return prevValue20.stop();
          }
        }, resolveValue22);
      }))();
    },
    stopFlow: function (flowUuidValue4) {
      var componentInstance52 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue23() {
        return regeneratorRuntime.a().wrap(function (prevValue21) {
          for (;;) switch (prevValue21.prev = prevValue21.next) {
            case 0:
              return prevValue21.next = 2, flowApi.flowDisable(flowUuidValue4.FlowUuid);
            case 2:
              prevValue21.sent.data.code === 0 && (flowUuidValue4.Status = 0, componentInstance52.$message.success(componentInstance52.$t("FlowManager.disableSuccess")), componentInstance52.refresh());
            case 4:
            case "end":
              return prevValue21.stop();
          }
        }, resolveValue23);
      }))();
    },
    removeFlow: function (flowUuidValue5) {
      var componentInstance53 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue24() {
        return regeneratorRuntime.a().wrap(function (prevValue22) {
          for (;;) switch (prevValue22.prev = prevValue22.next) {
            case 0:
              return prevValue22.next = 2, flowApi.flowDelete(flowUuidValue5.FlowUuid);
            case 2:
              prevValue22.sent.data.code === 0 && (componentInstance53.current && componentInstance53.current.FlowUuid === flowUuidValue5.FlowUuid && (componentInstance53.current = null, componentInstance53.graph.clearCells()), componentInstance53.refresh());
            case 4:
            case "end":
              return prevValue22.stop();
          }
        }, resolveValue24);
      }))();
    },
    componentLabel: function (recordF) {
      var getEndpointLabelValue = endpointLabels.getEndpointLabel(this.$i18n.locale, recordF.type);
      if (getEndpointLabelValue) return getEndpointLabelValue;
      if (recordF.labelCn) return endpointI18nMessages.localizeEndpointText(this.$i18n.locale, recordF.labelCn, recordF.label);
      var derivedList13 = "FlowManager.components.".concat(recordF.type),
        $tValue2 = this.$t(derivedList13);
      if ($tValue2 !== derivedList13) return $tValue2;
      var aiMcpClientRecord = {
        "ai/mcpClient": "MCP Client",
        "ci/gitClone": "Git Clone",
        "ci/gitCommit": "Git Commit",
        "ci/gitCreateTag": "Git Create Tag",
        "ci/gitLog": "Git Log",
        "ci/gitPush": "Git Push",
        "ci/ps": "PowerShell",
        "x/modbus": "Modbus",
        "x/opcuaRead": "OPC UA Read",
        "x/opcuaWrite": "OPC UA Write",
        "x/serialControl": "Serial Control",
        "x/serialIn": "Serial Input",
        "x/serialOut": "Serial Output",
        "x/serialRequest": "Serial Request"
      };
      return aiMcpClientRecord[recordF.type] ? aiMcpClientRecord[recordF.type] : (String(recordF.type || "").split("/").pop() || recordF.label || recordF.type || "").replace(/Node$/i, "").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z])([A-Z][a-z])/g, "$1 $2").replace(/\bopcua\b/gi, "OPC UA").replace(/\bmcp\b/gi, "MCP").replace(/\bmqtt\b/gi, "MQTT").replace(/\bhttp\b/gi, "HTTP").replace(/\bgrpc\b/gi, "gRPC").replace(/\bapi\b/gi, "API").replace(/^./, function (leftItem5) {
        return leftItem5.toUpperCase();
      });
    },
    componentCategory: function (recordG) {
      if ("ec" === recordG.componentKind) return "endpoint";
      var normalizedText4 = String(recordG.type || "").toLowerCase(),
        normalizedText5 = String(recordG.category || "").toLowerCase(),
        normalizedText6 = String(recordG.sourceCategory || normalizedText5).toLowerCase();
      return normalizedText4.indexOf("ism/") === 0 ? "ism" : normalizedText4.indexOf("ai/") === 0 ? "ai" : normalizedText4.indexOf("ci/") === 0 ? "ci" : normalizedText6.indexOf("iot/") >= 0 || normalizedText4.indexOf("iot/") === 0 ? "iot" : normalizedText6.indexOf("stats/") === 0 ? "stats" : normalizedText6.indexOf("storage/") === 0 ? "storage" : normalizedText6.indexOf("file/") === 0 ? "file" : normalizedText6.indexOf("knowledge/") === 0 ? "knowledge" : ["filter", "transform", "action", "external", "endpoint", "ism"].indexOf(normalizedText5) >= 0 ? normalizedText5 : "flow" === normalizedText5 || "common" === normalizedText5 ? "flow" : "filter" === normalizedText6 || /(^|\/)filter(\/|$)/.test(normalizedText6) ? "filter" : "transform" === normalizedText6 || /(^|\/)transform(\/|$)/.test(normalizedText6) ? "transform" : "flow" === normalizedText6 || "common" === normalizedText6 || /(^|\/)(flow|common)(\/|$)/.test(normalizedText6) ? "flow" : "action" === normalizedText6 || /(^|\/)action(\/|$)/.test(normalizedText6) || normalizedText4.indexOf("ci/") === 0 ? "action" : "endpoint" === normalizedText6 || /(^|\/)endpoint(\/|$)/.test(normalizedText6) ? "endpoint" : "external" === normalizedText6 || /(^|\/)external(\/|$)/.test(normalizedText6) || normalizedText4.indexOf("x/") === 0 || normalizedText4.indexOf("ai/") === 0 ? "external" : "other";
    },
    componentSourceLabel: function (recordH) {
      return recordH.type || recordH.sourceCategory || "";
    },
    componentIcon: function (recordJ) {
      var normalizedText7 = String(recordJ.type || "").toLowerCase();
      return normalizedText7.indexOf("ci/") === 0 ? "code" : normalizedText7.indexOf("modbus") >= 0 || normalizedText7.indexOf("opcua") >= 0 ? "deployment-unit" : normalizedText7.indexOf("serial") >= 0 ? "usb" : this.categoryIcon(this.componentCategory(recordJ));
    },
    fieldIsRequired: function (requiredValue) {
      return Boolean(requiredValue && (requiredValue.required || (requiredValue.rules || []).some(function (item92) {
        return item92 && item92.required;
      })));
    },
    fieldRulesValid: function (rulesValue, valueBC) {
      return (rulesValue.rules || []).every(function (item93) {
        if (!item93 || item93.required) return true;
        if ("number" === item93.type) return Number.isFinite(Number(valueBC));
        if ("integer" === item93.type) return Number.isInteger(Number(valueBC));
        if (item93.pattern) try {
          return new RegExp(item93.pattern).test(String(valueBC));
        } catch (localValue70) {
          return true;
        }
        return true;
      });
    },
    validJson: function (valueBD) {
      if (valueBD && "object" === typeofValue(valueBD)) return true;
      try {
        return JSON.parse(String(valueBD)), true;
      } catch (localValue71) {
        return false;
      }
    },
    fieldValidationIssue: function (valueBE, valueBF) {
      var localValue72,
        selectedValue85 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : valueBE,
        selectedValue86 = valueBF && "object" === typeofValue(valueBF) ? valueBF : {},
        computedValue8 = createForOfIteratorHelper(valueBE || []);
      try {
        for (computedValue8.s(); !(localValue72 = computedValue8.n()).done;) {
          var fieldValue2 = localValue72.value;
          if (fieldValue2 && !fieldValue2.hide && this.isFieldVisibleForConfiguration(fieldValue2, selectedValue86, selectedValue85)) {
            var memberValue3 = selectedValue86[fieldValue2.name],
              selectedValue87 = null == memberValue3 || "" === memberValue3 || Array.isArray(memberValue3) && !memberValue3.length;
            if (this.fieldIsRequired(fieldValue2) && selectedValue87) return {
              kind: "required",
              field: fieldValue2
            };
            if (!selectedValue87 && !this.fieldRulesValid(fieldValue2, memberValue3)) return {
              kind: "invalid",
              field: fieldValue2
            };
            if (!selectedValue87) {
              var selectedValue88 = fieldValue2.component && fieldValue2.component.type,
                selectedValue89 = Array.isArray(fieldValue2.fields) ? fieldValue2.fields : [];
              if (selectedValue89.length && memberValue3 && "object" === typeofValue(memberValue3) && !Array.isArray(memberValue3)) {
                var fieldValidationIssueValue = this.fieldValidationIssue(selectedValue89, memberValue3, selectedValue85);
                if (fieldValidationIssueValue) return fieldValidationIssueValue;
              }
              var selectedValue90 = "switchNode" === selectedValue88 ? [{
                name: "case",
                label: "Case",
                labelCn: "条件",
                required: true
              }, {
                name: "then",
                label: "Relation",
                labelCn: "输出关系",
                required: true
              }] : "table" === selectedValue88 ? Array.isArray(fieldValue2.component.options) && fieldValue2.component.options.length ? fieldValue2.component.options : selectedValue89 : [];
              if (selectedValue90.length && Array.isArray(memberValue3)) {
                var localValue73,
                  computedValue9 = createForOfIteratorHelper(memberValue3);
                try {
                  for (computedValue9.s(); !(localValue73 = computedValue9.n()).done;) {
                    var fieldValue3 = localValue73.value,
                      fieldValidationIssueValue2 = this.fieldValidationIssue(selectedValue90, fieldValue3 || {}, selectedValue85);
                    if (fieldValidationIssueValue2) return fieldValidationIssueValue2;
                  }
                } catch (localValue74) {
                  computedValue9.e(localValue74);
                } finally {
                  computedValue9.f();
                }
              }
            }
          }
        }
      } catch (localValue75) {
        computedValue8.e(localValue75);
      } finally {
        computedValue8.f();
      }
      return null;
    },
    toolValidationIssue: function (fieldsValue2, valueBG) {
      var componentInstance54 = this,
        findValue2 = (fieldsValue2.fields || []).find(function (item94) {
          return item94 && item94.component && ["tools", "subAgents"].includes(item94.component.type);
        }),
        selectedValue91 = findValue2 && valueBG && valueBG[findValue2.name];
      if (!findValue2 || !Array.isArray(selectedValue91)) return null;
      var localValue76,
        computedValue10 = createForOfIteratorHelper(selectedValue91);
      try {
        var localValue77,
          handleAction3 = function () {
            var fieldValue4 = localValue76.value;
            if (!fieldValue4 || !String(fieldValue4.name || "").trim()) return {
              v: {
                kind: "required",
                field: findValue2
              }
            };
            if ("rulechain" === fieldValue4.type && !fieldValue4.targetId) return {
              v: {
                kind: "required",
                field: findValue2
              }
            };
            if ("builtin" !== fieldValue4.type && fieldValue4.parameters) try {
              JSON.parse(fieldValue4.parameters);
            } catch (localValue78) {
              return {
                v: {
                  kind: "invalid",
                  field: findValue2
                }
              };
            }
            if ("builtin" === fieldValue4.type) {
              var findValue3 = (fieldsValue2.toolOptions || []).find(function (item95) {
                  return String(item95.type || item95.name || "") === String(fieldValue4.name);
                }),
                selectedValue92 = findValue3 && componentInstance54.fieldValidationIssue(findValue3.fields || [], fieldValue4.config || {}, findValue3.fields || []);
              if (selectedValue92) return {
                v: selectedValue92
              };
            }
          };
        for (computedValue10.s(); !(localValue76 = computedValue10.n()).done;) if (localValue77 = handleAction3()) return localValue77.v;
      } catch (localValue79) {
        computedValue10.e(localValue79);
      } finally {
        computedValue10.f();
      }
      return null;
    },
    isFieldVisible: function (valueBH) {
      return this.isFieldVisibleForConfiguration(valueBH, this.nodeForm.configuration || {});
    },
    isFieldVisibleForConfiguration: function (showWhenRefValue, valueBJ) {
      var findValue4 = ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.nodeForm.fields || []) || []).find(function (item96) {
          return item96 && "primary" === item96.ref;
        }),
        selectedValue93 = findValue4 && (valueBJ || {})[findValue4.name],
        booleanValue = Boolean(findValue4 && selectedValue93 && String(selectedValue93).startsWith("ref://"));
      if (showWhenRefValue && showWhenRefValue.showWhenRef && !booleanValue) return false;
      if (booleanValue && showWhenRefValue && ["primary", "shared"].includes(showWhenRefValue.ref)) return false;
      var selectedValue94 = showWhenRefValue && showWhenRefValue.dependsOn;
      if (!selectedValue94) return true;
      var memberValue4 = (valueBJ || {})[selectedValue94.field];
      return !(selectedValue94.notEmpty && (null == memberValue4 || "" === memberValue4 || Array.isArray(memberValue4) && !memberValue4.length)) && !(selectedValue94.empty && null != memberValue4 && "" !== memberValue4 && (!Array.isArray(memberValue4) || memberValue4.length)) && (!Object.prototype.hasOwnProperty.call(selectedValue94, "eq") || memberValue4 === selectedValue94.eq) && (!Object.prototype.hasOwnProperty.call(selectedValue94, "ne") || memberValue4 !== selectedValue94.ne);
    },
    isPrimaryRefField: function (recordK) {
      return Boolean(recordK && this.nodePrimaryRefField && recordK.name === this.nodePrimaryRefField.name);
    },
    fieldText: function (recordL, valueBK) {
      var selectedValue95 = "label" === valueBK ? recordL.labelCn : recordL.descCn;
      if (selectedValue95) {
        var selectedValue96 = ("label" === valueBK ? recordL.label : recordL.desc) || endpointI18nMessages.localizeEndpointMessage("US", this.nodeForm.type, recordL, valueBK);
        return endpointI18nMessages.localizeEndpointText(this.$i18n.locale, selectedValue95, selectedValue96);
      }
      var localizeEndpointMessageValue = endpointI18nMessages.localizeEndpointMessage(this.$i18n.locale, this.nodeForm.type, recordL, valueBK);
      if (localizeEndpointMessageValue) return localizeEndpointMessageValue;
      var derivedList14 = "FlowManager.componentFields.".concat(String(this.nodeForm.type || "").replace(/\//g, "_"), ".").concat(recordL.name, ".").concat(valueBK),
        $tValue3 = this.$t(derivedList14);
      if ($tValue3 !== derivedList14) return $tValue3;
      var selectedValue97 = "label" === valueBK ? recordL.label || recordL.name : recordL.desc || "",
        normalizedText8 = String(selectedValue97).replace(/<[^>]+>/g, "").trim();
      return "HK" === this.$i18n.locale ? endpointI18nMessages.localizeEndpointText("HK", normalizedText8, normalizedText8) : normalizedText8;
    },
    fieldNodeOptions: function (refCanvasEndpointsValue) {
      var componentInstance55 = this,
        flowNodeOptionsValue = this.flowNodeOptions,
        derivedList15 = flowNodeOptionsValue.filter(function (item97) {
          var selectedValue99 = componentInstance55.graph && componentInstance55.graph.getCellById(item97.value);
          return selectedValue99 && "ec" === (selectedValue99.getData() || {}).componentKind;
        }),
        selectedValue98 = refCanvasEndpointsValue && refCanvasEndpointsValue.refCanvasEndpoints;
      if (refCanvasEndpointsValue && "primary" === refCanvasEndpointsValue.ref) {
        if (Array.isArray(refCanvasEndpointsValue.component && refCanvasEndpointsValue.component.options) && refCanvasEndpointsValue.component.options.length) return refCanvasEndpointsValue.component.options;
        if (!Array.isArray(selectedValue98) || !selectedValue98.length || !this.graph) return [];
      } else {
        if (!Array.isArray(selectedValue98) || !selectedValue98.length || !this.graph) return flowNodeOptionsValue;
      }
      var valueSet4 = new Set(selectedValue98);
      return derivedList15.filter(function (item98) {
        var getCellByIdValue10 = componentInstance55.graph.getCellById(item98.value);
        return getCellByIdValue10 && valueSet4.has((getCellByIdValue10.getData() || {}).type);
      });
    },
    fieldOptionText: function (recordM, recordN) {
      var selectedValue100 = recordM && null != recordM.value ? String(recordM.value) : "",
        selectedValue101 = recordM && null != recordM.label ? String(recordM.label) : selectedValue100,
        modeRecord = {
          mode: {
            sliding: ["滑动窗口", "Sliding"],
            tumbling: ["滚动窗口", "Tumbling"]
          },
          action: {
            clear: ["清除告警", "Clear"],
            shield: ["屏蔽告警", "Shield"],
            unshield: ["取消屏蔽", "Unshield"]
          }
        },
        selectedValue102 = recordN && modeRecord[recordN.name] && modeRecord[recordN.name][selectedValue100];
      if (selectedValue102) return endpointI18nMessages.localizeEndpointText(this.$i18n.locale, selectedValue102[0], selectedValue102[1]);
      if ("US" === this.$i18n.locale && /[\u3400-\u9fff]/.test(selectedValue101)) {
        var modeRecord2 = {
          mode: {
            0: "Synchronous (ignore result)",
            1: "Synchronous (merge result)",
            2: "Synchronous (replace result)",
            3: "Asynchronous (ignore result)"
          },
          packetMode: {
            line: "Line",
            fixed: "Fixed length",
            delimiter: "Custom delimiter",
            length_prefix_le: "Little-endian length prefix",
            length_prefix_be: "Big-endian length prefix"
          },
          encode: {
            none: "None",
            hex: "Hex",
            base64: "Base64"
          },
          protocol: {
            tcp: "TCP",
            udp: "UDP"
          },
          outputMode: {
            metadata: "Metadata",
            msg: "Message"
          }
        };
        return recordN && modeRecord2[recordN.name] && modeRecord2[recordN.name][selectedValue100] || {
          chain: "Rule chain",
          global: "Global",
          user: "User",
          assistant: "Assistant",
          Success: "Success",
          Failure: "Failure",
          Stream: "Stream",
          True: "True",
          False: "False",
          GET: "GET",
          POST: "POST",
          PUT: "PUT",
          DELETE: "DELETE",
          PATCH: "PATCH"
        }[selectedValue100] || selectedValue100 || selectedValue101;
      }
      return "HK" === this.$i18n.locale ? endpointI18nMessages.localizeEndpointText("HK", selectedValue101, selectedValue101) : selectedValue101;
    },
    relationText: function (valueBL) {
      var selectedValue103 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
        selectedValue104 = selectedValue103 ? this.graph && this.graph.getCellById(selectedValue103) : this.selectedEdge && this.graph && this.graph.getCellById(this.selectedEdge.getSourceCellId()),
        selectedValue105 = selectedValue104 && (selectedValue104.getData() || {});
      if (selectedValue105 && "ec" === selectedValue105.componentKind) {
        var findValue5 = (selectedValue105.routers || []).find(function (item99) {
          return item99 && item99.id === valueBL;
        });
        return this.endpointRouterLabel(findValue5, selectedValue105.type);
      }
      var selectedValue106 = selectedValue105 && selectedValue105.relationTypeLabels,
        selectedValue107 = selectedValue106 && selectedValue106[valueBL] ? selectedValue106[valueBL] : {
          Success: "成功",
          Pending: "等待",
          Failure: "失败",
          Default: "默认",
          Filtered: "过滤",
          True: "真",
          False: "假",
          PartialFailure: "部分失败",
          Changed: "已变化",
          Unchanged: "未变化",
          Ready: "就绪",
          Confirmed: "已确认",
          Timeout: "超时",
          Online: "在线",
          Offline: "离线",
          Inactive: "未激活",
          Disabled: "已禁用",
          Stale: "数据超时",
          Recovered: "已恢复",
          Good: "质量正常",
          Bad: "质量异常",
          Uncertain: "质量不确定",
          NotFound: "未找到",
          Empty: "无数据",
          window_event: "窗口事件",
          stream_event: "流事件"
        }[valueBL] || valueBL;
      return endpointI18nMessages.localizeEndpointText(this.$i18n.locale, selectedValue107, valueBL);
    },
    setNodeField: function (valueBM, valueBN) {
      if (this.$set(this.nodeForm.configuration, valueBM, valueBN), "provider" === valueBM && valueBN && "custom" !== valueBN) {
        var findValue6 = (("ai/localIntent" === this.nodeForm.type ? this.nodeForm.aiEmbeddingProviders : this.nodeForm.aiProviders) || []).find(function (item100) {
          return item100.id === valueBN;
        });
        if (findValue6) {
          findValue6.url && this.$set(this.nodeForm.configuration, "url", findValue6.url);
          var derivedList16 = (Array.isArray(findValue6.models) ? findValue6.models : []).map(function (item101) {
            return item101 && null != item101.value ? item101.value : item101;
          }).filter(Boolean);
          findValue6.defaultModel ? this.$set(this.nodeForm.configuration, "model", findValue6.defaultModel) : derivedList16.includes(this.nodeForm.configuration.model) || this.$set(this.nodeForm.configuration, "model", derivedList16[0] || "");
        }
      }
      "provider" === valueBM && this.syncProviderModelOptions(valueBN);
      this.applyNodeForm();
    },
    setNodeRefMode: function (valueBP) {
      var nodePrimaryRefFieldValue4 = this.nodePrimaryRefField;
      nodePrimaryRefFieldValue4 && "custom" === valueBP && (this.$set(this.nodeForm.configuration, nodePrimaryRefFieldValue4.name, ""), this.applyNodeForm());
    },
    setSharedRef: function (valueBQ) {
      var nodePrimaryRefFieldValue5 = this.nodePrimaryRefField;
      nodePrimaryRefFieldValue5 && (this.$set(this.nodeForm.configuration, nodePrimaryRefFieldValue5.name, valueBQ ? "ref://".concat(valueBQ) : ""), this.applyNodeForm());
    },
    syncProviderModelOptions: function (valueBR) {
      if (valueBR && "custom" !== valueBR) {
        var findValue7 = (("ai/localIntent" === this.nodeForm.type ? this.nodeForm.aiEmbeddingProviders : this.nodeForm.aiProviders) || []).find(function (item102) {
            return item102.id === valueBR;
          }),
          findIndexValue2 = (this.nodeForm.fields || []).findIndex(function (item103) {
            return "model" === item103.name;
          });
        if (findValue7 && !(findIndexValue2 < 0)) {
          var findIndexValue2Value = this.nodeForm.fields[findIndexValue2];
          this.$set(this.nodeForm.fields, findIndexValue2, extendsHelper(extendsHelper({}, findIndexValue2Value), {}, {
            component: extendsHelper(extendsHelper({}, findIndexValue2Value.component || {}), {}, {
              type: "select",
              options: findValue7.models || []
            })
          }));
        }
      }
    },
    setEndpointRouterField: function (valueBS, valueBT) {
      var selectedValue108 = Array.isArray(this.nodeForm.routers) ? JSON.parse(JSON.stringify(this.nodeForm.routers)) : [],
        selectedValue109 = selectedValue108[0] || {
          id: "".concat(this.selectedNode && this.selectedNode.id, "-router"),
          params: [],
          from: {
            path: "",
            configuration: {},
            processors: []
          },
          to: {
            path: "",
            configuration: {},
            processors: []
          }
        };
      "path" === valueBS ? (selectedValue109.from = selectedValue109.from || {
        configuration: {},
        processors: []
      }, selectedValue109.from.path = valueBT) : selectedValue109[valueBS] = valueBT;
      selectedValue108[0] = selectedValue109;
      this.$set(this.nodeForm, "routers", selectedValue108);
      this.applyNodeForm();
    },
    setEndpointRouteProperty: function (valueBU, valueBV) {
      var selectedValue110 = Array.isArray(this.nodeForm.routers) ? JSON.parse(JSON.stringify(this.nodeForm.routers)) : [],
        selectedValue111 = selectedValue110[0] || {
          id: "".concat(this.selectedNode && this.selectedNode.id, "-router"),
          params: [],
          from: {
            path: "",
            configuration: {},
            processors: []
          },
          to: {
            path: "",
            configuration: {},
            processors: []
          }
        };
      selectedValue111.params = Array.isArray(selectedValue111.params) ? selectedValue111.params : [];
      selectedValue111.from = selectedValue111.from || {
        path: "",
        configuration: {},
        processors: []
      };
      selectedValue111.to = selectedValue111.to || {
        path: "",
        configuration: {},
        processors: []
      };
      selectedValue111.from.configuration = selectedValue111.from.configuration || {};
      selectedValue111.to.configuration = selectedValue111.to.configuration || {};
      "method" === valueBU ? selectedValue111.params[0] = valueBV : "fromProcessors" === valueBU ? selectedValue111.from.processors = Array.isArray(valueBV) ? valueBV : [] : "toProcessors" === valueBU ? selectedValue111.to.processors = Array.isArray(valueBV) ? valueBV : [] : "wait" === valueBU ? selectedValue111.to.wait = Boolean(valueBV) : "scheduleMessage" === valueBU ? selectedValue111.params[0] = valueBV : "scheduleType" === valueBU ? selectedValue111.params[1] = valueBV : "mcpDescription" === valueBU ? selectedValue111.params[0] = valueBV : "mcpInputSchema" === valueBU && (selectedValue111.params[1] = valueBV);
      selectedValue110[0] = selectedValue111;
      this.$set(this.nodeForm, "routers", selectedValue110);
      this.applyNodeForm();
    },
    endpointProcessorOptions: function (valueBW) {
      var selectedValue112 = this.nodeForm.routerForm && this.nodeForm.routerForm.options && this.nodeForm.routerForm.options[valueBW];
      return Array.isArray(selectedValue112) ? selectedValue112 : [];
    },
    endpointRouterShowProcessors: function (valueBX) {
      if (!this.nodeForm.routerForm) return false;
      var selectedValue113 = this.nodeForm.routerForm["from" === valueBX ? "from" : "to"] && this.nodeForm.routerForm["from" === valueBX ? "from" : "to"].processors;
      return !selectedValue113 || true !== selectedValue113.hide;
    },
    blankEndpointRouter: function () {
      var typeValue2 = this.nodeForm.type,
        selectedValue114 = "endpoint/http" === typeValue2 ? ["POST"] : "endpoint/schedule" === typeValue2 ? ["", ""] : [],
        requestRecord = {
          id: "router-".concat(this.selectedNode && this.selectedNode.id, "-").concat(Date.now()),
          params: selectedValue114,
          from: {
            path: "",
            desc: "",
            inputSchema: "",
            configuration: {},
            processors: []
          },
          to: {
            path: "",
            configuration: {},
            processors: [],
            wait: false
          }
        };
      return this.nodeForm.routerForm && this.nodeForm.routerForm.hide && (requestRecord.from.path = "*"), requestRecord;
    },
    addEndpointRouter: function () {
      this.endpointRouterForm = this.blankEndpointRouter();
      this.endpointRouterEditing = false;
      this.endpointRouterIndex = -1;
      this.endpointRouterVisible = true;
    },
    editEndpointRouter: function (recordP) {
      if (this.endpointRouterForm = JSON.parse(JSON.stringify(recordP || this.blankEndpointRouter())), this.endpointRouterForm.params = Array.isArray(this.endpointRouterForm.params) ? this.endpointRouterForm.params : [], "endpoint/mcpServer" === this.nodeForm.type) {
        var selectedValue115 = this.endpointRouterForm.from || {},
          selectedValue116 = selectedValue115.configuration || {};
        this.endpointRouterForm.params = [this.endpointRouterForm.params[0] || selectedValue115.desc || selectedValue116.description || "", this.endpointRouterForm.params[1] || selectedValue115.inputSchema || ""];
        delete selectedValue115.desc;
        delete selectedValue115.inputSchema;
        this.endpointRouterForm.from = selectedValue115;
      }
      this.endpointRouterForm.from = extendsHelper(extendsHelper({}, this.endpointRouterForm.from || {}), {}, {
        processors: Array.isArray(this.endpointRouterForm.from && this.endpointRouterForm.from.processors) ? this.endpointRouterForm.from.processors : []
      });
      this.endpointRouterForm.to = extendsHelper(extendsHelper({}, this.endpointRouterForm.to || {}), {}, {
        processors: Array.isArray(this.endpointRouterForm.to && this.endpointRouterForm.to.processors) ? this.endpointRouterForm.to.processors : []
      });
      this.endpointRouterIndex = (this.nodeForm.routers || []).findIndex(function (item104) {
        return item104 && item104.id === recordP.id;
      });
      this.endpointRouterEditing = true;
      this.endpointRouterVisible = true;
    },
    removeEndpointRouter: function (recordQ) {
      var componentInstance56 = this;
      recordQ && this.selectedNode && this.graph && this.graph.getEdges().filter(function (item105) {
        return item105.getSourceCellId() === componentInstance56.selectedNode.id && (item105.getData() || {}).routerId === recordQ.id;
      }).forEach(function (item106) {
        return componentInstance56.graph.removeEdge(item106);
      });
      var derivedList17 = (this.nodeForm.routers || []).filter(function (item107) {
        return !recordQ || item107.id !== recordQ.id;
      });
      this.$set(this.nodeForm, "routers", derivedList17);
      this.applyNodeForm();
      this.endpointRouterIndex >= derivedList17.length && (this.endpointRouterIndex = -1);
    },
    saveEndpointRouter: function () {
      var parsedData2 = JSON.parse(JSON.stringify(this.endpointRouterForm || this.blankEndpointRouter()));
      if (parsedData2.from = parsedData2.from || {
        path: "",
        configuration: {},
        processors: []
      }, parsedData2.to = parsedData2.to || {
        path: "",
        configuration: {},
        processors: []
      }, parsedData2.params = Array.isArray(parsedData2.params) ? parsedData2.params : [], delete parsedData2.from.desc, delete parsedData2.from.inputSchema, parsedData2.id || (parsedData2.id = "router-".concat(this.selectedNode && this.selectedNode.id, "-").concat(Date.now())), !(parsedData2.from.path || this.nodeForm.routerForm && this.nodeForm.routerForm.hide)) return this.$message.error(this.$t("FlowManager.requiredField", {
        node: this.nodeForm.name,
        field: this.endpointRoutePathLabel
      }));
      if (["endpoint/schedule", "endpoint/mcpServer"].includes(this.nodeForm.type) && parsedData2.params.length < 2 && (parsedData2.params = [].concat(toConsumableArray(parsedData2.params), toConsumableArray(Array(2 - parsedData2.params.length).fill("")))), "endpoint/mcpServer" === this.nodeForm.type && !String(parsedData2.params[0] || "").trim()) return this.$message.error(this.$t("FlowManager.requiredField", {
        node: this.nodeForm.name,
        field: this.$t("FlowManager.endpointMcpDescription")
      }));
      "endpoint/http" !== this.nodeForm.type || parsedData2.params.length || (parsedData2.params = ["POST"]);
      var derivedList18 = (this.nodeForm.routers || []).map(function (item108) {
        return JSON.parse(JSON.stringify(item108));
      });
      if (this.endpointRouterEditing && this.endpointRouterIndex >= 0 ? derivedList18.splice(this.endpointRouterIndex, 1, parsedData2) : derivedList18.push(parsedData2), "endpoint/mcpServer" === this.nodeForm.type) {
        var derivedList19 = derivedList18.map(function (item109) {
          return item109 && item109.from && item109.from.path;
        }).filter(Boolean);
        if (new Set(derivedList19).size !== derivedList19.length) return this.$message.error(this.$t("FlowManager.duplicateRoute"));
      }
      this.$set(this.nodeForm, "routers", derivedList18);
      this.applyNodeForm();
      this.endpointRouterVisible = false;
    },
    validateRequiredFields: function () {
      var localValue80,
        componentInstance57 = this,
        selectedValue117 = this.graph ? this.graph.getNodes() : [],
        computedValue11 = createForOfIteratorHelper(selectedValue117);
      try {
        var localValue81,
          handleAction4 = function () {
            var fieldValue5 = localValue80.value,
              selectedValue118 = fieldValue5.getData() || {},
              selectedValue119 = selectedValue118.configuration || {},
              isMultiDataPointTypeValue = componentInstance57.isMultiDataPointType(selectedValue118.type),
              computedValue12 = "ism/deviceStatusInput" === selectedValue118.type;
            if ((isMultiDataPointTypeValue || ["ism/deviceOutput", "ism/writeAndConfirm", "ism/derivedDataOutput", "ism/alarmAction"].includes(selectedValue118.type)) && (!selectedValue119.deviceUuid || (isMultiDataPointTypeValue ? !(Array.isArray(selectedValue119.dataUuids) && selectedValue119.dataUuids.length) : !selectedValue119.dataUuid)) || computedValue12 && !selectedValue119.deviceUuid) return componentInstance57.selectNode(fieldValue5), componentInstance57.$message.error(componentInstance57.$t(computedValue12 ? "FlowManager.nodeDeviceRequired" : "FlowManager.nodeDataPointRequired", {
              node: selectedValue118.name || selectedValue118.type
            })), componentInstance57.$nextTick(function () {
              return componentInstance57.openDevicePointSelector();
            }), {
              v: false
            };
            if ("ec" === selectedValue118.componentKind && selectedValue118.routerForm && !selectedValue118.routerForm.hide) {
              var selectedValue120 = Array.isArray(selectedValue118.routers) ? selectedValue118.routers : [],
                selectedValue121 = selectedValue118.routerForm.from && selectedValue118.routerForm.from.path,
                paramsValue = selectedValue118.routerForm.params,
                selectedValue122 = selectedValue118.routerForm.from && selectedValue118.routerForm.from.desc,
                selectedValue123 = selectedValue118.routerForm.from && selectedValue118.routerForm.from.inputSchema,
                selectedValue124 = selectedValue120.length ? null : selectedValue121 || paramsValue || {
                  name: "path",
                  label: "Path",
                  required: true
                };
              if (selectedValue120.some(function (item110) {
                var selectedValue126 = item110 && item110.from && item110.from.path;
                return selectedValue121 && componentInstance57.fieldIsRequired(selectedValue121) && !selectedValue126 ? (selectedValue124 = selectedValue121, true) : !paramsValue || !componentInstance57.fieldIsRequired(paramsValue) || "endpoint/schedule" !== selectedValue118.type || Array.isArray(item110 && item110.params) && item110.params[0] ? !(!selectedValue122 || !componentInstance57.fieldIsRequired(selectedValue122) || "endpoint/mcpServer" !== selectedValue118.type || item110 && String(Array.isArray(item110.params) && item110.params[0] || item110.from && item110.from.desc || "").trim()) && (selectedValue124 = extendsHelper(extendsHelper({}, selectedValue122), {}, {
                  name: "desc"
                }), true) : (selectedValue124 = paramsValue, true);
              }), selectedValue124) return componentInstance57.selectNode(fieldValue5), componentInstance57.$message.error(componentInstance57.$t("FlowManager.requiredField", {
                node: selectedValue118.name || selectedValue118.type,
                field: componentInstance57.fieldText(selectedValue124, "label")
              })), {
                v: false
              };
              if ("endpoint/mcpServer" === selectedValue118.type && selectedValue123) {
                if (selectedValue120.find(function (item111) {
                  return item111 && (Array.isArray(item111.params) && item111.params[1] || item111.from && item111.from.inputSchema) && !componentInstance57.validJson(Array.isArray(item111.params) && item111.params[1] || item111.from && item111.from.inputSchema);
                })) return componentInstance57.selectNode(fieldValue5), componentInstance57.$message.error(componentInstance57.$t("FlowManager.invalidField", {
                  node: selectedValue118.name || selectedValue118.type,
                  field: componentInstance57.fieldText(extendsHelper(extendsHelper({}, selectedValue123), {}, {
                    name: "inputSchema"
                  }), "label")
                })), {
                  v: false
                };
              }
              if (selectedValue118.routerForm.from && selectedValue118.routerForm.from.path && selectedValue118.routerForm.from.path.unique) {
                var derivedList20 = selectedValue120.map(function (item112) {
                  return item112 && item112.from && item112.from.path;
                }).filter(Boolean);
                if (new Set(derivedList20).size !== derivedList20.length) return componentInstance57.selectNode(fieldValue5), componentInstance57.$message.error(componentInstance57.$t("FlowManager.duplicateRoute")), {
                  v: false
                };
              }
            }
            var selectedValue125 = componentInstance57.fieldValidationIssue(selectedValue118.fields || [], selectedValue119) || componentInstance57.toolValidationIssue(selectedValue118, selectedValue119);
            return selectedValue125 && "required" === selectedValue125.kind ? (componentInstance57.selectNode(fieldValue5), componentInstance57.$message.error(componentInstance57.$t("FlowManager.requiredField", {
              node: selectedValue118.name || selectedValue118.type,
              field: componentInstance57.fieldText(selectedValue125.field, "label")
            })), {
              v: false
            }) : selectedValue125 && "invalid" === selectedValue125.kind ? (componentInstance57.selectNode(fieldValue5), componentInstance57.$message.error(componentInstance57.$t("FlowManager.invalidField", {
              node: selectedValue118.name || selectedValue118.type,
              field: componentInstance57.fieldText(selectedValue125.field, "label")
            })), {
              v: false
            }) : void 0;
          };
        for (computedValue11.s(); !(localValue80 = computedValue11.n()).done;) if (localValue81 = handleAction4()) return localValue81.v;
      } catch (localValue82) {
        computedValue11.e(localValue82);
      } finally {
        computedValue11.f();
      }
      return true;
    },
    categoryLabel: function (valueBY) {
      var derivedList21 = "FlowManager.categories.".concat(valueBY),
        $tValue4 = this.$t(derivedList21);
      return $tValue4 === derivedList21 ? valueBY : $tValue4;
    },
    categoryIcon: function (valueBZ) {
      return {
        endpoint: "import",
        filter: "filter",
        transform: "swap",
        action: "thunderbolt",
        external: "api",
        ai: "robot",
        ci: "code",
        iot: "usb",
        stats: "line-chart",
        storage: "database",
        file: "file",
        knowledge: "book",
        flow: "branches",
        common: "branches",
        ism: "export"
      }[valueBZ] || "appstore";
    },
    categoryClass: function (valueCA) {
      return "category-".concat(String(valueCA || "other").replace(/[^a-z0-9_-]/gi, "-"));
    },
    nodeColor: function (valueCB, valueCC) {
      return ["ism/deviceInput", "ism/realtimeAlarm", "ism/deviceStatusInput", "ism/staleDetector"].includes(valueCC) ? {
        fill: "#eef8f7",
        stroke: "#0f9d8c"
      } : ["ism/historyData", "ism/historyAlarm", "ism/historyStats", "ism/changeFilter", "ism/dataQuality"].includes(valueCC) ? {
        fill: "#fff8e8",
        stroke: "#c58b18"
      } : ["ism/dataAggregate", "ism/windowAggregate"].includes(valueCC) ? {
        fill: "#eef7f3",
        stroke: "#3c8975"
      } : ["ism/deviceOutput", "ism/deviceBatchOutput", "ism/derivedDataOutput", "ism/writeAndConfirm", "ism/alarmAction"].includes(valueCC) ? {
        fill: "#f1f8ee",
        stroke: "#559c3b"
      } : {
        endpoint: {
          fill: "#eef8f7",
          stroke: "#0f9d8c"
        },
        filter: {
          fill: "#fff8e8",
          stroke: "#c58b18"
        },
        transform: {
          fill: "#eff4fb",
          stroke: "#5176a8"
        },
        action: {
          fill: "#f1f8ee",
          stroke: "#559c3b"
        },
        external: {
          fill: "#fff3eb",
          stroke: "#c86c32"
        },
        flow: {
          fill: "#f3f0fa",
          stroke: "#7867a8"
        },
        common: {
          fill: "#f3f0fa",
          stroke: "#7867a8"
        }
      }[valueCB] || {
        fill: "#f7f9fa",
        stroke: "#6f8190"
      };
    },
    defaultFieldValue: function (recordR) {
      return "bool" !== recordR.type && (this.isNumberField(recordR) ? 0 : this.isComplexField(recordR) ? recordR.type && recordR.type.startsWith("map") ? {} : [] : "");
    },
    hasOfficialDefault: function (valueCD) {
      return Boolean(valueCD) || valueCD === 0;
    },
    cloneFieldValue: function (valueCE) {
      if (null == valueCE) return valueCE;
      if ("object" !== typeofValue(valueCE)) return valueCE;
      try {
        return JSON.parse(JSON.stringify(valueCE));
      } catch (localValue83) {
        return valueCE;
      }
    },
    isNumberField: function (recordS) {
      return /^(u?int|float)/.test(recordS.type || "");
    },
    isComplexField: function (recordT) {
      return /^(\[|map|struct)/.test(recordT.type || "") || recordT.fields && recordT.fields.length;
    },
    isCodeField: function (componentValue) {
      return componentValue.component && "codeEditor" === componentValue.component.type;
    },
    complexFieldValue: function (recordU) {
      var memberValue5 = this.nodeForm.configuration[recordU.name];
      try {
        return JSON.stringify(memberValue5, null, 2);
      } catch (localValue84) {
        return String(null == memberValue5 ? "" : memberValue5);
      }
    },
    setComplexField: function (recordV, valueCF) {
      try {
        this.$set(this.nodeForm.configuration, recordV.name, JSON.parse(valueCF));
        this.applyNodeForm();
      } catch (localValue85) {
        return;
      }
    },
    updateEdgeLabel: function (getSourceCellIdValue, valueCG) {
      var selectedValue127 = this.graph && this.graph.getCellById(getSourceCellIdValue.getSourceCellId()),
        selectedValue128 = selectedValue127 && (selectedValue127.getData() || {}),
        selectedValue129 = selectedValue128 && selectedValue128.relationTypeLabels || {},
        selectedValue130 = selectedValue128 && "ec" === selectedValue128.componentKind && (selectedValue128.routers || []).find(function (item113) {
          return item113 && item113.id === valueCG;
        }),
        selectedValue131 = selectedValue130 ? this.endpointRouterLabel(selectedValue130, selectedValue128.type) : endpointI18nMessages.localizeEndpointText(this.$i18n.locale, selectedValue129[valueCG] || {
          Success: "成功",
          Pending: "等待",
          Failure: "失败",
          Default: "默认",
          Filtered: "过滤",
          True: "真",
          False: "假",
          window_event: "窗口事件",
          stream_event: "流事件"
        }[valueCG] || valueCG, valueCG);
      getSourceCellIdValue.setData(extendsHelper(extendsHelper({}, getSourceCellIdValue.getData()), {}, {
        relation: valueCG
      }));
      getSourceCellIdValue.setLabels([{
        attrs: {
          label: {
            text: selectedValue131,
            fill: "#425466",
            fontSize: 11,
            fontWeight: 600
          },
          body: {
            fill: "#fff",
            stroke: "#cbd5dc",
            strokeWidth: 1,
            rx: 8,
            ry: 8
          }
        }
      }]);
    },
    endpointRouterLabel: function (recordW, valueCH) {
      if (!recordW) return "";
      if ("endpoint/mcpServer" === valueCH) return recordW.from && recordW.from.path || recordW.id || "";
      var selectedValue132 = Array.isArray(recordW.params) ? recordW.params.join(" ") : "",
        selectedValue133 = recordW.from && recordW.from.path || "";
      return "".concat(selectedValue132).concat(selectedValue132 && selectedValue133 ? " " : "").concat(selectedValue133).trim() || recordW.id || "";
    },
    ensureEndpointEdgeRouter: function (getSourceCellIdValue2) {
      var componentInstance58 = this,
        selectedValue134 = this.graph && this.graph.getCellById(getSourceCellIdValue2.getSourceCellId());
      if (selectedValue134) {
        var selectedValue135 = selectedValue134.getData() || {},
          selectedValue136 = Array.isArray(selectedValue135.routers) ? JSON.parse(JSON.stringify(selectedValue135.routers)) : [],
          getTargetCellIdValue = getSourceCellIdValue2.getTargetCellId(),
          findValue8 = selectedValue136.find(function (item114) {
            return item114 && item114.to && componentInstance58.endpointPathTargets(item114.to.path, getTargetCellIdValue);
          });
        if (!findValue8) {
          var valueSet5 = new Set(this.graph.getEdges().filter(function (item115) {
            return item115 !== getSourceCellIdValue2 && item115.getSourceCellId() === selectedValue134.id;
          }).map(function (item116) {
            return (item116.getData() || {}).routerId;
          }).filter(Boolean));
          findValue8 = selectedValue136.find(function (item117) {
            return item117 && item117.id && !valueSet5.has(item117.id) && !(item117.to && item117.to.path);
          });
        }
        if (!findValue8) {
          findValue8 = {
            id: "router-".concat(selectedValue134.id, "-").concat(selectedValue136.length + 1),
            params: [],
            from: {
              path: selectedValue135.routerForm && selectedValue135.routerForm.hide ? "*" : "",
              configuration: {},
              processors: []
            },
            to: {
              path: "node:".concat(getTargetCellIdValue),
              configuration: {},
              processors: []
            }
          };
          selectedValue136.push(findValue8);
        }
        getSourceCellIdValue2.setData(extendsHelper(extendsHelper({}, getSourceCellIdValue2.getData() || {}), {}, {
          relation: findValue8.id,
          routerId: findValue8.id
        }));
        selectedValue134.setData(extendsHelper(extendsHelper({}, selectedValue135), {}, {
          routers: selectedValue136
        }));
        this.selectedNode && this.selectedNode.id === selectedValue134.id && this.$set(this.nodeForm, "routers", JSON.parse(JSON.stringify(selectedValue136)));
        this.updateEdgeLabel(getSourceCellIdValue2, findValue8.id);
      }
    },
    endpointPathTargets: function (valueCJ, valueCK) {
      var stringValue2 = String(valueCJ || "");
      return stringValue2 === "node:".concat(valueCK) || stringValue2.endsWith(":".concat(valueCK));
    },
    setEdgeRelation: function (valueCL) {
      if (this.selectedEdge) {
        var selectedValue137 = this.graph && this.graph.getCellById(this.selectedEdge.getSourceCellId()),
          selectedValue138 = selectedValue137 && (selectedValue137.getData() || {});
        if (selectedValue138 && "ec" === selectedValue138.componentKind) {
          (selectedValue138.routers || []).find(function (item118) {
            return item118 && item118.id === valueCL;
          });
          this.selectedEdge.setData(extendsHelper(extendsHelper({}, this.selectedEdge.getData()), {}, {
            relation: valueCL,
            routerId: valueCL
          }));
          this.updateEdgeLabel(this.selectedEdge, valueCL);
        } else this.updateEdgeLabel(this.selectedEdge, valueCL);
      }
    },
    deleteSelectedEdge: function () {
      var selectedValue139 = this.getGraphSelectedCell("edge") || this.selectedEdge;
      selectedValue139 && this.graph && this.graph.getCellById(selectedValue139.id) && (this.graph.removeEdge(selectedValue139), this.clearGraphSelection());
    },
    formatDateTime: function (valueCM) {
      if (!valueCM) return "-";
      var dateValue = new Date(valueCM);
      if (Number.isNaN(dateValue.getTime())) return String(valueCM);
      var handleAction5 = function (valueCN) {
        return String(valueCN).padStart(2, "0");
      };
      return "".concat(dateValue.getFullYear(), "-").concat(handleAction5(dateValue.getMonth() + 1), "-").concat(handleAction5(dateValue.getDate()), " ").concat(handleAction5(dateValue.getHours()), ":").concat(handleAction5(dateValue.getMinutes()), ":").concat(handleAction5(dateValue.getSeconds()));
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-21f27fea.css */
.analysis-trend-chart {
  width: 100%;
  height: 100%;
  min-height: 220px;
}
.ai-generate-page {
  --ag-primary: #13c2c2;
  --ag-primary-deep: #0e9c9c;
  --ag-primary-soft: #e8fafa;
  --ag-text: rgba(0, 0, 0, 0.85);
  --ag-text-2: rgba(0, 0, 0, 0.45);
  --ag-text-3: rgba(0, 0, 0, 0.3);
  --ag-border: #ebeff2;
  --ag-bg-subtle: #f7f9fa;
  padding: 0 16px 16px;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
}
.ai-generate-page,
.ag-head {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 16px;
}
.ag-head {
  -webkit-box-align: start;
  -ms-flex-align: start;
  align-items: flex-start;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
}
.ag-title {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--ag-text);
}
.ag-subtitle {
  margin: 4px 0 0;
  font-size: 13px;
  line-height: 1.6;
  color: var(--ag-text-2);
}
.ag-status {
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px;
  height: 30px;
  padding: 0 14px;
  border: 1px solid var(--ag-border);
  border-radius: 15px;
  background: #fff;
  font-size: 12px;
  color: var(--ag-text-2);
  white-space: nowrap;
}
.ag-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--ag-primary);
  -webkit-box-shadow: 0 0 0 3px rgba(19, 194, 194, 0.16);
  box-shadow: 0 0 0 3px rgba(19, 194, 194, 0.16);
}
.ag-body {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: stretch;
  -ms-flex-align: stretch;
  align-items: stretch;
  gap: 16px;
  min-height: calc(100vh - 330px);
}
.ag-panel {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 18px;
  padding: 20px;
  background: #fff;
  border: 1px solid var(--ag-border);
  border-radius: 12px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
}
.ag-left {
  -webkit-box-flex: 0;
  -ms-flex: 0 0 420px;
  flex: 0 0 420px;
  max-width: 420px;
}
.ag-right {
  -webkit-box-flex: 1;
  -ms-flex: 1 1 auto;
  flex: 1 1 auto;
  min-width: 0;
  gap: 14px;
}
.ag-panel-head {
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 12px;
  min-height: 24px;
}
.ag-panel-head,
.ag-panel-head-main {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
}
.ag-panel-head-main {
  gap: 8px;
  min-width: 0;
}
.ag-panel-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--ag-text);
}
.ag-panel-hint {
  font-size: 12px;
  color: var(--ag-text-3);
}
.ag-tag {
  height: 20px;
  padding: 0 8px;
  border-radius: 4px;
  background: var(--ag-primary-soft);
  color: var(--ag-primary-deep);
  font-size: 11px;
  line-height: 20px;
  white-space: nowrap;
}
.ag-head-tools {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 8px;
  -ms-flex-negative: 0;
  flex-shrink: 0;
}
.ag-tabs {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 4px;
  padding: 4px;
  background: #f1f4f6;
  border-radius: 10px;
}
.ag-tab {
  -webkit-box-flex: 1;
  -ms-flex: 1 1 0px;
  flex: 1 1 0;
  height: 34px;
  padding: 0 6px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  font-family: inherit;
  font-size: 13px;
  color: rgba(0, 0, 0, 0.6);
  white-space: nowrap;
  cursor: pointer;
  -webkit-transition: background 0.18s, color 0.18s, -webkit-box-shadow 0.18s;
  transition: background 0.18s, color 0.18s, -webkit-box-shadow 0.18s;
  transition: background 0.18s, color 0.18s, box-shadow 0.18s;
  transition: background 0.18s, color 0.18s, box-shadow 0.18s, -webkit-box-shadow 0.18s;
}
.ag-tab:hover {
  color: var(--ag-primary-deep);
}
.ag-tab.is-active {
  background: var(--ag-primary);
  color: #fff;
  font-weight: 600;
  -webkit-box-shadow: 0 2px 8px rgba(19, 194, 194, 0.32);
  box-shadow: 0 2px 8px rgba(19, 194, 194, 0.32);
}
.ag-field {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 8px;
}
.ag-field-head {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  font-size: 12px;
  color: rgba(0, 0, 0, 0.65);
}
.ag-field-head label {
  font-weight: 500;
  margin: 0;
}
.ag-count {
  color: var(--ag-text-3);
  font-variant-numeric: tabular-nums;
}
.ag-count.is-warn {
  color: #faad14;
}
.ag-textarea.ant-input {
  padding: 12px 14px;
  border-color: #e6eaee;
  border-radius: 10px;
  background: #fbfcfd;
  font-size: 13px;
  line-height: 1.7;
  -webkit-transition: border-color 0.2s, background 0.2s, -webkit-box-shadow 0.2s;
  transition: border-color 0.2s, background 0.2s, -webkit-box-shadow 0.2s;
  transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
  transition: border-color 0.2s, box-shadow 0.2s, background 0.2s, -webkit-box-shadow 0.2s;
}
.ag-textarea.ant-input:hover {
  border-color: var(--ag-primary);
}
.ag-textarea.ant-input:focus {
  background: #fff;
  border-color: var(--ag-primary);
  -webkit-box-shadow: 0 0 0 3px rgba(19, 194, 194, 0.12);
  box-shadow: 0 0 0 3px rgba(19, 194, 194, 0.12);
}
.ag-select {
  width: 100%;
}
.ag-select.ant-select .ant-select-selector {
  border-radius: 10px;
  border-color: #e6eaee;
  background: #fbfcfd;
}
.ag-ranges {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 6px;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
}
.ag-range {
  -webkit-box-flex: 1;
  -ms-flex: 1 1 0px;
  flex: 1 1 0;
  min-width: 88px;
  height: 32px;
  padding: 0 6px;
  border: 1px solid var(--ag-border);
  border-radius: 8px;
  background: var(--ag-bg-subtle);
  font-family: inherit;
  font-size: 12.5px;
  color: rgba(0, 0, 0, 0.6);
  white-space: nowrap;
  cursor: pointer;
  -webkit-transition: border-color 0.18s, background 0.18s, color 0.18s;
  transition: border-color 0.18s, background 0.18s, color 0.18s;
}
.ag-range:hover,
.ag-range.is-active {
  border-color: var(--ag-primary);
  color: var(--ag-primary-deep);
}
.ag-range.is-active {
  background: var(--ag-primary-soft);
  font-weight: 600;
}
.ag-tips {
  padding: 12px 14px;
  border-radius: 10px;
  background: var(--ag-bg-subtle);
}
.ag-tips-head {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
  font-size: 12.5px;
  font-weight: 600;
  color: rgba(0, 0, 0, 0.65);
}
.ag-tips-head .anticon {
  color: var(--ag-primary);
  font-size: 13px;
}
.ag-tips ul {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 6px;
  margin: 0;
  padding-left: 16px;
  list-style: disc;
}
.ag-tips li {
  font-size: 12px;
  line-height: 18px;
  color: rgba(0, 0, 0, 0.45);
}
.ag-examples {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 8px;
}
.ag-examples-label {
  font-size: 12px;
  color: var(--ag-text-3);
}
.ag-chip {
  display: block;
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--ag-border);
  border-radius: 9px;
  background: var(--ag-bg-subtle);
  font-family: inherit;
  font-size: 12.5px;
  line-height: 1.55;
  color: rgba(0, 0, 0, 0.65);
  text-align: left;
  cursor: pointer;
  -webkit-transition: border-color 0.18s, background 0.18s, color 0.18s;
  transition: border-color 0.18s, background 0.18s, color 0.18s;
}
.ag-chip:hover {
  border-color: var(--ag-primary);
  background: var(--ag-primary-soft);
  color: var(--ag-primary-deep);
}
.ag-actions {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 12px;
  margin-top: auto;
  padding-top: 4px;
}
.ag-generate.ant-btn {
  -webkit-box-flex: 1;
  -ms-flex: 1 1 auto;
  flex: 1 1 auto;
  height: 44px;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  -webkit-box-shadow: 0 4px 12px rgba(19, 194, 194, 0.28);
  box-shadow: 0 4px 12px rgba(19, 194, 194, 0.28);
}
.ag-generate.ant-btn-primary,
.ag-result-actions .ant-btn-primary {
  background: var(--ag-primary);
  border-color: var(--ag-primary);
}
.ag-generate.ant-btn-primary:hover,
.ag-result-actions .ant-btn-primary:hover {
  background: var(--ag-primary-deep);
  border-color: var(--ag-primary-deep);
}
.ag-actions-tip {
  font-size: 12px;
  color: var(--ag-text-3);
  white-space: nowrap;
}
.ag-right-body {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 12px;
  -webkit-box-flex: 1;
  -ms-flex: 1 1 auto;
  flex: 1 1 auto;
  min-height: 0;
}
.ag-alert {
  margin: 0;
}
.ag-result-actions {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  gap: 8px;
}
.result-pre {
  -webkit-box-flex: 1;
  -ms-flex: 1 1 auto;
  flex: 1 1 auto;
  min-height: 260px;
  max-height: 58vh;
  margin: 0;
  padding: 16px;
  border-radius: 10px;
  background: #0d1b2a;
  color: #d7ecff;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12.5px;
  line-height: 1.7;
  white-space: pre-wrap;
  overflow-wrap: break-word;
  word-break: normal;
  -moz-tab-size: 2;
  -o-tab-size: 2;
  tab-size: 2;
  overflow: auto;
}
.ag-kpis {
  gap: 12px;
}
.ag-kpis,
.ag-kpi {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
}
.ag-kpi {
  -webkit-box-flex: 1;
  -ms-flex: 1 1 0px;
  flex: 1 1 0;
  min-width: 0;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 6px;
  padding: 14px;
  border: 1px solid var(--ag-border);
  border-radius: 10px;
  background: var(--ag-bg-subtle);
}
.ag-kpi-label {
  font-size: 12px;
  color: var(--ag-text-2);
}
.ag-kpi-value {
  font-size: 24px;
  font-weight: 600;
  line-height: 1.2;
  color: var(--ag-text);
  font-variant-numeric: tabular-nums;
  word-break: break-all;
}
.ag-kpi-value i {
  margin-left: 2px;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  color: var(--ag-text-2);
}
.ag-kpi-value.is-high {
  color: #d4380d;
}
.ag-kpi-value.is-low {
  color: #1677ff;
}
.ag-kpi-value.is-warn {
  color: #d48806;
}
.ag-kpi-sub {
  font-size: 11px;
  color: var(--ag-text-3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ag-chart-card {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 8px;
  padding: 14px 14px 8px;
  border: 1px solid var(--ag-border);
  border-radius: 10px;
  background: #fff;
}
.ag-chart-head {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 12px;
}
.ag-chart-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--ag-text);
}
.ag-chart {
  width: 100%;
  height: 260px;
}
.ag-table {
  border: 1px solid var(--ag-border);
  border-radius: 10px;
  overflow: hidden;
}
.ag-table-row {
  display: grid;
  grid-template-columns: minmax(0, 2.4fr) repeat(4, minmax(0, 1fr));
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  font-size: 12.5px;
  color: rgba(0, 0, 0, 0.65);
  font-variant-numeric: tabular-nums;
  border-top: 1px solid var(--ag-border);
}
.ag-table-row:first-child {
  border-top: 0;
}
.ag-table-head {
  background: var(--ag-bg-subtle);
  font-size: 12px;
  color: var(--ag-text-2);
}
.ag-table-row span:not(.ag-col-name) {
  text-align: right;
}
.ag-col-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ag-insights {
  padding: 14px 16px;
  border-radius: 10px;
  background: var(--ag-primary-soft);
}
.ag-insights-head {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  font-size: 13px;
  font-weight: 600;
  color: var(--ag-primary-deep);
}
.ag-insights-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--ag-primary);
}
.ag-insights ul {
  margin: 0;
  padding-left: 16px;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 6px;
}
.ag-insights li {
  font-size: 12.5px;
  line-height: 1.7;
  color: #2c6f68;
}
.ag-loading {
  -webkit-box-flex: 1;
  -ms-flex: 1 1 auto;
  flex: 1 1 auto;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  gap: 10px;
  padding: 48px 24px;
  border: 1px solid var(--ag-border);
  border-radius: 12px;
  background: var(--ag-bg-subtle);
}
.ag-loading-title {
  margin: 6px 0 0;
  font-size: 14px;
  color: var(--ag-text);
}
.ag-loading-desc {
  font-size: 12px;
  color: var(--ag-text-3);
}
.ag-empty {
  -webkit-box-flex: 1;
  -ms-flex: 1 1 auto;
  flex: 1 1 auto;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 8px;
  padding: 40px 24px;
  border: 1px dashed #e1e6ea;
  border-radius: 12px;
  background: #fbfcfd;
  text-align: center;
}
.ag-empty,
.ag-empty-icon {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
}
.ag-empty-icon {
  width: 56px;
  height: 56px;
  margin-bottom: 4px;
  border-radius: 16px;
  background: var(--ag-primary-soft);
  color: var(--ag-primary);
  font-size: 26px;
}
.ag-empty-title {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: var(--ag-text);
}
.ag-empty-desc {
  max-width: 420px;
  margin: 0;
  font-size: 12.5px;
  line-height: 1.7;
  color: var(--ag-text-2);
}
.ag-empty-list {
  margin: 12px 0 0;
  padding: 0;
  list-style: none;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 8px;
  text-align: left;
}
.ag-empty-list li {
  position: relative;
  padding-left: 16px;
  font-size: 12.5px;
  color: var(--ag-text-2);
}
.ag-empty-list li:before {
  content: "";
  position: absolute;
  left: 0;
  top: 7px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--ag-primary);
  opacity: 0.6;
}
.ag-empty-list b {
  margin-right: 6px;
  color: rgba(0, 0, 0, 0.65);
  font-weight: 600;
}
@media (max-width: 1180px) {
  .ag-body {
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    min-height: 0;
  }
  .ag-left {
    -webkit-box-flex: 0;
    -ms-flex: 0 0 auto;
    flex: 0 0 auto;
    max-width: none;
  }
  .result-pre {
    max-height: 46vh;
  }
  .ag-kpis {
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
  }
  .ag-kpi {
    -webkit-box-flex: 1;
    -ms-flex: 1 1 140px;
    flex: 1 1 140px;
  }
}
</style>
<style>
/* 反编译自原项目编译样式 chunk-2efa0fff.css */
.slider-editor {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 92px;
  gap: 10px;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
}
.map-editor,
.nested-editor,
.table-editor,
.tools-editor {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 10px;
}
.nested-editor {
  padding: 10px;
  border: 1px solid #e1e7eb;
  border-radius: 5px;
  background: #fafcfd;
}
.nested-field > label {
  display: block;
  margin-bottom: 4px;
  color: #415563;
  font-size: 11px;
}
.nested-field > small {
  display: block;
  margin-top: 3px;
  color: #8a98a3;
  font-size: 10px;
  line-height: 15px;
}
.required {
  color: #f5222d;
}
.table-row-card {
  padding: 8px 10px 10px;
  border: 1px solid #dce4e9;
  border-radius: 5px;
  background: #fafcfd;
}
.table-row-head {
  height: 24px;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  color: #6f7e89;
}
.remove-row {
  height: 24px;
  padding: 0;
  color: #f5222d;
}
.map-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) 32px;
  gap: 6px;
}
.map-row .ant-btn {
  padding: 0;
  color: #f5222d;
}
.tool-row-card {
  padding: 8px;
  border: 1px solid #dce4e9;
  border-radius: 5px;
  background: #fafcfd;
}
.tool-row-head {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 6px;
}
.tool-row-head .ant-btn {
  color: #f5222d;
}
.tool-detail-fields {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 6px;
  margin-top: 9px;
}
.tool-detail-fields > label {
  color: #415563;
  font-size: 11px;
}
.code-editor {
  font-family: Consolas, Monaco, monospace;
  font-size: 11px;
  line-height: 18px;
}
.flow-help {
  margin: 0;
  padding-left: 22px;
  line-height: 2;
  color: #334e5c;
}
.flow-list-page {
  padding: 10px 12px;
  background: #fff;
}
.flow-list-actions {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 6px;
  margin-bottom: 10px;
}
.flow-list-page .ant-table-thead > tr > th {
  padding: 8px 10px;
  font-size: 12px;
  line-height: 18px;
}
.flow-list-page .ant-table-tbody > tr > td {
  padding: 7px 10px;
  font-size: 12px;
  line-height: 18px;
}
.flow-list-page .ant-table-tbody > tr > td .ant-btn {
  padding: 0 5px;
  height: 24px;
  font-size: 12px;
}
.flow-list-page .ant-tag {
  margin: 0;
  font-size: 12px;
  line-height: 20px;
  height: 22px;
}
.flow-operation-actions {
  height: 24px;
  vertical-align: middle;
  white-space: nowrap;
}
.flow-operation-actions,
.flow-operation-actions .ant-btn {
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
}
.flow-operation-actions .ant-btn {
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  line-height: 18px;
}
.flow-operation-actions .ant-btn > .anticon + span {
  margin-left: 4px;
}
.flow-operation-actions .ant-btn:first-child {
  padding-left: 0;
}
.flow-operation-divider {
  width: 1px;
  height: 12px;
  -webkit-box-flex: 0;
  -ms-flex: 0 0 1px;
  flex: 0 0 1px;
  -ms-flex-item-align: center;
  align-self: center;
  margin: 0 3px;
  background: #d9d9d9;
}
.danger-link {
  color: #f5222d;
}
.flow-page {
  height: calc(100vh - 122px);
  min-height: 620px;
  background: #fff;
  color: #172b3a;
  overflow: hidden;
  position: relative;
}
.flow-page.standalone-designer {
  height: 100vh;
  min-height: 560px;
}
.flow-toolbar {
  height: 52px;
  border-bottom: 1px solid #dfe5ea;
  position: relative;
  background: #fff;
  z-index: 3;
}
.flow-title {
  position: absolute;
  left: 50%;
  top: 7px;
  -webkit-transform: translateX(-50%);
  transform: translateX(-50%);
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  line-height: 18px;
  max-width: 280px;
}
.flow-title strong {
  font-size: 14px;
  font-weight: 600;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.flow-title small {
  font-size: 10px;
  color: #7d8b96;
}
.run-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  position: absolute;
  top: -2px;
  right: -11px;
}
.run-dot.online,
.status.online {
  background: #52c41a;
}
.run-dot.offline,
.status.offline {
  background: #aab4bc;
}
.toolbar-actions,
.toolbar-leading {
  position: absolute;
  top: 0;
  height: 52px;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 7px;
  padding: 0 12px;
}
.toolbar-leading {
  left: 0;
}
.toolbar-actions {
  right: 0;
  -webkit-box-pack: end;
  -ms-flex-pack: end;
  justify-content: flex-end;
}
.toolbar-actions .ant-btn,
.toolbar-leading .ant-btn {
  width: 32px;
  height: 32px;
  color: #5f6f7d;
  border-color: #d9e0e5;
  -webkit-box-shadow: none;
  box-shadow: none;
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
}
.toolbar-actions .ant-btn-primary,
.toolbar-leading .ant-btn-primary {
  border-color: #1890ff;
}
.flow-toolbar .ant-btn > .anticon {
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  line-height: 0;
  vertical-align: 0;
}
.flow-toolbar .ant-btn > .anticon > svg {
  display: block;
}
.toolbar-actions .toolbar-text-button {
  min-width: 72px;
}
.toolbar-divider {
  width: 1px;
  height: 22px;
  background: #dfe5ea;
  margin: 0 2px;
}
.header-confirm-actions {
  height: 32px;
  margin-left: 2px;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 7px;
}
.flow-toolbar .header-confirm-actions .ant-btn {
  width: 32px;
  height: 32px;
  padding: 0;
  border: 1px solid #d9e0e5;
  background: #fff;
  font-size: 15px;
}
.flow-toolbar .header-confirm-actions .header-save {
  color: #1890ff;
}
.flow-toolbar .header-confirm-actions .header-save:hover {
  border-color: #1890ff;
  background: #e6f7ff;
}
.flow-toolbar .header-confirm-actions .header-cancel {
  color: #f5222d;
}
.flow-toolbar .header-confirm-actions .header-cancel:hover {
  border-color: #ff7875;
  background: #fff1f0;
}
.data-point-selector {
  height: auto;
  min-height: 40px;
  padding: 8px 11px;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px;
  text-align: left;
  color: #334e5c;
}
.data-point-selector span {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.data-point-selector .anticon-right {
  color: #9aa7b1;
}
.flow-workspace {
  height: calc(100% - 52px);
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  min-width: 0;
  background: #fff;
}
.component-palette {
  width: 400px;
  -ms-flex: 0 0 400px;
  flex: 0 0 400px;
  border-right: 1px solid #d9e0e5;
  background: #f8fafb;
  overflow: hidden;
  z-index: 2;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
}
.component-palette,
.panel-header {
  -webkit-box-flex: 0;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
}
.panel-header {
  height: 42px;
  -ms-flex: 0 0 42px;
  flex: 0 0 42px;
  padding: 0 6px 0 14px;
  border-bottom: 1px solid #dfe5ea;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  color: #253b4a;
}
.panel-header .ant-btn {
  height: 32px;
  width: 32px;
  color: #81909b;
}
.panel-header-actions {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
}
.palette-body {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  min-height: 0;
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
}
.palette-categories {
  width: 48px;
  -webkit-box-flex: 0;
  -ms-flex: 0 0 48px;
  flex: 0 0 48px;
  padding: 6px 4px;
  border-right: 1px solid #dce4e9;
  background: #fff;
  overflow-y: auto;
}
.palette-categories button {
  position: relative;
  width: 40px;
  height: 42px;
  margin-bottom: 5px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 4px;
  background: transparent;
  color: #71818c;
  cursor: pointer;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
}
.palette-categories button.active,
.palette-categories button:hover {
  color: #1677ff;
  background: #e6f4ff;
  border-color: #91caff;
}
.palette-categories button .anticon {
  font-size: 18px;
}
.palette-categories button span {
  position: absolute;
  bottom: 0;
  min-width: 14px;
  padding: 0 2px;
  border-radius: 7px;
  background: #eef1f4;
  color: #6f7e89;
  font-size: 9px;
  line-height: 14px;
}
.palette-categories button.active span {
  background: #1677ff;
}
.palette-content {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  min-width: 0;
  overflow-y: auto;
  padding: 8px 10px 14px;
}
.palette-search {
  width: 100%;
  margin-bottom: 8px;
}
.palette-heading {
  height: 30px;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  font-weight: 600;
  font-size: 13px;
  color: #324656;
}
.palette-heading,
.palette-heading > span {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
}
.palette-heading > span {
  gap: 7px;
  min-width: 0;
}
.palette-heading small {
  font-weight: 400;
  color: #8a98a3;
}
.palette-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin-top: 5px;
}
.palette-node {
  position: relative;
  height: 66px;
  min-width: 0;
  border: 1px solid #b8c7d1;
  border-radius: 5px;
  background: #e6f7ff;
  display: grid;
  grid-template-columns: 34px minmax(0, 1fr);
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  color: #203746;
  cursor: pointer;
  padding: 7px 8px;
  text-align: left;
  -webkit-transition: border-color 0.15s, -webkit-box-shadow 0.15s, -webkit-transform 0.15s;
  transition: border-color 0.15s, -webkit-box-shadow 0.15s, -webkit-transform 0.15s;
  transition: border-color 0.15s, box-shadow 0.15s, transform 0.15s;
  transition: border-color 0.15s, box-shadow 0.15s, transform 0.15s, -webkit-box-shadow 0.15s, -webkit-transform 0.15s;
}
.palette-node:hover {
  border-color: #1677ff;
  -webkit-box-shadow: 0 3px 9px rgba(22, 119, 255, 0.14);
  box-shadow: 0 3px 9px rgba(22, 119, 255, 0.14);
}
.palette-node:disabled {
  cursor: not-allowed;
  opacity: 0.46;
  -webkit-box-shadow: none;
  box-shadow: none;
  -webkit-transform: none;
  transform: none;
}
.palette-node.category-filter {
  background: #fffbe6;
}
.palette-node.category-action,
.palette-node.category-ci,
.palette-node.category-ism {
  background: #f6ffed;
}
.palette-node.category-external,
.palette-node.category-iot {
  background: #fff2e8;
}
.palette-node.category-common,
.palette-node.category-flow,
.palette-node.category-knowledge {
  background: #f9f0ff;
}
.palette-node.category-ai {
  background: #e6f4ff;
}
.palette-node.category-file,
.palette-node.category-stats,
.palette-node.category-storage {
  background: #f0f5ff;
}
.palette-node .node-icon {
  width: 28px;
  height: 28px;
  border-radius: 5px;
  background: rgba(255, 255, 255, 0.72);
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  color: #526575;
  font-size: 15px;
}
.node-copy {
  min-width: 0;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 3px;
}
.node-copy small,
.node-copy strong {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.node-copy strong {
  font-weight: 600;
  color: #203746;
}
.node-copy small {
  font-size: 9px;
  color: #71838f;
}
.node-lock {
  position: absolute;
  right: 5px;
  top: 5px;
  color: #8c8c8c;
  font-size: 10px;
}
.collapsed-panel {
  width: 28px;
  -webkit-box-flex: 0;
  -ms-flex: 0 0 28px;
  flex: 0 0 28px;
  background: #fff;
  color: #667985;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  gap: 9px;
  cursor: pointer;
  -webkit-transition: background 0.2s, color 0.2s;
  transition: background 0.2s, color 0.2s;
  z-index: 2;
}
.collapsed-panel:hover {
  background: #e6f4ff;
  color: #1677ff;
}
.collapsed-panel span {
  font-size: 10px;
  letter-spacing: 2px;
  -webkit-writing-mode: vertical-rl;
  -ms-writing-mode: tb-rl;
  writing-mode: vertical-rl;
}
.collapsed-panel-left {
  border-right: 1px solid #91caff;
}
.collapsed-panel-right {
  border-left: 1px solid #91caff;
}
.designer {
  position: relative;
  min-width: 320px;
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  overflow: hidden;
}
.graph {
  height: 100%;
  width: 100%;
}
.canvas-hint {
  position: absolute;
  left: 16px;
  bottom: 14px;
  color: #8795a1;
  font-size: 11px;
  pointer-events: none;
}
.node-action-toolbar {
  position: absolute;
  z-index: 8;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 6px;
  white-space: nowrap;
  pointer-events: auto;
}
.node-action-toolbar,
.node-action-toolbar .ant-btn {
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
}
.node-action-toolbar .ant-btn {
  width: 32px;
  height: 32px;
  min-width: 32px;
  padding: 0;
  border: 2px solid #fff;
  border-radius: 50% !important;
  color: #fff;
  -webkit-box-shadow: 0 2px 7px rgba(31, 50, 64, 0.2);
  box-shadow: 0 2px 7px rgba(31, 50, 64, 0.2);
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  line-height: 1;
}
.node-action-toolbar .ant-btn > .anticon {
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  width: 14px;
  height: 14px;
  margin: 0;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  line-height: 0;
  font-size: 14px;
  vertical-align: 0;
}
.node-action-toolbar .ant-btn > .anticon > svg {
  display: block;
  width: 14px;
  height: 14px;
}
.node-action-toolbar .node-action-delete,
.node-action-toolbar .node-action-edit {
  background: #ff6b72;
  border-color: #fff;
  color: #fff;
}
.node-action-toolbar .node-action-run {
  background: #4096ff;
  border-color: #fff;
  color: #fff;
}
.node-action-toolbar .node-action-only {
  background: #e9a02f;
  border-color: #fff;
  color: #fff;
}
.node-action-toolbar .ant-btn:focus,
.node-action-toolbar .ant-btn:hover {
  color: #fff;
  -webkit-filter: brightness(0.96);
  filter: brightness(0.96);
  border-color: #fff;
}
.node-action-toolbar .ant-btn[disabled] {
  color: #fff;
  opacity: 0.48;
  background: #9aa7b1;
  border-color: #fff;
}
.flow-properties {
  width: 410px;
  -webkit-box-flex: 0;
  -ms-flex: 0 0 410px;
  flex: 0 0 410px;
  border-left: 1px solid #d9e0e5;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  min-height: 0;
  z-index: 2;
}
.properties-content {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  overflow-y: auto;
  padding: 14px 16px 24px;
}
.properties-content .ant-form-item {
  margin-bottom: 14px;
}
.properties-content .ant-form-item-label {
  padding-bottom: 3px;
}
.properties-content .ant-form-item-label label {
  font-size: 12px;
}
.properties-content .ant-form-explain {
  font-size: 11px;
  line-height: 17px;
  margin-top: 3px;
}
.endpoint-router-toolbar {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  margin: 4px 0 10px;
  color: #334e5c;
  font-size: 12px;
}
.endpoint-router-list {
  margin-bottom: 14px;
}
.endpoint-router-list .ant-list-item {
  padding: 6px 8px;
}
.endpoint-router-row {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
}
.endpoint-router-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: #526575;
  font-size: 11px;
}
.flow-row {
  width: 100%;
  height: 46px;
  padding: 0 12px;
  border: 0;
  border-bottom: 1px solid #edf0f2;
  background: #fff;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 9px;
  cursor: pointer;
  text-align: left;
}
.flow-row.active,
.flow-row:hover {
  background: #edf5ff;
}
.flow-name {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.status {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
.delete {
  opacity: 0;
  color: #d4380d;
}
.flow-row:hover .delete {
  opacity: 1;
}
.flow-debug-drawer .ant-drawer-header {
  padding: 13px 18px;
}
.flow-debug-drawer .ant-drawer-body {
  height: calc(100% - 55px);
  padding: 0;
  overflow: hidden;
  background: #f7f9fb;
}
.debug-drawer-content {
  height: 100%;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  overflow: hidden;
}
.debug-drawer-toolbar {
  -webkit-box-flex: 0;
  -ms-flex: 0 0 auto;
  flex: 0 0 auto;
  padding: 10px 14px;
  border-bottom: 1px solid #dfe5ea;
  background: #fff;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 12px;
}
.debug-drawer-toolbar .ant-alert {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  padding-top: 6px;
  padding-bottom: 6px;
}
.debug-request-response {
  -webkit-box-flex: 0;
  -ms-flex: 0 0 410px;
  flex: 0 0 410px;
  min-height: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  border-bottom: 1px solid #dfe5ea;
  background: #fff;
}
.debug-panel {
  min-width: 0;
  padding: 12px 14px;
  overflow-y: auto;
}
.debug-panel + .debug-panel {
  border-left: 1px solid #dfe5ea;
}
.debug-panel h3,
.debug-trace-panel h3 {
  margin: 0 0 10px;
  font-size: 14px;
  color: #253b4a;
}
.debug-panel-heading {
  height: 28px;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: start;
  -ms-flex-align: start;
  align-items: flex-start;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 10px;
}
.debug-form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.debug-panel .ant-form-item {
  margin-bottom: 9px;
}
.debug-panel .ant-form-item-label {
  padding-bottom: 2px;
  line-height: 18px;
}
.debug-panel .ant-form-item-label label {
  font-size: 12px;
}
.debug-code-input {
  font-family: Consolas, Courier New, monospace;
  font-size: 12px;
  line-height: 1.55;
}
.debug-response-panel {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
}
.debug-json-output {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  min-height: 280px;
  margin: 0;
  padding: 12px;
  border-radius: 4px;
  background: #17212b;
  color: #e8edf1;
  overflow: auto;
  font-family: Consolas, Courier New, monospace;
  font-size: 12px;
  line-height: 1.55;
  white-space: pre-wrap;
  word-break: break-word;
}
.debug-response-panel > .ant-empty {
  margin: auto;
}
.debug-trace-panel {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  min-height: 0;
  padding: 12px 14px 28px;
  overflow-y: auto;
}
.debug-trace-panel > .debug-panel-heading {
  height: 30px;
}
.debug-trace-title {
  width: 100%;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.debug-trace-title strong {
  max-width: 220px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.debug-trace-title code {
  color: #6f7f89;
  font-size: 11px;
}
.debug-trace-title small {
  margin-left: auto;
  color: #7b8993;
}
.debug-trace-success {
  color: #52c41a;
}
.debug-trace-error {
  color: #f5222d;
}
.debug-trace-running {
  color: #1890ff;
}
.debug-event-detail {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.debug-event-detail > .ant-alert,
.debug-event-detail > div:nth-child(3) {
  grid-column: 1/-1;
}
.debug-event-detail strong {
  display: block;
  margin-bottom: 5px;
  color: #526575;
  font-size: 12px;
}
.debug-event-detail pre {
  min-height: 74px;
  max-height: 220px;
  margin: 0;
  padding: 9px;
  border: 1px solid #e2e8ed;
  border-radius: 4px;
  background: #f7f9fb;
  overflow: auto;
  font-family: Consolas, Courier New, monospace;
  font-size: 11px;
  line-height: 1.5;
  white-space: pre-wrap;
  word-break: break-word;
}
.debug-source-select {
  width: 100%;
  margin: 8px 0 12px;
}
.debug-realtime-card {
  padding: 14px;
  border: 1px solid #b7eb8f;
  border-radius: 5px;
  background: #f6ffed;
}
.debug-realtime-value {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: baseline;
  -ms-flex-align: baseline;
  align-items: baseline;
  gap: 8px;
  padding-bottom: 12px;
  border-bottom: 1px solid #d9f7be;
}
.debug-realtime-value span {
  color: #5f6f62;
  font-size: 12px;
}
.debug-realtime-value strong {
  max-width: 260px;
  color: #389e0d;
  font-size: 25px;
  line-height: 32px;
  overflow: hidden;
  text-overflow: ellipsis;
}
.debug-realtime-value em {
  color: #708070;
  font-size: 12px;
  font-style: normal;
}
.debug-realtime-card dl {
  display: grid;
  grid-template-columns: 74px minmax(0, 1fr);
  gap: 6px 10px;
  margin: 12px 0;
}
.debug-realtime-card dt {
  color: #718076;
  font-size: 12px;
}
.debug-realtime-card dd {
  margin: 0;
  color: #334e3b;
  font-size: 12px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.debug-payload-title {
  display: block;
  margin: 10px 0 5px;
  color: #52675a;
  font-size: 12px;
}
.debug-realtime-payload {
  max-height: 140px;
  margin: 0;
  padding: 9px;
  border-radius: 4px;
  background: #17212b;
  color: #e8edf1;
  overflow: auto;
  font-family: Consolas, Courier New, monospace;
  font-size: 11px;
  line-height: 1.5;
  white-space: pre-wrap;
  word-break: break-word;
}
@media (max-width: 1280px) {
  .component-palette,
  .flow-properties {
    width: 350px;
    -ms-flex-preferred-size: 350px;
    flex-basis: 350px;
  }
  .flow-title {
    max-width: 210px;
  }
  .palette-node {
    height: 62px;
  }
}
@media (max-width: 1100px) {
  .flow-title {
    display: none;
  }
}
@media (max-width: 900px) {
  .component-palette {
    width: 310px;
    -ms-flex-preferred-size: 310px;
    flex-basis: 310px;
  }
  .palette-grid {
    grid-template-columns: 1fr;
  }
  .flow-properties {
    width: 310px;
    -ms-flex-preferred-size: 310px;
    flex-basis: 310px;
  }
  .toolbar-actions,
  .toolbar-leading {
    gap: 3px;
    padding: 0 6px;
  }
  .toolbar-actions .ant-btn,
  .toolbar-leading .ant-btn {
    width: 28px;
    height: 28px;
  }
  .flow-title small {
    display: none;
  }
}
@media (max-width: 900px) {
  .toolbar-actions .toolbar-text-button {
    width: auto;
    min-width: 62px;
    padding: 0 8px;
  }
  .debug-request-response {
    grid-template-columns: 1fr;
    -ms-flex-preferred-size: 620px;
    flex-basis: 620px;
    overflow-y: auto;
  }
  .debug-panel + .debug-panel {
    border-left: 0;
    border-top: 1px solid #dfe5ea;
  }
  .debug-event-detail {
    grid-template-columns: 1fr;
  }
  .debug-event-detail > .ant-alert,
  .debug-event-detail > div:nth-child(3) {
    grid-column: auto;
  }
}
.flow-page {
  background: #eef2f4;
  color: #21313c;
}
.flow-toolbar {
  height: 64px;
  background: #172533;
  border-bottom: 1px solid #0f1a24;
  -webkit-box-shadow: 0 3px 12px rgba(16, 33, 47, 0.16);
  box-shadow: 0 3px 12px rgba(16, 33, 47, 0.16);
}
.toolbar-actions,
.toolbar-leading {
  height: 64px;
  gap: 6px;
  padding: 0 16px;
}
.toolbar-actions .ant-btn,
.toolbar-leading .ant-btn {
  width: 34px;
  height: 34px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.07);
  color: #d7e0e6;
  border-radius: 9px;
  -webkit-transition: background 0.16s, border-color 0.16s, color 0.16s;
  transition: background 0.16s, border-color 0.16s, color 0.16s;
}
.toolbar-actions .ant-btn:hover,
.toolbar-leading .ant-btn:hover {
  background: rgba(255, 255, 255, 0.14);
  border-color: rgba(255, 255, 255, 0.35);
  color: #fff;
}
.toolbar-actions .ant-btn-primary,
.toolbar-leading .ant-btn-primary {
  background: #0f9d8c;
  border-color: #0f9d8c;
  color: #fff;
  -webkit-box-shadow: 0 4px 10px rgba(15, 157, 140, 0.24);
  box-shadow: 0 4px 10px rgba(15, 157, 140, 0.24);
}
.toolbar-leading .toolbar-back {
  background: transparent;
  border-color: transparent;
  color: #aebdc7;
}
.toolbar-leading .toolbar-back:hover {
  background: rgba(255, 255, 255, 0.09);
  border-color: transparent;
  color: #fff;
}
.flow-toolbar .ant-btn > .anticon {
  font-size: 15px;
}
.toolbar-divider {
  height: 24px;
  background: rgba(255, 255, 255, 0.16);
  margin: 0 5px;
}
.flow-title {
  top: 11px;
  max-width: 420px;
  line-height: 1;
}
.flow-title-main {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 9px;
  max-width: 100%;
}
.flow-title-main strong {
  font-size: 15px;
  font-weight: 650;
  letter-spacing: 0.1px;
  color: #f5f8fa;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.flow-title-meta {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px;
  margin-top: 7px;
  color: #9fb0bb;
}
.flow-title-meta small {
  font-size: 10px;
  color: #9fb0bb;
}
.flow-meta-divider {
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: #738793;
}
.run-dot {
  position: static;
  width: 8px;
  height: 8px;
  -webkit-box-flex: 0;
  -ms-flex: 0 0 8px;
  flex: 0 0 8px;
  -webkit-box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.08);
  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.08);
}
.run-dot.online {
  background: #54c98d;
}
.run-dot.offline {
  background: #8899a4;
}
.flow-status {
  font-size: 10px;
  line-height: 16px;
  padding: 0 7px;
  border-radius: 9px;
  letter-spacing: 0.1px;
}
.flow-status.is-online {
  color: #9ce2bc;
  background: rgba(84, 201, 141, 0.14);
}
.flow-status.is-draft {
  color: #f2cf8b;
  background: rgba(223, 168, 71, 0.14);
}
.toolbar-actions .toolbar-text-button {
  width: auto;
  min-width: 78px;
  padding: 0 12px;
  color: #d7e0e6;
}
.header-confirm-actions {
  margin-left: 6px;
  padding-left: 10px;
  border-left: 1px solid rgba(255, 255, 255, 0.16);
}
.flow-toolbar .header-confirm-actions .ant-btn {
  width: 34px;
  height: 34px;
  background: rgba(255, 255, 255, 0.07);
  border-color: rgba(255, 255, 255, 0.16);
}
.flow-toolbar .header-confirm-actions .header-save {
  color: #76e0b6;
  background: #0f9d8c;
  border-color: #0f9d8c;
}
.flow-toolbar .header-confirm-actions .header-save:hover {
  background: #19b29f;
  border-color: #19b29f;
}
.flow-toolbar .header-confirm-actions .header-cancel {
  color: #f09a93;
}
.flow-toolbar .header-confirm-actions .header-cancel:hover {
  background: rgba(240, 112, 102, 0.12);
  border-color: rgba(240, 112, 102, 0.5);
}
.flow-workspace {
  height: calc(100% - 64px);
  gap: 0;
  background: #eef2f4;
}
.component-palette {
  width: 316px;
  -ms-flex-preferred-size: 316px;
  flex-basis: 316px;
  border-right: 1px solid #d8e0e5;
  background: #f7f9fa;
}
.panel-header {
  height: 52px;
  -ms-flex-preferred-size: 52px;
  flex-basis: 52px;
  padding: 0 14px;
  border-bottom: 1px solid #e1e7eb;
  background: #fff;
  color: #263943;
}
.panel-header strong {
  font-size: 13px;
  font-weight: 650;
  letter-spacing: 0.1px;
}
.panel-header .ant-btn {
  width: 30px;
  color: #8b9ba5;
}
.palette-body {
  background: #f7f9fa;
}
.palette-categories {
  width: 54px;
  -ms-flex-preferred-size: 54px;
  flex-basis: 54px;
  padding: 10px 6px;
  border-right: 1px solid #e1e7eb;
  background: #f1f4f5;
}
.palette-categories button {
  width: 42px;
  height: 44px;
  margin-bottom: 6px;
  border-radius: 10px;
  color: #82929c;
}
.palette-categories button.active,
.palette-categories button:hover {
  color: #0f8f81;
  background: #e2f4f0;
  border-color: #b2dfd7;
  -webkit-box-shadow: none;
  box-shadow: none;
}
.palette-categories button .anticon {
  font-size: 17px;
}
.palette-categories button span {
  right: 2px;
  bottom: 1px;
  background: #dde5e8;
  color: #70828c;
  border-radius: 8px;
}
.palette-categories button.active span {
  background: #0f9d8c;
  color: #fff;
}
.palette-content {
  padding: 14px 12px 18px;
}
.palette-search {
  height: 36px;
  margin-bottom: 16px;
  border-radius: 9px;
  background: #fff;
  border-color: #d8e1e5;
}
.palette-search:focus {
  border-color: #72c9bd;
  -webkit-box-shadow: 0 0 0 2px rgba(15, 157, 140, 0.11);
  box-shadow: 0 0 0 2px rgba(15, 157, 140, 0.11);
}
.palette-heading {
  height: 26px;
  margin-bottom: 6px;
  color: #334954;
}
.palette-heading > span {
  gap: 8px;
}
.palette-heading > span .anticon {
  color: #0f9d8c;
}
.palette-heading small {
  color: #91a1aa;
}
.palette-grid {
  grid-template-columns: 1fr;
  gap: 8px;
  margin-top: 0;
}
.palette-node {
  height: 58px;
  border: 1px solid #dde5e8;
  border-left: 3px solid #9bb0b8;
  border-radius: 9px;
  background: #fff;
  grid-template-columns: 36px minmax(0, 1fr);
  padding: 8px 10px;
  -webkit-box-shadow: 0 1px 2px rgba(29, 49, 61, 0.03);
  box-shadow: 0 1px 2px rgba(29, 49, 61, 0.03);
  -webkit-transition: border-color 0.16s, -webkit-box-shadow 0.16s, -webkit-transform 0.16s;
  transition: border-color 0.16s, -webkit-box-shadow 0.16s, -webkit-transform 0.16s;
  transition: border-color 0.16s, box-shadow 0.16s, transform 0.16s;
  transition: border-color 0.16s, box-shadow 0.16s, transform 0.16s, -webkit-box-shadow 0.16s, -webkit-transform 0.16s;
}
.palette-node:hover {
  border-color: #8ecfc4;
  border-left-color: #0f9d8c;
  -webkit-box-shadow: 0 5px 14px rgba(29, 91, 87, 0.11);
  box-shadow: 0 5px 14px rgba(29, 91, 87, 0.11);
  -webkit-transform: translateY(-1px);
  transform: translateY(-1px);
}
.palette-node.category-endpoint,
.palette-node.category-ism {
  border-left-color: #0f9d8c;
}
.palette-node.category-filter {
  border-left-color: #c58b18;
}
.palette-node.category-transform {
  border-left-color: #5176a8;
}
.palette-node.category-action {
  border-left-color: #559c3b;
}
.palette-node.category-external {
  border-left-color: #c86c32;
}
.palette-node.category-common,
.palette-node.category-flow {
  border-left-color: #7867a8;
}
.palette-node.category-action,
.palette-node.category-ai,
.palette-node.category-common,
.palette-node.category-external,
.palette-node.category-file,
.palette-node.category-filter,
.palette-node.category-flow,
.palette-node.category-ism,
.palette-node.category-stats,
.palette-node.category-storage {
  background: #fff;
}
.palette-node .node-icon {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  background: #f0f4f5;
  color: #536975;
  font-size: 14px;
}
.node-copy {
  gap: 2px;
}
.node-copy strong {
  font-size: 12px;
  color: #253b46;
}
.node-copy small {
  font-size: 10px;
  color: #82929d;
}
.node-lock {
  right: 8px;
  top: 8px;
  color: #9aa7ae;
}
.designer {
  min-width: 340px;
  background: #f4f6f8;
}
.graph {
  background: #f4f6f8;
}
.canvas-toolbar {
  position: absolute;
  top: 14px;
  left: 16px;
  right: 16px;
  height: 36px;
  gap: 10px;
  pointer-events: auto;
  color: #647681;
  z-index: 3;
}
.canvas-toolbar,
.canvas-toolbar-label {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
}
.canvas-toolbar-label {
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  gap: 7px;
  height: 30px;
  padding: 0 10px;
  border: 1px solid #dce4e8;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.84);
  -webkit-box-shadow: 0 2px 7px rgba(34, 56, 68, 0.05);
  box-shadow: 0 2px 7px rgba(34, 56, 68, 0.05);
  font-size: 11px;
  font-weight: 600;
}
.canvas-toolbar-label .anticon {
  color: #0f9d8c;
  font-size: 14px;
}
.debug-playback-status {
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  min-width: 170px;
  max-width: 360px;
  height: 30px;
  -webkit-box-flex: 0;
  -ms-flex: 0 0 auto;
  flex: 0 0 auto;
  padding: 0 10px;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 7px;
  border: 1px solid #b9d5ef;
  border-radius: 8px;
  background: rgba(246, 251, 255, 0.94);
  -webkit-box-shadow: 0 2px 7px rgba(34, 56, 68, 0.05);
  box-shadow: 0 2px 7px rgba(34, 56, 68, 0.05);
  color: #34576e;
  font-size: 11px;
  line-height: 1;
  overflow: hidden;
}
.debug-playback-status strong {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 600;
}
.debug-playback-status small {
  margin-left: auto;
  color: #7a8d99;
  font-variant-numeric: tabular-nums;
}
.debug-playback-dot {
  width: 8px;
  height: 8px;
  -webkit-box-flex: 0;
  -ms-flex: 0 0 8px;
  flex: 0 0 8px;
  border-radius: 50%;
  background: #1677ff;
  -webkit-box-shadow: 0 0 0 3px rgba(22, 119, 255, 0.12);
  box-shadow: 0 0 0 3px rgba(22, 119, 255, 0.12);
}
.debug-playback-status.is-playing .debug-playback-dot {
  -webkit-animation: flow-debug-status-pulse-121493f2 1s ease-in-out infinite;
  animation: flow-debug-status-pulse-121493f2 1s ease-in-out infinite;
}
.debug-playback-status.is-paused {
  border-color: #e8cf91;
  background: rgba(255, 252, 242, 0.95);
}
.debug-playback-status.is-paused .debug-playback-dot {
  background: #d48806;
  -webkit-box-shadow: 0 0 0 3px rgba(212, 136, 6, 0.12);
  box-shadow: 0 0 0 3px rgba(212, 136, 6, 0.12);
}
.debug-playback-status.is-completed {
  border-color: #b7dcae;
  background: rgba(248, 255, 246, 0.95);
}
.debug-playback-status.is-completed .debug-playback-dot {
  background: #52c41a;
  -webkit-box-shadow: 0 0 0 3px rgba(82, 196, 26, 0.12);
  box-shadow: 0 0 0 3px rgba(82, 196, 26, 0.12);
}
.canvas-toolbar-divider {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
}
.canvas-toolbar .ant-btn {
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  width: 30px;
  height: 30px;
  padding: 0;
  vertical-align: top;
  border: 1px solid #dce4e8;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.88);
  color: #71838e;
  -webkit-box-shadow: 0 2px 7px rgba(34, 56, 68, 0.05);
  box-shadow: 0 2px 7px rgba(34, 56, 68, 0.05);
}
.canvas-toolbar .ant-btn,
.canvas-toolbar .ant-btn > .anticon {
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
}
.canvas-toolbar .ant-btn > .anticon {
  line-height: 1;
}
.canvas-toolbar .ant-btn:hover {
  border-color: #8ecfc4;
  color: #0f8f81;
}
.graph .flow-debug-node-current {
  -webkit-animation: flow-debug-node-pulse-121493f2 0.85s ease-in-out infinite;
  animation: flow-debug-node-pulse-121493f2 0.85s ease-in-out infinite;
}
.graph .flow-debug-node-current.flow-debug-node-waiting {
  -webkit-animation-name: flow-debug-node-waiting-pulse-121493f2;
  animation-name: flow-debug-node-waiting-pulse-121493f2;
}
.graph .flow-debug-node-current.flow-debug-node-error {
  -webkit-animation-name: flow-debug-node-error-pulse-121493f2;
  animation-name: flow-debug-node-error-pulse-121493f2;
}
.graph .flow-debug-edge-current .x6-edge-path {
  -webkit-animation: flow-debug-edge-move-121493f2 0.65s linear infinite;
  animation: flow-debug-edge-move-121493f2 0.65s linear infinite;
}
.graph .flow-debug-playback-paused,
.graph .flow-debug-playback-paused .x6-edge-path {
  -webkit-animation-play-state: paused !important;
  animation-play-state: paused !important;
}
@-webkit-keyframes flow-debug-status-pulse-121493f2 {
  0%,
  to {
    opacity: 0.55;
    -webkit-transform: scale(0.82);
    transform: scale(0.82);
  }
  50% {
    opacity: 1;
    -webkit-transform: scale(1.12);
    transform: scale(1.12);
  }
}
@keyframes flow-debug-status-pulse-121493f2 {
  0%,
  to {
    opacity: 0.55;
    -webkit-transform: scale(0.82);
    transform: scale(0.82);
  }
  50% {
    opacity: 1;
    -webkit-transform: scale(1.12);
    transform: scale(1.12);
  }
}
@-webkit-keyframes flow-debug-node-pulse-121493f2 {
  0%,
  to {
    -webkit-filter: drop-shadow(0 0 1px rgba(22, 119, 255, 0.22));
    filter: drop-shadow(0 0 1px rgba(22, 119, 255, 0.22));
  }
  50% {
    -webkit-filter: drop-shadow(0 0 8px rgba(22, 119, 255, 0.72));
    filter: drop-shadow(0 0 8px rgba(22, 119, 255, 0.72));
  }
}
@keyframes flow-debug-node-pulse-121493f2 {
  0%,
  to {
    -webkit-filter: drop-shadow(0 0 1px rgba(22, 119, 255, 0.22));
    filter: drop-shadow(0 0 1px rgba(22, 119, 255, 0.22));
  }
  50% {
    -webkit-filter: drop-shadow(0 0 8px rgba(22, 119, 255, 0.72));
    filter: drop-shadow(0 0 8px rgba(22, 119, 255, 0.72));
  }
}
@-webkit-keyframes flow-debug-node-waiting-pulse-121493f2 {
  0%,
  to {
    -webkit-filter: drop-shadow(0 0 1px rgba(212, 136, 6, 0.2));
    filter: drop-shadow(0 0 1px rgba(212, 136, 6, 0.2));
  }
  50% {
    -webkit-filter: drop-shadow(0 0 8px rgba(212, 136, 6, 0.75));
    filter: drop-shadow(0 0 8px rgba(212, 136, 6, 0.75));
  }
}
@keyframes flow-debug-node-waiting-pulse-121493f2 {
  0%,
  to {
    -webkit-filter: drop-shadow(0 0 1px rgba(212, 136, 6, 0.2));
    filter: drop-shadow(0 0 1px rgba(212, 136, 6, 0.2));
  }
  50% {
    -webkit-filter: drop-shadow(0 0 8px rgba(212, 136, 6, 0.75));
    filter: drop-shadow(0 0 8px rgba(212, 136, 6, 0.75));
  }
}
@-webkit-keyframes flow-debug-node-error-pulse-121493f2 {
  0%,
  to {
    -webkit-filter: drop-shadow(0 0 1px rgba(245, 34, 45, 0.2));
    filter: drop-shadow(0 0 1px rgba(245, 34, 45, 0.2));
  }
  50% {
    -webkit-filter: drop-shadow(0 0 8px rgba(245, 34, 45, 0.72));
    filter: drop-shadow(0 0 8px rgba(245, 34, 45, 0.72));
  }
}
@keyframes flow-debug-node-error-pulse-121493f2 {
  0%,
  to {
    -webkit-filter: drop-shadow(0 0 1px rgba(245, 34, 45, 0.2));
    filter: drop-shadow(0 0 1px rgba(245, 34, 45, 0.2));
  }
  50% {
    -webkit-filter: drop-shadow(0 0 8px rgba(245, 34, 45, 0.72));
    filter: drop-shadow(0 0 8px rgba(245, 34, 45, 0.72));
  }
}
@-webkit-keyframes flow-debug-edge-move-121493f2 {
  to {
    stroke-dashoffset: -32;
  }
}
@keyframes flow-debug-edge-move-121493f2 {
  to {
    stroke-dashoffset: -32;
  }
}
.canvas-status {
  position: absolute;
  left: 16px;
  bottom: 14px;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 7px;
  color: #8b9aa3;
  font-size: 10px;
  pointer-events: none;
}
.canvas-status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #9ab0b8;
}
.node-action-toolbar {
  gap: 5px;
  padding: 5px;
  border: 1px solid rgba(202, 214, 219, 0.9);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.96);
  -webkit-box-shadow: 0 8px 18px rgba(32, 54, 67, 0.13);
  box-shadow: 0 8px 18px rgba(32, 54, 67, 0.13);
}
.node-action-toolbar .ant-btn {
  width: 28px;
  height: 28px;
  min-width: 28px;
  border: 0;
  border-radius: 8px !important;
  color: #526874;
  -webkit-box-shadow: none;
  box-shadow: none;
}
.node-action-toolbar .node-action-edit {
  background: #e4f3f0;
  color: #0e887a;
}
.node-action-toolbar .node-action-delete {
  background: #fff0ee;
  color: #c4544b;
}
.node-action-toolbar .node-action-run {
  background: #edf3fb;
  color: #5278a4;
}
.node-action-toolbar .node-action-only {
  background: #fff6e5;
  color: #b37b19;
}
.node-action-toolbar .ant-btn:hover {
  -webkit-filter: none;
  filter: none;
  -webkit-transform: translateY(-1px);
  transform: translateY(-1px);
}
.node-action-toolbar .ant-btn[disabled] {
  color: #9ca9af;
  background: #f0f2f3;
  opacity: 1;
}
.flow-properties {
  width: 360px;
  -ms-flex-preferred-size: 360px;
  flex-basis: 360px;
  border-left: 1px solid #d8e0e5;
  background: #fff;
}
.properties-content {
  padding: 18px 18px 28px;
  background: #fff;
}
.properties-content .ant-form-item {
  margin-bottom: 16px;
}
.properties-content .ant-form-item-label label {
  font-size: 11px;
  font-weight: 600;
  color: #607580;
}
.properties-content .ant-input,
.properties-content .ant-input-number,
.properties-content .ant-select-selection {
  border-radius: 8px;
  border-color: #d8e2e6;
  min-height: 36px;
}
.properties-content .ant-input:focus,
.properties-content .ant-select-focused .ant-select-selection {
  border-color: #72c9bd;
  -webkit-box-shadow: 0 0 0 2px rgba(15, 157, 140, 0.1);
  box-shadow: 0 0 0 2px rgba(15, 157, 140, 0.1);
}
.data-point-selector {
  min-height: 38px;
  border-radius: 8px;
  border-color: #d8e2e6;
  background: #fbfcfc;
}
.data-point-selector:hover {
  border-color: #72c9bd;
  color: #0f8f81;
}
.endpoint-router-toolbar {
  color: #334954;
}
.endpoint-router-list {
  border-color: #e0e7ea;
  border-radius: 8px;
  overflow: hidden;
}
.collapsed-panel {
  width: 30px;
  -ms-flex-preferred-size: 30px;
  flex-basis: 30px;
  background: #f8fafb;
  color: #81929b;
}
.collapsed-panel:hover {
  background: #e2f4f0;
  color: #0f8f81;
}
.collapsed-panel-left {
  border-right: 1px solid #bfded8;
}
.collapsed-panel-right {
  border-left: 1px solid #bfded8;
}
.flow-list-page {
  height: 100%;
  padding: 22px 24px;
  background: #eef2f4;
}
.flow-list-actions {
  margin-bottom: 16px;
  gap: 8px;
}
.flow-list-page .ant-table-wrapper {
  border: 1px solid #dde5e8;
  border-radius: 10px;
  -webkit-box-shadow: 0 4px 16px rgba(25, 46, 60, 0.05);
  box-shadow: 0 4px 16px rgba(25, 46, 60, 0.05);
  overflow: hidden;
}
.flow-list-page .ant-table-thead > tr > th {
  padding: 12px 14px;
  background: #f7f9fa;
  border-bottom-color: #e1e7eb;
  color: #536874;
}
.flow-list-page .ant-table-tbody > tr > td {
  padding: 11px 14px;
  background: #fff;
}
.flow-list-page .ant-table-tbody > tr:hover > td {
  background: #f4fbf9;
}
.toolbar-leading {
  max-width: calc(100% - 190px);
  overflow-x: auto;
  overflow-y: hidden;
  white-space: nowrap;
  scrollbar-width: none;
}
.toolbar-leading::-webkit-scrollbar {
  display: none;
}
.toolbar-leading .toolbar-command {
  width: auto;
  min-width: 68px;
  padding: 0 10px;
  border-radius: 8px;
  font-size: 12px;
}
.toolbar-leading .toolbar-command.ant-btn-primary {
  min-width: 76px;
}
.toolbar-leading .toolbar-command .anticon + span {
  margin-left: 6px;
}
.flow-toolbar .header-confirm-actions .toolbar-command {
  width: auto;
  min-width: 68px;
  padding: 0 11px;
  border-radius: 8px;
}
.flow-toolbar .header-confirm-actions .header-save {
  color: #fff;
}
@media (max-width: 1600px) {
  .flow-title {
    display: none;
  }
}
@media (max-width: 1280px) {
  .component-palette {
    width: 286px;
    -ms-flex-preferred-size: 286px;
    flex-basis: 286px;
  }
  .flow-properties {
    width: 330px;
    -ms-flex-preferred-size: 330px;
    flex-basis: 330px;
  }
  .flow-title {
    max-width: 280px;
  }
}
@media (max-width: 900px) {
  .component-palette {
    width: 270px;
    -ms-flex-preferred-size: 270px;
    flex-basis: 270px;
  }
  .flow-properties {
    width: 300px;
    -ms-flex-preferred-size: 300px;
    flex-basis: 300px;
  }
  .toolbar-actions,
  .toolbar-leading {
    padding: 0 8px;
  }
  .toolbar-actions .ant-btn,
  .toolbar-leading .ant-btn {
    height: 30px;
  }
  .toolbar-actions .ant-btn,
  .toolbar-leading .toolbar-back {
    width: 30px;
  }
  .toolbar-leading .toolbar-command {
    width: auto;
  }
  .flow-title {
    max-width: 250px;
  }
  .flow-title-meta {
    display: none;
  }
  .canvas-toolbar {
    left: 10px;
    right: 10px;
  }
  .debug-playback-status {
    min-width: 110px;
    max-width: 210px;
  }
}
</style>
