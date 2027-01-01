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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import createForOfIteratorHelper from "@babel/runtime/helpers/esm/createForOfIteratorHelper";
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
import * as flowApi from "@/api/services/FlowApi";
import * as monitorApi from "@/api/services/MonitorApi";
import * as alarmApi from "@/api/services/AlarmApi";
import * as endpointI18nMessages from "@/utils/modules/EndpointI18nMessages";
import * as endpointLabels from "@/utils/modules/EndpointLabels";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
import * as flowdebugplaybackMod from "@/features/ops/flow/FlowDebugPlayback";
import * as flowdevicepointpickerMod from "@/features/ops/flow/FlowDevicePointPicker";
import * as flowgraphMod from "@/features/ops/flow/FlowGraph";
import * as flowdslMod from "@/features/ops/flow/FlowDsl";
export default defineLooseComponent({
  name: "FlowManager",
  components: {
    FlowFieldEditor: componentNormalizer.normalizeComponent({}, function(this: any) {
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
      }, componentInstance._l(componentInstance.selectOptions, function(this: any, recordItemSecondary?: any) {
        return cValue("a-select-option", {
          key: String(recordItemSecondary.value),
          attrs: {
            value: recordItemSecondary.value
          }
        }, [componentInstance._v(" " + componentInstance._s(componentInstance.optionText(recordItemSecondary)) + " ")]);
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
      }, componentInstance._l(componentInstance.ruleChainOptions, function(this: any, recordData?: any) {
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
          change: function(this: any, event?: any) {
            "json" === componentInstance.editorType || "json-editor" === componentInstance.component.type || "tools" === componentInstance.component.type || "subAgents" === componentInstance.component.type ? componentInstance.emitStructured(event.target.value) : componentInstance.emitValue(event.target.value);
          }
        }
      }) : "struct" === componentInstance.editorType ? cValue("div", {
        staticClass: "nested-editor"
      }, componentInstance._l(componentInstance.nestedFields, function(this: any, recordItem?: any) {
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
            input: function(this: any, itemValue?: any) {
              return componentInstance.setObjectField(recordItem.name, itemValue);
            }
          }
        }), componentInstance.descText(recordItem) ? cValue("small", [componentInstance._v(componentInstance._s(componentInstance.descText(recordItem)))]) : componentInstance._e()], 1);
      }), 0) : "tools" === componentInstance.editorType ? cValue("div", {
        staticClass: "tools-editor"
      }, [componentInstance._l(componentInstance.toolsValue, function(this: any, recordInfo?: any, itemIndex?: any) {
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
            change: function(this: any, currentValue?: any) {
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
            change: function(this: any, entryValue?: any) {
              return componentInstance.setBuiltinTool(itemIndex, entryValue);
            }
          }
        }, componentInstance._l(componentInstance.toolOptions, function(this: any, dataValue?: any) {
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
            change: function(this: any, optionValue?: any) {
              return componentInstance.setRuleChainToolTarget(itemIndex, optionValue);
            }
          }
        }, componentInstance._l(componentInstance.ruleChainOptions, function(this: any, recordEntry?: any) {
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
            click: function(this: any, resultValue?: any) {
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
            change: function(this: any, eventInfo?: any) {
              return componentInstance.setTool(itemIndex, "name", eventInfo.target.value);
            }
          }
        }), cValue("label", [componentInstance._v(componentInstance._s(componentInstance.$t("FlowManager.description")))]), cValue("a-textarea", {
          attrs: {
            value: recordInfo.description,
            rows: 2
          },
          on: {
            change: function(this: any, eventData?: any) {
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
            change: function(this: any, eventObject?: any) {
              return componentInstance.setTool(itemIndex, "parameters", eventObject.target.value);
            }
          }
        })] : componentInstance._e(), componentInstance.toolFields(recordInfo).length ? [cValue("label", [componentInstance._v(componentInstance._s(componentInstance.$t("FlowManager.toolConfiguration")))]), cValue("div", {
          staticClass: "nested-editor"
        }, componentInstance._l(componentInstance.toolFields(recordInfo), function(this: any, entityRecord?: any) {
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
              input: function(this: any, rowValue?: any) {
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
      }, [componentInstance._l(componentInstance.arrayValue, function(this: any, payloadValue?: any, itemIndexSecondary?: any) {
        return cValue("div", {
          key: itemIndexSecondary,
          staticClass: "table-row-card"
        }, [cValue("div", {
          staticClass: "table-row-head"
        }, [cValue("span", [componentInstance._v(componentInstance._s(itemIndexSecondary + 1))]), cValue("a-button", {
          staticClass: "remove-row",
          attrs: {
            type: "link",
            icon: "delete"
          },
          on: {
            click: function(this: any, fieldValueSecondary?: any) {
              return componentInstance.removeArrayRow(itemIndexSecondary);
            }
          }
        })], 1), componentInstance._l(componentInstance.tableFields, function(this: any, optionRecord?: any) {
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
              input: function(this: any, fieldValueTertiary?: any) {
                return componentInstance.setTableCell(itemIndexSecondary, optionRecord.name, fieldValueTertiary);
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
      }, [componentInstance._l(componentInstance.mapEntries, function(this: any, currentRecord?: any, itemIndexTertiary?: any) {
        return cValue("div", {
          key: "".concat(currentRecord.key, "-").concat(itemIndexTertiary),
          staticClass: "map-row"
        }, [cValue("a-input", {
          attrs: {
            value: currentRecord.key,
            placeholder: componentInstance.mapKeyText
          },
          on: {
            change: function(this: any, eventTarget?: any) {
              return componentInstance.setMapEntry(itemIndexTertiary, "key", eventTarget.target.value);
            }
          }
        }), cValue("a-input", {
          attrs: {
            value: currentRecord.value,
            placeholder: componentInstance.mapValueText
          },
          on: {
            change: function(this: any, nodeEvent?: any) {
              return componentInstance.setMapEntry(itemIndexTertiary, "value", nodeEvent.target.value);
            }
          }
        }), cValue("a-button", {
          attrs: {
            icon: "delete"
          },
          on: {
            click: function(this: any, fieldValueQuaternary?: any) {
              return componentInstance.removeMapEntry(itemIndexTertiary);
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
          change: function(this: any, eventSecondary?: any) {
            return componentInstance.emitValue(eventSecondary.target.value);
          }
        }
      })], 1);
    }, [], false, null, "a08f70ee", null).exports
  },
  data: function(this: any) {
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
    standaloneDesigner: function(this: any) {
      return this.$route && "FlowDesigner" === this.$route.name;
    },
    debugDrawerWidth: function(this: any) {
      return "undefined" != typeof window && window.innerWidth < 1100 ? "96%" : 920;
    },
    debugPlaybackLabel: function(this: any) {
      var memberValue = this.debugPlaybackSteps[this.debugPlaybackIndex];
      if (!memberValue) return this.$t("FlowManager.playbackReady");
      var debugNodeNameValue = this.debugNodeName(memberValue.nodeId);
      return "completed" === this.debugPlaybackState ? this.$t("FlowManager.playbackCompleted") : "route" === memberValue.type && memberValue.relation ? "".concat(debugNodeNameValue, " · ").concat(this.relationText(memberValue.relation, memberValue.nodeId)) : this.$t("FlowManager.playbackAtNode", {
        node: debugNodeNameValue
      });
    },
    debugResponseText: function(this: any) {
      return this.debugResponse ? this.formatDebugValue(this.debugResponse) : "";
    },
    debugSelectedInput: function(this: any) {
      var componentInstanceSecondary = this;
      return this.debugInputs.find(function(this: any, entryItem?: any) {
        return entryItem.key === componentInstanceSecondary.debugInputKey;
      }) || null;
    },
    debugSelectedPayload: function(this: any) {
      var debugSelectedInputValue = this.debugSelectedInput;
      return debugSelectedInputValue && debugSelectedInputValue.available ? debugSelectedInputValue.eventPayload ? debugSelectedInputValue.eventPayload : {
        deviceUuid: debugSelectedInputValue.deviceUuid,
        deviceName: debugSelectedInputValue.deviceName || "",
        dataUuid: debugSelectedInputValue.dataUuid,
        dataName: debugSelectedInputValue.dataName || "",
        value: debugSelectedInputValue.value
      } : null;
    },
    debugSelectedPreview: function(this: any) {
      var debugSelectedInputValueSecondary = this.debugSelectedInput;
      return debugSelectedInputValueSecondary ? ["historyData", "historyAlarm"].includes(debugSelectedInputValueSecondary.sourceType) ? {
        sourceNodeId: debugSelectedInputValueSecondary.nodeId,
        configuration: debugSelectedInputValueSecondary.queryConfiguration
      } : this.debugSelectedPayload : null;
    },
    debugTraceGroups: function(this: any) {
      var itemList: any[] = [];
      return (this.debugEvents || []).forEach(function(this: any, entryItemSecondary?: any) {
        var normalizedText = String(entryItemSecondary.flowType || "").toUpperCase();
        if ("IN" !== normalizedText) {
          for (var literalValue: any = null, computedValue = itemList.length - 1; computedValue >= 0; computedValue -= 1) if (itemList[computedValue].nodeId === entryItemSecondary.nodeId && !itemList[computedValue].output) {
            literalValue = itemList[computedValue];
            break;
          }
          literalValue || (literalValue = {
            nodeId: entryItemSecondary.nodeId,
            input: null,
            output: null,
            logs: [],
            relation: "",
            error: ""
          }, itemList.push(literalValue));
          "OUT" === normalizedText ? (literalValue.output = entryItemSecondary, literalValue.relation = entryItemSecondary.relation || "") : literalValue.logs.push(entryItemSecondary);
          entryItemSecondary.error && (literalValue.error = entryItemSecondary.error);
        } else itemList.push({
          nodeId: entryItemSecondary.nodeId,
          input: entryItemSecondary,
          output: null,
          logs: [],
          relation: "",
          error: entryItemSecondary.error || ""
        });
      }), itemList;
    },
    deviceDataBindingNode: function(this: any) {
      return ["ism/deviceInput", "ism/deviceOutput", "ism/realtimeAlarm", "ism/historyData", "ism/historyAlarm", "ism/writeAndConfirm", "ism/deviceStatusInput", "ism/staleDetector", "ism/derivedDataOutput", "ism/alarmAction", "ism/historyStats"].includes(this.nodeForm.type);
    },
    deviceDataMultiSelect: function(this: any) {
      return ["ism/deviceInput", "ism/realtimeAlarm", "ism/historyData", "ism/historyAlarm", "ism/staleDetector", "ism/historyStats"].includes(this.nodeForm.type);
    },
    deviceOnlyBindingNode: function(this: any) {
      return "ism/deviceStatusInput" === this.nodeForm.type;
    },
    selectedNodeIsEndpoint: function(this: any) {
      return Boolean(this.selectedNode && "ec" === (this.selectedNode.getData() || {}).componentKind);
    },
    flowRuleChainOptions: function(this: any) {
      return (this.flows || []).map(function(this: any, entryItemTertiary?: any) {
        var selectedValue = entryItemTertiary.AdditionalInfo || entryItemTertiary.additionalInfo || {},
          inputSchemaValue = selectedValue.inputSchema;
        return {
          value: entryItemTertiary.FlowUuid,
          label: entryItemTertiary.Name || entryItemTertiary.FlowUuid,
          description: entryItemTertiary.Description || selectedValue.description || "",
          parameters: "string" == typeof inputSchemaValue ? inputSchemaValue : inputSchemaValue ? JSON.stringify(inputSchemaValue, null, 2) : "{}"
        };
      });
    },
    flowNodeOptions: function(this: any) {
      var componentInstanceTertiary = this;
      return this.graph ? this.graph.getNodes().filter(function(this: any, entryItemQuaternary?: any) {
        return !componentInstanceTertiary.selectedNode || entryItemQuaternary.id !== componentInstanceTertiary.selectedNode.id;
      }).map(function(this: any, entryItemQuinary?: any) {
        var selectedValueSecondary = entryItemQuinary.getData() || {};
        return {
          value: entryItemQuinary.id,
          label: selectedValueSecondary.name || selectedValueSecondary.type || entryItemQuinary.id
        };
      }) : [];
    },
    endpointRouterFields: function(this: any) {
      if (!this.selectedNodeIsEndpoint || !this.nodeForm.routerForm || this.nodeForm.routerForm.hide) return [];
      var routerFormValue = this.nodeForm.routerForm,
        itemListSecondary: any[] = [];
      return routerFormValue.from && routerFormValue.from.path && routerFormValue.from.path.name && itemListSecondary.push(routerFormValue.from.path), itemListSecondary;
    },
    nodePrimaryRefField: function(this: any) {
      return (this.nodeForm.fields || []).find(function(this: any, entryItemSenary?: any) {
        return entryItemSenary && "primary" === entryItemSenary.ref;
      }) || null;
    },
    nodeRefMode: function(this: any) {
      var nodePrimaryRefFieldValue = this.nodePrimaryRefField,
        selectedValueTertiary = nodePrimaryRefFieldValue && this.nodeForm.configuration && this.nodeForm.configuration[nodePrimaryRefFieldValue.name];
      return selectedValueTertiary && String(selectedValueTertiary).startsWith("ref://") ? "shared" : "custom";
    },
    sharedRefId: function(this: any) {
      var nodePrimaryRefFieldValueSecondary = this.nodePrimaryRefField,
        selectedValueQuaternary = nodePrimaryRefFieldValueSecondary && this.nodeForm.configuration && this.nodeForm.configuration[nodePrimaryRefFieldValueSecondary.name];
      return selectedValueQuaternary && String(selectedValueQuaternary).startsWith("ref://") ? String(selectedValueQuaternary).slice(6) : "";
    },
    sharedRefOptions: function(this: any) {
      var nodePrimaryRefFieldValueTertiary = this.nodePrimaryRefField;
      if (!nodePrimaryRefFieldValueTertiary) return [];
      if (Array.isArray(nodePrimaryRefFieldValueTertiary.refCanvasEndpoints) && nodePrimaryRefFieldValueTertiary.refCanvasEndpoints.length) return this.fieldNodeOptions(nodePrimaryRefFieldValueTertiary);
      var selectedValueQuinary = nodePrimaryRefFieldValueTertiary.component && nodePrimaryRefFieldValueTertiary.component.options;
      return Array.isArray(selectedValueQuinary) ? selectedValueQuinary.map(function(this: any, entryItemSeptenary?: any) {
        return "object" === typeofValue(entryItemSeptenary) ? entryItemSeptenary : {
          label: entryItemSeptenary,
          value: entryItemSeptenary
        };
      }) : [];
    },
    endpointRouterConfiguration: function(this: any) {
      var selectedValueSenary = this.nodeForm.routers && this.nodeForm.routers[0] || {};
      return {
        path: selectedValueSenary.from && null != selectedValueSenary.from.path ? selectedValueSenary.from.path : "",
        params: Array.isArray(selectedValueSenary.params) ? selectedValueSenary.params : []
      };
    },
    endpointRouteVisible: function(this: any) {
      return Boolean(this.selectedNodeIsEndpoint && this.nodeForm.routerForm && !this.nodeForm.routerForm.hide);
    },
    endpointRoutePathLabel: function(this: any) {
      var selectedValueSeptenary = this.nodeForm.routerForm && this.nodeForm.routerForm.from && this.nodeForm.routerForm.from.path;
      return this.fieldText(selectedValueSeptenary || {
        name: "path",
        label: "Path"
      }, "label") || "Path";
    },
    endpointHttpMethods: function(this: any) {
      return ["POST", "GET", "DELETE", "PUT", "PATCH"];
    },
    endpointMethod: function(this: any) {
      return this.endpointRouterConfiguration.params[0] || "POST";
    },
    endpointFromProcessors: function(this: any) {
      var selectedValueOctonary = this.nodeForm.routers && this.nodeForm.routers[0];
      return selectedValueOctonary && selectedValueOctonary.from && Array.isArray(selectedValueOctonary.from.processors) ? selectedValueOctonary.from.processors : [];
    },
    endpointToProcessors: function(this: any) {
      var selectedValueNonary = this.nodeForm.routers && this.nodeForm.routers[0];
      return selectedValueNonary && selectedValueNonary.to && Array.isArray(selectedValueNonary.to.processors) ? selectedValueNonary.to.processors : [];
    },
    endpointShowFromProcessors: function(this: any) {
      var selectedValueDenary = this.nodeForm.routerForm && this.nodeForm.routerForm.from && this.nodeForm.routerForm.from.processors;
      return Boolean(this.endpointRouteVisible && (!selectedValueDenary || true !== selectedValueDenary.hide));
    },
    endpointShowToProcessors: function(this: any) {
      var selectedValueAuxiliary = this.nodeForm.routerForm && this.nodeForm.routerForm.to && this.nodeForm.routerForm.to.processors;
      return Boolean(this.endpointRouteVisible && (!selectedValueAuxiliary || true !== selectedValueAuxiliary.hide));
    },
    endpointWait: function(this: any) {
      var selectedValueAlternate = this.nodeForm.routers && this.nodeForm.routers[0];
      return Boolean(selectedValueAlternate && selectedValueAlternate.to && selectedValueAlternate.to.wait);
    },
    endpointScheduleMessage: function(this: any) {
      return this.endpointRouterConfiguration.params[0] || "";
    },
    endpointScheduleType: function(this: any) {
      return this.endpointRouterConfiguration.params[1] || "";
    },
    endpointMcpDescription: function(this: any) {
      var selectedValueBackup = this.nodeForm.routers && this.nodeForm.routers[0];
      return selectedValueBackup && (Array.isArray(selectedValueBackup.params) && selectedValueBackup.params[0] || selectedValueBackup.from && selectedValueBackup.from.desc || selectedValueBackup.from && selectedValueBackup.from.configuration && selectedValueBackup.from.configuration.description) || "";
    },
    endpointMcpInputSchema: function(this: any) {
      var selectedValueCached = this.nodeForm.routers && this.nodeForm.routers[0];
      return selectedValueCached && (Array.isArray(selectedValueCached.params) && selectedValueCached.params[1] || selectedValueCached.from && selectedValueCached.from.inputSchema) || "";
    },
    fieldLabeler: function(this: any) {
      var componentInstanceQuaternary = this;
      return function(this: any, fieldValueQuinary?: any, fieldValueSenary?: any) {
        return componentInstanceQuaternary.fieldText(fieldValueQuinary, fieldValueSenary);
      };
    },
    fieldOptionLabeler: function(this: any) {
      var componentInstanceQuinary = this;
      return function(this: any, fieldValueSeptenary?: any, fieldValueOctonary?: any) {
        return componentInstanceQuinary.fieldOptionText(fieldValueSeptenary, fieldValueOctonary);
      };
    },
    deviceDataPointFieldLabel: function(this: any) {
      var selectedValueCandidate = ({
        "ism/deviceInput": "inputDataPoint",
        "ism/deviceOutput": "outputDataPoint",
        "ism/realtimeAlarm": "alarmDataPoint",
        "ism/historyData": "historyDataPoint",
        "ism/historyAlarm": "historyAlarmDataPoint",
        "ism/deviceStatusInput": "statusDevice",
        "ism/staleDetector": "staleDataPoint",
        "ism/historyStats": "historyStatsDataPoint"
      } as Record<string, any>)[this.nodeForm.type] || "targetDataPoint";
      return this.$t("FlowManager.".concat(selectedValueCandidate));
    },
    deviceDataPointHelp: function(this: any) {
      var selectedValueCaptured = ({
        "ism/deviceInput": "inputDataPointHelp",
        "ism/deviceOutput": "outputDataPointHelp",
        "ism/realtimeAlarm": "alarmDataPointHelp",
        "ism/historyData": "historyDataPointHelp",
        "ism/historyAlarm": "historyAlarmDataPointHelp",
        "ism/deviceStatusInput": "statusDeviceHelp",
        "ism/staleDetector": "staleDataPointHelp",
        "ism/historyStats": "historyStatsDataPointHelp"
      } as Record<string, any>)[this.nodeForm.type] || "targetDataPointHelp";
      return this.$t("FlowManager.".concat(selectedValueCaptured));
    },
    deviceDataPointPlaceholder: function(this: any) {
      var selectedValueCombined = ({
        "ism/deviceInput": "selectInputDataPoint",
        "ism/deviceOutput": "selectOutputDataPoint",
        "ism/realtimeAlarm": "selectAlarmDataPoint",
        "ism/historyData": "selectHistoryDataPoint",
        "ism/historyAlarm": "selectHistoryAlarmDataPoint",
        "ism/deviceStatusInput": "selectStatusDevice",
        "ism/staleDetector": "selectStaleDataPoint",
        "ism/historyStats": "selectHistoryStatsDataPoint"
      } as Record<string, any>)[this.nodeForm.type] || "selectTargetDataPoint";
      return this.$t("FlowManager.".concat(selectedValueCombined));
    },
    visibleNodeFields: function(this: any) {
      var componentInstanceSenary = this,
        derivedList = (this.nodeForm.fields || []).filter(function(this: any, entryItemOctonary?: any) {
          return !entryItemOctonary.hide && componentInstanceSenary.isFieldVisible(entryItemOctonary) && (!componentInstanceSenary.isPrimaryRefField(entryItemOctonary) || "custom" === componentInstanceSenary.nodeRefMode);
        });
      return this.deviceDataBindingNode ? derivedList.filter(function(this: any, entryItemNonary?: any) {
        return !["deviceUuid", "dataUuid", "dataUuids"].includes(entryItemNonary.name);
      }) : derivedList;
    },
    deviceDataPointDisplay: function(this: any) {
      var componentInstanceSeptenary = this;
      if (!this.deviceDataBindingNode) return "";
      var selectedValueCompact = this.nodeForm.additionalInfo || {},
        selectedValueComputed = selectedValueCompact.deviceDataBinding || selectedValueCompact.deviceOutputBinding || {},
        selectedValueContextual = Array.isArray(selectedValueComputed.dataPoints) ? selectedValueComputed.dataPoints : [];
      if (selectedValueComputed.deviceName && selectedValueContextual.length) return "".concat(selectedValueComputed.deviceName, " / ").concat(selectedValueContextual.map(function(this: any, entryItemDenary?: any) {
        return componentInstanceSeptenary.dataPointName(entryItemDenary.dataName);
      }).filter(Boolean).join("、"));
      if (selectedValueComputed.deviceName && selectedValueComputed.dataName) return "".concat(selectedValueComputed.deviceName, " / ").concat(this.dataPointName(selectedValueComputed.dataName));
      var selectedValueCurrent = this.nodeForm.configuration || {};
      return this.deviceOnlyBindingNode && selectedValueCurrent.deviceUuid ? selectedValueComputed.deviceName || this.$t("FlowManager.selectedDevice") : selectedValueCurrent.deviceUuid && Array.isArray(selectedValueCurrent.dataUuids) && selectedValueCurrent.dataUuids.length ? this.$t("FlowManager.selectedDataPoints", {
        count: selectedValueCurrent.dataUuids.length
      }) : selectedValueCurrent.deviceUuid && selectedValueCurrent.dataUuid ? this.$t("FlowManager.selectedDataPoint") : "";
    },
    flowColumns: function(this: any) {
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
    catalogCategories: function(this: any) {
      var componentInstanceOctonary = this,
        resultRecord: Record<string, any> = {};
      this.components.forEach(function(this: any, entryItemAuxiliary?: any) {
        var componentCategoryValue = componentInstanceOctonary.componentCategory(entryItemAuxiliary);
        resultRecord[componentCategoryValue] = (resultRecord[componentCategoryValue] || 0) + 1;
      });
      var itemListTertiary: any[] = ["ism", "endpoint", "common", "filter", "transform", "flow", "action", "external", "ai", "ci", "iot", "stats", "storage", "file", "knowledge", "other"];
      return Object.keys(resultRecord).sort(function(this: any, leftItem?: any, leftItemSecondary?: any) {
        var indexOfValue = itemListTertiary.indexOf(leftItem),
          indexOfValueSecondary = itemListTertiary.indexOf(leftItemSecondary);
        return (indexOfValue < 0 ? itemListTertiary.length : indexOfValue) - (indexOfValueSecondary < 0 ? itemListTertiary.length : indexOfValueSecondary);
      }).map(function(this: any, entryItemAlternate?: any) {
        return {
          category: entryItemAlternate,
          count: resultRecord[entryItemAlternate]
        };
      });
    },
    activeCatalogCategory: function(this: any) {
      return this.selectedCategory || this.catalogCategories[0] && this.catalogCategories[0].category || "other";
    },
    activeCatalogTitle: function(this: any) {
      return this.paletteSearch.trim() ? this.$t("FlowManager.searchComponents") : this.categoryLabel(this.activeCatalogCategory);
    },
    visibleComponents: function(this: any) {
      var componentInstanceNonary = this,
        normalizedTextSecondary = this.paletteSearch.trim().toLowerCase();
      return this.components.filter(function(this: any, entryItemBackup?: any) {
        return !(!normalizedTextSecondary && componentInstanceNonary.componentCategory(entryItemBackup) !== componentInstanceNonary.activeCatalogCategory) && (!normalizedTextSecondary || "".concat(componentInstanceNonary.componentLabel(entryItemBackup), " ").concat(entryItemBackup.type, " ").concat(entryItemBackup.category, " ").concat(entryItemBackup.sourceCategory).toLowerCase().includes(normalizedTextSecondary));
      }).sort(function(this: any, leftItemTertiary?: any, leftItemQuaternary?: any) {
        return componentInstanceNonary.componentLabel(leftItemTertiary).localeCompare(componentInstanceNonary.componentLabel(leftItemQuaternary));
      });
    },
    edgeRelation: function(this: any) {
      return this.selectedEdge ? (this.selectedEdge.getData() || {}).relation || "Success" : "";
    },
    edgeRelations: function(this: any) {
      var componentInstanceDenary = this;
      if (!this.selectedEdge) return [];
      var getCellByIdValue = this.graph.getCellById(this.selectedEdge.getSourceCellId()),
        selectedValueDerived = getCellByIdValue && (getCellByIdValue.getData() || {});
      if (selectedValueDerived && "ec" === selectedValueDerived.componentKind) {
        var valueSet = new Set(this.graph.getEdges().filter(function(this: any, entryItemCached?: any) {
            return entryItemCached !== componentInstanceDenary.selectedEdge && entryItemCached.getSourceCellId() === getCellByIdValue.id;
          }).map(function(this: any, entryItemCandidate?: any) {
            return (entryItemCandidate.getData() || {}).routerId;
          }).filter(Boolean)),
          selectedValueDetailed = Array.isArray(selectedValueDerived.routers) ? selectedValueDerived.routers.map(function(this: any, entryItemCaptured?: any) {
            return entryItemCaptured && entryItemCaptured.id;
          }).filter(function(this: any, entryItemCombined?: any) {
            return entryItemCombined && !valueSet.has(entryItemCombined);
          }) : [];
        return this.edgeRelation && !selectedValueDetailed.includes(this.edgeRelation) && selectedValueDetailed.push(this.edgeRelation), selectedValueDetailed;
      }
      var selectedValueEffective = selectedValueDerived && selectedValueDerived.relationTypes,
        selectedValueExpanded = selectedValueEffective && selectedValueEffective.length ? toConsumableArray(selectedValueEffective) : ["Success", "Failure"];
      return this.edgeRelation && !selectedValueExpanded.includes(this.edgeRelation) && selectedValueExpanded.push(this.edgeRelation), selectedValueExpanded;
    },
    edgeRelationAllowCreate: function(this: any) {
      if (!this.selectedEdge || !this.graph) return false;
      var getCellByIdValueSecondary = this.graph.getCellById(this.selectedEdge.getSourceCellId()),
        selectedValueExtended = getCellByIdValueSecondary && (getCellByIdValueSecondary.getData() || {});
      return Boolean(selectedValueExtended && (selectedValueExtended.relationTypeAllowCreate || !Array.isArray(selectedValueExtended.relationTypes) || !selectedValueExtended.relationTypes.length));
    }
  },
  watch: {
    "$i18n.locale": function(this: any) {
      var componentInstanceAuxiliary = this;
      this.graph && this.graph.getEdges().forEach(function(this: any, entryItemCompact?: any) {
        var selectedValueFallback = (entryItemCompact.getData() || {}).relation || "Success";
        componentInstanceAuxiliary.updateEdgeLabel(entryItemCompact, selectedValueFallback);
      });
    }
  },
  mounted: function(this: any) {
    var componentInstanceAlternate = this;
    return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(this: any) {
      var localValue: any;
      return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
        for (;;) switch (prevValue.prev = prevValue.next) {
          case 0:
            return window.addEventListener("keydown", componentInstanceAlternate.handleFlowKeydown), prevValue.next = 3, componentInstanceAlternate.loadComponents();
          case 3:
            if (!componentInstanceAlternate.standaloneDesigner) {
              prevValue.next = 12;
              break;
            }
            if ((localValue = componentInstanceAlternate.$route.params.flowUuid) && "new" !== localValue) {
              prevValue.next = 9;
              break;
            }
            componentInstanceAlternate.createNewFlow();
            prevValue.next = 11;
            break;
          case 9:
            return prevValue.next = 11, componentInstanceAlternate.loadFlow({
              FlowUuid: localValue
            });
          case 11:
            return prevValue.abrupt("return");
          case 12:
            return prevValue.next = 14, componentInstanceAlternate.refresh();
          case 14:
          case "end":
            return prevValue.stop();
        }
      }, resolveValue);
    }))();
  },
  beforeDestroy: function(this: any) {
    window.removeEventListener("keydown", this.handleFlowKeydown);
    this.stopDebugRealtimeListener();
    this.stopDebugPlaybackTimer();
    this.graph && this.graph.dispose();
  },
  methods: {
    clearGraphSelection: function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      return flowgraphMod.clearGraphSelection.apply(this, arguments as any);
    },
    getGraphSelectedCell: function(this: any, fieldValueNonary?: any) {
      return flowgraphMod.getGraphSelectedCell.apply(this, arguments as any);
    },
    handleFlowKeydown: function(this: any, eventTertiary?: any) {
      return flowgraphMod.handleFlowKeydown.apply(this, arguments as any);
    },
    initGraph: function(this: any) {
      return flowgraphMod.initGraph.apply(this, arguments as any);
    },
    loadComponents: function(this: any) {
      var componentInstanceCached = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary(this: any) {
        var currentValueSecondary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorState?: any) {
          for (;;) switch (iteratorState.prev = iteratorState.next) {
            case 0:
              return iteratorState.prev = 0, iteratorState.next = 3, flowApi.flowComponents();
            case 3:
              currentValueSecondary = iteratorState.sent;
              componentInstanceCached.components = Array.isArray(currentValueSecondary && currentValueSecondary.data && currentValueSecondary.data.data) ? currentValueSecondary.data.data : [];
              componentInstanceCached.catalogCategories.some(function(this: any, entryItemContextual?: any) {
                return entryItemContextual.category === componentInstanceCached.selectedCategory;
              }) || (componentInstanceCached.selectedCategory = componentInstanceCached.catalogCategories[0] && componentInstanceCached.catalogCategories[0].category || "other");
              iteratorState.next = 11;
              break;
            case 8:
              iteratorState.prev = 8;
              iteratorState.t0 = iteratorState.catch(0);
              componentInstanceCached.$message.error(componentInstanceCached.$t("FlowManager.componentsFailed"));
            case 11:
            case "end":
              return iteratorState.stop();
          }
        }, resolveValueSecondary, null, [[0, 8]]);
      }))();
    },
    refresh: function(this: any) {
      var componentInstanceCandidate = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueTertiary(this: any) {
        var currentValueTertiary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSecondary?: any) {
          for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
            case 0:
              return componentInstanceCandidate.loading = true, iteratorStateSecondary.prev = 1, iteratorStateSecondary.next = 4, flowApi.flowList();
            case 4:
              currentValueTertiary = iteratorStateSecondary.sent;
              componentInstanceCandidate.flows = Array.isArray(currentValueTertiary && currentValueTertiary.data && currentValueTertiary.data.data) ? currentValueTertiary.data.data : [];
            case 6:
              return iteratorStateSecondary.prev = 6, componentInstanceCandidate.loading = false, iteratorStateSecondary.finish(6);
            case 9:
            case "end":
              return iteratorStateSecondary.stop();
          }
        }, resolveValueTertiary, null, [[1,, 6, 9]]);
      }))();
    },
    showEditor: function(this: any, fieldValueDenary?: any) {
      var componentInstanceCaptured = this;
      this.editorVisible = true;
      this.$nextTick(function(this: any) {
        componentInstanceCaptured.graph || componentInstanceCaptured.initGraph();
        fieldValueDenary();
        componentInstanceCaptured.resizeGraph();
      });
    },
    resizeGraph: function(this: any) {
      return flowgraphMod.resizeGraph.apply(this, arguments as any);
    },
    togglePalette: function(this: any) {
      this.paletteCollapsed = !this.paletteCollapsed;
      this.resizeGraph();
    },
    toggleProperties: function(this: any) {
      this.propertiesVisible = !this.propertiesVisible;
      this.resizeGraph();
    },
    selectCategory: function(this: any, fieldValueAuxiliary?: any) {
      this.selectedCategory = fieldValueAuxiliary;
      this.paletteSearch = "";
    },
    closeEditor: function(this: any) {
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
    newFlow: function(this: any) {
      this.standaloneDesigner ? this.createNewFlow() : this.openDesigner("new");
    },
    createNewFlow: function(this: any) {
      var componentInstanceCompact = this;
      this.showEditor(function(this: any) {
        componentInstanceCompact.current = {
          FlowUuid: "",
          Name: componentInstanceCompact.$t("FlowManager.newFlowName"),
          Description: "",
          Status: 0,
          Version: 0
        };
        componentInstanceCompact.clearDebugPlayback();
        componentInstanceCompact.graph.clearCells();
        componentInstanceCompact.selectedNode = null;
        componentInstanceCompact.propertiesVisible = false;
        componentInstanceCompact.addInput(180, 180);
      });
    },
    openFlow: function(this: any, flowUuidValue?: any) {
      if (this.standaloneDesigner) return this.loadFlow(flowUuidValue);
      this.openDesigner(flowUuidValue.FlowUuid);
    },
    loadFlow: function(this: any, flowUuidValueSecondary?: any) {
      var componentInstanceComputed = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuaternary(this: any) {
        var currentValueQuaternary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateTertiary?: any) {
          for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
            case 0:
              return iteratorStateTertiary.next = 2, flowApi.flowGet(flowUuidValueSecondary.FlowUuid);
            case 2:
              currentValueQuaternary = iteratorStateTertiary.sent;
              componentInstanceComputed.showEditor(function(this: any) {
                componentInstanceComputed.current = currentValueQuaternary.data.data;
                componentInstanceComputed.loadDSL(componentInstanceComputed.current.DraftJSON);
                componentInstanceComputed.selectedNode = null;
                componentInstanceComputed.propertiesVisible = false;
              });
            case 4:
            case "end":
              return iteratorStateTertiary.stop();
          }
        }, resolveValueQuaternary);
      }))();
    },
    openDesigner: function(this: any, fieldValueAlternate?: any) {
      var resolveValueQuinary = this.$router.resolve({
        name: "FlowDesigner",
        params: {
          flowUuid: fieldValueAlternate || "new"
        }
      });
      window.open(resolveValueQuinary.href, "_blank") || (window.location.href = resolveValueQuinary.href);
    },
    openHelp: function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var selectedValueJoined = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
        resolveValueSenary = this.$router.resolve({
          name: "FlowDesignerHelp",
          query: selectedValueJoined ? {
            component: selectedValueJoined
          } : {}
        });
      window.open(resolveValueSenary.href, "_blank") || (window.location.href = resolveValueSenary.href);
    },
    openDebug: function(this: any) {
      var componentInstanceContextual = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSeptenary(this: any) {
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateQuaternary?: any) {
          for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
            case 0:
              return componentInstanceContextual.debugVisible = true, componentInstanceContextual.debugTrace = "debug-".concat(Date.now()), componentInstanceContextual.debugStatus = "", componentInstanceContextual.debugEvents = [], componentInstanceContextual.debugResponse = null, componentInstanceContextual.clearDebugPlayback(), iteratorStateQuaternary.next = 8, componentInstanceContextual.refreshDebugInputs();
            case 8:
              componentInstanceContextual.debugVisible && componentInstanceContextual.startDebugRealtimeListener();
            case 9:
            case "end":
              return iteratorStateQuaternary.stop();
          }
        }, resolveValueSeptenary);
      }))();
    },
    closeDebug: function(this: any) {
      this.debugging || (this.debugVisible = false, this.stopDebugRealtimeListener());
    },
    startDebugRealtimeListener: function(this: any) {
      this.$EventBus && (this.$EventBus.$off("readDataPush", this.handleDebugRealtimePush), this.$EventBus.$off("RealAlarm", this.handleDebugRealtimeAlarm), this.$EventBus.$on("readDataPush", this.handleDebugRealtimePush), this.$EventBus.$on("RealAlarm", this.handleDebugRealtimeAlarm));
    },
    stopDebugRealtimeListener: function(this: any) {
      this.$EventBus && (this.$EventBus.$off("readDataPush", this.handleDebugRealtimePush), this.$EventBus.$off("RealAlarm", this.handleDebugRealtimeAlarm));
    },
    handleDebugRealtimePush: function(this: any, deviceUuidValue?: any) {
      var componentInstanceCurrent = this,
        selectedValueKeyed = deviceUuidValue && (deviceUuidValue.DeviceUuid || deviceUuidValue.deviceUuid),
        selectedValueLinked = deviceUuidValue && (deviceUuidValue.Data || deviceUuidValue.data);
      if (selectedValueKeyed && Array.isArray(selectedValueLinked) && this.debugInputs.length) {
        var formatDateTimeValue = this.formatDateTime(new Date());
        this.debugInputs = this.debugInputs.map(function(this: any, entryItemCurrent?: any) {
          if (entryItemCurrent.deviceUuid !== selectedValueKeyed) return entryItemCurrent;
          var findValue = selectedValueLinked.find(function(this: any, entryItemDerived?: any) {
            return (entryItemDerived && (entryItemDerived.ModelDataUuid || entryItemDerived.modelDataUuid || entryItemDerived.Uuid || entryItemDerived.uuid)) === entryItemCurrent.dataUuid || entryItemDerived && (entryItemDerived.Uuid === entryItemCurrent.dataUuid || entryItemDerived.uuid === entryItemCurrent.dataUuid);
          });
          if (!findValue) return entryItemCurrent;
          var selectedValueLocal = Object.prototype.hasOwnProperty.call(findValue, "Value") ? findValue.Value : findValue.value;
          return extendsHelper(extendsHelper({}, entryItemCurrent), {}, {
            value: componentInstanceCurrent.normalizeRealtimeValue(selectedValueLocal),
            rawValue: selectedValueLocal,
            updatedAt: formatDateTimeValue,
            available: true,
            error: ""
          });
        });
      }
    },
    handleDebugRealtimeAlarm: function(this: any, deviceUuidValueSecondary?: any) {
      var componentInstanceDerived = this,
        selectedValueMapped = deviceUuidValueSecondary && (deviceUuidValueSecondary.DeviceUuid || deviceUuidValueSecondary.deviceUuid),
        selectedValueMerged = deviceUuidValueSecondary && (deviceUuidValueSecondary.ModelDataUuid || deviceUuidValueSecondary.modelDataUuid || deviceUuidValueSecondary.DataUuid || deviceUuidValueSecondary.dataUuid);
      selectedValueMapped && selectedValueMerged && this.debugInputs.length && (this.debugInputs = this.debugInputs.map(function(this: any, entryItemDetailed?: any) {
        if ("alarm" !== entryItemDetailed.sourceType || entryItemDetailed.deviceUuid !== selectedValueMapped || entryItemDetailed.dataUuid !== selectedValueMerged) return entryItemDetailed;
        var alarmDebugPayloadValue = componentInstanceDerived.alarmDebugPayload(deviceUuidValueSecondary, entryItemDetailed);
        return extendsHelper(extendsHelper({}, entryItemDetailed), {}, {
          deviceName: alarmDebugPayloadValue.deviceName || entryItemDetailed.deviceName,
          dataName: alarmDebugPayloadValue.dataName || entryItemDetailed.dataName,
          value: componentInstanceDerived.normalizeRealtimeValue(alarmDebugPayloadValue.realValue),
          rawValue: alarmDebugPayloadValue.realValue,
          updatedAt: alarmDebugPayloadValue.happenTime || componentInstanceDerived.formatDateTime(new Date()),
          available: true,
          eventPayload: alarmDebugPayloadValue,
          error: ""
        });
      }));
    },
    alarmDebugPayload: function(this: any, fieldValueBackup?: any, dataUuidValue?: any, fieldValueCached?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var handleAction = function(this: any, fieldValueCandidate?: any, fieldValueCaptured?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
          var selectedValueNested = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          return fieldValueBackup && Object.prototype.hasOwnProperty.call(fieldValueBackup, fieldValueCandidate) ? fieldValueBackup[fieldValueCandidate] : fieldValueBackup && Object.prototype.hasOwnProperty.call(fieldValueBackup, fieldValueCaptured) ? fieldValueBackup[fieldValueCaptured] : selectedValueNested;
        },
        computedValueSecondary = handleAction("ModelDataUuid", "modelDataUuid", handleAction("DataUuid", "dataUuid", dataUuidValue.dataUuid)),
        computedValueTertiary = handleAction("RealValue", "realValue", null == fieldValueCached ? "" : fieldValueCached);
      return {
        deviceUuid: handleAction("DeviceUuid", "deviceUuid", dataUuidValue.deviceUuid),
        deviceName: handleAction("DeviceName", "deviceName", dataUuidValue.deviceName || ""),
        dataUuid: computedValueSecondary,
        dataName: handleAction("DataName", "dataName", dataUuidValue.dataName || ""),
        value: String(handleAction("Value", "value", "1")),
        alarmId: handleAction("ID", "id", handleAction("AlarmID", "alarmId", 0)),
        alarmLevel: handleAction("AlarmLevel", "alarmLevel", 0),
        alarmMessage: handleAction("AlarmMessage", "alarmMessage", ""),
        alarmClearMessage: handleAction("AlarmClearMessage", "alarmClearMessage", ""),
        realValue: null == computedValueTertiary ? "" : String(computedValueTertiary),
        happenTime: handleAction("HappenTime", "happenTime", "")
      };
    },
    debugInputBindings: function(this: any) {
      var componentInstanceDetailed = this;
      if (!this.graph) return [];
      var itemListQuaternary: any[] = [];
      return this.graph.getNodes().forEach(function(this: any, entryItemEffective?: any) {
        var selectedValueNormalized = entryItemEffective.getData() || {},
          selectedValueOrdered = selectedValueNormalized.configuration || {},
          selectedValueOutgoing = Array.isArray(selectedValueOrdered.dataUuids) ? selectedValueOrdered.dataUuids : selectedValueOrdered.dataUuid ? [selectedValueOrdered.dataUuid] : [],
          selectedValuePending = selectedValueNormalized.additionalInfo || {},
          selectedValuePreferred = selectedValuePending.deviceDataBinding || selectedValuePending.deviceOutputBinding || {};
        if (["ism/historyData", "ism/historyAlarm", "ism/historyStats"].includes(selectedValueNormalized.type)) {
          if ((componentInstanceDetailed.graph.getIncomingEdges(entryItemEffective) || []).length || !selectedValueOrdered.deviceUuid || !selectedValueOutgoing.filter(Boolean).length) return;
          itemListQuaternary.push({
            key: "".concat(entryItemEffective.id, ":").concat(selectedValueOrdered.deviceUuid, ":query"),
            nodeId: entryItemEffective.id,
            sourceType: "ism/historyAlarm" === selectedValueNormalized.type ? "historyAlarm" : "ism/historyStats" === selectedValueNormalized.type ? "historyStats" : "historyData",
            deviceUuid: selectedValueOrdered.deviceUuid,
            deviceName: selectedValuePreferred.deviceName || "",
            dataUuid: selectedValueOutgoing.filter(Boolean)[0],
            dataUuids: selectedValueOutgoing.filter(Boolean),
            dataName: (selectedValuePreferred.dataPoints || []).map(function(this: any, entryItemExpanded?: any) {
              return entryItemExpanded && entryItemExpanded.dataName;
            }).filter(Boolean).join("、"),
            unit: "",
            queryConfiguration: extendsHelper({}, selectedValueOrdered)
          });
        } else "ism/deviceStatusInput" === selectedValueNormalized.type && selectedValueOrdered.deviceUuid ? itemListQuaternary.push({
          key: "".concat(entryItemEffective.id, ":").concat(selectedValueOrdered.deviceUuid, ":status"),
          nodeId: entryItemEffective.id,
          sourceType: "status",
          deviceUuid: selectedValueOrdered.deviceUuid,
          deviceName: selectedValuePreferred.deviceName || "",
          dataUuid: "device-status",
          dataName: componentInstanceDetailed.$t("FlowManager.deviceStatusSource"),
          unit: ""
        }) : ["ism/deviceInput", "ism/realtimeAlarm", "ism/staleDetector"].includes(selectedValueNormalized.type) && selectedValueOutgoing.filter(Boolean).forEach(function(this: any, entryItemExtended?: any) {
          var selectedValuePrepared = (selectedValuePreferred.dataPoints || []).find(function(this: any, entryItemFallback?: any) {
            return entryItemFallback && entryItemFallback.dataUuid === entryItemExtended;
          }) || {};
          itemListQuaternary.push({
            key: "".concat(entryItemEffective.id, ":").concat(selectedValueOrdered.deviceUuid, ":").concat(entryItemExtended),
            nodeId: entryItemEffective.id,
            sourceType: "ism/realtimeAlarm" === selectedValueNormalized.type ? "alarm" : "ism/staleDetector" === selectedValueNormalized.type ? "stale" : "device",
            deviceUuid: selectedValueOrdered.deviceUuid,
            deviceName: selectedValuePreferred.deviceName || "",
            dataUuid: entryItemExtended,
            dataName: selectedValuePrepared.dataName || (selectedValueOutgoing.length === 1 ? selectedValuePreferred.dataName : "") || "",
            unit: selectedValuePrepared.unit || (selectedValueOutgoing.length === 1 ? selectedValuePreferred.unit : "") || ""
          });
        });
      }), itemListQuaternary.filter(function(this: any, entryItemFiltered?: any) {
        return entryItemFiltered.deviceUuid && entryItemFiltered.dataUuid;
      });
    },
    refreshDebugInputs: function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var componentInstanceEffective = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueOctonary(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
        var currentValueQuinary: any, currentValueSenary: any, currentValueSeptenary: any, currentValueOctonary: any, currentValueNonary: any, currentValueDenary: any, currentValueAuxiliary: any, currentValueAlternate: any, currentValueBackup: any, currentValueCached: any, currentValueCandidate: any, currentValueCaptured: any, currentValueCombined: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateQuinary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
          for (;;) switch (iteratorStateQuinary.prev = iteratorStateQuinary.next) {
            case 0:
              if (!componentInstanceEffective.debugInputLoading) {
                iteratorStateQuinary.next = 2;
                break;
              }
              return iteratorStateQuinary.abrupt("return");
            case 2:
              if ((currentValueQuinary = componentInstanceEffective.debugInputBindings()).length) {
                iteratorStateQuinary.next = 7;
                break;
              }
              return componentInstanceEffective.debugInputs = [], componentInstanceEffective.debugInputKey = "", iteratorStateQuinary.abrupt("return");
            case 7:
              if (currentValueSenary = componentInstanceEffective.debugInputKey, componentInstanceEffective.debugInputLoading = true, iteratorStateQuinary.prev = 9, componentInstanceEffective.outputDeviceTree.length) {
                iteratorStateQuinary.next = 13;
                break;
              }
              return iteratorStateQuinary.next = 13, componentInstanceEffective.loadOutputDeviceTree();
            case 13:
              return currentValueSeptenary = {}, currentValueOctonary = currentValueQuinary.filter(function(this: any, entryItemGrouped?: any) {
                return ["device", "alarm"].includes(entryItemGrouped.sourceType);
              }), iteratorStateQuinary.next = 17, Promise.all(toConsumableArray(new Set(currentValueOctonary.map(function(this: any, entryItemHandled?: any) {
                return entryItemHandled.deviceUuid;
              }))).map(function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
                var resolvedValue = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueNonary(this: any, fieldValueCombined?: any) {
                  var currentValueCompact: any, currentValueComputed: any, currentValueContextual: any, currentValueCurrent: any, currentValueDerived: any;
                  return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSenary?: any) {
                    for (;;) switch (iteratorStateSenary.prev = iteratorStateSenary.next) {
                      case 0:
                        return currentValueCompact = componentInstanceEffective.findOutputDevice(componentInstanceEffective.outputDeviceTree, fieldValueCombined), currentValueComputed = currentValueCompact && currentValueCompact.value || {}, iteratorStateSenary.prev = 2, iteratorStateSenary.next = 5, monitorApi.fetchMonitorRealData({
                          uuid: fieldValueCombined,
                          IsRemoveGW: Boolean(currentValueComputed.IsRemoteGw),
                          ProjectUuid: currentValueComputed.ProjectUUID || ""
                        });
                      case 5:
                        currentValueContextual = iteratorStateSenary.sent;
                        currentValueCurrent = currentValueContextual.data && currentValueContextual.data.code === 0;
                        currentValueSeptenary[fieldValueCombined] = {
                          device: currentValueCompact,
                          data: currentValueCurrent && currentValueContextual.data.realData || [],
                          error: currentValueCurrent ? "" : currentValueContextual.data && currentValueContextual.data.msg || componentInstanceEffective.$t("FlowManager.realtimeReadFailed")
                        };
                        iteratorStateSenary.next = 14;
                        break;
                      case 10:
                        iteratorStateSenary.prev = 10;
                        iteratorStateSenary.t0 = iteratorStateSenary.catch(2);
                        currentValueDerived = iteratorStateSenary.t0.response && iteratorStateSenary.t0.response.data;
                        currentValueSeptenary[fieldValueCombined] = {
                          device: currentValueCompact,
                          data: [],
                          error: currentValueDerived && currentValueDerived.msg || iteratorStateSenary.t0.message || componentInstanceEffective.$t("FlowManager.realtimeReadFailed")
                        };
                      case 14:
                      case "end":
                        return iteratorStateSenary.stop();
                    }
                  }, resolveValueNonary, null, [[2, 10]]);
                }));
                return function(this: any, fieldValueCompact?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
                  return resolvedValue.apply(this, arguments as any);
                };
              }()));
            case 17:
              if (currentValueNonary = currentValueQuinary.filter(function(this: any, entryItemIncoming?: any) {
                return "alarm" === entryItemIncoming.sourceType;
              }), currentValueDenary = [], currentValueAuxiliary = "", !currentValueNonary.length) {
                iteratorStateQuinary.next = 32;
                break;
              }
              return iteratorStateQuinary.prev = 21, iteratorStateQuinary.next = 24, alarmApi.getCurrentAlarmList({
                deviceList: toConsumableArray(new Set(currentValueNonary.map(function(this: any, entryItemIndexed?: any) {
                  return entryItemIndexed.deviceUuid;
                }))),
                dataList: toConsumableArray(new Set(currentValueNonary.map(function(this: any, entryItemJoined?: any) {
                  return entryItemJoined.dataUuid;
                })))
              });
            case 24:
              (currentValueAlternate = iteratorStateQuinary.sent).data && currentValueAlternate.data.code === 0 ? currentValueDenary = currentValueAlternate.data.list || [] : currentValueAuxiliary = currentValueAlternate.data && currentValueAlternate.data.msg || componentInstanceEffective.$t("FlowManager.alarmReadFailed");
              iteratorStateQuinary.next = 32;
              break;
            case 28:
              iteratorStateQuinary.prev = 28;
              iteratorStateQuinary.t0 = iteratorStateQuinary.catch(21);
              currentValueBackup = iteratorStateQuinary.t0.response && iteratorStateQuinary.t0.response.data;
              currentValueAuxiliary = currentValueBackup && currentValueBackup.msg || iteratorStateQuinary.t0.message || componentInstanceEffective.$t("FlowManager.alarmReadFailed");
            case 32:
              componentInstanceEffective.debugInputs = currentValueQuinary.map(function(this: any, entryItemKeyed?: any) {
                if (["historyData", "historyAlarm", "historyStats"].includes(entryItemKeyed.sourceType)) {
                  var findOutputDeviceValue = componentInstanceEffective.findOutputDevice(componentInstanceEffective.outputDeviceTree, entryItemKeyed.deviceUuid);
                  return extendsHelper(extendsHelper({}, entryItemKeyed), {}, {
                    deviceName: entryItemKeyed.deviceName || findOutputDeviceValue && findOutputDeviceValue.text || entryItemKeyed.deviceUuid,
                    dataName: entryItemKeyed.dataName || componentInstanceEffective.$t("FlowManager.selectedDataPoints", {
                      count: entryItemKeyed.dataUuids.length
                    }),
                    value: componentInstanceEffective.$t("FlowManager.queryOnExecution"),
                    rawValue: null,
                    updatedAt: componentInstanceEffective.$t("FlowManager.queryUsesCurrentTime"),
                    available: true,
                    eventPayload: {},
                    error: ""
                  });
                }
                if (["status", "stale"].includes(entryItemKeyed.sourceType)) {
                  var findOutputDeviceValueSecondary = componentInstanceEffective.findOutputDevice(componentInstanceEffective.outputDeviceTree, entryItemKeyed.deviceUuid),
                    selectedValuePrimary = entryItemKeyed.deviceName || findOutputDeviceValueSecondary && findOutputDeviceValueSecondary.text || entryItemKeyed.deviceUuid,
                    selectedValueQueued = "status" === entryItemKeyed.sourceType ? {
                      deviceUuid: entryItemKeyed.deviceUuid,
                      deviceName: selectedValuePrimary,
                      status: "online",
                      statusCode: 1
                    } : {
                      deviceUuid: entryItemKeyed.deviceUuid,
                      deviceName: selectedValuePrimary,
                      dataUuid: entryItemKeyed.dataUuid,
                      dataName: entryItemKeyed.dataName,
                      status: "stale"
                    };
                  return extendsHelper(extendsHelper({}, entryItemKeyed), {}, {
                    deviceName: selectedValuePrimary,
                    value: "status" === entryItemKeyed.sourceType ? "online" : "stale",
                    rawValue: null,
                    updatedAt: componentInstanceEffective.$t("FlowManager.queryUsesCurrentTime"),
                    available: true,
                    eventPayload: selectedValueQueued,
                    error: ""
                  });
                }
                var selectedValueReceived = currentValueSeptenary[entryItemKeyed.deviceUuid] || {
                    data: []
                  },
                  selectedValueResolved = selectedValueReceived.data.find(function(this: any, entryItemLinked?: any) {
                    return entryItemLinked.mduid === entryItemKeyed.dataUuid || entryItemLinked.uuid === entryItemKeyed.dataUuid || entryItemLinked.ModelDataUuid === entryItemKeyed.dataUuid;
                  }) || null,
                  selectedValueSelected = selectedValueResolved && Object.prototype.hasOwnProperty.call(selectedValueResolved, "value") ? selectedValueResolved.value : selectedValueResolved && selectedValueResolved.Value,
                  selectedValueShared = "alarm" === entryItemKeyed.sourceType && currentValueDenary.find(function(this: any, entryItemLocal?: any) {
                    var selectedValueTarget = entryItemLocal.DeviceUuid || entryItemLocal.deviceUuid,
                      selectedValueTemporary = entryItemLocal.ModelDataUuid || entryItemLocal.modelDataUuid || entryItemLocal.DataUuid || entryItemLocal.dataUuid;
                    return selectedValueTarget === entryItemKeyed.deviceUuid && selectedValueTemporary === entryItemKeyed.dataUuid;
                  }) || null,
                  selectedValueSource = selectedValueShared ? componentInstanceEffective.alarmDebugPayload(selectedValueShared, entryItemKeyed, selectedValueSelected) : null,
                  selectedValueStaged = "alarm" === entryItemKeyed.sourceType ? Boolean(selectedValueShared) : Boolean(selectedValueResolved);
                return extendsHelper(extendsHelper({}, entryItemKeyed), {}, {
                  deviceName: entryItemKeyed.deviceName || selectedValueReceived.device && selectedValueReceived.device.text || entryItemKeyed.deviceUuid,
                  dataName: selectedValueResolved && (selectedValueResolved.name || selectedValueResolved.DataName) || entryItemKeyed.dataName || entryItemKeyed.dataUuid,
                  unit: selectedValueResolved && (selectedValueResolved.unit || selectedValueResolved.Unit) || entryItemKeyed.unit || "",
                  value: selectedValueResolved ? componentInstanceEffective.normalizeRealtimeValue(selectedValueSelected) : selectedValueSource ? componentInstanceEffective.normalizeRealtimeValue(selectedValueSource.realValue) : null,
                  rawValue: selectedValueResolved ? selectedValueSelected : null,
                  updatedAt: selectedValueSource ? selectedValueSource.happenTime : selectedValueResolved && (selectedValueResolved.UpdatedAt || selectedValueResolved.updatedAt || selectedValueResolved.UpdateTime) || "",
                  available: selectedValueStaged,
                  eventPayload: selectedValueSource,
                  error: "alarm" === entryItemKeyed.sourceType ? currentValueAuxiliary || (selectedValueShared ? "" : componentInstanceEffective.$t("FlowManager.noActiveAlarm")) : selectedValueReceived.error || ""
                });
              });
              currentValueCached = componentInstanceEffective.debugInputs.find(function(this: any, entryItemMapped?: any) {
                return entryItemMapped.key === currentValueSenary && entryItemMapped.available;
              });
              currentValueCandidate = componentInstanceEffective.debugInputs.find(function(this: any, entryItemMerged?: any) {
                return entryItemMerged.available;
              });
              componentInstanceEffective.debugInputKey = (currentValueCached || currentValueCandidate || componentInstanceEffective.debugInputs[0] || {}).key || "";
              iteratorStateQuinary.next = 44;
              break;
            case 38:
              iteratorStateQuinary.prev = 38;
              iteratorStateQuinary.t1 = iteratorStateQuinary.catch(9);
              currentValueCaptured = iteratorStateQuinary.t1.response && iteratorStateQuinary.t1.response.data;
              currentValueCombined = currentValueCaptured && currentValueCaptured.msg || iteratorStateQuinary.t1.message || componentInstanceEffective.$t("FlowManager.realtimeReadFailed");
              componentInstanceEffective.debugInputs = currentValueQuinary.map(function(this: any, entryItemNested?: any) {
                return extendsHelper(extendsHelper({}, entryItemNested), {}, {
                  value: null,
                  rawValue: null,
                  updatedAt: "",
                  available: false,
                  error: currentValueCombined
                });
              });
              componentInstanceEffective.debugInputKey = (componentInstanceEffective.debugInputs[0] || {}).key || "";
            case 44:
              return iteratorStateQuinary.prev = 44, componentInstanceEffective.debugInputLoading = false, iteratorStateQuinary.finish(44);
            case 47:
            case "end":
              return iteratorStateQuinary.stop();
          }
        }, resolveValueOctonary, null, [[9, 38, 44, 47], [21, 28]]);
      }))();
    },
    normalizeRealtimeValue: function(this: any, trimValue?: any) {
      if ("string" != typeof trimValue) return trimValue;
      var normalizedTextTertiary = trimValue.trim();
      return "true" === normalizedTextTertiary || "false" !== normalizedTextTertiary && (/^-?\d+$/.test(normalizedTextTertiary) ? Number.parseInt(normalizedTextTertiary, 10) : /^-?(?:\d+\.\d*|\d*\.\d+)(?:e[+-]?\d+)?$/i.test(normalizedTextTertiary) ? Number.parseFloat(normalizedTextTertiary) : trimValue);
    },
    debugInputLabel: function(this: any, deviceNameValue?: any) {
      var derivedListSecondary = "".concat(deviceNameValue.deviceName || deviceNameValue.deviceUuid, " / ").concat(deviceNameValue.dataName || deviceNameValue.dataUuid),
        selectedValueUpdated = ({
          alarm: "realtimeAlarmSource",
          historyData: "historyDataSource",
          historyAlarm: "historyAlarmSource",
          historyStats: "historyStatsSource",
          status: "deviceStatusSource",
          stale: "staleSource"
        } as Record<string, any>)[deviceNameValue.sourceType] || "deviceDataSource",
        $tValue = this.$t("FlowManager.".concat(selectedValueUpdated));
      return deviceNameValue.available ? "[".concat($tValue, "] ").concat(derivedListSecondary, " = ").concat(this.displayRealtimeValue(deviceNameValue)).concat(deviceNameValue.unit ? " ".concat(deviceNameValue.unit) : "") : "[".concat($tValue, "] ").concat(derivedListSecondary, " (").concat(deviceNameValue.error || this.$t("FlowManager.realtimeUnavailable"), ")");
    },
    displayRealtimeValue: function(this: any, selectedRecord?: any) {
      return selectedRecord && selectedRecord.available ? null === selectedRecord.value ? "null" : "object" === typeofValue(selectedRecord.value) ? this.formatDebugValue(selectedRecord.value) : String(selectedRecord.value) : "-";
    },
    debugInputValueLabel: function(this: any, sourceTypeValue?: any) {
      return this.$t(["historyData", "historyAlarm", "historyStats"].includes(sourceTypeValue && sourceTypeValue.sourceType) ? "FlowManager.realtimeInput" : "FlowManager.currentValue");
    },
    realtimeDebugRequest: function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var currentValueDetailed = arguments,
        componentInstanceExpanded = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueDenary(this: any) {
        var currentValueEffective: any, currentValueExpanded: any, currentValueExtended: any, currentValueFallback: any, currentValueFiltered: any, currentValueGrouped: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSeptenary?: any) {
          for (;;) switch (iteratorStateSeptenary.prev = iteratorStateSeptenary.next) {
            case 0:
              return currentValueEffective = currentValueDetailed.length > 0 && void 0 !== currentValueDetailed[0] ? currentValueDetailed[0] : "debug", iteratorStateSeptenary.next = 3, componentInstanceExpanded.refreshDebugInputs();
            case 3:
              if (currentValueExpanded = componentInstanceExpanded.debugSelectedInput) {
                iteratorStateSeptenary.next = 7;
                break;
              }
              return componentInstanceExpanded.$message.warning(componentInstanceExpanded.$t("FlowManager.noConfiguredRealtimeInput")), iteratorStateSeptenary.abrupt("return", null);
            case 7:
              if (currentValueExpanded.available) {
                iteratorStateSeptenary.next = 10;
                break;
              }
              return componentInstanceExpanded.$message.error(currentValueExpanded.error || componentInstanceExpanded.$t("FlowManager.realtimeUnavailable")), iteratorStateSeptenary.abrupt("return", null);
            case 10:
              return currentValueExtended = "".concat(currentValueEffective, "-").concat(currentValueExpanded.dataUuid, "-").concat(Date.now()), componentInstanceExpanded.debugTrace = currentValueExtended, currentValueFallback = ["historyData", "historyAlarm", "historyStats"].includes(currentValueExpanded.sourceType), currentValueFiltered = ["status", "stale"].includes(currentValueExpanded.sourceType), currentValueGrouped = {
                msgType: "alarm" === currentValueExpanded.sourceType ? "ISM_REALTIME_ALARM" : currentValueFallback ? "ISM_CONFIGURED_QUERY" : "status" === currentValueExpanded.sourceType ? "ISM_DEVICE_STATUS" : "stale" === currentValueExpanded.sourceType ? "ISM_DATA_STALE" : "ISM_DEVICE_DATA",
                traceId: currentValueExtended,
                deviceUuid: currentValueExpanded.deviceUuid,
                deviceName: currentValueExpanded.deviceName || "",
                dataUuid: currentValueExpanded.dataUuid,
                dataName: currentValueExpanded.dataName || "",
                value: currentValueExpanded.value
              }, ("alarm" === currentValueExpanded.sourceType || currentValueFallback || currentValueFiltered) && (currentValueGrouped.payload = currentValueExpanded.eventPayload), currentValueGrouped.startNodeId = currentValueExpanded.nodeId, iteratorStateSeptenary.abrupt("return", currentValueGrouped);
            case 18:
            case "end":
              return iteratorStateSeptenary.stop();
          }
        }, resolveValueDenary);
      }))();
    },
    aggregateDebugRequests: function(this: any, traceIdValue?: any) {
      var selectedValueValidated = this.graph && this.graph.getNodes().some(function(this: any, entryItemNormalized?: any) {
          return "ism/dataAggregate" === (entryItemNormalized.getData() || {}).type;
        }),
        debugSelectedInputValueTertiary = this.debugSelectedInput;
      if (!selectedValueValidated || !debugSelectedInputValueTertiary || !["device", "alarm"].includes(debugSelectedInputValueTertiary.sourceType)) return [];
      var derivedListTertiary = this.debugInputs.filter(function(this: any, entryItemOrdered?: any) {
        return entryItemOrdered.nodeId === debugSelectedInputValueTertiary.nodeId && entryItemOrdered.sourceType === debugSelectedInputValueTertiary.sourceType && entryItemOrdered.available;
      });
      return derivedListTertiary.length < 2 ? [] : derivedListTertiary.map(function(this: any, entryItemOutgoing?: any) {
        var msgTypeRecord: Record<string, any> = {
          msgType: "alarm" === entryItemOutgoing.sourceType ? "ISM_REALTIME_ALARM" : "ISM_DEVICE_DATA",
          traceId: traceIdValue.traceId,
          deviceUuid: entryItemOutgoing.deviceUuid,
          deviceName: entryItemOutgoing.deviceName || "",
          dataUuid: entryItemOutgoing.dataUuid,
          dataName: entryItemOutgoing.dataName || "",
          value: entryItemOutgoing.value,
          startNodeId: entryItemOutgoing.nodeId
        };
        return "alarm" === entryItemOutgoing.sourceType && (msgTypeRecord.payload = entryItemOutgoing.eventPayload), msgTypeRecord;
      });
    },
    runDebug: function(this: any) {
      var componentInstanceExtended = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAuxiliary(this: any) {
        var currentValueHandled: any, currentValueIncoming: any, currentValueIndexed: any, currentValueJoined: any, currentValueKeyed: any, currentValueLinked: any, currentValueLocal: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateOctonary?: any) {
          for (;;) switch (iteratorStateOctonary.prev = iteratorStateOctonary.next) {
            case 0:
              if (componentInstanceExtended.current && !componentInstanceExtended.debugging) {
                iteratorStateOctonary.next = 2;
                break;
              }
              return iteratorStateOctonary.abrupt("return");
            case 2:
              return iteratorStateOctonary.next = 4, componentInstanceExtended.realtimeDebugRequest("debug");
            case 4:
              if (currentValueHandled = iteratorStateOctonary.sent) {
                iteratorStateOctonary.next = 7;
                break;
              }
              return iteratorStateOctonary.abrupt("return");
            case 7:
              return componentInstanceExtended.debugging = true, componentInstanceExtended.debugStatus = "", componentInstanceExtended.debugEvents = [], componentInstanceExtended.debugResponse = null, componentInstanceExtended.clearDebugPlayback(), iteratorStateOctonary.prev = 12, currentValueIncoming = componentInstanceExtended.aggregateDebugRequests(currentValueHandled), iteratorStateOctonary.next = 16, flowApi.flowTrigger(componentInstanceExtended.current.FlowUuid || "", currentValueHandled, componentInstanceExtended.buildDSL(), currentValueIncoming);
            case 16:
              currentValueIndexed = iteratorStateOctonary.sent;
              currentValueJoined = currentValueIndexed.data || {};
              currentValueKeyed = currentValueJoined.data || {};
              componentInstanceExtended.debugEvents = Array.isArray(currentValueKeyed.events) ? currentValueKeyed.events : [];
              currentValueJoined.code === 0 ? (currentValueLinked = componentInstanceExtended.debugEvents.slice().reverse().find(function(this: any, entryItemPending?: any) {
                return "OUT" === String(entryItemPending.flowType || "").toUpperCase();
              }), componentInstanceExtended.debugStatus = "success", componentInstanceExtended.debugResponse = {
                message: currentValueJoined.msg || componentInstanceExtended.$t("FlowManager.debugSuccess"),
                output: currentValueLinked ? componentInstanceExtended.parseDebugPayload(currentValueLinked.messageData) : null,
                writes: currentValueKeyed.writes || []
              }) : (componentInstanceExtended.debugStatus = "failed", componentInstanceExtended.debugResponse = {
                code: currentValueJoined.code,
                message: currentValueJoined.msg || componentInstanceExtended.$t("FlowManager.requestFailed")
              });
              iteratorStateOctonary.next = 28;
              break;
            case 23:
              iteratorStateOctonary.prev = 23;
              iteratorStateOctonary.t0 = iteratorStateOctonary.catch(12);
              currentValueLocal = iteratorStateOctonary.t0.response && iteratorStateOctonary.t0.response.data;
              componentInstanceExtended.debugStatus = "failed";
              componentInstanceExtended.debugResponse = {
                message: currentValueLocal && currentValueLocal.msg || iteratorStateOctonary.t0.message || componentInstanceExtended.$t("FlowManager.requestFailed")
              };
            case 28:
              return iteratorStateOctonary.prev = 28, componentInstanceExtended.debugging = false, componentInstanceExtended.startDebugPlayback(), iteratorStateOctonary.finish(28);
            case 32:
            case "end":
              return iteratorStateOctonary.stop();
          }
        }, resolveValueAuxiliary, null, [[12, 23, 28, 32]]);
      }))();
    },
    parseDebugPayload: function(this: any, fieldValueComputed?: any) {
      if (null == fieldValueComputed || "" === fieldValueComputed) return null == fieldValueComputed ? null : fieldValueComputed;
      if ("string" != typeof fieldValueComputed) return fieldValueComputed;
      try {
        return JSON.parse(fieldValueComputed);
      } catch (currentValueMapped: any) {
        return fieldValueComputed;
      }
    },
    formatDebugPayload: function(this: any, fieldValueContextual?: any) {
      return null == fieldValueContextual || "" === fieldValueContextual ? this.$t("FlowManager.noData") : this.formatDebugValue(this.parseDebugPayload(fieldValueContextual));
    },
    formatDebugValue: function(this: any, fieldValueCurrent?: any) {
      try {
        return JSON.stringify(fieldValueCurrent, null, 2);
      } catch (currentValueMerged: any) {
        return String(null == fieldValueCurrent ? "" : fieldValueCurrent);
      }
    },
    debugNodeData: function(this: any, fieldValueDerived?: any) {
      var selectedValueWorking = this.graph && this.graph.getCellById(fieldValueDerived);
      return selectedValueWorking && selectedValueWorking.isNode && selectedValueWorking.isNode() && selectedValueWorking.getData() || {};
    },
    debugNodeName: function(this: any, fieldValueDetailed?: any) {
      return this.debugNodeData(fieldValueDetailed).name || fieldValueDetailed || this.$t("FlowManager.unknownNode");
    },
    debugNodeType: function(this: any, fieldValueEffective?: any) {
      return this.debugNodeData(fieldValueEffective).type || "";
    },
    debugDuration: function(this: any, inputValue?: any) {
      return inputValue.input && inputValue.output && inputValue.input.timestamp && inputValue.output.timestamp ? Math.max(0, inputValue.output.timestamp - inputValue.input.timestamp) : null;
    },
    debugTraceIcon: function(this: any, errorValue?: any) {
      return errorValue.error ? "close-circle" : errorValue.output ? "check-circle" : "loading";
    },
    debugTraceClass: function(this: any, errorValueSecondary?: any) {
      return errorValueSecondary.error ? "debug-trace-error" : errorValueSecondary.output ? "debug-trace-success" : "debug-trace-running";
    },
    debugRelationColor: function(this: any, fieldValueExpanded?: any, fieldValueExtended?: any) {
      return flowdebugplaybackMod.debugRelationColor.apply(this, arguments as any);
    },
    buildDebugPlaybackSteps: function(this: any) {
      return flowdebugplaybackMod.buildDebugPlaybackSteps.apply(this, arguments as any);
    },
    debugPlaybackColor: function(this: any, errorValueTertiary?: any) {
      return flowdebugplaybackMod.debugPlaybackColor.apply(this, arguments as any);
    },
    debugCellView: function(this: any, fieldValueFallback?: any) {
      return flowdebugplaybackMod.debugCellView.apply(this, arguments as any);
    },
    clearDebugPlaybackClasses: function(this: any) {
      return flowdebugplaybackMod.clearDebugPlaybackClasses.apply(this, arguments as any);
    },
    resetDebugPlaybackVisuals: function(this: any) {
      return flowdebugplaybackMod.resetDebugPlaybackVisuals.apply(this, arguments as any);
    },
    stopDebugPlaybackTimer: function(this: any) {
      return flowdebugplaybackMod.stopDebugPlaybackTimer.apply(this, arguments as any);
    },
    startDebugPlayback: function(this: any) {
      return flowdebugplaybackMod.startDebugPlayback.apply(this, arguments as any);
    },
    playNextDebugStep: function(this: any) {
      return flowdebugplaybackMod.playNextDebugStep.apply(this, arguments as any);
    },
    applyDebugPlaybackStep: function(this: any, recordItemTertiary?: any) {
      return flowdebugplaybackMod.applyDebugPlaybackStep.apply(this, arguments as any);
    },
    settleDebugPlaybackStep: function(this: any, nodeIdValue?: any) {
      return flowdebugplaybackMod.settleDebugPlaybackStep.apply(this, arguments as any);
    },
    setDebugPlaybackPaused: function(this: any, fieldValueFiltered?: any) {
      return flowdebugplaybackMod.setDebugPlaybackPaused.apply(this, arguments as any);
    },
    toggleDebugPlayback: function(this: any) {
      return flowdebugplaybackMod.toggleDebugPlayback.apply(this, arguments as any);
    },
    replayDebugPlayback: function(this: any) {
      return flowdebugplaybackMod.replayDebugPlayback.apply(this, arguments as any);
    },
    clearDebugPlayback: function(this: any) {
      return flowdebugplaybackMod.clearDebugPlayback.apply(this, arguments as any);
    },
    openQuickEdit: function(this: any, flowUuidValueTertiary?: any) {
      var componentInstanceLinked = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAlternate(this: any) {
        var currentValueNested: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateNonary?: any) {
          for (;;) switch (iteratorStateNonary.prev = iteratorStateNonary.next) {
            case 0:
              return iteratorStateNonary.next = 2, flowApi.flowGet(flowUuidValueTertiary.FlowUuid);
            case 2:
              currentValueNested = iteratorStateNonary.sent;
              componentInstanceLinked.quickEditForm = extendsHelper({}, currentValueNested.data.data);
              componentInstanceLinked.quickEditVisible = true;
            case 5:
            case "end":
              return iteratorStateNonary.stop();
          }
        }, resolveValueAlternate);
      }))();
    },
    saveQuickEdit: function(this: any) {
      var componentInstanceLocal = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueBackup(this: any) {
        var currentValueNormalized: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateDenary?: any) {
          for (;;) switch (iteratorStateDenary.prev = iteratorStateDenary.next) {
            case 0:
              if (componentInstanceLocal.quickEditForm.Name && componentInstanceLocal.quickEditForm.Name.trim()) {
                iteratorStateDenary.next = 2;
                break;
              }
              return iteratorStateDenary.abrupt("return");
            case 2:
              return componentInstanceLocal.quickEditing = true, iteratorStateDenary.prev = 3, iteratorStateDenary.next = 6, flowApi.flowSave(componentInstanceLocal.quickEditForm);
            case 6:
              (currentValueNormalized = iteratorStateDenary.sent).data.code === 0 ? (componentInstanceLocal.quickEditVisible = false, componentInstanceLocal.$message.success(componentInstanceLocal.$t("FlowManager.saveDraftSuccess")), componentInstanceLocal.refresh()) : componentInstanceLocal.$message.error(currentValueNormalized.data.msg || componentInstanceLocal.$t("FlowManager.requestFailed"));
            case 8:
              return iteratorStateDenary.prev = 8, componentInstanceLocal.quickEditing = false, iteratorStateDenary.finish(8);
            case 11:
            case "end":
              return iteratorStateDenary.stop();
          }
        }, resolveValueBackup, null, [[3,, 8, 11]]);
      }))();
    },
    ports: function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      return flowgraphMod.ports.apply(this, arguments as any);
    },
    addCondition: function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      return flowgraphMod.addCondition.apply(this, arguments as any);
    },
    addInput: function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      return flowgraphMod.addInput.apply(this, arguments as any);
    },
    addOutput: function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      return flowgraphMod.addOutput.apply(this, arguments as any);
    },
    loadDemo: function(this: any) {
      var componentInstanceMapped = this,
        handleActionSecondary = function(this: any) {
          componentInstanceMapped.graph.clearCells();
          var addConditionValue = componentInstanceMapped.addCondition(180, 180),
            selectedValueSecondaryResponse = componentInstanceMapped.components.find(function(this: any, entryItemTemporary?: any) {
              return "metadataTransform" === entryItemTemporary.type;
            }) || {},
            selectedValueSecondaryRequest = componentInstanceMapped.components.find(function(this: any, entryItemUpdated?: any) {
              return "end" === entryItemUpdated.type;
            }) || {},
            addNodeValue = componentInstanceMapped.addNode("metadataTransform", componentInstanceMapped.componentLabel(selectedValueSecondaryResponse) || "metadataTransform", {
              mapping: {
                alarm: "\"temperature_high\""
              },
              isNew: false
            }, 450, 120, null, selectedValueSecondaryResponse),
            addNodeValueSecondary = componentInstanceMapped.addNode("end", componentInstanceMapped.$t("FlowManager.demoAlarmEnd"), {}, 720, 120, null, selectedValueSecondaryRequest),
            addNodeValueTertiary = componentInstanceMapped.addNode("end", componentInstanceMapped.$t("FlowManager.demoNormalEnd"), {}, 450, 300, null, selectedValueSecondaryRequest);
          componentInstanceMapped.addDemoEdge(addConditionValue, addNodeValue, "True");
          componentInstanceMapped.addDemoEdge(addConditionValue, addNodeValueTertiary, "False");
          componentInstanceMapped.addDemoEdge(addNodeValue, addNodeValueSecondary, "Success");
        };
      if (!this.graph.getCells().length) return handleActionSecondary();
      this.$confirm({
        title: this.$t("FlowManager.demoConfirm"),
        onOk: handleActionSecondary
      });
    },
    addDemoEdge: function(this: any, recordItemQuaternary?: any, recordItemQuinary?: any, fieldValueGrouped?: any) {
      var addEdgeValue = this.graph.addEdge({
        source: {
          cell: recordItemQuaternary.id,
          port: "out"
        },
        target: {
          cell: recordItemQuinary.id,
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
      return this.updateEdgeLabel(addEdgeValue, fieldValueGrouped), addEdgeValue;
    },
    addCatalogNode: function(this: any, recordItemSenary?: any) {
      var componentInstanceMerged = this,
        resultRecordSecondary: Record<string, any> = {};
      return (recordItemSenary.fields || []).forEach(function(this: any, entryItemValidated?: any) {
        componentInstanceMerged.hasOfficialDefault(entryItemValidated.defaultValue) && (resultRecordSecondary[entryItemValidated.name] = componentInstanceMerged.cloneFieldValue(entryItemValidated.defaultValue));
      }), this.addNode(recordItemSenary.type, this.componentLabel(recordItemSenary), resultRecordSecondary, 220 + 80 * Math.random(), 160 + 100 * Math.random(), null, recordItemSenary);
    },
    startComponentDrag: function(this: any, recordItemSeptenary?: any, eventQuaternary?: any) {
      if (recordItemSeptenary.unsafe) return eventQuaternary.preventDefault();
      this.draggingComponent = recordItemSeptenary;
      eventQuaternary.dataTransfer.effectAllowed = "copy";
      eventQuaternary.dataTransfer.setData("text/plain", recordItemSeptenary.type);
    },
    dropComponent: function(this: any, eventQuinary?: any) {
      var componentInstanceNested = this,
        getDataValue = eventQuinary.dataTransfer.getData("text/plain"),
        selectedValueSecondaryOption = this.draggingComponent || this.components.find(function(this: any, entryItemWorking?: any) {
          return entryItemWorking.type === getDataValue;
        });
      if (this.draggingComponent = null, selectedValueSecondaryOption && !selectedValueSecondaryOption.unsafe && this.graph) {
        var clientToLocalValue = this.graph.clientToLocal(eventQuinary.clientX, eventQuinary.clientY),
          resultRecordTertiary: Record<string, any> = {};
        (selectedValueSecondaryOption.fields || []).forEach(function(this: any, entryItemSecondaryEntry?: any) {
          componentInstanceNested.hasOfficialDefault(entryItemSecondaryEntry.defaultValue) && (resultRecordTertiary[entryItemSecondaryEntry.name] = componentInstanceNested.cloneFieldValue(entryItemSecondaryEntry.defaultValue));
        });
        this.addNode(selectedValueSecondaryOption.type, this.componentLabel(selectedValueSecondaryOption), resultRecordTertiary, clientToLocalValue.x - 85, clientToLocalValue.y - 27, null, selectedValueSecondaryOption);
      }
    },
    addNode: function(this: any, fieldValueHandled?: any, fieldValueIncoming?: any, fieldValueIndexed?: any, fieldValueJoined?: any, fieldValueKeyed?: any, fieldValueLinked?: any, relationTypesValue?: any, fieldValueLocal?: any) {
      return flowgraphMod.addNode.apply(this, arguments as any);
    },
    selectNode: function(this: any, getDataValueSecondary?: any) {
      var componentInstanceNormalized = this;
      this.selectedNode = getDataValueSecondary;
      this.selectedEdge = null;
      var getDataValueTertiary = getDataValueSecondary.getData(),
        computedValueQuaternary = extendsHelper({}, getDataValueTertiary.configuration || {});
      (getDataValueTertiary.fields || []).forEach(function(this: any, entryItemSecondaryValue?: any) {
        !Object.prototype.hasOwnProperty.call(computedValueQuaternary, entryItemSecondaryValue.name) && componentInstanceNormalized.hasOfficialDefault(entryItemSecondaryValue.defaultValue) && (computedValueQuaternary[entryItemSecondaryValue.name] = componentInstanceNormalized.cloneFieldValue(entryItemSecondaryValue.defaultValue));
      });
      this.nodeForm = {
        type: getDataValueTertiary.type,
        name: getDataValueTertiary.name,
        configuration: computedValueQuaternary,
        fields: getDataValueTertiary.fields || [],
        toolOptions: getDataValueTertiary.toolOptions || [],
        aiProviders: getDataValueTertiary.aiProviders || [],
        aiEmbeddingProviders: getDataValueTertiary.aiEmbeddingProviders || [],
        relationTypes: getDataValueTertiary.relationTypes || [],
        relationTypeDynamics: Boolean(getDataValueTertiary.relationTypeDynamics),
        relationTypeAllowCreate: Boolean(getDataValueTertiary.relationTypeAllowCreate),
        relationTypeLabels: getDataValueTertiary.relationTypeLabels || {},
        componentKind: getDataValueTertiary.componentKind || "",
        routerForm: JSON.parse(JSON.stringify(getDataValueTertiary.routerForm || null)),
        routers: JSON.parse(JSON.stringify(getDataValueTertiary.routers || [])),
        additionalInfo: JSON.parse(JSON.stringify(getDataValueTertiary.additionalInfo || {}))
      };
      this.syncProviderModelOptions(computedValueQuaternary.provider);
      JSON.stringify(computedValueQuaternary) !== JSON.stringify(getDataValueTertiary.configuration || {}) && getDataValueSecondary.setData(extendsHelper(extendsHelper({}, getDataValueTertiary), {}, {
        configuration: computedValueQuaternary
      }));
      this.propertiesVisible = true;
      this.$nextTick(function(this: any) {
        return componentInstanceNormalized.updateNodeActionPosition();
      });
    },
    updateNodeActionPosition: function(this: any) {
      if (this.graph && this.selectedNode && this.$refs.designer) {
        var localToClientValue = this.graph.localToClient(this.selectedNode.getBBox()),
          getBoundingClientRectValue = this.$refs.designer.getBoundingClientRect(),
          computedValueQuinary = localToClientValue.y - getBoundingClientRectValue.top >= 52;
        this.nodeActionStyle = {
          visibility: "visible",
          left: "".concat(localToClientValue.x - getBoundingClientRectValue.left + localToClientValue.width / 2, "px"),
          top: "".concat(computedValueQuinary ? localToClientValue.y - getBoundingClientRectValue.top - 8 : localToClientValue.y - getBoundingClientRectValue.top + localToClientValue.height + 8, "px"),
          transform: computedValueQuinary ? "translate(-50%, -100%)" : "translate(-50%, 0)"
        };
      } else this.nodeActionStyle = {
        visibility: "hidden"
      };
    },
    editSelectedNode: function(this: any) {
      this.selectedNode && (this.propertiesVisible = true, this.selectNode(this.selectedNode), this.resizeGraph());
    },
    runSelectedNode: function(this: any, fieldValueMapped?: any) {
      var componentInstanceOrdered = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCached(this: any) {
        var currentValueOrdered: any, currentValueOutgoing: any, currentValuePending: any, currentValuePreferred: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateAuxiliary?: any) {
          for (;;) switch (iteratorStateAuxiliary.prev = iteratorStateAuxiliary.next) {
            case 0:
              if (componentInstanceOrdered.current && componentInstanceOrdered.selectedNode && !componentInstanceOrdered.selectedNodeIsEndpoint && !componentInstanceOrdered.nodeExecuting) {
                iteratorStateAuxiliary.next = 2;
                break;
              }
              return iteratorStateAuxiliary.abrupt("return");
            case 2:
              if (componentInstanceOrdered.validateRequiredFields()) {
                iteratorStateAuxiliary.next = 4;
                break;
              }
              return iteratorStateAuxiliary.abrupt("return");
            case 4:
              return componentInstanceOrdered.nodeExecuting = true, componentInstanceOrdered.nodeExecutionMode = fieldValueMapped ? "only" : "from", iteratorStateAuxiliary.prev = 6, iteratorStateAuxiliary.next = 9, componentInstanceOrdered.realtimeDebugRequest("node");
            case 9:
              if (currentValueOrdered = iteratorStateAuxiliary.sent) {
                iteratorStateAuxiliary.next = 12;
                break;
              }
              return iteratorStateAuxiliary.abrupt("return");
            case 12:
              return currentValueOutgoing = extendsHelper(extendsHelper({}, currentValueOrdered), {}, {
                startNodeId: componentInstanceOrdered.selectedNode.id,
                onlyNode: fieldValueMapped
              }), iteratorStateAuxiliary.next = 15, flowApi.flowTrigger(componentInstanceOrdered.current.FlowUuid || "", currentValueOutgoing, componentInstanceOrdered.buildDSL());
            case 15:
              (currentValuePending = iteratorStateAuxiliary.sent).data.code === 0 ? componentInstanceOrdered.$message.success(componentInstanceOrdered.$t(fieldValueMapped ? "FlowManager.runOnlyNodeSuccess" : "FlowManager.runFromNodeSuccess")) : componentInstanceOrdered.$message.error(currentValuePending.data.msg || componentInstanceOrdered.$t("FlowManager.nodeRunFailed"));
              iteratorStateAuxiliary.next = 23;
              break;
            case 19:
              iteratorStateAuxiliary.prev = 19;
              iteratorStateAuxiliary.t0 = iteratorStateAuxiliary.catch(6);
              currentValuePreferred = iteratorStateAuxiliary.t0.response && iteratorStateAuxiliary.t0.response.data;
              componentInstanceOrdered.$message.error(currentValuePreferred && currentValuePreferred.msg || iteratorStateAuxiliary.t0.message || componentInstanceOrdered.$t("FlowManager.nodeRunFailed"));
            case 23:
              return iteratorStateAuxiliary.prev = 23, componentInstanceOrdered.nodeExecuting = false, componentInstanceOrdered.nodeExecutionMode = "", iteratorStateAuxiliary.finish(23);
            case 27:
            case "end":
              return iteratorStateAuxiliary.stop();
          }
        }, resolveValueCached, null, [[6, 19, 23, 27]]);
      }))();
    },
    applyNodeForm: function(this: any) {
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
          routerFormValueSecondary = nodeFormValue.routerForm,
          routersValue = nodeFormValue.routers,
          relationTypeDynamicsValue = nodeFormValue.relationTypeDynamics,
          relationTypeAllowCreateValue = nodeFormValue.relationTypeAllowCreate,
          relationTypeLabelsValue = nodeFormValue.relationTypeLabels,
          getDataValueQuaternary = this.selectedNode.getData(),
          resolveNodeRelationTypesValueSecondary = this.resolveNodeRelationTypes(typeValue, configurationValue, this.nodeForm.relationTypes || getDataValueQuaternary.relationTypes, relationTypeDynamicsValue);
        this.nodeForm.relationTypes = resolveNodeRelationTypesValueSecondary;
        this.selectedNode.setData(extendsHelper(extendsHelper({}, getDataValueQuaternary), {}, {
          type: typeValue,
          name: nameValue,
          configuration: configurationValue,
          fields: fieldsValue,
          toolOptions: toolOptionsValue,
          aiProviders: aiProvidersValue,
          aiEmbeddingProviders: aiEmbeddingProvidersValue,
          additionalInfo: additionalInfoValue,
          componentKind: componentKindValue,
          routerForm: routerFormValueSecondary,
          routers: routersValue,
          relationTypes: resolveNodeRelationTypesValueSecondary,
          relationTypeDynamics: relationTypeDynamicsValue,
          relationTypeAllowCreate: relationTypeAllowCreateValue,
          relationTypeLabels: relationTypeLabelsValue
        }));
        this.selectedNode.attr("label/text", nameValue);
      }
    },
    resolveNodeRelationTypes: function(this: any, fieldValueMerged?: any, casesValue?: any, fieldValueNested?: any, fieldValueNormalized?: any) {
      var derivedListQuinary = (Array.isArray(fieldValueNested) ? fieldValueNested : []).map(function(this: any, entryItemSecondaryResult?: any) {
        return "object" === typeofValue(entryItemSecondaryResult) ? entryItemSecondaryResult.value : entryItemSecondaryResult;
      }).filter(Boolean);
      if (!fieldValueNormalized || !["switch", "inclusive"].includes(fieldValueMerged)) return toConsumableArray(new Set(derivedListQuinary));
      var derivedListSenary = (Array.isArray(casesValue && casesValue.cases) ? casesValue.cases : []).map(function(this: any, entryItemSecondaryItem?: any) {
        return entryItemSecondaryItem && null != entryItemSecondaryItem.then ? String(entryItemSecondaryItem.then).trim() : "";
      }).filter(Boolean);
      return toConsumableArray(new Set(([] as any[]).concat(toConsumableArray(derivedListSenary), ["Default", "Failure"])));
    },
    isMultiDataPointType: function(this: any, fieldValueOrdered?: any) {
      return ["ism/deviceInput", "ism/realtimeAlarm", "ism/historyData", "ism/historyAlarm", "ism/staleDetector", "ism/historyStats"].includes(fieldValueOrdered);
    },
    dataPointName: function(this: any, fieldValueOutgoing?: any) {
      return fieldValueOutgoing && this.$te && this.$te(fieldValueOutgoing) ? this.$t(fieldValueOutgoing) : fieldValueOutgoing || "";
    },
    normalizeDataPointConfiguration: function(this: any, fieldValuePending?: any, fieldValuePreferred?: any) {
      var computedValueSenary = extendsHelper({}, fieldValuePreferred || {});
      if (!this.isMultiDataPointType(fieldValuePending)) return computedValueSenary;
      var selectedValueSecondaryState = Array.isArray(computedValueSenary.dataUuids) ? computedValueSenary.dataUuids : computedValueSenary.dataUuid ? [computedValueSenary.dataUuid] : [];
      return computedValueSenary.dataUuids = toConsumableArray(new Set(selectedValueSecondaryState.filter(Boolean))), delete computedValueSenary.dataUuid, computedValueSenary;
    },
    openDevicePointSelector: function(this: any) {
      return flowdevicepointpickerMod.openDevicePointSelector.apply(this, arguments as any);
    },
    loadOutputDeviceTree: function(this: any) {
      return flowdevicepointpickerMod.loadOutputDeviceTree.apply(this, arguments as any);
    },
    prepareOutputDeviceTree: function(this: any, fieldValuePrepared?: any) {
      return flowdevicepointpickerMod.prepareOutputDeviceTree.apply(this, arguments as any);
    },
    findOutputDevice: function(this: any, fieldValuePrimary?: any, fieldValueQueued?: any) {
      return flowdevicepointpickerMod.findOutputDevice.apply(this, arguments as any);
    },
    selectOutputDevice: function(this: any, fieldValueReceived?: any) {
      return flowdevicepointpickerMod.selectOutputDevice.apply(this, arguments as any);
    },
    loadOutputDataPoints: function(this: any, fieldValueResolved?: any) {
      return flowdevicepointpickerMod.loadOutputDataPoints.apply(this, arguments as any);
    },
    selectOutputPoint: function(this: any, fieldValueSelected?: any) {
      return flowdevicepointpickerMod.selectOutputPoint.apply(this, arguments as any);
    },
    confirmDevicePoint: function(this: any) {
      return flowdevicepointpickerMod.confirmDevicePoint.apply(this, arguments as any);
    },
    deleteSelected: function(this: any) {
      var selectedValueSecondaryBuffer = this.getGraphSelectedCell("node") || this.selectedNode;
      selectedValueSecondaryBuffer && this.graph && this.graph.getCellById(selectedValueSecondaryBuffer.id) && (this.graph.removeNode(selectedValueSecondaryBuffer), this.clearGraphSelection());
    },
    buildDSL: function(this: any) {
      return flowdslMod.buildDSL.apply(this, arguments as any);
    },
    loadDSL: function(this: any, fieldValueShared?: any) {
      return flowdslMod.loadDSL.apply(this, arguments as any);
    },
    saveCurrent: function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var currentValueSecondaryValue = arguments,
        componentInstanceReceived = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueComputed(this: any) {
        var currentValueSecondaryResult: any, currentValueSecondaryItem: any, currentValueSecondaryCandidate: any, currentValueSecondaryContext: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateCaptured?: any) {
          for (;;) switch (iteratorStateCaptured.prev = iteratorStateCaptured.next) {
            case 0:
              if (currentValueSecondaryResult = currentValueSecondaryValue.length > 0 && void 0 !== currentValueSecondaryValue[0] ? currentValueSecondaryValue[0] : {}, componentInstanceReceived.current) {
                iteratorStateCaptured.next = 3;
                break;
              }
              return iteratorStateCaptured.abrupt("return", componentInstanceReceived.newFlow());
            case 3:
              return currentValueSecondaryItem = false !== currentValueSecondaryResult.notifyDraft, componentInstanceReceived.saving = true, iteratorStateCaptured.prev = 5, iteratorStateCaptured.next = 8, flowApi.flowSave(extendsHelper(extendsHelper({}, componentInstanceReceived.current), {}, {
                DraftJSON: componentInstanceReceived.buildDSL()
              }));
            case 8:
              if ((currentValueSecondaryCandidate = iteratorStateCaptured.sent).data.code !== 0) {
                iteratorStateCaptured.next = 15;
                break;
              }
              return componentInstanceReceived.current = currentValueSecondaryCandidate.data.data, currentValueSecondaryItem && componentInstanceReceived.$message.success(componentInstanceReceived.$t("FlowManager.saveDraftSuccess")), iteratorStateCaptured.next = 14, componentInstanceReceived.refresh();
            case 14:
              return iteratorStateCaptured.abrupt("return", true);
            case 15:
              return componentInstanceReceived.$message.error(currentValueSecondaryCandidate.data.msg || componentInstanceReceived.$t("FlowManager.requestFailed")), iteratorStateCaptured.abrupt("return", false);
            case 19:
              return iteratorStateCaptured.prev = 19, iteratorStateCaptured.t0 = iteratorStateCaptured.catch(5), currentValueSecondaryContext = iteratorStateCaptured.t0.response && iteratorStateCaptured.t0.response.data, componentInstanceReceived.$message.error(currentValueSecondaryContext && currentValueSecondaryContext.msg || iteratorStateCaptured.t0.message || componentInstanceReceived.$t("FlowManager.requestFailed")), iteratorStateCaptured.abrupt("return", false);
            case 24:
              return iteratorStateCaptured.prev = 24, componentInstanceReceived.saving = false, iteratorStateCaptured.finish(24);
            case 27:
            case "end":
              return iteratorStateCaptured.stop();
          }
        }, resolveValueComputed, null, [[5, 19, 24, 27]]);
      }))();
    },
    validateCurrent: function(this: any) {
      var componentInstanceResolved = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueContextual(this: any) {
        var currentValueSecondaryReference: any, currentValueSecondarySummary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateCombined?: any) {
          for (;;) switch (iteratorStateCombined.prev = iteratorStateCombined.next) {
            case 0:
              if (componentInstanceResolved.validateRequiredFields()) {
                iteratorStateCombined.next = 2;
                break;
              }
              return iteratorStateCombined.abrupt("return");
            case 2:
              return iteratorStateCombined.prev = 2, iteratorStateCombined.next = 5, flowApi.flowValidate(componentInstanceResolved.current.FlowUuid, componentInstanceResolved.buildDSL());
            case 5:
              (currentValueSecondaryReference = iteratorStateCombined.sent).data.code === 0 ? componentInstanceResolved.$message.success(componentInstanceResolved.$t("FlowManager.validateSuccess")) : componentInstanceResolved.$message.error(currentValueSecondaryReference.data.msg || componentInstanceResolved.$t("FlowManager.requestFailed"));
              iteratorStateCombined.next = 13;
              break;
            case 9:
              iteratorStateCombined.prev = 9;
              iteratorStateCombined.t0 = iteratorStateCombined.catch(2);
              currentValueSecondarySummary = iteratorStateCombined.t0.response && iteratorStateCombined.t0.response.data;
              componentInstanceResolved.$message.error(currentValueSecondarySummary && currentValueSecondarySummary.msg || iteratorStateCombined.t0.message || componentInstanceResolved.$t("FlowManager.requestFailed"));
            case 13:
            case "end":
              return iteratorStateCombined.stop();
          }
        }, resolveValueContextual, null, [[2, 9]]);
      }))();
    },
    publishCurrent: function(this: any) {
      var componentInstanceSelected = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCurrent(this: any) {
        var currentValueSecondaryDetail: any, currentValueSecondaryPayload: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateCompact?: any) {
          for (;;) switch (iteratorStateCompact.prev = iteratorStateCompact.next) {
            case 0:
              if (componentInstanceSelected.validateRequiredFields()) {
                iteratorStateCompact.next = 2;
                break;
              }
              return iteratorStateCompact.abrupt("return");
            case 2:
              return iteratorStateCompact.next = 4, componentInstanceSelected.saveCurrent({
                notifyDraft: false
              });
            case 4:
              if (iteratorStateCompact.sent) {
                iteratorStateCompact.next = 6;
                break;
              }
              return iteratorStateCompact.abrupt("return");
            case 6:
              return iteratorStateCompact.prev = 6, iteratorStateCompact.next = 9, flowApi.flowPublish(componentInstanceSelected.current.FlowUuid);
            case 9:
              (currentValueSecondaryDetail = iteratorStateCompact.sent).data.code === 0 ? (componentInstanceSelected.current = currentValueSecondaryDetail.data.data, componentInstanceSelected.$message.success(componentInstanceSelected.$t("FlowManager.publishSuccess")), componentInstanceSelected.refresh()) : componentInstanceSelected.$message.error(currentValueSecondaryDetail.data.msg || componentInstanceSelected.$t("FlowManager.requestFailed"));
              iteratorStateCompact.next = 17;
              break;
            case 13:
              iteratorStateCompact.prev = 13;
              iteratorStateCompact.t0 = iteratorStateCompact.catch(6);
              currentValueSecondaryPayload = iteratorStateCompact.t0.response && iteratorStateCompact.t0.response.data;
              componentInstanceSelected.$message.error(currentValueSecondaryPayload && currentValueSecondaryPayload.msg || iteratorStateCompact.t0.message || componentInstanceSelected.$t("FlowManager.requestFailed"));
            case 17:
            case "end":
              return iteratorStateCompact.stop();
          }
        }, resolveValueCurrent, null, [[6, 13]]);
      }))();
    },
    stopCurrent: function(this: any) {
      var componentInstanceShared = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueDerived(this: any) {
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateComputed?: any) {
          for (;;) switch (iteratorStateComputed.prev = iteratorStateComputed.next) {
            case 0:
              return iteratorStateComputed.next = 2, flowApi.flowDisable(componentInstanceShared.current.FlowUuid);
            case 2:
              iteratorStateComputed.sent.data.code === 0 && (componentInstanceShared.current.Status = 0, componentInstanceShared.$message.success(componentInstanceShared.$t("FlowManager.disableSuccess")), componentInstanceShared.refresh());
            case 4:
            case "end":
              return iteratorStateComputed.stop();
          }
        }, resolveValueDerived);
      }))();
    },
    stopFlow: function(this: any, flowUuidValueQuaternary?: any) {
      var componentInstanceSource = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueDetailed(this: any) {
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateContextual?: any) {
          for (;;) switch (iteratorStateContextual.prev = iteratorStateContextual.next) {
            case 0:
              return iteratorStateContextual.next = 2, flowApi.flowDisable(flowUuidValueQuaternary.FlowUuid);
            case 2:
              iteratorStateContextual.sent.data.code === 0 && (flowUuidValueQuaternary.Status = 0, componentInstanceSource.$message.success(componentInstanceSource.$t("FlowManager.disableSuccess")), componentInstanceSource.refresh());
            case 4:
            case "end":
              return iteratorStateContextual.stop();
          }
        }, resolveValueDetailed);
      }))();
    },
    removeFlow: function(this: any, flowUuidValueQuinary?: any) {
      var componentInstanceStaged = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueEffective(this: any) {
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateCurrent?: any) {
          for (;;) switch (iteratorStateCurrent.prev = iteratorStateCurrent.next) {
            case 0:
              return iteratorStateCurrent.next = 2, flowApi.flowDelete(flowUuidValueQuinary.FlowUuid);
            case 2:
              iteratorStateCurrent.sent.data.code === 0 && (componentInstanceStaged.current && componentInstanceStaged.current.FlowUuid === flowUuidValueQuinary.FlowUuid && (componentInstanceStaged.current = null, componentInstanceStaged.graph.clearCells()), componentInstanceStaged.refresh());
            case 4:
            case "end":
              return iteratorStateCurrent.stop();
          }
        }, resolveValueEffective);
      }))();
    },
    componentLabel: function(this: any, recordItemOctonary?: any) {
      var getEndpointLabelValue = endpointLabels.getEndpointLabel(this.$i18n.locale, recordItemOctonary.type);
      if (getEndpointLabelValue) return getEndpointLabelValue;
      if (recordItemOctonary.labelCn) return endpointI18nMessages.localizeEndpointText(this.$i18n.locale, recordItemOctonary.labelCn, recordItemOctonary.label);
      var derivedListBackup = "FlowManager.components.".concat(recordItemOctonary.type),
        $tValueSecondary = this.$t(derivedListBackup);
      if ($tValueSecondary !== derivedListBackup) return $tValueSecondary;
      var aiMcpClientRecord: Record<string, any> = {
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
      return aiMcpClientRecord[recordItemOctonary.type] ? aiMcpClientRecord[recordItemOctonary.type] : (String(recordItemOctonary.type || "").split("/").pop() || recordItemOctonary.label || recordItemOctonary.type || "").replace(/Node$/i, "").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z])([A-Z][a-z])/g, "$1 $2").replace(/\bopcua\b/gi, "OPC UA").replace(/\bmcp\b/gi, "MCP").replace(/\bmqtt\b/gi, "MQTT").replace(/\bhttp\b/gi, "HTTP").replace(/\bgrpc\b/gi, "gRPC").replace(/\bapi\b/gi, "API").replace(/^./, function(this: any, leftItemQuinary?: any) {
        return leftItemQuinary.toUpperCase();
      });
    },
    componentCategory: function(this: any, recordItemNonary?: any) {
      if ("ec" === recordItemNonary.componentKind) return "endpoint";
      var normalizedTextQuaternary = String(recordItemNonary.type || "").toLowerCase(),
        normalizedTextQuinary = String(recordItemNonary.category || "").toLowerCase(),
        normalizedTextSenary = String(recordItemNonary.sourceCategory || normalizedTextQuinary).toLowerCase();
      return normalizedTextQuaternary.indexOf("ism/") === 0 ? "ism" : normalizedTextQuaternary.indexOf("ai/") === 0 ? "ai" : normalizedTextQuaternary.indexOf("ci/") === 0 ? "ci" : normalizedTextSenary.indexOf("iot/") >= 0 || normalizedTextQuaternary.indexOf("iot/") === 0 ? "iot" : normalizedTextSenary.indexOf("stats/") === 0 ? "stats" : normalizedTextSenary.indexOf("storage/") === 0 ? "storage" : normalizedTextSenary.indexOf("file/") === 0 ? "file" : normalizedTextSenary.indexOf("knowledge/") === 0 ? "knowledge" : ["filter", "transform", "action", "external", "endpoint", "ism"].indexOf(normalizedTextQuinary) >= 0 ? normalizedTextQuinary : "flow" === normalizedTextQuinary || "common" === normalizedTextQuinary ? "flow" : "filter" === normalizedTextSenary || /(^|\/)filter(\/|$)/.test(normalizedTextSenary) ? "filter" : "transform" === normalizedTextSenary || /(^|\/)transform(\/|$)/.test(normalizedTextSenary) ? "transform" : "flow" === normalizedTextSenary || "common" === normalizedTextSenary || /(^|\/)(flow|common)(\/|$)/.test(normalizedTextSenary) ? "flow" : "action" === normalizedTextSenary || /(^|\/)action(\/|$)/.test(normalizedTextSenary) || normalizedTextQuaternary.indexOf("ci/") === 0 ? "action" : "endpoint" === normalizedTextSenary || /(^|\/)endpoint(\/|$)/.test(normalizedTextSenary) ? "endpoint" : "external" === normalizedTextSenary || /(^|\/)external(\/|$)/.test(normalizedTextSenary) || normalizedTextQuaternary.indexOf("x/") === 0 || normalizedTextQuaternary.indexOf("ai/") === 0 ? "external" : "other";
    },
    componentSourceLabel: function(this: any, recordItemDenary?: any) {
      return recordItemDenary.type || recordItemDenary.sourceCategory || "";
    },
    componentIcon: function(this: any, recordItemAuxiliary?: any) {
      var normalizedTextSeptenary = String(recordItemAuxiliary.type || "").toLowerCase();
      return normalizedTextSeptenary.indexOf("ci/") === 0 ? "code" : normalizedTextSeptenary.indexOf("modbus") >= 0 || normalizedTextSeptenary.indexOf("opcua") >= 0 ? "deployment-unit" : normalizedTextSeptenary.indexOf("serial") >= 0 ? "usb" : this.categoryIcon(this.componentCategory(recordItemAuxiliary));
    },
    fieldIsRequired: function(this: any, requiredValue?: any) {
      return Boolean(requiredValue && (requiredValue.required || (requiredValue.rules || []).some(function(this: any, entryItemTertiaryItem?: any) {
        return entryItemTertiaryItem && entryItemTertiaryItem.required;
      })));
    },
    fieldRulesValid: function(this: any, rulesValue?: any, fieldValueSource?: any) {
      return (rulesValue.rules || []).every(function(this: any, entryItemTertiaryCandidate?: any) {
        if (!entryItemTertiaryCandidate || entryItemTertiaryCandidate.required) return true;
        if ("number" === entryItemTertiaryCandidate.type) return Number.isFinite(Number(fieldValueSource));
        if ("integer" === entryItemTertiaryCandidate.type) return Number.isInteger(Number(fieldValueSource));
        if (entryItemTertiaryCandidate.pattern) try {
          return new RegExp(entryItemTertiaryCandidate.pattern).test(String(fieldValueSource));
        } catch (currentValueSecondaryResponse: any) {
          return true;
        }
        return true;
      });
    },
    validJson: function(this: any, fieldValueStaged?: any) {
      if (fieldValueStaged && "object" === typeofValue(fieldValueStaged)) return true;
      try {
        return JSON.parse(String(fieldValueStaged)), true;
      } catch (currentValueSecondaryRequest: any) {
        return false;
      }
    },
    fieldValidationIssue: function(this: any, fieldValueTarget?: any, fieldValueTemporary?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var currentValueSecondaryOption: any,
        selectedValueSecondaryStep = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fieldValueTarget,
        selectedValueSecondaryFrame = fieldValueTemporary && "object" === typeofValue(fieldValueTemporary) ? fieldValueTemporary : {},
        computedValueOctonary = createForOfIteratorHelper(fieldValueTarget || []);
      try {
        for (computedValueOctonary.s(); !(currentValueSecondaryOption = computedValueOctonary.n()).done;) {
          var fieldValueUpdated = currentValueSecondaryOption.value;
          if (fieldValueUpdated && !fieldValueUpdated.hide && this.isFieldVisibleForConfiguration(fieldValueUpdated, selectedValueSecondaryFrame, selectedValueSecondaryStep)) {
            var memberValueTertiary = selectedValueSecondaryFrame[fieldValueUpdated.name],
              selectedValueSecondaryTab = null == memberValueTertiary || "" === memberValueTertiary || Array.isArray(memberValueTertiary) && !memberValueTertiary.length;
            if (this.fieldIsRequired(fieldValueUpdated) && selectedValueSecondaryTab) return {
              kind: "required",
              field: fieldValueUpdated
            };
            if (!selectedValueSecondaryTab && !this.fieldRulesValid(fieldValueUpdated, memberValueTertiary)) return {
              kind: "invalid",
              field: fieldValueUpdated
            };
            if (!selectedValueSecondaryTab) {
              var selectedValueTertiaryEntry = fieldValueUpdated.component && fieldValueUpdated.component.type,
                selectedValueTertiaryRecord = Array.isArray(fieldValueUpdated.fields) ? fieldValueUpdated.fields : [];
              if (selectedValueTertiaryRecord.length && memberValueTertiary && "object" === typeofValue(memberValueTertiary) && !Array.isArray(memberValueTertiary)) {
                var fieldValidationIssueValue = this.fieldValidationIssue(selectedValueTertiaryRecord, memberValueTertiary, selectedValueSecondaryStep);
                if (fieldValidationIssueValue) return fieldValidationIssueValue;
              }
              var selectedValueTertiaryValue = "switchNode" === selectedValueTertiaryEntry ? [{
                name: "case",
                label: "Case",
                labelCn: "条件",
                required: true
              }, {
                name: "then",
                label: "Relation",
                labelCn: "输出关系",
                required: true
              }] : "table" === selectedValueTertiaryEntry ? Array.isArray(fieldValueUpdated.component.options) && fieldValueUpdated.component.options.length ? fieldValueUpdated.component.options : selectedValueTertiaryRecord : [];
              if (selectedValueTertiaryValue.length && Array.isArray(memberValueTertiary)) {
                var currentValueSecondaryState: any,
                  computedValueNonary = createForOfIteratorHelper(memberValueTertiary);
                try {
                  for (computedValueNonary.s(); !(currentValueSecondaryState = computedValueNonary.n()).done;) {
                    var fieldValueValidated = currentValueSecondaryState.value,
                      fieldValidationIssueValueSecondary = this.fieldValidationIssue(selectedValueTertiaryValue, fieldValueValidated || {}, selectedValueSecondaryStep);
                    if (fieldValidationIssueValueSecondary) return fieldValidationIssueValueSecondary;
                  }
                } catch (currentValueSecondarySnapshot: any) {
                  computedValueNonary.e(currentValueSecondarySnapshot);
                } finally {
                  computedValueNonary.f();
                }
              }
            }
          }
        }
      } catch (currentValueSecondaryHandle: any) {
        computedValueOctonary.e(currentValueSecondaryHandle);
      } finally {
        computedValueOctonary.f();
      }
      return null;
    },
    toolValidationIssue: function(this: any, fieldsValueSecondary?: any, fieldValueWorking?: any) {
      var componentInstanceTarget = this,
        findValueSecondary = (fieldsValueSecondary.fields || []).find(function(this: any, entryItemTertiaryContext?: any) {
          return entryItemTertiaryContext && entryItemTertiaryContext.component && ["tools", "subAgents"].includes(entryItemTertiaryContext.component.type);
        }),
        selectedValueTertiaryResult = findValueSecondary && fieldValueWorking && fieldValueWorking[findValueSecondary.name];
      if (!findValueSecondary || !Array.isArray(selectedValueTertiaryResult)) return null;
      var currentValueSecondaryBuffer: any,
        computedValueDenary = createForOfIteratorHelper(selectedValueTertiaryResult);
      try {
        var currentValueSecondaryList: any,
          handleActionTertiary = function(this: any) {
            var fieldValueSecondaryEntry = currentValueSecondaryBuffer.value;
            if (!fieldValueSecondaryEntry || !String(fieldValueSecondaryEntry.name || "").trim()) return {
              v: {
                kind: "required",
                field: findValueSecondary
              }
            };
            if ("rulechain" === fieldValueSecondaryEntry.type && !fieldValueSecondaryEntry.targetId) return {
              v: {
                kind: "required",
                field: findValueSecondary
              }
            };
            if ("builtin" !== fieldValueSecondaryEntry.type && fieldValueSecondaryEntry.parameters) try {
              JSON.parse(fieldValueSecondaryEntry.parameters);
            } catch (currentValueSecondaryMap: any) {
              return {
                v: {
                  kind: "invalid",
                  field: findValueSecondary
                }
              };
            }
            if ("builtin" === fieldValueSecondaryEntry.type) {
              var findValueTertiary = (fieldsValueSecondary.toolOptions || []).find(function(this: any, entryItemTertiaryReference?: any) {
                  return String(entryItemTertiaryReference.type || entryItemTertiaryReference.name || "") === String(fieldValueSecondaryEntry.name);
                }),
                selectedValueTertiaryItem = findValueTertiary && componentInstanceTarget.fieldValidationIssue(findValueTertiary.fields || [], fieldValueSecondaryEntry.config || {}, findValueTertiary.fields || []);
              if (selectedValueTertiaryItem) return {
                v: selectedValueTertiaryItem
              };
            }
          };
        for (computedValueDenary.s(); !(currentValueSecondaryBuffer = computedValueDenary.n()).done;) if (currentValueSecondaryList = handleActionTertiary()) return currentValueSecondaryList.v;
      } catch (currentValueSecondaryGroup: any) {
        computedValueDenary.e(currentValueSecondaryGroup);
      } finally {
        computedValueDenary.f();
      }
      return null;
    },
    isFieldVisible: function(this: any, fieldValueSecondaryRecord?: any) {
      return this.isFieldVisibleForConfiguration(fieldValueSecondaryRecord, this.nodeForm.configuration || {});
    },
    isFieldVisibleForConfiguration: function(this: any, showWhenRefValue?: any, fieldValueSecondaryValue?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var findValueQuaternary = ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.nodeForm.fields || []) || []).find(function(this: any, entryItemTertiarySummary?: any) {
          return entryItemTertiarySummary && "primary" === entryItemTertiarySummary.ref;
        }),
        selectedValueTertiaryCandidate = findValueQuaternary && (fieldValueSecondaryValue || {})[findValueQuaternary.name],
        booleanValue = Boolean(findValueQuaternary && selectedValueTertiaryCandidate && String(selectedValueTertiaryCandidate).startsWith("ref://"));
      if (showWhenRefValue && showWhenRefValue.showWhenRef && !booleanValue) return false;
      if (booleanValue && showWhenRefValue && ["primary", "shared"].includes(showWhenRefValue.ref)) return false;
      var selectedValueTertiaryContext = showWhenRefValue && showWhenRefValue.dependsOn;
      if (!selectedValueTertiaryContext) return true;
      var memberValueQuaternary = (fieldValueSecondaryValue || {})[selectedValueTertiaryContext.field];
      return !(selectedValueTertiaryContext.notEmpty && (null == memberValueQuaternary || "" === memberValueQuaternary || Array.isArray(memberValueQuaternary) && !memberValueQuaternary.length)) && !(selectedValueTertiaryContext.empty && null != memberValueQuaternary && "" !== memberValueQuaternary && (!Array.isArray(memberValueQuaternary) || memberValueQuaternary.length)) && (!Object.prototype.hasOwnProperty.call(selectedValueTertiaryContext, "eq") || memberValueQuaternary === selectedValueTertiaryContext.eq) && (!Object.prototype.hasOwnProperty.call(selectedValueTertiaryContext, "ne") || memberValueQuaternary !== selectedValueTertiaryContext.ne);
    },
    isPrimaryRefField: function(this: any, recordItemAlternate?: any) {
      return Boolean(recordItemAlternate && this.nodePrimaryRefField && recordItemAlternate.name === this.nodePrimaryRefField.name);
    },
    fieldText: function(this: any, recordItemBackup?: any, fieldValueSecondaryResult?: any) {
      var selectedValueTertiaryReference = "label" === fieldValueSecondaryResult ? recordItemBackup.labelCn : recordItemBackup.descCn;
      if (selectedValueTertiaryReference) {
        var selectedValueTertiarySummary = ("label" === fieldValueSecondaryResult ? recordItemBackup.label : recordItemBackup.desc) || endpointI18nMessages.localizeEndpointMessage("US", this.nodeForm.type, recordItemBackup, fieldValueSecondaryResult);
        return endpointI18nMessages.localizeEndpointText(this.$i18n.locale, selectedValueTertiaryReference, selectedValueTertiarySummary);
      }
      var localizeEndpointMessageValue = endpointI18nMessages.localizeEndpointMessage(this.$i18n.locale, this.nodeForm.type, recordItemBackup, fieldValueSecondaryResult);
      if (localizeEndpointMessageValue) return localizeEndpointMessageValue;
      var derivedListCached = "FlowManager.componentFields.".concat(String(this.nodeForm.type || "").replace(/\//g, "_"), ".").concat(recordItemBackup.name, ".").concat(fieldValueSecondaryResult),
        $tValueTertiary = this.$t(derivedListCached);
      if ($tValueTertiary !== derivedListCached) return $tValueTertiary;
      var selectedValueTertiaryDetail = "label" === fieldValueSecondaryResult ? recordItemBackup.label || recordItemBackup.name : recordItemBackup.desc || "",
        normalizedTextOctonary = String(selectedValueTertiaryDetail).replace(/<[^>]+>/g, "").trim();
      return "HK" === this.$i18n.locale ? endpointI18nMessages.localizeEndpointText("HK", normalizedTextOctonary, normalizedTextOctonary) : normalizedTextOctonary;
    },
    fieldNodeOptions: function(this: any, refCanvasEndpointsValue?: any) {
      var componentInstanceTemporary = this,
        flowNodeOptionsValue = this.flowNodeOptions,
        derivedListCandidate = flowNodeOptionsValue.filter(function(this: any, entryItemTertiaryDetail?: any) {
          var selectedValueTertiaryResponse = componentInstanceTemporary.graph && componentInstanceTemporary.graph.getCellById(entryItemTertiaryDetail.value);
          return selectedValueTertiaryResponse && "ec" === (selectedValueTertiaryResponse.getData() || {}).componentKind;
        }),
        selectedValueTertiaryPayload = refCanvasEndpointsValue && refCanvasEndpointsValue.refCanvasEndpoints;
      if (refCanvasEndpointsValue && "primary" === refCanvasEndpointsValue.ref) {
        if (Array.isArray(refCanvasEndpointsValue.component && refCanvasEndpointsValue.component.options) && refCanvasEndpointsValue.component.options.length) return refCanvasEndpointsValue.component.options;
        if (!Array.isArray(selectedValueTertiaryPayload) || !selectedValueTertiaryPayload.length || !this.graph) return [];
      } else {
        if (!Array.isArray(selectedValueTertiaryPayload) || !selectedValueTertiaryPayload.length || !this.graph) return flowNodeOptionsValue;
      }
      var valueSetQuaternary = new Set(selectedValueTertiaryPayload);
      return derivedListCandidate.filter(function(this: any, entryItemTertiaryPayload?: any) {
        var getCellByIdValueDenary = componentInstanceTemporary.graph.getCellById(entryItemTertiaryPayload.value);
        return getCellByIdValueDenary && valueSetQuaternary.has((getCellByIdValueDenary.getData() || {}).type);
      });
    },
    fieldOptionText: function(this: any, recordItemCached?: any, recordItemCandidate?: any) {
      var selectedValueTertiaryRequest = recordItemCached && null != recordItemCached.value ? String(recordItemCached.value) : "",
        selectedValueTertiaryOption = recordItemCached && null != recordItemCached.label ? String(recordItemCached.label) : selectedValueTertiaryRequest,
        modeRecord: Record<string, any> = {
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
        selectedValueTertiaryState = recordItemCandidate && modeRecord[recordItemCandidate.name] && modeRecord[recordItemCandidate.name][selectedValueTertiaryRequest];
      if (selectedValueTertiaryState) return endpointI18nMessages.localizeEndpointText(this.$i18n.locale, selectedValueTertiaryState[0], selectedValueTertiaryState[1]);
      if ("US" === this.$i18n.locale && /[\u3400-\u9fff]/.test(selectedValueTertiaryOption)) {
        var modeRecordSecondary: Record<string, any> = {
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
        return recordItemCandidate && modeRecordSecondary[recordItemCandidate.name] && modeRecordSecondary[recordItemCandidate.name][selectedValueTertiaryRequest] || ({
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
        } as Record<string, any>)[selectedValueTertiaryRequest] || selectedValueTertiaryRequest || selectedValueTertiaryOption;
      }
      return "HK" === this.$i18n.locale ? endpointI18nMessages.localizeEndpointText("HK", selectedValueTertiaryOption, selectedValueTertiaryOption) : selectedValueTertiaryOption;
    },
    relationText: function(this: any, fieldValueSecondaryItem?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var selectedValueTertiarySnapshot = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
        selectedValueTertiaryHandle = selectedValueTertiarySnapshot ? this.graph && this.graph.getCellById(selectedValueTertiarySnapshot) : this.selectedEdge && this.graph && this.graph.getCellById(this.selectedEdge.getSourceCellId()),
        selectedValueTertiaryBuffer = selectedValueTertiaryHandle && (selectedValueTertiaryHandle.getData() || {});
      if (selectedValueTertiaryBuffer && "ec" === selectedValueTertiaryBuffer.componentKind) {
        var findValueQuinary = (selectedValueTertiaryBuffer.routers || []).find(function(this: any, entryItemTertiaryResponse?: any) {
          return entryItemTertiaryResponse && entryItemTertiaryResponse.id === fieldValueSecondaryItem;
        });
        return this.endpointRouterLabel(findValueQuinary, selectedValueTertiaryBuffer.type);
      }
      var selectedValueTertiaryList = selectedValueTertiaryBuffer && selectedValueTertiaryBuffer.relationTypeLabels,
        selectedValueTertiaryMap = selectedValueTertiaryList && selectedValueTertiaryList[fieldValueSecondaryItem] ? selectedValueTertiaryList[fieldValueSecondaryItem] : ({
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
        } as Record<string, any>)[fieldValueSecondaryItem] || fieldValueSecondaryItem;
      return endpointI18nMessages.localizeEndpointText(this.$i18n.locale, selectedValueTertiaryMap, fieldValueSecondaryItem);
    },
    setNodeField: function(this: any, fieldValueSecondaryCandidate?: any, fieldValueSecondaryContext?: any) {
      if (this.$set(this.nodeForm.configuration, fieldValueSecondaryCandidate, fieldValueSecondaryContext), "provider" === fieldValueSecondaryCandidate && fieldValueSecondaryContext && "custom" !== fieldValueSecondaryContext) {
        var findValueSenary = (("ai/localIntent" === this.nodeForm.type ? this.nodeForm.aiEmbeddingProviders : this.nodeForm.aiProviders) || []).find(function(this: any, entryItemTertiaryRequest?: any) {
          return entryItemTertiaryRequest.id === fieldValueSecondaryContext;
        });
        if (findValueSenary) {
          findValueSenary.url && this.$set(this.nodeForm.configuration, "url", findValueSenary.url);
          var derivedListCaptured = (Array.isArray(findValueSenary.models) ? findValueSenary.models : []).map(function(this: any, entryItemTertiaryOption?: any) {
            return entryItemTertiaryOption && null != entryItemTertiaryOption.value ? entryItemTertiaryOption.value : entryItemTertiaryOption;
          }).filter(Boolean);
          findValueSenary.defaultModel ? this.$set(this.nodeForm.configuration, "model", findValueSenary.defaultModel) : derivedListCaptured.includes(this.nodeForm.configuration.model) || this.$set(this.nodeForm.configuration, "model", derivedListCaptured[0] || "");
        }
      }
      "provider" === fieldValueSecondaryCandidate && this.syncProviderModelOptions(fieldValueSecondaryContext);
      this.applyNodeForm();
    },
    setNodeRefMode: function(this: any, fieldValueSecondaryReference?: any) {
      var nodePrimaryRefFieldValueQuaternary = this.nodePrimaryRefField;
      nodePrimaryRefFieldValueQuaternary && "custom" === fieldValueSecondaryReference && (this.$set(this.nodeForm.configuration, nodePrimaryRefFieldValueQuaternary.name, ""), this.applyNodeForm());
    },
    setSharedRef: function(this: any, fieldValueSecondarySummary?: any) {
      var nodePrimaryRefFieldValueQuinary = this.nodePrimaryRefField;
      nodePrimaryRefFieldValueQuinary && (this.$set(this.nodeForm.configuration, nodePrimaryRefFieldValueQuinary.name, fieldValueSecondarySummary ? "ref://".concat(fieldValueSecondarySummary) : ""), this.applyNodeForm());
    },
    syncProviderModelOptions: function(this: any, fieldValueSecondaryDetail?: any) {
      if (fieldValueSecondaryDetail && "custom" !== fieldValueSecondaryDetail) {
        var findValueSeptenary = (("ai/localIntent" === this.nodeForm.type ? this.nodeForm.aiEmbeddingProviders : this.nodeForm.aiProviders) || []).find(function(this: any, entryItemTertiaryState?: any) {
            return entryItemTertiaryState.id === fieldValueSecondaryDetail;
          }),
          findIndexValueSecondary = (this.nodeForm.fields || []).findIndex(function(this: any, entryItemTertiarySnapshot?: any) {
            return "model" === entryItemTertiarySnapshot.name;
          });
        if (findValueSeptenary && !(findIndexValueSecondary < 0)) {
          var findIndexValue2Value = this.nodeForm.fields[findIndexValueSecondary];
          this.$set(this.nodeForm.fields, findIndexValueSecondary, extendsHelper(extendsHelper({}, findIndexValue2Value), {}, {
            component: extendsHelper(extendsHelper({}, findIndexValue2Value.component || {}), {}, {
              type: "select",
              options: findValueSeptenary.models || []
            })
          }));
        }
      }
    },
    setEndpointRouterField: function(this: any, fieldValueSecondaryPayload?: any, fieldValueSecondaryResponse?: any) {
      var selectedValueTertiaryGroup = Array.isArray(this.nodeForm.routers) ? JSON.parse(JSON.stringify(this.nodeForm.routers)) : [],
        selectedValueTertiaryNode = selectedValueTertiaryGroup[0] || {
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
      "path" === fieldValueSecondaryPayload ? (selectedValueTertiaryNode.from = selectedValueTertiaryNode.from || {
        configuration: {},
        processors: []
      }, selectedValueTertiaryNode.from.path = fieldValueSecondaryResponse) : selectedValueTertiaryNode[fieldValueSecondaryPayload] = fieldValueSecondaryResponse;
      selectedValueTertiaryGroup[0] = selectedValueTertiaryNode;
      this.$set(this.nodeForm, "routers", selectedValueTertiaryGroup);
      this.applyNodeForm();
    },
    setEndpointRouteProperty: function(this: any, fieldValueSecondaryRequest?: any, fieldValueSecondaryOption?: any) {
      var selectedValueTertiaryField = Array.isArray(this.nodeForm.routers) ? JSON.parse(JSON.stringify(this.nodeForm.routers)) : [],
        selectedValueTertiaryFlag = selectedValueTertiaryField[0] || {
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
      selectedValueTertiaryFlag.params = Array.isArray(selectedValueTertiaryFlag.params) ? selectedValueTertiaryFlag.params : [];
      selectedValueTertiaryFlag.from = selectedValueTertiaryFlag.from || {
        path: "",
        configuration: {},
        processors: []
      };
      selectedValueTertiaryFlag.to = selectedValueTertiaryFlag.to || {
        path: "",
        configuration: {},
        processors: []
      };
      selectedValueTertiaryFlag.from.configuration = selectedValueTertiaryFlag.from.configuration || {};
      selectedValueTertiaryFlag.to.configuration = selectedValueTertiaryFlag.to.configuration || {};
      "method" === fieldValueSecondaryRequest ? selectedValueTertiaryFlag.params[0] = fieldValueSecondaryOption : "fromProcessors" === fieldValueSecondaryRequest ? selectedValueTertiaryFlag.from.processors = Array.isArray(fieldValueSecondaryOption) ? fieldValueSecondaryOption : [] : "toProcessors" === fieldValueSecondaryRequest ? selectedValueTertiaryFlag.to.processors = Array.isArray(fieldValueSecondaryOption) ? fieldValueSecondaryOption : [] : "wait" === fieldValueSecondaryRequest ? selectedValueTertiaryFlag.to.wait = Boolean(fieldValueSecondaryOption) : "scheduleMessage" === fieldValueSecondaryRequest ? selectedValueTertiaryFlag.params[0] = fieldValueSecondaryOption : "scheduleType" === fieldValueSecondaryRequest ? selectedValueTertiaryFlag.params[1] = fieldValueSecondaryOption : "mcpDescription" === fieldValueSecondaryRequest ? selectedValueTertiaryFlag.params[0] = fieldValueSecondaryOption : "mcpInputSchema" === fieldValueSecondaryRequest && (selectedValueTertiaryFlag.params[1] = fieldValueSecondaryOption);
      selectedValueTertiaryField[0] = selectedValueTertiaryFlag;
      this.$set(this.nodeForm, "routers", selectedValueTertiaryField);
      this.applyNodeForm();
    },
    endpointProcessorOptions: function(this: any, fieldValueSecondaryState?: any) {
      var selectedValueTertiaryMessage = this.nodeForm.routerForm && this.nodeForm.routerForm.options && this.nodeForm.routerForm.options[fieldValueSecondaryState];
      return Array.isArray(selectedValueTertiaryMessage) ? selectedValueTertiaryMessage : [];
    },
    endpointRouterShowProcessors: function(this: any, fieldValueSecondarySnapshot?: any) {
      if (!this.nodeForm.routerForm) return false;
      var selectedValueTertiaryTask = this.nodeForm.routerForm["from" === fieldValueSecondarySnapshot ? "from" : "to"] && this.nodeForm.routerForm["from" === fieldValueSecondarySnapshot ? "from" : "to"].processors;
      return !selectedValueTertiaryTask || true !== selectedValueTertiaryTask.hide;
    },
    blankEndpointRouter: function(this: any) {
      var typeValueSecondary = this.nodeForm.type,
        selectedValueTertiaryStep = "endpoint/http" === typeValueSecondary ? ["POST"] : "endpoint/schedule" === typeValueSecondary ? ["", ""] : [],
        requestRecord: Record<string, any> = {
          id: "router-".concat(this.selectedNode && this.selectedNode.id, "-").concat(Date.now()),
          params: selectedValueTertiaryStep,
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
    addEndpointRouter: function(this: any) {
      this.endpointRouterForm = this.blankEndpointRouter();
      this.endpointRouterEditing = false;
      this.endpointRouterIndex = -1;
      this.endpointRouterVisible = true;
    },
    editEndpointRouter: function(this: any, recordItemCaptured?: any) {
      if (this.endpointRouterForm = JSON.parse(JSON.stringify(recordItemCaptured || this.blankEndpointRouter())), this.endpointRouterForm.params = Array.isArray(this.endpointRouterForm.params) ? this.endpointRouterForm.params : [], "endpoint/mcpServer" === this.nodeForm.type) {
        var selectedValueTertiaryFrame = this.endpointRouterForm.from || {},
          selectedValueTertiaryTab = selectedValueTertiaryFrame.configuration || {};
        this.endpointRouterForm.params = [this.endpointRouterForm.params[0] || selectedValueTertiaryFrame.desc || selectedValueTertiaryTab.description || "", this.endpointRouterForm.params[1] || selectedValueTertiaryFrame.inputSchema || ""];
        delete selectedValueTertiaryFrame.desc;
        delete selectedValueTertiaryFrame.inputSchema;
        this.endpointRouterForm.from = selectedValueTertiaryFrame;
      }
      this.endpointRouterForm.from = extendsHelper(extendsHelper({}, this.endpointRouterForm.from || {}), {}, {
        processors: Array.isArray(this.endpointRouterForm.from && this.endpointRouterForm.from.processors) ? this.endpointRouterForm.from.processors : []
      });
      this.endpointRouterForm.to = extendsHelper(extendsHelper({}, this.endpointRouterForm.to || {}), {}, {
        processors: Array.isArray(this.endpointRouterForm.to && this.endpointRouterForm.to.processors) ? this.endpointRouterForm.to.processors : []
      });
      this.endpointRouterIndex = (this.nodeForm.routers || []).findIndex(function(this: any, entryItemTertiaryHandle?: any) {
        return entryItemTertiaryHandle && entryItemTertiaryHandle.id === recordItemCaptured.id;
      });
      this.endpointRouterEditing = true;
      this.endpointRouterVisible = true;
    },
    removeEndpointRouter: function(this: any, recordItemCombined?: any) {
      var componentInstanceUpdated = this;
      recordItemCombined && this.selectedNode && this.graph && this.graph.getEdges().filter(function(this: any, entryItemTertiaryBuffer?: any) {
        return entryItemTertiaryBuffer.getSourceCellId() === componentInstanceUpdated.selectedNode.id && (entryItemTertiaryBuffer.getData() || {}).routerId === recordItemCombined.id;
      }).forEach(function(this: any, entryItemTertiaryList?: any) {
        return componentInstanceUpdated.graph.removeEdge(entryItemTertiaryList);
      });
      var derivedListCombined = (this.nodeForm.routers || []).filter(function(this: any, entryItemTertiaryMap?: any) {
        return !recordItemCombined || entryItemTertiaryMap.id !== recordItemCombined.id;
      });
      this.$set(this.nodeForm, "routers", derivedListCombined);
      this.applyNodeForm();
      this.endpointRouterIndex >= derivedListCombined.length && (this.endpointRouterIndex = -1);
    },
    saveEndpointRouter: function(this: any) {
      var parsedDataSecondary = JSON.parse(JSON.stringify(this.endpointRouterForm || this.blankEndpointRouter()));
      if (parsedDataSecondary.from = parsedDataSecondary.from || {
        path: "",
        configuration: {},
        processors: []
      }, parsedDataSecondary.to = parsedDataSecondary.to || {
        path: "",
        configuration: {},
        processors: []
      }, parsedDataSecondary.params = Array.isArray(parsedDataSecondary.params) ? parsedDataSecondary.params : [], delete parsedDataSecondary.from.desc, delete parsedDataSecondary.from.inputSchema, parsedDataSecondary.id || (parsedDataSecondary.id = "router-".concat(this.selectedNode && this.selectedNode.id, "-").concat(Date.now())), !(parsedDataSecondary.from.path || this.nodeForm.routerForm && this.nodeForm.routerForm.hide)) return this.$message.error(this.$t("FlowManager.requiredField", {
        node: this.nodeForm.name,
        field: this.endpointRoutePathLabel
      }));
      if (["endpoint/schedule", "endpoint/mcpServer"].includes(this.nodeForm.type) && parsedDataSecondary.params.length < 2 && (parsedDataSecondary.params = ([] as any[]).concat(toConsumableArray(parsedDataSecondary.params), toConsumableArray(Array(2 - parsedDataSecondary.params.length).fill("")))), "endpoint/mcpServer" === this.nodeForm.type && !String(parsedDataSecondary.params[0] || "").trim()) return this.$message.error(this.$t("FlowManager.requiredField", {
        node: this.nodeForm.name,
        field: this.$t("FlowManager.endpointMcpDescription")
      }));
      "endpoint/http" !== this.nodeForm.type || parsedDataSecondary.params.length || (parsedDataSecondary.params = ["POST"]);
      var derivedListCompact = (this.nodeForm.routers || []).map(function(this: any, entryItemTertiaryGroup?: any) {
        return JSON.parse(JSON.stringify(entryItemTertiaryGroup));
      });
      if (this.endpointRouterEditing && this.endpointRouterIndex >= 0 ? derivedListCompact.splice(this.endpointRouterIndex, 1, parsedDataSecondary) : derivedListCompact.push(parsedDataSecondary), "endpoint/mcpServer" === this.nodeForm.type) {
        var derivedListComputed = derivedListCompact.map(function(this: any, entryItemTertiaryNode?: any) {
          return entryItemTertiaryNode && entryItemTertiaryNode.from && entryItemTertiaryNode.from.path;
        }).filter(Boolean);
        if (new Set(derivedListComputed).size !== derivedListComputed.length) return this.$message.error(this.$t("FlowManager.duplicateRoute"));
      }
      this.$set(this.nodeForm, "routers", derivedListCompact);
      this.applyNodeForm();
      this.endpointRouterVisible = false;
    },
    validateRequiredFields: function(this: any) {
      var currentValueSecondaryNode: any,
        componentInstanceValidated = this,
        selectedValueQuaternaryEntry = this.graph ? this.graph.getNodes() : [],
        computedValueAuxiliary = createForOfIteratorHelper(selectedValueQuaternaryEntry);
      try {
        var currentValueSecondaryField: any,
          handleActionQuaternary = function(this: any) {
            var fieldValueSecondaryHandle = currentValueSecondaryNode.value,
              selectedValueQuaternaryRecord = fieldValueSecondaryHandle.getData() || {},
              selectedValueQuaternaryValue = selectedValueQuaternaryRecord.configuration || {},
              isMultiDataPointTypeValue = componentInstanceValidated.isMultiDataPointType(selectedValueQuaternaryRecord.type),
              computedValueAlternate = "ism/deviceStatusInput" === selectedValueQuaternaryRecord.type;
            if ((isMultiDataPointTypeValue || ["ism/deviceOutput", "ism/writeAndConfirm", "ism/derivedDataOutput", "ism/alarmAction"].includes(selectedValueQuaternaryRecord.type)) && (!selectedValueQuaternaryValue.deviceUuid || (isMultiDataPointTypeValue ? !(Array.isArray(selectedValueQuaternaryValue.dataUuids) && selectedValueQuaternaryValue.dataUuids.length) : !selectedValueQuaternaryValue.dataUuid)) || computedValueAlternate && !selectedValueQuaternaryValue.deviceUuid) return componentInstanceValidated.selectNode(fieldValueSecondaryHandle), componentInstanceValidated.$message.error(componentInstanceValidated.$t(computedValueAlternate ? "FlowManager.nodeDeviceRequired" : "FlowManager.nodeDataPointRequired", {
              node: selectedValueQuaternaryRecord.name || selectedValueQuaternaryRecord.type
            })), componentInstanceValidated.$nextTick(function(this: any) {
              return componentInstanceValidated.openDevicePointSelector();
            }), {
              v: false
            };
            if ("ec" === selectedValueQuaternaryRecord.componentKind && selectedValueQuaternaryRecord.routerForm && !selectedValueQuaternaryRecord.routerForm.hide) {
              var selectedValueQuaternaryResult = Array.isArray(selectedValueQuaternaryRecord.routers) ? selectedValueQuaternaryRecord.routers : [],
                selectedValueQuaternaryItem = selectedValueQuaternaryRecord.routerForm.from && selectedValueQuaternaryRecord.routerForm.from.path,
                paramsValue = selectedValueQuaternaryRecord.routerForm.params,
                selectedValueQuaternaryCandidate = selectedValueQuaternaryRecord.routerForm.from && selectedValueQuaternaryRecord.routerForm.from.desc,
                selectedValueQuaternaryContext = selectedValueQuaternaryRecord.routerForm.from && selectedValueQuaternaryRecord.routerForm.from.inputSchema,
                selectedValueQuaternaryReference = selectedValueQuaternaryResult.length ? null : selectedValueQuaternaryItem || paramsValue || {
                  name: "path",
                  label: "Path",
                  required: true
                };
              if (selectedValueQuaternaryResult.some(function(this: any, entryItemTertiaryField?: any) {
                var selectedValueQuaternaryDetail = entryItemTertiaryField && entryItemTertiaryField.from && entryItemTertiaryField.from.path;
                return selectedValueQuaternaryItem && componentInstanceValidated.fieldIsRequired(selectedValueQuaternaryItem) && !selectedValueQuaternaryDetail ? (selectedValueQuaternaryReference = selectedValueQuaternaryItem, true) : !paramsValue || !componentInstanceValidated.fieldIsRequired(paramsValue) || "endpoint/schedule" !== selectedValueQuaternaryRecord.type || Array.isArray(entryItemTertiaryField && entryItemTertiaryField.params) && entryItemTertiaryField.params[0] ? !(!selectedValueQuaternaryCandidate || !componentInstanceValidated.fieldIsRequired(selectedValueQuaternaryCandidate) || "endpoint/mcpServer" !== selectedValueQuaternaryRecord.type || entryItemTertiaryField && String(Array.isArray(entryItemTertiaryField.params) && entryItemTertiaryField.params[0] || entryItemTertiaryField.from && entryItemTertiaryField.from.desc || "").trim()) && (selectedValueQuaternaryReference = extendsHelper(extendsHelper({}, selectedValueQuaternaryCandidate), {}, {
                  name: "desc"
                }), true) : (selectedValueQuaternaryReference = paramsValue, true);
              }), selectedValueQuaternaryReference) return componentInstanceValidated.selectNode(fieldValueSecondaryHandle), componentInstanceValidated.$message.error(componentInstanceValidated.$t("FlowManager.requiredField", {
                node: selectedValueQuaternaryRecord.name || selectedValueQuaternaryRecord.type,
                field: componentInstanceValidated.fieldText(selectedValueQuaternaryReference, "label")
              })), {
                v: false
              };
              if ("endpoint/mcpServer" === selectedValueQuaternaryRecord.type && selectedValueQuaternaryContext) {
                if (selectedValueQuaternaryResult.find(function(this: any, entryItemTertiaryFlag?: any) {
                  return entryItemTertiaryFlag && (Array.isArray(entryItemTertiaryFlag.params) && entryItemTertiaryFlag.params[1] || entryItemTertiaryFlag.from && entryItemTertiaryFlag.from.inputSchema) && !componentInstanceValidated.validJson(Array.isArray(entryItemTertiaryFlag.params) && entryItemTertiaryFlag.params[1] || entryItemTertiaryFlag.from && entryItemTertiaryFlag.from.inputSchema);
                })) return componentInstanceValidated.selectNode(fieldValueSecondaryHandle), componentInstanceValidated.$message.error(componentInstanceValidated.$t("FlowManager.invalidField", {
                  node: selectedValueQuaternaryRecord.name || selectedValueQuaternaryRecord.type,
                  field: componentInstanceValidated.fieldText(extendsHelper(extendsHelper({}, selectedValueQuaternaryContext), {}, {
                    name: "inputSchema"
                  }), "label")
                })), {
                  v: false
                };
              }
              if (selectedValueQuaternaryRecord.routerForm.from && selectedValueQuaternaryRecord.routerForm.from.path && selectedValueQuaternaryRecord.routerForm.from.path.unique) {
                var derivedListContextual = selectedValueQuaternaryResult.map(function(this: any, entryItemTertiaryMessage?: any) {
                  return entryItemTertiaryMessage && entryItemTertiaryMessage.from && entryItemTertiaryMessage.from.path;
                }).filter(Boolean);
                if (new Set(derivedListContextual).size !== derivedListContextual.length) return componentInstanceValidated.selectNode(fieldValueSecondaryHandle), componentInstanceValidated.$message.error(componentInstanceValidated.$t("FlowManager.duplicateRoute")), {
                  v: false
                };
              }
            }
            var selectedValueQuaternarySummary = componentInstanceValidated.fieldValidationIssue(selectedValueQuaternaryRecord.fields || [], selectedValueQuaternaryValue) || componentInstanceValidated.toolValidationIssue(selectedValueQuaternaryRecord, selectedValueQuaternaryValue);
            return selectedValueQuaternarySummary && "required" === selectedValueQuaternarySummary.kind ? (componentInstanceValidated.selectNode(fieldValueSecondaryHandle), componentInstanceValidated.$message.error(componentInstanceValidated.$t("FlowManager.requiredField", {
              node: selectedValueQuaternaryRecord.name || selectedValueQuaternaryRecord.type,
              field: componentInstanceValidated.fieldText(selectedValueQuaternarySummary.field, "label")
            })), {
              v: false
            }) : selectedValueQuaternarySummary && "invalid" === selectedValueQuaternarySummary.kind ? (componentInstanceValidated.selectNode(fieldValueSecondaryHandle), componentInstanceValidated.$message.error(componentInstanceValidated.$t("FlowManager.invalidField", {
              node: selectedValueQuaternaryRecord.name || selectedValueQuaternaryRecord.type,
              field: componentInstanceValidated.fieldText(selectedValueQuaternarySummary.field, "label")
            })), {
              v: false
            }) : void 0;
          };
        for (computedValueAuxiliary.s(); !(currentValueSecondaryNode = computedValueAuxiliary.n()).done;) if (currentValueSecondaryField = handleActionQuaternary()) return currentValueSecondaryField.v;
      } catch (currentValueSecondaryFlag: any) {
        computedValueAuxiliary.e(currentValueSecondaryFlag);
      } finally {
        computedValueAuxiliary.f();
      }
      return true;
    },
    categoryLabel: function(this: any, fieldValueSecondaryBuffer?: any) {
      var derivedListCurrent = "FlowManager.categories.".concat(fieldValueSecondaryBuffer),
        $tValueQuaternary = this.$t(derivedListCurrent);
      return $tValueQuaternary === derivedListCurrent ? fieldValueSecondaryBuffer : $tValueQuaternary;
    },
    categoryIcon: function(this: any, fieldValueSecondaryList?: any) {
      return ({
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
      } as Record<string, any>)[fieldValueSecondaryList] || "appstore";
    },
    categoryClass: function(this: any, fieldValueSecondaryMap?: any) {
      return "category-".concat(String(fieldValueSecondaryMap || "other").replace(/[^a-z0-9_-]/gi, "-"));
    },
    nodeColor: function(this: any, fieldValueSecondaryGroup?: any, fieldValueSecondaryNode?: any) {
      return ["ism/deviceInput", "ism/realtimeAlarm", "ism/deviceStatusInput", "ism/staleDetector"].includes(fieldValueSecondaryNode) ? {
        fill: "#eef8f7",
        stroke: "#0f9d8c"
      } : ["ism/historyData", "ism/historyAlarm", "ism/historyStats", "ism/changeFilter", "ism/dataQuality"].includes(fieldValueSecondaryNode) ? {
        fill: "#fff8e8",
        stroke: "#c58b18"
      } : ["ism/dataAggregate", "ism/windowAggregate"].includes(fieldValueSecondaryNode) ? {
        fill: "#eef7f3",
        stroke: "#3c8975"
      } : ["ism/deviceOutput", "ism/deviceBatchOutput", "ism/derivedDataOutput", "ism/writeAndConfirm", "ism/alarmAction"].includes(fieldValueSecondaryNode) ? {
        fill: "#f1f8ee",
        stroke: "#559c3b"
      } : ({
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
      } as Record<string, any>)[fieldValueSecondaryGroup] || {
        fill: "#f7f9fa",
        stroke: "#6f8190"
      };
    },
    defaultFieldValue: function(this: any, recordItemCompact?: any) {
      return "bool" !== recordItemCompact.type && (this.isNumberField(recordItemCompact) ? 0 : this.isComplexField(recordItemCompact) ? recordItemCompact.type && recordItemCompact.type.startsWith("map") ? {} : [] : "");
    },
    hasOfficialDefault: function(this: any, fieldValueSecondaryField?: any) {
      return Boolean(fieldValueSecondaryField) || fieldValueSecondaryField === 0;
    },
    cloneFieldValue: function(this: any, fieldValueSecondaryFlag?: any) {
      if (null == fieldValueSecondaryFlag) return fieldValueSecondaryFlag;
      if ("object" !== typeofValue(fieldValueSecondaryFlag)) return fieldValueSecondaryFlag;
      try {
        return JSON.parse(JSON.stringify(fieldValueSecondaryFlag));
      } catch (currentValueSecondaryMessage: any) {
        return fieldValueSecondaryFlag;
      }
    },
    isNumberField: function(this: any, recordItemComputed?: any) {
      return /^(u?int|float)/.test(recordItemComputed.type || "");
    },
    isComplexField: function(this: any, recordItemContextual?: any) {
      return /^(\[|map|struct)/.test(recordItemContextual.type || "") || recordItemContextual.fields && recordItemContextual.fields.length;
    },
    isCodeField: function(this: any, componentValue?: any) {
      return componentValue.component && "codeEditor" === componentValue.component.type;
    },
    complexFieldValue: function(this: any, recordItemCurrent?: any) {
      var memberValueQuinary = this.nodeForm.configuration[recordItemCurrent.name];
      try {
        return JSON.stringify(memberValueQuinary, null, 2);
      } catch (currentValueSecondaryTask: any) {
        return String(null == memberValueQuinary ? "" : memberValueQuinary);
      }
    },
    setComplexField: function(this: any, recordItemDerived?: any, fieldValueSecondaryMessage?: any) {
      try {
        this.$set(this.nodeForm.configuration, recordItemDerived.name, JSON.parse(fieldValueSecondaryMessage));
        this.applyNodeForm();
      } catch (currentValueSecondaryStep: any) {
        return;
      }
    },
    updateEdgeLabel: function(this: any, getSourceCellIdValue?: any, fieldValueSecondaryTask?: any) {
      return flowgraphMod.updateEdgeLabel.apply(this, arguments as any);
    },
    endpointRouterLabel: function(this: any, recordItemDetailed?: any, fieldValueSecondaryStep?: any) {
      if (!recordItemDetailed) return "";
      if ("endpoint/mcpServer" === fieldValueSecondaryStep) return recordItemDetailed.from && recordItemDetailed.from.path || recordItemDetailed.id || "";
      var selectedValueQuaternarySnapshot = Array.isArray(recordItemDetailed.params) ? recordItemDetailed.params.join(" ") : "",
        selectedValueQuaternaryHandle = recordItemDetailed.from && recordItemDetailed.from.path || "";
      return "".concat(selectedValueQuaternarySnapshot).concat(selectedValueQuaternarySnapshot && selectedValueQuaternaryHandle ? " " : "").concat(selectedValueQuaternaryHandle).trim() || recordItemDetailed.id || "";
    },
    ensureEndpointEdgeRouter: function(this: any, getSourceCellIdValueSecondary?: any) {
      return flowgraphMod.ensureEndpointEdgeRouter.apply(this, arguments as any);
    },
    endpointPathTargets: function(this: any, fieldValueSecondaryFrame?: any, fieldValueSecondaryTab?: any) {
      return flowgraphMod.endpointPathTargets.apply(this, arguments as any);
    },
    setEdgeRelation: function(this: any, fieldValueTertiaryEntry?: any) {
      return flowgraphMod.setEdgeRelation.apply(this, arguments as any);
    },
    deleteSelectedEdge: function(this: any) {
      return flowgraphMod.deleteSelectedEdge.apply(this, arguments as any);
    },
    formatDateTime: function(this: any, fieldValueTertiaryRecord?: any) {
      if (!fieldValueTertiaryRecord) return "-";
      var dateValue = new Date(fieldValueTertiaryRecord);
      if (Number.isNaN(dateValue.getTime())) return String(fieldValueTertiaryRecord);
      var handleActionQuinary = function(this: any, fieldValueTertiaryValue?: any) {
        return String(fieldValueTertiaryValue).padStart(2, "0");
      };
      return "".concat(dateValue.getFullYear(), "-").concat(handleActionQuinary(dateValue.getMonth() + 1), "-").concat(handleActionQuinary(dateValue.getDate()), " ").concat(handleActionQuinary(dateValue.getHours()), ":").concat(handleActionQuinary(dateValue.getMinutes()), ":").concat(handleActionQuinary(dateValue.getSeconds()));
    }
  }
});
</script>
<style src="@/styles/views/ops/FlowManager.css"></style>

