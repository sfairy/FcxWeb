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
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
import * as entryValueSecondary from "@antv/x6";
import * as flowApi from "@/api/services/FlowApi";
import * as monitorApi from "@/api/services/MonitorApi";
import * as alarmApi from "@/api/services/AlarmApi";
import * as endpointI18nMessages from "@/utils/modules/EndpointI18nMessages";
import * as endpointLabels from "@/utils/modules/EndpointLabels";
import objectSpread from "@babel/runtime/helpers/esm/objectSpread2";
import slicedToArray from "@babel/runtime/helpers/esm/slicedToArray";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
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
      }, componentInstance._l(componentInstance.selectOptions, function (recordItemSecondary) {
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
      }, [componentInstance._l(componentInstance.arrayValue, function (payloadValue, itemIndexSecondary) {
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
            click: function (fieldValueSecondary) {
              return componentInstance.removeArrayRow(itemIndexSecondary);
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
              input: function (fieldValueTertiary) {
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
      }, [componentInstance._l(componentInstance.mapEntries, function (currentRecord, itemIndexTertiary) {
        return cValue("div", {
          key: "".concat(currentRecord.key, "-").concat(itemIndexTertiary),
          staticClass: "map-row"
        }, [cValue("a-input", {
          attrs: {
            value: currentRecord.key,
            placeholder: componentInstance.mapKeyText
          },
          on: {
            change: function (eventTarget) {
              return componentInstance.setMapEntry(itemIndexTertiary, "key", eventTarget.target.value);
            }
          }
        }), cValue("a-input", {
          attrs: {
            value: currentRecord.value,
            placeholder: componentInstance.mapValueText
          },
          on: {
            change: function (nodeEvent) {
              return componentInstance.setMapEntry(itemIndexTertiary, "value", nodeEvent.target.value);
            }
          }
        }), cValue("a-button", {
          attrs: {
            icon: "delete"
          },
          on: {
            click: function (fieldValueQuaternary) {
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
          change: function (eventSecondary) {
            return componentInstance.emitValue(eventSecondary.target.value);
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
      var componentInstanceSecondary = this;
      return this.debugInputs.find(function (entryItem) {
        return entryItem.key === componentInstanceSecondary.debugInputKey;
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
      var debugSelectedInputValueSecondary = this.debugSelectedInput;
      return debugSelectedInputValueSecondary ? ["historyData", "historyAlarm"].includes(debugSelectedInputValueSecondary.sourceType) ? {
        sourceNodeId: debugSelectedInputValueSecondary.nodeId,
        configuration: debugSelectedInputValueSecondary.queryConfiguration
      } : this.debugSelectedPayload : null;
    },
    debugTraceGroups: function () {
      var itemList = [];
      return (this.debugEvents || []).forEach(function (entryItemSecondary) {
        var normalizedText = String(entryItemSecondary.flowType || "").toUpperCase();
        if ("IN" !== normalizedText) {
          for (var literalValue = null, computedValue = itemList.length - 1; computedValue >= 0; computedValue -= 1) if (itemList[computedValue].nodeId === entryItemSecondary.nodeId && !itemList[computedValue].output) {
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
      return (this.flows || []).map(function (entryItemTertiary) {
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
    flowNodeOptions: function () {
      var componentInstanceTertiary = this;
      return this.graph ? this.graph.getNodes().filter(function (entryItemQuaternary) {
        return !componentInstanceTertiary.selectedNode || entryItemQuaternary.id !== componentInstanceTertiary.selectedNode.id;
      }).map(function (entryItemQuinary) {
        var selectedValueSecondary = entryItemQuinary.getData() || {};
        return {
          value: entryItemQuinary.id,
          label: selectedValueSecondary.name || selectedValueSecondary.type || entryItemQuinary.id
        };
      }) : [];
    },
    endpointRouterFields: function () {
      if (!this.selectedNodeIsEndpoint || !this.nodeForm.routerForm || this.nodeForm.routerForm.hide) return [];
      var routerFormValue = this.nodeForm.routerForm,
        itemListSecondary = [];
      return routerFormValue.from && routerFormValue.from.path && routerFormValue.from.path.name && itemListSecondary.push(routerFormValue.from.path), itemListSecondary;
    },
    nodePrimaryRefField: function () {
      return (this.nodeForm.fields || []).find(function (entryItemSenary) {
        return entryItemSenary && "primary" === entryItemSenary.ref;
      }) || null;
    },
    nodeRefMode: function () {
      var nodePrimaryRefFieldValue = this.nodePrimaryRefField,
        selectedValueTertiary = nodePrimaryRefFieldValue && this.nodeForm.configuration && this.nodeForm.configuration[nodePrimaryRefFieldValue.name];
      return selectedValueTertiary && String(selectedValueTertiary).startsWith("ref://") ? "shared" : "custom";
    },
    sharedRefId: function () {
      var nodePrimaryRefFieldValueSecondary = this.nodePrimaryRefField,
        selectedValueQuaternary = nodePrimaryRefFieldValueSecondary && this.nodeForm.configuration && this.nodeForm.configuration[nodePrimaryRefFieldValueSecondary.name];
      return selectedValueQuaternary && String(selectedValueQuaternary).startsWith("ref://") ? String(selectedValueQuaternary).slice(6) : "";
    },
    sharedRefOptions: function () {
      var nodePrimaryRefFieldValueTertiary = this.nodePrimaryRefField;
      if (!nodePrimaryRefFieldValueTertiary) return [];
      if (Array.isArray(nodePrimaryRefFieldValueTertiary.refCanvasEndpoints) && nodePrimaryRefFieldValueTertiary.refCanvasEndpoints.length) return this.fieldNodeOptions(nodePrimaryRefFieldValueTertiary);
      var selectedValueQuinary = nodePrimaryRefFieldValueTertiary.component && nodePrimaryRefFieldValueTertiary.component.options;
      return Array.isArray(selectedValueQuinary) ? selectedValueQuinary.map(function (entryItemSeptenary) {
        return "object" === typeofValue(entryItemSeptenary) ? entryItemSeptenary : {
          label: entryItemSeptenary,
          value: entryItemSeptenary
        };
      }) : [];
    },
    endpointRouterConfiguration: function () {
      var selectedValueSenary = this.nodeForm.routers && this.nodeForm.routers[0] || {};
      return {
        path: selectedValueSenary.from && null != selectedValueSenary.from.path ? selectedValueSenary.from.path : "",
        params: Array.isArray(selectedValueSenary.params) ? selectedValueSenary.params : []
      };
    },
    endpointRouteVisible: function () {
      return Boolean(this.selectedNodeIsEndpoint && this.nodeForm.routerForm && !this.nodeForm.routerForm.hide);
    },
    endpointRoutePathLabel: function () {
      var selectedValueSeptenary = this.nodeForm.routerForm && this.nodeForm.routerForm.from && this.nodeForm.routerForm.from.path;
      return this.fieldText(selectedValueSeptenary || {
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
      var selectedValueOctonary = this.nodeForm.routers && this.nodeForm.routers[0];
      return selectedValueOctonary && selectedValueOctonary.from && Array.isArray(selectedValueOctonary.from.processors) ? selectedValueOctonary.from.processors : [];
    },
    endpointToProcessors: function () {
      var selectedValueNonary = this.nodeForm.routers && this.nodeForm.routers[0];
      return selectedValueNonary && selectedValueNonary.to && Array.isArray(selectedValueNonary.to.processors) ? selectedValueNonary.to.processors : [];
    },
    endpointShowFromProcessors: function () {
      var selectedValueDenary = this.nodeForm.routerForm && this.nodeForm.routerForm.from && this.nodeForm.routerForm.from.processors;
      return Boolean(this.endpointRouteVisible && (!selectedValueDenary || true !== selectedValueDenary.hide));
    },
    endpointShowToProcessors: function () {
      var selectedValueAuxiliary = this.nodeForm.routerForm && this.nodeForm.routerForm.to && this.nodeForm.routerForm.to.processors;
      return Boolean(this.endpointRouteVisible && (!selectedValueAuxiliary || true !== selectedValueAuxiliary.hide));
    },
    endpointWait: function () {
      var selectedValueAlternate = this.nodeForm.routers && this.nodeForm.routers[0];
      return Boolean(selectedValueAlternate && selectedValueAlternate.to && selectedValueAlternate.to.wait);
    },
    endpointScheduleMessage: function () {
      return this.endpointRouterConfiguration.params[0] || "";
    },
    endpointScheduleType: function () {
      return this.endpointRouterConfiguration.params[1] || "";
    },
    endpointMcpDescription: function () {
      var selectedValueBackup = this.nodeForm.routers && this.nodeForm.routers[0];
      return selectedValueBackup && (Array.isArray(selectedValueBackup.params) && selectedValueBackup.params[0] || selectedValueBackup.from && selectedValueBackup.from.desc || selectedValueBackup.from && selectedValueBackup.from.configuration && selectedValueBackup.from.configuration.description) || "";
    },
    endpointMcpInputSchema: function () {
      var selectedValueCached = this.nodeForm.routers && this.nodeForm.routers[0];
      return selectedValueCached && (Array.isArray(selectedValueCached.params) && selectedValueCached.params[1] || selectedValueCached.from && selectedValueCached.from.inputSchema) || "";
    },
    fieldLabeler: function () {
      var componentInstanceQuaternary = this;
      return function (fieldValueQuinary, fieldValueSenary) {
        return componentInstanceQuaternary.fieldText(fieldValueQuinary, fieldValueSenary);
      };
    },
    fieldOptionLabeler: function () {
      var componentInstanceQuinary = this;
      return function (fieldValueSeptenary, fieldValueOctonary) {
        return componentInstanceQuinary.fieldOptionText(fieldValueSeptenary, fieldValueOctonary);
      };
    },
    deviceDataPointFieldLabel: function () {
      var selectedValueCandidate = {
        "ism/deviceInput": "inputDataPoint",
        "ism/deviceOutput": "outputDataPoint",
        "ism/realtimeAlarm": "alarmDataPoint",
        "ism/historyData": "historyDataPoint",
        "ism/historyAlarm": "historyAlarmDataPoint",
        "ism/deviceStatusInput": "statusDevice",
        "ism/staleDetector": "staleDataPoint",
        "ism/historyStats": "historyStatsDataPoint"
      }[this.nodeForm.type] || "targetDataPoint";
      return this.$t("FlowManager.".concat(selectedValueCandidate));
    },
    deviceDataPointHelp: function () {
      var selectedValueCaptured = {
        "ism/deviceInput": "inputDataPointHelp",
        "ism/deviceOutput": "outputDataPointHelp",
        "ism/realtimeAlarm": "alarmDataPointHelp",
        "ism/historyData": "historyDataPointHelp",
        "ism/historyAlarm": "historyAlarmDataPointHelp",
        "ism/deviceStatusInput": "statusDeviceHelp",
        "ism/staleDetector": "staleDataPointHelp",
        "ism/historyStats": "historyStatsDataPointHelp"
      }[this.nodeForm.type] || "targetDataPointHelp";
      return this.$t("FlowManager.".concat(selectedValueCaptured));
    },
    deviceDataPointPlaceholder: function () {
      var selectedValueCombined = {
        "ism/deviceInput": "selectInputDataPoint",
        "ism/deviceOutput": "selectOutputDataPoint",
        "ism/realtimeAlarm": "selectAlarmDataPoint",
        "ism/historyData": "selectHistoryDataPoint",
        "ism/historyAlarm": "selectHistoryAlarmDataPoint",
        "ism/deviceStatusInput": "selectStatusDevice",
        "ism/staleDetector": "selectStaleDataPoint",
        "ism/historyStats": "selectHistoryStatsDataPoint"
      }[this.nodeForm.type] || "selectTargetDataPoint";
      return this.$t("FlowManager.".concat(selectedValueCombined));
    },
    visibleNodeFields: function () {
      var componentInstanceSenary = this,
        derivedList = (this.nodeForm.fields || []).filter(function (entryItemOctonary) {
          return !entryItemOctonary.hide && componentInstanceSenary.isFieldVisible(entryItemOctonary) && (!componentInstanceSenary.isPrimaryRefField(entryItemOctonary) || "custom" === componentInstanceSenary.nodeRefMode);
        });
      return this.deviceDataBindingNode ? derivedList.filter(function (entryItemNonary) {
        return !["deviceUuid", "dataUuid", "dataUuids"].includes(entryItemNonary.name);
      }) : derivedList;
    },
    deviceDataPointDisplay: function () {
      var componentInstanceSeptenary = this;
      if (!this.deviceDataBindingNode) return "";
      var selectedValueCompact = this.nodeForm.additionalInfo || {},
        selectedValueComputed = selectedValueCompact.deviceDataBinding || selectedValueCompact.deviceOutputBinding || {},
        selectedValueContextual = Array.isArray(selectedValueComputed.dataPoints) ? selectedValueComputed.dataPoints : [];
      if (selectedValueComputed.deviceName && selectedValueContextual.length) return "".concat(selectedValueComputed.deviceName, " / ").concat(selectedValueContextual.map(function (entryItemDenary) {
        return componentInstanceSeptenary.dataPointName(entryItemDenary.dataName);
      }).filter(Boolean).join("、"));
      if (selectedValueComputed.deviceName && selectedValueComputed.dataName) return "".concat(selectedValueComputed.deviceName, " / ").concat(this.dataPointName(selectedValueComputed.dataName));
      var selectedValueCurrent = this.nodeForm.configuration || {};
      return this.deviceOnlyBindingNode && selectedValueCurrent.deviceUuid ? selectedValueComputed.deviceName || this.$t("FlowManager.selectedDevice") : selectedValueCurrent.deviceUuid && Array.isArray(selectedValueCurrent.dataUuids) && selectedValueCurrent.dataUuids.length ? this.$t("FlowManager.selectedDataPoints", {
        count: selectedValueCurrent.dataUuids.length
      }) : selectedValueCurrent.deviceUuid && selectedValueCurrent.dataUuid ? this.$t("FlowManager.selectedDataPoint") : "";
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
      var componentInstanceOctonary = this,
        resultRecord = {};
      this.components.forEach(function (entryItemAuxiliary) {
        var componentCategoryValue = componentInstanceOctonary.componentCategory(entryItemAuxiliary);
        resultRecord[componentCategoryValue] = (resultRecord[componentCategoryValue] || 0) + 1;
      });
      var itemListTertiary = ["ism", "endpoint", "common", "filter", "transform", "flow", "action", "external", "ai", "ci", "iot", "stats", "storage", "file", "knowledge", "other"];
      return Object.keys(resultRecord).sort(function (leftItem, leftItemSecondary) {
        var indexOfValue = itemListTertiary.indexOf(leftItem),
          indexOfValueSecondary = itemListTertiary.indexOf(leftItemSecondary);
        return (indexOfValue < 0 ? itemListTertiary.length : indexOfValue) - (indexOfValueSecondary < 0 ? itemListTertiary.length : indexOfValueSecondary);
      }).map(function (entryItemAlternate) {
        return {
          category: entryItemAlternate,
          count: resultRecord[entryItemAlternate]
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
      var componentInstanceNonary = this,
        normalizedTextSecondary = this.paletteSearch.trim().toLowerCase();
      return this.components.filter(function (entryItemBackup) {
        return !(!normalizedTextSecondary && componentInstanceNonary.componentCategory(entryItemBackup) !== componentInstanceNonary.activeCatalogCategory) && (!normalizedTextSecondary || "".concat(componentInstanceNonary.componentLabel(entryItemBackup), " ").concat(entryItemBackup.type, " ").concat(entryItemBackup.category, " ").concat(entryItemBackup.sourceCategory).toLowerCase().includes(normalizedTextSecondary));
      }).sort(function (leftItemTertiary, leftItemQuaternary) {
        return componentInstanceNonary.componentLabel(leftItemTertiary).localeCompare(componentInstanceNonary.componentLabel(leftItemQuaternary));
      });
    },
    edgeRelation: function () {
      return this.selectedEdge ? (this.selectedEdge.getData() || {}).relation || "Success" : "";
    },
    edgeRelations: function () {
      var componentInstanceDenary = this;
      if (!this.selectedEdge) return [];
      var getCellByIdValue = this.graph.getCellById(this.selectedEdge.getSourceCellId()),
        selectedValueDerived = getCellByIdValue && (getCellByIdValue.getData() || {});
      if (selectedValueDerived && "ec" === selectedValueDerived.componentKind) {
        var valueSet = new Set(this.graph.getEdges().filter(function (entryItemCached) {
            return entryItemCached !== componentInstanceDenary.selectedEdge && entryItemCached.getSourceCellId() === getCellByIdValue.id;
          }).map(function (entryItemCandidate) {
            return (entryItemCandidate.getData() || {}).routerId;
          }).filter(Boolean)),
          selectedValueDetailed = Array.isArray(selectedValueDerived.routers) ? selectedValueDerived.routers.map(function (entryItemCaptured) {
            return entryItemCaptured && entryItemCaptured.id;
          }).filter(function (entryItemCombined) {
            return entryItemCombined && !valueSet.has(entryItemCombined);
          }) : [];
        return this.edgeRelation && !selectedValueDetailed.includes(this.edgeRelation) && selectedValueDetailed.push(this.edgeRelation), selectedValueDetailed;
      }
      var selectedValueEffective = selectedValueDerived && selectedValueDerived.relationTypes,
        selectedValueExpanded = selectedValueEffective && selectedValueEffective.length ? toConsumableArray(selectedValueEffective) : ["Success", "Failure"];
      return this.edgeRelation && !selectedValueExpanded.includes(this.edgeRelation) && selectedValueExpanded.push(this.edgeRelation), selectedValueExpanded;
    },
    edgeRelationAllowCreate: function () {
      if (!this.selectedEdge || !this.graph) return false;
      var getCellByIdValueSecondary = this.graph.getCellById(this.selectedEdge.getSourceCellId()),
        selectedValueExtended = getCellByIdValueSecondary && (getCellByIdValueSecondary.getData() || {});
      return Boolean(selectedValueExtended && (selectedValueExtended.relationTypeAllowCreate || !Array.isArray(selectedValueExtended.relationTypes) || !selectedValueExtended.relationTypes.length));
    }
  },
  watch: {
    "$i18n.locale": function () {
      var componentInstanceAuxiliary = this;
      this.graph && this.graph.getEdges().forEach(function (entryItemCompact) {
        var selectedValueFallback = (entryItemCompact.getData() || {}).relation || "Success";
        componentInstanceAuxiliary.updateEdgeLabel(entryItemCompact, selectedValueFallback);
      });
    }
  },
  mounted: function () {
    var componentInstanceAlternate = this;
    return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
      var localValue;
      return regeneratorRuntime.a().wrap(function (prevValue) {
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
    getGraphSelectedCell: function (fieldValueNonary) {
      if (!this.graph || !this.graph.getSelectedCells) return null;
      var getSelectedCellsValue = this.graph.getSelectedCells();
      return toConsumableArray(getSelectedCellsValue).reverse().find(function (entryItemComputed) {
        return "node" === fieldValueNonary ? entryItemComputed && entryItemComputed.isNode && entryItemComputed.isNode() : entryItemComputed && entryItemComputed.isEdge && entryItemComputed.isEdge();
      }) || null;
    },
    handleFlowKeydown: function (eventTertiary) {
      if (this.editorVisible && "Delete" === eventTertiary.key && !(this.debugVisible || this.devicePointVisible || this.quickEditVisible || this.endpointRouterVisible)) {
        var targetValue = eventTertiary.target,
          selectedValueFiltered = targetValue && targetValue.tagName ? targetValue.tagName.toLowerCase() : "";
        ["input", "textarea", "select"].includes(selectedValueFiltered) || targetValue && targetValue.isContentEditable || (this.getGraphSelectedCell("node") || this.selectedNode ? (eventTertiary.preventDefault(), this.deleteSelected()) : (this.getGraphSelectedCell("edge") || this.selectedEdge) && (eventTertiary.preventDefault(), this.deleteSelectedEdge()));
      }
    },
    initGraph: function () {
      var componentInstanceBackup = this;
      this.graph = new entryValueSecondary.Graph({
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
            return new entryValueSecondary.Selection.Edge({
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
      this.graph.use(new entryValueSecondary.Edge({
        enabled: true,
        multiple: false,
        rubberband: false,
        movable: true,
        showNodeSelectionBox: true,
        showEdgeSelectionBox: true
      }));
      this.graph.on("cell:selected", function (cellValue) {
        var cellValueSecondary = cellValue.cell;
        cellValueSecondary && cellValueSecondary.isNode && cellValueSecondary.isNode() ? componentInstanceBackup.selectNode(cellValueSecondary) : cellValueSecondary && cellValueSecondary.isEdge && cellValueSecondary.isEdge() && (componentInstanceBackup.selectedNode = null, componentInstanceBackup.selectedEdge = cellValueSecondary, componentInstanceBackup.propertiesVisible = true, componentInstanceBackup.$nextTick(function () {
          return componentInstanceBackup.updateNodeActionPosition();
        }));
      });
      this.graph.on("cell:unselected", function (cellValueTertiary) {
        var cellValueQuaternary = cellValueTertiary.cell,
          selectedValueGrouped = cellValueQuaternary && componentInstanceBackup.selectedNode && cellValueQuaternary.id === componentInstanceBackup.selectedNode.id,
          selectedValueHandled = cellValueQuaternary && componentInstanceBackup.selectedEdge && cellValueQuaternary.id === componentInstanceBackup.selectedEdge.id;
        (selectedValueGrouped || selectedValueHandled) && componentInstanceBackup.clearGraphSelection(false);
      });
      this.graph.on("node:mousedown", function (nodeValue) {
        var nodeValueSecondary = nodeValue.node;
        componentInstanceBackup.graph.resetSelection && componentInstanceBackup.graph.resetSelection(nodeValueSecondary);
        componentInstanceBackup.selectedNode && componentInstanceBackup.selectedNode.id === nodeValueSecondary.id || componentInstanceBackup.selectNode(nodeValueSecondary);
      });
      this.graph.on("node:click", function (nodeValueTertiary) {
        var nodeValueQuaternary = nodeValueTertiary.node;
        componentInstanceBackup.selectedNode && componentInstanceBackup.selectedNode.id === nodeValueQuaternary.id || componentInstanceBackup.selectNode(nodeValueQuaternary);
      });
      this.graph.on("edge:click", function (edgeValue) {
        var edgeValueSecondary = edgeValue.edge;
        componentInstanceBackup.selectedNode = null;
        componentInstanceBackup.selectedEdge = edgeValueSecondary;
        componentInstanceBackup.propertiesVisible = true;
        componentInstanceBackup.$nextTick(function () {
          return componentInstanceBackup.updateNodeActionPosition();
        });
      });
      this.graph.on("blank:click", function () {
        return componentInstanceBackup.clearGraphSelection();
      });
      this.graph.on("node:moved", function () {
        return componentInstanceBackup.updateNodeActionPosition();
      });
      this.graph.on("node:change:position", function () {
        return componentInstanceBackup.updateNodeActionPosition();
      });
      this.graph.on("node:removed", function (nodeValueQuinary) {
        var nodeValueSenary = nodeValueQuinary.node;
        componentInstanceBackup.selectedNode && componentInstanceBackup.selectedNode.id === nodeValueSenary.id && componentInstanceBackup.clearGraphSelection();
      });
      this.graph.on("scale", function () {
        return componentInstanceBackup.updateNodeActionPosition();
      });
      this.graph.on("translate", function () {
        return componentInstanceBackup.updateNodeActionPosition();
      });
      this.graph.on("edge:connected", function (edgeValueTertiary) {
        var edgeValueQuaternary = edgeValueTertiary.edge,
          getCellByIdValueTertiary = componentInstanceBackup.graph.getCellById(edgeValueQuaternary.getSourceCellId()),
          selectedValueIncoming = getCellByIdValueTertiary && (getCellByIdValueTertiary.getData() || {});
        if (selectedValueIncoming && "ec" === selectedValueIncoming.componentKind) componentInstanceBackup.ensureEndpointEdgeRouter(edgeValueQuaternary);else {
          var selectedValueIndexed = selectedValueIncoming && selectedValueIncoming.relationTypes;
          componentInstanceBackup.updateEdgeLabel(edgeValueQuaternary, selectedValueIndexed && selectedValueIndexed.length ? selectedValueIndexed[0] : "Success");
        }
      });
    },
    loadComponents: function () {
      var componentInstanceCached = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary() {
        var currentValueSecondary;
        return regeneratorRuntime.a().wrap(function (iteratorState) {
          for (;;) switch (iteratorState.prev = iteratorState.next) {
            case 0:
              return iteratorState.prev = 0, iteratorState.next = 3, flowApi.flowComponents();
            case 3:
              currentValueSecondary = iteratorState.sent;
              componentInstanceCached.components = Array.isArray(currentValueSecondary && currentValueSecondary.data && currentValueSecondary.data.data) ? currentValueSecondary.data.data : [];
              componentInstanceCached.catalogCategories.some(function (entryItemContextual) {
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
    refresh: function () {
      var componentInstanceCandidate = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueTertiary() {
        var currentValueTertiary;
        return regeneratorRuntime.a().wrap(function (iteratorStateSecondary) {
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
    showEditor: function (fieldValueDenary) {
      var componentInstanceCaptured = this;
      this.editorVisible = true;
      this.$nextTick(function () {
        componentInstanceCaptured.graph || componentInstanceCaptured.initGraph();
        fieldValueDenary();
        componentInstanceCaptured.resizeGraph();
      });
    },
    resizeGraph: function () {
      var componentInstanceCombined = this;
      this.$nextTick(function () {
        componentInstanceCombined.graph && componentInstanceCombined.$refs.graph && (componentInstanceCombined.graph.resize(componentInstanceCombined.$refs.graph.clientWidth, componentInstanceCombined.$refs.graph.clientHeight), componentInstanceCombined.updateNodeActionPosition());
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
    selectCategory: function (fieldValueAuxiliary) {
      this.selectedCategory = fieldValueAuxiliary;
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
      var componentInstanceCompact = this;
      this.showEditor(function () {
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
    openFlow: function (flowUuidValue) {
      if (this.standaloneDesigner) return this.loadFlow(flowUuidValue);
      this.openDesigner(flowUuidValue.FlowUuid);
    },
    loadFlow: function (flowUuidValueSecondary) {
      var componentInstanceComputed = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuaternary() {
        var currentValueQuaternary;
        return regeneratorRuntime.a().wrap(function (iteratorStateTertiary) {
          for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
            case 0:
              return iteratorStateTertiary.next = 2, flowApi.flowGet(flowUuidValueSecondary.FlowUuid);
            case 2:
              currentValueQuaternary = iteratorStateTertiary.sent;
              componentInstanceComputed.showEditor(function () {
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
    openDesigner: function (fieldValueAlternate) {
      var resolveValueQuinary = this.$router.resolve({
        name: "FlowDesigner",
        params: {
          flowUuid: fieldValueAlternate || "new"
        }
      });
      window.open(resolveValueQuinary.href, "_blank") || (window.location.href = resolveValueQuinary.href);
    },
    openHelp: function () {
      var selectedValueJoined = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
        resolveValueSenary = this.$router.resolve({
          name: "FlowDesignerHelp",
          query: selectedValueJoined ? {
            component: selectedValueJoined
          } : {}
        });
      window.open(resolveValueSenary.href, "_blank") || (window.location.href = resolveValueSenary.href);
    },
    openDebug: function () {
      var componentInstanceContextual = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSeptenary() {
        return regeneratorRuntime.a().wrap(function (iteratorStateQuaternary) {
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
      var componentInstanceCurrent = this,
        selectedValueKeyed = deviceUuidValue && (deviceUuidValue.DeviceUuid || deviceUuidValue.deviceUuid),
        selectedValueLinked = deviceUuidValue && (deviceUuidValue.Data || deviceUuidValue.data);
      if (selectedValueKeyed && Array.isArray(selectedValueLinked) && this.debugInputs.length) {
        var formatDateTimeValue = this.formatDateTime(new Date());
        this.debugInputs = this.debugInputs.map(function (entryItemCurrent) {
          if (entryItemCurrent.deviceUuid !== selectedValueKeyed) return entryItemCurrent;
          var findValue = selectedValueLinked.find(function (entryItemDerived) {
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
    handleDebugRealtimeAlarm: function (deviceUuidValueSecondary) {
      var componentInstanceDerived = this,
        selectedValueMapped = deviceUuidValueSecondary && (deviceUuidValueSecondary.DeviceUuid || deviceUuidValueSecondary.deviceUuid),
        selectedValueMerged = deviceUuidValueSecondary && (deviceUuidValueSecondary.ModelDataUuid || deviceUuidValueSecondary.modelDataUuid || deviceUuidValueSecondary.DataUuid || deviceUuidValueSecondary.dataUuid);
      selectedValueMapped && selectedValueMerged && this.debugInputs.length && (this.debugInputs = this.debugInputs.map(function (entryItemDetailed) {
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
    alarmDebugPayload: function (fieldValueBackup, dataUuidValue, fieldValueCached) {
      var handleAction = function (fieldValueCandidate, fieldValueCaptured) {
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
    debugInputBindings: function () {
      var componentInstanceDetailed = this;
      if (!this.graph) return [];
      var itemListQuaternary = [];
      return this.graph.getNodes().forEach(function (entryItemEffective) {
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
            dataName: (selectedValuePreferred.dataPoints || []).map(function (entryItemExpanded) {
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
        }) : ["ism/deviceInput", "ism/realtimeAlarm", "ism/staleDetector"].includes(selectedValueNormalized.type) && selectedValueOutgoing.filter(Boolean).forEach(function (entryItemExtended) {
          var selectedValuePrepared = (selectedValuePreferred.dataPoints || []).find(function (entryItemFallback) {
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
      }), itemListQuaternary.filter(function (entryItemFiltered) {
        return entryItemFiltered.deviceUuid && entryItemFiltered.dataUuid;
      });
    },
    refreshDebugInputs: function () {
      var componentInstanceEffective = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueOctonary() {
        var currentValueQuinary, currentValueSenary, currentValueSeptenary, currentValueOctonary, currentValueNonary, currentValueDenary, currentValueAuxiliary, currentValueAlternate, currentValueBackup, currentValueCached, currentValueCandidate, currentValueCaptured, currentValueCombined;
        return regeneratorRuntime.a().wrap(function (iteratorStateQuinary) {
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
              return currentValueSeptenary = {}, currentValueOctonary = currentValueQuinary.filter(function (entryItemGrouped) {
                return ["device", "alarm"].includes(entryItemGrouped.sourceType);
              }), iteratorStateQuinary.next = 17, Promise.all(toConsumableArray(new Set(currentValueOctonary.map(function (entryItemHandled) {
                return entryItemHandled.deviceUuid;
              }))).map(function () {
                var resolvedValue = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueNonary(fieldValueCombined) {
                  var currentValueCompact, currentValueComputed, currentValueContextual, currentValueCurrent, currentValueDerived;
                  return regeneratorRuntime.a().wrap(function (iteratorStateSenary) {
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
                return function (fieldValueCompact) {
                  return resolvedValue.apply(this, arguments);
                };
              }()));
            case 17:
              if (currentValueNonary = currentValueQuinary.filter(function (entryItemIncoming) {
                return "alarm" === entryItemIncoming.sourceType;
              }), currentValueDenary = [], currentValueAuxiliary = "", !currentValueNonary.length) {
                iteratorStateQuinary.next = 32;
                break;
              }
              return iteratorStateQuinary.prev = 21, iteratorStateQuinary.next = 24, alarmApi.getCurrentAlarmList({
                deviceList: toConsumableArray(new Set(currentValueNonary.map(function (entryItemIndexed) {
                  return entryItemIndexed.deviceUuid;
                }))),
                dataList: toConsumableArray(new Set(currentValueNonary.map(function (entryItemJoined) {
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
              componentInstanceEffective.debugInputs = currentValueQuinary.map(function (entryItemKeyed) {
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
                  selectedValueResolved = selectedValueReceived.data.find(function (entryItemLinked) {
                    return entryItemLinked.mduid === entryItemKeyed.dataUuid || entryItemLinked.uuid === entryItemKeyed.dataUuid || entryItemLinked.ModelDataUuid === entryItemKeyed.dataUuid;
                  }) || null,
                  selectedValueSelected = selectedValueResolved && Object.prototype.hasOwnProperty.call(selectedValueResolved, "value") ? selectedValueResolved.value : selectedValueResolved && selectedValueResolved.Value,
                  selectedValueShared = "alarm" === entryItemKeyed.sourceType && currentValueDenary.find(function (entryItemLocal) {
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
              currentValueCached = componentInstanceEffective.debugInputs.find(function (entryItemMapped) {
                return entryItemMapped.key === currentValueSenary && entryItemMapped.available;
              });
              currentValueCandidate = componentInstanceEffective.debugInputs.find(function (entryItemMerged) {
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
              componentInstanceEffective.debugInputs = currentValueQuinary.map(function (entryItemNested) {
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
    normalizeRealtimeValue: function (trimValue) {
      if ("string" != typeof trimValue) return trimValue;
      var normalizedTextTertiary = trimValue.trim();
      return "true" === normalizedTextTertiary || "false" !== normalizedTextTertiary && (/^-?\d+$/.test(normalizedTextTertiary) ? Number.parseInt(normalizedTextTertiary, 10) : /^-?(?:\d+\.\d*|\d*\.\d+)(?:e[+-]?\d+)?$/i.test(normalizedTextTertiary) ? Number.parseFloat(normalizedTextTertiary) : trimValue);
    },
    debugInputLabel: function (deviceNameValue) {
      var derivedListSecondary = "".concat(deviceNameValue.deviceName || deviceNameValue.deviceUuid, " / ").concat(deviceNameValue.dataName || deviceNameValue.dataUuid),
        selectedValueUpdated = {
          alarm: "realtimeAlarmSource",
          historyData: "historyDataSource",
          historyAlarm: "historyAlarmSource",
          historyStats: "historyStatsSource",
          status: "deviceStatusSource",
          stale: "staleSource"
        }[deviceNameValue.sourceType] || "deviceDataSource",
        $tValue = this.$t("FlowManager.".concat(selectedValueUpdated));
      return deviceNameValue.available ? "[".concat($tValue, "] ").concat(derivedListSecondary, " = ").concat(this.displayRealtimeValue(deviceNameValue)).concat(deviceNameValue.unit ? " ".concat(deviceNameValue.unit) : "") : "[".concat($tValue, "] ").concat(derivedListSecondary, " (").concat(deviceNameValue.error || this.$t("FlowManager.realtimeUnavailable"), ")");
    },
    displayRealtimeValue: function (selectedRecord) {
      return selectedRecord && selectedRecord.available ? null === selectedRecord.value ? "null" : "object" === typeofValue(selectedRecord.value) ? this.formatDebugValue(selectedRecord.value) : String(selectedRecord.value) : "-";
    },
    debugInputValueLabel: function (sourceTypeValue) {
      return this.$t(["historyData", "historyAlarm", "historyStats"].includes(sourceTypeValue && sourceTypeValue.sourceType) ? "FlowManager.realtimeInput" : "FlowManager.currentValue");
    },
    realtimeDebugRequest: function () {
      var currentValueDetailed = arguments,
        componentInstanceExpanded = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueDenary() {
        var currentValueEffective, currentValueExpanded, currentValueExtended, currentValueFallback, currentValueFiltered, currentValueGrouped;
        return regeneratorRuntime.a().wrap(function (iteratorStateSeptenary) {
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
    aggregateDebugRequests: function (traceIdValue) {
      var selectedValueValidated = this.graph && this.graph.getNodes().some(function (entryItemNormalized) {
          return "ism/dataAggregate" === (entryItemNormalized.getData() || {}).type;
        }),
        debugSelectedInputValueTertiary = this.debugSelectedInput;
      if (!selectedValueValidated || !debugSelectedInputValueTertiary || !["device", "alarm"].includes(debugSelectedInputValueTertiary.sourceType)) return [];
      var derivedListTertiary = this.debugInputs.filter(function (entryItemOrdered) {
        return entryItemOrdered.nodeId === debugSelectedInputValueTertiary.nodeId && entryItemOrdered.sourceType === debugSelectedInputValueTertiary.sourceType && entryItemOrdered.available;
      });
      return derivedListTertiary.length < 2 ? [] : derivedListTertiary.map(function (entryItemOutgoing) {
        var msgTypeRecord = {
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
    runDebug: function () {
      var componentInstanceExtended = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAuxiliary() {
        var currentValueHandled, currentValueIncoming, currentValueIndexed, currentValueJoined, currentValueKeyed, currentValueLinked, currentValueLocal;
        return regeneratorRuntime.a().wrap(function (iteratorStateOctonary) {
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
              currentValueJoined.code === 0 ? (currentValueLinked = componentInstanceExtended.debugEvents.slice().reverse().find(function (entryItemPending) {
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
    parseDebugPayload: function (fieldValueComputed) {
      if (null == fieldValueComputed || "" === fieldValueComputed) return null == fieldValueComputed ? null : fieldValueComputed;
      if ("string" != typeof fieldValueComputed) return fieldValueComputed;
      try {
        return JSON.parse(fieldValueComputed);
      } catch (currentValueMapped) {
        return fieldValueComputed;
      }
    },
    formatDebugPayload: function (fieldValueContextual) {
      return null == fieldValueContextual || "" === fieldValueContextual ? this.$t("FlowManager.noData") : this.formatDebugValue(this.parseDebugPayload(fieldValueContextual));
    },
    formatDebugValue: function (fieldValueCurrent) {
      try {
        return JSON.stringify(fieldValueCurrent, null, 2);
      } catch (currentValueMerged) {
        return String(null == fieldValueCurrent ? "" : fieldValueCurrent);
      }
    },
    debugNodeData: function (fieldValueDerived) {
      var selectedValueWorking = this.graph && this.graph.getCellById(fieldValueDerived);
      return selectedValueWorking && selectedValueWorking.isNode && selectedValueWorking.isNode() && selectedValueWorking.getData() || {};
    },
    debugNodeName: function (fieldValueDetailed) {
      return this.debugNodeData(fieldValueDetailed).name || fieldValueDetailed || this.$t("FlowManager.unknownNode");
    },
    debugNodeType: function (fieldValueEffective) {
      return this.debugNodeData(fieldValueEffective).type || "";
    },
    debugDuration: function (inputValue) {
      return inputValue.input && inputValue.output && inputValue.input.timestamp && inputValue.output.timestamp ? Math.max(0, inputValue.output.timestamp - inputValue.input.timestamp) : null;
    },
    debugTraceIcon: function (errorValue) {
      return errorValue.error ? "close-circle" : errorValue.output ? "check-circle" : "loading";
    },
    debugTraceClass: function (errorValueSecondary) {
      return errorValueSecondary.error ? "debug-trace-error" : errorValueSecondary.output ? "debug-trace-success" : "debug-trace-running";
    },
    debugRelationColor: function (fieldValueExpanded, fieldValueExtended) {
      return fieldValueExtended || ["Failure", "False"].includes(fieldValueExpanded) ? "red" : ["Success", "True"].includes(fieldValueExpanded) ? "green" : "blue";
    },
    buildDebugPlaybackSteps: function () {
      var componentInstanceFallback = this;
      if (!this.graph) return [];
      var itemListQuinary = [];
      return this.debugTraceGroups.forEach(function (entryItemPreferred) {
        var selectedValueSecondaryEntry = entryItemPreferred.relation || "",
          nodeIdRecord = {
            nodeId: entryItemPreferred.nodeId,
            relation: selectedValueSecondaryEntry,
            error: entryItemPreferred.error || ""
          };
        if (itemListQuinary.push(extendsHelper(extendsHelper({}, nodeIdRecord), {}, {
          type: "node"
        })), selectedValueSecondaryEntry) {
          var derivedListQuaternary = componentInstanceFallback.graph.getEdges().filter(function (entryItemPrepared) {
            return entryItemPrepared.getSourceCellId() === entryItemPreferred.nodeId && ((entryItemPrepared.getData() || {}).relation || "Success") === selectedValueSecondaryEntry;
          }).map(function (entryItemPrimary) {
            return entryItemPrimary.id;
          });
          derivedListQuaternary.length && itemListQuinary.push(extendsHelper(extendsHelper({}, nodeIdRecord), {}, {
            type: "route",
            edgeIds: derivedListQuaternary
          }));
        }
      }), itemListQuinary;
    },
    debugPlaybackColor: function (errorValueTertiary) {
      return errorValueTertiary ? errorValueTertiary.error || "Failure" === errorValueTertiary.relation ? "#f5222d" : "Pending" === errorValueTertiary.relation ? "#d48806" : ["Success", "True"].includes(errorValueTertiary.relation) ? "#52c41a" : "#1677ff" : "#1677ff";
    },
    debugCellView: function (fieldValueFallback) {
      return this.graph && fieldValueFallback && this.graph.findViewByCell ? this.graph.findViewByCell(fieldValueFallback) : null;
    },
    clearDebugPlaybackClasses: function () {
      var componentInstanceFiltered = this;
      this.graph && (this.graph.getNodes().forEach(function (entryItemQueued) {
        var debugCellViewValue = componentInstanceFiltered.debugCellView(entryItemQueued);
        debugCellViewValue && debugCellViewValue.removeClass(["flow-debug-node-current", "flow-debug-node-waiting", "flow-debug-node-error", "flow-debug-playback-paused"]);
      }), this.graph.getEdges().forEach(function (entryItemReceived) {
        var debugCellViewValueSecondary = componentInstanceFiltered.debugCellView(entryItemReceived);
        debugCellViewValueSecondary && debugCellViewValueSecondary.removeClass(["flow-debug-edge-current", "flow-debug-playback-paused"]);
      }));
    },
    resetDebugPlaybackVisuals: function () {
      var componentInstanceGrouped = this;
      this.graph && (this.clearDebugPlaybackClasses(), this.graph.getNodes().forEach(function (entryItemResolved) {
        var selectedValueSecondaryRecord = entryItemResolved.getData() || {},
          selectedValueSecondaryValue = componentInstanceGrouped.components.find(function (entryItemSelected) {
            return entryItemSelected.type === selectedValueSecondaryRecord.type;
          }) || {},
          nodeColorValue = componentInstanceGrouped.nodeColor(componentInstanceGrouped.componentCategory(selectedValueSecondaryValue), selectedValueSecondaryRecord.type);
        entryItemResolved.attr("body/stroke", nodeColorValue.stroke);
        entryItemResolved.attr("body/strokeWidth", 1);
      }), this.graph.getEdges().forEach(function (entryItemShared) {
        entryItemShared.attr("line/stroke", "#909090");
        entryItemShared.attr("line/strokeWidth", 2);
        entryItemShared.attr("line/strokeDasharray", "");
        entryItemShared.attr("line/targetMarker/fill", "#909090");
        entryItemShared.attr("line/targetMarker/stroke", "#909090");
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
      var componentInstanceHandled = this;
      if (this.stopDebugPlaybackTimer(), "playing" === this.debugPlaybackState) {
        this.debugPlaybackIndex >= 0 && this.settleDebugPlaybackStep(this.debugPlaybackSteps[this.debugPlaybackIndex]);
        var combinedText = this.debugPlaybackIndex + 1;
        combinedText >= this.debugPlaybackSteps.length ? this.debugPlaybackState = "completed" : (this.debugPlaybackIndex = combinedText, this.applyDebugPlaybackStep(this.debugPlaybackSteps[combinedText]), this.debugPlaybackTimer = window.setTimeout(function () {
          return componentInstanceHandled.playNextDebugStep();
        }, 850));
      }
    },
    applyDebugPlaybackStep: function (recordItemTertiary) {
      var componentInstanceIncoming = this;
      if (this.graph && recordItemTertiary) {
        var debugPlaybackColorValue = this.debugPlaybackColor(recordItemTertiary),
          getCellByIdValueQuaternary = this.graph.getCellById(recordItemTertiary.nodeId);
        if (getCellByIdValueQuaternary && getCellByIdValueQuaternary.isNode && getCellByIdValueQuaternary.isNode()) {
          getCellByIdValueQuaternary.attr("body/stroke", debugPlaybackColorValue);
          getCellByIdValueQuaternary.attr("body/strokeWidth", 4);
          var debugCellViewValueTertiary = this.debugCellView(getCellByIdValueQuaternary);
          debugCellViewValueTertiary && (debugCellViewValueTertiary.addClass("flow-debug-node-current"), "Pending" === recordItemTertiary.relation && debugCellViewValueTertiary.addClass("flow-debug-node-waiting"), (recordItemTertiary.error || "Failure" === recordItemTertiary.relation) && debugCellViewValueTertiary.addClass("flow-debug-node-error"));
        }
        "route" === recordItemTertiary.type && (this.debugPlaybackActiveEdges = recordItemTertiary.edgeIds || [], this.debugPlaybackActiveEdges.forEach(function (entryItemSource) {
          var getCellByIdValueQuinary = componentInstanceIncoming.graph.getCellById(entryItemSource);
          if (getCellByIdValueQuinary && getCellByIdValueQuinary.isEdge && getCellByIdValueQuinary.isEdge()) {
            getCellByIdValueQuinary.attr("line/stroke", debugPlaybackColorValue);
            getCellByIdValueQuinary.attr("line/strokeWidth", 3);
            getCellByIdValueQuinary.attr("line/strokeDasharray", "9 7");
            getCellByIdValueQuinary.attr("line/targetMarker/fill", debugPlaybackColorValue);
            getCellByIdValueQuinary.attr("line/targetMarker/stroke", debugPlaybackColorValue);
            var debugCellViewValueQuaternary = componentInstanceIncoming.debugCellView(getCellByIdValueQuinary);
            debugCellViewValueQuaternary && debugCellViewValueQuaternary.addClass("flow-debug-edge-current");
          }
        }));
      }
    },
    settleDebugPlaybackStep: function (nodeIdValue) {
      var componentInstanceIndexed = this;
      if (this.graph && nodeIdValue) {
        var debugPlaybackColorValueSecondary = this.debugPlaybackColor(nodeIdValue),
          getCellByIdValueSenary = this.graph.getCellById(nodeIdValue.nodeId);
        if (getCellByIdValueSenary && getCellByIdValueSenary.isNode && getCellByIdValueSenary.isNode()) {
          getCellByIdValueSenary.attr("body/stroke", debugPlaybackColorValueSecondary);
          getCellByIdValueSenary.attr("body/strokeWidth", 3);
          var debugCellViewValueQuinary = this.debugCellView(getCellByIdValueSenary);
          debugCellViewValueQuinary && debugCellViewValueQuinary.removeClass(["flow-debug-node-current", "flow-debug-node-waiting", "flow-debug-node-error"]);
        }
        (nodeIdValue.edgeIds || []).forEach(function (entryItemStaged) {
          var getCellByIdValueSeptenary = componentInstanceIndexed.graph.getCellById(entryItemStaged);
          if (getCellByIdValueSeptenary && getCellByIdValueSeptenary.isEdge && getCellByIdValueSeptenary.isEdge()) {
            getCellByIdValueSeptenary.attr("line/stroke", debugPlaybackColorValueSecondary);
            getCellByIdValueSeptenary.attr("line/strokeWidth", 3);
            getCellByIdValueSeptenary.attr("line/strokeDasharray", "");
            var debugCellViewValueSenary = componentInstanceIndexed.debugCellView(getCellByIdValueSeptenary);
            debugCellViewValueSenary && debugCellViewValueSenary.removeClass(["flow-debug-edge-current", "flow-debug-playback-paused"]);
          }
        });
        this.debugPlaybackActiveEdges = [];
      }
    },
    setDebugPlaybackPaused: function (fieldValueFiltered) {
      var componentInstanceJoined = this,
        memberValueSecondary = this.debugPlaybackSteps[this.debugPlaybackIndex];
      if (memberValueSecondary && this.graph) {
        var getCellByIdValueOctonary = this.graph.getCellById(memberValueSecondary.nodeId),
          selectedValueSecondaryResult = getCellByIdValueOctonary && this.debugCellView(getCellByIdValueOctonary);
        selectedValueSecondaryResult && (fieldValueFiltered ? selectedValueSecondaryResult.addClass("flow-debug-playback-paused") : selectedValueSecondaryResult.removeClass("flow-debug-playback-paused"));
        this.debugPlaybackActiveEdges.forEach(function (entryItemTarget) {
          var getCellByIdValueNonary = componentInstanceJoined.graph.getCellById(entryItemTarget);
          if (getCellByIdValueNonary) {
            var debugCellViewValueSeptenary = componentInstanceJoined.debugCellView(getCellByIdValueNonary);
            debugCellViewValueSeptenary && (fieldValueFiltered ? debugCellViewValueSeptenary.addClass("flow-debug-playback-paused") : debugCellViewValueSeptenary.removeClass("flow-debug-playback-paused"));
          }
        });
      }
    },
    toggleDebugPlayback: function () {
      var componentInstanceKeyed = this;
      if ("playing" === this.debugPlaybackState) return this.debugPlaybackState = "paused", this.stopDebugPlaybackTimer(), void this.setDebugPlaybackPaused(true);
      "paused" === this.debugPlaybackState && (this.debugPlaybackState = "playing", this.setDebugPlaybackPaused(false), this.debugPlaybackTimer = window.setTimeout(function () {
        return componentInstanceKeyed.playNextDebugStep();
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
    openQuickEdit: function (flowUuidValueTertiary) {
      var componentInstanceLinked = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAlternate() {
        var currentValueNested;
        return regeneratorRuntime.a().wrap(function (iteratorStateNonary) {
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
    saveQuickEdit: function () {
      var componentInstanceLocal = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueBackup() {
        var currentValueNormalized;
        return regeneratorRuntime.a().wrap(function (iteratorStateDenary) {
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
    ports: function () {
      var selectedValueSecondaryItem = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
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
        items: [].concat(toConsumableArray(selectedValueSecondaryItem.notInput || "ec" === selectedValueSecondaryItem.componentKind ? [] : [{
          id: "in",
          group: "in"
        }]), toConsumableArray(selectedValueSecondaryItem.notOutput ? [] : [{
          id: "out",
          group: "out"
        }]))
      };
    },
    addCondition: function () {
      var selectedValueSecondaryCandidate = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 260,
        selectedValueSecondaryContext = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 220;
      return this.addNode("exprFilter", this.$t("FlowManager.conditionName"), {
        expr: "msg.value > 80"
      }, selectedValueSecondaryCandidate, selectedValueSecondaryContext);
    },
    addInput: function () {
      var selectedValueSecondaryReference = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 180,
        selectedValueSecondarySummary = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 220;
      return this.addNode("ism/deviceInput", this.$t("FlowManager.inputName"), {
        deviceUuid: "",
        dataUuids: []
      }, selectedValueSecondaryReference, selectedValueSecondarySummary);
    },
    addOutput: function () {
      var selectedValueSecondaryDetail = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 520,
        selectedValueSecondaryPayload = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 220;
      return this.addNode("ism/deviceOutput", this.$t("FlowManager.outputName"), {
        deviceUuid: "",
        dataUuid: "",
        value: "${msg.value}"
      }, selectedValueSecondaryDetail, selectedValueSecondaryPayload);
    },
    loadDemo: function () {
      var componentInstanceMapped = this,
        handleActionSecondary = function () {
          componentInstanceMapped.graph.clearCells();
          var addConditionValue = componentInstanceMapped.addCondition(180, 180),
            selectedValueSecondaryResponse = componentInstanceMapped.components.find(function (entryItemTemporary) {
              return "metadataTransform" === entryItemTemporary.type;
            }) || {},
            selectedValueSecondaryRequest = componentInstanceMapped.components.find(function (entryItemUpdated) {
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
    addDemoEdge: function (recordItemQuaternary, recordItemQuinary, fieldValueGrouped) {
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
    addCatalogNode: function (recordItemSenary) {
      var componentInstanceMerged = this,
        resultRecordSecondary = {};
      return (recordItemSenary.fields || []).forEach(function (entryItemValidated) {
        componentInstanceMerged.hasOfficialDefault(entryItemValidated.defaultValue) && (resultRecordSecondary[entryItemValidated.name] = componentInstanceMerged.cloneFieldValue(entryItemValidated.defaultValue));
      }), this.addNode(recordItemSenary.type, this.componentLabel(recordItemSenary), resultRecordSecondary, 220 + 80 * Math.random(), 160 + 100 * Math.random(), null, recordItemSenary);
    },
    startComponentDrag: function (recordItemSeptenary, eventQuaternary) {
      if (recordItemSeptenary.unsafe) return eventQuaternary.preventDefault();
      this.draggingComponent = recordItemSeptenary;
      eventQuaternary.dataTransfer.effectAllowed = "copy";
      eventQuaternary.dataTransfer.setData("text/plain", recordItemSeptenary.type);
    },
    dropComponent: function (eventQuinary) {
      var componentInstanceNested = this,
        getDataValue = eventQuinary.dataTransfer.getData("text/plain"),
        selectedValueSecondaryOption = this.draggingComponent || this.components.find(function (entryItemWorking) {
          return entryItemWorking.type === getDataValue;
        });
      if (this.draggingComponent = null, selectedValueSecondaryOption && !selectedValueSecondaryOption.unsafe && this.graph) {
        var clientToLocalValue = this.graph.clientToLocal(eventQuinary.clientX, eventQuinary.clientY),
          resultRecordTertiary = {};
        (selectedValueSecondaryOption.fields || []).forEach(function (entryItemSecondaryEntry) {
          componentInstanceNested.hasOfficialDefault(entryItemSecondaryEntry.defaultValue) && (resultRecordTertiary[entryItemSecondaryEntry.name] = componentInstanceNested.cloneFieldValue(entryItemSecondaryEntry.defaultValue));
        });
        this.addNode(selectedValueSecondaryOption.type, this.componentLabel(selectedValueSecondaryOption), resultRecordTertiary, clientToLocalValue.x - 85, clientToLocalValue.y - 27, null, selectedValueSecondaryOption);
      }
    },
    addNode: function (fieldValueHandled, fieldValueIncoming, fieldValueIndexed, fieldValueJoined, fieldValueKeyed, fieldValueLinked, relationTypesValue, fieldValueLocal) {
      relationTypesValue = relationTypesValue || this.components.find(function (entryItemSecondaryRecord) {
        return entryItemSecondaryRecord.type === fieldValueHandled;
      }) || {};
      fieldValueIndexed = this.normalizeDataPointConfiguration(fieldValueHandled, fieldValueIndexed);
      var resolveNodeRelationTypesValue = this.resolveNodeRelationTypes(fieldValueHandled, fieldValueIndexed, relationTypesValue.relationTypes, relationTypesValue.relationTypeDynamics),
        nodeColorValueSecondary = this.nodeColor(this.componentCategory(relationTypesValue), fieldValueHandled);
      return this.graph.addNode({
        id: fieldValueLinked,
        x: fieldValueJoined,
        y: fieldValueKeyed,
        width: 184,
        height: 62,
        shape: "rect",
        ports: this.ports(relationTypesValue),
        attrs: {
          body: {
            fill: nodeColorValueSecondary.fill,
            stroke: nodeColorValueSecondary.stroke,
            strokeWidth: 1.5,
            rx: 10,
            ry: 10
          },
          label: {
            text: fieldValueIncoming,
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
          type: fieldValueHandled,
          name: fieldValueIncoming,
          configuration: fieldValueIndexed,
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
          additionalInfo: fieldValueLocal || {}
        }
      });
    },
    selectNode: function (getDataValueSecondary) {
      var componentInstanceNormalized = this;
      this.selectedNode = getDataValueSecondary;
      this.selectedEdge = null;
      var getDataValueTertiary = getDataValueSecondary.getData(),
        computedValueQuaternary = extendsHelper({}, getDataValueTertiary.configuration || {});
      (getDataValueTertiary.fields || []).forEach(function (entryItemSecondaryValue) {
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
      this.$nextTick(function () {
        return componentInstanceNormalized.updateNodeActionPosition();
      });
    },
    updateNodeActionPosition: function () {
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
    editSelectedNode: function () {
      this.selectedNode && (this.propertiesVisible = true, this.selectNode(this.selectedNode), this.resizeGraph());
    },
    runSelectedNode: function (fieldValueMapped) {
      var componentInstanceOrdered = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCached() {
        var currentValueOrdered, currentValueOutgoing, currentValuePending, currentValuePreferred;
        return regeneratorRuntime.a().wrap(function (iteratorStateAuxiliary) {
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
    resolveNodeRelationTypes: function (fieldValueMerged, casesValue, fieldValueNested, fieldValueNormalized) {
      var derivedListQuinary = (Array.isArray(fieldValueNested) ? fieldValueNested : []).map(function (entryItemSecondaryResult) {
        return "object" === typeofValue(entryItemSecondaryResult) ? entryItemSecondaryResult.value : entryItemSecondaryResult;
      }).filter(Boolean);
      if (!fieldValueNormalized || !["switch", "inclusive"].includes(fieldValueMerged)) return toConsumableArray(new Set(derivedListQuinary));
      var derivedListSenary = (Array.isArray(casesValue && casesValue.cases) ? casesValue.cases : []).map(function (entryItemSecondaryItem) {
        return entryItemSecondaryItem && null != entryItemSecondaryItem.then ? String(entryItemSecondaryItem.then).trim() : "";
      }).filter(Boolean);
      return toConsumableArray(new Set([].concat(toConsumableArray(derivedListSenary), ["Default", "Failure"])));
    },
    isMultiDataPointType: function (fieldValueOrdered) {
      return ["ism/deviceInput", "ism/realtimeAlarm", "ism/historyData", "ism/historyAlarm", "ism/staleDetector", "ism/historyStats"].includes(fieldValueOrdered);
    },
    dataPointName: function (fieldValueOutgoing) {
      return fieldValueOutgoing && this.$te && this.$te(fieldValueOutgoing) ? this.$t(fieldValueOutgoing) : fieldValueOutgoing || "";
    },
    normalizeDataPointConfiguration: function (fieldValuePending, fieldValuePreferred) {
      var computedValueSenary = extendsHelper({}, fieldValuePreferred || {});
      if (!this.isMultiDataPointType(fieldValuePending)) return computedValueSenary;
      var selectedValueSecondaryState = Array.isArray(computedValueSenary.dataUuids) ? computedValueSenary.dataUuids : computedValueSenary.dataUuid ? [computedValueSenary.dataUuid] : [];
      return computedValueSenary.dataUuids = toConsumableArray(new Set(selectedValueSecondaryState.filter(Boolean))), delete computedValueSenary.dataUuid, computedValueSenary;
    },
    openDevicePointSelector: function () {
      var componentInstanceOutgoing = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCandidate() {
        var currentValuePrepared, currentValuePrimary, currentValueQueued, currentValueReceived;
        return regeneratorRuntime.a().wrap(function (iteratorStateAlternate) {
          for (;;) switch (iteratorStateAlternate.prev = iteratorStateAlternate.next) {
            case 0:
              if (currentValuePrepared = componentInstanceOutgoing.nodeForm.configuration || {}, currentValuePrimary = componentInstanceOutgoing.nodeForm.additionalInfo || {}, currentValueQueued = currentValuePrimary.deviceDataBinding || currentValuePrimary.deviceOutputBinding || {}, currentValueReceived = Array.isArray(currentValuePrepared.dataUuids) ? currentValuePrepared.dataUuids : currentValuePrepared.dataUuid ? [currentValuePrepared.dataUuid] : [], componentInstanceOutgoing.devicePointForm = {
                deviceUuid: currentValuePrepared.deviceUuid || "",
                dataUuid: componentInstanceOutgoing.deviceDataMultiSelect ? "" : currentValueReceived[0] || "",
                dataUuids: componentInstanceOutgoing.deviceDataMultiSelect ? toConsumableArray(currentValueReceived) : [],
                deviceName: currentValueQueued.deviceName || "",
                dataName: currentValueQueued.dataName || "",
                unit: currentValueQueued.unit || "",
                dataPoints: Array.isArray(currentValueQueued.dataPoints) ? toConsumableArray(currentValueQueued.dataPoints) : []
              }, componentInstanceOutgoing.devicePointVisible = true, componentInstanceOutgoing.outputDeviceTree.length) {
                iteratorStateAlternate.next = 9;
                break;
              }
              return iteratorStateAlternate.next = 9, componentInstanceOutgoing.loadOutputDeviceTree();
            case 9:
              if (!componentInstanceOutgoing.devicePointForm.deviceUuid || componentInstanceOutgoing.deviceOnlyBindingNode) {
                iteratorStateAlternate.next = 12;
                break;
              }
              return iteratorStateAlternate.next = 12, componentInstanceOutgoing.loadOutputDataPoints(componentInstanceOutgoing.devicePointForm.deviceUuid);
            case 12:
            case "end":
              return iteratorStateAlternate.stop();
          }
        }, resolveValueCandidate);
      }))();
    },
    loadOutputDeviceTree: function () {
      var componentInstancePending = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCaptured() {
        var currentValueResolved, currentValueSelected;
        return regeneratorRuntime.a().wrap(function (iteratorStateBackup) {
          for (;;) switch (iteratorStateBackup.prev = iteratorStateBackup.next) {
            case 0:
              return componentInstancePending.deviceCatalogLoading = true, iteratorStateBackup.prev = 1, iteratorStateBackup.next = 4, monitorApi.monitorTree();
            case 4:
              currentValueResolved = iteratorStateBackup.sent;
              currentValueSelected = currentValueResolved.data && currentValueResolved.data.code === 0 && currentValueResolved.data.list || [];
              componentInstancePending.outputDeviceTree = componentInstancePending.prepareOutputDeviceTree(currentValueSelected);
            case 7:
              return iteratorStateBackup.prev = 7, componentInstancePending.deviceCatalogLoading = false, iteratorStateBackup.finish(7);
            case 10:
            case "end":
              return iteratorStateBackup.stop();
          }
        }, resolveValueCaptured, null, [[1,, 7, 10]]);
      }))();
    },
    prepareOutputDeviceTree: function (fieldValuePrepared) {
      var componentInstancePreferred = this;
      return (fieldValuePrepared || []).map(function (entryItemSecondaryCandidate) {
        return extendsHelper(extendsHelper({}, entryItemSecondaryCandidate), {}, {
          selectable: Boolean(entryItemSecondaryCandidate.value && entryItemSecondaryCandidate.value.type === 1),
          children: componentInstancePreferred.prepareOutputDeviceTree(entryItemSecondaryCandidate.children || [])
        });
      });
    },
    findOutputDevice: function (fieldValuePrimary, fieldValueQueued) {
      var currentValueShared,
        computedValueSeptenary = createForOfIteratorHelper(fieldValuePrimary || []);
      try {
        for (computedValueSeptenary.s(); !(currentValueShared = computedValueSeptenary.n()).done;) {
          var fieldValue = currentValueShared.value;
          if (fieldValue.key === fieldValueQueued) return fieldValue;
          var findOutputDeviceValueTertiary = this.findOutputDevice(fieldValue.children || [], fieldValueQueued);
          if (findOutputDeviceValueTertiary) return findOutputDeviceValueTertiary;
        }
      } catch (currentValueSource) {
        computedValueSeptenary.e(currentValueSource);
      } finally {
        computedValueSeptenary.f();
      }
      return null;
    },
    selectOutputDevice: function (fieldValueReceived) {
      var componentInstancePrepared = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCombined() {
        var currentValueStaged;
        return regeneratorRuntime.a().wrap(function (iteratorStateCached) {
          for (;;) switch (iteratorStateCached.prev = iteratorStateCached.next) {
            case 0:
              if (currentValueStaged = componentInstancePrepared.findOutputDevice(componentInstancePrepared.outputDeviceTree, fieldValueReceived), componentInstancePrepared.devicePointForm = {
                deviceUuid: fieldValueReceived || "",
                dataUuid: "",
                dataUuids: [],
                deviceName: currentValueStaged ? currentValueStaged.text : "",
                dataName: "",
                unit: "",
                dataPoints: []
              }, componentInstancePrepared.outputDataPoints = [], !fieldValueReceived || componentInstancePrepared.deviceOnlyBindingNode) {
                iteratorStateCached.next = 6;
                break;
              }
              return iteratorStateCached.next = 6, componentInstancePrepared.loadOutputDataPoints(fieldValueReceived);
            case 6:
            case "end":
              return iteratorStateCached.stop();
          }
        }, resolveValueCombined);
      }))();
    },
    loadOutputDataPoints: function (fieldValueResolved) {
      var componentInstancePrimary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCompact() {
        var currentValueTarget, currentValueTemporary, currentValueUpdated, currentValueValidated, currentValueWorking, currentValueSecondaryEntry;
        return regeneratorRuntime.a().wrap(function (iteratorStateCandidate) {
          for (;;) switch (iteratorStateCandidate.prev = iteratorStateCandidate.next) {
            case 0:
              if (currentValueTarget = componentInstancePrimary.findOutputDevice(componentInstancePrimary.outputDeviceTree, fieldValueResolved)) {
                iteratorStateCandidate.next = 3;
                break;
              }
              return iteratorStateCandidate.abrupt("return");
            case 3:
              return currentValueTemporary = componentInstancePrimary.deviceDataMultiSelect ? toConsumableArray(componentInstancePrimary.devicePointForm.dataUuids || []) : componentInstancePrimary.devicePointForm.dataUuid ? [componentInstancePrimary.devicePointForm.dataUuid] : [], componentInstancePrimary.deviceCatalogLoading = true, iteratorStateCandidate.prev = 5, currentValueUpdated = currentValueTarget.value || {}, iteratorStateCandidate.next = 9, monitorApi.fetchMonitorRealData({
                uuid: fieldValueResolved,
                IsRemoveGW: Boolean(currentValueUpdated.IsRemoteGw),
                ProjectUuid: currentValueUpdated.ProjectUUID || ""
              });
            case 9:
              currentValueValidated = iteratorStateCandidate.sent;
              currentValueWorking = currentValueValidated.data && currentValueValidated.data.code === 0 && currentValueValidated.data.realData || [];
              componentInstancePrimary.outputDataPoints = currentValueWorking.map(function (entryItemSecondaryContext) {
                return {
                  dataUuid: entryItemSecondaryContext.mduid,
                  name: entryItemSecondaryContext.name,
                  value: entryItemSecondaryContext.value,
                  unit: entryItemSecondaryContext.unit || ""
                };
              });
              currentValueSecondaryEntry = componentInstancePrimary.outputDataPoints.filter(function (entryItemSecondaryReference) {
                return currentValueTemporary.includes(entryItemSecondaryReference.dataUuid);
              });
              componentInstancePrimary.devicePointForm = extendsHelper(extendsHelper({}, componentInstancePrimary.devicePointForm), {}, {
                deviceName: currentValueTarget.text,
                dataUuid: componentInstancePrimary.deviceDataMultiSelect ? "" : currentValueSecondaryEntry[0] ? currentValueSecondaryEntry[0].dataUuid : "",
                dataUuids: componentInstancePrimary.deviceDataMultiSelect ? currentValueSecondaryEntry.map(function (entryItemSecondarySummary) {
                  return entryItemSecondarySummary.dataUuid;
                }) : [],
                dataName: currentValueSecondaryEntry[0] ? currentValueSecondaryEntry[0].name : "",
                unit: currentValueSecondaryEntry[0] ? currentValueSecondaryEntry[0].unit : "",
                dataPoints: currentValueSecondaryEntry.map(function (entryItemSecondaryDetail) {
                  return {
                    dataUuid: entryItemSecondaryDetail.dataUuid,
                    dataName: entryItemSecondaryDetail.name,
                    unit: entryItemSecondaryDetail.unit
                  };
                })
              });
            case 14:
              return iteratorStateCandidate.prev = 14, componentInstancePrimary.deviceCatalogLoading = false, iteratorStateCandidate.finish(14);
            case 17:
            case "end":
              return iteratorStateCandidate.stop();
          }
        }, resolveValueCompact, null, [[5,, 14, 17]]);
      }))();
    },
    selectOutputPoint: function (fieldValueSelected) {
      var selectedValueSecondarySnapshot = this.deviceDataMultiSelect ? Array.isArray(fieldValueSelected) ? fieldValueSelected : [] : fieldValueSelected ? [fieldValueSelected] : [],
        derivedListSeptenary = this.outputDataPoints.filter(function (entryItemSecondaryPayload) {
          return selectedValueSecondarySnapshot.includes(entryItemSecondaryPayload.dataUuid);
        });
      this.devicePointForm = extendsHelper(extendsHelper({}, this.devicePointForm), {}, {
        dataUuid: this.deviceDataMultiSelect ? "" : selectedValueSecondarySnapshot[0] || "",
        dataUuids: this.deviceDataMultiSelect ? selectedValueSecondarySnapshot : [],
        dataName: derivedListSeptenary[0] ? derivedListSeptenary[0].name : "",
        unit: derivedListSeptenary[0] ? derivedListSeptenary[0].unit : "",
        dataPoints: derivedListSeptenary.map(function (entryItemSecondaryResponse) {
          return {
            dataUuid: entryItemSecondaryResponse.dataUuid,
            dataName: entryItemSecondaryResponse.name,
            unit: entryItemSecondaryResponse.unit
          };
        })
      });
    },
    confirmDevicePoint: function () {
      var devicePointFormValue = this.devicePointForm,
        selectedValueSecondaryHandle = this.deviceDataMultiSelect ? devicePointFormValue.dataUuids || [] : devicePointFormValue.dataUuid ? [devicePointFormValue.dataUuid] : [];
      if (!devicePointFormValue.deviceUuid || !this.deviceOnlyBindingNode && !selectedValueSecondaryHandle.length) return this.$message.warning(this.$t(this.deviceOnlyBindingNode ? "FlowManager.deviceRequired" : "FlowManager.dataPointRequired"));
      this.$set(this.nodeForm.configuration, "deviceUuid", devicePointFormValue.deviceUuid);
      this.deviceOnlyBindingNode ? (this.$delete(this.nodeForm.configuration, "dataUuid"), this.$delete(this.nodeForm.configuration, "dataUuids")) : this.deviceDataMultiSelect ? (this.$set(this.nodeForm.configuration, "dataUuids", toConsumableArray(selectedValueSecondaryHandle)), this.$delete(this.nodeForm.configuration, "dataUuid")) : (this.$set(this.nodeForm.configuration, "dataUuid", selectedValueSecondaryHandle[0]), this.$delete(this.nodeForm.configuration, "dataUuids"));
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
      var selectedValueSecondaryBuffer = this.getGraphSelectedCell("node") || this.selectedNode;
      selectedValueSecondaryBuffer && this.graph && this.graph.getCellById(selectedValueSecondaryBuffer.id) && (this.graph.removeNode(selectedValueSecondaryBuffer), this.clearGraphSelection());
    },
    buildDSL: function () {
      var getNodesValue = this.graph.getNodes(),
        selectedValueSecondaryList = this.current.FlowUuid || "draft-".concat(Date.now()),
        derivedListOctonary = getNodesValue.filter(function (entryItemSecondaryRequest) {
          return "ec" !== (entryItemSecondaryRequest.getData() || {}).componentKind;
        }).map(function (entryItemSecondaryOption) {
          var getDataValueQuinary = entryItemSecondaryOption.getData(),
            positionValue = entryItemSecondaryOption.position();
          return {
            id: entryItemSecondaryOption.id,
            type: getDataValueQuinary.type,
            name: getDataValueQuinary.name,
            debugMode: true,
            configuration: getDataValueQuinary.configuration,
            additionalInfo: extendsHelper(extendsHelper({}, getDataValueQuinary.additionalInfo || {}), {}, {
              layoutX: positionValue.x,
              layoutY: positionValue.y
            })
          };
        }),
        valueSetSecondary = new Set(getNodesValue.filter(function (entryItemSecondaryState) {
          return "ec" === (entryItemSecondaryState.getData() || {}).componentKind;
        }).map(function (entryItemSecondarySnapshot) {
          return entryItemSecondarySnapshot.id;
        })),
        getEdgesValue = this.graph.getEdges(),
        derivedListNonary = getEdgesValue.filter(function (entryItemSecondaryHandle) {
          return !valueSetSecondary.has(entryItemSecondaryHandle.getSourceCellId()) && !valueSetSecondary.has(entryItemSecondaryHandle.getTargetCellId());
        }).map(function (entryItemSecondaryBuffer) {
          return {
            fromId: entryItemSecondaryBuffer.getSourceCellId(),
            toId: entryItemSecondaryBuffer.getTargetCellId(),
            type: (entryItemSecondaryBuffer.getData() || {}).relation || "Success"
          };
        }),
        derivedListDenary = getNodesValue.filter(function (entryItemSecondaryList) {
          return valueSetSecondary.has(entryItemSecondaryList.id);
        }).map(function (entryItemSecondaryMap) {
          var getDataValueSenary = entryItemSecondaryMap.getData(),
            positionValueSecondary = entryItemSecondaryMap.position(),
            derivedListAuxiliary = getEdgesValue.filter(function (entryItemSecondaryGroup) {
              return entryItemSecondaryGroup.getSourceCellId() === entryItemSecondaryMap.id;
            }),
            derivedListAlternate = (getDataValueSenary.routers || []).map(function (entryItemSecondaryNode) {
              return JSON.parse(JSON.stringify(entryItemSecondaryNode));
            });
          !derivedListAlternate.length && getDataValueSenary.routerForm && Array.isArray(getDataValueSenary.routerForm.defaultValue) && (derivedListAlternate = JSON.parse(JSON.stringify(getDataValueSenary.routerForm.defaultValue)));
          derivedListAlternate.length || (derivedListAlternate = [{
            id: "".concat(entryItemSecondaryMap.id, "-router"),
            params: [],
            from: {
              path: getDataValueSenary.routerForm && getDataValueSenary.routerForm.hide ? "*" : "",
              configuration: {},
              processors: []
            },
            to: {
              path: "",
              configuration: {},
              processors: []
            }
          }]);
          "endpoint/http" !== getDataValueSenary.type || Array.isArray(derivedListAlternate[0].params) && derivedListAlternate[0].params.length || (derivedListAlternate[0].params = ["POST"]);
          "endpoint/schedule" === getDataValueSenary.type && (!Array.isArray(derivedListAlternate[0].params) || derivedListAlternate[0].params.length < 2) && (derivedListAlternate[0].params = ["", ""]);
          var valueSetTertiary = new Set();
          return derivedListAuxiliary.forEach(function (entryItemSecondaryField, itemIndexQuaternary) {
            var selectedValueSecondaryMap = entryItemSecondaryField.getData() || {},
              selectedValueSecondaryGroup = selectedValueSecondaryMap.routerId || (derivedListAlternate.some(function (entryItemSecondaryFlag) {
                return entryItemSecondaryFlag && entryItemSecondaryFlag.id === selectedValueSecondaryMap.relation;
              }) ? selectedValueSecondaryMap.relation : ""),
              selectedValueSecondaryNode = derivedListAlternate.find(function (entryItemSecondaryMessage) {
                return entryItemSecondaryMessage && entryItemSecondaryMessage.id === selectedValueSecondaryGroup;
              }) || derivedListAlternate[itemIndexQuaternary] || JSON.parse(JSON.stringify(derivedListAlternate[0]));
            selectedValueSecondaryNode.id = selectedValueSecondaryNode.id || "".concat(entryItemSecondaryMap.id, "-router-").concat(itemIndexQuaternary + 1);
            selectedValueSecondaryNode.from = selectedValueSecondaryNode.from || {
              path: "",
              configuration: {},
              processors: []
            };
            selectedValueSecondaryNode.to = selectedValueSecondaryNode.to || {
              configuration: {},
              processors: []
            };
            "endpoint/mcpServer" === getDataValueSenary.type && (selectedValueSecondaryNode.params = Array.isArray(selectedValueSecondaryNode.params) ? selectedValueSecondaryNode.params : [], selectedValueSecondaryNode.params[0] || (selectedValueSecondaryNode.params[0] = selectedValueSecondaryNode.from.desc || selectedValueSecondaryNode.from.configuration && selectedValueSecondaryNode.from.configuration.description || ""), selectedValueSecondaryNode.params[1] || (selectedValueSecondaryNode.params[1] = selectedValueSecondaryNode.from.inputSchema || ""), delete selectedValueSecondaryNode.from.desc, delete selectedValueSecondaryNode.from.inputSchema);
            selectedValueSecondaryNode.to.path = "".concat(selectedValueSecondaryList, ":").concat(entryItemSecondaryField.getTargetCellId());
            var findIndexValue = derivedListAlternate.findIndex(function (entryItemSecondaryTask) {
              return entryItemSecondaryTask && entryItemSecondaryTask.id === selectedValueSecondaryNode.id;
            });
            findIndexValue >= 0 ? derivedListAlternate[findIndexValue] = selectedValueSecondaryNode : derivedListAlternate.push(selectedValueSecondaryNode);
            valueSetTertiary.add(selectedValueSecondaryNode.id);
          }), derivedListAlternate = derivedListAlternate.filter(function (entryItemSecondaryStep) {
            if (valueSetTertiary.has(entryItemSecondaryStep && entryItemSecondaryStep.id)) return true;
            var selectedValueSecondaryField = entryItemSecondaryStep && entryItemSecondaryStep.to && (entryItemSecondaryStep.to.path || entryItemSecondaryStep.to.to);
            return Boolean(selectedValueSecondaryField && !/^node:/.test(selectedValueSecondaryField) && !String(selectedValueSecondaryField).startsWith("".concat(selectedValueSecondaryList, ":")));
          }), {
            id: entryItemSecondaryMap.id,
            type: getDataValueSenary.type,
            name: getDataValueSenary.name,
            debugMode: true,
            configuration: getDataValueSenary.configuration,
            additionalInfo: extendsHelper(extendsHelper({}, getDataValueSenary.additionalInfo || {}), {}, {
              layoutX: positionValueSecondary.x,
              layoutY: positionValueSecondary.y
            }),
            processors: [],
            routers: derivedListAlternate
          };
        });
      return JSON.stringify({
        ruleChain: {
          id: selectedValueSecondaryList,
          name: this.current.Name,
          root: true
        },
        metadata: {
          nodes: derivedListOctonary,
          connections: derivedListNonary,
          endpoints: derivedListDenary
        }
      }, null, 2);
    },
    loadDSL: function (fieldValueShared) {
      var componentInstanceQueued = this;
      if (this.clearDebugPlayback(), this.graph.clearCells(), fieldValueShared) try {
        var parsedData = JSON.parse(fieldValueShared);
        (parsedData.metadata.nodes || []).forEach(function (entryItemSecondaryFrame, itemIndexQuinary) {
          return componentInstanceQueued.addNode(entryItemSecondaryFrame.type, entryItemSecondaryFrame.name, entryItemSecondaryFrame.configuration || {}, null != entryItemSecondaryFrame.x ? entryItemSecondaryFrame.x : entryItemSecondaryFrame.additionalInfo && null != entryItemSecondaryFrame.additionalInfo.layoutX ? entryItemSecondaryFrame.additionalInfo.layoutX : 180 + 220 * itemIndexQuinary, null != entryItemSecondaryFrame.y ? entryItemSecondaryFrame.y : entryItemSecondaryFrame.additionalInfo && null != entryItemSecondaryFrame.additionalInfo.layoutY ? entryItemSecondaryFrame.additionalInfo.layoutY : 180, entryItemSecondaryFrame.id, null, entryItemSecondaryFrame.additionalInfo);
        });
        (parsedData.metadata.endpoints || []).forEach(function (entryItemSecondaryTab, itemIndexSenary) {
          return componentInstanceQueued.addNode(entryItemSecondaryTab.type, entryItemSecondaryTab.name, entryItemSecondaryTab.configuration || {}, null != entryItemSecondaryTab.x ? entryItemSecondaryTab.x : entryItemSecondaryTab.additionalInfo && null != entryItemSecondaryTab.additionalInfo.layoutX ? entryItemSecondaryTab.additionalInfo.layoutX : 80, null != entryItemSecondaryTab.y ? entryItemSecondaryTab.y : entryItemSecondaryTab.additionalInfo && null != entryItemSecondaryTab.additionalInfo.layoutY ? entryItemSecondaryTab.additionalInfo.layoutY : 120 + 90 * itemIndexSenary, entryItemSecondaryTab.id, extendsHelper(extendsHelper({}, componentInstanceQueued.components.find(function (entryItemTertiaryEntry) {
            return entryItemTertiaryEntry.type === entryItemSecondaryTab.type;
          }) || {}), {}, {
            componentKind: "ec",
            routers: entryItemSecondaryTab.routers || []
          }), entryItemSecondaryTab.additionalInfo);
        });
        (parsedData.metadata.connections || []).forEach(function (entryItemTertiaryRecord) {
          var selectedValueSecondaryFlag = entryItemTertiaryRecord.type || "Success",
            addEdgeValueSecondary = componentInstanceQueued.graph.addEdge({
              source: {
                cell: entryItemTertiaryRecord.fromId,
                port: "out"
              },
              target: {
                cell: entryItemTertiaryRecord.toId,
                port: "in"
              },
              data: {
                relation: selectedValueSecondaryFlag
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
          componentInstanceQueued.updateEdgeLabel(addEdgeValueSecondary, selectedValueSecondaryFlag);
        });
        (parsedData.metadata.endpoints || []).forEach(function (entryItemTertiaryValue) {
          return (entryItemTertiaryValue.routers || []).forEach(function (entryItemTertiaryResult) {
            var selectedValueSecondaryMessage = entryItemTertiaryResult.to && (entryItemTertiaryResult.to.path || entryItemTertiaryResult.to.to) || "",
              matchValue = selectedValueSecondaryMessage.match(/^node:(.+)$/),
              selectedValueSecondaryTask = matchValue ? matchValue[1] : selectedValueSecondaryMessage.includes(":") ? selectedValueSecondaryMessage.split(":").pop() : "";
            selectedValueSecondaryTask && componentInstanceQueued.graph.getCellById(selectedValueSecondaryTask) && componentInstanceQueued.graph.addEdge({
              source: {
                cell: entryItemTertiaryValue.id,
                port: "out"
              },
              target: {
                cell: selectedValueSecondaryTask,
                port: "in"
              },
              data: {
                relation: entryItemTertiaryResult.id || "",
                routerId: entryItemTertiaryResult.id || ""
              },
              labels: [{
                attrs: {
                  label: {
                    text: componentInstanceQueued.endpointRouterLabel(entryItemTertiaryResult, entryItemTertiaryValue.type),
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
      } catch (currentValueSecondaryRecord) {
        this.$message.error(this.$t("FlowManager.parseFailed"));
      }
    },
    saveCurrent: function () {
      var currentValueSecondaryValue = arguments,
        componentInstanceReceived = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueComputed() {
        var currentValueSecondaryResult, currentValueSecondaryItem, currentValueSecondaryCandidate, currentValueSecondaryContext;
        return regeneratorRuntime.a().wrap(function (iteratorStateCaptured) {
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
    validateCurrent: function () {
      var componentInstanceResolved = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueContextual() {
        var currentValueSecondaryReference, currentValueSecondarySummary;
        return regeneratorRuntime.a().wrap(function (iteratorStateCombined) {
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
    publishCurrent: function () {
      var componentInstanceSelected = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCurrent() {
        var currentValueSecondaryDetail, currentValueSecondaryPayload;
        return regeneratorRuntime.a().wrap(function (iteratorStateCompact) {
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
    stopCurrent: function () {
      var componentInstanceShared = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueDerived() {
        return regeneratorRuntime.a().wrap(function (iteratorStateComputed) {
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
    stopFlow: function (flowUuidValueQuaternary) {
      var componentInstanceSource = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueDetailed() {
        return regeneratorRuntime.a().wrap(function (iteratorStateContextual) {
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
    removeFlow: function (flowUuidValueQuinary) {
      var componentInstanceStaged = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueEffective() {
        return regeneratorRuntime.a().wrap(function (iteratorStateCurrent) {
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
    componentLabel: function (recordItemOctonary) {
      var getEndpointLabelValue = endpointLabels.getEndpointLabel(this.$i18n.locale, recordItemOctonary.type);
      if (getEndpointLabelValue) return getEndpointLabelValue;
      if (recordItemOctonary.labelCn) return endpointI18nMessages.localizeEndpointText(this.$i18n.locale, recordItemOctonary.labelCn, recordItemOctonary.label);
      var derivedListBackup = "FlowManager.components.".concat(recordItemOctonary.type),
        $tValueSecondary = this.$t(derivedListBackup);
      if ($tValueSecondary !== derivedListBackup) return $tValueSecondary;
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
      return aiMcpClientRecord[recordItemOctonary.type] ? aiMcpClientRecord[recordItemOctonary.type] : (String(recordItemOctonary.type || "").split("/").pop() || recordItemOctonary.label || recordItemOctonary.type || "").replace(/Node$/i, "").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z])([A-Z][a-z])/g, "$1 $2").replace(/\bopcua\b/gi, "OPC UA").replace(/\bmcp\b/gi, "MCP").replace(/\bmqtt\b/gi, "MQTT").replace(/\bhttp\b/gi, "HTTP").replace(/\bgrpc\b/gi, "gRPC").replace(/\bapi\b/gi, "API").replace(/^./, function (leftItemQuinary) {
        return leftItemQuinary.toUpperCase();
      });
    },
    componentCategory: function (recordItemNonary) {
      if ("ec" === recordItemNonary.componentKind) return "endpoint";
      var normalizedTextQuaternary = String(recordItemNonary.type || "").toLowerCase(),
        normalizedTextQuinary = String(recordItemNonary.category || "").toLowerCase(),
        normalizedTextSenary = String(recordItemNonary.sourceCategory || normalizedTextQuinary).toLowerCase();
      return normalizedTextQuaternary.indexOf("ism/") === 0 ? "ism" : normalizedTextQuaternary.indexOf("ai/") === 0 ? "ai" : normalizedTextQuaternary.indexOf("ci/") === 0 ? "ci" : normalizedTextSenary.indexOf("iot/") >= 0 || normalizedTextQuaternary.indexOf("iot/") === 0 ? "iot" : normalizedTextSenary.indexOf("stats/") === 0 ? "stats" : normalizedTextSenary.indexOf("storage/") === 0 ? "storage" : normalizedTextSenary.indexOf("file/") === 0 ? "file" : normalizedTextSenary.indexOf("knowledge/") === 0 ? "knowledge" : ["filter", "transform", "action", "external", "endpoint", "ism"].indexOf(normalizedTextQuinary) >= 0 ? normalizedTextQuinary : "flow" === normalizedTextQuinary || "common" === normalizedTextQuinary ? "flow" : "filter" === normalizedTextSenary || /(^|\/)filter(\/|$)/.test(normalizedTextSenary) ? "filter" : "transform" === normalizedTextSenary || /(^|\/)transform(\/|$)/.test(normalizedTextSenary) ? "transform" : "flow" === normalizedTextSenary || "common" === normalizedTextSenary || /(^|\/)(flow|common)(\/|$)/.test(normalizedTextSenary) ? "flow" : "action" === normalizedTextSenary || /(^|\/)action(\/|$)/.test(normalizedTextSenary) || normalizedTextQuaternary.indexOf("ci/") === 0 ? "action" : "endpoint" === normalizedTextSenary || /(^|\/)endpoint(\/|$)/.test(normalizedTextSenary) ? "endpoint" : "external" === normalizedTextSenary || /(^|\/)external(\/|$)/.test(normalizedTextSenary) || normalizedTextQuaternary.indexOf("x/") === 0 || normalizedTextQuaternary.indexOf("ai/") === 0 ? "external" : "other";
    },
    componentSourceLabel: function (recordItemDenary) {
      return recordItemDenary.type || recordItemDenary.sourceCategory || "";
    },
    componentIcon: function (recordItemAuxiliary) {
      var normalizedTextSeptenary = String(recordItemAuxiliary.type || "").toLowerCase();
      return normalizedTextSeptenary.indexOf("ci/") === 0 ? "code" : normalizedTextSeptenary.indexOf("modbus") >= 0 || normalizedTextSeptenary.indexOf("opcua") >= 0 ? "deployment-unit" : normalizedTextSeptenary.indexOf("serial") >= 0 ? "usb" : this.categoryIcon(this.componentCategory(recordItemAuxiliary));
    },
    fieldIsRequired: function (requiredValue) {
      return Boolean(requiredValue && (requiredValue.required || (requiredValue.rules || []).some(function (entryItemTertiaryItem) {
        return entryItemTertiaryItem && entryItemTertiaryItem.required;
      })));
    },
    fieldRulesValid: function (rulesValue, fieldValueSource) {
      return (rulesValue.rules || []).every(function (entryItemTertiaryCandidate) {
        if (!entryItemTertiaryCandidate || entryItemTertiaryCandidate.required) return true;
        if ("number" === entryItemTertiaryCandidate.type) return Number.isFinite(Number(fieldValueSource));
        if ("integer" === entryItemTertiaryCandidate.type) return Number.isInteger(Number(fieldValueSource));
        if (entryItemTertiaryCandidate.pattern) try {
          return new RegExp(entryItemTertiaryCandidate.pattern).test(String(fieldValueSource));
        } catch (currentValueSecondaryResponse) {
          return true;
        }
        return true;
      });
    },
    validJson: function (fieldValueStaged) {
      if (fieldValueStaged && "object" === typeofValue(fieldValueStaged)) return true;
      try {
        return JSON.parse(String(fieldValueStaged)), true;
      } catch (currentValueSecondaryRequest) {
        return false;
      }
    },
    fieldValidationIssue: function (fieldValueTarget, fieldValueTemporary) {
      var currentValueSecondaryOption,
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
                var currentValueSecondaryState,
                  computedValueNonary = createForOfIteratorHelper(memberValueTertiary);
                try {
                  for (computedValueNonary.s(); !(currentValueSecondaryState = computedValueNonary.n()).done;) {
                    var fieldValueValidated = currentValueSecondaryState.value,
                      fieldValidationIssueValueSecondary = this.fieldValidationIssue(selectedValueTertiaryValue, fieldValueValidated || {}, selectedValueSecondaryStep);
                    if (fieldValidationIssueValueSecondary) return fieldValidationIssueValueSecondary;
                  }
                } catch (currentValueSecondarySnapshot) {
                  computedValueNonary.e(currentValueSecondarySnapshot);
                } finally {
                  computedValueNonary.f();
                }
              }
            }
          }
        }
      } catch (currentValueSecondaryHandle) {
        computedValueOctonary.e(currentValueSecondaryHandle);
      } finally {
        computedValueOctonary.f();
      }
      return null;
    },
    toolValidationIssue: function (fieldsValueSecondary, fieldValueWorking) {
      var componentInstanceTarget = this,
        findValueSecondary = (fieldsValueSecondary.fields || []).find(function (entryItemTertiaryContext) {
          return entryItemTertiaryContext && entryItemTertiaryContext.component && ["tools", "subAgents"].includes(entryItemTertiaryContext.component.type);
        }),
        selectedValueTertiaryResult = findValueSecondary && fieldValueWorking && fieldValueWorking[findValueSecondary.name];
      if (!findValueSecondary || !Array.isArray(selectedValueTertiaryResult)) return null;
      var currentValueSecondaryBuffer,
        computedValueDenary = createForOfIteratorHelper(selectedValueTertiaryResult);
      try {
        var currentValueSecondaryList,
          handleActionTertiary = function () {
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
            } catch (currentValueSecondaryMap) {
              return {
                v: {
                  kind: "invalid",
                  field: findValueSecondary
                }
              };
            }
            if ("builtin" === fieldValueSecondaryEntry.type) {
              var findValueTertiary = (fieldsValueSecondary.toolOptions || []).find(function (entryItemTertiaryReference) {
                  return String(entryItemTertiaryReference.type || entryItemTertiaryReference.name || "") === String(fieldValueSecondaryEntry.name);
                }),
                selectedValueTertiaryItem = findValueTertiary && componentInstanceTarget.fieldValidationIssue(findValueTertiary.fields || [], fieldValueSecondaryEntry.config || {}, findValueTertiary.fields || []);
              if (selectedValueTertiaryItem) return {
                v: selectedValueTertiaryItem
              };
            }
          };
        for (computedValueDenary.s(); !(currentValueSecondaryBuffer = computedValueDenary.n()).done;) if (currentValueSecondaryList = handleActionTertiary()) return currentValueSecondaryList.v;
      } catch (currentValueSecondaryGroup) {
        computedValueDenary.e(currentValueSecondaryGroup);
      } finally {
        computedValueDenary.f();
      }
      return null;
    },
    isFieldVisible: function (fieldValueSecondaryRecord) {
      return this.isFieldVisibleForConfiguration(fieldValueSecondaryRecord, this.nodeForm.configuration || {});
    },
    isFieldVisibleForConfiguration: function (showWhenRefValue, fieldValueSecondaryValue) {
      var findValueQuaternary = ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.nodeForm.fields || []) || []).find(function (entryItemTertiarySummary) {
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
    isPrimaryRefField: function (recordItemAlternate) {
      return Boolean(recordItemAlternate && this.nodePrimaryRefField && recordItemAlternate.name === this.nodePrimaryRefField.name);
    },
    fieldText: function (recordItemBackup, fieldValueSecondaryResult) {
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
    fieldNodeOptions: function (refCanvasEndpointsValue) {
      var componentInstanceTemporary = this,
        flowNodeOptionsValue = this.flowNodeOptions,
        derivedListCandidate = flowNodeOptionsValue.filter(function (entryItemTertiaryDetail) {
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
      return derivedListCandidate.filter(function (entryItemTertiaryPayload) {
        var getCellByIdValueDenary = componentInstanceTemporary.graph.getCellById(entryItemTertiaryPayload.value);
        return getCellByIdValueDenary && valueSetQuaternary.has((getCellByIdValueDenary.getData() || {}).type);
      });
    },
    fieldOptionText: function (recordItemCached, recordItemCandidate) {
      var selectedValueTertiaryRequest = recordItemCached && null != recordItemCached.value ? String(recordItemCached.value) : "",
        selectedValueTertiaryOption = recordItemCached && null != recordItemCached.label ? String(recordItemCached.label) : selectedValueTertiaryRequest,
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
        selectedValueTertiaryState = recordItemCandidate && modeRecord[recordItemCandidate.name] && modeRecord[recordItemCandidate.name][selectedValueTertiaryRequest];
      if (selectedValueTertiaryState) return endpointI18nMessages.localizeEndpointText(this.$i18n.locale, selectedValueTertiaryState[0], selectedValueTertiaryState[1]);
      if ("US" === this.$i18n.locale && /[\u3400-\u9fff]/.test(selectedValueTertiaryOption)) {
        var modeRecordSecondary = {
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
        return recordItemCandidate && modeRecordSecondary[recordItemCandidate.name] && modeRecordSecondary[recordItemCandidate.name][selectedValueTertiaryRequest] || {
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
        }[selectedValueTertiaryRequest] || selectedValueTertiaryRequest || selectedValueTertiaryOption;
      }
      return "HK" === this.$i18n.locale ? endpointI18nMessages.localizeEndpointText("HK", selectedValueTertiaryOption, selectedValueTertiaryOption) : selectedValueTertiaryOption;
    },
    relationText: function (fieldValueSecondaryItem) {
      var selectedValueTertiarySnapshot = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
        selectedValueTertiaryHandle = selectedValueTertiarySnapshot ? this.graph && this.graph.getCellById(selectedValueTertiarySnapshot) : this.selectedEdge && this.graph && this.graph.getCellById(this.selectedEdge.getSourceCellId()),
        selectedValueTertiaryBuffer = selectedValueTertiaryHandle && (selectedValueTertiaryHandle.getData() || {});
      if (selectedValueTertiaryBuffer && "ec" === selectedValueTertiaryBuffer.componentKind) {
        var findValueQuinary = (selectedValueTertiaryBuffer.routers || []).find(function (entryItemTertiaryResponse) {
          return entryItemTertiaryResponse && entryItemTertiaryResponse.id === fieldValueSecondaryItem;
        });
        return this.endpointRouterLabel(findValueQuinary, selectedValueTertiaryBuffer.type);
      }
      var selectedValueTertiaryList = selectedValueTertiaryBuffer && selectedValueTertiaryBuffer.relationTypeLabels,
        selectedValueTertiaryMap = selectedValueTertiaryList && selectedValueTertiaryList[fieldValueSecondaryItem] ? selectedValueTertiaryList[fieldValueSecondaryItem] : {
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
        }[fieldValueSecondaryItem] || fieldValueSecondaryItem;
      return endpointI18nMessages.localizeEndpointText(this.$i18n.locale, selectedValueTertiaryMap, fieldValueSecondaryItem);
    },
    setNodeField: function (fieldValueSecondaryCandidate, fieldValueSecondaryContext) {
      if (this.$set(this.nodeForm.configuration, fieldValueSecondaryCandidate, fieldValueSecondaryContext), "provider" === fieldValueSecondaryCandidate && fieldValueSecondaryContext && "custom" !== fieldValueSecondaryContext) {
        var findValueSenary = (("ai/localIntent" === this.nodeForm.type ? this.nodeForm.aiEmbeddingProviders : this.nodeForm.aiProviders) || []).find(function (entryItemTertiaryRequest) {
          return entryItemTertiaryRequest.id === fieldValueSecondaryContext;
        });
        if (findValueSenary) {
          findValueSenary.url && this.$set(this.nodeForm.configuration, "url", findValueSenary.url);
          var derivedListCaptured = (Array.isArray(findValueSenary.models) ? findValueSenary.models : []).map(function (entryItemTertiaryOption) {
            return entryItemTertiaryOption && null != entryItemTertiaryOption.value ? entryItemTertiaryOption.value : entryItemTertiaryOption;
          }).filter(Boolean);
          findValueSenary.defaultModel ? this.$set(this.nodeForm.configuration, "model", findValueSenary.defaultModel) : derivedListCaptured.includes(this.nodeForm.configuration.model) || this.$set(this.nodeForm.configuration, "model", derivedListCaptured[0] || "");
        }
      }
      "provider" === fieldValueSecondaryCandidate && this.syncProviderModelOptions(fieldValueSecondaryContext);
      this.applyNodeForm();
    },
    setNodeRefMode: function (fieldValueSecondaryReference) {
      var nodePrimaryRefFieldValueQuaternary = this.nodePrimaryRefField;
      nodePrimaryRefFieldValueQuaternary && "custom" === fieldValueSecondaryReference && (this.$set(this.nodeForm.configuration, nodePrimaryRefFieldValueQuaternary.name, ""), this.applyNodeForm());
    },
    setSharedRef: function (fieldValueSecondarySummary) {
      var nodePrimaryRefFieldValueQuinary = this.nodePrimaryRefField;
      nodePrimaryRefFieldValueQuinary && (this.$set(this.nodeForm.configuration, nodePrimaryRefFieldValueQuinary.name, fieldValueSecondarySummary ? "ref://".concat(fieldValueSecondarySummary) : ""), this.applyNodeForm());
    },
    syncProviderModelOptions: function (fieldValueSecondaryDetail) {
      if (fieldValueSecondaryDetail && "custom" !== fieldValueSecondaryDetail) {
        var findValueSeptenary = (("ai/localIntent" === this.nodeForm.type ? this.nodeForm.aiEmbeddingProviders : this.nodeForm.aiProviders) || []).find(function (entryItemTertiaryState) {
            return entryItemTertiaryState.id === fieldValueSecondaryDetail;
          }),
          findIndexValueSecondary = (this.nodeForm.fields || []).findIndex(function (entryItemTertiarySnapshot) {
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
    setEndpointRouterField: function (fieldValueSecondaryPayload, fieldValueSecondaryResponse) {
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
    setEndpointRouteProperty: function (fieldValueSecondaryRequest, fieldValueSecondaryOption) {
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
    endpointProcessorOptions: function (fieldValueSecondaryState) {
      var selectedValueTertiaryMessage = this.nodeForm.routerForm && this.nodeForm.routerForm.options && this.nodeForm.routerForm.options[fieldValueSecondaryState];
      return Array.isArray(selectedValueTertiaryMessage) ? selectedValueTertiaryMessage : [];
    },
    endpointRouterShowProcessors: function (fieldValueSecondarySnapshot) {
      if (!this.nodeForm.routerForm) return false;
      var selectedValueTertiaryTask = this.nodeForm.routerForm["from" === fieldValueSecondarySnapshot ? "from" : "to"] && this.nodeForm.routerForm["from" === fieldValueSecondarySnapshot ? "from" : "to"].processors;
      return !selectedValueTertiaryTask || true !== selectedValueTertiaryTask.hide;
    },
    blankEndpointRouter: function () {
      var typeValueSecondary = this.nodeForm.type,
        selectedValueTertiaryStep = "endpoint/http" === typeValueSecondary ? ["POST"] : "endpoint/schedule" === typeValueSecondary ? ["", ""] : [],
        requestRecord = {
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
    addEndpointRouter: function () {
      this.endpointRouterForm = this.blankEndpointRouter();
      this.endpointRouterEditing = false;
      this.endpointRouterIndex = -1;
      this.endpointRouterVisible = true;
    },
    editEndpointRouter: function (recordItemCaptured) {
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
      this.endpointRouterIndex = (this.nodeForm.routers || []).findIndex(function (entryItemTertiaryHandle) {
        return entryItemTertiaryHandle && entryItemTertiaryHandle.id === recordItemCaptured.id;
      });
      this.endpointRouterEditing = true;
      this.endpointRouterVisible = true;
    },
    removeEndpointRouter: function (recordItemCombined) {
      var componentInstanceUpdated = this;
      recordItemCombined && this.selectedNode && this.graph && this.graph.getEdges().filter(function (entryItemTertiaryBuffer) {
        return entryItemTertiaryBuffer.getSourceCellId() === componentInstanceUpdated.selectedNode.id && (entryItemTertiaryBuffer.getData() || {}).routerId === recordItemCombined.id;
      }).forEach(function (entryItemTertiaryList) {
        return componentInstanceUpdated.graph.removeEdge(entryItemTertiaryList);
      });
      var derivedListCombined = (this.nodeForm.routers || []).filter(function (entryItemTertiaryMap) {
        return !recordItemCombined || entryItemTertiaryMap.id !== recordItemCombined.id;
      });
      this.$set(this.nodeForm, "routers", derivedListCombined);
      this.applyNodeForm();
      this.endpointRouterIndex >= derivedListCombined.length && (this.endpointRouterIndex = -1);
    },
    saveEndpointRouter: function () {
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
      if (["endpoint/schedule", "endpoint/mcpServer"].includes(this.nodeForm.type) && parsedDataSecondary.params.length < 2 && (parsedDataSecondary.params = [].concat(toConsumableArray(parsedDataSecondary.params), toConsumableArray(Array(2 - parsedDataSecondary.params.length).fill("")))), "endpoint/mcpServer" === this.nodeForm.type && !String(parsedDataSecondary.params[0] || "").trim()) return this.$message.error(this.$t("FlowManager.requiredField", {
        node: this.nodeForm.name,
        field: this.$t("FlowManager.endpointMcpDescription")
      }));
      "endpoint/http" !== this.nodeForm.type || parsedDataSecondary.params.length || (parsedDataSecondary.params = ["POST"]);
      var derivedListCompact = (this.nodeForm.routers || []).map(function (entryItemTertiaryGroup) {
        return JSON.parse(JSON.stringify(entryItemTertiaryGroup));
      });
      if (this.endpointRouterEditing && this.endpointRouterIndex >= 0 ? derivedListCompact.splice(this.endpointRouterIndex, 1, parsedDataSecondary) : derivedListCompact.push(parsedDataSecondary), "endpoint/mcpServer" === this.nodeForm.type) {
        var derivedListComputed = derivedListCompact.map(function (entryItemTertiaryNode) {
          return entryItemTertiaryNode && entryItemTertiaryNode.from && entryItemTertiaryNode.from.path;
        }).filter(Boolean);
        if (new Set(derivedListComputed).size !== derivedListComputed.length) return this.$message.error(this.$t("FlowManager.duplicateRoute"));
      }
      this.$set(this.nodeForm, "routers", derivedListCompact);
      this.applyNodeForm();
      this.endpointRouterVisible = false;
    },
    validateRequiredFields: function () {
      var currentValueSecondaryNode,
        componentInstanceValidated = this,
        selectedValueQuaternaryEntry = this.graph ? this.graph.getNodes() : [],
        computedValueAuxiliary = createForOfIteratorHelper(selectedValueQuaternaryEntry);
      try {
        var currentValueSecondaryField,
          handleActionQuaternary = function () {
            var fieldValueSecondaryHandle = currentValueSecondaryNode.value,
              selectedValueQuaternaryRecord = fieldValueSecondaryHandle.getData() || {},
              selectedValueQuaternaryValue = selectedValueQuaternaryRecord.configuration || {},
              isMultiDataPointTypeValue = componentInstanceValidated.isMultiDataPointType(selectedValueQuaternaryRecord.type),
              computedValueAlternate = "ism/deviceStatusInput" === selectedValueQuaternaryRecord.type;
            if ((isMultiDataPointTypeValue || ["ism/deviceOutput", "ism/writeAndConfirm", "ism/derivedDataOutput", "ism/alarmAction"].includes(selectedValueQuaternaryRecord.type)) && (!selectedValueQuaternaryValue.deviceUuid || (isMultiDataPointTypeValue ? !(Array.isArray(selectedValueQuaternaryValue.dataUuids) && selectedValueQuaternaryValue.dataUuids.length) : !selectedValueQuaternaryValue.dataUuid)) || computedValueAlternate && !selectedValueQuaternaryValue.deviceUuid) return componentInstanceValidated.selectNode(fieldValueSecondaryHandle), componentInstanceValidated.$message.error(componentInstanceValidated.$t(computedValueAlternate ? "FlowManager.nodeDeviceRequired" : "FlowManager.nodeDataPointRequired", {
              node: selectedValueQuaternaryRecord.name || selectedValueQuaternaryRecord.type
            })), componentInstanceValidated.$nextTick(function () {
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
              if (selectedValueQuaternaryResult.some(function (entryItemTertiaryField) {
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
                if (selectedValueQuaternaryResult.find(function (entryItemTertiaryFlag) {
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
                var derivedListContextual = selectedValueQuaternaryResult.map(function (entryItemTertiaryMessage) {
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
      } catch (currentValueSecondaryFlag) {
        computedValueAuxiliary.e(currentValueSecondaryFlag);
      } finally {
        computedValueAuxiliary.f();
      }
      return true;
    },
    categoryLabel: function (fieldValueSecondaryBuffer) {
      var derivedListCurrent = "FlowManager.categories.".concat(fieldValueSecondaryBuffer),
        $tValueQuaternary = this.$t(derivedListCurrent);
      return $tValueQuaternary === derivedListCurrent ? fieldValueSecondaryBuffer : $tValueQuaternary;
    },
    categoryIcon: function (fieldValueSecondaryList) {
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
      }[fieldValueSecondaryList] || "appstore";
    },
    categoryClass: function (fieldValueSecondaryMap) {
      return "category-".concat(String(fieldValueSecondaryMap || "other").replace(/[^a-z0-9_-]/gi, "-"));
    },
    nodeColor: function (fieldValueSecondaryGroup, fieldValueSecondaryNode) {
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
      }[fieldValueSecondaryGroup] || {
        fill: "#f7f9fa",
        stroke: "#6f8190"
      };
    },
    defaultFieldValue: function (recordItemCompact) {
      return "bool" !== recordItemCompact.type && (this.isNumberField(recordItemCompact) ? 0 : this.isComplexField(recordItemCompact) ? recordItemCompact.type && recordItemCompact.type.startsWith("map") ? {} : [] : "");
    },
    hasOfficialDefault: function (fieldValueSecondaryField) {
      return Boolean(fieldValueSecondaryField) || fieldValueSecondaryField === 0;
    },
    cloneFieldValue: function (fieldValueSecondaryFlag) {
      if (null == fieldValueSecondaryFlag) return fieldValueSecondaryFlag;
      if ("object" !== typeofValue(fieldValueSecondaryFlag)) return fieldValueSecondaryFlag;
      try {
        return JSON.parse(JSON.stringify(fieldValueSecondaryFlag));
      } catch (currentValueSecondaryMessage) {
        return fieldValueSecondaryFlag;
      }
    },
    isNumberField: function (recordItemComputed) {
      return /^(u?int|float)/.test(recordItemComputed.type || "");
    },
    isComplexField: function (recordItemContextual) {
      return /^(\[|map|struct)/.test(recordItemContextual.type || "") || recordItemContextual.fields && recordItemContextual.fields.length;
    },
    isCodeField: function (componentValue) {
      return componentValue.component && "codeEditor" === componentValue.component.type;
    },
    complexFieldValue: function (recordItemCurrent) {
      var memberValueQuinary = this.nodeForm.configuration[recordItemCurrent.name];
      try {
        return JSON.stringify(memberValueQuinary, null, 2);
      } catch (currentValueSecondaryTask) {
        return String(null == memberValueQuinary ? "" : memberValueQuinary);
      }
    },
    setComplexField: function (recordItemDerived, fieldValueSecondaryMessage) {
      try {
        this.$set(this.nodeForm.configuration, recordItemDerived.name, JSON.parse(fieldValueSecondaryMessage));
        this.applyNodeForm();
      } catch (currentValueSecondaryStep) {
        return;
      }
    },
    updateEdgeLabel: function (getSourceCellIdValue, fieldValueSecondaryTask) {
      var selectedValueQuaternaryPayload = this.graph && this.graph.getCellById(getSourceCellIdValue.getSourceCellId()),
        selectedValueQuaternaryResponse = selectedValueQuaternaryPayload && (selectedValueQuaternaryPayload.getData() || {}),
        selectedValueQuaternaryRequest = selectedValueQuaternaryResponse && selectedValueQuaternaryResponse.relationTypeLabels || {},
        selectedValueQuaternaryOption = selectedValueQuaternaryResponse && "ec" === selectedValueQuaternaryResponse.componentKind && (selectedValueQuaternaryResponse.routers || []).find(function (entryItemTertiaryTask) {
          return entryItemTertiaryTask && entryItemTertiaryTask.id === fieldValueSecondaryTask;
        }),
        selectedValueQuaternaryState = selectedValueQuaternaryOption ? this.endpointRouterLabel(selectedValueQuaternaryOption, selectedValueQuaternaryResponse.type) : endpointI18nMessages.localizeEndpointText(this.$i18n.locale, selectedValueQuaternaryRequest[fieldValueSecondaryTask] || {
          Success: "成功",
          Pending: "等待",
          Failure: "失败",
          Default: "默认",
          Filtered: "过滤",
          True: "真",
          False: "假",
          window_event: "窗口事件",
          stream_event: "流事件"
        }[fieldValueSecondaryTask] || fieldValueSecondaryTask, fieldValueSecondaryTask);
      getSourceCellIdValue.setData(extendsHelper(extendsHelper({}, getSourceCellIdValue.getData()), {}, {
        relation: fieldValueSecondaryTask
      }));
      getSourceCellIdValue.setLabels([{
        attrs: {
          label: {
            text: selectedValueQuaternaryState,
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
    endpointRouterLabel: function (recordItemDetailed, fieldValueSecondaryStep) {
      if (!recordItemDetailed) return "";
      if ("endpoint/mcpServer" === fieldValueSecondaryStep) return recordItemDetailed.from && recordItemDetailed.from.path || recordItemDetailed.id || "";
      var selectedValueQuaternarySnapshot = Array.isArray(recordItemDetailed.params) ? recordItemDetailed.params.join(" ") : "",
        selectedValueQuaternaryHandle = recordItemDetailed.from && recordItemDetailed.from.path || "";
      return "".concat(selectedValueQuaternarySnapshot).concat(selectedValueQuaternarySnapshot && selectedValueQuaternaryHandle ? " " : "").concat(selectedValueQuaternaryHandle).trim() || recordItemDetailed.id || "";
    },
    ensureEndpointEdgeRouter: function (getSourceCellIdValueSecondary) {
      var componentInstanceWorking = this,
        selectedValueQuaternaryBuffer = this.graph && this.graph.getCellById(getSourceCellIdValueSecondary.getSourceCellId());
      if (selectedValueQuaternaryBuffer) {
        var selectedValueQuaternaryList = selectedValueQuaternaryBuffer.getData() || {},
          selectedValueQuaternaryMap = Array.isArray(selectedValueQuaternaryList.routers) ? JSON.parse(JSON.stringify(selectedValueQuaternaryList.routers)) : [],
          getTargetCellIdValue = getSourceCellIdValueSecondary.getTargetCellId(),
          findValueOctonary = selectedValueQuaternaryMap.find(function (entryItemTertiaryStep) {
            return entryItemTertiaryStep && entryItemTertiaryStep.to && componentInstanceWorking.endpointPathTargets(entryItemTertiaryStep.to.path, getTargetCellIdValue);
          });
        if (!findValueOctonary) {
          var valueSetQuinary = new Set(this.graph.getEdges().filter(function (entryItemTertiaryFrame) {
            return entryItemTertiaryFrame !== getSourceCellIdValueSecondary && entryItemTertiaryFrame.getSourceCellId() === selectedValueQuaternaryBuffer.id;
          }).map(function (entryItemTertiaryTab) {
            return (entryItemTertiaryTab.getData() || {}).routerId;
          }).filter(Boolean));
          findValueOctonary = selectedValueQuaternaryMap.find(function (entryItemQuaternaryEntry) {
            return entryItemQuaternaryEntry && entryItemQuaternaryEntry.id && !valueSetQuinary.has(entryItemQuaternaryEntry.id) && !(entryItemQuaternaryEntry.to && entryItemQuaternaryEntry.to.path);
          });
        }
        if (!findValueOctonary) {
          findValueOctonary = {
            id: "router-".concat(selectedValueQuaternaryBuffer.id, "-").concat(selectedValueQuaternaryMap.length + 1),
            params: [],
            from: {
              path: selectedValueQuaternaryList.routerForm && selectedValueQuaternaryList.routerForm.hide ? "*" : "",
              configuration: {},
              processors: []
            },
            to: {
              path: "node:".concat(getTargetCellIdValue),
              configuration: {},
              processors: []
            }
          };
          selectedValueQuaternaryMap.push(findValueOctonary);
        }
        getSourceCellIdValueSecondary.setData(extendsHelper(extendsHelper({}, getSourceCellIdValueSecondary.getData() || {}), {}, {
          relation: findValueOctonary.id,
          routerId: findValueOctonary.id
        }));
        selectedValueQuaternaryBuffer.setData(extendsHelper(extendsHelper({}, selectedValueQuaternaryList), {}, {
          routers: selectedValueQuaternaryMap
        }));
        this.selectedNode && this.selectedNode.id === selectedValueQuaternaryBuffer.id && this.$set(this.nodeForm, "routers", JSON.parse(JSON.stringify(selectedValueQuaternaryMap)));
        this.updateEdgeLabel(getSourceCellIdValueSecondary, findValueOctonary.id);
      }
    },
    endpointPathTargets: function (fieldValueSecondaryFrame, fieldValueSecondaryTab) {
      var stringValue = String(fieldValueSecondaryFrame || "");
      return stringValue === "node:".concat(fieldValueSecondaryTab) || stringValue.endsWith(":".concat(fieldValueSecondaryTab));
    },
    setEdgeRelation: function (fieldValueTertiaryEntry) {
      if (this.selectedEdge) {
        var selectedValueQuaternaryGroup = this.graph && this.graph.getCellById(this.selectedEdge.getSourceCellId()),
          selectedValueQuaternaryNode = selectedValueQuaternaryGroup && (selectedValueQuaternaryGroup.getData() || {});
        if (selectedValueQuaternaryNode && "ec" === selectedValueQuaternaryNode.componentKind) {
          (selectedValueQuaternaryNode.routers || []).find(function (entryItemQuaternaryRecord) {
            return entryItemQuaternaryRecord && entryItemQuaternaryRecord.id === fieldValueTertiaryEntry;
          });
          this.selectedEdge.setData(extendsHelper(extendsHelper({}, this.selectedEdge.getData()), {}, {
            relation: fieldValueTertiaryEntry,
            routerId: fieldValueTertiaryEntry
          }));
          this.updateEdgeLabel(this.selectedEdge, fieldValueTertiaryEntry);
        } else this.updateEdgeLabel(this.selectedEdge, fieldValueTertiaryEntry);
      }
    },
    deleteSelectedEdge: function () {
      var selectedValueQuaternaryField = this.getGraphSelectedCell("edge") || this.selectedEdge;
      selectedValueQuaternaryField && this.graph && this.graph.getCellById(selectedValueQuaternaryField.id) && (this.graph.removeEdge(selectedValueQuaternaryField), this.clearGraphSelection());
    },
    formatDateTime: function (fieldValueTertiaryRecord) {
      if (!fieldValueTertiaryRecord) return "-";
      var dateValue = new Date(fieldValueTertiaryRecord);
      if (Number.isNaN(dateValue.getTime())) return String(fieldValueTertiaryRecord);
      var handleActionQuinary = function (fieldValueTertiaryValue) {
        return String(fieldValueTertiaryValue).padStart(2, "0");
      };
      return "".concat(dateValue.getFullYear(), "-").concat(handleActionQuinary(dateValue.getMonth() + 1), "-").concat(handleActionQuinary(dateValue.getDate()), " ").concat(handleActionQuinary(dateValue.getHours()), ":").concat(handleActionQuinary(dateValue.getMinutes()), ":").concat(handleActionQuinary(dateValue.getSeconds()));
    }
  }
};</script>
<style>
.slider-editor[data-v-a08f70ee]{display:grid;grid-template-columns:minmax(0,1fr) 92px;gap:10px;-webkit-box-align:center;-ms-flex-align:center;align-items:center}.map-editor[data-v-a08f70ee],.nested-editor[data-v-a08f70ee],.table-editor[data-v-a08f70ee],.tools-editor[data-v-a08f70ee]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;gap:10px}.nested-editor[data-v-a08f70ee]{padding:10px;border:1px solid #e1e7eb;border-radius:5px;background:#fafcfd}.nested-field>label[data-v-a08f70ee]{display:block;margin-bottom:4px;color:#415563;font-size:11px}.nested-field>small[data-v-a08f70ee]{display:block;margin-top:3px;color:#8a98a3;font-size:10px;line-height:15px}.required[data-v-a08f70ee]{color:#f5222d}.table-row-card[data-v-a08f70ee]{padding:8px 10px 10px;border:1px solid #dce4e9;border-radius:5px;background:#fafcfd}.table-row-head[data-v-a08f70ee]{height:24px;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;color:#6f7e89}.remove-row[data-v-a08f70ee]{height:24px;padding:0;color:#f5222d}.map-row[data-v-a08f70ee]{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) 32px;gap:6px}.map-row .ant-btn[data-v-a08f70ee]{padding:0;color:#f5222d}.tool-row-card[data-v-a08f70ee]{padding:8px;border:1px solid #dce4e9;border-radius:5px;background:#fafcfd}.tool-row-head[data-v-a08f70ee]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:6px}.tool-row-head .ant-btn[data-v-a08f70ee]{color:#f5222d}.tool-detail-fields[data-v-a08f70ee]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;gap:6px;margin-top:9px}.tool-detail-fields>label[data-v-a08f70ee]{color:#415563;font-size:11px}.code-editor[data-v-a08f70ee]{font-family:Consolas,Monaco,monospace;font-size:11px;line-height:18px}.flow-help[data-v-121493f2]{margin:0;padding-left:22px;line-height:2;color:#334e5c}.flow-list-page[data-v-121493f2]{padding:10px 12px;background:#fff}.flow-list-actions[data-v-121493f2]{display:-webkit-box;display:-ms-flexbox;display:flex;gap:6px;margin-bottom:10px}.flow-list-page[data-v-121493f2] .ant-table-thead>tr>th{padding:8px 10px;font-size:12px;line-height:18px}.flow-list-page[data-v-121493f2] .ant-table-tbody>tr>td{padding:7px 10px;font-size:12px;line-height:18px}.flow-list-page[data-v-121493f2] .ant-table-tbody>tr>td .ant-btn{padding:0 5px;height:24px;font-size:12px}.flow-list-page[data-v-121493f2] .ant-tag{margin:0;font-size:12px;line-height:20px;height:22px}.flow-operation-actions[data-v-121493f2]{height:24px;vertical-align:middle;white-space:nowrap}.flow-operation-actions[data-v-121493f2],.flow-operation-actions[data-v-121493f2] .ant-btn{display:-webkit-inline-box;display:-ms-inline-flexbox;display:inline-flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center}.flow-operation-actions[data-v-121493f2] .ant-btn{-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center;line-height:18px}.flow-operation-actions[data-v-121493f2] .ant-btn>.anticon+span{margin-left:4px}.flow-operation-actions[data-v-121493f2] .ant-btn:first-child{padding-left:0}.flow-operation-divider[data-v-121493f2]{width:1px;height:12px;-webkit-box-flex:0;-ms-flex:0 0 1px;flex:0 0 1px;-ms-flex-item-align:center;align-self:center;margin:0 3px;background:#d9d9d9}.danger-link[data-v-121493f2]{color:#f5222d}.flow-page[data-v-121493f2]{height:calc(100vh - 122px);min-height:620px;background:#fff;color:#172b3a;overflow:hidden;position:relative}.flow-page.standalone-designer[data-v-121493f2]{height:100vh;min-height:560px}.flow-toolbar[data-v-121493f2]{height:52px;border-bottom:1px solid #dfe5ea;position:relative;background:#fff;z-index:3}.flow-title[data-v-121493f2]{position:absolute;left:50%;top:7px;-webkit-transform:translateX(-50%);transform:translateX(-50%);display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;-webkit-box-align:center;-ms-flex-align:center;align-items:center;line-height:18px;max-width:280px}.flow-title strong[data-v-121493f2]{font-size:14px;font-weight:600;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.flow-title small[data-v-121493f2]{font-size:10px;color:#7d8b96}.run-dot[data-v-121493f2]{width:7px;height:7px;border-radius:50%;position:absolute;top:-2px;right:-11px}.run-dot.online[data-v-121493f2],.status.online[data-v-121493f2]{background:#52c41a}.run-dot.offline[data-v-121493f2],.status.offline[data-v-121493f2]{background:#aab4bc}.toolbar-actions[data-v-121493f2],.toolbar-leading[data-v-121493f2]{position:absolute;top:0;height:52px;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:7px;padding:0 12px}.toolbar-leading[data-v-121493f2]{left:0}.toolbar-actions[data-v-121493f2]{right:0;-webkit-box-pack:end;-ms-flex-pack:end;justify-content:flex-end}.toolbar-actions .ant-btn[data-v-121493f2],.toolbar-leading .ant-btn[data-v-121493f2]{width:32px;height:32px;color:#5f6f7d;border-color:#d9e0e5;-webkit-box-shadow:none;box-shadow:none;display:-webkit-inline-box;display:-ms-inline-flexbox;display:inline-flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center}.toolbar-actions .ant-btn-primary[data-v-121493f2],.toolbar-leading .ant-btn-primary[data-v-121493f2]{border-color:#1890ff}.flow-toolbar[data-v-121493f2] .ant-btn>.anticon{display:-webkit-inline-box;display:-ms-inline-flexbox;display:inline-flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center;line-height:0;vertical-align:0}.flow-toolbar[data-v-121493f2] .ant-btn>.anticon>svg{display:block}.toolbar-actions .toolbar-text-button[data-v-121493f2]{min-width:72px}.toolbar-divider[data-v-121493f2]{width:1px;height:22px;background:#dfe5ea;margin:0 2px}.header-confirm-actions[data-v-121493f2]{height:32px;margin-left:2px;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:7px}.flow-toolbar .header-confirm-actions .ant-btn[data-v-121493f2]{width:32px;height:32px;padding:0;border:1px solid #d9e0e5;background:#fff;font-size:15px}.flow-toolbar .header-confirm-actions .header-save[data-v-121493f2]{color:#1890ff}.flow-toolbar .header-confirm-actions .header-save[data-v-121493f2]:hover{border-color:#1890ff;background:#e6f7ff}.flow-toolbar .header-confirm-actions .header-cancel[data-v-121493f2]{color:#f5222d}.flow-toolbar .header-confirm-actions .header-cancel[data-v-121493f2]:hover{border-color:#ff7875;background:#fff1f0}.data-point-selector[data-v-121493f2]{height:auto;min-height:40px;padding:8px 11px;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:8px;text-align:left;color:#334e5c}.data-point-selector span[data-v-121493f2]{-webkit-box-flex:1;-ms-flex:1;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.data-point-selector .anticon-right[data-v-121493f2]{color:#9aa7b1}.flow-workspace[data-v-121493f2]{height:calc(100% - 52px);display:-webkit-box;display:-ms-flexbox;display:flex;min-width:0;background:#fff}.component-palette[data-v-121493f2]{width:400px;-ms-flex:0 0 400px;flex:0 0 400px;border-right:1px solid #d9e0e5;background:#f8fafb;overflow:hidden;z-index:2;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column}.component-palette[data-v-121493f2],.panel-header[data-v-121493f2]{-webkit-box-flex:0;display:-webkit-box;display:-ms-flexbox;display:flex}.panel-header[data-v-121493f2]{height:42px;-ms-flex:0 0 42px;flex:0 0 42px;padding:0 6px 0 14px;border-bottom:1px solid #dfe5ea;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;color:#253b4a}.panel-header .ant-btn[data-v-121493f2]{height:32px;width:32px;color:#81909b}.panel-header-actions[data-v-121493f2]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center}.palette-body[data-v-121493f2]{display:-webkit-box;display:-ms-flexbox;display:flex;min-height:0;-webkit-box-flex:1;-ms-flex:1;flex:1}.palette-categories[data-v-121493f2]{width:48px;-webkit-box-flex:0;-ms-flex:0 0 48px;flex:0 0 48px;padding:6px 4px;border-right:1px solid #dce4e9;background:#fff;overflow-y:auto}.palette-categories button[data-v-121493f2]{position:relative;width:40px;height:42px;margin-bottom:5px;padding:0;border:1px solid transparent;border-radius:4px;background:transparent;color:#71818c;cursor:pointer;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center}.palette-categories button.active[data-v-121493f2],.palette-categories button[data-v-121493f2]:hover{color:#1677ff;background:#e6f4ff;border-color:#91caff}.palette-categories button .anticon[data-v-121493f2]{font-size:18px}.palette-categories button span[data-v-121493f2]{position:absolute;bottom:0;min-width:14px;padding:0 2px;border-radius:7px;background:#eef1f4;color:#6f7e89;font-size:9px;line-height:14px}.palette-categories button.active span[data-v-121493f2]{background:#1677ff}.palette-content[data-v-121493f2]{-webkit-box-flex:1;-ms-flex:1;flex:1;min-width:0;overflow-y:auto;padding:8px 10px 14px}.palette-search[data-v-121493f2]{width:100%;margin-bottom:8px}.palette-heading[data-v-121493f2]{height:30px;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;font-weight:600;font-size:13px;color:#324656}.palette-heading[data-v-121493f2],.palette-heading>span[data-v-121493f2]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center}.palette-heading>span[data-v-121493f2]{gap:7px;min-width:0}.palette-heading small[data-v-121493f2]{font-weight:400;color:#8a98a3}.palette-grid[data-v-121493f2]{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));margin-top:5px}.palette-node[data-v-121493f2]{position:relative;height:66px;min-width:0;border:1px solid #b8c7d1;border-radius:5px;background:#e6f7ff;display:grid;grid-template-columns:34px minmax(0,1fr);-webkit-box-align:center;-ms-flex-align:center;align-items:center;color:#203746;cursor:pointer;padding:7px 8px;text-align:left;-webkit-transition:border-color .15s,-webkit-box-shadow .15s,-webkit-transform .15s;transition:border-color .15s,-webkit-box-shadow .15s,-webkit-transform .15s;transition:border-color .15s,box-shadow .15s,transform .15s;transition:border-color .15s,box-shadow .15s,transform .15s,-webkit-box-shadow .15s,-webkit-transform .15s}.palette-node[data-v-121493f2]:hover{border-color:#1677ff;-webkit-box-shadow:0 3px 9px rgba(22,119,255,.14);box-shadow:0 3px 9px rgba(22,119,255,.14)}.palette-node[data-v-121493f2]:disabled{cursor:not-allowed;opacity:.46;-webkit-box-shadow:none;box-shadow:none;-webkit-transform:none;transform:none}.palette-node.category-filter[data-v-121493f2]{background:#fffbe6}.palette-node.category-action[data-v-121493f2],.palette-node.category-ci[data-v-121493f2],.palette-node.category-ism[data-v-121493f2]{background:#f6ffed}.palette-node.category-external[data-v-121493f2],.palette-node.category-iot[data-v-121493f2]{background:#fff2e8}.palette-node.category-common[data-v-121493f2],.palette-node.category-flow[data-v-121493f2],.palette-node.category-knowledge[data-v-121493f2]{background:#f9f0ff}.palette-node.category-ai[data-v-121493f2]{background:#e6f4ff}.palette-node.category-file[data-v-121493f2],.palette-node.category-stats[data-v-121493f2],.palette-node.category-storage[data-v-121493f2]{background:#f0f5ff}.palette-node .node-icon[data-v-121493f2]{width:28px;height:28px;border-radius:5px;background:rgba(255,255,255,.72);display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center;color:#526575;font-size:15px}.node-copy[data-v-121493f2]{min-width:0;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;gap:3px}.node-copy small[data-v-121493f2],.node-copy strong[data-v-121493f2]{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.node-copy strong[data-v-121493f2]{font-weight:600;color:#203746}.node-copy small[data-v-121493f2]{font-size:9px;color:#71838f}.node-lock[data-v-121493f2]{position:absolute;right:5px;top:5px;color:#8c8c8c;font-size:10px}.collapsed-panel[data-v-121493f2]{width:28px;-webkit-box-flex:0;-ms-flex:0 0 28px;flex:0 0 28px;background:#fff;color:#667985;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center;gap:9px;cursor:pointer;-webkit-transition:background .2s,color .2s;transition:background .2s,color .2s;z-index:2}.collapsed-panel[data-v-121493f2]:hover{background:#e6f4ff;color:#1677ff}.collapsed-panel span[data-v-121493f2]{font-size:10px;letter-spacing:2px;-webkit-writing-mode:vertical-rl;-ms-writing-mode:tb-rl;writing-mode:vertical-rl}.collapsed-panel-left[data-v-121493f2]{border-right:1px solid #91caff}.collapsed-panel-right[data-v-121493f2]{border-left:1px solid #91caff}.designer[data-v-121493f2]{position:relative;min-width:320px;-webkit-box-flex:1;-ms-flex:1;flex:1;overflow:hidden}.graph[data-v-121493f2]{height:100%;width:100%}.canvas-hint[data-v-121493f2]{position:absolute;left:16px;bottom:14px;color:#8795a1;font-size:11px;pointer-events:none}.node-action-toolbar[data-v-121493f2]{position:absolute;z-index:8;display:-webkit-box;display:-ms-flexbox;display:flex;gap:6px;white-space:nowrap;pointer-events:auto}.node-action-toolbar[data-v-121493f2],.node-action-toolbar .ant-btn[data-v-121493f2]{-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center}.node-action-toolbar .ant-btn[data-v-121493f2]{width:32px;height:32px;min-width:32px;padding:0;border:2px solid #fff;border-radius:50%!important;color:#fff;-webkit-box-shadow:0 2px 7px rgba(31,50,64,.2);box-shadow:0 2px 7px rgba(31,50,64,.2);display:-webkit-inline-box;display:-ms-inline-flexbox;display:inline-flex;line-height:1}.node-action-toolbar[data-v-121493f2] .ant-btn>.anticon{display:-webkit-inline-box;display:-ms-inline-flexbox;display:inline-flex;width:14px;height:14px;margin:0;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center;line-height:0;font-size:14px;vertical-align:0}.node-action-toolbar[data-v-121493f2] .ant-btn>.anticon>svg{display:block;width:14px;height:14px}.node-action-toolbar .node-action-delete[data-v-121493f2],.node-action-toolbar .node-action-edit[data-v-121493f2]{background:#ff6b72;border-color:#fff;color:#fff}.node-action-toolbar .node-action-run[data-v-121493f2]{background:#4096ff;border-color:#fff;color:#fff}.node-action-toolbar .node-action-only[data-v-121493f2]{background:#e9a02f;border-color:#fff;color:#fff}.node-action-toolbar .ant-btn[data-v-121493f2]:focus,.node-action-toolbar .ant-btn[data-v-121493f2]:hover{color:#fff;-webkit-filter:brightness(.96);filter:brightness(.96);border-color:#fff}.node-action-toolbar .ant-btn[disabled][data-v-121493f2]{color:#fff;opacity:.48;background:#9aa7b1;border-color:#fff}.flow-properties[data-v-121493f2]{width:410px;-webkit-box-flex:0;-ms-flex:0 0 410px;flex:0 0 410px;border-left:1px solid #d9e0e5;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;min-height:0;z-index:2}.properties-content[data-v-121493f2]{-webkit-box-flex:1;-ms-flex:1;flex:1;overflow-y:auto;padding:14px 16px 24px}.properties-content[data-v-121493f2] .ant-form-item{margin-bottom:14px}.properties-content[data-v-121493f2] .ant-form-item-label{padding-bottom:3px}.properties-content[data-v-121493f2] .ant-form-item-label label{font-size:12px}.properties-content[data-v-121493f2] .ant-form-explain{font-size:11px;line-height:17px;margin-top:3px}.endpoint-router-toolbar[data-v-121493f2]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;margin:4px 0 10px;color:#334e5c;font-size:12px}.endpoint-router-list[data-v-121493f2]{margin-bottom:14px}.endpoint-router-list[data-v-121493f2] .ant-list-item{padding:6px 8px}.endpoint-router-row[data-v-121493f2]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;gap:8px;width:100%}.endpoint-router-label[data-v-121493f2]{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#526575;font-size:11px}.flow-row[data-v-121493f2]{width:100%;height:46px;padding:0 12px;border:0;border-bottom:1px solid #edf0f2;background:#fff;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:9px;cursor:pointer;text-align:left}.flow-row.active[data-v-121493f2],.flow-row[data-v-121493f2]:hover{background:#edf5ff}.flow-name[data-v-121493f2]{-webkit-box-flex:1;-ms-flex:1;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.status[data-v-121493f2]{width:8px;height:8px;border-radius:50%}.delete[data-v-121493f2]{opacity:0;color:#d4380d}.flow-row:hover .delete[data-v-121493f2]{opacity:1}.flow-debug-drawer[data-v-121493f2] .ant-drawer-header{padding:13px 18px}.flow-debug-drawer[data-v-121493f2] .ant-drawer-body{height:calc(100% - 55px);padding:0;overflow:hidden;background:#f7f9fb}.debug-drawer-content[data-v-121493f2]{height:100%;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;overflow:hidden}.debug-drawer-toolbar[data-v-121493f2]{-webkit-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto;padding:10px 14px;border-bottom:1px solid #dfe5ea;background:#fff;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:12px}.debug-drawer-toolbar .ant-alert[data-v-121493f2]{-webkit-box-flex:1;-ms-flex:1;flex:1;padding-top:6px;padding-bottom:6px}.debug-request-response[data-v-121493f2]{-webkit-box-flex:0;-ms-flex:0 0 410px;flex:0 0 410px;min-height:0;display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #dfe5ea;background:#fff}.debug-panel[data-v-121493f2]{min-width:0;padding:12px 14px;overflow-y:auto}.debug-panel+.debug-panel[data-v-121493f2]{border-left:1px solid #dfe5ea}.debug-panel h3[data-v-121493f2],.debug-trace-panel h3[data-v-121493f2]{margin:0 0 10px;font-size:14px;color:#253b4a}.debug-panel-heading[data-v-121493f2]{height:28px;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:start;-ms-flex-align:start;align-items:flex-start;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;gap:10px}.debug-form-row[data-v-121493f2]{display:grid;grid-template-columns:1fr 1fr;gap:10px}.debug-panel[data-v-121493f2] .ant-form-item{margin-bottom:9px}.debug-panel[data-v-121493f2] .ant-form-item-label{padding-bottom:2px;line-height:18px}.debug-panel[data-v-121493f2] .ant-form-item-label label{font-size:12px}.debug-code-input[data-v-121493f2]{font-family:Consolas,Courier New,monospace;font-size:12px;line-height:1.55}.debug-response-panel[data-v-121493f2]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column}.debug-json-output[data-v-121493f2]{-webkit-box-flex:1;-ms-flex:1;flex:1;min-height:280px;margin:0;padding:12px;border-radius:4px;background:#17212b;color:#e8edf1;overflow:auto;font-family:Consolas,Courier New,monospace;font-size:12px;line-height:1.55;white-space:pre-wrap;word-break:break-word}.debug-response-panel>.ant-empty[data-v-121493f2]{margin:auto}.debug-trace-panel[data-v-121493f2]{-webkit-box-flex:1;-ms-flex:1;flex:1;min-height:0;padding:12px 14px 28px;overflow-y:auto}.debug-trace-panel>.debug-panel-heading[data-v-121493f2]{height:30px}.debug-trace-title[data-v-121493f2]{width:100%;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:8px;min-width:0}.debug-trace-title strong[data-v-121493f2]{max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.debug-trace-title code[data-v-121493f2]{color:#6f7f89;font-size:11px}.debug-trace-title small[data-v-121493f2]{margin-left:auto;color:#7b8993}.debug-trace-success[data-v-121493f2]{color:#52c41a}.debug-trace-error[data-v-121493f2]{color:#f5222d}.debug-trace-running[data-v-121493f2]{color:#1890ff}.debug-event-detail[data-v-121493f2]{display:grid;grid-template-columns:1fr 1fr;gap:10px}.debug-event-detail>.ant-alert[data-v-121493f2],.debug-event-detail>div[data-v-121493f2]:nth-child(3){grid-column:1/-1}.debug-event-detail strong[data-v-121493f2]{display:block;margin-bottom:5px;color:#526575;font-size:12px}.debug-event-detail pre[data-v-121493f2]{min-height:74px;max-height:220px;margin:0;padding:9px;border:1px solid #e2e8ed;border-radius:4px;background:#f7f9fb;overflow:auto;font-family:Consolas,Courier New,monospace;font-size:11px;line-height:1.5;white-space:pre-wrap;word-break:break-word}.debug-source-select[data-v-121493f2]{width:100%;margin:8px 0 12px}.debug-realtime-card[data-v-121493f2]{padding:14px;border:1px solid #b7eb8f;border-radius:5px;background:#f6ffed}.debug-realtime-value[data-v-121493f2]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:baseline;-ms-flex-align:baseline;align-items:baseline;gap:8px;padding-bottom:12px;border-bottom:1px solid #d9f7be}.debug-realtime-value span[data-v-121493f2]{color:#5f6f62;font-size:12px}.debug-realtime-value strong[data-v-121493f2]{max-width:260px;color:#389e0d;font-size:25px;line-height:32px;overflow:hidden;text-overflow:ellipsis}.debug-realtime-value em[data-v-121493f2]{color:#708070;font-size:12px;font-style:normal}.debug-realtime-card dl[data-v-121493f2]{display:grid;grid-template-columns:74px minmax(0,1fr);gap:6px 10px;margin:12px 0}.debug-realtime-card dt[data-v-121493f2]{color:#718076;font-size:12px}.debug-realtime-card dd[data-v-121493f2]{margin:0;color:#334e3b;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.debug-payload-title[data-v-121493f2]{display:block;margin:10px 0 5px;color:#52675a;font-size:12px}.debug-realtime-payload[data-v-121493f2]{max-height:140px;margin:0;padding:9px;border-radius:4px;background:#17212b;color:#e8edf1;overflow:auto;font-family:Consolas,Courier New,monospace;font-size:11px;line-height:1.5;white-space:pre-wrap;word-break:break-word}@media(max-width:1280px){.component-palette[data-v-121493f2],.flow-properties[data-v-121493f2]{width:350px;-ms-flex-preferred-size:350px;flex-basis:350px}.flow-title[data-v-121493f2]{max-width:210px}.palette-node[data-v-121493f2]{height:62px}}@media(max-width:1100px){.flow-title[data-v-121493f2]{display:none}}@media(max-width:900px){.component-palette[data-v-121493f2]{width:310px;-ms-flex-preferred-size:310px;flex-basis:310px}.palette-grid[data-v-121493f2]{grid-template-columns:1fr}.flow-properties[data-v-121493f2]{width:310px;-ms-flex-preferred-size:310px;flex-basis:310px}.toolbar-actions[data-v-121493f2],.toolbar-leading[data-v-121493f2]{gap:3px;padding:0 6px}.toolbar-actions .ant-btn[data-v-121493f2],.toolbar-leading .ant-btn[data-v-121493f2]{width:28px;height:28px}.flow-title small[data-v-121493f2]{display:none}}@media(max-width:900px){.toolbar-actions .toolbar-text-button[data-v-121493f2]{width:auto;min-width:62px;padding:0 8px}.debug-request-response[data-v-121493f2]{grid-template-columns:1fr;-ms-flex-preferred-size:620px;flex-basis:620px;overflow-y:auto}.debug-panel+.debug-panel[data-v-121493f2]{border-left:0;border-top:1px solid #dfe5ea}.debug-event-detail[data-v-121493f2]{grid-template-columns:1fr}.debug-event-detail>.ant-alert[data-v-121493f2],.debug-event-detail>div[data-v-121493f2]:nth-child(3){grid-column:auto}}.flow-page[data-v-121493f2]{background:#eef2f4;color:#21313c}.flow-toolbar[data-v-121493f2]{height:64px;background:#172533;border-bottom:1px solid #0f1a24;-webkit-box-shadow:0 3px 12px rgba(16,33,47,.16);box-shadow:0 3px 12px rgba(16,33,47,.16)}.toolbar-actions[data-v-121493f2],.toolbar-leading[data-v-121493f2]{height:64px;gap:6px;padding:0 16px}.toolbar-actions .ant-btn[data-v-121493f2],.toolbar-leading .ant-btn[data-v-121493f2]{width:34px;height:34px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.07);color:#d7e0e6;border-radius:9px;-webkit-transition:background .16s,border-color .16s,color .16s;transition:background .16s,border-color .16s,color .16s}.toolbar-actions .ant-btn[data-v-121493f2]:hover,.toolbar-leading .ant-btn[data-v-121493f2]:hover{background:rgba(255,255,255,.14);border-color:rgba(255,255,255,.35);color:#fff}.toolbar-actions .ant-btn-primary[data-v-121493f2],.toolbar-leading .ant-btn-primary[data-v-121493f2]{background:#0f9d8c;border-color:#0f9d8c;color:#fff;-webkit-box-shadow:0 4px 10px rgba(15,157,140,.24);box-shadow:0 4px 10px rgba(15,157,140,.24)}.toolbar-leading .toolbar-back[data-v-121493f2]{background:transparent;border-color:transparent;color:#aebdc7}.toolbar-leading .toolbar-back[data-v-121493f2]:hover{background:rgba(255,255,255,.09);border-color:transparent;color:#fff}.flow-toolbar[data-v-121493f2] .ant-btn>.anticon{font-size:15px}.toolbar-divider[data-v-121493f2]{height:24px;background:rgba(255,255,255,.16);margin:0 5px}.flow-title[data-v-121493f2]{top:11px;max-width:420px;line-height:1}.flow-title-main[data-v-121493f2]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:9px;max-width:100%}.flow-title-main strong[data-v-121493f2]{font-size:15px;font-weight:650;letter-spacing:.1px;color:#f5f8fa;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.flow-title-meta[data-v-121493f2]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:8px;margin-top:7px;color:#9fb0bb}.flow-title-meta small[data-v-121493f2]{font-size:10px;color:#9fb0bb}.flow-meta-divider[data-v-121493f2]{width:3px;height:3px;border-radius:50%;background:#738793}.run-dot[data-v-121493f2]{position:static;width:8px;height:8px;-webkit-box-flex:0;-ms-flex:0 0 8px;flex:0 0 8px;-webkit-box-shadow:0 0 0 3px rgba(255,255,255,.08);box-shadow:0 0 0 3px rgba(255,255,255,.08)}.run-dot.online[data-v-121493f2]{background:#54c98d}.run-dot.offline[data-v-121493f2]{background:#8899a4}.flow-status[data-v-121493f2]{font-size:10px;line-height:16px;padding:0 7px;border-radius:9px;letter-spacing:.1px}.flow-status.is-online[data-v-121493f2]{color:#9ce2bc;background:rgba(84,201,141,.14)}.flow-status.is-draft[data-v-121493f2]{color:#f2cf8b;background:rgba(223,168,71,.14)}.toolbar-actions .toolbar-text-button[data-v-121493f2]{width:auto;min-width:78px;padding:0 12px;color:#d7e0e6}.header-confirm-actions[data-v-121493f2]{margin-left:6px;padding-left:10px;border-left:1px solid rgba(255,255,255,.16)}.flow-toolbar .header-confirm-actions .ant-btn[data-v-121493f2]{width:34px;height:34px;background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.16)}.flow-toolbar .header-confirm-actions .header-save[data-v-121493f2]{color:#76e0b6;background:#0f9d8c;border-color:#0f9d8c}.flow-toolbar .header-confirm-actions .header-save[data-v-121493f2]:hover{background:#19b29f;border-color:#19b29f}.flow-toolbar .header-confirm-actions .header-cancel[data-v-121493f2]{color:#f09a93}.flow-toolbar .header-confirm-actions .header-cancel[data-v-121493f2]:hover{background:rgba(240,112,102,.12);border-color:rgba(240,112,102,.5)}.flow-workspace[data-v-121493f2]{height:calc(100% - 64px);gap:0;background:#eef2f4}.component-palette[data-v-121493f2]{width:316px;-ms-flex-preferred-size:316px;flex-basis:316px;border-right:1px solid #d8e0e5;background:#f7f9fa}.panel-header[data-v-121493f2]{height:52px;-ms-flex-preferred-size:52px;flex-basis:52px;padding:0 14px;border-bottom:1px solid #e1e7eb;background:#fff;color:#263943}.panel-header strong[data-v-121493f2]{font-size:13px;font-weight:650;letter-spacing:.1px}.panel-header .ant-btn[data-v-121493f2]{width:30px;color:#8b9ba5}.palette-body[data-v-121493f2]{background:#f7f9fa}.palette-categories[data-v-121493f2]{width:54px;-ms-flex-preferred-size:54px;flex-basis:54px;padding:10px 6px;border-right:1px solid #e1e7eb;background:#f1f4f5}.palette-categories button[data-v-121493f2]{width:42px;height:44px;margin-bottom:6px;border-radius:10px;color:#82929c}.palette-categories button.active[data-v-121493f2],.palette-categories button[data-v-121493f2]:hover{color:#0f8f81;background:#e2f4f0;border-color:#b2dfd7;-webkit-box-shadow:none;box-shadow:none}.palette-categories button .anticon[data-v-121493f2]{font-size:17px}.palette-categories button span[data-v-121493f2]{right:2px;bottom:1px;background:#dde5e8;color:#70828c;border-radius:8px}.palette-categories button.active span[data-v-121493f2]{background:#0f9d8c;color:#fff}.palette-content[data-v-121493f2]{padding:14px 12px 18px}.palette-search[data-v-121493f2]{height:36px;margin-bottom:16px;border-radius:9px;background:#fff;border-color:#d8e1e5}.palette-search[data-v-121493f2]:focus{border-color:#72c9bd;-webkit-box-shadow:0 0 0 2px rgba(15,157,140,.11);box-shadow:0 0 0 2px rgba(15,157,140,.11)}.palette-heading[data-v-121493f2]{height:26px;margin-bottom:6px;color:#334954}.palette-heading>span[data-v-121493f2]{gap:8px}.palette-heading>span .anticon[data-v-121493f2]{color:#0f9d8c}.palette-heading small[data-v-121493f2]{color:#91a1aa}.palette-grid[data-v-121493f2]{grid-template-columns:1fr;gap:8px;margin-top:0}.palette-node[data-v-121493f2]{height:58px;border:1px solid #dde5e8;border-left:3px solid #9bb0b8;border-radius:9px;background:#fff;grid-template-columns:36px minmax(0,1fr);padding:8px 10px;-webkit-box-shadow:0 1px 2px rgba(29,49,61,.03);box-shadow:0 1px 2px rgba(29,49,61,.03);-webkit-transition:border-color .16s,-webkit-box-shadow .16s,-webkit-transform .16s;transition:border-color .16s,-webkit-box-shadow .16s,-webkit-transform .16s;transition:border-color .16s,box-shadow .16s,transform .16s;transition:border-color .16s,box-shadow .16s,transform .16s,-webkit-box-shadow .16s,-webkit-transform .16s}.palette-node[data-v-121493f2]:hover{border-color:#8ecfc4;border-left-color:#0f9d8c;-webkit-box-shadow:0 5px 14px rgba(29,91,87,.11);box-shadow:0 5px 14px rgba(29,91,87,.11);-webkit-transform:translateY(-1px);transform:translateY(-1px)}.palette-node.category-endpoint[data-v-121493f2],.palette-node.category-ism[data-v-121493f2]{border-left-color:#0f9d8c}.palette-node.category-filter[data-v-121493f2]{border-left-color:#c58b18}.palette-node.category-transform[data-v-121493f2]{border-left-color:#5176a8}.palette-node.category-action[data-v-121493f2]{border-left-color:#559c3b}.palette-node.category-external[data-v-121493f2]{border-left-color:#c86c32}.palette-node.category-common[data-v-121493f2],.palette-node.category-flow[data-v-121493f2]{border-left-color:#7867a8}.palette-node.category-action[data-v-121493f2],.palette-node.category-ai[data-v-121493f2],.palette-node.category-common[data-v-121493f2],.palette-node.category-external[data-v-121493f2],.palette-node.category-file[data-v-121493f2],.palette-node.category-filter[data-v-121493f2],.palette-node.category-flow[data-v-121493f2],.palette-node.category-ism[data-v-121493f2],.palette-node.category-stats[data-v-121493f2],.palette-node.category-storage[data-v-121493f2]{background:#fff}.palette-node .node-icon[data-v-121493f2]{width:30px;height:30px;border-radius:8px;background:#f0f4f5;color:#536975;font-size:14px}.node-copy[data-v-121493f2]{gap:2px}.node-copy strong[data-v-121493f2]{font-size:12px;color:#253b46}.node-copy small[data-v-121493f2]{font-size:10px;color:#82929d}.node-lock[data-v-121493f2]{right:8px;top:8px;color:#9aa7ae}.designer[data-v-121493f2]{min-width:340px;background:#f4f6f8}.graph[data-v-121493f2]{background:#f4f6f8}.canvas-toolbar[data-v-121493f2]{position:absolute;top:14px;left:16px;right:16px;height:36px;gap:10px;pointer-events:auto;color:#647681;z-index:3}.canvas-toolbar[data-v-121493f2],.canvas-toolbar-label[data-v-121493f2]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center}.canvas-toolbar-label[data-v-121493f2]{-webkit-box-sizing:border-box;box-sizing:border-box;gap:7px;height:30px;padding:0 10px;border:1px solid #dce4e8;border-radius:8px;background:rgba(255,255,255,.84);-webkit-box-shadow:0 2px 7px rgba(34,56,68,.05);box-shadow:0 2px 7px rgba(34,56,68,.05);font-size:11px;font-weight:600}.canvas-toolbar-label .anticon[data-v-121493f2]{color:#0f9d8c;font-size:14px}.debug-playback-status[data-v-121493f2]{-webkit-box-sizing:border-box;box-sizing:border-box;min-width:170px;max-width:360px;height:30px;-webkit-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto;padding:0 10px;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:7px;border:1px solid #b9d5ef;border-radius:8px;background:rgba(246,251,255,.94);-webkit-box-shadow:0 2px 7px rgba(34,56,68,.05);box-shadow:0 2px 7px rgba(34,56,68,.05);color:#34576e;font-size:11px;line-height:1;overflow:hidden}.debug-playback-status strong[data-v-121493f2]{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600}.debug-playback-status small[data-v-121493f2]{margin-left:auto;color:#7a8d99;font-variant-numeric:tabular-nums}.debug-playback-dot[data-v-121493f2]{width:8px;height:8px;-webkit-box-flex:0;-ms-flex:0 0 8px;flex:0 0 8px;border-radius:50%;background:#1677ff;-webkit-box-shadow:0 0 0 3px rgba(22,119,255,.12);box-shadow:0 0 0 3px rgba(22,119,255,.12)}.debug-playback-status.is-playing .debug-playback-dot[data-v-121493f2]{-webkit-animation:flow-debug-status-pulse-121493f2 1s ease-in-out infinite;animation:flow-debug-status-pulse-121493f2 1s ease-in-out infinite}.debug-playback-status.is-paused[data-v-121493f2]{border-color:#e8cf91;background:rgba(255,252,242,.95)}.debug-playback-status.is-paused .debug-playback-dot[data-v-121493f2]{background:#d48806;-webkit-box-shadow:0 0 0 3px rgba(212,136,6,.12);box-shadow:0 0 0 3px rgba(212,136,6,.12)}.debug-playback-status.is-completed[data-v-121493f2]{border-color:#b7dcae;background:rgba(248,255,246,.95)}.debug-playback-status.is-completed .debug-playback-dot[data-v-121493f2]{background:#52c41a;-webkit-box-shadow:0 0 0 3px rgba(82,196,26,.12);box-shadow:0 0 0 3px rgba(82,196,26,.12)}.canvas-toolbar-divider[data-v-121493f2]{-webkit-box-flex:1;-ms-flex:1;flex:1}.canvas-toolbar .ant-btn[data-v-121493f2]{-webkit-box-sizing:border-box;box-sizing:border-box;width:30px;height:30px;padding:0;vertical-align:top;border:1px solid #dce4e8;border-radius:8px;background:rgba(255,255,255,.88);color:#71838e;-webkit-box-shadow:0 2px 7px rgba(34,56,68,.05);box-shadow:0 2px 7px rgba(34,56,68,.05)}.canvas-toolbar .ant-btn[data-v-121493f2],.canvas-toolbar .ant-btn>.anticon[data-v-121493f2]{display:-webkit-inline-box;display:-ms-inline-flexbox;display:inline-flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center}.canvas-toolbar .ant-btn>.anticon[data-v-121493f2]{line-height:1}.canvas-toolbar .ant-btn[data-v-121493f2]:hover{border-color:#8ecfc4;color:#0f8f81}.graph[data-v-121493f2] .flow-debug-node-current{-webkit-animation:flow-debug-node-pulse-121493f2 .85s ease-in-out infinite;animation:flow-debug-node-pulse-121493f2 .85s ease-in-out infinite}.graph[data-v-121493f2] .flow-debug-node-current.flow-debug-node-waiting{-webkit-animation-name:flow-debug-node-waiting-pulse-121493f2;animation-name:flow-debug-node-waiting-pulse-121493f2}.graph[data-v-121493f2] .flow-debug-node-current.flow-debug-node-error{-webkit-animation-name:flow-debug-node-error-pulse-121493f2;animation-name:flow-debug-node-error-pulse-121493f2}.graph[data-v-121493f2] .flow-debug-edge-current .x6-edge-path{-webkit-animation:flow-debug-edge-move-121493f2 .65s linear infinite;animation:flow-debug-edge-move-121493f2 .65s linear infinite}.graph[data-v-121493f2] .flow-debug-playback-paused,.graph[data-v-121493f2] .flow-debug-playback-paused .x6-edge-path{-webkit-animation-play-state:paused!important;animation-play-state:paused!important}@-webkit-keyframes flow-debug-status-pulse-121493f2{0%,to{opacity:.55;-webkit-transform:scale(.82);transform:scale(.82)}50%{opacity:1;-webkit-transform:scale(1.12);transform:scale(1.12)}}@keyframes flow-debug-status-pulse-121493f2{0%,to{opacity:.55;-webkit-transform:scale(.82);transform:scale(.82)}50%{opacity:1;-webkit-transform:scale(1.12);transform:scale(1.12)}}@-webkit-keyframes flow-debug-node-pulse-121493f2{0%,to{-webkit-filter:drop-shadow(0 0 1px rgba(22,119,255,.22));filter:drop-shadow(0 0 1px rgba(22,119,255,.22))}50%{-webkit-filter:drop-shadow(0 0 8px rgba(22,119,255,.72));filter:drop-shadow(0 0 8px rgba(22,119,255,.72))}}@keyframes flow-debug-node-pulse-121493f2{0%,to{-webkit-filter:drop-shadow(0 0 1px rgba(22,119,255,.22));filter:drop-shadow(0 0 1px rgba(22,119,255,.22))}50%{-webkit-filter:drop-shadow(0 0 8px rgba(22,119,255,.72));filter:drop-shadow(0 0 8px rgba(22,119,255,.72))}}@-webkit-keyframes flow-debug-node-waiting-pulse-121493f2{0%,to{-webkit-filter:drop-shadow(0 0 1px rgba(212,136,6,.2));filter:drop-shadow(0 0 1px rgba(212,136,6,.2))}50%{-webkit-filter:drop-shadow(0 0 8px rgba(212,136,6,.75));filter:drop-shadow(0 0 8px rgba(212,136,6,.75))}}@keyframes flow-debug-node-waiting-pulse-121493f2{0%,to{-webkit-filter:drop-shadow(0 0 1px rgba(212,136,6,.2));filter:drop-shadow(0 0 1px rgba(212,136,6,.2))}50%{-webkit-filter:drop-shadow(0 0 8px rgba(212,136,6,.75));filter:drop-shadow(0 0 8px rgba(212,136,6,.75))}}@-webkit-keyframes flow-debug-node-error-pulse-121493f2{0%,to{-webkit-filter:drop-shadow(0 0 1px rgba(245,34,45,.2));filter:drop-shadow(0 0 1px rgba(245,34,45,.2))}50%{-webkit-filter:drop-shadow(0 0 8px rgba(245,34,45,.72));filter:drop-shadow(0 0 8px rgba(245,34,45,.72))}}@keyframes flow-debug-node-error-pulse-121493f2{0%,to{-webkit-filter:drop-shadow(0 0 1px rgba(245,34,45,.2));filter:drop-shadow(0 0 1px rgba(245,34,45,.2))}50%{-webkit-filter:drop-shadow(0 0 8px rgba(245,34,45,.72));filter:drop-shadow(0 0 8px rgba(245,34,45,.72))}}@-webkit-keyframes flow-debug-edge-move-121493f2{to{stroke-dashoffset:-32}}@keyframes flow-debug-edge-move-121493f2{to{stroke-dashoffset:-32}}.canvas-status[data-v-121493f2]{position:absolute;left:16px;bottom:14px;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:7px;color:#8b9aa3;font-size:10px;pointer-events:none}.canvas-status-dot[data-v-121493f2]{width:6px;height:6px;border-radius:50%;background:#9ab0b8}.node-action-toolbar[data-v-121493f2]{gap:5px;padding:5px;border:1px solid rgba(202,214,219,.9);border-radius:12px;background:rgba(255,255,255,.96);-webkit-box-shadow:0 8px 18px rgba(32,54,67,.13);box-shadow:0 8px 18px rgba(32,54,67,.13)}.node-action-toolbar .ant-btn[data-v-121493f2]{width:28px;height:28px;min-width:28px;border:0;border-radius:8px!important;color:#526874;-webkit-box-shadow:none;box-shadow:none}.node-action-toolbar .node-action-edit[data-v-121493f2]{background:#e4f3f0;color:#0e887a}.node-action-toolbar .node-action-delete[data-v-121493f2]{background:#fff0ee;color:#c4544b}.node-action-toolbar .node-action-run[data-v-121493f2]{background:#edf3fb;color:#5278a4}.node-action-toolbar .node-action-only[data-v-121493f2]{background:#fff6e5;color:#b37b19}.node-action-toolbar .ant-btn[data-v-121493f2]:hover{-webkit-filter:none;filter:none;-webkit-transform:translateY(-1px);transform:translateY(-1px)}.node-action-toolbar .ant-btn[disabled][data-v-121493f2]{color:#9ca9af;background:#f0f2f3;opacity:1}.flow-properties[data-v-121493f2]{width:360px;-ms-flex-preferred-size:360px;flex-basis:360px;border-left:1px solid #d8e0e5;background:#fff}.properties-content[data-v-121493f2]{padding:18px 18px 28px;background:#fff}.properties-content[data-v-121493f2] .ant-form-item{margin-bottom:16px}.properties-content[data-v-121493f2] .ant-form-item-label label{font-size:11px;font-weight:600;color:#607580}.properties-content[data-v-121493f2] .ant-input,.properties-content[data-v-121493f2] .ant-input-number,.properties-content[data-v-121493f2] .ant-select-selection{border-radius:8px;border-color:#d8e2e6;min-height:36px}.properties-content[data-v-121493f2] .ant-input:focus,.properties-content[data-v-121493f2] .ant-select-focused .ant-select-selection{border-color:#72c9bd;-webkit-box-shadow:0 0 0 2px rgba(15,157,140,.1);box-shadow:0 0 0 2px rgba(15,157,140,.1)}.data-point-selector[data-v-121493f2]{min-height:38px;border-radius:8px;border-color:#d8e2e6;background:#fbfcfc}.data-point-selector[data-v-121493f2]:hover{border-color:#72c9bd;color:#0f8f81}.endpoint-router-toolbar[data-v-121493f2]{color:#334954}.endpoint-router-list[data-v-121493f2]{border-color:#e0e7ea;border-radius:8px;overflow:hidden}.collapsed-panel[data-v-121493f2]{width:30px;-ms-flex-preferred-size:30px;flex-basis:30px;background:#f8fafb;color:#81929b}.collapsed-panel[data-v-121493f2]:hover{background:#e2f4f0;color:#0f8f81}.collapsed-panel-left[data-v-121493f2]{border-right:1px solid #bfded8}.collapsed-panel-right[data-v-121493f2]{border-left:1px solid #bfded8}.flow-list-page[data-v-121493f2]{height:100%;padding:22px 24px;background:#eef2f4}.flow-list-actions[data-v-121493f2]{margin-bottom:16px;gap:8px}.flow-list-page[data-v-121493f2] .ant-table-wrapper{border:1px solid #dde5e8;border-radius:10px;-webkit-box-shadow:0 4px 16px rgba(25,46,60,.05);box-shadow:0 4px 16px rgba(25,46,60,.05);overflow:hidden}.flow-list-page[data-v-121493f2] .ant-table-thead>tr>th{padding:12px 14px;background:#f7f9fa;border-bottom-color:#e1e7eb;color:#536874}.flow-list-page[data-v-121493f2] .ant-table-tbody>tr>td{padding:11px 14px;background:#fff}.flow-list-page[data-v-121493f2] .ant-table-tbody>tr:hover>td{background:#f4fbf9}.toolbar-leading[data-v-121493f2]{max-width:calc(100% - 190px);overflow-x:auto;overflow-y:hidden;white-space:nowrap;scrollbar-width:none}.toolbar-leading[data-v-121493f2]::-webkit-scrollbar{display:none}.toolbar-leading .toolbar-command[data-v-121493f2]{width:auto;min-width:68px;padding:0 10px;border-radius:8px;font-size:12px}.toolbar-leading .toolbar-command.ant-btn-primary[data-v-121493f2]{min-width:76px}.toolbar-leading .toolbar-command[data-v-121493f2] .anticon+span{margin-left:6px}.flow-toolbar .header-confirm-actions .toolbar-command[data-v-121493f2]{width:auto;min-width:68px;padding:0 11px;border-radius:8px}.flow-toolbar .header-confirm-actions .header-save[data-v-121493f2]{color:#fff}@media(max-width:1600px){.flow-title[data-v-121493f2]{display:none}}@media(max-width:1280px){.component-palette[data-v-121493f2]{width:286px;-ms-flex-preferred-size:286px;flex-basis:286px}.flow-properties[data-v-121493f2]{width:330px;-ms-flex-preferred-size:330px;flex-basis:330px}.flow-title[data-v-121493f2]{max-width:280px}}@media(max-width:900px){.component-palette[data-v-121493f2]{width:270px;-ms-flex-preferred-size:270px;flex-basis:270px}.flow-properties[data-v-121493f2]{width:300px;-ms-flex-preferred-size:300px;flex-basis:300px}.toolbar-actions[data-v-121493f2],.toolbar-leading[data-v-121493f2]{padding:0 8px}.toolbar-actions .ant-btn[data-v-121493f2],.toolbar-leading .ant-btn[data-v-121493f2]{height:30px}.toolbar-actions .ant-btn[data-v-121493f2],.toolbar-leading .toolbar-back[data-v-121493f2]{width:30px}.toolbar-leading .toolbar-command[data-v-121493f2]{width:auto}.flow-title[data-v-121493f2]{max-width:250px}.flow-title-meta[data-v-121493f2]{display:none}.canvas-toolbar[data-v-121493f2]{left:10px;right:10px}.debug-playback-status[data-v-121493f2]{min-width:110px;max-width:210px}}
</style>

