<template>

<div class="flow-page view-flow-manager" :class="{'standalone-designer':standaloneDesigner}">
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
                                                                        <a-select class="u-width-100pct" :value="nodeRefMode" @change="setNodeRefMode">
                                                                          <a-select-option value="custom">
                                                                            {{ $t('FlowManager.customConnection') }}</a-select-option>
                                                                            <a-select-option value="shared">
                                                                              {{ $t('FlowManager.sharedConnection') }}</a-select-option>
                                                                            </a-select>
                                                                          </a-form-item>
                                                                          <template v-if="'shared'===nodeRefMode">
                                                                            <a-form-item :label="fieldText(nodePrimaryRefField,'label')">
                                                                              <a-select class="u-width-100pct" :value="sharedRefId" show-search="" allow-clear="" option-filter-prop="children" @change="setSharedRef">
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
                                                                                        <a-select class="u-width-100pct" :value="endpointMethod" @change="(event) => { return setEndpointRouteProperty('method',event); }">
                                                                                          <template :key="item" v-for="item in endpointHttpMethods">
                                                                                            <a-select-option :value="item" >
                                                                                              {{ item }}</a-select-option>
                                                                                            </template>
                                                                                          </a-select>
                                                                                        </a-form-item>
                                                                                      </template>
                                                                                      <template v-if="endpointShowFromProcessors">
                                                                                        <a-form-item :label="$t('FlowManager.endpointFromProcessors')">
                                                                                          <a-select class="u-width-100pct" :value="endpointFromProcessors" mode="tags" @change="(event) => { return setEndpointRouteProperty('fromProcessors',event); }">
                                                                                            <template :key="item" v-for="item in endpointProcessorOptions('inProcessors')">
                                                                                              <a-select-option :value="item" >
                                                                                                {{ item }}</a-select-option>
                                                                                              </template>
                                                                                            </a-select>
                                                                                          </a-form-item>
                                                                                        </template>
                                                                                        <template v-if="endpointShowToProcessors">
                                                                                          <a-form-item :label="$t('FlowManager.endpointToProcessors')">
                                                                                            <a-select class="u-width-100pct" :value="endpointToProcessors" mode="tags" @change="(event) => { return setEndpointRouteProperty('toProcessors',event); }">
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
                                                                                              <a-select class="u-width-100pct" :value="endpointScheduleType" @change="(event) => { return setEndpointRouteProperty('scheduleType',event); }">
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
                                                                                                    <a-select class="u-width-100pct" :value="edgeRelation" mode="combobox" show-search="" @change="setEdgeRelation">
                                                                                                      <template :key="item" v-for="item in edgeRelations">
                                                                                                        <a-select-option :value="item" >
                                                                                                          {{ relationText(item) }}</a-select-option>
                                                                                                        </template>
                                                                                                      </a-select>
                                                                                                    </template>
                                                                                                    <template v-else>
                                                                                                      <a-select class="u-width-100pct" :value="edgeRelation" @change="setEdgeRelation">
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
                                                                                                    <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;status&quot;) || column.key === &quot;status&quot; || column.dataIndex === &quot;status&quot; || column.slotName === &quot;status&quot;">
                                                                                                      <a-tag :color="1===text?'green':'orange'">
                                                                                                        {{ 1===text?$t('FlowManager.running'):$t('FlowManager.unpublished') }}
                                                                                                      </a-tag>
                                                                                                              </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;updatedAt&quot;) || column.key === &quot;updatedAt&quot; || column.dataIndex === &quot;updatedAt&quot; || column.slotName === &quot;updatedAt&quot;">
                                                                                                      {{ formatDateTime(text) }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;operation&quot;) || column.key === &quot;operation&quot; || column.dataIndex === &quot;operation&quot; || column.slotName === &quot;operation&quot;">
                                                                                                        <span class="flow-operation-actions">
                                                                                                          <a-button type="link" icon="edit" @click="openQuickEdit(record)">
                                                                                                            {{ $t('FlowManager.edit') }}</a-button>
                                                                                                            <span class="flow-operation-divider" aria-hidden="true">
                                                                                                            </span>
                                                                                                            <a-button type="link" icon="branches" @click="openFlow(record)">
                                                                                                              {{ $t('FlowManager.design') }}</a-button>
                                                                                                              <span class="flow-operation-divider" aria-hidden="true">
                                                                                                              </span>
                                                                                                              <template v-if="1===record.Status">
                                                                                                                <a-button type="link" icon="stop" @click="stopFlow(record)">
                                                                                                                  {{ $t('FlowManager.disable') }}</a-button>
                                                                                                                  <span class="flow-operation-divider" aria-hidden="true">
                                                                                                                  </span>
                                                                                                                </template>
                                                                                                                <a-popconfirm :title="$t('FlowManager.deleteConfirm')" @confirm="removeFlow(record)">
                                                                                                                  <a-button class="danger-link" type="link" icon="delete">
                                                                                                                    {{ $t('FlowManager.delete') }}</a-button>
                                                                                                                  </a-popconfirm>
                                                                                                                </span>
                                                                                                                        </template>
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
                                                                                                                                                                  <a-tree-select class="u-width-100pct" :tree-data="outputDeviceTree" :field-names="{value:'key',title:'text',children:'children'}" tree-default-expand-all="" show-search="" tree-node-filter-prop="title" :placeholder="$t('FlowManager.chooseDevice')" v-model:value="devicePointForm.deviceUuid" @change="selectOutputDevice">
                                                                                                                                                                  </a-tree-select>
                                                                                                                                                                </a-form-item>
                                                                                                                                                                <template v-if="!(deviceOnlyBindingNode)">
                                                                                                                                                                  <a-form-item :label="deviceDataMultiSelect?$t('FlowManager.chooseDataPoints'):$t('FlowManager.chooseDataPoint')" required="">
                                                                                                                                                                    <a-select class="u-width-100pct" :value="deviceDataMultiSelect?devicePointForm.dataUuids:devicePointForm.dataUuid" :mode="deviceDataMultiSelect?'multiple':'default'" show-search="" option-filter-prop="children" :disabled="!devicePointForm.deviceUuid" :placeholder="devicePointForm.deviceUuid?deviceDataMultiSelect?$t('FlowManager.chooseDataPoints'):$t('FlowManager.chooseDataPoint'):$t('FlowManager.selectDeviceFirst')" @change="selectOutputPoint">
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
                                                                                                                                                                    <a-select class="u-width-100pct" v-model:value="endpointRouterForm.params[0]">
                                                                                                                                                                      <template :key="item" v-for="item in endpointHttpMethods">
                                                                                                                                                                        <a-select-option :value="item" >
                                                                                                                                                                          {{ item }}</a-select-option>
                                                                                                                                                                        </template>
                                                                                                                                                                      </a-select>
                                                                                                                                                                    </a-form-item>
                                                                                                                                                                  </template>
                                                                                                                                                                  <template v-if="endpointRouterShowProcessors('from')">
                                                                                                                                                                    <a-form-item :label="$t('FlowManager.endpointFromProcessors')">
                                                                                                                                                                      <a-select class="u-width-100pct" mode="tags" v-model:value="endpointRouterForm.from.processors">
                                                                                                                                                                        <template :key="item" v-for="item in endpointProcessorOptions('inProcessors')">
                                                                                                                                                                          <a-select-option :value="item" >
                                                                                                                                                                            {{ item }}</a-select-option>
                                                                                                                                                                          </template>
                                                                                                                                                                        </a-select>
                                                                                                                                                                      </a-form-item>
                                                                                                                                                                    </template>
                                                                                                                                                                    <template v-if="endpointRouterShowProcessors('to')">
                                                                                                                                                                      <a-form-item :label="$t('FlowManager.endpointToProcessors')">
                                                                                                                                                                        <a-select class="u-width-100pct" mode="tags" v-model:value="endpointRouterForm.to.processors">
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
                                                                                                                                                                          <a-select class="u-width-100pct" v-model:value="endpointRouterForm.params[1]">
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
import { useOpsFlowManagerLogic } from "@/features/ops/flow/FlowManagerLogic";
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { createIterator } from "@/utils/common/collection";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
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
import { getLocale } from "@/locales";
defineOptions({ name: "FlowManager" });
const __emitDecl = defineEmits([]);
const {__getPath, __route, __router, __t, __te, __locale, __vuex, __form_ref_form, form, __ref_designer, __ref_graph, graph, flows, components, current, selectedNode, selectedEdge, draggingComponent, editorVisible, nodeForm, loading, saving, paletteSearch, paletteCollapsed, selectedCategory, flowDrawer, propertiesVisible, debugVisible, debugging, debugStatus, debugEvents, debugResponse, debugTrace, debugInputLoading, debugInputs, debugInputKey, debugPlaybackSteps, debugPlaybackIndex, debugPlaybackState, debugPlaybackTimer, debugPlaybackActiveEdges, nodeActionStyle, nodeExecuting, nodeExecutionMode, quickEditVisible, quickEditing, quickEditForm, endpointRouterVisible, endpointRouterEditing, endpointRouterIndex, endpointRouterForm, devicePointVisible, deviceCatalogLoading, outputDeviceTree, outputDataPoints, devicePointForm, standaloneDesigner, debugDrawerWidth, debugPlaybackLabel, debugResponseText, debugSelectedInput, debugSelectedPayload, debugSelectedPreview, debugTraceGroups, deviceDataBindingNode, deviceDataMultiSelect, deviceOnlyBindingNode, selectedNodeIsEndpoint, flowRuleChainOptions, flowNodeOptions, endpointRouterFields, nodePrimaryRefField, nodeRefMode, sharedRefId, sharedRefOptions, endpointRouterConfiguration, endpointRouteVisible, endpointRoutePathLabel, endpointHttpMethods, endpointMethod, endpointFromProcessors, endpointToProcessors, endpointShowFromProcessors, endpointShowToProcessors, endpointWait, endpointScheduleMessage, endpointScheduleType, endpointMcpDescription, endpointMcpInputSchema, fieldLabeler, fieldOptionLabeler, deviceDataPointFieldLabel, deviceDataPointHelp, deviceDataPointPlaceholder, visibleNodeFields, deviceDataPointDisplay, flowColumns, catalogCategories, activeCatalogCategory, activeCatalogTitle, visibleComponents, edgeRelation, edgeRelations, edgeRelationAllowCreate, clearGraphSelection, getGraphSelectedCell, handleFlowKeydown, initGraph, loadComponents, refresh, showEditor, resizeGraph, togglePalette, toggleProperties, selectCategory, closeEditor, newFlow, createNewFlow, openFlow, loadFlow, openDesigner, openHelp, openDebug, closeDebug, startDebugRealtimeListener, stopDebugRealtimeListener, handleDebugRealtimePush, handleDebugRealtimeAlarm, alarmDebugPayload, debugInputBindings, refreshDebugInputs, normalizeRealtimeValue, debugInputLabel, displayRealtimeValue, debugInputValueLabel, realtimeDebugRequest, aggregateDebugRequests, runDebug, parseDebugPayload, formatDebugPayload, formatDebugValue, debugNodeData, debugNodeName, debugNodeType, debugDuration, debugTraceIcon, debugTraceClass, debugRelationColor, buildDebugPlaybackSteps, debugPlaybackColor, debugCellView, clearDebugPlaybackClasses, resetDebugPlaybackVisuals, stopDebugPlaybackTimer, startDebugPlayback, playNextDebugStep, applyDebugPlaybackStep, settleDebugPlaybackStep, setDebugPlaybackPaused, toggleDebugPlayback, replayDebugPlayback, clearDebugPlayback, openQuickEdit, saveQuickEdit, ports, addCondition, addInput, addOutput, loadDemo, addDemoEdge, addCatalogNode, startComponentDrag, dropComponent, addNode, selectNode, updateNodeActionPosition, editSelectedNode, runSelectedNode, applyNodeForm, resolveNodeRelationTypes, isMultiDataPointType, dataPointName, normalizeDataPointConfiguration, openDevicePointSelector, loadOutputDeviceTree, prepareOutputDeviceTree, findOutputDevice, selectOutputDevice, loadOutputDataPoints, selectOutputPoint, confirmDevicePoint, deleteSelected, buildDSL, loadDSL, saveCurrent, validateCurrent, publishCurrent, stopCurrent, stopFlow, removeFlow, componentLabel, componentCategory, componentSourceLabel, componentIcon, fieldIsRequired, fieldRulesValid, validJson, fieldValidationIssue, toolValidationIssue, isFieldVisible, isFieldVisibleForConfiguration, isPrimaryRefField, fieldText, fieldNodeOptions, fieldOptionText, relationText, setNodeField, setNodeRefMode, setSharedRef, syncProviderModelOptions, setEndpointRouterField, setEndpointRouteProperty, endpointProcessorOptions, endpointRouterShowProcessors, blankEndpointRouter, addEndpointRouter, editEndpointRouter, removeEndpointRouter, saveEndpointRouter, validateRequiredFields, categoryLabel, categoryIcon, categoryClass, nodeColor, defaultFieldValue, hasOfficialDefault, cloneFieldValue, isNumberField, isComplexField, isCodeField, complexFieldValue, setComplexField, updateEdgeLabel, endpointRouterLabel, ensureEndpointEdgeRouter, endpointPathTargets, setEdgeRelation, deleteSelectedEdge, formatDateTime, refsList, refs, __i18nProxy, state} = useOpsFlowManagerLogic(__emitDecl);
defineExpose(state);
</script>
<style src="@/styles/views/ops/FlowManager.css"></style>
