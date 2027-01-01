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
                                      <AppIcon name="double-right">
                                      </AppIcon>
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
                                              <template :key="item.category" v-for="item in catalogCategories">
                                                <a-tooltip placement="right" >
                                                  <template #title>
                                                    {{ categoryLabel(item.category) }}（{{ item.count }}）</template>
                                                    <button :class="{active:selectedCategory===item.category}" @click="selectCategory(item.category)">
                                                      <AppIcon :name="categoryIcon(item.category)">
                                                      </AppIcon>
                                                      <span>
                                                        {{ item.count }}</span>
                                                      </button>
                                                    </a-tooltip>
                                                  </template>
                                                </nav>
                                                <div class="palette-content">
                                                  <a-input class="palette-search" allow-clear="" :placeholder="$t('FlowManager.searchComponents')" v-model:value="paletteSearch">
                                                    <template #prefix><AppIcon name="search" >
                                                    </AppIcon></template>
                                                  </a-input>
                                                  <div class="palette-heading">
                                                    <span>
                                                      <AppIcon :name="categoryIcon(activeCatalogCategory)">
                                                      </AppIcon>
                                                      {{ activeCatalogTitle }}</span>
                                                      <small>
                                                        {{ visibleComponents.length }}</small>
                                                      </div>
                                                      <template v-if="visibleComponents.length">
                                                        <div class="palette-grid">
                                                          <template :key="item.type" v-for="item in visibleComponents">
                                                            <button class="palette-node" :class="categoryClass(componentCategory(item))" :title="item.unsafe?$t('FlowManager.unsafeComponent'):item.desc||item.type" :disabled="item.unsafe" :draggable="!item.unsafe"  @dragstart="(event) => { return startComponentDrag(item,event); }" @dragend="(event) => { draggingComponent=null; }" @click="addCatalogNode(item)">
                                                              <span class="node-icon">
                                                                <AppIcon :name="componentIcon(item)">
                                                                </AppIcon>
                                                              </span>
                                                              <span class="node-copy">
                                                                <strong>
                                                                  {{ componentLabel(item) }}</strong>
                                                                  <small>
                                                                    {{ componentSourceLabel(item) }}</small>
                                                                  </span>
                                                                  <template v-if="item.unsafe">
                                                                    <AppIcon class="node-lock" name="lock">
                                                                    </AppIcon>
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
                                                  <main class="designer" ref="__ref_designer" @dragover="(event) => { event.preventDefault(); }" @drop.prevent="dropComponent">
                                                    <div class="graph" ref="__ref_graph">
                                                    </div>
                                                    <div class="canvas-toolbar" @mousedown="(event) => { event.stopPropagation(); }" @click="(event) => { event.stopPropagation(); }">
                                                      <span class="canvas-toolbar-label">
                                                        <AppIcon name="deployment-unit">
                                                        </AppIcon>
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
                                                                    <a-input v-model:value="nodeForm.name" @change="applyNodeForm">
                                                                    </a-input>
                                                                  </a-form-item>
                                                                  <template v-if="deviceDataBindingNode">
                                                                    <a-form-item :label="deviceDataPointFieldLabel" required="" :help="deviceDataPointHelp">
                                                                      <a-button class="data-point-selector" block="" @click="openDevicePointSelector">
                                                                        <AppIcon name="database">
                                                                        </AppIcon>
                                                                        <span>
                                                                          {{ deviceDataPointDisplay||deviceDataPointPlaceholder }}</span>
                                                                          <AppIcon name="right">
                                                                          </AppIcon>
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
                                                                                <template :key="item.value" v-for="item in sharedRefOptions">
                                                                                  <a-select-option :value="item.value" >
                                                                                    {{ item.label }}</a-select-option>
                                                                                  </template>
                                                                                </a-select>
                                                                              </a-form-item>
                                                                            </template>
                                                                          </template>
                                                                          <template :key="item.name" v-for="item in visibleNodeFields">
                                                                            <a-form-item :label="fieldText(item,'label')" :required="fieldIsRequired(item)" :help="fieldText(item,'desc')" >
                                                                              <FlowFieldEditor :field="item" :value="nodeForm.configuration[item.name]" :labeler="fieldLabeler" :option-labeler="fieldOptionLabeler" :rule-chain-options="flowRuleChainOptions" :node-options="fieldNodeOptions(item)" :tool-options="nodeForm.toolOptions||[]" @input="(event) => { return setNodeField(item.name,event); }">
                                                                              </FlowFieldEditor>
                                                                            </a-form-item>
                                                                          </template>
                                                                          <template v-if="selectedNodeIsEndpoint&amp;&amp;endpointRouterFields.length">
                                                                            <a-divider orientation="left">
                                                                              {{ $t('FlowManager.endpointRoute') }}</a-divider>
                                                                              <template :key="'router-'.concat(item.name)" v-for="item in endpointRouterFields">
                                                                                <a-form-item :label="fieldText(item,'label')" :required="fieldIsRequired(item)" :help="fieldText(item,'desc')" >
                                                                                  <FlowFieldEditor :field="item" :value="endpointRouterConfiguration[item.name]" :labeler="fieldLabeler" :option-labeler="fieldOptionLabeler" :rule-chain-options="flowRuleChainOptions" :node-options="flowNodeOptions" @input="(event) => { return setEndpointRouterField(item.name,event); }">
                                                                                  </FlowFieldEditor>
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
                                                                                      <template :key="item.id" v-for="item in nodeForm.routers">
                                                                                        <a-list-item >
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
                                                                                          <template :key="item" v-for="item in endpointHttpMethods">
                                                                                            <a-select-option :value="item" >
                                                                                              {{ item }}</a-select-option>
                                                                                            </template>
                                                                                          </a-select>
                                                                                        </a-form-item>
                                                                                      </template>
                                                                                      <template v-if="endpointShowFromProcessors">
                                                                                        <a-form-item :label="$t('FlowManager.endpointFromProcessors')">
                                                                                          <a-select style="width: 100%" :value="endpointFromProcessors" mode="tags" @change="(event) => { return setEndpointRouteProperty('fromProcessors',event); }">
                                                                                            <template :key="item" v-for="item in endpointProcessorOptions('inProcessors')">
                                                                                              <a-select-option :value="item" >
                                                                                                {{ item }}</a-select-option>
                                                                                              </template>
                                                                                            </a-select>
                                                                                          </a-form-item>
                                                                                        </template>
                                                                                        <template v-if="endpointShowToProcessors">
                                                                                          <a-form-item :label="$t('FlowManager.endpointToProcessors')">
                                                                                            <a-select style="width: 100%" :value="endpointToProcessors" mode="tags" @change="(event) => { return setEndpointRouteProperty('toProcessors',event); }">
                                                                                              <template :key="item" v-for="item in endpointProcessorOptions('outProcessors')">
                                                                                                <a-select-option :value="item" >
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
                                                                                                      <template :key="item" v-for="item in edgeRelations">
                                                                                                        <a-select-option :value="item" >
                                                                                                          {{ relationText(item) }}</a-select-option>
                                                                                                        </template>
                                                                                                      </a-select>
                                                                                                    </template>
                                                                                                    <template v-else>
                                                                                                      <a-select style="width: 100%" :value="edgeRelation" @change="setEdgeRelation">
                                                                                                        <template :key="item" v-for="item in edgeRelations">
                                                                                                          <a-select-option :value="item" >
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
                                                                                                          <a-input v-model:value="current.Name">
                                                                                                          </a-input>
                                                                                                        </a-form-item>
                                                                                                        <a-form-item :label="$t('FlowManager.description')">
                                                                                                          <a-textarea :rows="4" v-model:value="current.Description">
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
                                                                                                <AppIcon name="double-left">
                                                                                                </AppIcon>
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
                                                                                                        <a-drawer :title="$t('FlowManager.flows')" placement="left" :width="300" :open="flowDrawer" @close="(event) => { flowDrawer=false; }">
                                                                                                          <a-spin :spinning="loading">
                                                                                                            <template :key="item.FlowUuid" v-for="item in flows">
                                                                                                              <button class="flow-row" :class="{active:current&amp;&amp;current.FlowUuid===item.FlowUuid}"  @click="(event) => { openFlow(item),flowDrawer=false; }">
                                                                                                                <span class="status" :class="1===item.Status?'online':'offline'">
                                                                                                                </span>
                                                                                                                <span class="flow-name">
                                                                                                                  {{ item.Name }}</span>
                                                                                                                  <AppIcon class="delete" name="delete" @click.stop="removeFlow(item)">
                                                                                                                  </AppIcon>
                                                                                                                </button>
                                                                                                              </template>
                                                                                                            </a-spin>
                                                                                                          </a-drawer>
                                                                                                          <a-drawer class="flow-debug-drawer" :title="$t('FlowManager.debugTitle')" placement="right" :width="debugDrawerWidth" :open="debugVisible" :mask-closable="false" @close="closeDebug">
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
                                                                                                                            <a-select class="debug-source-select" v-model:value="debugInputKey">
                                                                                                                              <template :key="item.key" v-for="item in debugInputs">
                                                                                                                                <a-select-option :value="item.key" :disabled="!item.available" >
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
                                                                                                                                                    <template :key="''.concat(item.nodeId,'-').concat(index)" v-for="(item, index) in debugTraceGroups">
                                                                                                                                                      <a-collapse-panel >
                                                                                                                                                        <template #header>
                                                                                                                                                          <span class="debug-trace-title">
                                                                                                                                                            <AppIcon :class="debugTraceClass(item)" :name="debugTraceIcon(item)">
                                                                                                                                                            </AppIcon>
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
                                                                                                                                                          <a-modal :title="$t('FlowManager.edit')" :open="quickEditVisible" :confirm-loading="quickEditing" @cancel="(event) => { quickEditVisible=false; }" @ok="saveQuickEdit">
                                                                                                                                                            <a-form layout="vertical">
                                                                                                                                                              <a-form-item :label="$t('FlowManager.flowName')">
                                                                                                                                                                <a-input v-model:value="quickEditForm.Name">
                                                                                                                                                                </a-input>
                                                                                                                                                              </a-form-item>
                                                                                                                                                              <a-form-item :label="$t('FlowManager.description')">
                                                                                                                                                                <a-textarea :rows="3" v-model:value="quickEditForm.Description">
                                                                                                                                                                </a-textarea>
                                                                                                                                                              </a-form-item>
                                                                                                                                                            </a-form>
                                                                                                                                                          </a-modal>
                                                                                                                                                          <a-modal :title="deviceDataPointPlaceholder" :open="devicePointVisible" :mask-closable="false" @cancel="(event) => { devicePointVisible=false; }" @ok="confirmDevicePoint">
                                                                                                                                                            <a-spin :spinning="deviceCatalogLoading">
                                                                                                                                                              <a-form layout="vertical">
                                                                                                                                                                <a-form-item :label="$t('FlowManager.chooseDevice')" required="">
                                                                                                                                                                  <a-tree-select style="width: 100%" :tree-data="outputDeviceTree" :replace-fields="{value:'key',title:'text',children:'children'}" tree-default-expand-all="" show-search="" tree-node-filter-prop="title" :placeholder="$t('FlowManager.chooseDevice')" v-model:value="devicePointForm.deviceUuid" @change="selectOutputDevice">
                                                                                                                                                                  </a-tree-select>
                                                                                                                                                                </a-form-item>
                                                                                                                                                                <template v-if="!(deviceOnlyBindingNode)">
                                                                                                                                                                  <a-form-item :label="deviceDataMultiSelect?$t('FlowManager.chooseDataPoints'):$t('FlowManager.chooseDataPoint')" required="">
                                                                                                                                                                    <a-select style="width: 100%" :value="deviceDataMultiSelect?devicePointForm.dataUuids:devicePointForm.dataUuid" :mode="deviceDataMultiSelect?'multiple':'default'" show-search="" option-filter-prop="children" :disabled="!devicePointForm.deviceUuid" :placeholder="devicePointForm.deviceUuid?deviceDataMultiSelect?$t('FlowManager.chooseDataPoints'):$t('FlowManager.chooseDataPoint'):$t('FlowManager.selectDeviceFirst')" @change="selectOutputPoint">
                                                                                                                                                                      <template :key="item.dataUuid" v-for="item in outputDataPoints">
                                                                                                                                                                        <a-select-option :value="item.dataUuid" >
                                                                                                                                                                          {{ dataPointName(item.name) }}</a-select-option>
                                                                                                                                                                        </template>
                                                                                                                                                                      </a-select>
                                                                                                                                                                    </a-form-item>
                                                                                                                                                                  </template>
                                                                                                                                                                </a-form>
                                                                                                                                                              </a-spin>
                                                                                                                                                            </a-modal>
                                                                                                                                                            <a-modal :title="endpointRouterEditing?$t('FlowManager.editRoute'):$t('FlowManager.addRoute')" :open="endpointRouterVisible" :mask-closable="false" @cancel="(event) => { endpointRouterVisible=false; }" @ok="saveEndpointRouter">
                                                                                                                                                              <a-form layout="vertical">
                                                                                                                                                                <a-form-item :label="endpointRoutePathLabel" required="">
                                                                                                                                                                  <a-input v-model:value="endpointRouterForm.from.path">
                                                                                                                                                                  </a-input>
                                                                                                                                                                </a-form-item>
                                                                                                                                                                <template v-if="'endpoint/http'===nodeForm.type">
                                                                                                                                                                  <a-form-item :label="$t('FlowManager.endpointMethod')">
                                                                                                                                                                    <a-select style="width: 100%" v-model:value="endpointRouterForm.params[0]">
                                                                                                                                                                      <template :key="item" v-for="item in endpointHttpMethods">
                                                                                                                                                                        <a-select-option :value="item" >
                                                                                                                                                                          {{ item }}</a-select-option>
                                                                                                                                                                        </template>
                                                                                                                                                                      </a-select>
                                                                                                                                                                    </a-form-item>
                                                                                                                                                                  </template>
                                                                                                                                                                  <template v-if="endpointRouterShowProcessors('from')">
                                                                                                                                                                    <a-form-item :label="$t('FlowManager.endpointFromProcessors')">
                                                                                                                                                                      <a-select style="width: 100%" mode="tags" v-model:value="endpointRouterForm.from.processors">
                                                                                                                                                                        <template :key="item" v-for="item in endpointProcessorOptions('inProcessors')">
                                                                                                                                                                          <a-select-option :value="item" >
                                                                                                                                                                            {{ item }}</a-select-option>
                                                                                                                                                                          </template>
                                                                                                                                                                        </a-select>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                    </template>
                                                                                                                                                                    <template v-if="endpointRouterShowProcessors('to')">
                                                                                                                                                                      <a-form-item :label="$t('FlowManager.endpointToProcessors')">
                                                                                                                                                                        <a-select style="width: 100%" mode="tags" v-model:value="endpointRouterForm.to.processors">
                                                                                                                                                                          <template :key="item" v-for="item in endpointProcessorOptions('outProcessors')">
                                                                                                                                                                            <a-select-option :value="item" >
                                                                                                                                                                              {{ item }}</a-select-option>
                                                                                                                                                                            </template>
                                                                                                                                                                          </a-select>
                                                                                                                                                                        </a-form-item>
                                                                                                                                                                      </template>
                                                                                                                                                                      <template v-if="'endpoint/http'===nodeForm.type">
                                                                                                                                                                        <a-form-item :label="$t('FlowManager.endpointWait')">
                                                                                                                                                                          <a-switch v-model:checked="endpointRouterForm.to.wait">
                                                                                                                                                                          </a-switch>
                                                                                                                                                                        </a-form-item>
                                                                                                                                                                      </template>
                                                                                                                                                                      <template v-if="'endpoint/schedule'===nodeForm.type">
                                                                                                                                                                        <a-form-item :label="$t('FlowManager.endpointScheduleMessage')">
                                                                                                                                                                          <a-textarea :rows="3" v-model:value="endpointRouterForm.params[0]">
                                                                                                                                                                          </a-textarea>
                                                                                                                                                                        </a-form-item>
                                                                                                                                                                        <a-form-item :label="$t('FlowManager.endpointScheduleType')">
                                                                                                                                                                          <a-select style="width: 100%" v-model:value="endpointRouterForm.params[1]">
                                                                                                                                                                            <a-select-option value="JSON">
                                                                                                                                                                              JSON</a-select-option>
                                                                                                                                                                              <a-select-option value="TEXT">
                                                                                                                                                                                TEXT</a-select-option>
                                                                                                                                                                              </a-select>
                                                                                                                                                                            </a-form-item>
                                                                                                                                                                          </template>
                                                                                                                                                                          <template v-if="'endpoint/mcpServer'===nodeForm.type">
                                                                                                                                                                            <a-form-item :label="$t('FlowManager.endpointMcpDescription')" required="">
                                                                                                                                                                              <a-textarea :rows="3" v-model:value="endpointRouterForm.params[0]">
                                                                                                                                                                              </a-textarea>
                                                                                                                                                                            </a-form-item>
                                                                                                                                                                            <a-form-item :label="$t('FlowManager.endpointMcpSchema')">
                                                                                                                                                                              <a-textarea class="code-editor" :rows="8" v-model:value="endpointRouterForm.params[1]">
                                                                                                                                                                              </a-textarea>
                                                                                                                                                                            </a-form-item>
                                                                                                                                                                          </template>
                                                                                                                                                                        </a-form>
                                                                                                                                                                      </a-modal>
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
import { createIterator } from "@/utils/common/collection";
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import { mergeRecords } from "@/utils/common/collection";
import { toArray } from "@/utils/common/collection";
import { typeOfValue } from "@/utils/common/collection";
import * as flowApi from "@/api/services/FlowApi";
import * as monitorApi from "@/api/services/MonitorApi";
import * as alarmApi from "@/api/services/AlarmApi";
import * as endpointI18nMessages from "@/utils/modules/EndpointI18nMessages";
import * as endpointLabels from "@/utils/modules/EndpointLabels";
import FlowFieldEditor from "@/components/flow/FlowFieldEditor.vue";
import * as flowdebugplaybackMod from "@/features/ops/flow/FlowDebugPlayback";
import * as flowdevicepointpickerMod from "@/features/ops/flow/FlowDevicePointPicker";
import * as flowgraphMod from "@/features/ops/flow/FlowGraph";
import * as flowdslMod from "@/features/ops/flow/FlowDsl";
import type { DynamicValue } from "@/types/dynamic";
import { setProperty as __setProperty, deleteProperty as __deleteProperty } from "@/utils/common/collection";
import { getLocale as __getLocale } from "@/locales";
defineOptions({ name: "FlowManager" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createVuexCompatible();
const __form_ref_form = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const __ref_designer = __ref(null);
const __ref_graph = __ref(null);
const graph = __ref(undefined);
const flows = __ref(undefined);
const components = __ref(undefined);
const current = __ref(undefined);
const selectedNode = __ref(undefined);
const selectedEdge = __ref(undefined);
const draggingComponent = __ref(undefined);
const editorVisible = __ref(undefined);
const nodeForm = __ref(undefined);
const loading = __ref(undefined);
const saving = __ref(undefined);
const paletteSearch = __ref(undefined);
const paletteCollapsed = __ref(undefined);
const selectedCategory = __ref(undefined);
const flowDrawer = __ref(undefined);
const propertiesVisible = __ref(undefined);
const debugVisible = __ref(undefined);
const debugging = __ref(undefined);
const debugStatus = __ref(undefined);
const debugEvents = __ref(undefined);
const debugResponse = __ref(undefined);
const debugTrace = __ref(undefined);
const debugInputLoading = __ref(undefined);
const debugInputs = __ref(undefined);
const debugInputKey = __ref(undefined);
const debugPlaybackSteps = __ref(undefined);
const debugPlaybackIndex = __ref(undefined);
const debugPlaybackState = __ref(undefined);
const debugPlaybackTimer = __ref(undefined);
const debugPlaybackActiveEdges = __ref(undefined);
const nodeActionStyle = __ref(undefined);
const nodeExecuting = __ref(undefined);
const nodeExecutionMode = __ref(undefined);
const quickEditVisible = __ref(undefined);
const quickEditing = __ref(undefined);
const quickEditForm = __ref(undefined);
const endpointRouterVisible = __ref(undefined);
const endpointRouterEditing = __ref(undefined);
const endpointRouterIndex = __ref(undefined);
const endpointRouterForm = __ref(undefined);
const devicePointVisible = __ref(undefined);
const deviceCatalogLoading = __ref(undefined);
const outputDeviceTree = __ref(undefined);
const outputDataPoints = __ref(undefined);
const devicePointForm = __ref(undefined);
const standaloneDesigner = __computed(function () {
  return __vm.$route && "FlowDesigner" === __vm.$route.name;
});
const debugDrawerWidth = __computed(function () {
  return "undefined" != typeof window && window.innerWidth < 1100 ? "96%" : 920;
});
const debugPlaybackLabel = __computed(function () {
  var memberValue = __vm.debugPlaybackSteps[__vm.debugPlaybackIndex];
  if (!memberValue) return __vm.$t("FlowManager.playbackReady");
  var debugNodeNameValue = __vm.debugNodeName(memberValue.nodeId);
  return "completed" === __vm.debugPlaybackState ? __vm.$t("FlowManager.playbackCompleted") : "route" === memberValue.type && memberValue.relation ? "".concat(debugNodeNameValue, " · ").concat(__vm.relationText(memberValue.relation, memberValue.nodeId)) : __vm.$t("FlowManager.playbackAtNode", {
    node: debugNodeNameValue
  });
});
const debugResponseText = __computed(function () {
  return __vm.debugResponse ? __vm.formatDebugValue(__vm.debugResponse) : "";
});
const debugSelectedInput = __computed(function () {
  var componentInstanceSecondary = __vm;
  return __vm.debugInputs.find(function (entryItem?: DynamicValue) {
    return entryItem.key === componentInstanceSecondary.debugInputKey;
  }) || null;
});
const debugSelectedPayload = __computed(function () {
  var debugSelectedInputValue = __vm.debugSelectedInput;
  return debugSelectedInputValue && debugSelectedInputValue.available ? debugSelectedInputValue.eventPayload ? debugSelectedInputValue.eventPayload : {
    deviceUuid: debugSelectedInputValue.deviceUuid,
    deviceName: debugSelectedInputValue.deviceName || "",
    dataUuid: debugSelectedInputValue.dataUuid,
    dataName: debugSelectedInputValue.dataName || "",
    value: debugSelectedInputValue.value
  } : null;
});
const debugSelectedPreview = __computed(function () {
  var debugSelectedInputValueSecondary = __vm.debugSelectedInput;
  return debugSelectedInputValueSecondary ? ["historyData", "historyAlarm"].includes(debugSelectedInputValueSecondary.sourceType) ? {
    sourceNodeId: debugSelectedInputValueSecondary.nodeId,
    configuration: debugSelectedInputValueSecondary.queryConfiguration
  } : __vm.debugSelectedPayload : null;
});
const debugTraceGroups = __computed(function () {
  var itemList: DynamicValue[] = [];
  return (__vm.debugEvents || []).forEach(function (entryItemSecondary?: DynamicValue) {
    var normalizedText = String(entryItemSecondary.flowType || "").toUpperCase();
    if ("IN" !== normalizedText) {
      for (var literalValue: DynamicValue = null, computedValue = itemList.length - 1; computedValue >= 0; computedValue -= 1) if (itemList[computedValue].nodeId === entryItemSecondary.nodeId && !itemList[computedValue].output) {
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
});
const deviceDataBindingNode = __computed(function () {
  return ["ism/deviceInput", "ism/deviceOutput", "ism/realtimeAlarm", "ism/historyData", "ism/historyAlarm", "ism/writeAndConfirm", "ism/deviceStatusInput", "ism/staleDetector", "ism/derivedDataOutput", "ism/alarmAction", "ism/historyStats"].includes(__vm.nodeForm.type);
});
const deviceDataMultiSelect = __computed(function () {
  return ["ism/deviceInput", "ism/realtimeAlarm", "ism/historyData", "ism/historyAlarm", "ism/staleDetector", "ism/historyStats"].includes(__vm.nodeForm.type);
});
const deviceOnlyBindingNode = __computed(function () {
  return "ism/deviceStatusInput" === __vm.nodeForm.type;
});
const selectedNodeIsEndpoint = __computed(function () {
  return Boolean(__vm.selectedNode && "ec" === (__vm.selectedNode.getData() || {}).componentKind);
});
const flowRuleChainOptions = __computed(function () {
  return (__vm.flows || []).map(function (entryItemTertiary?: DynamicValue) {
    var selectedValue = entryItemTertiary.AdditionalInfo || entryItemTertiary.additionalInfo || {},
      inputSchemaValue = selectedValue.inputSchema;
    return {
      value: entryItemTertiary.FlowUuid,
      label: entryItemTertiary.Name || entryItemTertiary.FlowUuid,
      description: entryItemTertiary.Description || selectedValue.description || "",
      parameters: "string" == typeof inputSchemaValue ? inputSchemaValue : inputSchemaValue ? JSON.stringify(inputSchemaValue, null, 2) : "{}"
    };
  });
});
const flowNodeOptions = __computed(function () {
  var componentInstanceTertiary = __vm;
  return __vm.graph ? __vm.graph.getNodes().filter(function (entryItemQuaternary?: DynamicValue) {
    return !componentInstanceTertiary.selectedNode || entryItemQuaternary.id !== componentInstanceTertiary.selectedNode.id;
  }).map(function (entryItemQuinary?: DynamicValue) {
    var selectedValueSecondary = entryItemQuinary.getData() || {};
    return {
      value: entryItemQuinary.id,
      label: selectedValueSecondary.name || selectedValueSecondary.type || entryItemQuinary.id
    };
  }) : [];
});
const endpointRouterFields = __computed(function () {
  if (!__vm.selectedNodeIsEndpoint || !__vm.nodeForm.routerForm || __vm.nodeForm.routerForm.hide) return [];
  var routerFormValue = __vm.nodeForm.routerForm,
    itemListSecondary: DynamicValue[] = [];
  return routerFormValue.from && routerFormValue.from.path && routerFormValue.from.path.name && itemListSecondary.push(routerFormValue.from.path), itemListSecondary;
});
const nodePrimaryRefField = __computed(function () {
  return (__vm.nodeForm.fields || []).find(function (entryItemSenary?: DynamicValue) {
    return entryItemSenary && "primary" === entryItemSenary.ref;
  }) || null;
});
const nodeRefMode = __computed(function () {
  var nodePrimaryRefFieldValue = __vm.nodePrimaryRefField,
    selectedValueTertiary = nodePrimaryRefFieldValue && __vm.nodeForm.configuration && __vm.nodeForm.configuration[nodePrimaryRefFieldValue.name];
  return selectedValueTertiary && String(selectedValueTertiary).startsWith("ref://") ? "shared" : "custom";
});
const sharedRefId = __computed(function () {
  var nodePrimaryRefFieldValueSecondary = __vm.nodePrimaryRefField,
    selectedValueQuaternary = nodePrimaryRefFieldValueSecondary && __vm.nodeForm.configuration && __vm.nodeForm.configuration[nodePrimaryRefFieldValueSecondary.name];
  return selectedValueQuaternary && String(selectedValueQuaternary).startsWith("ref://") ? String(selectedValueQuaternary).slice(6) : "";
});
const sharedRefOptions = __computed(function () {
  var nodePrimaryRefFieldValueTertiary = __vm.nodePrimaryRefField;
  if (!nodePrimaryRefFieldValueTertiary) return [];
  if (Array.isArray(nodePrimaryRefFieldValueTertiary.refCanvasEndpoints) && nodePrimaryRefFieldValueTertiary.refCanvasEndpoints.length) return __vm.fieldNodeOptions(nodePrimaryRefFieldValueTertiary);
  var selectedValueQuinary = nodePrimaryRefFieldValueTertiary.component && nodePrimaryRefFieldValueTertiary.component.options;
  return Array.isArray(selectedValueQuinary) ? selectedValueQuinary.map(function (entryItemSeptenary?: DynamicValue) {
    return "object" === typeOfValue(entryItemSeptenary) ? entryItemSeptenary : {
      label: entryItemSeptenary,
      value: entryItemSeptenary
    };
  }) : [];
});
const endpointRouterConfiguration = __computed(function () {
  var selectedValueSenary = __vm.nodeForm.routers && __vm.nodeForm.routers[0] || {};
  return {
    path: selectedValueSenary.from && null != selectedValueSenary.from.path ? selectedValueSenary.from.path : "",
    params: Array.isArray(selectedValueSenary.params) ? selectedValueSenary.params : []
  };
});
const endpointRouteVisible = __computed(function () {
  return Boolean(__vm.selectedNodeIsEndpoint && __vm.nodeForm.routerForm && !__vm.nodeForm.routerForm.hide);
});
const endpointRoutePathLabel = __computed(function () {
  var selectedValueSeptenary = __vm.nodeForm.routerForm && __vm.nodeForm.routerForm.from && __vm.nodeForm.routerForm.from.path;
  return __vm.fieldText(selectedValueSeptenary || {
    name: "path",
    label: "Path"
  }, "label") || "Path";
});
const endpointHttpMethods = __computed(function () {
  return ["POST", "GET", "DELETE", "PUT", "PATCH"];
});
const endpointMethod = __computed(function () {
  return __vm.endpointRouterConfiguration.params[0] || "POST";
});
const endpointFromProcessors = __computed(function () {
  var selectedValueOctonary = __vm.nodeForm.routers && __vm.nodeForm.routers[0];
  return selectedValueOctonary && selectedValueOctonary.from && Array.isArray(selectedValueOctonary.from.processors) ? selectedValueOctonary.from.processors : [];
});
const endpointToProcessors = __computed(function () {
  var selectedValueNonary = __vm.nodeForm.routers && __vm.nodeForm.routers[0];
  return selectedValueNonary && selectedValueNonary.to && Array.isArray(selectedValueNonary.to.processors) ? selectedValueNonary.to.processors : [];
});
const endpointShowFromProcessors = __computed(function () {
  var selectedValueDenary = __vm.nodeForm.routerForm && __vm.nodeForm.routerForm.from && __vm.nodeForm.routerForm.from.processors;
  return Boolean(__vm.endpointRouteVisible && (!selectedValueDenary || true !== selectedValueDenary.hide));
});
const endpointShowToProcessors = __computed(function () {
  var selectedValueAuxiliary = __vm.nodeForm.routerForm && __vm.nodeForm.routerForm.to && __vm.nodeForm.routerForm.to.processors;
  return Boolean(__vm.endpointRouteVisible && (!selectedValueAuxiliary || true !== selectedValueAuxiliary.hide));
});
const endpointWait = __computed(function () {
  var selectedValueAlternate = __vm.nodeForm.routers && __vm.nodeForm.routers[0];
  return Boolean(selectedValueAlternate && selectedValueAlternate.to && selectedValueAlternate.to.wait);
});
const endpointScheduleMessage = __computed(function () {
  return __vm.endpointRouterConfiguration.params[0] || "";
});
const endpointScheduleType = __computed(function () {
  return __vm.endpointRouterConfiguration.params[1] || "";
});
const endpointMcpDescription = __computed(function () {
  var selectedValueBackup = __vm.nodeForm.routers && __vm.nodeForm.routers[0];
  return selectedValueBackup && (Array.isArray(selectedValueBackup.params) && selectedValueBackup.params[0] || selectedValueBackup.from && selectedValueBackup.from.desc || selectedValueBackup.from && selectedValueBackup.from.configuration && selectedValueBackup.from.configuration.description) || "";
});
const endpointMcpInputSchema = __computed(function () {
  var selectedValueCached = __vm.nodeForm.routers && __vm.nodeForm.routers[0];
  return selectedValueCached && (Array.isArray(selectedValueCached.params) && selectedValueCached.params[1] || selectedValueCached.from && selectedValueCached.from.inputSchema) || "";
});
const fieldLabeler = __computed(function () {
  var componentInstanceQuaternary = __vm;
  return function (fieldValueQuinary?: DynamicValue, fieldValueSenary?: DynamicValue) {
    return componentInstanceQuaternary.fieldText(fieldValueQuinary, fieldValueSenary);
  };
});
const fieldOptionLabeler = __computed(function () {
  var componentInstanceQuinary = __vm;
  return function (fieldValueSeptenary?: DynamicValue, fieldValueOctonary?: DynamicValue) {
    return componentInstanceQuinary.fieldOptionText(fieldValueSeptenary, fieldValueOctonary);
  };
});
const deviceDataPointFieldLabel = __computed(function () {
  var selectedValueCandidate = ({
    "ism/deviceInput": "inputDataPoint",
    "ism/deviceOutput": "outputDataPoint",
    "ism/realtimeAlarm": "alarmDataPoint",
    "ism/historyData": "historyDataPoint",
    "ism/historyAlarm": "historyAlarmDataPoint",
    "ism/deviceStatusInput": "statusDevice",
    "ism/staleDetector": "staleDataPoint",
    "ism/historyStats": "historyStatsDataPoint"
  } as Record<string, DynamicValue>)[__vm.nodeForm.type] || "targetDataPoint";
  return __vm.$t("FlowManager.".concat(selectedValueCandidate));
});
const deviceDataPointHelp = __computed(function () {
  var selectedValueCaptured = ({
    "ism/deviceInput": "inputDataPointHelp",
    "ism/deviceOutput": "outputDataPointHelp",
    "ism/realtimeAlarm": "alarmDataPointHelp",
    "ism/historyData": "historyDataPointHelp",
    "ism/historyAlarm": "historyAlarmDataPointHelp",
    "ism/deviceStatusInput": "statusDeviceHelp",
    "ism/staleDetector": "staleDataPointHelp",
    "ism/historyStats": "historyStatsDataPointHelp"
  } as Record<string, DynamicValue>)[__vm.nodeForm.type] || "targetDataPointHelp";
  return __vm.$t("FlowManager.".concat(selectedValueCaptured));
});
const deviceDataPointPlaceholder = __computed(function () {
  var selectedValueCombined = ({
    "ism/deviceInput": "selectInputDataPoint",
    "ism/deviceOutput": "selectOutputDataPoint",
    "ism/realtimeAlarm": "selectAlarmDataPoint",
    "ism/historyData": "selectHistoryDataPoint",
    "ism/historyAlarm": "selectHistoryAlarmDataPoint",
    "ism/deviceStatusInput": "selectStatusDevice",
    "ism/staleDetector": "selectStaleDataPoint",
    "ism/historyStats": "selectHistoryStatsDataPoint"
  } as Record<string, DynamicValue>)[__vm.nodeForm.type] || "selectTargetDataPoint";
  return __vm.$t("FlowManager.".concat(selectedValueCombined));
});
const visibleNodeFields = __computed(function () {
  var componentInstanceSenary = __vm,
    derivedList = (__vm.nodeForm.fields || []).filter(function (entryItemOctonary?: DynamicValue) {
      return !entryItemOctonary.hide && componentInstanceSenary.isFieldVisible(entryItemOctonary) && (!componentInstanceSenary.isPrimaryRefField(entryItemOctonary) || "custom" === componentInstanceSenary.nodeRefMode);
    });
  return __vm.deviceDataBindingNode ? derivedList.filter(function (entryItemNonary?: DynamicValue) {
    return !["deviceUuid", "dataUuid", "dataUuids"].includes(entryItemNonary.name);
  }) : derivedList;
});
const deviceDataPointDisplay = __computed(function () {
  var componentInstanceSeptenary = __vm;
  if (!__vm.deviceDataBindingNode) return "";
  var selectedValueCompact = __vm.nodeForm.additionalInfo || {},
    selectedValueComputed = selectedValueCompact.deviceDataBinding || selectedValueCompact.deviceOutputBinding || {},
    selectedValueContextual = Array.isArray(selectedValueComputed.dataPoints) ? selectedValueComputed.dataPoints : [];
  if (selectedValueComputed.deviceName && selectedValueContextual.length) return "".concat(selectedValueComputed.deviceName, " / ").concat(selectedValueContextual.map(function (entryItemDenary?: DynamicValue) {
    return componentInstanceSeptenary.dataPointName(entryItemDenary.dataName);
  }).filter(Boolean).join("、"));
  if (selectedValueComputed.deviceName && selectedValueComputed.dataName) return "".concat(selectedValueComputed.deviceName, " / ").concat(__vm.dataPointName(selectedValueComputed.dataName));
  var selectedValueCurrent = __vm.nodeForm.configuration || {};
  return __vm.deviceOnlyBindingNode && selectedValueCurrent.deviceUuid ? selectedValueComputed.deviceName || __vm.$t("FlowManager.selectedDevice") : selectedValueCurrent.deviceUuid && Array.isArray(selectedValueCurrent.dataUuids) && selectedValueCurrent.dataUuids.length ? __vm.$t("FlowManager.selectedDataPoints", {
    count: selectedValueCurrent.dataUuids.length
  }) : selectedValueCurrent.deviceUuid && selectedValueCurrent.dataUuid ? __vm.$t("FlowManager.selectedDataPoint") : "";
});
const flowColumns = __computed(function () {
  return [{
    title: __vm.$t("FlowManager.flowName"),
    dataIndex: "Name",
    width: 220
  }, {
    title: __vm.$t("FlowManager.description"),
    dataIndex: "Description",
    width: 240
  }, {
    title: __vm.$t("FlowManager.version"),
    dataIndex: "Version",
    width: 100
  }, {
    title: __vm.$t("FlowManager.status"),
    dataIndex: "Status",
    width: 120,
    scopedSlots: {
      customRender: "status"
    }
  }, {
    title: __vm.$t("FlowManager.updatedAt"),
    dataIndex: "UpdatedAt",
    width: 190,
    scopedSlots: {
      customRender: "updatedAt"
    }
  }, {
    title: __vm.$t("tableCommon.operation"),
    width: 250,
    scopedSlots: {
      customRender: "operation"
    }
  }];
});
const catalogCategories = __computed(function () {
  var componentInstanceOctonary = __vm,
    resultRecord: Record<string, DynamicValue> = {};
  __vm.components.forEach(function (entryItemAuxiliary?: DynamicValue) {
    var componentCategoryValue = componentInstanceOctonary.componentCategory(entryItemAuxiliary);
    resultRecord[componentCategoryValue] = (resultRecord[componentCategoryValue] || 0) + 1;
  });
  var itemListTertiary: DynamicValue[] = ["ism", "endpoint", "common", "filter", "transform", "flow", "action", "external", "ai", "ci", "iot", "stats", "storage", "file", "knowledge", "other"];
  return Object.keys(resultRecord).sort(function (leftItem?: DynamicValue, leftItemSecondary?: DynamicValue) {
    var indexOfValue = itemListTertiary.indexOf(leftItem),
      indexOfValueSecondary = itemListTertiary.indexOf(leftItemSecondary);
    return (indexOfValue < 0 ? itemListTertiary.length : indexOfValue) - (indexOfValueSecondary < 0 ? itemListTertiary.length : indexOfValueSecondary);
  }).map(function (entryItemAlternate?: DynamicValue) {
    return {
      category: entryItemAlternate,
      count: resultRecord[entryItemAlternate]
    };
  });
});
const activeCatalogCategory = __computed(function () {
  return __vm.selectedCategory || __vm.catalogCategories[0] && __vm.catalogCategories[0].category || "other";
});
const activeCatalogTitle = __computed(function () {
  return __vm.paletteSearch.trim() ? __vm.$t("FlowManager.searchComponents") : __vm.categoryLabel(__vm.activeCatalogCategory);
});
const visibleComponents = __computed(function () {
  var componentInstanceNonary = __vm,
    normalizedTextSecondary = __vm.paletteSearch.trim().toLowerCase();
  return __vm.components.filter(function (entryItemBackup?: DynamicValue) {
    return !(!normalizedTextSecondary && componentInstanceNonary.componentCategory(entryItemBackup) !== componentInstanceNonary.activeCatalogCategory) && (!normalizedTextSecondary || "".concat(componentInstanceNonary.componentLabel(entryItemBackup), " ").concat(entryItemBackup.type, " ").concat(entryItemBackup.category, " ").concat(entryItemBackup.sourceCategory).toLowerCase().includes(normalizedTextSecondary));
  }).sort(function (leftItemTertiary?: DynamicValue, leftItemQuaternary?: DynamicValue) {
    return componentInstanceNonary.componentLabel(leftItemTertiary).localeCompare(componentInstanceNonary.componentLabel(leftItemQuaternary));
  });
});
const edgeRelation = __computed(function () {
  return __vm.selectedEdge ? (__vm.selectedEdge.getData() || {}).relation || "Success" : "";
});
const edgeRelations = __computed(function () {
  var componentInstanceDenary = __vm;
  if (!__vm.selectedEdge) return [];
  var getCellByIdValue = __vm.graph.getCellById(__vm.selectedEdge.getSourceCellId()),
    selectedValueDerived = getCellByIdValue && (getCellByIdValue.getData() || {});
  if (selectedValueDerived && "ec" === selectedValueDerived.componentKind) {
    var valueSet = new Set(__vm.graph.getEdges().filter(function (entryItemCached?: DynamicValue) {
        return entryItemCached !== componentInstanceDenary.selectedEdge && entryItemCached.getSourceCellId() === getCellByIdValue.id;
      }).map(function (entryItemCandidate?: DynamicValue) {
        return (entryItemCandidate.getData() || {}).routerId;
      }).filter(Boolean)),
      selectedValueDetailed = Array.isArray(selectedValueDerived.routers) ? selectedValueDerived.routers.map(function (entryItemCaptured?: DynamicValue) {
        return entryItemCaptured && entryItemCaptured.id;
      }).filter(function (entryItemCombined?: DynamicValue) {
        return entryItemCombined && !valueSet.has(entryItemCombined);
      }) : [];
    return __vm.edgeRelation && !selectedValueDetailed.includes(__vm.edgeRelation) && selectedValueDetailed.push(__vm.edgeRelation), selectedValueDetailed;
  }
  var selectedValueEffective = selectedValueDerived && selectedValueDerived.relationTypes,
    selectedValueExpanded = selectedValueEffective && selectedValueEffective.length ? toArray(selectedValueEffective) : ["Success", "Failure"];
  return __vm.edgeRelation && !selectedValueExpanded.includes(__vm.edgeRelation) && selectedValueExpanded.push(__vm.edgeRelation), selectedValueExpanded;
});
const edgeRelationAllowCreate = __computed(function () {
  if (!__vm.selectedEdge || !__vm.graph) return false;
  var getCellByIdValueSecondary = __vm.graph.getCellById(__vm.selectedEdge.getSourceCellId()),
    selectedValueExtended = getCellByIdValueSecondary && (getCellByIdValueSecondary.getData() || {});
  return Boolean(selectedValueExtended && (selectedValueExtended.relationTypeAllowCreate || !Array.isArray(selectedValueExtended.relationTypes) || !selectedValueExtended.relationTypes.length));
});
function clearGraphSelection(_extraArg1, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  return flowgraphMod.clearGraphSelection.apply(__vm, arguments as DynamicValue);
}
function getGraphSelectedCell(fieldValueNonary) {
  return flowgraphMod.getGraphSelectedCell.apply(__vm, arguments as DynamicValue);
}
function handleFlowKeydown(eventTertiary) {
  return flowgraphMod.handleFlowKeydown.apply(__vm, arguments as DynamicValue);
}
function initGraph() {
  return flowgraphMod.initGraph.apply(__vm, arguments as DynamicValue);
}
function loadComponents() {
  var componentInstanceCached = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueSecondary() {
    var currentValueSecondary: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorState?: DynamicValue) {
      for (;;) switch (iteratorState.prev = iteratorState.next) {
        case 0:
          return iteratorState.prev = 0, iteratorState.next = 3, flowApi.flowComponents();
        case 3:
          currentValueSecondary = iteratorState.sent;
          componentInstanceCached.components = Array.isArray(currentValueSecondary && currentValueSecondary.data && currentValueSecondary.data.data) ? currentValueSecondary.data.data : [];
          componentInstanceCached.catalogCategories.some(function (entryItemContextual?: DynamicValue) {
            return entryItemContextual.category === componentInstanceCached.selectedCategory;
          }) || (componentInstanceCached.selectedCategory = componentInstanceCached.catalogCategories[0] && componentInstanceCached.catalogCategories[0].category || "other");
          iteratorState.next = 11;
          break;
        case 8:
          iteratorState.prev = 8;
          iteratorState.t0 = iteratorState.catch(0);
          __message.error(componentInstanceCached.$t("FlowManager.componentsFailed"));
        case 11:
        case "end":
          return iteratorState.stop();
      }
    }, resolveValueSecondary, null, [[0, 8]]);
  }))();
}
function refresh() {
  var componentInstanceCandidate = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueTertiary() {
    var currentValueTertiary: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateSecondary?: DynamicValue) {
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
}
function showEditor(fieldValueDenary) {
  var componentInstanceCaptured = __vm;
  __vm.editorVisible = true;
  __nextTick(function () {
    componentInstanceCaptured.graph || componentInstanceCaptured.initGraph();
    fieldValueDenary();
    componentInstanceCaptured.resizeGraph();
  });
}
function resizeGraph() {
  return flowgraphMod.resizeGraph.apply(__vm, arguments as DynamicValue);
}
function togglePalette() {
  __vm.paletteCollapsed = !__vm.paletteCollapsed;
  __vm.resizeGraph();
}
function toggleProperties() {
  __vm.propertiesVisible = !__vm.propertiesVisible;
  __vm.resizeGraph();
}
function selectCategory(fieldValueAuxiliary) {
  __vm.selectedCategory = fieldValueAuxiliary;
  __vm.paletteSearch = "";
}
function closeEditor() {
  if (__vm.clearDebugPlayback(), __vm.standaloneDesigner) return window.opener && !window.opener.closed ? void window.close() : void __vm.$router.push({
    name: "FlowManager"
  });
  __vm.graph && (__vm.graph.dispose(), __vm.graph = null);
  __vm.editorVisible = false;
  __vm.current = null;
  __vm.selectedNode = null;
  __vm.selectedEdge = null;
  __vm.refresh();
}
function newFlow() {
  __vm.standaloneDesigner ? __vm.createNewFlow() : __vm.openDesigner("new");
}
function createNewFlow() {
  var componentInstanceCompact = __vm;
  __vm.showEditor(function () {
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
}
function openFlow(flowUuidValue) {
  if (__vm.standaloneDesigner) return __vm.loadFlow(flowUuidValue);
  __vm.openDesigner(flowUuidValue.FlowUuid);
}
function loadFlow(flowUuidValueSecondary) {
  var componentInstanceComputed = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueQuaternary() {
    var currentValueQuaternary: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateTertiary?: DynamicValue) {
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
}
function openDesigner(fieldValueAlternate) {
  var resolveValueQuinary = __vm.$router.resolve({
    name: "FlowDesigner",
    params: {
      flowUuid: fieldValueAlternate || "new"
    }
  });
  window.open(resolveValueQuinary.href, "_blank") || (window.location.href = resolveValueQuinary.href);
}
function openHelp(_extraArg1, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  var selectedValueJoined = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
    resolveValueSenary = __vm.$router.resolve({
      name: "FlowDesignerHelp",
      query: selectedValueJoined ? {
        component: selectedValueJoined
      } : {}
    });
  window.open(resolveValueSenary.href, "_blank") || (window.location.href = resolveValueSenary.href);
}
function openDebug() {
  var componentInstanceContextual = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueSeptenary() {
    return getAsyncRuntime().wrap(function (iteratorStateQuaternary?: DynamicValue) {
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
}
function closeDebug() {
  __vm.debugging || (__vm.debugVisible = false, __vm.stopDebugRealtimeListener());
}
function startDebugRealtimeListener() {
  __vm.$EventBus && (__vm.$EventBus.$off("readDataPush", __vm.handleDebugRealtimePush), __vm.$EventBus.$off("RealAlarm", __vm.handleDebugRealtimeAlarm), __vm.$EventBus.$on("readDataPush", __vm.handleDebugRealtimePush), __vm.$EventBus.$on("RealAlarm", __vm.handleDebugRealtimeAlarm));
}
function stopDebugRealtimeListener() {
  __vm.$EventBus && (__vm.$EventBus.$off("readDataPush", __vm.handleDebugRealtimePush), __vm.$EventBus.$off("RealAlarm", __vm.handleDebugRealtimeAlarm));
}
function handleDebugRealtimePush(deviceUuidValue) {
  var componentInstanceCurrent = __vm,
    selectedValueKeyed = deviceUuidValue && (deviceUuidValue.DeviceUuid || deviceUuidValue.deviceUuid),
    selectedValueLinked = deviceUuidValue && (deviceUuidValue.Data || deviceUuidValue.data);
  if (selectedValueKeyed && Array.isArray(selectedValueLinked) && __vm.debugInputs.length) {
    var formatDateTimeValue = __vm.formatDateTime(new Date());
    __vm.debugInputs = __vm.debugInputs.map(function (entryItemCurrent?: DynamicValue) {
      if (entryItemCurrent.deviceUuid !== selectedValueKeyed) return entryItemCurrent;
      var findValue = selectedValueLinked.find(function (entryItemDerived?: DynamicValue) {
        return (entryItemDerived && (entryItemDerived.ModelDataUuid || entryItemDerived.modelDataUuid || entryItemDerived.Uuid || entryItemDerived.uuid)) === entryItemCurrent.dataUuid || entryItemDerived && (entryItemDerived.Uuid === entryItemCurrent.dataUuid || entryItemDerived.uuid === entryItemCurrent.dataUuid);
      });
      if (!findValue) return entryItemCurrent;
      var selectedValueLocal = Object.prototype.hasOwnProperty.call(findValue, "Value") ? findValue.Value : findValue.value;
      return mergeRecords(mergeRecords({}, entryItemCurrent), {}, {
        value: componentInstanceCurrent.normalizeRealtimeValue(selectedValueLocal),
        rawValue: selectedValueLocal,
        updatedAt: formatDateTimeValue,
        available: true,
        error: ""
      });
    });
  }
}
function handleDebugRealtimeAlarm(deviceUuidValueSecondary) {
  var componentInstanceDerived = __vm,
    selectedValueMapped = deviceUuidValueSecondary && (deviceUuidValueSecondary.DeviceUuid || deviceUuidValueSecondary.deviceUuid),
    selectedValueMerged = deviceUuidValueSecondary && (deviceUuidValueSecondary.ModelDataUuid || deviceUuidValueSecondary.modelDataUuid || deviceUuidValueSecondary.DataUuid || deviceUuidValueSecondary.dataUuid);
  selectedValueMapped && selectedValueMerged && __vm.debugInputs.length && (__vm.debugInputs = __vm.debugInputs.map(function (entryItemDetailed?: DynamicValue) {
    if ("alarm" !== entryItemDetailed.sourceType || entryItemDetailed.deviceUuid !== selectedValueMapped || entryItemDetailed.dataUuid !== selectedValueMerged) return entryItemDetailed;
    var alarmDebugPayloadValue = componentInstanceDerived.alarmDebugPayload(deviceUuidValueSecondary, entryItemDetailed);
    return mergeRecords(mergeRecords({}, entryItemDetailed), {}, {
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
}
function alarmDebugPayload(fieldValueBackup, dataUuidValue, fieldValueCached, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  var handleAction = function (fieldValueCandidate?: DynamicValue, fieldValueCaptured?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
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
}
function debugInputBindings() {
  var componentInstanceDetailed = __vm;
  if (!__vm.graph) return [];
  var itemListQuaternary: DynamicValue[] = [];
  return __vm.graph.getNodes().forEach(function (entryItemEffective?: DynamicValue) {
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
        dataName: (selectedValuePreferred.dataPoints || []).map(function (entryItemExpanded?: DynamicValue) {
          return entryItemExpanded && entryItemExpanded.dataName;
        }).filter(Boolean).join("、"),
        unit: "",
        queryConfiguration: mergeRecords({}, selectedValueOrdered)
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
    }) : ["ism/deviceInput", "ism/realtimeAlarm", "ism/staleDetector"].includes(selectedValueNormalized.type) && selectedValueOutgoing.filter(Boolean).forEach(function (entryItemExtended?: DynamicValue) {
      var selectedValuePrepared = (selectedValuePreferred.dataPoints || []).find(function (entryItemFallback?: DynamicValue) {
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
  }), itemListQuaternary.filter(function (entryItemFiltered?: DynamicValue) {
    return entryItemFiltered.deviceUuid && entryItemFiltered.dataUuid;
  });
}
function refreshDebugInputs(_extraArg1, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  var componentInstanceEffective = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueOctonary(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    var currentValueQuinary: DynamicValue, currentValueSenary: DynamicValue, currentValueSeptenary: DynamicValue, currentValueOctonary: DynamicValue, currentValueNonary: DynamicValue, currentValueDenary: DynamicValue, currentValueAuxiliary: DynamicValue, currentValueAlternate: DynamicValue, currentValueBackup: DynamicValue, currentValueCached: DynamicValue, currentValueCandidate: DynamicValue, currentValueCaptured: DynamicValue, currentValueCombined: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateQuinary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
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
          return currentValueSeptenary = {}, currentValueOctonary = currentValueQuinary.filter(function (entryItemGrouped?: DynamicValue) {
            return ["device", "alarm"].includes(entryItemGrouped.sourceType);
          }), iteratorStateQuinary.next = 17, Promise.all(toArray(new Set(currentValueOctonary.map(function (entryItemHandled?: DynamicValue) {
            return entryItemHandled.deviceUuid;
          }))).map(function (_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
            var resolvedValue = runAsync(getAsyncRuntime().mark(function resolveValueNonary(fieldValueCombined?: DynamicValue) {
              var currentValueCompact: DynamicValue, currentValueComputed: DynamicValue, currentValueContextual: DynamicValue, currentValueCurrent: DynamicValue, currentValueDerived: DynamicValue;
              return getAsyncRuntime().wrap(function (iteratorStateSenary?: DynamicValue) {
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
            return function (fieldValueCompact?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
              return resolvedValue.apply(__vm, arguments as DynamicValue);
            };
          }()));
        case 17:
          if (currentValueNonary = currentValueQuinary.filter(function (entryItemIncoming?: DynamicValue) {
            return "alarm" === entryItemIncoming.sourceType;
          }), currentValueDenary = [], currentValueAuxiliary = "", !currentValueNonary.length) {
            iteratorStateQuinary.next = 32;
            break;
          }
          return iteratorStateQuinary.prev = 21, iteratorStateQuinary.next = 24, alarmApi.getCurrentAlarmList({
            deviceList: toArray(new Set(currentValueNonary.map(function (entryItemIndexed?: DynamicValue) {
              return entryItemIndexed.deviceUuid;
            }))),
            dataList: toArray(new Set(currentValueNonary.map(function (entryItemJoined?: DynamicValue) {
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
          componentInstanceEffective.debugInputs = currentValueQuinary.map(function (entryItemKeyed?: DynamicValue) {
            if (["historyData", "historyAlarm", "historyStats"].includes(entryItemKeyed.sourceType)) {
              var findOutputDeviceValue = componentInstanceEffective.findOutputDevice(componentInstanceEffective.outputDeviceTree, entryItemKeyed.deviceUuid);
              return mergeRecords(mergeRecords({}, entryItemKeyed), {}, {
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
              return mergeRecords(mergeRecords({}, entryItemKeyed), {}, {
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
              selectedValueResolved = selectedValueReceived.data.find(function (entryItemLinked?: DynamicValue) {
                return entryItemLinked.mduid === entryItemKeyed.dataUuid || entryItemLinked.uuid === entryItemKeyed.dataUuid || entryItemLinked.ModelDataUuid === entryItemKeyed.dataUuid;
              }) || null,
              selectedValueSelected = selectedValueResolved && Object.prototype.hasOwnProperty.call(selectedValueResolved, "value") ? selectedValueResolved.value : selectedValueResolved && selectedValueResolved.Value,
              selectedValueShared = "alarm" === entryItemKeyed.sourceType && currentValueDenary.find(function (entryItemLocal?: DynamicValue) {
                var selectedValueTarget = entryItemLocal.DeviceUuid || entryItemLocal.deviceUuid,
                  selectedValueTemporary = entryItemLocal.ModelDataUuid || entryItemLocal.modelDataUuid || entryItemLocal.DataUuid || entryItemLocal.dataUuid;
                return selectedValueTarget === entryItemKeyed.deviceUuid && selectedValueTemporary === entryItemKeyed.dataUuid;
              }) || null,
              selectedValueSource = selectedValueShared ? componentInstanceEffective.alarmDebugPayload(selectedValueShared, entryItemKeyed, selectedValueSelected) : null,
              selectedValueStaged = "alarm" === entryItemKeyed.sourceType ? Boolean(selectedValueShared) : Boolean(selectedValueResolved);
            return mergeRecords(mergeRecords({}, entryItemKeyed), {}, {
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
          currentValueCached = componentInstanceEffective.debugInputs.find(function (entryItemMapped?: DynamicValue) {
            return entryItemMapped.key === currentValueSenary && entryItemMapped.available;
          });
          currentValueCandidate = componentInstanceEffective.debugInputs.find(function (entryItemMerged?: DynamicValue) {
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
          componentInstanceEffective.debugInputs = currentValueQuinary.map(function (entryItemNested?: DynamicValue) {
            return mergeRecords(mergeRecords({}, entryItemNested), {}, {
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
}
function normalizeRealtimeValue(trimValue) {
  if ("string" != typeof trimValue) return trimValue;
  var normalizedTextTertiary = trimValue.trim();
  return "true" === normalizedTextTertiary || "false" !== normalizedTextTertiary && (/^-?\d+$/.test(normalizedTextTertiary) ? Number.parseInt(normalizedTextTertiary, 10) : /^-?(?:\d+\.\d*|\d*\.\d+)(?:e[+-]?\d+)?$/i.test(normalizedTextTertiary) ? Number.parseFloat(normalizedTextTertiary) : trimValue);
}
function debugInputLabel(deviceNameValue) {
  var derivedListSecondary = "".concat(deviceNameValue.deviceName || deviceNameValue.deviceUuid, " / ").concat(deviceNameValue.dataName || deviceNameValue.dataUuid),
    selectedValueUpdated = ({
      alarm: "realtimeAlarmSource",
      historyData: "historyDataSource",
      historyAlarm: "historyAlarmSource",
      historyStats: "historyStatsSource",
      status: "deviceStatusSource",
      stale: "staleSource"
    } as Record<string, DynamicValue>)[deviceNameValue.sourceType] || "deviceDataSource",
    $tValue = __vm.$t("FlowManager.".concat(selectedValueUpdated));
  return deviceNameValue.available ? "[".concat($tValue, "] ").concat(derivedListSecondary, " = ").concat(__vm.displayRealtimeValue(deviceNameValue)).concat(deviceNameValue.unit ? " ".concat(deviceNameValue.unit) : "") : "[".concat($tValue, "] ").concat(derivedListSecondary, " (").concat(deviceNameValue.error || __vm.$t("FlowManager.realtimeUnavailable"), ")");
}
function displayRealtimeValue(selectedRecord) {
  return selectedRecord && selectedRecord.available ? null === selectedRecord.value ? "null" : "object" === typeOfValue(selectedRecord.value) ? __vm.formatDebugValue(selectedRecord.value) : String(selectedRecord.value) : "-";
}
function debugInputValueLabel(sourceTypeValue) {
  return __vm.$t(["historyData", "historyAlarm", "historyStats"].includes(sourceTypeValue && sourceTypeValue.sourceType) ? "FlowManager.realtimeInput" : "FlowManager.currentValue");
}
function realtimeDebugRequest(_extraArg1, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  var currentValueDetailed = arguments,
    componentInstanceExpanded = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueDenary() {
    var currentValueEffective: DynamicValue, currentValueExpanded: DynamicValue, currentValueExtended: DynamicValue, currentValueFallback: DynamicValue, currentValueFiltered: DynamicValue, currentValueGrouped: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateSeptenary?: DynamicValue) {
      for (;;) switch (iteratorStateSeptenary.prev = iteratorStateSeptenary.next) {
        case 0:
          return currentValueEffective = currentValueDetailed.length > 0 && void 0 !== currentValueDetailed[0] ? currentValueDetailed[0] : "debug", iteratorStateSeptenary.next = 3, componentInstanceExpanded.refreshDebugInputs();
        case 3:
          if (currentValueExpanded = componentInstanceExpanded.debugSelectedInput) {
            iteratorStateSeptenary.next = 7;
            break;
          }
          return __message.warning(componentInstanceExpanded.$t("FlowManager.noConfiguredRealtimeInput")), iteratorStateSeptenary.abrupt("return", null);
        case 7:
          if (currentValueExpanded.available) {
            iteratorStateSeptenary.next = 10;
            break;
          }
          return __message.error(currentValueExpanded.error || componentInstanceExpanded.$t("FlowManager.realtimeUnavailable")), iteratorStateSeptenary.abrupt("return", null);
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
}
function aggregateDebugRequests(traceIdValue) {
  var selectedValueValidated = __vm.graph && __vm.graph.getNodes().some(function (entryItemNormalized?: DynamicValue) {
      return "ism/dataAggregate" === (entryItemNormalized.getData() || {}).type;
    }),
    debugSelectedInputValueTertiary = __vm.debugSelectedInput;
  if (!selectedValueValidated || !debugSelectedInputValueTertiary || !["device", "alarm"].includes(debugSelectedInputValueTertiary.sourceType)) return [];
  var derivedListTertiary = __vm.debugInputs.filter(function (entryItemOrdered?: DynamicValue) {
    return entryItemOrdered.nodeId === debugSelectedInputValueTertiary.nodeId && entryItemOrdered.sourceType === debugSelectedInputValueTertiary.sourceType && entryItemOrdered.available;
  });
  return derivedListTertiary.length < 2 ? [] : derivedListTertiary.map(function (entryItemOutgoing?: DynamicValue) {
    var msgTypeRecord: Record<string, DynamicValue> = {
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
}
function runDebug() {
  var componentInstanceExtended = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueAuxiliary() {
    var currentValueHandled: DynamicValue, currentValueIncoming: DynamicValue, currentValueIndexed: DynamicValue, currentValueJoined: DynamicValue, currentValueKeyed: DynamicValue, currentValueLinked: DynamicValue, currentValueLocal: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateOctonary?: DynamicValue) {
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
          currentValueJoined.code === 0 ? (currentValueLinked = componentInstanceExtended.debugEvents.slice().reverse().find(function (entryItemPending?: DynamicValue) {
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
}
function parseDebugPayload(fieldValueComputed) {
  if (null == fieldValueComputed || "" === fieldValueComputed) return null == fieldValueComputed ? null : fieldValueComputed;
  if ("string" != typeof fieldValueComputed) return fieldValueComputed;
  try {
    return JSON.parse(fieldValueComputed);
  } catch (currentValueMapped: DynamicValue) {
    return fieldValueComputed;
  }
}
function formatDebugPayload(fieldValueContextual) {
  return null == fieldValueContextual || "" === fieldValueContextual ? __vm.$t("FlowManager.noData") : __vm.formatDebugValue(__vm.parseDebugPayload(fieldValueContextual));
}
function formatDebugValue(fieldValueCurrent) {
  try {
    return JSON.stringify(fieldValueCurrent, null, 2);
  } catch (currentValueMerged: DynamicValue) {
    return String(null == fieldValueCurrent ? "" : fieldValueCurrent);
  }
}
function debugNodeData(fieldValueDerived) {
  var selectedValueWorking = __vm.graph && __vm.graph.getCellById(fieldValueDerived);
  return selectedValueWorking && selectedValueWorking.isNode && selectedValueWorking.isNode() && selectedValueWorking.getData() || {};
}
function debugNodeName(fieldValueDetailed) {
  return __vm.debugNodeData(fieldValueDetailed).name || fieldValueDetailed || __vm.$t("FlowManager.unknownNode");
}
function debugNodeType(fieldValueEffective) {
  return __vm.debugNodeData(fieldValueEffective).type || "";
}
function debugDuration(inputValue) {
  return inputValue.input && inputValue.output && inputValue.input.timestamp && inputValue.output.timestamp ? Math.max(0, inputValue.output.timestamp - inputValue.input.timestamp) : null;
}
function debugTraceIcon(errorValue) {
  return errorValue.error ? "close-circle" : errorValue.output ? "check-circle" : "loading";
}
function debugTraceClass(errorValueSecondary) {
  return errorValueSecondary.error ? "debug-trace-error" : errorValueSecondary.output ? "debug-trace-success" : "debug-trace-running";
}
function debugRelationColor(fieldValueExpanded, fieldValueExtended) {
  return flowdebugplaybackMod.debugRelationColor.apply(__vm, arguments as DynamicValue);
}
function buildDebugPlaybackSteps() {
  return flowdebugplaybackMod.buildDebugPlaybackSteps.apply(__vm, arguments as DynamicValue);
}
function debugPlaybackColor(errorValueTertiary) {
  return flowdebugplaybackMod.debugPlaybackColor.apply(__vm, arguments as DynamicValue);
}
function debugCellView(fieldValueFallback) {
  return flowdebugplaybackMod.debugCellView.apply(__vm, arguments as DynamicValue);
}
function clearDebugPlaybackClasses() {
  return flowdebugplaybackMod.clearDebugPlaybackClasses.apply(__vm, arguments as DynamicValue);
}
function resetDebugPlaybackVisuals() {
  return flowdebugplaybackMod.resetDebugPlaybackVisuals.apply(__vm, arguments as DynamicValue);
}
function stopDebugPlaybackTimer() {
  return flowdebugplaybackMod.stopDebugPlaybackTimer.apply(__vm, arguments as DynamicValue);
}
function startDebugPlayback() {
  return flowdebugplaybackMod.startDebugPlayback.apply(__vm, arguments as DynamicValue);
}
function playNextDebugStep() {
  return flowdebugplaybackMod.playNextDebugStep.apply(__vm, arguments as DynamicValue);
}
function applyDebugPlaybackStep(recordItemTertiary) {
  return flowdebugplaybackMod.applyDebugPlaybackStep.apply(__vm, arguments as DynamicValue);
}
function settleDebugPlaybackStep(nodeIdValue) {
  return flowdebugplaybackMod.settleDebugPlaybackStep.apply(__vm, arguments as DynamicValue);
}
function setDebugPlaybackPaused(fieldValueFiltered) {
  return flowdebugplaybackMod.setDebugPlaybackPaused.apply(__vm, arguments as DynamicValue);
}
function toggleDebugPlayback() {
  return flowdebugplaybackMod.toggleDebugPlayback.apply(__vm, arguments as DynamicValue);
}
function replayDebugPlayback() {
  return flowdebugplaybackMod.replayDebugPlayback.apply(__vm, arguments as DynamicValue);
}
function clearDebugPlayback() {
  return flowdebugplaybackMod.clearDebugPlayback.apply(__vm, arguments as DynamicValue);
}
function openQuickEdit(flowUuidValueTertiary) {
  var componentInstanceLinked = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueAlternate() {
    var currentValueNested: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateNonary?: DynamicValue) {
      for (;;) switch (iteratorStateNonary.prev = iteratorStateNonary.next) {
        case 0:
          return iteratorStateNonary.next = 2, flowApi.flowGet(flowUuidValueTertiary.FlowUuid);
        case 2:
          currentValueNested = iteratorStateNonary.sent;
          componentInstanceLinked.quickEditForm = mergeRecords({}, currentValueNested.data.data);
          componentInstanceLinked.quickEditVisible = true;
        case 5:
        case "end":
          return iteratorStateNonary.stop();
      }
    }, resolveValueAlternate);
  }))();
}
function saveQuickEdit() {
  var componentInstanceLocal = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueBackup() {
    var currentValueNormalized: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateDenary?: DynamicValue) {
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
          (currentValueNormalized = iteratorStateDenary.sent).data.code === 0 ? (componentInstanceLocal.quickEditVisible = false, __message.success(componentInstanceLocal.$t("FlowManager.saveDraftSuccess")), componentInstanceLocal.refresh()) : __message.error(currentValueNormalized.data.msg || componentInstanceLocal.$t("FlowManager.requestFailed"));
        case 8:
          return iteratorStateDenary.prev = 8, componentInstanceLocal.quickEditing = false, iteratorStateDenary.finish(8);
        case 11:
        case "end":
          return iteratorStateDenary.stop();
      }
    }, resolveValueBackup, null, [[3,, 8, 11]]);
  }))();
}
function ports(_extraArg1, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  return flowgraphMod.ports.apply(__vm, arguments as DynamicValue);
}
function addCondition(_extraArg1, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  return flowgraphMod.addCondition.apply(__vm, arguments as DynamicValue);
}
function addInput(_extraArg1, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  return flowgraphMod.addInput.apply(__vm, arguments as DynamicValue);
}
function addOutput(_extraArg1, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  return flowgraphMod.addOutput.apply(__vm, arguments as DynamicValue);
}
function loadDemo() {
  var componentInstanceMapped = __vm,
    handleActionSecondary = function () {
      componentInstanceMapped.graph.clearCells();
      var addConditionValue = componentInstanceMapped.addCondition(180, 180),
        selectedValueSecondaryResponse = componentInstanceMapped.components.find(function (entryItemTemporary?: DynamicValue) {
          return "metadataTransform" === entryItemTemporary.type;
        }) || {},
        selectedValueSecondaryRequest = componentInstanceMapped.components.find(function (entryItemUpdated?: DynamicValue) {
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
  if (!__vm.graph.getCells().length) return handleActionSecondary();
  __confirm({
    title: __vm.$t("FlowManager.demoConfirm"),
    onOk: handleActionSecondary
  });
}
function addDemoEdge(recordItemQuaternary, recordItemQuinary, fieldValueGrouped) {
  var addEdgeValue = __vm.graph.addEdge({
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
  return __vm.updateEdgeLabel(addEdgeValue, fieldValueGrouped), addEdgeValue;
}
function addCatalogNode(recordItemSenary) {
  var componentInstanceMerged = __vm,
    resultRecordSecondary: Record<string, DynamicValue> = {};
  return (recordItemSenary.fields || []).forEach(function (entryItemValidated?: DynamicValue) {
    componentInstanceMerged.hasOfficialDefault(entryItemValidated.defaultValue) && (resultRecordSecondary[entryItemValidated.name] = componentInstanceMerged.cloneFieldValue(entryItemValidated.defaultValue));
  }), __vm.addNode(recordItemSenary.type, __vm.componentLabel(recordItemSenary), resultRecordSecondary, 220 + 80 * Math.random(), 160 + 100 * Math.random(), null, recordItemSenary);
}
function startComponentDrag(recordItemSeptenary, eventQuaternary) {
  if (recordItemSeptenary.unsafe) return eventQuaternary.preventDefault();
  __vm.draggingComponent = recordItemSeptenary;
  eventQuaternary.dataTransfer.effectAllowed = "copy";
  eventQuaternary.dataTransfer.setData("text/plain", recordItemSeptenary.type);
}
function dropComponent(eventQuinary) {
  var componentInstanceNested = __vm,
    getDataValue = eventQuinary.dataTransfer.getData("text/plain"),
    selectedValueSecondaryOption = __vm.draggingComponent || __vm.components.find(function (entryItemWorking?: DynamicValue) {
      return entryItemWorking.type === getDataValue;
    });
  if (__vm.draggingComponent = null, selectedValueSecondaryOption && !selectedValueSecondaryOption.unsafe && __vm.graph) {
    var clientToLocalValue = __vm.graph.clientToLocal(eventQuinary.clientX, eventQuinary.clientY),
      resultRecordTertiary: Record<string, DynamicValue> = {};
    (selectedValueSecondaryOption.fields || []).forEach(function (entryItemSecondaryEntry?: DynamicValue) {
      componentInstanceNested.hasOfficialDefault(entryItemSecondaryEntry.defaultValue) && (resultRecordTertiary[entryItemSecondaryEntry.name] = componentInstanceNested.cloneFieldValue(entryItemSecondaryEntry.defaultValue));
    });
    __vm.addNode(selectedValueSecondaryOption.type, __vm.componentLabel(selectedValueSecondaryOption), resultRecordTertiary, clientToLocalValue.x - 85, clientToLocalValue.y - 27, null, selectedValueSecondaryOption);
  }
}
function addNode(fieldValueHandled, fieldValueIncoming, fieldValueIndexed, fieldValueJoined, fieldValueKeyed, fieldValueLinked, relationTypesValue, fieldValueLocal) {
  return flowgraphMod.addNode.apply(__vm, arguments as DynamicValue);
}
function selectNode(getDataValueSecondary) {
  var componentInstanceNormalized = __vm;
  __vm.selectedNode = getDataValueSecondary;
  __vm.selectedEdge = null;
  var getDataValueTertiary = getDataValueSecondary.getData(),
    computedValueQuaternary = mergeRecords({}, getDataValueTertiary.configuration || {});
  (getDataValueTertiary.fields || []).forEach(function (entryItemSecondaryValue?: DynamicValue) {
    !Object.prototype.hasOwnProperty.call(computedValueQuaternary, entryItemSecondaryValue.name) && componentInstanceNormalized.hasOfficialDefault(entryItemSecondaryValue.defaultValue) && (computedValueQuaternary[entryItemSecondaryValue.name] = componentInstanceNormalized.cloneFieldValue(entryItemSecondaryValue.defaultValue));
  });
  __vm.nodeForm = {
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
  __vm.syncProviderModelOptions(computedValueQuaternary.provider);
  JSON.stringify(computedValueQuaternary) !== JSON.stringify(getDataValueTertiary.configuration || {}) && getDataValueSecondary.setData(mergeRecords(mergeRecords({}, getDataValueTertiary), {}, {
    configuration: computedValueQuaternary
  }));
  __vm.propertiesVisible = true;
  __nextTick(function () {
    return componentInstanceNormalized.updateNodeActionPosition();
  });
}
function updateNodeActionPosition() {
  if (__vm.graph && __vm.selectedNode && __vm.$refs.designer) {
    var localToClientValue = __vm.graph.localToClient(__vm.selectedNode.getBBox()),
      getBoundingClientRectValue = __vm.$refs.designer.getBoundingClientRect(),
      computedValueQuinary = localToClientValue.y - getBoundingClientRectValue.top >= 52;
    __vm.nodeActionStyle = {
      visibility: "visible",
      left: "".concat(localToClientValue.x - getBoundingClientRectValue.left + localToClientValue.width / 2, "px"),
      top: "".concat(computedValueQuinary ? localToClientValue.y - getBoundingClientRectValue.top - 8 : localToClientValue.y - getBoundingClientRectValue.top + localToClientValue.height + 8, "px"),
      transform: computedValueQuinary ? "translate(-50%, -100%)" : "translate(-50%, 0)"
    };
  } else __vm.nodeActionStyle = {
    visibility: "hidden"
  };
}
function editSelectedNode() {
  __vm.selectedNode && (__vm.propertiesVisible = true, __vm.selectNode(__vm.selectedNode), __vm.resizeGraph());
}
function runSelectedNode(fieldValueMapped) {
  var componentInstanceOrdered = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueCached() {
    var currentValueOrdered: DynamicValue, currentValueOutgoing: DynamicValue, currentValuePending: DynamicValue, currentValuePreferred: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateAuxiliary?: DynamicValue) {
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
          return currentValueOutgoing = mergeRecords(mergeRecords({}, currentValueOrdered), {}, {
            startNodeId: componentInstanceOrdered.selectedNode.id,
            onlyNode: fieldValueMapped
          }), iteratorStateAuxiliary.next = 15, flowApi.flowTrigger(componentInstanceOrdered.current.FlowUuid || "", currentValueOutgoing, componentInstanceOrdered.buildDSL());
        case 15:
          (currentValuePending = iteratorStateAuxiliary.sent).data.code === 0 ? __message.success(componentInstanceOrdered.$t(fieldValueMapped ? "FlowManager.runOnlyNodeSuccess" : "FlowManager.runFromNodeSuccess")) : __message.error(currentValuePending.data.msg || componentInstanceOrdered.$t("FlowManager.nodeRunFailed"));
          iteratorStateAuxiliary.next = 23;
          break;
        case 19:
          iteratorStateAuxiliary.prev = 19;
          iteratorStateAuxiliary.t0 = iteratorStateAuxiliary.catch(6);
          currentValuePreferred = iteratorStateAuxiliary.t0.response && iteratorStateAuxiliary.t0.response.data;
          __message.error(currentValuePreferred && currentValuePreferred.msg || iteratorStateAuxiliary.t0.message || componentInstanceOrdered.$t("FlowManager.nodeRunFailed"));
        case 23:
          return iteratorStateAuxiliary.prev = 23, componentInstanceOrdered.nodeExecuting = false, componentInstanceOrdered.nodeExecutionMode = "", iteratorStateAuxiliary.finish(23);
        case 27:
        case "end":
          return iteratorStateAuxiliary.stop();
      }
    }, resolveValueCached, null, [[6, 19, 23, 27]]);
  }))();
}
function applyNodeForm() {
  if (__vm.selectedNode) {
    var nodeFormValue = __vm.nodeForm,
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
      getDataValueQuaternary = __vm.selectedNode.getData(),
      resolveNodeRelationTypesValueSecondary = __vm.resolveNodeRelationTypes(typeValue, configurationValue, __vm.nodeForm.relationTypes || getDataValueQuaternary.relationTypes, relationTypeDynamicsValue);
    __vm.nodeForm.relationTypes = resolveNodeRelationTypesValueSecondary;
    __vm.selectedNode.setData(mergeRecords(mergeRecords({}, getDataValueQuaternary), {}, {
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
    __vm.selectedNode.attr("label/text", nameValue);
  }
}
function resolveNodeRelationTypes(fieldValueMerged, casesValue, fieldValueNested, fieldValueNormalized) {
  var derivedListQuinary = (Array.isArray(fieldValueNested) ? fieldValueNested : []).map(function (entryItemSecondaryResult?: DynamicValue) {
    return "object" === typeOfValue(entryItemSecondaryResult) ? entryItemSecondaryResult.value : entryItemSecondaryResult;
  }).filter(Boolean);
  if (!fieldValueNormalized || !["switch", "inclusive"].includes(fieldValueMerged)) return toArray(new Set(derivedListQuinary));
  var derivedListSenary = (Array.isArray(casesValue && casesValue.cases) ? casesValue.cases : []).map(function (entryItemSecondaryItem?: DynamicValue) {
    return entryItemSecondaryItem && null != entryItemSecondaryItem.then ? String(entryItemSecondaryItem.then).trim() : "";
  }).filter(Boolean);
  return toArray(new Set(([] as DynamicValue[]).concat(toArray(derivedListSenary), ["Default", "Failure"])));
}
function isMultiDataPointType(fieldValueOrdered) {
  return ["ism/deviceInput", "ism/realtimeAlarm", "ism/historyData", "ism/historyAlarm", "ism/staleDetector", "ism/historyStats"].includes(fieldValueOrdered);
}
function dataPointName(fieldValueOutgoing) {
  return fieldValueOutgoing && __vm.$te && __vm.$te(fieldValueOutgoing) ? __vm.$t(fieldValueOutgoing) : fieldValueOutgoing || "";
}
function normalizeDataPointConfiguration(fieldValuePending, fieldValuePreferred) {
  var computedValueSenary = mergeRecords({}, fieldValuePreferred || {});
  if (!__vm.isMultiDataPointType(fieldValuePending)) return computedValueSenary;
  var selectedValueSecondaryState = Array.isArray(computedValueSenary.dataUuids) ? computedValueSenary.dataUuids : computedValueSenary.dataUuid ? [computedValueSenary.dataUuid] : [];
  return computedValueSenary.dataUuids = toArray(new Set(selectedValueSecondaryState.filter(Boolean))), delete computedValueSenary.dataUuid, computedValueSenary;
}
function openDevicePointSelector() {
  return flowdevicepointpickerMod.openDevicePointSelector.apply(__vm, arguments as DynamicValue);
}
function loadOutputDeviceTree() {
  return flowdevicepointpickerMod.loadOutputDeviceTree.apply(__vm, arguments as DynamicValue);
}
function prepareOutputDeviceTree(fieldValuePrepared) {
  return flowdevicepointpickerMod.prepareOutputDeviceTree.apply(__vm, arguments as DynamicValue);
}
function findOutputDevice(fieldValuePrimary, fieldValueQueued) {
  return flowdevicepointpickerMod.findOutputDevice.apply(__vm, arguments as DynamicValue);
}
function selectOutputDevice(fieldValueReceived) {
  return flowdevicepointpickerMod.selectOutputDevice.apply(__vm, arguments as DynamicValue);
}
function loadOutputDataPoints(fieldValueResolved) {
  return flowdevicepointpickerMod.loadOutputDataPoints.apply(__vm, arguments as DynamicValue);
}
function selectOutputPoint(fieldValueSelected) {
  return flowdevicepointpickerMod.selectOutputPoint.apply(__vm, arguments as DynamicValue);
}
function confirmDevicePoint() {
  return flowdevicepointpickerMod.confirmDevicePoint.apply(__vm, arguments as DynamicValue);
}
function deleteSelected() {
  var selectedValueSecondaryBuffer = __vm.getGraphSelectedCell("node") || __vm.selectedNode;
  selectedValueSecondaryBuffer && __vm.graph && __vm.graph.getCellById(selectedValueSecondaryBuffer.id) && (__vm.graph.removeNode(selectedValueSecondaryBuffer), __vm.clearGraphSelection());
}
function buildDSL() {
  return flowdslMod.buildDSL.apply(__vm, arguments as DynamicValue);
}
function loadDSL(fieldValueShared) {
  return flowdslMod.loadDSL.apply(__vm, arguments as DynamicValue);
}
function saveCurrent(_extraArg1, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  var currentValueSecondaryValue = arguments,
    componentInstanceReceived = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueComputed() {
    var currentValueSecondaryResult: DynamicValue, currentValueSecondaryItem: DynamicValue, currentValueSecondaryCandidate: DynamicValue, currentValueSecondaryContext: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateCaptured?: DynamicValue) {
      for (;;) switch (iteratorStateCaptured.prev = iteratorStateCaptured.next) {
        case 0:
          if (currentValueSecondaryResult = currentValueSecondaryValue.length > 0 && void 0 !== currentValueSecondaryValue[0] ? currentValueSecondaryValue[0] : {}, componentInstanceReceived.current) {
            iteratorStateCaptured.next = 3;
            break;
          }
          return iteratorStateCaptured.abrupt("return", componentInstanceReceived.newFlow());
        case 3:
          return currentValueSecondaryItem = false !== currentValueSecondaryResult.notifyDraft, componentInstanceReceived.saving = true, iteratorStateCaptured.prev = 5, iteratorStateCaptured.next = 8, flowApi.flowSave(mergeRecords(mergeRecords({}, componentInstanceReceived.current), {}, {
            DraftJSON: componentInstanceReceived.buildDSL()
          }));
        case 8:
          if ((currentValueSecondaryCandidate = iteratorStateCaptured.sent).data.code !== 0) {
            iteratorStateCaptured.next = 15;
            break;
          }
          return componentInstanceReceived.current = currentValueSecondaryCandidate.data.data, currentValueSecondaryItem && __message.success(componentInstanceReceived.$t("FlowManager.saveDraftSuccess")), iteratorStateCaptured.next = 14, componentInstanceReceived.refresh();
        case 14:
          return iteratorStateCaptured.abrupt("return", true);
        case 15:
          return __message.error(currentValueSecondaryCandidate.data.msg || componentInstanceReceived.$t("FlowManager.requestFailed")), iteratorStateCaptured.abrupt("return", false);
        case 19:
          return iteratorStateCaptured.prev = 19, iteratorStateCaptured.t0 = iteratorStateCaptured.catch(5), currentValueSecondaryContext = iteratorStateCaptured.t0.response && iteratorStateCaptured.t0.response.data, __message.error(currentValueSecondaryContext && currentValueSecondaryContext.msg || iteratorStateCaptured.t0.message || componentInstanceReceived.$t("FlowManager.requestFailed")), iteratorStateCaptured.abrupt("return", false);
        case 24:
          return iteratorStateCaptured.prev = 24, componentInstanceReceived.saving = false, iteratorStateCaptured.finish(24);
        case 27:
        case "end":
          return iteratorStateCaptured.stop();
      }
    }, resolveValueComputed, null, [[5, 19, 24, 27]]);
  }))();
}
function validateCurrent() {
  var componentInstanceResolved = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueContextual() {
    var currentValueSecondaryReference: DynamicValue, currentValueSecondarySummary: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateCombined?: DynamicValue) {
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
          (currentValueSecondaryReference = iteratorStateCombined.sent).data.code === 0 ? __message.success(componentInstanceResolved.$t("FlowManager.validateSuccess")) : __message.error(currentValueSecondaryReference.data.msg || componentInstanceResolved.$t("FlowManager.requestFailed"));
          iteratorStateCombined.next = 13;
          break;
        case 9:
          iteratorStateCombined.prev = 9;
          iteratorStateCombined.t0 = iteratorStateCombined.catch(2);
          currentValueSecondarySummary = iteratorStateCombined.t0.response && iteratorStateCombined.t0.response.data;
          __message.error(currentValueSecondarySummary && currentValueSecondarySummary.msg || iteratorStateCombined.t0.message || componentInstanceResolved.$t("FlowManager.requestFailed"));
        case 13:
        case "end":
          return iteratorStateCombined.stop();
      }
    }, resolveValueContextual, null, [[2, 9]]);
  }))();
}
function publishCurrent() {
  var componentInstanceSelected = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueCurrent() {
    var currentValueSecondaryDetail: DynamicValue, currentValueSecondaryPayload: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateCompact?: DynamicValue) {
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
          (currentValueSecondaryDetail = iteratorStateCompact.sent).data.code === 0 ? (componentInstanceSelected.current = currentValueSecondaryDetail.data.data, __message.success(componentInstanceSelected.$t("FlowManager.publishSuccess")), componentInstanceSelected.refresh()) : __message.error(currentValueSecondaryDetail.data.msg || componentInstanceSelected.$t("FlowManager.requestFailed"));
          iteratorStateCompact.next = 17;
          break;
        case 13:
          iteratorStateCompact.prev = 13;
          iteratorStateCompact.t0 = iteratorStateCompact.catch(6);
          currentValueSecondaryPayload = iteratorStateCompact.t0.response && iteratorStateCompact.t0.response.data;
          __message.error(currentValueSecondaryPayload && currentValueSecondaryPayload.msg || iteratorStateCompact.t0.message || componentInstanceSelected.$t("FlowManager.requestFailed"));
        case 17:
        case "end":
          return iteratorStateCompact.stop();
      }
    }, resolveValueCurrent, null, [[6, 13]]);
  }))();
}
function stopCurrent() {
  var componentInstanceShared = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueDerived() {
    return getAsyncRuntime().wrap(function (iteratorStateComputed?: DynamicValue) {
      for (;;) switch (iteratorStateComputed.prev = iteratorStateComputed.next) {
        case 0:
          return iteratorStateComputed.next = 2, flowApi.flowDisable(componentInstanceShared.current.FlowUuid);
        case 2:
          iteratorStateComputed.sent.data.code === 0 && (componentInstanceShared.current.Status = 0, __message.success(componentInstanceShared.$t("FlowManager.disableSuccess")), componentInstanceShared.refresh());
        case 4:
        case "end":
          return iteratorStateComputed.stop();
      }
    }, resolveValueDerived);
  }))();
}
function stopFlow(flowUuidValueQuaternary) {
  var componentInstanceSource = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueDetailed() {
    return getAsyncRuntime().wrap(function (iteratorStateContextual?: DynamicValue) {
      for (;;) switch (iteratorStateContextual.prev = iteratorStateContextual.next) {
        case 0:
          return iteratorStateContextual.next = 2, flowApi.flowDisable(flowUuidValueQuaternary.FlowUuid);
        case 2:
          iteratorStateContextual.sent.data.code === 0 && (flowUuidValueQuaternary.Status = 0, __message.success(componentInstanceSource.$t("FlowManager.disableSuccess")), componentInstanceSource.refresh());
        case 4:
        case "end":
          return iteratorStateContextual.stop();
      }
    }, resolveValueDetailed);
  }))();
}
function removeFlow(flowUuidValueQuinary) {
  var componentInstanceStaged = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueEffective() {
    return getAsyncRuntime().wrap(function (iteratorStateCurrent?: DynamicValue) {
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
}
function componentLabel(recordItemOctonary) {
  var getEndpointLabelValue = endpointLabels.getEndpointLabel(__getLocale(), recordItemOctonary.type);
  if (getEndpointLabelValue) return getEndpointLabelValue;
  if (recordItemOctonary.labelCn) return endpointI18nMessages.localizeEndpointText(__getLocale(), recordItemOctonary.labelCn, recordItemOctonary.label);
  var derivedListBackup = "FlowManager.components.".concat(recordItemOctonary.type),
    $tValueSecondary = __vm.$t(derivedListBackup);
  if ($tValueSecondary !== derivedListBackup) return $tValueSecondary;
  var aiMcpClientRecord: Record<string, DynamicValue> = {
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
  return aiMcpClientRecord[recordItemOctonary.type] ? aiMcpClientRecord[recordItemOctonary.type] : (String(recordItemOctonary.type || "").split("/").pop() || recordItemOctonary.label || recordItemOctonary.type || "").replace(/Node$/i, "").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z])([A-Z][a-z])/g, "$1 $2").replace(/\bopcua\b/gi, "OPC UA").replace(/\bmcp\b/gi, "MCP").replace(/\bmqtt\b/gi, "MQTT").replace(/\bhttp\b/gi, "HTTP").replace(/\bgrpc\b/gi, "gRPC").replace(/\bapi\b/gi, "API").replace(/^./, function (leftItemQuinary?: DynamicValue) {
    return leftItemQuinary.toUpperCase();
  });
}
function componentCategory(recordItemNonary) {
  if ("ec" === recordItemNonary.componentKind) return "endpoint";
  var normalizedTextQuaternary = String(recordItemNonary.type || "").toLowerCase(),
    normalizedTextQuinary = String(recordItemNonary.category || "").toLowerCase(),
    normalizedTextSenary = String(recordItemNonary.sourceCategory || normalizedTextQuinary).toLowerCase();
  return normalizedTextQuaternary.indexOf("ism/") === 0 ? "ism" : normalizedTextQuaternary.indexOf("ai/") === 0 ? "ai" : normalizedTextQuaternary.indexOf("ci/") === 0 ? "ci" : normalizedTextSenary.indexOf("iot/") >= 0 || normalizedTextQuaternary.indexOf("iot/") === 0 ? "iot" : normalizedTextSenary.indexOf("stats/") === 0 ? "stats" : normalizedTextSenary.indexOf("storage/") === 0 ? "storage" : normalizedTextSenary.indexOf("file/") === 0 ? "file" : normalizedTextSenary.indexOf("knowledge/") === 0 ? "knowledge" : ["filter", "transform", "action", "external", "endpoint", "ism"].indexOf(normalizedTextQuinary) >= 0 ? normalizedTextQuinary : "flow" === normalizedTextQuinary || "common" === normalizedTextQuinary ? "flow" : "filter" === normalizedTextSenary || /(^|\/)filter(\/|$)/.test(normalizedTextSenary) ? "filter" : "transform" === normalizedTextSenary || /(^|\/)transform(\/|$)/.test(normalizedTextSenary) ? "transform" : "flow" === normalizedTextSenary || "common" === normalizedTextSenary || /(^|\/)(flow|common)(\/|$)/.test(normalizedTextSenary) ? "flow" : "action" === normalizedTextSenary || /(^|\/)action(\/|$)/.test(normalizedTextSenary) || normalizedTextQuaternary.indexOf("ci/") === 0 ? "action" : "endpoint" === normalizedTextSenary || /(^|\/)endpoint(\/|$)/.test(normalizedTextSenary) ? "endpoint" : "external" === normalizedTextSenary || /(^|\/)external(\/|$)/.test(normalizedTextSenary) || normalizedTextQuaternary.indexOf("x/") === 0 || normalizedTextQuaternary.indexOf("ai/") === 0 ? "external" : "other";
}
function componentSourceLabel(recordItemDenary) {
  return recordItemDenary.type || recordItemDenary.sourceCategory || "";
}
function componentIcon(recordItemAuxiliary) {
  var normalizedTextSeptenary = String(recordItemAuxiliary.type || "").toLowerCase();
  return normalizedTextSeptenary.indexOf("ci/") === 0 ? "code" : normalizedTextSeptenary.indexOf("modbus") >= 0 || normalizedTextSeptenary.indexOf("opcua") >= 0 ? "deployment-unit" : normalizedTextSeptenary.indexOf("serial") >= 0 ? "usb" : __vm.categoryIcon(__vm.componentCategory(recordItemAuxiliary));
}
function fieldIsRequired(requiredValue) {
  return Boolean(requiredValue && (requiredValue.required || (requiredValue.rules || []).some(function (entryItemTertiaryItem?: DynamicValue) {
    return entryItemTertiaryItem && entryItemTertiaryItem.required;
  })));
}
function fieldRulesValid(rulesValue, fieldValueSource) {
  return (rulesValue.rules || []).every(function (entryItemTertiaryCandidate?: DynamicValue) {
    if (!entryItemTertiaryCandidate || entryItemTertiaryCandidate.required) return true;
    if ("number" === entryItemTertiaryCandidate.type) return Number.isFinite(Number(fieldValueSource));
    if ("integer" === entryItemTertiaryCandidate.type) return Number.isInteger(Number(fieldValueSource));
    if (entryItemTertiaryCandidate.pattern) try {
      return new RegExp(entryItemTertiaryCandidate.pattern).test(String(fieldValueSource));
    } catch (currentValueSecondaryResponse: DynamicValue) {
      return true;
    }
    return true;
  });
}
function validJson(fieldValueStaged) {
  if (fieldValueStaged && "object" === typeOfValue(fieldValueStaged)) return true;
  try {
    return JSON.parse(String(fieldValueStaged)), true;
  } catch (currentValueSecondaryRequest: DynamicValue) {
    return false;
  }
}
function fieldValidationIssue(fieldValueTarget, fieldValueTemporary, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  var currentValueSecondaryOption: DynamicValue,
    selectedValueSecondaryStep = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fieldValueTarget,
    selectedValueSecondaryFrame = fieldValueTemporary && "object" === typeOfValue(fieldValueTemporary) ? fieldValueTemporary : {},
    computedValueOctonary = createIterator(fieldValueTarget || []);
  try {
    for (computedValueOctonary.s(); !(currentValueSecondaryOption = computedValueOctonary.n()).done;) {
      var fieldValueUpdated = currentValueSecondaryOption.value;
      if (fieldValueUpdated && !fieldValueUpdated.hide && __vm.isFieldVisibleForConfiguration(fieldValueUpdated, selectedValueSecondaryFrame, selectedValueSecondaryStep)) {
        var memberValueTertiary = selectedValueSecondaryFrame[fieldValueUpdated.name],
          selectedValueSecondaryTab = null == memberValueTertiary || "" === memberValueTertiary || Array.isArray(memberValueTertiary) && !memberValueTertiary.length;
        if (__vm.fieldIsRequired(fieldValueUpdated) && selectedValueSecondaryTab) return {
          kind: "required",
          field: fieldValueUpdated
        };
        if (!selectedValueSecondaryTab && !__vm.fieldRulesValid(fieldValueUpdated, memberValueTertiary)) return {
          kind: "invalid",
          field: fieldValueUpdated
        };
        if (!selectedValueSecondaryTab) {
          var selectedValueTertiaryEntry = fieldValueUpdated.component && fieldValueUpdated.component.type,
            selectedValueTertiaryRecord = Array.isArray(fieldValueUpdated.fields) ? fieldValueUpdated.fields : [];
          if (selectedValueTertiaryRecord.length && memberValueTertiary && "object" === typeOfValue(memberValueTertiary) && !Array.isArray(memberValueTertiary)) {
            var fieldValidationIssueValue = __vm.fieldValidationIssue(selectedValueTertiaryRecord, memberValueTertiary, selectedValueSecondaryStep);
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
            var currentValueSecondaryState: DynamicValue,
              computedValueNonary = createIterator(memberValueTertiary);
            try {
              for (computedValueNonary.s(); !(currentValueSecondaryState = computedValueNonary.n()).done;) {
                var fieldValueValidated = currentValueSecondaryState.value,
                  fieldValidationIssueValueSecondary = __vm.fieldValidationIssue(selectedValueTertiaryValue, fieldValueValidated || {}, selectedValueSecondaryStep);
                if (fieldValidationIssueValueSecondary) return fieldValidationIssueValueSecondary;
              }
            } catch (currentValueSecondarySnapshot: DynamicValue) {
              computedValueNonary.e(currentValueSecondarySnapshot);
            } finally {
              computedValueNonary.f();
            }
          }
        }
      }
    }
  } catch (currentValueSecondaryHandle: DynamicValue) {
    computedValueOctonary.e(currentValueSecondaryHandle);
  } finally {
    computedValueOctonary.f();
  }
  return null;
}
function toolValidationIssue(fieldsValueSecondary, fieldValueWorking) {
  var componentInstanceTarget = __vm,
    findValueSecondary = (fieldsValueSecondary.fields || []).find(function (entryItemTertiaryContext?: DynamicValue) {
      return entryItemTertiaryContext && entryItemTertiaryContext.component && ["tools", "subAgents"].includes(entryItemTertiaryContext.component.type);
    }),
    selectedValueTertiaryResult = findValueSecondary && fieldValueWorking && fieldValueWorking[findValueSecondary.name];
  if (!findValueSecondary || !Array.isArray(selectedValueTertiaryResult)) return null;
  var currentValueSecondaryBuffer: DynamicValue,
    computedValueDenary = createIterator(selectedValueTertiaryResult);
  try {
    var currentValueSecondaryList: DynamicValue,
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
        } catch (currentValueSecondaryMap: DynamicValue) {
          return {
            v: {
              kind: "invalid",
              field: findValueSecondary
            }
          };
        }
        if ("builtin" === fieldValueSecondaryEntry.type) {
          var findValueTertiary = (fieldsValueSecondary.toolOptions || []).find(function (entryItemTertiaryReference?: DynamicValue) {
              return String(entryItemTertiaryReference.type || entryItemTertiaryReference.name || "") === String(fieldValueSecondaryEntry.name);
            }),
            selectedValueTertiaryItem = findValueTertiary && componentInstanceTarget.fieldValidationIssue(findValueTertiary.fields || [], fieldValueSecondaryEntry.config || {}, findValueTertiary.fields || []);
          if (selectedValueTertiaryItem) return {
            v: selectedValueTertiaryItem
          };
        }
      };
    for (computedValueDenary.s(); !(currentValueSecondaryBuffer = computedValueDenary.n()).done;) if (currentValueSecondaryList = handleActionTertiary()) return currentValueSecondaryList.v;
  } catch (currentValueSecondaryGroup: DynamicValue) {
    computedValueDenary.e(currentValueSecondaryGroup);
  } finally {
    computedValueDenary.f();
  }
  return null;
}
function isFieldVisible(fieldValueSecondaryRecord) {
  return __vm.isFieldVisibleForConfiguration(fieldValueSecondaryRecord, __vm.nodeForm.configuration || {});
}
function isFieldVisibleForConfiguration(showWhenRefValue, fieldValueSecondaryValue, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  var findValueQuaternary = ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : __vm.nodeForm.fields || []) || []).find(function (entryItemTertiarySummary?: DynamicValue) {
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
}
function isPrimaryRefField(recordItemAlternate) {
  return Boolean(recordItemAlternate && __vm.nodePrimaryRefField && recordItemAlternate.name === __vm.nodePrimaryRefField.name);
}
function fieldText(recordItemBackup, fieldValueSecondaryResult) {
  var selectedValueTertiaryReference = "label" === fieldValueSecondaryResult ? recordItemBackup.labelCn : recordItemBackup.descCn;
  if (selectedValueTertiaryReference) {
    var selectedValueTertiarySummary = ("label" === fieldValueSecondaryResult ? recordItemBackup.label : recordItemBackup.desc) || endpointI18nMessages.localizeEndpointMessage("US", __vm.nodeForm.type, recordItemBackup, fieldValueSecondaryResult);
    return endpointI18nMessages.localizeEndpointText(__getLocale(), selectedValueTertiaryReference, selectedValueTertiarySummary);
  }
  var localizeEndpointMessageValue = endpointI18nMessages.localizeEndpointMessage(__getLocale(), __vm.nodeForm.type, recordItemBackup, fieldValueSecondaryResult);
  if (localizeEndpointMessageValue) return localizeEndpointMessageValue;
  var derivedListCached = "FlowManager.componentFields.".concat(String(__vm.nodeForm.type || "").replace(/\//g, "_"), ".").concat(recordItemBackup.name, ".").concat(fieldValueSecondaryResult),
    $tValueTertiary = __vm.$t(derivedListCached);
  if ($tValueTertiary !== derivedListCached) return $tValueTertiary;
  var selectedValueTertiaryDetail = "label" === fieldValueSecondaryResult ? recordItemBackup.label || recordItemBackup.name : recordItemBackup.desc || "",
    normalizedTextOctonary = String(selectedValueTertiaryDetail).replace(/<[^>]+>/g, "").trim();
  return "HK" === __getLocale() ? endpointI18nMessages.localizeEndpointText("HK", normalizedTextOctonary, normalizedTextOctonary) : normalizedTextOctonary;
}
function fieldNodeOptions(refCanvasEndpointsValue) {
  var componentInstanceTemporary = __vm,
    flowNodeOptionsValue = __vm.flowNodeOptions,
    derivedListCandidate = flowNodeOptionsValue.filter(function (entryItemTertiaryDetail?: DynamicValue) {
      var selectedValueTertiaryResponse = componentInstanceTemporary.graph && componentInstanceTemporary.graph.getCellById(entryItemTertiaryDetail.value);
      return selectedValueTertiaryResponse && "ec" === (selectedValueTertiaryResponse.getData() || {}).componentKind;
    }),
    selectedValueTertiaryPayload = refCanvasEndpointsValue && refCanvasEndpointsValue.refCanvasEndpoints;
  if (refCanvasEndpointsValue && "primary" === refCanvasEndpointsValue.ref) {
    if (Array.isArray(refCanvasEndpointsValue.component && refCanvasEndpointsValue.component.options) && refCanvasEndpointsValue.component.options.length) return refCanvasEndpointsValue.component.options;
    if (!Array.isArray(selectedValueTertiaryPayload) || !selectedValueTertiaryPayload.length || !__vm.graph) return [];
  } else {
    if (!Array.isArray(selectedValueTertiaryPayload) || !selectedValueTertiaryPayload.length || !__vm.graph) return flowNodeOptionsValue;
  }
  var valueSetQuaternary = new Set(selectedValueTertiaryPayload);
  return derivedListCandidate.filter(function (entryItemTertiaryPayload?: DynamicValue) {
    var getCellByIdValueDenary = componentInstanceTemporary.graph.getCellById(entryItemTertiaryPayload.value);
    return getCellByIdValueDenary && valueSetQuaternary.has((getCellByIdValueDenary.getData() || {}).type);
  });
}
function fieldOptionText(recordItemCached, recordItemCandidate) {
  var selectedValueTertiaryRequest = recordItemCached && null != recordItemCached.value ? String(recordItemCached.value) : "",
    selectedValueTertiaryOption = recordItemCached && null != recordItemCached.label ? String(recordItemCached.label) : selectedValueTertiaryRequest,
    modeRecord: Record<string, DynamicValue> = {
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
  if (selectedValueTertiaryState) return endpointI18nMessages.localizeEndpointText(__getLocale(), selectedValueTertiaryState[0], selectedValueTertiaryState[1]);
  if ("US" === __getLocale() && /[\u3400-\u9fff]/.test(selectedValueTertiaryOption)) {
    var modeRecordSecondary: Record<string, DynamicValue> = {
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
    } as Record<string, DynamicValue>)[selectedValueTertiaryRequest] || selectedValueTertiaryRequest || selectedValueTertiaryOption;
  }
  return "HK" === __getLocale() ? endpointI18nMessages.localizeEndpointText("HK", selectedValueTertiaryOption, selectedValueTertiaryOption) : selectedValueTertiaryOption;
}
function relationText(fieldValueSecondaryItem, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  var selectedValueTertiarySnapshot = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
    selectedValueTertiaryHandle = selectedValueTertiarySnapshot ? __vm.graph && __vm.graph.getCellById(selectedValueTertiarySnapshot) : __vm.selectedEdge && __vm.graph && __vm.graph.getCellById(__vm.selectedEdge.getSourceCellId()),
    selectedValueTertiaryBuffer = selectedValueTertiaryHandle && (selectedValueTertiaryHandle.getData() || {});
  if (selectedValueTertiaryBuffer && "ec" === selectedValueTertiaryBuffer.componentKind) {
    var findValueQuinary = (selectedValueTertiaryBuffer.routers || []).find(function (entryItemTertiaryResponse?: DynamicValue) {
      return entryItemTertiaryResponse && entryItemTertiaryResponse.id === fieldValueSecondaryItem;
    });
    return __vm.endpointRouterLabel(findValueQuinary, selectedValueTertiaryBuffer.type);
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
    } as Record<string, DynamicValue>)[fieldValueSecondaryItem] || fieldValueSecondaryItem;
  return endpointI18nMessages.localizeEndpointText(__getLocale(), selectedValueTertiaryMap, fieldValueSecondaryItem);
}
function setNodeField(fieldValueSecondaryCandidate, fieldValueSecondaryContext) {
  if (__setProperty(__vm.nodeForm.configuration, fieldValueSecondaryCandidate, fieldValueSecondaryContext), "provider" === fieldValueSecondaryCandidate && fieldValueSecondaryContext && "custom" !== fieldValueSecondaryContext) {
    var findValueSenary = (("ai/localIntent" === __vm.nodeForm.type ? __vm.nodeForm.aiEmbeddingProviders : __vm.nodeForm.aiProviders) || []).find(function (entryItemTertiaryRequest?: DynamicValue) {
      return entryItemTertiaryRequest.id === fieldValueSecondaryContext;
    });
    if (findValueSenary) {
      findValueSenary.url && __setProperty(__vm.nodeForm.configuration, "url", findValueSenary.url);
      var derivedListCaptured = (Array.isArray(findValueSenary.models) ? findValueSenary.models : []).map(function (entryItemTertiaryOption?: DynamicValue) {
        return entryItemTertiaryOption && null != entryItemTertiaryOption.value ? entryItemTertiaryOption.value : entryItemTertiaryOption;
      }).filter(Boolean);
      findValueSenary.defaultModel ? __setProperty(__vm.nodeForm.configuration, "model", findValueSenary.defaultModel) : derivedListCaptured.includes(__vm.nodeForm.configuration.model) || __setProperty(__vm.nodeForm.configuration, "model", derivedListCaptured[0] || "");
    }
  }
  "provider" === fieldValueSecondaryCandidate && __vm.syncProviderModelOptions(fieldValueSecondaryContext);
  __vm.applyNodeForm();
}
function setNodeRefMode(fieldValueSecondaryReference) {
  var nodePrimaryRefFieldValueQuaternary = __vm.nodePrimaryRefField;
  nodePrimaryRefFieldValueQuaternary && "custom" === fieldValueSecondaryReference && (__setProperty(__vm.nodeForm.configuration, nodePrimaryRefFieldValueQuaternary.name, ""), __vm.applyNodeForm());
}
function setSharedRef(fieldValueSecondarySummary) {
  var nodePrimaryRefFieldValueQuinary = __vm.nodePrimaryRefField;
  nodePrimaryRefFieldValueQuinary && (__setProperty(__vm.nodeForm.configuration, nodePrimaryRefFieldValueQuinary.name, fieldValueSecondarySummary ? "ref://".concat(fieldValueSecondarySummary) : ""), __vm.applyNodeForm());
}
function syncProviderModelOptions(fieldValueSecondaryDetail) {
  if (fieldValueSecondaryDetail && "custom" !== fieldValueSecondaryDetail) {
    var findValueSeptenary = (("ai/localIntent" === __vm.nodeForm.type ? __vm.nodeForm.aiEmbeddingProviders : __vm.nodeForm.aiProviders) || []).find(function (entryItemTertiaryState?: DynamicValue) {
        return entryItemTertiaryState.id === fieldValueSecondaryDetail;
      }),
      findIndexValueSecondary = (__vm.nodeForm.fields || []).findIndex(function (entryItemTertiarySnapshot?: DynamicValue) {
        return "model" === entryItemTertiarySnapshot.name;
      });
    if (findValueSeptenary && !(findIndexValueSecondary < 0)) {
      var findIndexValue2Value = __vm.nodeForm.fields[findIndexValueSecondary];
      __setProperty(__vm.nodeForm.fields, findIndexValueSecondary, mergeRecords(mergeRecords({}, findIndexValue2Value), {}, {
        component: mergeRecords(mergeRecords({}, findIndexValue2Value.component || {}), {}, {
          type: "select",
          options: findValueSeptenary.models || []
        })
      }));
    }
  }
}
function setEndpointRouterField(fieldValueSecondaryPayload, fieldValueSecondaryResponse) {
  var selectedValueTertiaryGroup = Array.isArray(__vm.nodeForm.routers) ? JSON.parse(JSON.stringify(__vm.nodeForm.routers)) : [],
    selectedValueTertiaryNode = selectedValueTertiaryGroup[0] || {
      id: "".concat(__vm.selectedNode && __vm.selectedNode.id, "-router"),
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
  __setProperty(__vm.nodeForm, "routers", selectedValueTertiaryGroup);
  __vm.applyNodeForm();
}
function setEndpointRouteProperty(fieldValueSecondaryRequest, fieldValueSecondaryOption) {
  var selectedValueTertiaryField = Array.isArray(__vm.nodeForm.routers) ? JSON.parse(JSON.stringify(__vm.nodeForm.routers)) : [],
    selectedValueTertiaryFlag = selectedValueTertiaryField[0] || {
      id: "".concat(__vm.selectedNode && __vm.selectedNode.id, "-router"),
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
  __setProperty(__vm.nodeForm, "routers", selectedValueTertiaryField);
  __vm.applyNodeForm();
}
function endpointProcessorOptions(fieldValueSecondaryState) {
  var selectedValueTertiaryMessage = __vm.nodeForm.routerForm && __vm.nodeForm.routerForm.options && __vm.nodeForm.routerForm.options[fieldValueSecondaryState];
  return Array.isArray(selectedValueTertiaryMessage) ? selectedValueTertiaryMessage : [];
}
function endpointRouterShowProcessors(fieldValueSecondarySnapshot) {
  if (!__vm.nodeForm.routerForm) return false;
  var selectedValueTertiaryTask = __vm.nodeForm.routerForm["from" === fieldValueSecondarySnapshot ? "from" : "to"] && __vm.nodeForm.routerForm["from" === fieldValueSecondarySnapshot ? "from" : "to"].processors;
  return !selectedValueTertiaryTask || true !== selectedValueTertiaryTask.hide;
}
function blankEndpointRouter() {
  var typeValueSecondary = __vm.nodeForm.type,
    selectedValueTertiaryStep = "endpoint/http" === typeValueSecondary ? ["POST"] : "endpoint/schedule" === typeValueSecondary ? ["", ""] : [],
    requestRecord: Record<string, DynamicValue> = {
      id: "router-".concat(__vm.selectedNode && __vm.selectedNode.id, "-").concat(Date.now()),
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
  return __vm.nodeForm.routerForm && __vm.nodeForm.routerForm.hide && (requestRecord.from.path = "*"), requestRecord;
}
function addEndpointRouter() {
  __vm.endpointRouterForm = __vm.blankEndpointRouter();
  __vm.endpointRouterEditing = false;
  __vm.endpointRouterIndex = -1;
  __vm.endpointRouterVisible = true;
}
function editEndpointRouter(recordItemCaptured) {
  if (__vm.endpointRouterForm = JSON.parse(JSON.stringify(recordItemCaptured || __vm.blankEndpointRouter())), __vm.endpointRouterForm.params = Array.isArray(__vm.endpointRouterForm.params) ? __vm.endpointRouterForm.params : [], "endpoint/mcpServer" === __vm.nodeForm.type) {
    var selectedValueTertiaryFrame = __vm.endpointRouterForm.from || {},
      selectedValueTertiaryTab = selectedValueTertiaryFrame.configuration || {};
    __vm.endpointRouterForm.params = [__vm.endpointRouterForm.params[0] || selectedValueTertiaryFrame.desc || selectedValueTertiaryTab.description || "", __vm.endpointRouterForm.params[1] || selectedValueTertiaryFrame.inputSchema || ""];
    delete selectedValueTertiaryFrame.desc;
    delete selectedValueTertiaryFrame.inputSchema;
    __vm.endpointRouterForm.from = selectedValueTertiaryFrame;
  }
  __vm.endpointRouterForm.from = mergeRecords(mergeRecords({}, __vm.endpointRouterForm.from || {}), {}, {
    processors: Array.isArray(__vm.endpointRouterForm.from && __vm.endpointRouterForm.from.processors) ? __vm.endpointRouterForm.from.processors : []
  });
  __vm.endpointRouterForm.to = mergeRecords(mergeRecords({}, __vm.endpointRouterForm.to || {}), {}, {
    processors: Array.isArray(__vm.endpointRouterForm.to && __vm.endpointRouterForm.to.processors) ? __vm.endpointRouterForm.to.processors : []
  });
  __vm.endpointRouterIndex = (__vm.nodeForm.routers || []).findIndex(function (entryItemTertiaryHandle?: DynamicValue) {
    return entryItemTertiaryHandle && entryItemTertiaryHandle.id === recordItemCaptured.id;
  });
  __vm.endpointRouterEditing = true;
  __vm.endpointRouterVisible = true;
}
function removeEndpointRouter(recordItemCombined) {
  var componentInstanceUpdated = __vm;
  recordItemCombined && __vm.selectedNode && __vm.graph && __vm.graph.getEdges().filter(function (entryItemTertiaryBuffer?: DynamicValue) {
    return entryItemTertiaryBuffer.getSourceCellId() === componentInstanceUpdated.selectedNode.id && (entryItemTertiaryBuffer.getData() || {}).routerId === recordItemCombined.id;
  }).forEach(function (entryItemTertiaryList?: DynamicValue) {
    return componentInstanceUpdated.graph.removeEdge(entryItemTertiaryList);
  });
  var derivedListCombined = (__vm.nodeForm.routers || []).filter(function (entryItemTertiaryMap?: DynamicValue) {
    return !recordItemCombined || entryItemTertiaryMap.id !== recordItemCombined.id;
  });
  __setProperty(__vm.nodeForm, "routers", derivedListCombined);
  __vm.applyNodeForm();
  __vm.endpointRouterIndex >= derivedListCombined.length && (__vm.endpointRouterIndex = -1);
}
function saveEndpointRouter() {
  var parsedDataSecondary = JSON.parse(JSON.stringify(__vm.endpointRouterForm || __vm.blankEndpointRouter()));
  if (parsedDataSecondary.from = parsedDataSecondary.from || {
    path: "",
    configuration: {},
    processors: []
  }, parsedDataSecondary.to = parsedDataSecondary.to || {
    path: "",
    configuration: {},
    processors: []
  }, parsedDataSecondary.params = Array.isArray(parsedDataSecondary.params) ? parsedDataSecondary.params : [], delete parsedDataSecondary.from.desc, delete parsedDataSecondary.from.inputSchema, parsedDataSecondary.id || (parsedDataSecondary.id = "router-".concat(__vm.selectedNode && __vm.selectedNode.id, "-").concat(Date.now())), !(parsedDataSecondary.from.path || __vm.nodeForm.routerForm && __vm.nodeForm.routerForm.hide)) return __message.error(__vm.$t("FlowManager.requiredField", {
    node: __vm.nodeForm.name,
    field: __vm.endpointRoutePathLabel
  }));
  if (["endpoint/schedule", "endpoint/mcpServer"].includes(__vm.nodeForm.type) && parsedDataSecondary.params.length < 2 && (parsedDataSecondary.params = ([] as DynamicValue[]).concat(toArray(parsedDataSecondary.params), toArray(Array(2 - parsedDataSecondary.params.length).fill("")))), "endpoint/mcpServer" === __vm.nodeForm.type && !String(parsedDataSecondary.params[0] || "").trim()) return __message.error(__vm.$t("FlowManager.requiredField", {
    node: __vm.nodeForm.name,
    field: __vm.$t("FlowManager.endpointMcpDescription")
  }));
  "endpoint/http" !== __vm.nodeForm.type || parsedDataSecondary.params.length || (parsedDataSecondary.params = ["POST"]);
  var derivedListCompact = (__vm.nodeForm.routers || []).map(function (entryItemTertiaryGroup?: DynamicValue) {
    return JSON.parse(JSON.stringify(entryItemTertiaryGroup));
  });
  if (__vm.endpointRouterEditing && __vm.endpointRouterIndex >= 0 ? derivedListCompact.splice(__vm.endpointRouterIndex, 1, parsedDataSecondary) : derivedListCompact.push(parsedDataSecondary), "endpoint/mcpServer" === __vm.nodeForm.type) {
    var derivedListComputed = derivedListCompact.map(function (entryItemTertiaryNode?: DynamicValue) {
      return entryItemTertiaryNode && entryItemTertiaryNode.from && entryItemTertiaryNode.from.path;
    }).filter(Boolean);
    if (new Set(derivedListComputed).size !== derivedListComputed.length) return __message.error(__vm.$t("FlowManager.duplicateRoute"));
  }
  __setProperty(__vm.nodeForm, "routers", derivedListCompact);
  __vm.applyNodeForm();
  __vm.endpointRouterVisible = false;
}
function validateRequiredFields() {
  var currentValueSecondaryNode: DynamicValue,
    componentInstanceValidated = __vm,
    selectedValueQuaternaryEntry = __vm.graph ? __vm.graph.getNodes() : [],
    computedValueAuxiliary = createIterator(selectedValueQuaternaryEntry);
  try {
    var currentValueSecondaryField: DynamicValue,
      handleActionQuaternary = function () {
        var fieldValueSecondaryHandle = currentValueSecondaryNode.value,
          selectedValueQuaternaryRecord = fieldValueSecondaryHandle.getData() || {},
          selectedValueQuaternaryValue = selectedValueQuaternaryRecord.configuration || {},
          isMultiDataPointTypeValue = componentInstanceValidated.isMultiDataPointType(selectedValueQuaternaryRecord.type),
          computedValueAlternate = "ism/deviceStatusInput" === selectedValueQuaternaryRecord.type;
        if ((isMultiDataPointTypeValue || ["ism/deviceOutput", "ism/writeAndConfirm", "ism/derivedDataOutput", "ism/alarmAction"].includes(selectedValueQuaternaryRecord.type)) && (!selectedValueQuaternaryValue.deviceUuid || (isMultiDataPointTypeValue ? !(Array.isArray(selectedValueQuaternaryValue.dataUuids) && selectedValueQuaternaryValue.dataUuids.length) : !selectedValueQuaternaryValue.dataUuid)) || computedValueAlternate && !selectedValueQuaternaryValue.deviceUuid) return componentInstanceValidated.selectNode(fieldValueSecondaryHandle), __message.error(componentInstanceValidated.$t(computedValueAlternate ? "FlowManager.nodeDeviceRequired" : "FlowManager.nodeDataPointRequired", {
          node: selectedValueQuaternaryRecord.name || selectedValueQuaternaryRecord.type
        })), __nextTick(function () {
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
          if (selectedValueQuaternaryResult.some(function (entryItemTertiaryField?: DynamicValue) {
            var selectedValueQuaternaryDetail = entryItemTertiaryField && entryItemTertiaryField.from && entryItemTertiaryField.from.path;
            return selectedValueQuaternaryItem && componentInstanceValidated.fieldIsRequired(selectedValueQuaternaryItem) && !selectedValueQuaternaryDetail ? (selectedValueQuaternaryReference = selectedValueQuaternaryItem, true) : !paramsValue || !componentInstanceValidated.fieldIsRequired(paramsValue) || "endpoint/schedule" !== selectedValueQuaternaryRecord.type || Array.isArray(entryItemTertiaryField && entryItemTertiaryField.params) && entryItemTertiaryField.params[0] ? !(!selectedValueQuaternaryCandidate || !componentInstanceValidated.fieldIsRequired(selectedValueQuaternaryCandidate) || "endpoint/mcpServer" !== selectedValueQuaternaryRecord.type || entryItemTertiaryField && String(Array.isArray(entryItemTertiaryField.params) && entryItemTertiaryField.params[0] || entryItemTertiaryField.from && entryItemTertiaryField.from.desc || "").trim()) && (selectedValueQuaternaryReference = mergeRecords(mergeRecords({}, selectedValueQuaternaryCandidate), {}, {
              name: "desc"
            }), true) : (selectedValueQuaternaryReference = paramsValue, true);
          }), selectedValueQuaternaryReference) return componentInstanceValidated.selectNode(fieldValueSecondaryHandle), __message.error(componentInstanceValidated.$t("FlowManager.requiredField", {
            node: selectedValueQuaternaryRecord.name || selectedValueQuaternaryRecord.type,
            field: componentInstanceValidated.fieldText(selectedValueQuaternaryReference, "label")
          })), {
            v: false
          };
          if ("endpoint/mcpServer" === selectedValueQuaternaryRecord.type && selectedValueQuaternaryContext) {
            if (selectedValueQuaternaryResult.find(function (entryItemTertiaryFlag?: DynamicValue) {
              return entryItemTertiaryFlag && (Array.isArray(entryItemTertiaryFlag.params) && entryItemTertiaryFlag.params[1] || entryItemTertiaryFlag.from && entryItemTertiaryFlag.from.inputSchema) && !componentInstanceValidated.validJson(Array.isArray(entryItemTertiaryFlag.params) && entryItemTertiaryFlag.params[1] || entryItemTertiaryFlag.from && entryItemTertiaryFlag.from.inputSchema);
            })) return componentInstanceValidated.selectNode(fieldValueSecondaryHandle), __message.error(componentInstanceValidated.$t("FlowManager.invalidField", {
              node: selectedValueQuaternaryRecord.name || selectedValueQuaternaryRecord.type,
              field: componentInstanceValidated.fieldText(mergeRecords(mergeRecords({}, selectedValueQuaternaryContext), {}, {
                name: "inputSchema"
              }), "label")
            })), {
              v: false
            };
          }
          if (selectedValueQuaternaryRecord.routerForm.from && selectedValueQuaternaryRecord.routerForm.from.path && selectedValueQuaternaryRecord.routerForm.from.path.unique) {
            var derivedListContextual = selectedValueQuaternaryResult.map(function (entryItemTertiaryMessage?: DynamicValue) {
              return entryItemTertiaryMessage && entryItemTertiaryMessage.from && entryItemTertiaryMessage.from.path;
            }).filter(Boolean);
            if (new Set(derivedListContextual).size !== derivedListContextual.length) return componentInstanceValidated.selectNode(fieldValueSecondaryHandle), __message.error(componentInstanceValidated.$t("FlowManager.duplicateRoute")), {
              v: false
            };
          }
        }
        var selectedValueQuaternarySummary = componentInstanceValidated.fieldValidationIssue(selectedValueQuaternaryRecord.fields || [], selectedValueQuaternaryValue) || componentInstanceValidated.toolValidationIssue(selectedValueQuaternaryRecord, selectedValueQuaternaryValue);
        return selectedValueQuaternarySummary && "required" === selectedValueQuaternarySummary.kind ? (componentInstanceValidated.selectNode(fieldValueSecondaryHandle), __message.error(componentInstanceValidated.$t("FlowManager.requiredField", {
          node: selectedValueQuaternaryRecord.name || selectedValueQuaternaryRecord.type,
          field: componentInstanceValidated.fieldText(selectedValueQuaternarySummary.field, "label")
        })), {
          v: false
        }) : selectedValueQuaternarySummary && "invalid" === selectedValueQuaternarySummary.kind ? (componentInstanceValidated.selectNode(fieldValueSecondaryHandle), __message.error(componentInstanceValidated.$t("FlowManager.invalidField", {
          node: selectedValueQuaternaryRecord.name || selectedValueQuaternaryRecord.type,
          field: componentInstanceValidated.fieldText(selectedValueQuaternarySummary.field, "label")
        })), {
          v: false
        }) : void 0;
      };
    for (computedValueAuxiliary.s(); !(currentValueSecondaryNode = computedValueAuxiliary.n()).done;) if (currentValueSecondaryField = handleActionQuaternary()) return currentValueSecondaryField.v;
  } catch (currentValueSecondaryFlag: DynamicValue) {
    computedValueAuxiliary.e(currentValueSecondaryFlag);
  } finally {
    computedValueAuxiliary.f();
  }
  return true;
}
function categoryLabel(fieldValueSecondaryBuffer) {
  var derivedListCurrent = "FlowManager.categories.".concat(fieldValueSecondaryBuffer),
    $tValueQuaternary = __vm.$t(derivedListCurrent);
  return $tValueQuaternary === derivedListCurrent ? fieldValueSecondaryBuffer : $tValueQuaternary;
}
function categoryIcon(fieldValueSecondaryList) {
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
  } as Record<string, DynamicValue>)[fieldValueSecondaryList] || "appstore";
}
function categoryClass(fieldValueSecondaryMap) {
  return "category-".concat(String(fieldValueSecondaryMap || "other").replace(/[^a-z0-9_-]/gi, "-"));
}
function nodeColor(fieldValueSecondaryGroup, fieldValueSecondaryNode) {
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
  } as Record<string, DynamicValue>)[fieldValueSecondaryGroup] || {
    fill: "#f7f9fa",
    stroke: "#6f8190"
  };
}
function defaultFieldValue(recordItemCompact) {
  return "bool" !== recordItemCompact.type && (__vm.isNumberField(recordItemCompact) ? 0 : __vm.isComplexField(recordItemCompact) ? recordItemCompact.type && recordItemCompact.type.startsWith("map") ? {} : [] : "");
}
function hasOfficialDefault(fieldValueSecondaryField) {
  return Boolean(fieldValueSecondaryField) || fieldValueSecondaryField === 0;
}
function cloneFieldValue(fieldValueSecondaryFlag) {
  if (null == fieldValueSecondaryFlag) return fieldValueSecondaryFlag;
  if ("object" !== typeOfValue(fieldValueSecondaryFlag)) return fieldValueSecondaryFlag;
  try {
    return JSON.parse(JSON.stringify(fieldValueSecondaryFlag));
  } catch (currentValueSecondaryMessage: DynamicValue) {
    return fieldValueSecondaryFlag;
  }
}
function isNumberField(recordItemComputed) {
  return /^(u?int|float)/.test(recordItemComputed.type || "");
}
function isComplexField(recordItemContextual) {
  return /^(\[|map|struct)/.test(recordItemContextual.type || "") || recordItemContextual.fields && recordItemContextual.fields.length;
}
function isCodeField(componentValue) {
  return componentValue.component && "codeEditor" === componentValue.component.type;
}
function complexFieldValue(recordItemCurrent) {
  var memberValueQuinary = __vm.nodeForm.configuration[recordItemCurrent.name];
  try {
    return JSON.stringify(memberValueQuinary, null, 2);
  } catch (currentValueSecondaryTask: DynamicValue) {
    return String(null == memberValueQuinary ? "" : memberValueQuinary);
  }
}
function setComplexField(recordItemDerived, fieldValueSecondaryMessage) {
  try {
    __setProperty(__vm.nodeForm.configuration, recordItemDerived.name, JSON.parse(fieldValueSecondaryMessage));
    __vm.applyNodeForm();
  } catch (currentValueSecondaryStep: DynamicValue) {
    return;
  }
}
function updateEdgeLabel(getSourceCellIdValue, fieldValueSecondaryTask) {
  return flowgraphMod.updateEdgeLabel.apply(__vm, arguments as DynamicValue);
}
function endpointRouterLabel(recordItemDetailed, fieldValueSecondaryStep) {
  if (!recordItemDetailed) return "";
  if ("endpoint/mcpServer" === fieldValueSecondaryStep) return recordItemDetailed.from && recordItemDetailed.from.path || recordItemDetailed.id || "";
  var selectedValueQuaternarySnapshot = Array.isArray(recordItemDetailed.params) ? recordItemDetailed.params.join(" ") : "",
    selectedValueQuaternaryHandle = recordItemDetailed.from && recordItemDetailed.from.path || "";
  return "".concat(selectedValueQuaternarySnapshot).concat(selectedValueQuaternarySnapshot && selectedValueQuaternaryHandle ? " " : "").concat(selectedValueQuaternaryHandle).trim() || recordItemDetailed.id || "";
}
function ensureEndpointEdgeRouter(getSourceCellIdValueSecondary) {
  return flowgraphMod.ensureEndpointEdgeRouter.apply(__vm, arguments as DynamicValue);
}
function endpointPathTargets(fieldValueSecondaryFrame, fieldValueSecondaryTab) {
  return flowgraphMod.endpointPathTargets.apply(__vm, arguments as DynamicValue);
}
function setEdgeRelation(fieldValueTertiaryEntry) {
  return flowgraphMod.setEdgeRelation.apply(__vm, arguments as DynamicValue);
}
function deleteSelectedEdge() {
  return flowgraphMod.deleteSelectedEdge.apply(__vm, arguments as DynamicValue);
}
function formatDateTime(fieldValueTertiaryRecord) {
  if (!fieldValueTertiaryRecord) return "-";
  var dateValue = new Date(fieldValueTertiaryRecord);
  if (Number.isNaN(dateValue.getTime())) return String(fieldValueTertiaryRecord);
  var handleActionQuinary = function (fieldValueTertiaryValue?: DynamicValue) {
    return String(fieldValueTertiaryValue).padStart(2, "0");
  };
  return "".concat(dateValue.getFullYear(), "-").concat(handleActionQuinary(dateValue.getMonth() + 1), "-").concat(handleActionQuinary(dateValue.getDate()), " ").concat(handleActionQuinary(dateValue.getHours()), ":").concat(handleActionQuinary(dateValue.getMinutes()), ":").concat(handleActionQuinary(dateValue.getSeconds()));
}
const __state: Record<string, DynamicValue> = {
  get graph() {return graph.value;},
  set graph(v: DynamicValue) {graph.value = v;},
  get flows() {return flows.value;},
  set flows(v: DynamicValue) {flows.value = v;},
  get components() {return components.value;},
  set components(v: DynamicValue) {components.value = v;},
  get current() {return current.value;},
  set current(v: DynamicValue) {current.value = v;},
  get selectedNode() {return selectedNode.value;},
  set selectedNode(v: DynamicValue) {selectedNode.value = v;},
  get selectedEdge() {return selectedEdge.value;},
  set selectedEdge(v: DynamicValue) {selectedEdge.value = v;},
  get draggingComponent() {return draggingComponent.value;},
  set draggingComponent(v: DynamicValue) {draggingComponent.value = v;},
  get editorVisible() {return editorVisible.value;},
  set editorVisible(v: DynamicValue) {editorVisible.value = v;},
  get nodeForm() {return nodeForm.value;},
  set nodeForm(v: DynamicValue) {nodeForm.value = v;},
  get loading() {return loading.value;},
  set loading(v: DynamicValue) {loading.value = v;},
  get saving() {return saving.value;},
  set saving(v: DynamicValue) {saving.value = v;},
  get paletteSearch() {return paletteSearch.value;},
  set paletteSearch(v: DynamicValue) {paletteSearch.value = v;},
  get paletteCollapsed() {return paletteCollapsed.value;},
  set paletteCollapsed(v: DynamicValue) {paletteCollapsed.value = v;},
  get selectedCategory() {return selectedCategory.value;},
  set selectedCategory(v: DynamicValue) {selectedCategory.value = v;},
  get flowDrawer() {return flowDrawer.value;},
  set flowDrawer(v: DynamicValue) {flowDrawer.value = v;},
  get propertiesVisible() {return propertiesVisible.value;},
  set propertiesVisible(v: DynamicValue) {propertiesVisible.value = v;},
  get debugVisible() {return debugVisible.value;},
  set debugVisible(v: DynamicValue) {debugVisible.value = v;},
  get debugging() {return debugging.value;},
  set debugging(v: DynamicValue) {debugging.value = v;},
  get debugStatus() {return debugStatus.value;},
  set debugStatus(v: DynamicValue) {debugStatus.value = v;},
  get debugEvents() {return debugEvents.value;},
  set debugEvents(v: DynamicValue) {debugEvents.value = v;},
  get debugResponse() {return debugResponse.value;},
  set debugResponse(v: DynamicValue) {debugResponse.value = v;},
  get debugTrace() {return debugTrace.value;},
  set debugTrace(v: DynamicValue) {debugTrace.value = v;},
  get debugInputLoading() {return debugInputLoading.value;},
  set debugInputLoading(v: DynamicValue) {debugInputLoading.value = v;},
  get debugInputs() {return debugInputs.value;},
  set debugInputs(v: DynamicValue) {debugInputs.value = v;},
  get debugInputKey() {return debugInputKey.value;},
  set debugInputKey(v: DynamicValue) {debugInputKey.value = v;},
  get debugPlaybackSteps() {return debugPlaybackSteps.value;},
  set debugPlaybackSteps(v: DynamicValue) {debugPlaybackSteps.value = v;},
  get debugPlaybackIndex() {return debugPlaybackIndex.value;},
  set debugPlaybackIndex(v: DynamicValue) {debugPlaybackIndex.value = v;},
  get debugPlaybackState() {return debugPlaybackState.value;},
  set debugPlaybackState(v: DynamicValue) {debugPlaybackState.value = v;},
  get debugPlaybackTimer() {return debugPlaybackTimer.value;},
  set debugPlaybackTimer(v: DynamicValue) {debugPlaybackTimer.value = v;},
  get debugPlaybackActiveEdges() {return debugPlaybackActiveEdges.value;},
  set debugPlaybackActiveEdges(v: DynamicValue) {debugPlaybackActiveEdges.value = v;},
  get nodeActionStyle() {return nodeActionStyle.value;},
  set nodeActionStyle(v: DynamicValue) {nodeActionStyle.value = v;},
  get nodeExecuting() {return nodeExecuting.value;},
  set nodeExecuting(v: DynamicValue) {nodeExecuting.value = v;},
  get nodeExecutionMode() {return nodeExecutionMode.value;},
  set nodeExecutionMode(v: DynamicValue) {nodeExecutionMode.value = v;},
  get quickEditVisible() {return quickEditVisible.value;},
  set quickEditVisible(v: DynamicValue) {quickEditVisible.value = v;},
  get quickEditing() {return quickEditing.value;},
  set quickEditing(v: DynamicValue) {quickEditing.value = v;},
  get quickEditForm() {return quickEditForm.value;},
  set quickEditForm(v: DynamicValue) {quickEditForm.value = v;},
  get endpointRouterVisible() {return endpointRouterVisible.value;},
  set endpointRouterVisible(v: DynamicValue) {endpointRouterVisible.value = v;},
  get endpointRouterEditing() {return endpointRouterEditing.value;},
  set endpointRouterEditing(v: DynamicValue) {endpointRouterEditing.value = v;},
  get endpointRouterIndex() {return endpointRouterIndex.value;},
  set endpointRouterIndex(v: DynamicValue) {endpointRouterIndex.value = v;},
  get endpointRouterForm() {return endpointRouterForm.value;},
  set endpointRouterForm(v: DynamicValue) {endpointRouterForm.value = v;},
  get devicePointVisible() {return devicePointVisible.value;},
  set devicePointVisible(v: DynamicValue) {devicePointVisible.value = v;},
  get deviceCatalogLoading() {return deviceCatalogLoading.value;},
  set deviceCatalogLoading(v: DynamicValue) {deviceCatalogLoading.value = v;},
  get outputDeviceTree() {return outputDeviceTree.value;},
  set outputDeviceTree(v: DynamicValue) {outputDeviceTree.value = v;},
  get outputDataPoints() {return outputDataPoints.value;},
  set outputDataPoints(v: DynamicValue) {outputDataPoints.value = v;},
  get devicePointForm() {return devicePointForm.value;},
  set devicePointForm(v: DynamicValue) {devicePointForm.value = v;},
  get form() {return form;},
  get standaloneDesigner() {return standaloneDesigner.value;},
  get debugDrawerWidth() {return debugDrawerWidth.value;},
  get debugPlaybackLabel() {return debugPlaybackLabel.value;},
  get debugResponseText() {return debugResponseText.value;},
  get debugSelectedInput() {return debugSelectedInput.value;},
  get debugSelectedPayload() {return debugSelectedPayload.value;},
  get debugSelectedPreview() {return debugSelectedPreview.value;},
  get debugTraceGroups() {return debugTraceGroups.value;},
  get deviceDataBindingNode() {return deviceDataBindingNode.value;},
  get deviceDataMultiSelect() {return deviceDataMultiSelect.value;},
  get deviceOnlyBindingNode() {return deviceOnlyBindingNode.value;},
  get selectedNodeIsEndpoint() {return selectedNodeIsEndpoint.value;},
  get flowRuleChainOptions() {return flowRuleChainOptions.value;},
  get flowNodeOptions() {return flowNodeOptions.value;},
  get endpointRouterFields() {return endpointRouterFields.value;},
  get nodePrimaryRefField() {return nodePrimaryRefField.value;},
  get nodeRefMode() {return nodeRefMode.value;},
  get sharedRefId() {return sharedRefId.value;},
  get sharedRefOptions() {return sharedRefOptions.value;},
  get endpointRouterConfiguration() {return endpointRouterConfiguration.value;},
  get endpointRouteVisible() {return endpointRouteVisible.value;},
  get endpointRoutePathLabel() {return endpointRoutePathLabel.value;},
  get endpointHttpMethods() {return endpointHttpMethods.value;},
  get endpointMethod() {return endpointMethod.value;},
  get endpointFromProcessors() {return endpointFromProcessors.value;},
  get endpointToProcessors() {return endpointToProcessors.value;},
  get endpointShowFromProcessors() {return endpointShowFromProcessors.value;},
  get endpointShowToProcessors() {return endpointShowToProcessors.value;},
  get endpointWait() {return endpointWait.value;},
  get endpointScheduleMessage() {return endpointScheduleMessage.value;},
  get endpointScheduleType() {return endpointScheduleType.value;},
  get endpointMcpDescription() {return endpointMcpDescription.value;},
  get endpointMcpInputSchema() {return endpointMcpInputSchema.value;},
  get fieldLabeler() {return fieldLabeler.value;},
  get fieldOptionLabeler() {return fieldOptionLabeler.value;},
  get deviceDataPointFieldLabel() {return deviceDataPointFieldLabel.value;},
  get deviceDataPointHelp() {return deviceDataPointHelp.value;},
  get deviceDataPointPlaceholder() {return deviceDataPointPlaceholder.value;},
  get visibleNodeFields() {return visibleNodeFields.value;},
  get deviceDataPointDisplay() {return deviceDataPointDisplay.value;},
  get flowColumns() {return flowColumns.value;},
  get catalogCategories() {return catalogCategories.value;},
  get activeCatalogCategory() {return activeCatalogCategory.value;},
  get activeCatalogTitle() {return activeCatalogTitle.value;},
  get visibleComponents() {return visibleComponents.value;},
  get edgeRelation() {return edgeRelation.value;},
  get edgeRelations() {return edgeRelations.value;},
  get edgeRelationAllowCreate() {return edgeRelationAllowCreate.value;},
  clearGraphSelection: clearGraphSelection,
  getGraphSelectedCell: getGraphSelectedCell,
  handleFlowKeydown: handleFlowKeydown,
  initGraph: initGraph,
  loadComponents: loadComponents,
  refresh: refresh,
  showEditor: showEditor,
  resizeGraph: resizeGraph,
  togglePalette: togglePalette,
  toggleProperties: toggleProperties,
  selectCategory: selectCategory,
  closeEditor: closeEditor,
  newFlow: newFlow,
  createNewFlow: createNewFlow,
  openFlow: openFlow,
  loadFlow: loadFlow,
  openDesigner: openDesigner,
  openHelp: openHelp,
  openDebug: openDebug,
  closeDebug: closeDebug,
  startDebugRealtimeListener: startDebugRealtimeListener,
  stopDebugRealtimeListener: stopDebugRealtimeListener,
  handleDebugRealtimePush: handleDebugRealtimePush,
  handleDebugRealtimeAlarm: handleDebugRealtimeAlarm,
  alarmDebugPayload: alarmDebugPayload,
  debugInputBindings: debugInputBindings,
  refreshDebugInputs: refreshDebugInputs,
  normalizeRealtimeValue: normalizeRealtimeValue,
  debugInputLabel: debugInputLabel,
  displayRealtimeValue: displayRealtimeValue,
  debugInputValueLabel: debugInputValueLabel,
  realtimeDebugRequest: realtimeDebugRequest,
  aggregateDebugRequests: aggregateDebugRequests,
  runDebug: runDebug,
  parseDebugPayload: parseDebugPayload,
  formatDebugPayload: formatDebugPayload,
  formatDebugValue: formatDebugValue,
  debugNodeData: debugNodeData,
  debugNodeName: debugNodeName,
  debugNodeType: debugNodeType,
  debugDuration: debugDuration,
  debugTraceIcon: debugTraceIcon,
  debugTraceClass: debugTraceClass,
  debugRelationColor: debugRelationColor,
  buildDebugPlaybackSteps: buildDebugPlaybackSteps,
  debugPlaybackColor: debugPlaybackColor,
  debugCellView: debugCellView,
  clearDebugPlaybackClasses: clearDebugPlaybackClasses,
  resetDebugPlaybackVisuals: resetDebugPlaybackVisuals,
  stopDebugPlaybackTimer: stopDebugPlaybackTimer,
  startDebugPlayback: startDebugPlayback,
  playNextDebugStep: playNextDebugStep,
  applyDebugPlaybackStep: applyDebugPlaybackStep,
  settleDebugPlaybackStep: settleDebugPlaybackStep,
  setDebugPlaybackPaused: setDebugPlaybackPaused,
  toggleDebugPlayback: toggleDebugPlayback,
  replayDebugPlayback: replayDebugPlayback,
  clearDebugPlayback: clearDebugPlayback,
  openQuickEdit: openQuickEdit,
  saveQuickEdit: saveQuickEdit,
  ports: ports,
  addCondition: addCondition,
  addInput: addInput,
  addOutput: addOutput,
  loadDemo: loadDemo,
  addDemoEdge: addDemoEdge,
  addCatalogNode: addCatalogNode,
  startComponentDrag: startComponentDrag,
  dropComponent: dropComponent,
  addNode: addNode,
  selectNode: selectNode,
  updateNodeActionPosition: updateNodeActionPosition,
  editSelectedNode: editSelectedNode,
  runSelectedNode: runSelectedNode,
  applyNodeForm: applyNodeForm,
  resolveNodeRelationTypes: resolveNodeRelationTypes,
  isMultiDataPointType: isMultiDataPointType,
  dataPointName: dataPointName,
  normalizeDataPointConfiguration: normalizeDataPointConfiguration,
  openDevicePointSelector: openDevicePointSelector,
  loadOutputDeviceTree: loadOutputDeviceTree,
  prepareOutputDeviceTree: prepareOutputDeviceTree,
  findOutputDevice: findOutputDevice,
  selectOutputDevice: selectOutputDevice,
  loadOutputDataPoints: loadOutputDataPoints,
  selectOutputPoint: selectOutputPoint,
  confirmDevicePoint: confirmDevicePoint,
  deleteSelected: deleteSelected,
  buildDSL: buildDSL,
  loadDSL: loadDSL,
  saveCurrent: saveCurrent,
  validateCurrent: validateCurrent,
  publishCurrent: publishCurrent,
  stopCurrent: stopCurrent,
  stopFlow: stopFlow,
  removeFlow: removeFlow,
  componentLabel: componentLabel,
  componentCategory: componentCategory,
  componentSourceLabel: componentSourceLabel,
  componentIcon: componentIcon,
  fieldIsRequired: fieldIsRequired,
  fieldRulesValid: fieldRulesValid,
  validJson: validJson,
  fieldValidationIssue: fieldValidationIssue,
  toolValidationIssue: toolValidationIssue,
  isFieldVisible: isFieldVisible,
  isFieldVisibleForConfiguration: isFieldVisibleForConfiguration,
  isPrimaryRefField: isPrimaryRefField,
  fieldText: fieldText,
  fieldNodeOptions: fieldNodeOptions,
  fieldOptionText: fieldOptionText,
  relationText: relationText,
  setNodeField: setNodeField,
  setNodeRefMode: setNodeRefMode,
  setSharedRef: setSharedRef,
  syncProviderModelOptions: syncProviderModelOptions,
  setEndpointRouterField: setEndpointRouterField,
  setEndpointRouteProperty: setEndpointRouteProperty,
  endpointProcessorOptions: endpointProcessorOptions,
  endpointRouterShowProcessors: endpointRouterShowProcessors,
  blankEndpointRouter: blankEndpointRouter,
  addEndpointRouter: addEndpointRouter,
  editEndpointRouter: editEndpointRouter,
  removeEndpointRouter: removeEndpointRouter,
  saveEndpointRouter: saveEndpointRouter,
  validateRequiredFields: validateRequiredFields,
  categoryLabel: categoryLabel,
  categoryIcon: categoryIcon,
  categoryClass: categoryClass,
  nodeColor: nodeColor,
  defaultFieldValue: defaultFieldValue,
  hasOfficialDefault: hasOfficialDefault,
  cloneFieldValue: cloneFieldValue,
  isNumberField: isNumberField,
  isComplexField: isComplexField,
  isCodeField: isCodeField,
  complexFieldValue: complexFieldValue,
  setComplexField: setComplexField,
  updateEdgeLabel: updateEdgeLabel,
  endpointRouterLabel: endpointRouterLabel,
  ensureEndpointEdgeRouter: ensureEndpointEdgeRouter,
  endpointPathTargets: endpointPathTargets,
  setEdgeRelation: setEdgeRelation,
  deleteSelectedEdge: deleteSelectedEdge,
  formatDateTime: formatDateTime
};
const __refsList: Record<string, DynamicValue> = { "designer": __ref_designer, "graph": __ref_graph };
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
graph.value = null;
flows.value = [];
components.value = [];
current.value = null;
selectedNode.value = null;
selectedEdge.value = null;
draggingComponent.value = null;
editorVisible.value = __vm.$route && "FlowDesigner" === __vm.$route.name;
nodeForm.value = {};
loading.value = false;
saving.value = false;
paletteSearch.value = "";
paletteCollapsed.value = false;
selectedCategory.value = "ism";
flowDrawer.value = false;
propertiesVisible.value = false;
debugVisible.value = false;
debugging.value = false;
debugStatus.value = "";
debugEvents.value = [];
debugResponse.value = null;
debugTrace.value = "debug-".concat(Date.now());
debugInputLoading.value = false;
debugInputs.value = [];
debugInputKey.value = "";
debugPlaybackSteps.value = [];
debugPlaybackIndex.value = -1;
debugPlaybackState.value = "idle";
debugPlaybackTimer.value = null;
debugPlaybackActiveEdges.value = [];
nodeActionStyle.value = {
  visibility: "hidden"
};
nodeExecuting.value = false;
nodeExecutionMode.value = "";
quickEditVisible.value = false;
quickEditing.value = false;
quickEditForm.value = {};
endpointRouterVisible.value = false;
endpointRouterEditing.value = false;
endpointRouterIndex.value = -1;
endpointRouterForm.value = {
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
};
devicePointVisible.value = false;
deviceCatalogLoading.value = false;
outputDeviceTree.value = [];
outputDataPoints.value = [];
devicePointForm.value = {
  deviceUuid: "",
  dataUuid: "",
  dataUuids: [],
  deviceName: "",
  dataName: "",
  unit: "",
  dataPoints: []
};
__watch(() => __locale.value, function (newValue: DynamicValue, oldValue: DynamicValue) {
  var componentInstanceAuxiliary = __vm;
  __vm.graph && __vm.graph.getEdges().forEach(function (entryItemCompact?: DynamicValue) {
    var selectedValueFallback = (entryItemCompact.getData() || {}).relation || "Success";
    componentInstanceAuxiliary.updateEdgeLabel(entryItemCompact, selectedValueFallback);
  });
});
__onMounted(function () {
  var componentInstanceAlternate = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValue() {
    var localValue: DynamicValue;
    return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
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
});
__onBeforeUnmount(function () {
  window.removeEventListener("keydown", __vm.handleFlowKeydown);
  __vm.stopDebugRealtimeListener();
  __vm.stopDebugPlaybackTimer();
  __vm.graph && __vm.graph.dispose();
});
defineExpose(__vm);</script>
<style src="@/styles/views/ops/FlowManager.css"></style>
