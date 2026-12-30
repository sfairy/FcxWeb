<template>
<div :class="{&quot;standalone-designer&quot;:standaloneDesigner}" class="flow-page">
  <template v-if="editorVisible">
    <header class="flow-toolbar">
      <div class="toolbar-leading">
        <a-button :title="$t(&quot;FlowManager.backToList&quot;)" shape="circle" icon="arrow-left" class="toolbar-back" @click="closeEditor">
        </a-button>
        <span class="toolbar-divider">
        </span>
        <a-button :title="$t(&quot;FlowManager.toolbox&quot;)" icon="appstore" :type="paletteCollapsed?&quot;default&quot;:&quot;primary&quot;" class="toolbar-command" @click="togglePalette">
          {{ " "+$t("FlowManager.toolbox")+" " }}</a-button>
          <a-button :title="$t(&quot;FlowManager.properties&quot;)" icon="setting" :type="propertiesVisible?&quot;primary&quot;:&quot;default&quot;" class="toolbar-command" @click="toggleProperties">
            {{ " "+$t("FlowManager.properties")+" " }}</a-button>
            <span class="toolbar-divider">
            </span>
            <a-button :title="$t(&quot;FlowManager.validate&quot;)" icon="check-circle" :disabled="!current" class="toolbar-command" @click="validateCurrent">
              {{ " "+$t("FlowManager.validate")+" " }}</a-button>
              <a-button :title="$t(&quot;FlowManager.publish&quot;)" icon="cloud-upload" :disabled="!current||!current.FlowUuid" class="toolbar-command" @click="publishCurrent">
                {{ " "+$t("FlowManager.publish")+" " }}</a-button>
                <span class="toolbar-divider">
                </span>
                <a-button :title="$t(&quot;FlowManager.undo&quot;)" icon="undo" class="toolbar-command" @click="(event1873) => { graph&&graph.undo&&graph.undo(); }">
                  {{ " "+$t("FlowManager.undo")+" " }}</a-button>
                  <a-button :title="$t(&quot;FlowManager.redo&quot;)" icon="redo" class="toolbar-command" @click="(event1875) => { graph&&graph.redo&&graph.redo(); }">
                    {{ " "+$t("FlowManager.redo")+" " }}</a-button>
                    <a-button :title="$t(&quot;FlowManager.zoomToFit&quot;)" icon="fullscreen" class="toolbar-command" @click="(event1877) => { graph&&graph.zoomToFit({padding:40}); }">
                      {{ " "+$t("FlowManager.zoomToFit")+" " }}</a-button>
                      <div class="header-confirm-actions">
                        <a-button :title="$t(&quot;FlowManager.save&quot;)" icon="check" :loading="saving" class="header-save toolbar-command" @click="saveCurrent">
                          {{ " "+$t("FlowManager.save")+" " }}</a-button>
                          <a-button :title="$t(&quot;FlowManager.cancel&quot;)" icon="close" class="header-cancel toolbar-command" @click="(event1879) => { current&&loadDSL(current.DraftJSON); }">
                            {{ " "+$t("FlowManager.cancel")+" " }}</a-button>
                          </div>
                        </div>
                        <template v-if="current">
                          <div class="flow-title">
                            <div class="flow-title-main">
                              <span :class="1===current.Status?&quot;online&quot;:&quot;offline&quot;" class="run-dot">
                              </span>
                              <strong>
                                {{ current.Name }}</strong>
                              </div>
                              <div class="flow-title-meta">
                                <span :class="1===current.Status?&quot;is-online&quot;:&quot;is-draft&quot;" class="flow-status">
                                  {{ " "+(1===current.Status?$t("FlowManager.running"):$t("FlowManager.unpublished"))+" " }}
                                </span>
                                <span class="flow-meta-divider">
                                </span>
                                <small>
                                  {{ $t("FlowManager.version")+" "+(current.Version||0) }}</small>
                                </div>
                              </div>
                            </template>
                            <template v-else>
                              <div class="flow-title">
                                <strong>
                                  {{ $t("FlowManager.title") }}</strong>
                                </div>
                              </template>
                              <div class="toolbar-actions">
                                <a-button :title="$t(&quot;FlowManager.debugHint&quot;)" icon="bug" :disabled="!current" class="toolbar-text-button" @click="openDebug">
                                  {{ $t("FlowManager.debug") }}</a-button>
                                  <a-button :title="$t(&quot;FlowManager.helpHint&quot;)" icon="question-circle" class="toolbar-text-button" @click="(event1881) => (openHelp())">
                                    {{ $t("FlowManager.help") }}</a-button>
                                  </div>
                                </header>
                                <div class="flow-workspace">
                                  <template v-if="paletteCollapsed">
                                    <aside class="collapsed-panel collapsed-panel-left" @click="togglePalette">
                                      <a-icon type="double-right">
                                      </a-icon>
                                      <span>
                                        {{ $t("FlowManager.toolbox") }}</span>
                                      </aside>
                                    </template>
                                    <template v-else>
                                      <aside class="component-palette">
                                        <div class="panel-header">
                                          <strong>
                                            {{ $t("FlowManager.toolbox") }}</strong>
                                            <a-button type="link" icon="double-left" :title="$t(&quot;displayConfig.collapse&quot;)" @click="togglePalette">
                                            </a-button>
                                          </div>
                                          <div class="palette-body">
                                            <nav class="palette-categories">
                                            </nav>
                                            <div class="palette-content">
                                              <a-input allow-clear="" :placeholder="$t(&quot;FlowManager.searchComponents&quot;)" v-model="paletteSearch" class="palette-search">
                                                <a-icon slot="prefix" type="search">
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
                                                    </div>
                                                  </template>
                                                  <template v-else>
                                                    <a-empty :description="$t(&quot;FlowManager.noComponents&quot;)">
                                                    </a-empty>
                                                  </template>
                                                </div>
                                              </div>
                                            </aside>
                                          </template>
                                          <main ref="&quot;designer&quot;" class="designer" @dragover="(event1897) => { event1897.preventDefault(); }" @drop="(event1899) => (event1899.preventDefault(),dropComponent.apply(null,arguments))">
                                            <div ref="&quot;graph&quot;" class="graph">
                                            </div>
                                            <div class="canvas-toolbar" @mousedown="(event1901) => { event1901.stopPropagation(); }" @click="(event1903) => { event1903.stopPropagation(); }">
                                              <span class="canvas-toolbar-label">
                                                <a-icon type="deployment-unit">
                                                </a-icon>
                                                {{ $t("FlowManager.title") }}</span>
                                                <template v-if="debugPlaybackSteps.length">
                                                  <span :class="&quot;is-&quot;.concat(debugPlaybackState)" class="debug-playback-status">
                                                    <span class="debug-playback-dot">
                                                    </span>
                                                    <strong>
                                                      {{ debugPlaybackLabel }}</strong>
                                                      <small>
                                                        {{ Math.min(debugPlaybackIndex+1,debugPlaybackSteps.length)+"/"+debugPlaybackSteps.length }}
                                                      </small>
                                                    </span>
                                                    <a-tooltip :title="&quot;playing&quot;===debugPlaybackState?$t(&quot;FlowManager.pausePlayback&quot;):$t(&quot;FlowManager.resumePlayback&quot;)">
                                                      <a-button shape="circle" :icon="&quot;playing&quot;===debugPlaybackState?&quot;pause&quot;:&quot;caret-right&quot;" :disabled="&quot;completed&quot;===debugPlaybackState" @click="toggleDebugPlayback">
                                                      </a-button>
                                                    </a-tooltip>
                                                    <a-tooltip :title="$t(&quot;FlowManager.replayPlayback&quot;)">
                                                      <a-button shape="circle" icon="reload" @click="replayDebugPlayback">
                                                      </a-button>
                                                    </a-tooltip>
                                                    <a-tooltip :title="$t(&quot;FlowManager.clearPlayback&quot;)">
                                                      <a-button shape="circle" icon="close" @click="clearDebugPlayback">
                                                      </a-button>
                                                    </a-tooltip>
                                                  </template>
                                                  <template v-else>
                                                  </template>
                                                  <span class="canvas-toolbar-divider">
                                                  </span>
                                                  <a-button shape="circle" icon="fullscreen" :title="$t(&quot;FlowManager.zoomToFit&quot;)" @click="(event1905) => { graph&&graph.zoomToFit({padding:40}); }">
                                                  </a-button>
                                                </div>
                                                <template v-if="selectedNode">
                                                  <div :style="nodeActionStyle" class="node-action-toolbar" @mousedown="(event1907) => { event1907.stopPropagation(); }" @click="(event1909) => { event1909.stopPropagation(); }">
                                                    <a-tooltip :title="$t(&quot;FlowManager.editNode&quot;)">
                                                      <a-button shape="circle" icon="edit" class="node-action-edit" @click="editSelectedNode">
                                                      </a-button>
                                                    </a-tooltip>
                                                    <a-tooltip :title="$t(&quot;FlowManager.deleteNode&quot;)">
                                                      <a-button shape="circle" icon="delete" class="node-action-delete" @click="deleteSelected">
                                                      </a-button>
                                                    </a-tooltip>
                                                    <a-tooltip :title="selectedNodeIsEndpoint?$t(&quot;FlowManager.endpointRunUnsupported&quot;):$t(&quot;FlowManager.runFromNode&quot;)">
                                                      <a-button shape="circle" icon="play-circle" :disabled="selectedNodeIsEndpoint||nodeExecuting" :loading="nodeExecuting&&&quot;from&quot;===nodeExecutionMode" class="node-action-run" @click="(event1911) => (runSelectedNode(false))">
                                                      </a-button>
                                                    </a-tooltip>
                                                    <a-tooltip :title="selectedNodeIsEndpoint?$t(&quot;FlowManager.endpointRunUnsupported&quot;):$t(&quot;FlowManager.runOnlyNode&quot;)">
                                                      <a-button shape="circle" icon="caret-right" :disabled="selectedNodeIsEndpoint||nodeExecuting" :loading="nodeExecuting&&&quot;only&quot;===nodeExecutionMode" class="node-action-only" @click="(event1913) => (runSelectedNode(true))">
                                                      </a-button>
                                                    </a-tooltip>
                                                  </div>
                                                </template>
                                                <template v-else>
                                                </template>
                                                <div class="canvas-status">
                                                  <span class="canvas-status-dot">
                                                  </span>
                                                  {{ current?$t("FlowManager.version")+" "+(current.Version||0):$t("FlowManager.title") }}
                                                </div>
                                              </main>
                                              <template v-if="propertiesVisible">
                                                <aside class="flow-properties">
                                                  <div class="panel-header">
                                                    <strong>
                                                      {{ $t("FlowManager.properties") }}</strong>
                                                      <span class="panel-header-actions">
                                                        <template v-if="selectedNode">
                                                          <a-button type="link" icon="question-circle" :title="$t(&quot;FlowManager.componentHelp&quot;)" @click="(event1915) => (openHelp(nodeForm.type))">
                                                          </a-button>
                                                        </template>
                                                        <template v-else>
                                                        </template>
                                                        <a-button type="link" icon="double-right" :title="$t(&quot;displayConfig.collapse&quot;)" @click="toggleProperties">
                                                        </a-button>
                                                      </span>
                                                    </div>
                                                    <div class="properties-content">
                                                      <template v-if="selectedNode">
                                                        <a-form layout="vertical">
                                                          <a-form-item :label="$t(&quot;FlowManager.nodeName&quot;)">
                                                            <a-input v-model="nodeForm.name" @change="applyNodeForm">
                                                            </a-input>
                                                          </a-form-item>
                                                          <template v-if="deviceDataBindingNode">
                                                            <a-form-item :label="deviceDataPointFieldLabel" required="" :help="deviceDataPointHelp">
                                                              <a-button block="" class="data-point-selector" @click="openDevicePointSelector">
                                                                <a-icon type="database">
                                                                </a-icon>
                                                                <span>
                                                                  {{ deviceDataPointDisplay||deviceDataPointPlaceholder }}</span>
                                                                  <a-icon type="right">
                                                                  </a-icon>
                                                                </a-button>
                                                              </a-form-item>
                                                            </template>
                                                            <template v-else>
                                                            </template>
                                                            <template v-if="nodePrimaryRefField">
                                                              <a-form-item :label="$t(&quot;FlowManager.connectionMode&quot;)">
                                                                <a-select :value="nodeRefMode" style="width: 100%" @change="setNodeRefMode">
                                                                  <a-select-option value="custom">
                                                                    {{ $t("FlowManager.customConnection") }}</a-select-option>
                                                                    <a-select-option value="shared">
                                                                      {{ $t("FlowManager.sharedConnection") }}</a-select-option>
                                                                    </a-select>
                                                                  </a-form-item>
                                                                  <template v-if="&quot;shared&quot;===nodeRefMode">
                                                                    <a-form-item :label="fieldText(nodePrimaryRefField,&quot;label&quot;)">
                                                                      <a-select :value="sharedRefId" show-search="" allow-clear="" option-filter-prop="children" style="width: 100%" @change="setSharedRef">
                                                                      </a-select>
                                                                    </a-form-item>
                                                                  </template>
                                                                  <template v-else>
                                                                  </template>
                                                                </template>
                                                                <template v-else>
                                                                </template>
                                                                <template v-for="event1921 in visibleNodeFields">
                                                                  <a-form-item :key="event1921.name" :label="fieldText(event1921,&quot;label&quot;)" :required="fieldIsRequired(event1921)" :help="fieldText(event1921,&quot;desc&quot;)">
                                                                    <flow-field-editor :field="event1921" :value="nodeForm.configuration[event1921.name]" :labeler="fieldLabeler" :option-labeler="fieldOptionLabeler" :rule-chain-options="flowRuleChainOptions" :node-options="fieldNodeOptions(event1921)" :tool-options="nodeForm.toolOptions||[]" @input="(event1923) => (setNodeField(event1921.name,event1923))">
                                                                    </flow-field-editor>
                                                                  </a-form-item>
                                                                </template>
                                                                <template v-if="selectedNodeIsEndpoint&&endpointRouterFields.length">
                                                                  <a-divider orientation="left">
                                                                    {{ $t("FlowManager.endpointRoute") }}</a-divider>
                                                                    <template v-for="event1925 in endpointRouterFields">
                                                                      <a-form-item :key="&quot;router-&quot;.concat(event1925.name)" :label="fieldText(event1925,&quot;label&quot;)" :required="fieldIsRequired(event1925)" :help="fieldText(event1925,&quot;desc&quot;)">
                                                                        <flow-field-editor :field="event1925" :value="endpointRouterConfiguration[event1925.name]" :labeler="fieldLabeler" :option-labeler="fieldOptionLabeler" :rule-chain-options="flowRuleChainOptions" :node-options="flowNodeOptions" @input="(event1927) => (setEndpointRouterField(event1925.name,event1927))">
                                                                        </flow-field-editor>
                                                                      </a-form-item>
                                                                    </template>
                                                                  </template>
                                                                  <template v-else>
                                                                  </template>
                                                                  <template v-if="selectedNodeIsEndpoint&&endpointRouteVisible">
                                                                    <div class="endpoint-router-toolbar">
                                                                      <strong>
                                                                        {{ $t("FlowManager.endpointRoutes") }}</strong>
                                                                        <a-button type="primary" size="small" icon="plus" @click="addEndpointRouter">
                                                                          {{ $t("FlowManager.addRoute") }}</a-button>
                                                                        </div>
                                                                        <template v-if="nodeForm.routers&&nodeForm.routers.length">
                                                                          <a-list size="small" bordered="" class="endpoint-router-list">
                                                                          </a-list>
                                                                        </template>
                                                                        <template v-else>
                                                                        </template>
                                                                        <template v-if="&quot;endpoint/http&quot;===nodeForm.type">
                                                                          <a-form-item :label="$t(&quot;FlowManager.endpointMethod&quot;)">
                                                                            <a-select :value="endpointMethod" style="width: 100%" @change="(event1935) => (setEndpointRouteProperty(&quot;method&quot;,event1935))">
                                                                            </a-select>
                                                                          </a-form-item>
                                                                        </template>
                                                                        <template v-else>
                                                                        </template>
                                                                        <template v-if="endpointShowFromProcessors">
                                                                          <a-form-item :label="$t(&quot;FlowManager.endpointFromProcessors&quot;)">
                                                                            <a-select :value="endpointFromProcessors" mode="tags" style="width: 100%" @change="(event1939) => (setEndpointRouteProperty(&quot;fromProcessors&quot;,event1939))">
                                                                            </a-select>
                                                                          </a-form-item>
                                                                        </template>
                                                                        <template v-else>
                                                                        </template>
                                                                        <template v-if="endpointShowToProcessors">
                                                                          <a-form-item :label="$t(&quot;FlowManager.endpointToProcessors&quot;)">
                                                                            <a-select :value="endpointToProcessors" mode="tags" style="width: 100%" @change="(event1943) => (setEndpointRouteProperty(&quot;toProcessors&quot;,event1943))">
                                                                            </a-select>
                                                                          </a-form-item>
                                                                        </template>
                                                                        <template v-else>
                                                                        </template>
                                                                        <template v-if="&quot;endpoint/http&quot;===nodeForm.type">
                                                                          <a-form-item :label="$t(&quot;FlowManager.endpointWait&quot;)">
                                                                            <a-switch :checked="endpointWait" @change="(event1947) => (setEndpointRouteProperty(&quot;wait&quot;,event1947))">
                                                                            </a-switch>
                                                                          </a-form-item>
                                                                        </template>
                                                                        <template v-else>
                                                                        </template>
                                                                        <template v-if="&quot;endpoint/schedule&quot;===nodeForm.type">
                                                                          <a-form-item :label="$t(&quot;FlowManager.endpointScheduleMessage&quot;)">
                                                                            <a-textarea :value="endpointScheduleMessage" rows="3" @change="(event1949) => (setEndpointRouteProperty(&quot;scheduleMessage&quot;,event1949.target.value))">
                                                                            </a-textarea>
                                                                          </a-form-item>
                                                                          <a-form-item :label="$t(&quot;FlowManager.endpointScheduleType&quot;)">
                                                                            <a-select :value="endpointScheduleType" style="width: 100%" @change="(event1951) => (setEndpointRouteProperty(&quot;scheduleType&quot;,event1951))">
                                                                              <a-select-option value="JSON">
                                                                                JSON</a-select-option>
                                                                                <a-select-option value="TEXT">
                                                                                  TEXT</a-select-option>
                                                                                </a-select>
                                                                              </a-form-item>
                                                                            </template>
                                                                            <template v-else>
                                                                            </template>
                                                                            <template v-if="&quot;endpoint/mcpServer&quot;===nodeForm.type">
                                                                              <a-form-item :label="$t(&quot;FlowManager.endpointMcpDescription&quot;)">
                                                                                <a-textarea :value="endpointMcpDescription" rows="3" @change="(event1953) => (setEndpointRouteProperty(&quot;mcpDescription&quot;,event1953.target.value))">
                                                                                </a-textarea>
                                                                              </a-form-item>
                                                                            </template>
                                                                            <template v-else>
                                                                            </template>
                                                                            <template v-if="&quot;endpoint/mcpServer&quot;===nodeForm.type">
                                                                              <a-form-item :label="$t(&quot;FlowManager.endpointMcpSchema&quot;)">
                                                                                <a-textarea :value="endpointMcpInputSchema" rows="8" class="code-editor" @change="(event1955) => (setEndpointRouteProperty(&quot;mcpInputSchema&quot;,event1955.target.value))">
                                                                                </a-textarea>
                                                                              </a-form-item>
                                                                            </template>
                                                                            <template v-else>
                                                                            </template>
                                                                          </template>
                                                                          <template v-else>
                                                                          </template>
                                                                          <a-button type="danger" icon="delete" block="" @click="deleteSelected">
                                                                            {{ $t("FlowManager.deleteNode") }}</a-button>
                                                                          </a-form>
                                                                        </template>
                                                                        <template v-else>
                                                                          <template v-if="selectedEdge">
                                                                            <a-form layout="vertical">
                                                                              <a-form-item :label="$t(&quot;FlowManager.relationship&quot;)">
                                                                                <template v-if="edgeRelationAllowCreate">
                                                                                  <a-select :value="edgeRelation" mode="combobox" show-search="" style="width: 100%" @change="setEdgeRelation">
                                                                                  </a-select>
                                                                                </template>
                                                                                <template v-else>
                                                                                  <a-select :value="edgeRelation" style="width: 100%" @change="setEdgeRelation">
                                                                                  </a-select>
                                                                                </template>
                                                                              </a-form-item>
                                                                              <a-button type="danger" icon="delete" block="" @click="deleteSelectedEdge">
                                                                                {{ $t("FlowManager.deleteConnection") }}</a-button>
                                                                              </a-form>
                                                                            </template>
                                                                            <template v-else>
                                                                              <template v-if="current">
                                                                                <a-form layout="vertical">
                                                                                  <a-form-item :label="$t(&quot;FlowManager.flowName&quot;)">
                                                                                    <a-input v-model="current.Name">
                                                                                    </a-input>
                                                                                  </a-form-item>
                                                                                  <a-form-item :label="$t(&quot;FlowManager.description&quot;)">
                                                                                    <a-textarea rows="4" v-model="current.Description">
                                                                                    </a-textarea>
                                                                                  </a-form-item>
                                                                                  <a-form-item :label="$t(&quot;FlowManager.status&quot;)">
                                                                                    <a-tag :color="1===current.Status?&quot;green&quot;:&quot;default&quot;">
                                                                                      {{ 1===current.Status?$t("FlowManager.running"):$t("FlowManager.unpublished") }}
                                                                                    </a-tag>
                                                                                    <template v-if="1===current.Status">
                                                                                      <a-button type="link" @click="stopCurrent">
                                                                                        {{ $t("FlowManager.disable") }}</a-button>
                                                                                      </template>
                                                                                      <template v-else>
                                                                                      </template>
                                                                                    </a-form-item>
                                                                                  </a-form>
                                                                                </template>
                                                                                <template v-else>
                                                                                  <a-empty :description="$t(&quot;FlowManager.empty&quot;)">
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
                                                                            {{ $t("FlowManager.properties") }}</span>
                                                                          </aside>
                                                                        </template>
                                                                      </div>
                                                                    </template>
                                                                    <template v-else>
                                                                      <div class="flow-list-page">
                                                                        <div class="flow-list-actions">
                                                                          <a-button type="primary" icon="plus" @click="newFlow">
                                                                            {{ $t("FlowManager.newFlow") }}</a-button>
                                                                            <a-button icon="reload" :loading="loading" @click="refresh">
                                                                              {{ $t("FlowManager.refresh") }}</a-button>
                                                                            </div>
                                                                            <a-table :columns="flowColumns" :data-source="flows" :row-key="function(event1965){return event1965.FlowUuid;}" :loading="loading" :pagination="false" bordered="">
                                                                              <template #status="slotProps">
                                                                                <a-tag :color="1===slotProps?&quot;green&quot;:&quot;orange&quot;">
                                                                                  {{ 1===slotProps?$t("FlowManager.running"):$t("FlowManager.unpublished") }}
                                                                                </a-tag>
                                                                              </template>
                                                                              <template #updatedAt="slotProps">
                                                                                {{ formatDateTime(slotProps) }}</template>
                                                                                <template #operation="slotProps">
                                                                                  <span class="flow-operation-actions">
                                                                                    <a-button type="link" icon="edit" @click="(event1975) => (openQuickEdit(slotIndex))">
                                                                                      {{ $t("FlowManager.edit") }}</a-button>
                                                                                      <span aria-hidden="true" class="flow-operation-divider">
                                                                                      </span>
                                                                                      <a-button type="link" icon="branches" @click="(event1977) => (openFlow(slotIndex))">
                                                                                        {{ $t("FlowManager.design") }}</a-button>
                                                                                        <span aria-hidden="true" class="flow-operation-divider">
                                                                                        </span>
                                                                                        <template v-if="1===slotIndex.Status">
                                                                                          <a-button type="link" icon="stop" @click="(event1979) => (stopFlow(slotIndex))">
                                                                                            {{ $t("FlowManager.disable") }}</a-button>
                                                                                            <span aria-hidden="true" class="flow-operation-divider">
                                                                                            </span>
                                                                                          </template>
                                                                                          <template v-else>
                                                                                          </template>
                                                                                          <a-popconfirm :title="$t(&quot;FlowManager.deleteConfirm&quot;)" @confirm="(event1981) => (removeFlow(slotIndex))">
                                                                                            <a-button type="link" icon="delete" class="danger-link">
                                                                                              {{ $t("FlowManager.delete") }}</a-button>
                                                                                            </a-popconfirm>
                                                                                          </span>
                                                                                        </template>
                                                                                      </a-table>
                                                                                    </div>
                                                                                  </template>
                                                                                  <a-drawer :title="$t(&quot;FlowManager.flows&quot;)" placement="left" width="300" :visible="flowDrawer" @close="(event1983) => { flowDrawer=false; }">
                                                                                    <a-spin :spinning="loading">
                                                                                    </a-spin>
                                                                                  </a-drawer>
                                                                                  <a-drawer :title="$t(&quot;FlowManager.debugTitle&quot;)" placement="right" :width="debugDrawerWidth" :visible="debugVisible" :mask-closable="false" class="flow-debug-drawer" @close="closeDebug">
                                                                                    <div class="debug-drawer-content">
                                                                                      <div class="debug-drawer-toolbar">
                                                                                        <a-alert :message="$t(&quot;FlowManager.debugDraftHint&quot;)" type="info" show-icon="">
                                                                                        </a-alert>
                                                                                        <a-button type="primary" icon="play-circle" :loading="debugging||debugInputLoading" :disabled="!current||debugInputLoading" @click="runDebug">
                                                                                          {{ " "+$t("FlowManager.sendDebug")+" " }}</a-button>
                                                                                        </div>
                                                                                        <div class="debug-request-response">
                                                                                          <section class="debug-panel">
                                                                                            <div class="debug-panel-heading">
                                                                                              <h3>
                                                                                                {{ $t("FlowManager.realtimeInput") }}</h3>
                                                                                                <a-button size="small" icon="reload" :loading="debugInputLoading" @click="refreshDebugInputs">
                                                                                                  {{ " "+$t("FlowManager.refreshRealtime")+" " }}</a-button>
                                                                                                </div>
                                                                                                <a-spin :spinning="debugInputLoading">
                                                                                                  <template v-if="debugInputs.length">
                                                                                                    <a-select v-model="debugInputKey" class="debug-source-select">
                                                                                                    </a-select>
                                                                                                    <template v-if="debugSelectedInput">
                                                                                                      <div class="debug-realtime-card">
                                                                                                        <div class="debug-realtime-value">
                                                                                                          <span>
                                                                                                            {{ debugInputValueLabel(debugSelectedInput) }}</span>
                                                                                                            <strong>
                                                                                                              {{ displayRealtimeValue(debugSelectedInput) }}</strong>
                                                                                                              <em>
                                                                                                                {{ debugSelectedInput.unit||"" }}</em>
                                                                                                              </div>
                                                                                                              <dl>
                                                                                                                <dt>
                                                                                                                  {{ $t("FlowManager.device") }}</dt>
                                                                                                                  <dd>
                                                                                                                    {{ debugSelectedInput.deviceName||debugSelectedInput.deviceUuid }}
                                                                                                                  </dd>
                                                                                                                  <dt>
                                                                                                                    {{ $t("FlowManager.dataPoint") }}</dt>
                                                                                                                    <dd>
                                                                                                                      {{ debugSelectedInput.dataName||debugSelectedInput.dataUuid }}
                                                                                                                    </dd>
                                                                                                                    <dt>
                                                                                                                      {{ $t("FlowManager.updateTime") }}</dt>
                                                                                                                      <dd>
                                                                                                                        {{ debugSelectedInput.updatedAt||"-" }}</dd>
                                                                                                                      </dl>
                                                                                                                      <strong class="debug-payload-title">
                                                                                                                        {{ $t("FlowManager.actualPayload") }}</strong>
                                                                                                                        <pre class="debug-realtime-payload">
                                                                                                                          {{ formatDebugValue(debugSelectedPreview) }}</pre>
                                                                                                                        </div>
                                                                                                                      </template>
                                                                                                                      <template v-else>
                                                                                                                      </template>
                                                                                                                    </template>
                                                                                                                    <template v-else>
                                                                                                                      <a-alert :message="$t(&quot;FlowManager.noConfiguredRealtimeInput&quot;)" type="warning" show-icon="">
                                                                                                                      </a-alert>
                                                                                                                    </template>
                                                                                                                  </a-spin>
                                                                                                                </section>
                                                                                                                <section class="debug-panel debug-response-panel">
                                                                                                                  <div class="debug-panel-heading">
                                                                                                                    <h3>
                                                                                                                      {{ $t("FlowManager.responseResult") }}</h3>
                                                                                                                      <template v-if="debugStatus">
                                                                                                                        <a-tag :color="&quot;success&quot;===debugStatus?&quot;green&quot;:&quot;red&quot;">
                                                                                                                          {{ " "+$t("success"===debugStatus?"FlowManager.debugSuccess":"FlowManager.debugFailed")+" " }}
                                                                                                                        </a-tag>
                                                                                                                      </template>
                                                                                                                      <template v-else>
                                                                                                                      </template>
                                                                                                                    </div>
                                                                                                                    <template v-if="debugResponseText">
                                                                                                                      <pre class="debug-json-output">
                                                                                                                        {{ debugResponseText }}</pre>
                                                                                                                      </template>
                                                                                                                      <template v-else>
                                                                                                                        <a-empty :description="$t(&quot;FlowManager.noDebugResult&quot;)">
                                                                                                                        </a-empty>
                                                                                                                      </template>
                                                                                                                    </section>
                                                                                                                  </div>
                                                                                                                  <section class="debug-trace-panel">
                                                                                                                    <div class="debug-panel-heading">
                                                                                                                      <h3>
                                                                                                                        {{ $t("FlowManager.nodeTrace") }}</h3>
                                                                                                                        <template v-if="debugTraceGroups.length">
                                                                                                                          <a-tag>
                                                                                                                            {{ $t("FlowManager.traceCount",{count:debugTraceGroups.length}) }}
                                                                                                                          </a-tag>
                                                                                                                        </template>
                                                                                                                        <template v-else>
                                                                                                                        </template>
                                                                                                                      </div>
                                                                                                                      <template v-if="debugTraceGroups.length">
                                                                                                                        <a-collapse accordion="">
                                                                                                                        </a-collapse>
                                                                                                                      </template>
                                                                                                                      <template v-else>
                                                                                                                        <a-empty :description="$t(&quot;FlowManager.noNodeTrace&quot;)">
                                                                                                                        </a-empty>
                                                                                                                      </template>
                                                                                                                    </section>
                                                                                                                  </div>
                                                                                                                </a-drawer>
                                                                                                                <a-modal :title="$t(&quot;FlowManager.edit&quot;)" :visible="quickEditVisible" :confirm-loading="quickEditing" @cancel="(event1999) => { quickEditVisible=false; }" @ok="saveQuickEdit">
                                                                                                                  <a-form layout="vertical">
                                                                                                                    <a-form-item :label="$t(&quot;FlowManager.flowName&quot;)">
                                                                                                                      <a-input v-model="quickEditForm.Name">
                                                                                                                      </a-input>
                                                                                                                    </a-form-item>
                                                                                                                    <a-form-item :label="$t(&quot;FlowManager.description&quot;)">
                                                                                                                      <a-textarea rows="3" v-model="quickEditForm.Description">
                                                                                                                      </a-textarea>
                                                                                                                    </a-form-item>
                                                                                                                  </a-form>
                                                                                                                </a-modal>
                                                                                                                <a-modal :title="deviceDataPointPlaceholder" :visible="devicePointVisible" :mask-closable="false" @cancel="(event2005) => { devicePointVisible=false; }" @ok="confirmDevicePoint">
                                                                                                                  <a-spin :spinning="deviceCatalogLoading">
                                                                                                                    <a-form layout="vertical">
                                                                                                                      <a-form-item :label="$t(&quot;FlowManager.chooseDevice&quot;)" required="">
                                                                                                                        <a-tree-select :tree-data="outputDeviceTree" :replace-fields="{value:&quot;key&quot;,title:&quot;text&quot;,children:&quot;children&quot;}" tree-default-expand-all="" show-search="" tree-node-filter-prop="title" :placeholder="$t(&quot;FlowManager.chooseDevice&quot;)" v-model="devicePointForm.deviceUuid" style="width: 100%" @change="selectOutputDevice">
                                                                                                                        </a-tree-select>
                                                                                                                      </a-form-item>
                                                                                                                      <template v-if="deviceOnlyBindingNode">
                                                                                                                      </template>
                                                                                                                      <template v-else>
                                                                                                                        <a-form-item :label="deviceDataMultiSelect?$t(&quot;FlowManager.chooseDataPoints&quot;):$t(&quot;FlowManager.chooseDataPoint&quot;)" required="">
                                                                                                                          <a-select :value="deviceDataMultiSelect?devicePointForm.dataUuids:devicePointForm.dataUuid" :mode="deviceDataMultiSelect?&quot;multiple&quot;:&quot;default&quot;" show-search="" option-filter-prop="children" :disabled="!devicePointForm.deviceUuid" :placeholder="devicePointForm.deviceUuid?deviceDataMultiSelect?$t(&quot;FlowManager.chooseDataPoints&quot;):$t(&quot;FlowManager.chooseDataPoint&quot;):$t(&quot;FlowManager.selectDeviceFirst&quot;)" style="width: 100%" @change="selectOutputPoint">
                                                                                                                          </a-select>
                                                                                                                        </a-form-item>
                                                                                                                      </template>
                                                                                                                    </a-form>
                                                                                                                  </a-spin>
                                                                                                                </a-modal>
                                                                                                                <a-modal :title="endpointRouterEditing?$t(&quot;FlowManager.editRoute&quot;):$t(&quot;FlowManager.addRoute&quot;)" :visible="endpointRouterVisible" :mask-closable="false" @cancel="(event2011) => { endpointRouterVisible=false; }" @ok="saveEndpointRouter">
                                                                                                                  <a-form layout="vertical">
                                                                                                                    <a-form-item :label="endpointRoutePathLabel" required="">
                                                                                                                      <a-input v-model="endpointRouterForm.from.path">
                                                                                                                      </a-input>
                                                                                                                    </a-form-item>
                                                                                                                    <template v-if="&quot;endpoint/http&quot;===nodeForm.type">
                                                                                                                      <a-form-item :label="$t(&quot;FlowManager.endpointMethod&quot;)">
                                                                                                                        <a-select v-model="endpointRouterForm.params[0]" style="width: 100%">
                                                                                                                        </a-select>
                                                                                                                      </a-form-item>
                                                                                                                    </template>
                                                                                                                    <template v-else>
                                                                                                                    </template>
                                                                                                                    <template v-if="endpointRouterShowProcessors(&quot;from&quot;)">
                                                                                                                      <a-form-item :label="$t(&quot;FlowManager.endpointFromProcessors&quot;)">
                                                                                                                        <a-select mode="tags" v-model="endpointRouterForm.from.processors" style="width: 100%">
                                                                                                                        </a-select>
                                                                                                                      </a-form-item>
                                                                                                                    </template>
                                                                                                                    <template v-else>
                                                                                                                    </template>
                                                                                                                    <template v-if="endpointRouterShowProcessors(&quot;to&quot;)">
                                                                                                                      <a-form-item :label="$t(&quot;FlowManager.endpointToProcessors&quot;)">
                                                                                                                        <a-select mode="tags" v-model="endpointRouterForm.to.processors" style="width: 100%">
                                                                                                                        </a-select>
                                                                                                                      </a-form-item>
                                                                                                                    </template>
                                                                                                                    <template v-else>
                                                                                                                    </template>
                                                                                                                    <template v-if="&quot;endpoint/http&quot;===nodeForm.type">
                                                                                                                      <a-form-item :label="$t(&quot;FlowManager.endpointWait&quot;)">
                                                                                                                        <a-switch v-model="endpointRouterForm.to.wait">
                                                                                                                        </a-switch>
                                                                                                                      </a-form-item>
                                                                                                                    </template>
                                                                                                                    <template v-else>
                                                                                                                    </template>
                                                                                                                    <template v-if="&quot;endpoint/schedule&quot;===nodeForm.type">
                                                                                                                      <a-form-item :label="$t(&quot;FlowManager.endpointScheduleMessage&quot;)">
                                                                                                                        <a-textarea rows="3" v-model="endpointRouterForm.params[0]">
                                                                                                                        </a-textarea>
                                                                                                                      </a-form-item>
                                                                                                                      <a-form-item :label="$t(&quot;FlowManager.endpointScheduleType&quot;)">
                                                                                                                        <a-select v-model="endpointRouterForm.params[1]" style="width: 100%">
                                                                                                                          <a-select-option value="JSON">
                                                                                                                            JSON</a-select-option>
                                                                                                                            <a-select-option value="TEXT">
                                                                                                                              TEXT</a-select-option>
                                                                                                                            </a-select>
                                                                                                                          </a-form-item>
                                                                                                                        </template>
                                                                                                                        <template v-else>
                                                                                                                        </template>
                                                                                                                        <template v-if="&quot;endpoint/mcpServer&quot;===nodeForm.type">
                                                                                                                          <a-form-item :label="$t(&quot;FlowManager.endpointMcpDescription&quot;)" required="">
                                                                                                                            <a-textarea rows="3" v-model="endpointRouterForm.params[0]">
                                                                                                                            </a-textarea>
                                                                                                                          </a-form-item>
                                                                                                                          <a-form-item :label="$t(&quot;FlowManager.endpointMcpSchema&quot;)">
                                                                                                                            <a-textarea rows="8" v-model="endpointRouterForm.params[1]" class="code-editor">
                                                                                                                            </a-textarea>
                                                                                                                          </a-form-item>
                                                                                                                        </template>
                                                                                                                        <template v-else>
                                                                                                                        </template>
                                                                                                                      </a-form>
                                                                                                                    </a-modal>
                                                                                                                  </div>
</template>

<script>import * as module_22 from "@/utils/modules/b85c.js";
import * as module_23 from "@/constants/modules/5530.js";
import * as module_24 from "@/utils/runtime/c7eb.js";
import * as module_25 from "@/utils/runtime/1da1.js";
import * as module_26 from "@/utils/modules/2909.js";
import * as module_27 from "@/utils/modules/53ca.js";
import * as module_28 from "@/constants/modules/5728.js";
import * as module_29 from "@/api/services/a069.js";
import * as module_30 from "@/constants/modules/600d.js";
import * as module_31 from "@/constants/modules/3d15.js";
import * as module_32 from "@/utils/modules/b369.js";
import * as module_33 from "@/utils/modules/d27a.js";
import * as module_34 from "@/utils/modules/ade3.js";
import * as module_35 from "@/utils/modules/3835.js";
import * as module_36 from "@/constants/modules/4fad.js";
import * as module_37 from "@/utils/modules/2877.js";
import * as module_40 from "@/constants/modules/5b3a.js";
import * as __inline_a069 from "@/api/services/a069.js";
import * as __inline_b369 from "@/utils/modules/b369.js";
import * as __inline_d27a from "@/utils/modules/d27a.js";
import * as __inline_7d80 from "@/constants/modules/7d80.js";
import * as __inline_5b3a from "@/constants/modules/5b3a.js";
export default {
  name: "FlowManager",
  components: {
    FlowFieldEditor: module_37.a(module_36, function () {
      var vm231 = this,
        local232 = vm231._self._c;
      return local232("div", {
        staticClass: "flow-field-editor",
        class: "editor-".concat(vm231.editorType)
      }, ["bool" === vm231.editorType ? local232("a-switch", {
        attrs: {
          checked: Boolean(vm231.value),
          disabled: vm231.field.disabled
        },
        on: {
          change: vm231.emitValue
        }
      }) : "slider" === vm231.editorType ? local232("div", {
        staticClass: "slider-editor"
      }, [local232("a-slider", {
        attrs: {
          value: vm231.numberValue,
          min: vm231.component.min,
          max: vm231.component.max,
          step: vm231.component.step,
          disabled: vm231.field.disabled
        },
        on: {
          change: vm231.emitValue
        }
      }), false !== vm231.component.showInput ? local232("a-input-number", {
        attrs: {
          value: vm231.numberValue,
          min: vm231.component.min,
          max: vm231.component.max,
          step: vm231.component.step,
          disabled: vm231.field.disabled
        },
        on: {
          change: vm231.emitValue
        }
      }) : vm231._e()], 1) : "number" === vm231.editorType ? local232("a-input-number", {
        staticStyle: {
          width: "100%"
        },
        attrs: {
          value: vm231.numberValue,
          min: vm231.component.min,
          max: vm231.component.max,
          step: vm231.component.step,
          disabled: vm231.field.disabled
        },
        on: {
          change: vm231.emitValue
        }
      }) : "select" === vm231.editorType ? local232("a-select", {
        staticStyle: {
          width: "100%"
        },
        attrs: {
          value: vm231.selectValue,
          mode: vm231.selectMode,
          "show-search": false !== vm231.component.filterable,
          "allow-clear": false !== vm231.component.clearable && !vm231.field.required,
          disabled: vm231.field.disabled,
          placeholder: vm231.component.placeholder || vm231.field.label,
          "option-filter-prop": "children"
        },
        on: {
          change: vm231.handleSelect
        }
      }, vm231._l(vm231.selectOptions, function (param235) {
        return local232("a-select-option", {
          key: String(param235.value),
          attrs: {
            value: param235.value
          }
        }, [vm231._v(" " + vm231._s(vm231.optionText(param235)) + " ")]);
      }), 1) : "ruleChainSelector" === vm231.editorType ? local232("a-select", {
        staticStyle: {
          width: "100%"
        },
        attrs: {
          value: vm231.value,
          "show-search": "",
          "allow-clear": "",
          "option-filter-prop": "children",
          disabled: vm231.field.disabled
        },
        on: {
          change: vm231.emitValue
        }
      }, vm231._l(vm231.ruleChainOptions, function (param237) {
        return local232("a-select-option", {
          key: param237.value,
          attrs: {
            value: param237.value
          }
        }, [vm231._v(" " + vm231._s(param237.label) + " ")]);
      }), 1) : "textarea" === vm231.editorType || "code" === vm231.editorType || "json" === vm231.editorType ? local232("a-textarea", {
        class: {
          "code-editor": "code" === vm231.editorType || "json" === vm231.editorType
        },
        attrs: {
          value: vm231.stringValue,
          rows: vm231.component.rows || ("code" === vm231.editorType || "json" === vm231.editorType ? 8 : 4),
          placeholder: vm231.component.placeholder,
          disabled: vm231.field.disabled
        },
        on: {
          change: function (param239) {
            "json" === vm231.editorType || "json-editor" === vm231.component.type || "tools" === vm231.component.type || "subAgents" === vm231.component.type ? vm231.emitStructured(param239.target.value) : vm231.emitValue(param239.target.value);
          }
        }
      }) : "struct" === vm231.editorType ? local232("div", {
        staticClass: "nested-editor"
      }, vm231._l(vm231.nestedFields, function (param241) {
        return local232("div", {
          key: param241.name,
          staticClass: "nested-field"
        }, [local232("label", [vm231._v(vm231._s(vm231.labelText(param241))), vm231.isRequired(param241) ? local232("span", {
          staticClass: "required"
        }, [vm231._v(" *")]) : vm231._e()]), local232("flow-field-editor", {
          attrs: {
            field: param241,
            value: vm231.objectValue[param241.name],
            labeler: vm231.labeler,
            "option-labeler": vm231.optionLabeler,
            "rule-chain-options": vm231.ruleChainOptions,
            "node-options": vm231.nodeOptions,
            "tool-options": vm231.toolOptions
          },
          on: {
            input: function (param243) {
              return vm231.setObjectField(param241.name, param243);
            }
          }
        }), vm231.descText(param241) ? local232("small", [vm231._v(vm231._s(vm231.descText(param241)))]) : vm231._e()], 1);
      }), 0) : "tools" === vm231.editorType ? local232("div", {
        staticClass: "tools-editor"
      }, [vm231._l(vm231.toolsValue, function (param245, param246) {
        return local232("div", {
          key: param246,
          staticClass: "tool-row-card"
        }, [local232("div", {
          staticClass: "tool-row-head"
        }, [local232("a-select", {
          staticStyle: {
            width: "110px"
          },
          attrs: {
            value: param245.type || "builtin"
          },
          on: {
            change: function (param249) {
              return vm231.setTool(param246, "type", param249);
            }
          }
        }, [local232("a-select-option", {
          attrs: {
            value: "builtin"
          }
        }, [vm231._v(vm231._s(vm231.$t("FlowManager.toolBuiltin")))]), local232("a-select-option", {
          attrs: {
            value: "rulechain"
          }
        }, [vm231._v(vm231._s(vm231.$t("FlowManager.toolRuleChain")))])], 1), "builtin" === (param245.type || "builtin") ? local232("a-select", {
          staticStyle: {
            flex: "1"
          },
          attrs: {
            value: param245.name,
            "show-search": "",
            "allow-clear": "",
            "option-filter-prop": "children"
          },
          on: {
            change: function (param251) {
              return vm231.setBuiltinTool(param246, param251);
            }
          }
        }, vm231._l(vm231.toolOptions, function (param253) {
          return local232("a-select-option", {
            key: vm231.toolOptionValue(param253),
            attrs: {
              value: vm231.toolOptionValue(param253)
            }
          }, [vm231._v(vm231._s(vm231.toolOptionLabel(param253)))]);
        }), 1) : local232("a-select", {
          staticStyle: {
            flex: "1"
          },
          attrs: {
            value: param245.targetId,
            "show-search": "",
            "allow-clear": "",
            "option-filter-prop": "children"
          },
          on: {
            change: function (param255) {
              return vm231.setRuleChainToolTarget(param246, param255);
            }
          }
        }, vm231._l(vm231.ruleChainOptions, function (param257) {
          return local232("a-select-option", {
            key: param257.value,
            attrs: {
              value: param257.value
            }
          }, [vm231._v(vm231._s(param257.label))]);
        }), 1), local232("a-button", {
          attrs: {
            icon: "delete"
          },
          on: {
            click: function (param259) {
              return vm231.removeTool(param246);
            }
          }
        })], 1), local232("div", {
          staticClass: "tool-detail-fields"
        }, [local232("label", [vm231._v(vm231._s(vm231.$t("FlowManager.toolName")))]), local232("a-input", {
          attrs: {
            value: param245.name,
            disabled: "builtin" === (param245.type || "builtin")
          },
          on: {
            change: function (param261) {
              return vm231.setTool(param246, "name", param261.target.value);
            }
          }
        }), local232("label", [vm231._v(vm231._s(vm231.$t("FlowManager.description")))]), local232("a-textarea", {
          attrs: {
            value: param245.description,
            rows: 2
          },
          on: {
            change: function (param263) {
              return vm231.setTool(param246, "description", param263.target.value);
            }
          }
        }), "builtin" !== (param245.type || "builtin") ? [local232("label", [vm231._v(vm231._s(vm231.$t("FlowManager.toolParameters")))]), local232("a-textarea", {
          staticClass: "code-editor",
          attrs: {
            value: param245.parameters || "{}",
            rows: 5
          },
          on: {
            change: function (param265) {
              return vm231.setTool(param246, "parameters", param265.target.value);
            }
          }
        })] : vm231._e(), vm231.toolFields(param245).length ? [local232("label", [vm231._v(vm231._s(vm231.$t("FlowManager.toolConfiguration")))]), local232("div", {
          staticClass: "nested-editor"
        }, vm231._l(vm231.toolFields(param245), function (param267) {
          return local232("div", {
            key: param267.name,
            staticClass: "nested-field"
          }, [local232("label", [vm231._v(vm231._s(vm231.labelText(param267))), vm231.isRequired(param267) ? local232("span", {
            staticClass: "required"
          }, [vm231._v(" *")]) : vm231._e()]), local232("flow-field-editor", {
            attrs: {
              field: param267,
              value: (param245.config || {})[param267.name],
              labeler: vm231.labeler,
              "option-labeler": vm231.optionLabeler,
              "rule-chain-options": vm231.ruleChainOptions,
              "node-options": vm231.nodeOptions,
              "tool-options": vm231.toolOptions
            },
            on: {
              input: function (param269) {
                return vm231.setToolConfigField(param246, param267.name, param269);
              }
            }
          }), vm231.descText(param267) ? local232("small", [vm231._v(vm231._s(vm231.descText(param267)))]) : vm231._e()], 1);
        }), 0)] : vm231._e()], 2)]);
      }), local232("a-button", {
        attrs: {
          block: "",
          icon: "plus"
        },
        on: {
          click: vm231.addTool
        }
      }, [vm231._v(vm231._s(vm231.addText))])], 2) : "table" === vm231.editorType ? local232("div", {
        staticClass: "table-editor"
      }, [vm231._l(vm231.arrayValue, function (param271, param272) {
        return local232("div", {
          key: param272,
          staticClass: "table-row-card"
        }, [local232("div", {
          staticClass: "table-row-head"
        }, [local232("span", [vm231._v(vm231._s(param272 + 1))]), local232("a-button", {
          staticClass: "remove-row",
          attrs: {
            type: "link",
            icon: "delete"
          },
          on: {
            click: function (param275) {
              return vm231.removeArrayRow(param272);
            }
          }
        })], 1), vm231._l(vm231.tableFields, function (param277) {
          return local232("div", {
            key: param277.name,
            staticClass: "nested-field"
          }, [local232("label", [vm231._v(vm231._s(vm231.labelText(param277))), vm231.isRequired(param277) ? local232("span", {
            staticClass: "required"
          }, [vm231._v(" *")]) : vm231._e()]), local232("flow-field-editor", {
            attrs: {
              field: param277,
              value: param271 && param271[param277.name],
              labeler: vm231.labeler,
              "option-labeler": vm231.optionLabeler,
              "rule-chain-options": vm231.ruleChainOptions,
              "node-options": vm231.nodeOptions,
              "tool-options": vm231.toolOptions
            },
            on: {
              input: function (param279) {
                return vm231.setTableCell(param272, param277.name, param279);
              }
            }
          }), vm231.descText(param277) ? local232("small", [vm231._v(vm231._s(vm231.descText(param277)))]) : vm231._e()], 1);
        })], 2);
      }), local232("a-button", {
        attrs: {
          block: "",
          icon: "plus"
        },
        on: {
          click: vm231.addArrayRow
        }
      }, [vm231._v(vm231._s(vm231.addText))])], 2) : "array" === vm231.editorType ? local232("a-select", {
        staticStyle: {
          width: "100%"
        },
        attrs: {
          value: vm231.arrayValue,
          mode: "tags",
          disabled: vm231.field.disabled
        },
        on: {
          change: vm231.emitValue
        }
      }) : "map" === vm231.editorType ? local232("div", {
        staticClass: "map-editor"
      }, [vm231._l(vm231.mapEntries, function (param281, param282) {
        return local232("div", {
          key: "".concat(param281.key, "-").concat(param282),
          staticClass: "map-row"
        }, [local232("a-input", {
          attrs: {
            value: param281.key,
            placeholder: vm231.mapKeyText
          },
          on: {
            change: function (param285) {
              return vm231.setMapEntry(param282, "key", param285.target.value);
            }
          }
        }), local232("a-input", {
          attrs: {
            value: param281.value,
            placeholder: vm231.mapValueText
          },
          on: {
            change: function (param287) {
              return vm231.setMapEntry(param282, "value", param287.target.value);
            }
          }
        }), local232("a-button", {
          attrs: {
            icon: "delete"
          },
          on: {
            click: function (param289) {
              return vm231.removeMapEntry(param282);
            }
          }
        })], 1);
      }), local232("a-button", {
        attrs: {
          block: "",
          icon: "plus"
        },
        on: {
          click: vm231.addMapEntry
        }
      }, [vm231._v(vm231._s(vm231.addText))])], 2) : local232("a-input", {
        attrs: {
          value: vm231.stringValue,
          type: vm231.isPassword ? "password" : "text",
          placeholder: vm231.component.placeholder,
          disabled: vm231.field.disabled
        },
        on: {
          change: function (param291) {
            return vm231.emitValue(param291.target.value);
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
      var local293 = this.debugPlaybackSteps[this.debugPlaybackIndex];
      if (!local293) return this.$t("FlowManager.playbackReady");
      var local294 = this.debugNodeName(local293.nodeId);
      return "completed" === this.debugPlaybackState ? this.$t("FlowManager.playbackCompleted") : "route" === local293.type && local293.relation ? "".concat(local294, " · ").concat(this.relationText(local293.relation, local293.nodeId)) : this.$t("FlowManager.playbackAtNode", {
        node: local294
      });
    },
    debugResponseText: function () {
      return this.debugResponse ? this.formatDebugValue(this.debugResponse) : "";
    },
    debugSelectedInput: function () {
      var vm297 = this;
      return this.debugInputs.find(function (param299) {
        return param299.key === vm297.debugInputKey;
      }) || null;
    },
    debugSelectedPayload: function () {
      var local301 = this.debugSelectedInput;
      return local301 && local301.available ? local301.eventPayload ? local301.eventPayload : {
        deviceUuid: local301.deviceUuid,
        deviceName: local301.deviceName || "",
        dataUuid: local301.dataUuid,
        dataName: local301.dataName || "",
        value: local301.value
      } : null;
    },
    debugSelectedPreview: function () {
      var local303 = this.debugSelectedInput;
      return local303 ? ["historyData", "historyAlarm"].includes(local303.sourceType) ? {
        sourceNodeId: local303.nodeId,
        configuration: local303.queryConfiguration
      } : this.debugSelectedPayload : null;
    },
    debugTraceGroups: function () {
      var list305 = [];
      return (this.debugEvents || []).forEach(function (param307) {
        var local308 = String(param307.flowType || "").toUpperCase();
        if ("IN" !== local308) {
          for (var local309 = null, local310 = list305.length - 1; local310 >= 0; local310 -= 1) if (list305[local310].nodeId === param307.nodeId && !list305[local310].output) {
            local309 = list305[local310];
            break;
          }
          local309 || (local309 = {
            nodeId: param307.nodeId,
            input: null,
            output: null,
            logs: [],
            relation: "",
            error: ""
          }, list305.push(local309));
          "OUT" === local308 ? (local309.output = param307, local309.relation = param307.relation || "") : local309.logs.push(param307);
          param307.error && (local309.error = param307.error);
        } else list305.push({
          nodeId: param307.nodeId,
          input: param307,
          output: null,
          logs: [],
          relation: "",
          error: param307.error || ""
        });
      }), list305;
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
      return (this.flows || []).map(function (param315) {
        var local316 = param315.AdditionalInfo || param315.additionalInfo || {},
          local317 = local316.inputSchema;
        return {
          value: param315.FlowUuid,
          label: param315.Name || param315.FlowUuid,
          description: param315.Description || local316.description || "",
          parameters: "string" == typeof local317 ? local317 : local317 ? JSON.stringify(local317, null, 2) : "{}"
        };
      });
    },
    flowNodeOptions: function () {
      var vm321 = this;
      return this.graph ? this.graph.getNodes().filter(function (param323) {
        return !vm321.selectedNode || param323.id !== vm321.selectedNode.id;
      }).map(function (param325) {
        var local326 = param325.getData() || {};
        return {
          value: param325.id,
          label: local326.name || local326.type || param325.id
        };
      }) : [];
    },
    endpointRouterFields: function () {
      if (!this.selectedNodeIsEndpoint || !this.nodeForm.routerForm || this.nodeForm.routerForm.hide) return [];
      var local329 = this.nodeForm.routerForm,
        list330 = [];
      return local329.from && local329.from.path && local329.from.path.name && list330.push(local329.from.path), list330;
    },
    nodePrimaryRefField: function () {
      return (this.nodeForm.fields || []).find(function (param333) {
        return param333 && "primary" === param333.ref;
      }) || null;
    },
    nodeRefMode: function () {
      var local335 = this.nodePrimaryRefField,
        local336 = local335 && this.nodeForm.configuration && this.nodeForm.configuration[local335.name];
      return local336 && String(local336).startsWith("ref://") ? "shared" : "custom";
    },
    sharedRefId: function () {
      var local339 = this.nodePrimaryRefField,
        local340 = local339 && this.nodeForm.configuration && this.nodeForm.configuration[local339.name];
      return local340 && String(local340).startsWith("ref://") ? String(local340).slice(6) : "";
    },
    sharedRefOptions: function () {
      var local343 = this.nodePrimaryRefField;
      if (!local343) return [];
      if (Array.isArray(local343.refCanvasEndpoints) && local343.refCanvasEndpoints.length) return this.fieldNodeOptions(local343);
      var local344 = local343.component && local343.component.options;
      return Array.isArray(local344) ? local344.map(function (param347) {
        return "object" === module_27.a(param347) ? param347 : {
          label: param347,
          value: param347
        };
      }) : [];
    },
    endpointRouterConfiguration: function () {
      var local349 = this.nodeForm.routers && this.nodeForm.routers[0] || {};
      return {
        path: local349.from && null != local349.from.path ? local349.from.path : "",
        params: Array.isArray(local349.params) ? local349.params : []
      };
    },
    endpointRouteVisible: function () {
      return Boolean(this.selectedNodeIsEndpoint && this.nodeForm.routerForm && !this.nodeForm.routerForm.hide);
    },
    endpointRoutePathLabel: function () {
      var local351 = this.nodeForm.routerForm && this.nodeForm.routerForm.from && this.nodeForm.routerForm.from.path;
      return this.fieldText(local351 || {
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
      var local353 = this.nodeForm.routers && this.nodeForm.routers[0];
      return local353 && local353.from && Array.isArray(local353.from.processors) ? local353.from.processors : [];
    },
    endpointToProcessors: function () {
      var local355 = this.nodeForm.routers && this.nodeForm.routers[0];
      return local355 && local355.to && Array.isArray(local355.to.processors) ? local355.to.processors : [];
    },
    endpointShowFromProcessors: function () {
      var local357 = this.nodeForm.routerForm && this.nodeForm.routerForm.from && this.nodeForm.routerForm.from.processors;
      return Boolean(this.endpointRouteVisible && (!local357 || true !== local357.hide));
    },
    endpointShowToProcessors: function () {
      var local359 = this.nodeForm.routerForm && this.nodeForm.routerForm.to && this.nodeForm.routerForm.to.processors;
      return Boolean(this.endpointRouteVisible && (!local359 || true !== local359.hide));
    },
    endpointWait: function () {
      var local361 = this.nodeForm.routers && this.nodeForm.routers[0];
      return Boolean(local361 && local361.to && local361.to.wait);
    },
    endpointScheduleMessage: function () {
      return this.endpointRouterConfiguration.params[0] || "";
    },
    endpointScheduleType: function () {
      return this.endpointRouterConfiguration.params[1] || "";
    },
    endpointMcpDescription: function () {
      var local363 = this.nodeForm.routers && this.nodeForm.routers[0];
      return local363 && (Array.isArray(local363.params) && local363.params[0] || local363.from && local363.from.desc || local363.from && local363.from.configuration && local363.from.configuration.description) || "";
    },
    endpointMcpInputSchema: function () {
      var local365 = this.nodeForm.routers && this.nodeForm.routers[0];
      return local365 && (Array.isArray(local365.params) && local365.params[1] || local365.from && local365.from.inputSchema) || "";
    },
    fieldLabeler: function () {
      var vm367 = this;
      return function (param369, param370) {
        return vm367.fieldText(param369, param370);
      };
    },
    fieldOptionLabeler: function () {
      var vm373 = this;
      return function (param375, param376) {
        return vm373.fieldOptionText(param375, param376);
      };
    },
    deviceDataPointFieldLabel: function () {
      var local379 = {
        "ism/deviceInput": "inputDataPoint",
        "ism/deviceOutput": "outputDataPoint",
        "ism/realtimeAlarm": "alarmDataPoint",
        "ism/historyData": "historyDataPoint",
        "ism/historyAlarm": "historyAlarmDataPoint",
        "ism/deviceStatusInput": "statusDevice",
        "ism/staleDetector": "staleDataPoint",
        "ism/historyStats": "historyStatsDataPoint"
      }[this.nodeForm.type] || "targetDataPoint";
      return this.$t("FlowManager.".concat(local379));
    },
    deviceDataPointHelp: function () {
      var local381 = {
        "ism/deviceInput": "inputDataPointHelp",
        "ism/deviceOutput": "outputDataPointHelp",
        "ism/realtimeAlarm": "alarmDataPointHelp",
        "ism/historyData": "historyDataPointHelp",
        "ism/historyAlarm": "historyAlarmDataPointHelp",
        "ism/deviceStatusInput": "statusDeviceHelp",
        "ism/staleDetector": "staleDataPointHelp",
        "ism/historyStats": "historyStatsDataPointHelp"
      }[this.nodeForm.type] || "targetDataPointHelp";
      return this.$t("FlowManager.".concat(local381));
    },
    deviceDataPointPlaceholder: function () {
      var local383 = {
        "ism/deviceInput": "selectInputDataPoint",
        "ism/deviceOutput": "selectOutputDataPoint",
        "ism/realtimeAlarm": "selectAlarmDataPoint",
        "ism/historyData": "selectHistoryDataPoint",
        "ism/historyAlarm": "selectHistoryAlarmDataPoint",
        "ism/deviceStatusInput": "selectStatusDevice",
        "ism/staleDetector": "selectStaleDataPoint",
        "ism/historyStats": "selectHistoryStatsDataPoint"
      }[this.nodeForm.type] || "selectTargetDataPoint";
      return this.$t("FlowManager.".concat(local383));
    },
    visibleNodeFields: function () {
      var vm385 = this,
        local386 = (this.nodeForm.fields || []).filter(function (param389) {
          return !param389.hide && vm385.isFieldVisible(param389) && (!vm385.isPrimaryRefField(param389) || "custom" === vm385.nodeRefMode);
        });
      return this.deviceDataBindingNode ? local386.filter(function (param391) {
        return !["deviceUuid", "dataUuid", "dataUuids"].includes(param391.name);
      }) : local386;
    },
    deviceDataPointDisplay: function () {
      var vm393 = this;
      if (!this.deviceDataBindingNode) return "";
      var local394 = this.nodeForm.additionalInfo || {},
        local395 = local394.deviceDataBinding || local394.deviceOutputBinding || {},
        local396 = Array.isArray(local395.dataPoints) ? local395.dataPoints : [];
      if (local395.deviceName && local396.length) return "".concat(local395.deviceName, " / ").concat(local396.map(function (param403) {
        return vm393.dataPointName(param403.dataName);
      }).filter(Boolean).join("、"));
      if (local395.deviceName && local395.dataName) return "".concat(local395.deviceName, " / ").concat(this.dataPointName(local395.dataName));
      var local397 = this.nodeForm.configuration || {};
      return this.deviceOnlyBindingNode && local397.deviceUuid ? local395.deviceName || this.$t("FlowManager.selectedDevice") : local397.deviceUuid && Array.isArray(local397.dataUuids) && local397.dataUuids.length ? this.$t("FlowManager.selectedDataPoints", {
        count: local397.dataUuids.length
      }) : local397.deviceUuid && local397.dataUuid ? this.$t("FlowManager.selectedDataPoint") : "";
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
      var vm405 = this,
        record406 = {};
      this.components.forEach(function (param411) {
        var local412 = vm405.componentCategory(param411);
        record406[local412] = (record406[local412] || 0) + 1;
      });
      var list407 = ["ism", "endpoint", "common", "filter", "transform", "flow", "action", "external", "ai", "ci", "iot", "stats", "storage", "file", "knowledge", "other"];
      return Object.keys(record406).sort(function (param415, param416) {
        var local417 = list407.indexOf(param415),
          local418 = list407.indexOf(param416);
        return (local417 < 0 ? list407.length : local417) - (local418 < 0 ? list407.length : local418);
      }).map(function (param423) {
        return {
          category: param423,
          count: record406[param423]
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
      var vm425 = this,
        local426 = this.paletteSearch.trim().toLowerCase();
      return this.components.filter(function (param429) {
        return !(!local426 && vm425.componentCategory(param429) !== vm425.activeCatalogCategory) && (!local426 || "".concat(vm425.componentLabel(param429), " ").concat(param429.type, " ").concat(param429.category, " ").concat(param429.sourceCategory).toLowerCase().includes(local426));
      }).sort(function (param431, param432) {
        return vm425.componentLabel(param431).localeCompare(vm425.componentLabel(param432));
      });
    },
    edgeRelation: function () {
      return this.selectedEdge ? (this.selectedEdge.getData() || {}).relation || "Success" : "";
    },
    edgeRelations: function () {
      var vm435 = this;
      if (!this.selectedEdge) return [];
      var local436 = this.graph.getCellById(this.selectedEdge.getSourceCellId()),
        local437 = local436 && (local436.getData() || {});
      if (local437 && "ec" === local437.componentKind) {
        var instance438 = new Set(this.graph.getEdges().filter(function (param449) {
            return param449 !== vm435.selectedEdge && param449.getSourceCellId() === local436.id;
          }).map(function (param451) {
            return (param451.getData() || {}).routerId;
          }).filter(Boolean)),
          local439 = Array.isArray(local437.routers) ? local437.routers.map(function (param453) {
            return param453 && param453.id;
          }).filter(function (param455) {
            return param455 && !instance438.has(param455);
          }) : [];
        return this.edgeRelation && !local439.includes(this.edgeRelation) && local439.push(this.edgeRelation), local439;
      }
      var local440 = local437 && local437.relationTypes,
        local441 = local440 && local440.length ? module_26.a(local440) : ["Success", "Failure"];
      return this.edgeRelation && !local441.includes(this.edgeRelation) && local441.push(this.edgeRelation), local441;
    },
    edgeRelationAllowCreate: function () {
      if (!this.selectedEdge || !this.graph) return false;
      var local457 = this.graph.getCellById(this.selectedEdge.getSourceCellId()),
        local458 = local457 && (local457.getData() || {});
      return Boolean(local458 && (local458.relationTypeAllowCreate || !Array.isArray(local458.relationTypes) || !local458.relationTypes.length));
    }
  },
  watch: {
    "$i18n.locale": function () {
      var vm461 = this;
      this.graph && this.graph.getEdges().forEach(function (param463) {
        var local464 = (param463.getData() || {}).relation || "Success";
        vm461.updateEdgeLabel(param463, local464);
      });
    }
  },
  mounted: function () {
    var vm467 = this;
    return module_25.a(module_24.a().mark(function fn469() {
      var local470;
      return module_24.a().wrap(function (param473) {
        for (;;) switch (param473.prev = param473.next) {
          case 0:
            return window.addEventListener("keydown", vm467.handleFlowKeydown), param473.next = 3, vm467.loadComponents();
          case 3:
            if (!vm467.standaloneDesigner) {
              param473.next = 12;
              break;
            }
            if ((local470 = vm467.$route.params.flowUuid) && "new" !== local470) {
              param473.next = 9;
              break;
            }
            vm467.createNewFlow();
            param473.next = 11;
            break;
          case 9:
            return param473.next = 11, vm467.loadFlow({
              FlowUuid: local470
            });
          case 11:
            return param473.abrupt("return");
          case 12:
            return param473.next = 14, vm467.refresh();
          case 14:
          case "end":
            return param473.stop();
        }
      }, fn469);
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
    getGraphSelectedCell: function (param475) {
      if (!this.graph || !this.graph.getSelectedCells) return null;
      var local476 = this.graph.getSelectedCells();
      return module_26.a(local476).reverse().find(function (param479) {
        return "node" === param475 ? param479 && param479.isNode && param479.isNode() : param479 && param479.isEdge && param479.isEdge();
      }) || null;
    },
    handleFlowKeydown: function (param481) {
      if (this.editorVisible && "Delete" === param481.key && !(this.debugVisible || this.devicePointVisible || this.quickEditVisible || this.endpointRouterVisible)) {
        var local482 = param481.target,
          local483 = local482 && local482.tagName ? local482.tagName.toLowerCase() : "";
        ["input", "textarea", "select"].includes(local483) || local482 && local482.isContentEditable || (this.getGraphSelectedCell("node") || this.selectedNode ? (param481.preventDefault(), this.deleteSelected()) : (this.getGraphSelectedCell("edge") || this.selectedEdge) && (param481.preventDefault(), this.deleteSelectedEdge()));
      }
    },
    initGraph: function () {
      var vm487 = this;
      this.graph = new module_28.d({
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
            return new module_28.k.Edge({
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
      this.graph.use(new module_28.j({
        enabled: true,
        multiple: false,
        rubberband: false,
        movable: true,
        showNodeSelectionBox: true,
        showEdgeSelectionBox: true
      }));
      this.graph.on("cell:selected", function (param489) {
        var local490 = param489.cell;
        local490 && local490.isNode && local490.isNode() ? vm487.selectNode(local490) : local490 && local490.isEdge && local490.isEdge() && (vm487.selectedNode = null, vm487.selectedEdge = local490, vm487.propertiesVisible = true, vm487.$nextTick(function () {
          return vm487.updateNodeActionPosition();
        }));
      });
      this.graph.on("cell:unselected", function (param493) {
        var local494 = param493.cell,
          local495 = local494 && vm487.selectedNode && local494.id === vm487.selectedNode.id,
          local496 = local494 && vm487.selectedEdge && local494.id === vm487.selectedEdge.id;
        (local495 || local496) && vm487.clearGraphSelection(false);
      });
      this.graph.on("node:mousedown", function (param501) {
        var local502 = param501.node;
        vm487.graph.resetSelection && vm487.graph.resetSelection(local502);
        vm487.selectedNode && vm487.selectedNode.id === local502.id || vm487.selectNode(local502);
      });
      this.graph.on("node:click", function (param505) {
        var local506 = param505.node;
        vm487.selectedNode && vm487.selectedNode.id === local506.id || vm487.selectNode(local506);
      });
      this.graph.on("edge:click", function (param509) {
        var local510 = param509.edge;
        vm487.selectedNode = null;
        vm487.selectedEdge = local510;
        vm487.propertiesVisible = true;
        vm487.$nextTick(function () {
          return vm487.updateNodeActionPosition();
        });
      });
      this.graph.on("blank:click", function () {
        return vm487.clearGraphSelection();
      });
      this.graph.on("node:moved", function () {
        return vm487.updateNodeActionPosition();
      });
      this.graph.on("node:change:position", function () {
        return vm487.updateNodeActionPosition();
      });
      this.graph.on("node:removed", function (param513) {
        var local514 = param513.node;
        vm487.selectedNode && vm487.selectedNode.id === local514.id && vm487.clearGraphSelection();
      });
      this.graph.on("scale", function () {
        return vm487.updateNodeActionPosition();
      });
      this.graph.on("translate", function () {
        return vm487.updateNodeActionPosition();
      });
      this.graph.on("edge:connected", function (param517) {
        var local518 = param517.edge,
          local519 = vm487.graph.getCellById(local518.getSourceCellId()),
          local520 = local519 && (local519.getData() || {});
        if (local520 && "ec" === local520.componentKind) vm487.ensureEndpointEdgeRouter(local518);else {
          var local521 = local520 && local520.relationTypes;
          vm487.updateEdgeLabel(local518, local521 && local521.length ? local521[0] : "Success");
        }
      });
    },
    loadComponents: function () {
      var vm527 = this;
      return module_25.a(module_24.a().mark(function fn529() {
        var local530;
        return module_24.a().wrap(function (param533) {
          for (;;) switch (param533.prev = param533.next) {
            case 0:
              return param533.prev = 0, param533.next = 3, module_29.d();
            case 3:
              local530 = param533.sent;
              vm527.components = local530.data.data || [];
              vm527.catalogCategories.some(function (param535) {
                return param535.category === vm527.selectedCategory;
              }) || (vm527.selectedCategory = vm527.catalogCategories[0] && vm527.catalogCategories[0].category || "other");
              param533.next = 11;
              break;
            case 8:
              param533.prev = 8;
              param533.t0 = param533.catch(0);
              vm527.$message.error(vm527.$t("FlowManager.componentsFailed"));
            case 11:
            case "end":
              return param533.stop();
          }
        }, fn529, null, [[0, 8]]);
      }))();
    },
    refresh: function () {
      var vm537 = this;
      return module_25.a(module_24.a().mark(function fn539() {
        var local540;
        return module_24.a().wrap(function (param543) {
          for (;;) switch (param543.prev = param543.next) {
            case 0:
              return vm537.loading = true, param543.prev = 1, param543.next = 4, module_29.e();
            case 4:
              local540 = param543.sent;
              vm537.flows = local540.data.data || [];
            case 6:
              return param543.prev = 6, vm537.loading = false, param543.finish(6);
            case 9:
            case "end":
              return param543.stop();
          }
        }, fn539, null, [[1,, 6, 9]]);
      }))();
    },
    showEditor: function (param545) {
      var vm546 = this;
      this.editorVisible = true;
      this.$nextTick(function () {
        vm546.graph || vm546.initGraph();
        param545();
        vm546.resizeGraph();
      });
    },
    resizeGraph: function () {
      var vm549 = this;
      this.$nextTick(function () {
        vm549.graph && vm549.$refs.graph && (vm549.graph.resize(vm549.$refs.graph.clientWidth, vm549.$refs.graph.clientHeight), vm549.updateNodeActionPosition());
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
    selectCategory: function (param551) {
      this.selectedCategory = param551;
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
      var vm553 = this;
      this.showEditor(function () {
        vm553.current = {
          FlowUuid: "",
          Name: vm553.$t("FlowManager.newFlowName"),
          Description: "",
          Status: 0,
          Version: 0
        };
        vm553.clearDebugPlayback();
        vm553.graph.clearCells();
        vm553.selectedNode = null;
        vm553.propertiesVisible = false;
        vm553.addInput(180, 180);
      });
    },
    openFlow: function (param555) {
      if (this.standaloneDesigner) return this.loadFlow(param555);
      this.openDesigner(param555.FlowUuid);
    },
    loadFlow: function (param557) {
      var vm558 = this;
      return module_25.a(module_24.a().mark(function fn561() {
        var local562;
        return module_24.a().wrap(function (param565) {
          for (;;) switch (param565.prev = param565.next) {
            case 0:
              return param565.next = 2, module_29.c(param557.FlowUuid);
            case 2:
              local562 = param565.sent;
              vm558.showEditor(function () {
                vm558.current = local562.data.data;
                vm558.loadDSL(vm558.current.DraftJSON);
                vm558.selectedNode = null;
                vm558.propertiesVisible = false;
              });
            case 4:
            case "end":
              return param565.stop();
          }
        }, fn561);
      }))();
    },
    openDesigner: function (param567) {
      var local568 = this.$router.resolve({
        name: "FlowDesigner",
        params: {
          flowUuid: param567 || "new"
        }
      });
      window.open(local568.href, "_blank") || (window.location.href = local568.href);
    },
    openHelp: function () {
      var local571 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
        local572 = this.$router.resolve({
          name: "FlowDesignerHelp",
          query: local571 ? {
            component: local571
          } : {}
        });
      window.open(local572.href, "_blank") || (window.location.href = local572.href);
    },
    openDebug: function () {
      var vm575 = this;
      return module_25.a(module_24.a().mark(function fn577() {
        return module_24.a().wrap(function (param579) {
          for (;;) switch (param579.prev = param579.next) {
            case 0:
              return vm575.debugVisible = true, vm575.debugTrace = "debug-".concat(Date.now()), vm575.debugStatus = "", vm575.debugEvents = [], vm575.debugResponse = null, vm575.clearDebugPlayback(), param579.next = 8, vm575.refreshDebugInputs();
            case 8:
              vm575.debugVisible && vm575.startDebugRealtimeListener();
            case 9:
            case "end":
              return param579.stop();
          }
        }, fn577);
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
    handleDebugRealtimePush: function (param581) {
      var vm582 = this,
        local583 = param581 && (param581.DeviceUuid || param581.deviceUuid),
        local584 = param581 && (param581.Data || param581.data);
      if (local583 && Array.isArray(local584) && this.debugInputs.length) {
        var local585 = this.formatDateTime(new Date());
        this.debugInputs = this.debugInputs.map(function (param591) {
          if (param591.deviceUuid !== local583) return param591;
          var local592 = local584.find(function (param597) {
            return (param597 && (param597.ModelDataUuid || param597.modelDataUuid || param597.Uuid || param597.uuid)) === param591.dataUuid || param597 && (param597.Uuid === param591.dataUuid || param597.uuid === param591.dataUuid);
          });
          if (!local592) return param591;
          var local593 = Object.prototype.hasOwnProperty.call(local592, "Value") ? local592.Value : local592.value;
          return module_23.a(module_23.a({}, param591), {}, {
            value: vm582.normalizeRealtimeValue(local593),
            rawValue: local593,
            updatedAt: local585,
            available: true,
            error: ""
          });
        });
      }
    },
    handleDebugRealtimeAlarm: function (param599) {
      var vm600 = this,
        local601 = param599 && (param599.DeviceUuid || param599.deviceUuid),
        local602 = param599 && (param599.ModelDataUuid || param599.modelDataUuid || param599.DataUuid || param599.dataUuid);
      local601 && local602 && this.debugInputs.length && (this.debugInputs = this.debugInputs.map(function (param607) {
        if ("alarm" !== param607.sourceType || param607.deviceUuid !== local601 || param607.dataUuid !== local602) return param607;
        var local608 = vm600.alarmDebugPayload(param599, param607);
        return module_23.a(module_23.a({}, param607), {}, {
          deviceName: local608.deviceName || param607.deviceName,
          dataName: local608.dataName || param607.dataName,
          value: vm600.normalizeRealtimeValue(local608.realValue),
          rawValue: local608.realValue,
          updatedAt: local608.happenTime || vm600.formatDateTime(new Date()),
          available: true,
          eventPayload: local608,
          error: ""
        });
      }));
    },
    alarmDebugPayload: function (param611, param612, param613) {
      var handler614 = function (param623, param624) {
          var local625 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          return param611 && Object.prototype.hasOwnProperty.call(param611, param623) ? param611[param623] : param611 && Object.prototype.hasOwnProperty.call(param611, param624) ? param611[param624] : local625;
        },
        local615 = handler614("ModelDataUuid", "modelDataUuid", handler614("DataUuid", "dataUuid", param612.dataUuid)),
        local616 = handler614("RealValue", "realValue", null == param613 ? "" : param613);
      return {
        deviceUuid: handler614("DeviceUuid", "deviceUuid", param612.deviceUuid),
        deviceName: handler614("DeviceName", "deviceName", param612.deviceName || ""),
        dataUuid: local615,
        dataName: handler614("DataName", "dataName", param612.dataName || ""),
        value: String(handler614("Value", "value", "1")),
        alarmId: handler614("ID", "id", handler614("AlarmID", "alarmId", 0)),
        alarmLevel: handler614("AlarmLevel", "alarmLevel", 0),
        alarmMessage: handler614("AlarmMessage", "alarmMessage", ""),
        alarmClearMessage: handler614("AlarmClearMessage", "alarmClearMessage", ""),
        realValue: null == local616 ? "" : String(local616),
        happenTime: handler614("HappenTime", "happenTime", "")
      };
    },
    debugInputBindings: function () {
      var vm629 = this;
      if (!this.graph) return [];
      var list630 = [];
      return this.graph.getNodes().forEach(function (param633) {
        var local634 = param633.getData() || {},
          local635 = local634.configuration || {},
          local636 = Array.isArray(local635.dataUuids) ? local635.dataUuids : local635.dataUuid ? [local635.dataUuid] : [],
          local637 = local634.additionalInfo || {},
          local638 = local637.deviceDataBinding || local637.deviceOutputBinding || {};
        if (["ism/historyData", "ism/historyAlarm", "ism/historyStats"].includes(local634.type)) {
          if ((vm629.graph.getIncomingEdges(param633) || []).length || !local635.deviceUuid || !local636.filter(Boolean).length) return;
          list630.push({
            key: "".concat(param633.id, ":").concat(local635.deviceUuid, ":query"),
            nodeId: param633.id,
            sourceType: "ism/historyAlarm" === local634.type ? "historyAlarm" : "ism/historyStats" === local634.type ? "historyStats" : "historyData",
            deviceUuid: local635.deviceUuid,
            deviceName: local638.deviceName || "",
            dataUuid: local636.filter(Boolean)[0],
            dataUuids: local636.filter(Boolean),
            dataName: (local638.dataPoints || []).map(function (param645) {
              return param645 && param645.dataName;
            }).filter(Boolean).join("、"),
            unit: "",
            queryConfiguration: module_23.a({}, local635)
          });
        } else "ism/deviceStatusInput" === local634.type && local635.deviceUuid ? list630.push({
          key: "".concat(param633.id, ":").concat(local635.deviceUuid, ":status"),
          nodeId: param633.id,
          sourceType: "status",
          deviceUuid: local635.deviceUuid,
          deviceName: local638.deviceName || "",
          dataUuid: "device-status",
          dataName: vm629.$t("FlowManager.deviceStatusSource"),
          unit: ""
        }) : ["ism/deviceInput", "ism/realtimeAlarm", "ism/staleDetector"].includes(local634.type) && local636.filter(Boolean).forEach(function (param647) {
          var local648 = (local638.dataPoints || []).find(function (param651) {
            return param651 && param651.dataUuid === param647;
          }) || {};
          list630.push({
            key: "".concat(param633.id, ":").concat(local635.deviceUuid, ":").concat(param647),
            nodeId: param633.id,
            sourceType: "ism/realtimeAlarm" === local634.type ? "alarm" : "ism/staleDetector" === local634.type ? "stale" : "device",
            deviceUuid: local635.deviceUuid,
            deviceName: local638.deviceName || "",
            dataUuid: param647,
            dataName: local648.dataName || (local636.length === 1 ? local638.dataName : "") || "",
            unit: local648.unit || (local636.length === 1 ? local638.unit : "") || ""
          });
        });
      }), list630.filter(function (param653) {
        return param653.deviceUuid && param653.dataUuid;
      });
    },
    refreshDebugInputs: function () {
      var vm655 = this;
      return module_25.a(module_24.a().mark(function fn657() {
        var local658, local659, local660, local661, local662, local663, local664, local665, local666, local667, local668, local669, local670;
        return module_24.a().wrap(function (param685) {
          for (;;) switch (param685.prev = param685.next) {
            case 0:
              if (!vm655.debugInputLoading) {
                param685.next = 2;
                break;
              }
              return param685.abrupt("return");
            case 2:
              if ((local658 = vm655.debugInputBindings()).length) {
                param685.next = 7;
                break;
              }
              return vm655.debugInputs = [], vm655.debugInputKey = "", param685.abrupt("return");
            case 7:
              if (local659 = vm655.debugInputKey, vm655.debugInputLoading = true, param685.prev = 9, vm655.outputDeviceTree.length) {
                param685.next = 13;
                break;
              }
              return param685.next = 13, vm655.loadOutputDeviceTree();
            case 13:
              return local660 = {}, local661 = local658.filter(function (param687) {
                return ["device", "alarm"].includes(param687.sourceType);
              }), param685.next = 17, Promise.all(module_26.a(new Set(local661.map(function (param689) {
                return param689.deviceUuid;
              }))).map(function () {
                var local691 = module_25.a(module_24.a().mark(function fn694(param693) {
                  var local695, local696, local697, local698, local699;
                  return module_24.a().wrap(function (param707) {
                    for (;;) switch (param707.prev = param707.next) {
                      case 0:
                        return local695 = vm655.findOutputDevice(vm655.outputDeviceTree, param693), local696 = local695 && local695.value || {}, param707.prev = 2, param707.next = 5, module_30.k({
                          uuid: param693,
                          IsRemoveGW: Boolean(local696.IsRemoteGw),
                          ProjectUuid: local696.ProjectUUID || ""
                        });
                      case 5:
                        local697 = param707.sent;
                        local698 = local697.data && local697.data.code === 0;
                        local660[param693] = {
                          device: local695,
                          data: local698 && local697.data.realData || [],
                          error: local698 ? "" : local697.data && local697.data.msg || vm655.$t("FlowManager.realtimeReadFailed")
                        };
                        param707.next = 14;
                        break;
                      case 10:
                        param707.prev = 10;
                        param707.t0 = param707.catch(2);
                        local699 = param707.t0.response && param707.t0.response.data;
                        local660[param693] = {
                          device: local695,
                          data: [],
                          error: local699 && local699.msg || param707.t0.message || vm655.$t("FlowManager.realtimeReadFailed")
                        };
                      case 14:
                      case "end":
                        return param707.stop();
                    }
                  }, fn694, null, [[2, 10]]);
                }));
                return function (param709) {
                  return local691.apply(this, arguments);
                };
              }()));
            case 17:
              if (local662 = local658.filter(function (param711) {
                return "alarm" === param711.sourceType;
              }), local663 = [], local664 = "", !local662.length) {
                param685.next = 32;
                break;
              }
              return param685.prev = 21, param685.next = 24, module_31.e({
                deviceList: module_26.a(new Set(local662.map(function (param713) {
                  return param713.deviceUuid;
                }))),
                dataList: module_26.a(new Set(local662.map(function (param715) {
                  return param715.dataUuid;
                })))
              });
            case 24:
              (local665 = param685.sent).data && local665.data.code === 0 ? local663 = local665.data.list || [] : local664 = local665.data && local665.data.msg || vm655.$t("FlowManager.alarmReadFailed");
              param685.next = 32;
              break;
            case 28:
              param685.prev = 28;
              param685.t0 = param685.catch(21);
              local666 = param685.t0.response && param685.t0.response.data;
              local664 = local666 && local666.msg || param685.t0.message || vm655.$t("FlowManager.alarmReadFailed");
            case 32:
              vm655.debugInputs = local658.map(function (param717) {
                if (["historyData", "historyAlarm", "historyStats"].includes(param717.sourceType)) {
                  var local718 = vm655.findOutputDevice(vm655.outputDeviceTree, param717.deviceUuid);
                  return module_23.a(module_23.a({}, param717), {}, {
                    deviceName: param717.deviceName || local718 && local718.text || param717.deviceUuid,
                    dataName: param717.dataName || vm655.$t("FlowManager.selectedDataPoints", {
                      count: param717.dataUuids.length
                    }),
                    value: vm655.$t("FlowManager.queryOnExecution"),
                    rawValue: null,
                    updatedAt: vm655.$t("FlowManager.queryUsesCurrentTime"),
                    available: true,
                    eventPayload: {},
                    error: ""
                  });
                }
                if (["status", "stale"].includes(param717.sourceType)) {
                  var local719 = vm655.findOutputDevice(vm655.outputDeviceTree, param717.deviceUuid),
                    local720 = param717.deviceName || local719 && local719.text || param717.deviceUuid,
                    local721 = "status" === param717.sourceType ? {
                      deviceUuid: param717.deviceUuid,
                      deviceName: local720,
                      status: "online",
                      statusCode: 1
                    } : {
                      deviceUuid: param717.deviceUuid,
                      deviceName: local720,
                      dataUuid: param717.dataUuid,
                      dataName: param717.dataName,
                      status: "stale"
                    };
                  return module_23.a(module_23.a({}, param717), {}, {
                    deviceName: local720,
                    value: "status" === param717.sourceType ? "online" : "stale",
                    rawValue: null,
                    updatedAt: vm655.$t("FlowManager.queryUsesCurrentTime"),
                    available: true,
                    eventPayload: local721,
                    error: ""
                  });
                }
                var local722 = local660[param717.deviceUuid] || {
                    data: []
                  },
                  local723 = local722.data.find(function (param739) {
                    return param739.mduid === param717.dataUuid || param739.uuid === param717.dataUuid || param739.ModelDataUuid === param717.dataUuid;
                  }) || null,
                  local724 = local723 && Object.prototype.hasOwnProperty.call(local723, "value") ? local723.value : local723 && local723.Value,
                  local725 = "alarm" === param717.sourceType && local663.find(function (param741) {
                    var local742 = param741.DeviceUuid || param741.deviceUuid,
                      local743 = param741.ModelDataUuid || param741.modelDataUuid || param741.DataUuid || param741.dataUuid;
                    return local742 === param717.deviceUuid && local743 === param717.dataUuid;
                  }) || null,
                  local726 = local725 ? vm655.alarmDebugPayload(local725, param717, local724) : null,
                  local727 = "alarm" === param717.sourceType ? Boolean(local725) : Boolean(local723);
                return module_23.a(module_23.a({}, param717), {}, {
                  deviceName: param717.deviceName || local722.device && local722.device.text || param717.deviceUuid,
                  dataName: local723 && (local723.name || local723.DataName) || param717.dataName || param717.dataUuid,
                  unit: local723 && (local723.unit || local723.Unit) || param717.unit || "",
                  value: local723 ? vm655.normalizeRealtimeValue(local724) : local726 ? vm655.normalizeRealtimeValue(local726.realValue) : null,
                  rawValue: local723 ? local724 : null,
                  updatedAt: local726 ? local726.happenTime : local723 && (local723.UpdatedAt || local723.updatedAt || local723.UpdateTime) || "",
                  available: local727,
                  eventPayload: local726,
                  error: "alarm" === param717.sourceType ? local664 || (local725 ? "" : vm655.$t("FlowManager.noActiveAlarm")) : local722.error || ""
                });
              });
              local667 = vm655.debugInputs.find(function (param747) {
                return param747.key === local659 && param747.available;
              });
              local668 = vm655.debugInputs.find(function (param749) {
                return param749.available;
              });
              vm655.debugInputKey = (local667 || local668 || vm655.debugInputs[0] || {}).key || "";
              param685.next = 44;
              break;
            case 38:
              param685.prev = 38;
              param685.t1 = param685.catch(9);
              local669 = param685.t1.response && param685.t1.response.data;
              local670 = local669 && local669.msg || param685.t1.message || vm655.$t("FlowManager.realtimeReadFailed");
              vm655.debugInputs = local658.map(function (param751) {
                return module_23.a(module_23.a({}, param751), {}, {
                  value: null,
                  rawValue: null,
                  updatedAt: "",
                  available: false,
                  error: local670
                });
              });
              vm655.debugInputKey = (vm655.debugInputs[0] || {}).key || "";
            case 44:
              return param685.prev = 44, vm655.debugInputLoading = false, param685.finish(44);
            case 47:
            case "end":
              return param685.stop();
          }
        }, fn657, null, [[9, 38, 44, 47], [21, 28]]);
      }))();
    },
    normalizeRealtimeValue: function (param753) {
      if ("string" != typeof param753) return param753;
      var local754 = param753.trim();
      return "true" === local754 || "false" !== local754 && (/^-?\d+$/.test(local754) ? Number.parseInt(local754, 10) : /^-?(?:\d+\.\d*|\d*\.\d+)(?:e[+-]?\d+)?$/i.test(local754) ? Number.parseFloat(local754) : param753);
    },
    debugInputLabel: function (param757) {
      var local758 = "".concat(param757.deviceName || param757.deviceUuid, " / ").concat(param757.dataName || param757.dataUuid),
        local759 = {
          alarm: "realtimeAlarmSource",
          historyData: "historyDataSource",
          historyAlarm: "historyAlarmSource",
          historyStats: "historyStatsSource",
          status: "deviceStatusSource",
          stale: "staleSource"
        }[param757.sourceType] || "deviceDataSource",
        local760 = this.$t("FlowManager.".concat(local759));
      return param757.available ? "[".concat(local760, "] ").concat(local758, " = ").concat(this.displayRealtimeValue(param757)).concat(param757.unit ? " ".concat(param757.unit) : "") : "[".concat(local760, "] ").concat(local758, " (").concat(param757.error || this.$t("FlowManager.realtimeUnavailable"), ")");
    },
    displayRealtimeValue: function (param765) {
      return param765 && param765.available ? null === param765.value ? "null" : "object" === module_27.a(param765.value) ? this.formatDebugValue(param765.value) : String(param765.value) : "-";
    },
    debugInputValueLabel: function (param767) {
      return this.$t(["historyData", "historyAlarm", "historyStats"].includes(param767 && param767.sourceType) ? "FlowManager.realtimeInput" : "FlowManager.currentValue");
    },
    realtimeDebugRequest: function () {
      var local769 = arguments,
        vm770 = this;
      return module_25.a(module_24.a().mark(function fn773() {
        var local774, local775, local776, local777, local778, local779;
        return module_24.a().wrap(function (param787) {
          for (;;) switch (param787.prev = param787.next) {
            case 0:
              return local774 = local769.length > 0 && void 0 !== local769[0] ? local769[0] : "debug", param787.next = 3, vm770.refreshDebugInputs();
            case 3:
              if (local775 = vm770.debugSelectedInput) {
                param787.next = 7;
                break;
              }
              return vm770.$message.warning(vm770.$t("FlowManager.noConfiguredRealtimeInput")), param787.abrupt("return", null);
            case 7:
              if (local775.available) {
                param787.next = 10;
                break;
              }
              return vm770.$message.error(local775.error || vm770.$t("FlowManager.realtimeUnavailable")), param787.abrupt("return", null);
            case 10:
              return local776 = "".concat(local774, "-").concat(local775.dataUuid, "-").concat(Date.now()), vm770.debugTrace = local776, local777 = ["historyData", "historyAlarm", "historyStats"].includes(local775.sourceType), local778 = ["status", "stale"].includes(local775.sourceType), local779 = {
                msgType: "alarm" === local775.sourceType ? "ISM_REALTIME_ALARM" : local777 ? "ISM_CONFIGURED_QUERY" : "status" === local775.sourceType ? "ISM_DEVICE_STATUS" : "stale" === local775.sourceType ? "ISM_DATA_STALE" : "ISM_DEVICE_DATA",
                traceId: local776,
                deviceUuid: local775.deviceUuid,
                deviceName: local775.deviceName || "",
                dataUuid: local775.dataUuid,
                dataName: local775.dataName || "",
                value: local775.value
              }, ("alarm" === local775.sourceType || local777 || local778) && (local779.payload = local775.eventPayload), local779.startNodeId = local775.nodeId, param787.abrupt("return", local779);
            case 18:
            case "end":
              return param787.stop();
          }
        }, fn773);
      }))();
    },
    aggregateDebugRequests: function (param789) {
      var local790 = this.graph && this.graph.getNodes().some(function (param797) {
          return "ism/dataAggregate" === (param797.getData() || {}).type;
        }),
        local791 = this.debugSelectedInput;
      if (!local790 || !local791 || !["device", "alarm"].includes(local791.sourceType)) return [];
      var local792 = this.debugInputs.filter(function (param799) {
        return param799.nodeId === local791.nodeId && param799.sourceType === local791.sourceType && param799.available;
      });
      return local792.length < 2 ? [] : local792.map(function (param801) {
        var record802 = {
          msgType: "alarm" === param801.sourceType ? "ISM_REALTIME_ALARM" : "ISM_DEVICE_DATA",
          traceId: param789.traceId,
          deviceUuid: param801.deviceUuid,
          deviceName: param801.deviceName || "",
          dataUuid: param801.dataUuid,
          dataName: param801.dataName || "",
          value: param801.value,
          startNodeId: param801.nodeId
        };
        return "alarm" === param801.sourceType && (record802.payload = param801.eventPayload), record802;
      });
    },
    runDebug: function () {
      var vm805 = this;
      return module_25.a(module_24.a().mark(function fn807() {
        var local808, local809, local810, local811, local812, local813, local814;
        return module_24.a().wrap(function (param823) {
          for (;;) switch (param823.prev = param823.next) {
            case 0:
              if (vm805.current && !vm805.debugging) {
                param823.next = 2;
                break;
              }
              return param823.abrupt("return");
            case 2:
              return param823.next = 4, vm805.realtimeDebugRequest("debug");
            case 4:
              if (local808 = param823.sent) {
                param823.next = 7;
                break;
              }
              return param823.abrupt("return");
            case 7:
              return vm805.debugging = true, vm805.debugStatus = "", vm805.debugEvents = [], vm805.debugResponse = null, vm805.clearDebugPlayback(), param823.prev = 12, local809 = vm805.aggregateDebugRequests(local808), param823.next = 16, module_29.h(vm805.current.FlowUuid || "", local808, vm805.buildDSL(), local809);
            case 16:
              local810 = param823.sent;
              local811 = local810.data || {};
              local812 = local811.data || {};
              vm805.debugEvents = Array.isArray(local812.events) ? local812.events : [];
              local811.code === 0 ? (local813 = vm805.debugEvents.slice().reverse().find(function (param825) {
                return "OUT" === String(param825.flowType || "").toUpperCase();
              }), vm805.debugStatus = "success", vm805.debugResponse = {
                message: local811.msg || vm805.$t("FlowManager.debugSuccess"),
                output: local813 ? vm805.parseDebugPayload(local813.messageData) : null,
                writes: local812.writes || []
              }) : (vm805.debugStatus = "failed", vm805.debugResponse = {
                code: local811.code,
                message: local811.msg || vm805.$t("FlowManager.requestFailed")
              });
              param823.next = 28;
              break;
            case 23:
              param823.prev = 23;
              param823.t0 = param823.catch(12);
              local814 = param823.t0.response && param823.t0.response.data;
              vm805.debugStatus = "failed";
              vm805.debugResponse = {
                message: local814 && local814.msg || param823.t0.message || vm805.$t("FlowManager.requestFailed")
              };
            case 28:
              return param823.prev = 28, vm805.debugging = false, vm805.startDebugPlayback(), param823.finish(28);
            case 32:
            case "end":
              return param823.stop();
          }
        }, fn807, null, [[12, 23, 28, 32]]);
      }))();
    },
    parseDebugPayload: function (param827) {
      if (null == param827 || "" === param827) return null == param827 ? null : param827;
      if ("string" != typeof param827) return param827;
      try {
        return JSON.parse(param827);
      } catch (local829) {
        return param827;
      }
    },
    formatDebugPayload: function (param831) {
      return null == param831 || "" === param831 ? this.$t("FlowManager.noData") : this.formatDebugValue(this.parseDebugPayload(param831));
    },
    formatDebugValue: function (param833) {
      try {
        return JSON.stringify(param833, null, 2);
      } catch (local835) {
        return String(null == param833 ? "" : param833);
      }
    },
    debugNodeData: function (param837) {
      var local838 = this.graph && this.graph.getCellById(param837);
      return local838 && local838.isNode && local838.isNode() && local838.getData() || {};
    },
    debugNodeName: function (param841) {
      return this.debugNodeData(param841).name || param841 || this.$t("FlowManager.unknownNode");
    },
    debugNodeType: function (param843) {
      return this.debugNodeData(param843).type || "";
    },
    debugDuration: function (param845) {
      return param845.input && param845.output && param845.input.timestamp && param845.output.timestamp ? Math.max(0, param845.output.timestamp - param845.input.timestamp) : null;
    },
    debugTraceIcon: function (param847) {
      return param847.error ? "close-circle" : param847.output ? "check-circle" : "loading";
    },
    debugTraceClass: function (param849) {
      return param849.error ? "debug-trace-error" : param849.output ? "debug-trace-success" : "debug-trace-running";
    },
    debugRelationColor: function (param851, param852) {
      return param852 || ["Failure", "False"].includes(param851) ? "red" : ["Success", "True"].includes(param851) ? "green" : "blue";
    },
    buildDebugPlaybackSteps: function () {
      var vm855 = this;
      if (!this.graph) return [];
      var list856 = [];
      return this.debugTraceGroups.forEach(function (param859) {
        var local860 = param859.relation || "",
          record861 = {
            nodeId: param859.nodeId,
            relation: local860,
            error: param859.error || ""
          };
        if (list856.push(module_23.a(module_23.a({}, record861), {}, {
          type: "node"
        })), local860) {
          var local862 = vm855.graph.getEdges().filter(function (param867) {
            return param867.getSourceCellId() === param859.nodeId && ((param867.getData() || {}).relation || "Success") === local860;
          }).map(function (param869) {
            return param869.id;
          });
          local862.length && list856.push(module_23.a(module_23.a({}, record861), {}, {
            type: "route",
            edgeIds: local862
          }));
        }
      }), list856;
    },
    debugPlaybackColor: function (param871) {
      return param871 ? param871.error || "Failure" === param871.relation ? "#f5222d" : "Pending" === param871.relation ? "#d48806" : ["Success", "True"].includes(param871.relation) ? "#52c41a" : "#1677ff" : "#1677ff";
    },
    debugCellView: function (param873) {
      return this.graph && param873 && this.graph.findViewByCell ? this.graph.findViewByCell(param873) : null;
    },
    clearDebugPlaybackClasses: function () {
      var vm875 = this;
      this.graph && (this.graph.getNodes().forEach(function (param877) {
        var local878 = vm875.debugCellView(param877);
        local878 && local878.removeClass(["flow-debug-node-current", "flow-debug-node-waiting", "flow-debug-node-error", "flow-debug-playback-paused"]);
      }), this.graph.getEdges().forEach(function (param881) {
        var local882 = vm875.debugCellView(param881);
        local882 && local882.removeClass(["flow-debug-edge-current", "flow-debug-playback-paused"]);
      }));
    },
    resetDebugPlaybackVisuals: function () {
      var vm885 = this;
      this.graph && (this.clearDebugPlaybackClasses(), this.graph.getNodes().forEach(function (param887) {
        var local888 = param887.getData() || {},
          local889 = vm885.components.find(function (param895) {
            return param895.type === local888.type;
          }) || {},
          local890 = vm885.nodeColor(vm885.componentCategory(local889), local888.type);
        param887.attr("body/stroke", local890.stroke);
        param887.attr("body/strokeWidth", 1);
      }), this.graph.getEdges().forEach(function (param897) {
        param897.attr("line/stroke", "#909090");
        param897.attr("line/strokeWidth", 2);
        param897.attr("line/strokeDasharray", "");
        param897.attr("line/targetMarker/fill", "#909090");
        param897.attr("line/targetMarker/stroke", "#909090");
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
      var vm899 = this;
      if (this.stopDebugPlaybackTimer(), "playing" === this.debugPlaybackState) {
        this.debugPlaybackIndex >= 0 && this.settleDebugPlaybackStep(this.debugPlaybackSteps[this.debugPlaybackIndex]);
        var local900 = this.debugPlaybackIndex + 1;
        local900 >= this.debugPlaybackSteps.length ? this.debugPlaybackState = "completed" : (this.debugPlaybackIndex = local900, this.applyDebugPlaybackStep(this.debugPlaybackSteps[local900]), this.debugPlaybackTimer = window.setTimeout(function () {
          return vm899.playNextDebugStep();
        }, 850));
      }
    },
    applyDebugPlaybackStep: function (param903) {
      var vm904 = this;
      if (this.graph && param903) {
        var local905 = this.debugPlaybackColor(param903),
          local906 = this.graph.getCellById(param903.nodeId);
        if (local906 && local906.isNode && local906.isNode()) {
          local906.attr("body/stroke", local905);
          local906.attr("body/strokeWidth", 4);
          var local907 = this.debugCellView(local906);
          local907 && (local907.addClass("flow-debug-node-current"), "Pending" === param903.relation && local907.addClass("flow-debug-node-waiting"), (param903.error || "Failure" === param903.relation) && local907.addClass("flow-debug-node-error"));
        }
        "route" === param903.type && (this.debugPlaybackActiveEdges = param903.edgeIds || [], this.debugPlaybackActiveEdges.forEach(function (param913) {
          var local914 = vm904.graph.getCellById(param913);
          if (local914 && local914.isEdge && local914.isEdge()) {
            local914.attr("line/stroke", local905);
            local914.attr("line/strokeWidth", 3);
            local914.attr("line/strokeDasharray", "9 7");
            local914.attr("line/targetMarker/fill", local905);
            local914.attr("line/targetMarker/stroke", local905);
            var local915 = vm904.debugCellView(local914);
            local915 && local915.addClass("flow-debug-edge-current");
          }
        }));
      }
    },
    settleDebugPlaybackStep: function (param919) {
      var vm920 = this;
      if (this.graph && param919) {
        var local921 = this.debugPlaybackColor(param919),
          local922 = this.graph.getCellById(param919.nodeId);
        if (local922 && local922.isNode && local922.isNode()) {
          local922.attr("body/stroke", local921);
          local922.attr("body/strokeWidth", 3);
          var local923 = this.debugCellView(local922);
          local923 && local923.removeClass(["flow-debug-node-current", "flow-debug-node-waiting", "flow-debug-node-error"]);
        }
        (param919.edgeIds || []).forEach(function (param929) {
          var local930 = vm920.graph.getCellById(param929);
          if (local930 && local930.isEdge && local930.isEdge()) {
            local930.attr("line/stroke", local921);
            local930.attr("line/strokeWidth", 3);
            local930.attr("line/strokeDasharray", "");
            var local931 = vm920.debugCellView(local930);
            local931 && local931.removeClass(["flow-debug-edge-current", "flow-debug-playback-paused"]);
          }
        });
        this.debugPlaybackActiveEdges = [];
      }
    },
    setDebugPlaybackPaused: function (param935) {
      var vm936 = this,
        local937 = this.debugPlaybackSteps[this.debugPlaybackIndex];
      if (local937 && this.graph) {
        var local938 = this.graph.getCellById(local937.nodeId),
          local939 = local938 && this.debugCellView(local938);
        local939 && (param935 ? local939.addClass("flow-debug-playback-paused") : local939.removeClass("flow-debug-playback-paused"));
        this.debugPlaybackActiveEdges.forEach(function (param945) {
          var local946 = vm936.graph.getCellById(param945);
          if (local946) {
            var local947 = vm936.debugCellView(local946);
            local947 && (param935 ? local947.addClass("flow-debug-playback-paused") : local947.removeClass("flow-debug-playback-paused"));
          }
        });
      }
    },
    toggleDebugPlayback: function () {
      var vm951 = this;
      if ("playing" === this.debugPlaybackState) return this.debugPlaybackState = "paused", this.stopDebugPlaybackTimer(), void this.setDebugPlaybackPaused(true);
      "paused" === this.debugPlaybackState && (this.debugPlaybackState = "playing", this.setDebugPlaybackPaused(false), this.debugPlaybackTimer = window.setTimeout(function () {
        return vm951.playNextDebugStep();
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
    openQuickEdit: function (param953) {
      var vm954 = this;
      return module_25.a(module_24.a().mark(function fn957() {
        var local958;
        return module_24.a().wrap(function (param961) {
          for (;;) switch (param961.prev = param961.next) {
            case 0:
              return param961.next = 2, module_29.c(param953.FlowUuid);
            case 2:
              local958 = param961.sent;
              vm954.quickEditForm = module_23.a({}, local958.data.data);
              vm954.quickEditVisible = true;
            case 5:
            case "end":
              return param961.stop();
          }
        }, fn957);
      }))();
    },
    saveQuickEdit: function () {
      var vm963 = this;
      return module_25.a(module_24.a().mark(function fn965() {
        var local966;
        return module_24.a().wrap(function (param969) {
          for (;;) switch (param969.prev = param969.next) {
            case 0:
              if (vm963.quickEditForm.Name && vm963.quickEditForm.Name.trim()) {
                param969.next = 2;
                break;
              }
              return param969.abrupt("return");
            case 2:
              return vm963.quickEditing = true, param969.prev = 3, param969.next = 6, module_29.g(vm963.quickEditForm);
            case 6:
              (local966 = param969.sent).data.code === 0 ? (vm963.quickEditVisible = false, vm963.$message.success(vm963.$t("FlowManager.saveDraftSuccess")), vm963.refresh()) : vm963.$message.error(local966.data.msg || vm963.$t("FlowManager.requestFailed"));
            case 8:
              return param969.prev = 8, vm963.quickEditing = false, param969.finish(8);
            case 11:
            case "end":
              return param969.stop();
          }
        }, fn965, null, [[3,, 8, 11]]);
      }))();
    },
    ports: function () {
      var local971 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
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
        items: [].concat(module_26.a(local971.notInput || "ec" === local971.componentKind ? [] : [{
          id: "in",
          group: "in"
        }]), module_26.a(local971.notOutput ? [] : [{
          id: "out",
          group: "out"
        }]))
      };
    },
    addCondition: function () {
      var local973 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 260,
        local974 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 220;
      return this.addNode("exprFilter", this.$t("FlowManager.conditionName"), {
        expr: "msg.value > 80"
      }, local973, local974);
    },
    addInput: function () {
      var local977 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 180,
        local978 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 220;
      return this.addNode("ism/deviceInput", this.$t("FlowManager.inputName"), {
        deviceUuid: "",
        dataUuids: []
      }, local977, local978);
    },
    addOutput: function () {
      var local981 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 520,
        local982 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 220;
      return this.addNode("ism/deviceOutput", this.$t("FlowManager.outputName"), {
        deviceUuid: "",
        dataUuid: "",
        value: "${msg.value}"
      }, local981, local982);
    },
    loadDemo: function () {
      var vm985 = this,
        handler986 = function () {
          vm985.graph.clearCells();
          var local989 = vm985.addCondition(180, 180),
            local990 = vm985.components.find(function (param1001) {
              return "metadataTransform" === param1001.type;
            }) || {},
            local991 = vm985.components.find(function (param1003) {
              return "end" === param1003.type;
            }) || {},
            local992 = vm985.addNode("metadataTransform", vm985.componentLabel(local990) || "metadataTransform", {
              mapping: {
                alarm: "\"temperature_high\""
              },
              isNew: false
            }, 450, 120, null, local990),
            local993 = vm985.addNode("end", vm985.$t("FlowManager.demoAlarmEnd"), {}, 720, 120, null, local991),
            local994 = vm985.addNode("end", vm985.$t("FlowManager.demoNormalEnd"), {}, 450, 300, null, local991);
          vm985.addDemoEdge(local989, local992, "True");
          vm985.addDemoEdge(local989, local994, "False");
          vm985.addDemoEdge(local992, local993, "Success");
        };
      if (!this.graph.getCells().length) return handler986();
      this.$confirm({
        title: this.$t("FlowManager.demoConfirm"),
        onOk: handler986
      });
    },
    addDemoEdge: function (param1005, param1006, param1007) {
      var local1008 = this.graph.addEdge({
        source: {
          cell: param1005.id,
          port: "out"
        },
        target: {
          cell: param1006.id,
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
      return this.updateEdgeLabel(local1008, param1007), local1008;
    },
    addCatalogNode: function (param1013) {
      var vm1014 = this,
        record1015 = {};
      return (param1013.fields || []).forEach(function (param1019) {
        vm1014.hasOfficialDefault(param1019.defaultValue) && (record1015[param1019.name] = vm1014.cloneFieldValue(param1019.defaultValue));
      }), this.addNode(param1013.type, this.componentLabel(param1013), record1015, 220 + 80 * Math.random(), 160 + 100 * Math.random(), null, param1013);
    },
    startComponentDrag: function (param1021, param1022) {
      if (param1021.unsafe) return param1022.preventDefault();
      this.draggingComponent = param1021;
      param1022.dataTransfer.effectAllowed = "copy";
      param1022.dataTransfer.setData("text/plain", param1021.type);
    },
    dropComponent: function (param1025) {
      var vm1026 = this,
        local1027 = param1025.dataTransfer.getData("text/plain"),
        local1028 = this.draggingComponent || this.components.find(function (param1037) {
          return param1037.type === local1027;
        });
      if (this.draggingComponent = null, local1028 && !local1028.unsafe && this.graph) {
        var local1029 = this.graph.clientToLocal(param1025.clientX, param1025.clientY),
          record1030 = {};
        (local1028.fields || []).forEach(function (param1039) {
          vm1026.hasOfficialDefault(param1039.defaultValue) && (record1030[param1039.name] = vm1026.cloneFieldValue(param1039.defaultValue));
        });
        this.addNode(local1028.type, this.componentLabel(local1028), record1030, local1029.x - 85, local1029.y - 27, null, local1028);
      }
    },
    addNode: function (param1041, param1042, param1043, param1044, param1045, param1046, param1047, param1048) {
      param1047 = param1047 || this.components.find(function (param1061) {
        return param1061.type === param1041;
      }) || {};
      param1043 = this.normalizeDataPointConfiguration(param1041, param1043);
      var local1049 = this.resolveNodeRelationTypes(param1041, param1043, param1047.relationTypes, param1047.relationTypeDynamics),
        local1050 = this.nodeColor(this.componentCategory(param1047), param1041);
      return this.graph.addNode({
        id: param1046,
        x: param1044,
        y: param1045,
        width: 184,
        height: 62,
        shape: "rect",
        ports: this.ports(param1047),
        attrs: {
          body: {
            fill: local1050.fill,
            stroke: local1050.stroke,
            strokeWidth: 1.5,
            rx: 10,
            ry: 10
          },
          label: {
            text: param1042,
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
          type: param1041,
          name: param1042,
          configuration: param1043,
          fields: param1047.fields || [],
          toolOptions: param1047.toolOptions || [],
          aiProviders: param1047.aiProviders || [],
          aiEmbeddingProviders: param1047.aiEmbeddingProviders || [],
          relationTypes: local1049,
          relationTypeDynamics: Boolean(param1047.relationTypeDynamics),
          relationTypeAllowCreate: Boolean(param1047.relationTypeAllowCreate),
          relationTypeLabels: param1047.relationTypeLabels || {},
          notInput: Boolean(param1047.notInput || "ec" === param1047.componentKind),
          notOutput: Boolean(param1047.notOutput),
          nodeType: param1047.nodeType || ("ec" === param1047.componentKind ? "endpoint-node" : "simple-node"),
          componentKind: param1047.componentKind || "",
          routerForm: param1047.routerForm || param1047.router || null,
          routers: param1047.routers || [],
          additionalInfo: param1048 || {}
        }
      });
    },
    selectNode: function (param1063) {
      var vm1064 = this;
      this.selectedNode = param1063;
      this.selectedEdge = null;
      var local1065 = param1063.getData(),
        local1066 = module_23.a({}, local1065.configuration || {});
      (local1065.fields || []).forEach(function (param1071) {
        !Object.prototype.hasOwnProperty.call(local1066, param1071.name) && vm1064.hasOfficialDefault(param1071.defaultValue) && (local1066[param1071.name] = vm1064.cloneFieldValue(param1071.defaultValue));
      });
      this.nodeForm = {
        type: local1065.type,
        name: local1065.name,
        configuration: local1066,
        fields: local1065.fields || [],
        toolOptions: local1065.toolOptions || [],
        aiProviders: local1065.aiProviders || [],
        aiEmbeddingProviders: local1065.aiEmbeddingProviders || [],
        relationTypes: local1065.relationTypes || [],
        relationTypeDynamics: Boolean(local1065.relationTypeDynamics),
        relationTypeAllowCreate: Boolean(local1065.relationTypeAllowCreate),
        relationTypeLabels: local1065.relationTypeLabels || {},
        componentKind: local1065.componentKind || "",
        routerForm: JSON.parse(JSON.stringify(local1065.routerForm || null)),
        routers: JSON.parse(JSON.stringify(local1065.routers || [])),
        additionalInfo: JSON.parse(JSON.stringify(local1065.additionalInfo || {}))
      };
      this.syncProviderModelOptions(local1066.provider);
      JSON.stringify(local1066) !== JSON.stringify(local1065.configuration || {}) && param1063.setData(module_23.a(module_23.a({}, local1065), {}, {
        configuration: local1066
      }));
      this.propertiesVisible = true;
      this.$nextTick(function () {
        return vm1064.updateNodeActionPosition();
      });
    },
    updateNodeActionPosition: function () {
      if (this.graph && this.selectedNode && this.$refs.designer) {
        var local1073 = this.graph.localToClient(this.selectedNode.getBBox()),
          local1074 = this.$refs.designer.getBoundingClientRect(),
          local1075 = local1073.y - local1074.top >= 52;
        this.nodeActionStyle = {
          visibility: "visible",
          left: "".concat(local1073.x - local1074.left + local1073.width / 2, "px"),
          top: "".concat(local1075 ? local1073.y - local1074.top - 8 : local1073.y - local1074.top + local1073.height + 8, "px"),
          transform: local1075 ? "translate(-50%, -100%)" : "translate(-50%, 0)"
        };
      } else this.nodeActionStyle = {
        visibility: "hidden"
      };
    },
    editSelectedNode: function () {
      this.selectedNode && (this.propertiesVisible = true, this.selectNode(this.selectedNode), this.resizeGraph());
    },
    runSelectedNode: function (param1079) {
      var vm1080 = this;
      return module_25.a(module_24.a().mark(function fn1083() {
        var local1084, local1085, local1086, local1087;
        return module_24.a().wrap(function (param1093) {
          for (;;) switch (param1093.prev = param1093.next) {
            case 0:
              if (vm1080.current && vm1080.selectedNode && !vm1080.selectedNodeIsEndpoint && !vm1080.nodeExecuting) {
                param1093.next = 2;
                break;
              }
              return param1093.abrupt("return");
            case 2:
              if (vm1080.validateRequiredFields()) {
                param1093.next = 4;
                break;
              }
              return param1093.abrupt("return");
            case 4:
              return vm1080.nodeExecuting = true, vm1080.nodeExecutionMode = param1079 ? "only" : "from", param1093.prev = 6, param1093.next = 9, vm1080.realtimeDebugRequest("node");
            case 9:
              if (local1084 = param1093.sent) {
                param1093.next = 12;
                break;
              }
              return param1093.abrupt("return");
            case 12:
              return local1085 = module_23.a(module_23.a({}, local1084), {}, {
                startNodeId: vm1080.selectedNode.id,
                onlyNode: param1079
              }), param1093.next = 15, module_29.h(vm1080.current.FlowUuid || "", local1085, vm1080.buildDSL());
            case 15:
              (local1086 = param1093.sent).data.code === 0 ? vm1080.$message.success(vm1080.$t(param1079 ? "FlowManager.runOnlyNodeSuccess" : "FlowManager.runFromNodeSuccess")) : vm1080.$message.error(local1086.data.msg || vm1080.$t("FlowManager.nodeRunFailed"));
              param1093.next = 23;
              break;
            case 19:
              param1093.prev = 19;
              param1093.t0 = param1093.catch(6);
              local1087 = param1093.t0.response && param1093.t0.response.data;
              vm1080.$message.error(local1087 && local1087.msg || param1093.t0.message || vm1080.$t("FlowManager.nodeRunFailed"));
            case 23:
              return param1093.prev = 23, vm1080.nodeExecuting = false, vm1080.nodeExecutionMode = "", param1093.finish(23);
            case 27:
            case "end":
              return param1093.stop();
          }
        }, fn1083, null, [[6, 19, 23, 27]]);
      }))();
    },
    applyNodeForm: function () {
      if (this.selectedNode) {
        var local1095 = this.nodeForm,
          local1096 = local1095.type,
          local1097 = local1095.name,
          local1098 = local1095.configuration,
          local1099 = local1095.fields,
          local1100 = local1095.toolOptions,
          local1101 = local1095.aiProviders,
          local1102 = local1095.aiEmbeddingProviders,
          local1103 = local1095.additionalInfo,
          local1104 = local1095.componentKind,
          local1105 = local1095.routerForm,
          local1106 = local1095.routers,
          local1107 = local1095.relationTypeDynamics,
          local1108 = local1095.relationTypeAllowCreate,
          local1109 = local1095.relationTypeLabels,
          local1110 = this.selectedNode.getData(),
          local1111 = this.resolveNodeRelationTypes(local1096, local1098, this.nodeForm.relationTypes || local1110.relationTypes, local1107);
        this.nodeForm.relationTypes = local1111;
        this.selectedNode.setData(module_23.a(module_23.a({}, local1110), {}, {
          type: local1096,
          name: local1097,
          configuration: local1098,
          fields: local1099,
          toolOptions: local1100,
          aiProviders: local1101,
          aiEmbeddingProviders: local1102,
          additionalInfo: local1103,
          componentKind: local1104,
          routerForm: local1105,
          routers: local1106,
          relationTypes: local1111,
          relationTypeDynamics: local1107,
          relationTypeAllowCreate: local1108,
          relationTypeLabels: local1109
        }));
        this.selectedNode.attr("label/text", local1097);
      }
    },
    resolveNodeRelationTypes: function (param1129, param1130, param1131, param1132) {
      var local1133 = (Array.isArray(param1131) ? param1131 : []).map(function (param1141) {
        return "object" === module_27.a(param1141) ? param1141.value : param1141;
      }).filter(Boolean);
      if (!param1132 || !["switch", "inclusive"].includes(param1129)) return module_26.a(new Set(local1133));
      var local1134 = (Array.isArray(param1130 && param1130.cases) ? param1130.cases : []).map(function (param1143) {
        return param1143 && null != param1143.then ? String(param1143.then).trim() : "";
      }).filter(Boolean);
      return module_26.a(new Set([].concat(module_26.a(local1134), ["Default", "Failure"])));
    },
    isMultiDataPointType: function (param1145) {
      return ["ism/deviceInput", "ism/realtimeAlarm", "ism/historyData", "ism/historyAlarm", "ism/staleDetector", "ism/historyStats"].includes(param1145);
    },
    dataPointName: function (param1147) {
      return param1147 && this.$te && this.$te(param1147) ? this.$t(param1147) : param1147 || "";
    },
    normalizeDataPointConfiguration: function (param1149, param1150) {
      var local1151 = module_23.a({}, param1150 || {});
      if (!this.isMultiDataPointType(param1149)) return local1151;
      var local1152 = Array.isArray(local1151.dataUuids) ? local1151.dataUuids : local1151.dataUuid ? [local1151.dataUuid] : [];
      return local1151.dataUuids = module_26.a(new Set(local1152.filter(Boolean))), delete local1151.dataUuid, local1151;
    },
    openDevicePointSelector: function () {
      var vm1157 = this;
      return module_25.a(module_24.a().mark(function fn1159() {
        var local1160, local1161, local1162, local1163;
        return module_24.a().wrap(function (param1169) {
          for (;;) switch (param1169.prev = param1169.next) {
            case 0:
              if (local1160 = vm1157.nodeForm.configuration || {}, local1161 = vm1157.nodeForm.additionalInfo || {}, local1162 = local1161.deviceDataBinding || local1161.deviceOutputBinding || {}, local1163 = Array.isArray(local1160.dataUuids) ? local1160.dataUuids : local1160.dataUuid ? [local1160.dataUuid] : [], vm1157.devicePointForm = {
                deviceUuid: local1160.deviceUuid || "",
                dataUuid: vm1157.deviceDataMultiSelect ? "" : local1163[0] || "",
                dataUuids: vm1157.deviceDataMultiSelect ? module_26.a(local1163) : [],
                deviceName: local1162.deviceName || "",
                dataName: local1162.dataName || "",
                unit: local1162.unit || "",
                dataPoints: Array.isArray(local1162.dataPoints) ? module_26.a(local1162.dataPoints) : []
              }, vm1157.devicePointVisible = true, vm1157.outputDeviceTree.length) {
                param1169.next = 9;
                break;
              }
              return param1169.next = 9, vm1157.loadOutputDeviceTree();
            case 9:
              if (!vm1157.devicePointForm.deviceUuid || vm1157.deviceOnlyBindingNode) {
                param1169.next = 12;
                break;
              }
              return param1169.next = 12, vm1157.loadOutputDataPoints(vm1157.devicePointForm.deviceUuid);
            case 12:
            case "end":
              return param1169.stop();
          }
        }, fn1159);
      }))();
    },
    loadOutputDeviceTree: function () {
      var vm1171 = this;
      return module_25.a(module_24.a().mark(function fn1173() {
        var local1174, local1175;
        return module_24.a().wrap(function (param1179) {
          for (;;) switch (param1179.prev = param1179.next) {
            case 0:
              return vm1171.deviceCatalogLoading = true, param1179.prev = 1, param1179.next = 4, module_30.j();
            case 4:
              local1174 = param1179.sent;
              local1175 = local1174.data && local1174.data.code === 0 && local1174.data.list || [];
              vm1171.outputDeviceTree = vm1171.prepareOutputDeviceTree(local1175);
            case 7:
              return param1179.prev = 7, vm1171.deviceCatalogLoading = false, param1179.finish(7);
            case 10:
            case "end":
              return param1179.stop();
          }
        }, fn1173, null, [[1,, 7, 10]]);
      }))();
    },
    prepareOutputDeviceTree: function (param1181) {
      var vm1182 = this;
      return (param1181 || []).map(function (param1185) {
        return module_23.a(module_23.a({}, param1185), {}, {
          selectable: Boolean(param1185.value && param1185.value.type === 1),
          children: vm1182.prepareOutputDeviceTree(param1185.children || [])
        });
      });
    },
    findOutputDevice: function (param1187, param1188) {
      var local1189,
        local1190 = module_22.a(param1187 || []);
      try {
        for (local1190.s(); !(local1189 = local1190.n()).done;) {
          var local1191 = local1189.value;
          if (local1191.key === param1188) return local1191;
          var local1192 = this.findOutputDevice(local1191.children || [], param1188);
          if (local1192) return local1192;
        }
      } catch (local1199) {
        local1190.e(local1199);
      } finally {
        local1190.f();
      }
      return null;
    },
    selectOutputDevice: function (param1201) {
      var vm1202 = this;
      return module_25.a(module_24.a().mark(function fn1205() {
        var local1206;
        return module_24.a().wrap(function (param1209) {
          for (;;) switch (param1209.prev = param1209.next) {
            case 0:
              if (local1206 = vm1202.findOutputDevice(vm1202.outputDeviceTree, param1201), vm1202.devicePointForm = {
                deviceUuid: param1201 || "",
                dataUuid: "",
                dataUuids: [],
                deviceName: local1206 ? local1206.text : "",
                dataName: "",
                unit: "",
                dataPoints: []
              }, vm1202.outputDataPoints = [], !param1201 || vm1202.deviceOnlyBindingNode) {
                param1209.next = 6;
                break;
              }
              return param1209.next = 6, vm1202.loadOutputDataPoints(param1201);
            case 6:
            case "end":
              return param1209.stop();
          }
        }, fn1205);
      }))();
    },
    loadOutputDataPoints: function (param1211) {
      var vm1212 = this;
      return module_25.a(module_24.a().mark(function fn1215() {
        var local1216, local1217, local1218, local1219, local1220, local1221;
        return module_24.a().wrap(function (param1229) {
          for (;;) switch (param1229.prev = param1229.next) {
            case 0:
              if (local1216 = vm1212.findOutputDevice(vm1212.outputDeviceTree, param1211)) {
                param1229.next = 3;
                break;
              }
              return param1229.abrupt("return");
            case 3:
              return local1217 = vm1212.deviceDataMultiSelect ? module_26.a(vm1212.devicePointForm.dataUuids || []) : vm1212.devicePointForm.dataUuid ? [vm1212.devicePointForm.dataUuid] : [], vm1212.deviceCatalogLoading = true, param1229.prev = 5, local1218 = local1216.value || {}, param1229.next = 9, module_30.k({
                uuid: param1211,
                IsRemoveGW: Boolean(local1218.IsRemoteGw),
                ProjectUuid: local1218.ProjectUUID || ""
              });
            case 9:
              local1219 = param1229.sent;
              local1220 = local1219.data && local1219.data.code === 0 && local1219.data.realData || [];
              vm1212.outputDataPoints = local1220.map(function (param1231) {
                return {
                  dataUuid: param1231.mduid,
                  name: param1231.name,
                  value: param1231.value,
                  unit: param1231.unit || ""
                };
              });
              local1221 = vm1212.outputDataPoints.filter(function (param1233) {
                return local1217.includes(param1233.dataUuid);
              });
              vm1212.devicePointForm = module_23.a(module_23.a({}, vm1212.devicePointForm), {}, {
                deviceName: local1216.text,
                dataUuid: vm1212.deviceDataMultiSelect ? "" : local1221[0] ? local1221[0].dataUuid : "",
                dataUuids: vm1212.deviceDataMultiSelect ? local1221.map(function (param1235) {
                  return param1235.dataUuid;
                }) : [],
                dataName: local1221[0] ? local1221[0].name : "",
                unit: local1221[0] ? local1221[0].unit : "",
                dataPoints: local1221.map(function (param1237) {
                  return {
                    dataUuid: param1237.dataUuid,
                    dataName: param1237.name,
                    unit: param1237.unit
                  };
                })
              });
            case 14:
              return param1229.prev = 14, vm1212.deviceCatalogLoading = false, param1229.finish(14);
            case 17:
            case "end":
              return param1229.stop();
          }
        }, fn1215, null, [[5,, 14, 17]]);
      }))();
    },
    selectOutputPoint: function (param1239) {
      var local1240 = this.deviceDataMultiSelect ? Array.isArray(param1239) ? param1239 : [] : param1239 ? [param1239] : [],
        local1241 = this.outputDataPoints.filter(function (param1245) {
          return local1240.includes(param1245.dataUuid);
        });
      this.devicePointForm = module_23.a(module_23.a({}, this.devicePointForm), {}, {
        dataUuid: this.deviceDataMultiSelect ? "" : local1240[0] || "",
        dataUuids: this.deviceDataMultiSelect ? local1240 : [],
        dataName: local1241[0] ? local1241[0].name : "",
        unit: local1241[0] ? local1241[0].unit : "",
        dataPoints: local1241.map(function (param1247) {
          return {
            dataUuid: param1247.dataUuid,
            dataName: param1247.name,
            unit: param1247.unit
          };
        })
      });
    },
    confirmDevicePoint: function () {
      var local1249 = this.devicePointForm,
        local1250 = this.deviceDataMultiSelect ? local1249.dataUuids || [] : local1249.dataUuid ? [local1249.dataUuid] : [];
      if (!local1249.deviceUuid || !this.deviceOnlyBindingNode && !local1250.length) return this.$message.warning(this.$t(this.deviceOnlyBindingNode ? "FlowManager.deviceRequired" : "FlowManager.dataPointRequired"));
      this.$set(this.nodeForm.configuration, "deviceUuid", local1249.deviceUuid);
      this.deviceOnlyBindingNode ? (this.$delete(this.nodeForm.configuration, "dataUuid"), this.$delete(this.nodeForm.configuration, "dataUuids")) : this.deviceDataMultiSelect ? (this.$set(this.nodeForm.configuration, "dataUuids", module_26.a(local1250)), this.$delete(this.nodeForm.configuration, "dataUuid")) : (this.$set(this.nodeForm.configuration, "dataUuid", local1250[0]), this.$delete(this.nodeForm.configuration, "dataUuids"));
      this.nodeForm.additionalInfo || this.$set(this.nodeForm, "additionalInfo", {});
      this.$set(this.nodeForm.additionalInfo, "deviceDataBinding", {
        deviceName: local1249.deviceName,
        dataName: local1249.dataName,
        unit: local1249.unit,
        dataPoints: local1249.dataPoints || []
      });
      this.nodeForm.additionalInfo.deviceOutputBinding && this.$delete(this.nodeForm.additionalInfo, "deviceOutputBinding");
      this.applyNodeForm();
      this.devicePointVisible = false;
    },
    deleteSelected: function () {
      var local1253 = this.getGraphSelectedCell("node") || this.selectedNode;
      local1253 && this.graph && this.graph.getCellById(local1253.id) && (this.graph.removeNode(local1253), this.clearGraphSelection());
    },
    buildDSL: function () {
      var local1255 = this.graph.getNodes(),
        local1256 = this.current.FlowUuid || "draft-".concat(Date.now()),
        local1257 = local1255.filter(function (param1269) {
          return "ec" !== (param1269.getData() || {}).componentKind;
        }).map(function (param1271) {
          var local1272 = param1271.getData(),
            local1273 = param1271.position();
          return {
            id: param1271.id,
            type: local1272.type,
            name: local1272.name,
            debugMode: true,
            configuration: local1272.configuration,
            additionalInfo: module_23.a(module_23.a({}, local1272.additionalInfo || {}), {}, {
              layoutX: local1273.x,
              layoutY: local1273.y
            })
          };
        }),
        instance1258 = new Set(local1255.filter(function (param1277) {
          return "ec" === (param1277.getData() || {}).componentKind;
        }).map(function (param1279) {
          return param1279.id;
        })),
        local1259 = this.graph.getEdges(),
        local1260 = local1259.filter(function (param1281) {
          return !instance1258.has(param1281.getSourceCellId()) && !instance1258.has(param1281.getTargetCellId());
        }).map(function (param1283) {
          return {
            fromId: param1283.getSourceCellId(),
            toId: param1283.getTargetCellId(),
            type: (param1283.getData() || {}).relation || "Success"
          };
        }),
        local1261 = local1255.filter(function (param1285) {
          return instance1258.has(param1285.id);
        }).map(function (param1287) {
          var local1288 = param1287.getData(),
            local1289 = param1287.position(),
            local1290 = local1259.filter(function (param1299) {
              return param1299.getSourceCellId() === param1287.id;
            }),
            local1291 = (local1288.routers || []).map(function (param1301) {
              return JSON.parse(JSON.stringify(param1301));
            });
          !local1291.length && local1288.routerForm && Array.isArray(local1288.routerForm.defaultValue) && (local1291 = JSON.parse(JSON.stringify(local1288.routerForm.defaultValue)));
          local1291.length || (local1291 = [{
            id: "".concat(param1287.id, "-router"),
            params: [],
            from: {
              path: local1288.routerForm && local1288.routerForm.hide ? "*" : "",
              configuration: {},
              processors: []
            },
            to: {
              path: "",
              configuration: {},
              processors: []
            }
          }]);
          "endpoint/http" !== local1288.type || Array.isArray(local1291[0].params) && local1291[0].params.length || (local1291[0].params = ["POST"]);
          "endpoint/schedule" === local1288.type && (!Array.isArray(local1291[0].params) || local1291[0].params.length < 2) && (local1291[0].params = ["", ""]);
          var instance1292 = new Set();
          return local1290.forEach(function (param1303, param1304) {
            var local1305 = param1303.getData() || {},
              local1306 = local1305.routerId || (local1291.some(function (param1315) {
                return param1315 && param1315.id === local1305.relation;
              }) ? local1305.relation : ""),
              local1307 = local1291.find(function (param1317) {
                return param1317 && param1317.id === local1306;
              }) || local1291[param1304] || JSON.parse(JSON.stringify(local1291[0]));
            local1307.id = local1307.id || "".concat(param1287.id, "-router-").concat(param1304 + 1);
            local1307.from = local1307.from || {
              path: "",
              configuration: {},
              processors: []
            };
            local1307.to = local1307.to || {
              configuration: {},
              processors: []
            };
            "endpoint/mcpServer" === local1288.type && (local1307.params = Array.isArray(local1307.params) ? local1307.params : [], local1307.params[0] || (local1307.params[0] = local1307.from.desc || local1307.from.configuration && local1307.from.configuration.description || ""), local1307.params[1] || (local1307.params[1] = local1307.from.inputSchema || ""), delete local1307.from.desc, delete local1307.from.inputSchema);
            local1307.to.path = "".concat(local1256, ":").concat(param1303.getTargetCellId());
            var local1308 = local1291.findIndex(function (param1319) {
              return param1319 && param1319.id === local1307.id;
            });
            local1308 >= 0 ? local1291[local1308] = local1307 : local1291.push(local1307);
            instance1292.add(local1307.id);
          }), local1291 = local1291.filter(function (param1321) {
            if (instance1292.has(param1321 && param1321.id)) return true;
            var local1322 = param1321 && param1321.to && (param1321.to.path || param1321.to.to);
            return Boolean(local1322 && !/^node:/.test(local1322) && !String(local1322).startsWith("".concat(local1256, ":")));
          }), {
            id: param1287.id,
            type: local1288.type,
            name: local1288.name,
            debugMode: true,
            configuration: local1288.configuration,
            additionalInfo: module_23.a(module_23.a({}, local1288.additionalInfo || {}), {}, {
              layoutX: local1289.x,
              layoutY: local1289.y
            }),
            processors: [],
            routers: local1291
          };
        });
      return JSON.stringify({
        ruleChain: {
          id: local1256,
          name: this.current.Name,
          root: true
        },
        metadata: {
          nodes: local1257,
          connections: local1260,
          endpoints: local1261
        }
      }, null, 2);
    },
    loadDSL: function (param1325) {
      var vm1326 = this;
      if (this.clearDebugPlayback(), this.graph.clearCells(), param1325) try {
        var local1327 = JSON.parse(param1325);
        (local1327.metadata.nodes || []).forEach(function (param1331, param1332) {
          return vm1326.addNode(param1331.type, param1331.name, param1331.configuration || {}, null != param1331.x ? param1331.x : param1331.additionalInfo && null != param1331.additionalInfo.layoutX ? param1331.additionalInfo.layoutX : 180 + 220 * param1332, null != param1331.y ? param1331.y : param1331.additionalInfo && null != param1331.additionalInfo.layoutY ? param1331.additionalInfo.layoutY : 180, param1331.id, null, param1331.additionalInfo);
        });
        (local1327.metadata.endpoints || []).forEach(function (param1335, param1336) {
          return vm1326.addNode(param1335.type, param1335.name, param1335.configuration || {}, null != param1335.x ? param1335.x : param1335.additionalInfo && null != param1335.additionalInfo.layoutX ? param1335.additionalInfo.layoutX : 80, null != param1335.y ? param1335.y : param1335.additionalInfo && null != param1335.additionalInfo.layoutY ? param1335.additionalInfo.layoutY : 120 + 90 * param1336, param1335.id, module_23.a(module_23.a({}, vm1326.components.find(function (param1339) {
            return param1339.type === param1335.type;
          }) || {}), {}, {
            componentKind: "ec",
            routers: param1335.routers || []
          }), param1335.additionalInfo);
        });
        (local1327.metadata.connections || []).forEach(function (param1341) {
          var local1342 = param1341.type || "Success",
            local1343 = vm1326.graph.addEdge({
              source: {
                cell: param1341.fromId,
                port: "out"
              },
              target: {
                cell: param1341.toId,
                port: "in"
              },
              data: {
                relation: local1342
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
          vm1326.updateEdgeLabel(local1343, local1342);
        });
        (local1327.metadata.endpoints || []).forEach(function (param1347) {
          return (param1347.routers || []).forEach(function (param1349) {
            var local1350 = param1349.to && (param1349.to.path || param1349.to.to) || "",
              local1351 = local1350.match(/^node:(.+)$/),
              local1352 = local1351 ? local1351[1] : local1350.includes(":") ? local1350.split(":").pop() : "";
            local1352 && vm1326.graph.getCellById(local1352) && vm1326.graph.addEdge({
              source: {
                cell: param1347.id,
                port: "out"
              },
              target: {
                cell: local1352,
                port: "in"
              },
              data: {
                relation: param1349.id || "",
                routerId: param1349.id || ""
              },
              labels: [{
                attrs: {
                  label: {
                    text: vm1326.endpointRouterLabel(param1349, param1347.type),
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
      } catch (local1357) {
        this.$message.error(this.$t("FlowManager.parseFailed"));
      }
    },
    saveCurrent: function () {
      var local1359 = arguments,
        vm1360 = this;
      return module_25.a(module_24.a().mark(function fn1363() {
        var local1364, local1365, local1366, local1367;
        return module_24.a().wrap(function (param1373) {
          for (;;) switch (param1373.prev = param1373.next) {
            case 0:
              if (local1364 = local1359.length > 0 && void 0 !== local1359[0] ? local1359[0] : {}, vm1360.current) {
                param1373.next = 3;
                break;
              }
              return param1373.abrupt("return", vm1360.newFlow());
            case 3:
              return local1365 = false !== local1364.notifyDraft, vm1360.saving = true, param1373.prev = 5, param1373.next = 8, module_29.g(module_23.a(module_23.a({}, vm1360.current), {}, {
                DraftJSON: vm1360.buildDSL()
              }));
            case 8:
              if ((local1366 = param1373.sent).data.code !== 0) {
                param1373.next = 15;
                break;
              }
              return vm1360.current = local1366.data.data, local1365 && vm1360.$message.success(vm1360.$t("FlowManager.saveDraftSuccess")), param1373.next = 14, vm1360.refresh();
            case 14:
              return param1373.abrupt("return", true);
            case 15:
              return vm1360.$message.error(local1366.data.msg || vm1360.$t("FlowManager.requestFailed")), param1373.abrupt("return", false);
            case 19:
              return param1373.prev = 19, param1373.t0 = param1373.catch(5), local1367 = param1373.t0.response && param1373.t0.response.data, vm1360.$message.error(local1367 && local1367.msg || param1373.t0.message || vm1360.$t("FlowManager.requestFailed")), param1373.abrupt("return", false);
            case 24:
              return param1373.prev = 24, vm1360.saving = false, param1373.finish(24);
            case 27:
            case "end":
              return param1373.stop();
          }
        }, fn1363, null, [[5, 19, 24, 27]]);
      }))();
    },
    validateCurrent: function () {
      var vm1375 = this;
      return module_25.a(module_24.a().mark(function fn1377() {
        var local1378, local1379;
        return module_24.a().wrap(function (param1383) {
          for (;;) switch (param1383.prev = param1383.next) {
            case 0:
              if (vm1375.validateRequiredFields()) {
                param1383.next = 2;
                break;
              }
              return param1383.abrupt("return");
            case 2:
              return param1383.prev = 2, param1383.next = 5, module_29.i(vm1375.current.FlowUuid, vm1375.buildDSL());
            case 5:
              (local1378 = param1383.sent).data.code === 0 ? vm1375.$message.success(vm1375.$t("FlowManager.validateSuccess")) : vm1375.$message.error(local1378.data.msg || vm1375.$t("FlowManager.requestFailed"));
              param1383.next = 13;
              break;
            case 9:
              param1383.prev = 9;
              param1383.t0 = param1383.catch(2);
              local1379 = param1383.t0.response && param1383.t0.response.data;
              vm1375.$message.error(local1379 && local1379.msg || param1383.t0.message || vm1375.$t("FlowManager.requestFailed"));
            case 13:
            case "end":
              return param1383.stop();
          }
        }, fn1377, null, [[2, 9]]);
      }))();
    },
    publishCurrent: function () {
      var vm1385 = this;
      return module_25.a(module_24.a().mark(function fn1387() {
        var local1388, local1389;
        return module_24.a().wrap(function (param1393) {
          for (;;) switch (param1393.prev = param1393.next) {
            case 0:
              if (vm1385.validateRequiredFields()) {
                param1393.next = 2;
                break;
              }
              return param1393.abrupt("return");
            case 2:
              return param1393.next = 4, vm1385.saveCurrent({
                notifyDraft: false
              });
            case 4:
              if (param1393.sent) {
                param1393.next = 6;
                break;
              }
              return param1393.abrupt("return");
            case 6:
              return param1393.prev = 6, param1393.next = 9, module_29.f(vm1385.current.FlowUuid);
            case 9:
              (local1388 = param1393.sent).data.code === 0 ? (vm1385.current = local1388.data.data, vm1385.$message.success(vm1385.$t("FlowManager.publishSuccess")), vm1385.refresh()) : vm1385.$message.error(local1388.data.msg || vm1385.$t("FlowManager.requestFailed"));
              param1393.next = 17;
              break;
            case 13:
              param1393.prev = 13;
              param1393.t0 = param1393.catch(6);
              local1389 = param1393.t0.response && param1393.t0.response.data;
              vm1385.$message.error(local1389 && local1389.msg || param1393.t0.message || vm1385.$t("FlowManager.requestFailed"));
            case 17:
            case "end":
              return param1393.stop();
          }
        }, fn1387, null, [[6, 13]]);
      }))();
    },
    stopCurrent: function () {
      var vm1395 = this;
      return module_25.a(module_24.a().mark(function fn1397() {
        return module_24.a().wrap(function (param1399) {
          for (;;) switch (param1399.prev = param1399.next) {
            case 0:
              return param1399.next = 2, module_29.b(vm1395.current.FlowUuid);
            case 2:
              param1399.sent.data.code === 0 && (vm1395.current.Status = 0, vm1395.$message.success(vm1395.$t("FlowManager.disableSuccess")), vm1395.refresh());
            case 4:
            case "end":
              return param1399.stop();
          }
        }, fn1397);
      }))();
    },
    stopFlow: function (param1401) {
      var vm1402 = this;
      return module_25.a(module_24.a().mark(function fn1405() {
        return module_24.a().wrap(function (param1407) {
          for (;;) switch (param1407.prev = param1407.next) {
            case 0:
              return param1407.next = 2, module_29.b(param1401.FlowUuid);
            case 2:
              param1407.sent.data.code === 0 && (param1401.Status = 0, vm1402.$message.success(vm1402.$t("FlowManager.disableSuccess")), vm1402.refresh());
            case 4:
            case "end":
              return param1407.stop();
          }
        }, fn1405);
      }))();
    },
    removeFlow: function (param1409) {
      var vm1410 = this;
      return module_25.a(module_24.a().mark(function fn1413() {
        return module_24.a().wrap(function (param1415) {
          for (;;) switch (param1415.prev = param1415.next) {
            case 0:
              return param1415.next = 2, module_29.a(param1409.FlowUuid);
            case 2:
              param1415.sent.data.code === 0 && (vm1410.current && vm1410.current.FlowUuid === param1409.FlowUuid && (vm1410.current = null, vm1410.graph.clearCells()), vm1410.refresh());
            case 4:
            case "end":
              return param1415.stop();
          }
        }, fn1413);
      }))();
    },
    componentLabel: function (param1417) {
      var local1418 = module_33.a(this.$i18n.locale, param1417.type);
      if (local1418) return local1418;
      if (param1417.labelCn) return module_32.b(this.$i18n.locale, param1417.labelCn, param1417.label);
      var local1419 = "FlowManager.components.".concat(param1417.type),
        local1420 = this.$t(local1419);
      if (local1420 !== local1419) return local1420;
      var record1421 = {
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
      return record1421[param1417.type] ? record1421[param1417.type] : (String(param1417.type || "").split("/").pop() || param1417.label || param1417.type || "").replace(/Node$/i, "").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z])([A-Z][a-z])/g, "$1 $2").replace(/\bopcua\b/gi, "OPC UA").replace(/\bmcp\b/gi, "MCP").replace(/\bmqtt\b/gi, "MQTT").replace(/\bhttp\b/gi, "HTTP").replace(/\bgrpc\b/gi, "gRPC").replace(/\bapi\b/gi, "API").replace(/^./, function (param1427) {
        return param1427.toUpperCase();
      });
    },
    componentCategory: function (param1429) {
      if ("ec" === param1429.componentKind) return "endpoint";
      var local1430 = String(param1429.type || "").toLowerCase(),
        local1431 = String(param1429.category || "").toLowerCase(),
        local1432 = String(param1429.sourceCategory || local1431).toLowerCase();
      return local1430.indexOf("ism/") === 0 ? "ism" : local1430.indexOf("ai/") === 0 ? "ai" : local1430.indexOf("ci/") === 0 ? "ci" : local1432.indexOf("iot/") >= 0 || local1430.indexOf("iot/") === 0 ? "iot" : local1432.indexOf("stats/") === 0 ? "stats" : local1432.indexOf("storage/") === 0 ? "storage" : local1432.indexOf("file/") === 0 ? "file" : local1432.indexOf("knowledge/") === 0 ? "knowledge" : ["filter", "transform", "action", "external", "endpoint", "ism"].indexOf(local1431) >= 0 ? local1431 : "flow" === local1431 || "common" === local1431 ? "flow" : "filter" === local1432 || /(^|\/)filter(\/|$)/.test(local1432) ? "filter" : "transform" === local1432 || /(^|\/)transform(\/|$)/.test(local1432) ? "transform" : "flow" === local1432 || "common" === local1432 || /(^|\/)(flow|common)(\/|$)/.test(local1432) ? "flow" : "action" === local1432 || /(^|\/)action(\/|$)/.test(local1432) || local1430.indexOf("ci/") === 0 ? "action" : "endpoint" === local1432 || /(^|\/)endpoint(\/|$)/.test(local1432) ? "endpoint" : "external" === local1432 || /(^|\/)external(\/|$)/.test(local1432) || local1430.indexOf("x/") === 0 || local1430.indexOf("ai/") === 0 ? "external" : "other";
    },
    componentSourceLabel: function (param1437) {
      return param1437.type || param1437.sourceCategory || "";
    },
    componentIcon: function (param1439) {
      var local1440 = String(param1439.type || "").toLowerCase();
      return local1440.indexOf("ci/") === 0 ? "code" : local1440.indexOf("modbus") >= 0 || local1440.indexOf("opcua") >= 0 ? "deployment-unit" : local1440.indexOf("serial") >= 0 ? "usb" : this.categoryIcon(this.componentCategory(param1439));
    },
    fieldIsRequired: function (param1443) {
      return Boolean(param1443 && (param1443.required || (param1443.rules || []).some(function (param1445) {
        return param1445 && param1445.required;
      })));
    },
    fieldRulesValid: function (param1447, param1448) {
      return (param1447.rules || []).every(function (param1451) {
        if (!param1451 || param1451.required) return true;
        if ("number" === param1451.type) return Number.isFinite(Number(param1448));
        if ("integer" === param1451.type) return Number.isInteger(Number(param1448));
        if (param1451.pattern) try {
          return new RegExp(param1451.pattern).test(String(param1448));
        } catch (local1453) {
          return true;
        }
        return true;
      });
    },
    validJson: function (param1455) {
      if (param1455 && "object" === module_27.a(param1455)) return true;
      try {
        return JSON.parse(String(param1455)), true;
      } catch (local1457) {
        return false;
      }
    },
    fieldValidationIssue: function (param1459, param1460) {
      var local1461,
        local1462 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : param1459,
        local1463 = param1460 && "object" === module_27.a(param1460) ? param1460 : {},
        local1464 = module_22.a(param1459 || []);
      try {
        for (local1464.s(); !(local1461 = local1464.n()).done;) {
          var local1465 = local1461.value;
          if (local1465 && !local1465.hide && this.isFieldVisibleForConfiguration(local1465, local1463, local1462)) {
            var local1466 = local1463[local1465.name],
              local1467 = null == local1466 || "" === local1466 || Array.isArray(local1466) && !local1466.length;
            if (this.fieldIsRequired(local1465) && local1467) return {
              kind: "required",
              field: local1465
            };
            if (!local1467 && !this.fieldRulesValid(local1465, local1466)) return {
              kind: "invalid",
              field: local1465
            };
            if (!local1467) {
              var local1468 = local1465.component && local1465.component.type,
                local1469 = Array.isArray(local1465.fields) ? local1465.fields : [];
              if (local1469.length && local1466 && "object" === module_27.a(local1466) && !Array.isArray(local1466)) {
                var local1470 = this.fieldValidationIssue(local1469, local1466, local1462);
                if (local1470) return local1470;
              }
              var local1471 = "switchNode" === local1468 ? [{
                name: "case",
                label: "Case",
                labelCn: "条件",
                required: true
              }, {
                name: "then",
                label: "Relation",
                labelCn: "输出关系",
                required: true
              }] : "table" === local1468 ? Array.isArray(local1465.component.options) && local1465.component.options.length ? local1465.component.options : local1469 : [];
              if (local1471.length && Array.isArray(local1466)) {
                var local1472,
                  local1473 = module_22.a(local1466);
                try {
                  for (local1473.s(); !(local1472 = local1473.n()).done;) {
                    var local1474 = local1472.value,
                      local1475 = this.fieldValidationIssue(local1471, local1474 || {}, local1462);
                    if (local1475) return local1475;
                  }
                } catch (local1493) {
                  local1473.e(local1493);
                } finally {
                  local1473.f();
                }
              }
            }
          }
        }
      } catch (local1495) {
        local1464.e(local1495);
      } finally {
        local1464.f();
      }
      return null;
    },
    toolValidationIssue: function (param1497, param1498) {
      var vm1499 = this,
        local1500 = (param1497.fields || []).find(function (param1515) {
          return param1515 && param1515.component && ["tools", "subAgents"].includes(param1515.component.type);
        }),
        local1501 = local1500 && param1498 && param1498[local1500.name];
      if (!local1500 || !Array.isArray(local1501)) return null;
      var local1502,
        local1503 = module_22.a(local1501);
      try {
        var local1504,
          handler1505 = function () {
            var local1517 = local1502.value;
            if (!local1517 || !String(local1517.name || "").trim()) return {
              v: {
                kind: "required",
                field: local1500
              }
            };
            if ("rulechain" === local1517.type && !local1517.targetId) return {
              v: {
                kind: "required",
                field: local1500
              }
            };
            if ("builtin" !== local1517.type && local1517.parameters) try {
              JSON.parse(local1517.parameters);
            } catch (local1523) {
              return {
                v: {
                  kind: "invalid",
                  field: local1500
                }
              };
            }
            if ("builtin" === local1517.type) {
              var local1518 = (param1497.toolOptions || []).find(function (param1525) {
                  return String(param1525.type || param1525.name || "") === String(local1517.name);
                }),
                local1519 = local1518 && vm1499.fieldValidationIssue(local1518.fields || [], local1517.config || {}, local1518.fields || []);
              if (local1519) return {
                v: local1519
              };
            }
          };
        for (local1503.s(); !(local1502 = local1503.n()).done;) if (local1504 = handler1505()) return local1504.v;
      } catch (local1527) {
        local1503.e(local1527);
      } finally {
        local1503.f();
      }
      return null;
    },
    isFieldVisible: function (param1529) {
      return this.isFieldVisibleForConfiguration(param1529, this.nodeForm.configuration || {});
    },
    isFieldVisibleForConfiguration: function (param1531, param1532) {
      var local1533 = ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.nodeForm.fields || []) || []).find(function (param1545) {
          return param1545 && "primary" === param1545.ref;
        }),
        local1534 = local1533 && (param1532 || {})[local1533.name],
        local1535 = Boolean(local1533 && local1534 && String(local1534).startsWith("ref://"));
      if (param1531 && param1531.showWhenRef && !local1535) return false;
      if (local1535 && param1531 && ["primary", "shared"].includes(param1531.ref)) return false;
      var local1536 = param1531 && param1531.dependsOn;
      if (!local1536) return true;
      var local1537 = (param1532 || {})[local1536.field];
      return !(local1536.notEmpty && (null == local1537 || "" === local1537 || Array.isArray(local1537) && !local1537.length)) && !(local1536.empty && null != local1537 && "" !== local1537 && (!Array.isArray(local1537) || local1537.length)) && (!Object.prototype.hasOwnProperty.call(local1536, "eq") || local1537 === local1536.eq) && (!Object.prototype.hasOwnProperty.call(local1536, "ne") || local1537 !== local1536.ne);
    },
    isPrimaryRefField: function (param1547) {
      return Boolean(param1547 && this.nodePrimaryRefField && param1547.name === this.nodePrimaryRefField.name);
    },
    fieldText: function (param1549, param1550) {
      var local1551 = "label" === param1550 ? param1549.labelCn : param1549.descCn;
      if (local1551) {
        var local1552 = ("label" === param1550 ? param1549.label : param1549.desc) || module_32.a("US", this.nodeForm.type, param1549, param1550);
        return module_32.b(this.$i18n.locale, local1551, local1552);
      }
      var local1553 = module_32.a(this.$i18n.locale, this.nodeForm.type, param1549, param1550);
      if (local1553) return local1553;
      var local1554 = "FlowManager.componentFields.".concat(String(this.nodeForm.type || "").replace(/\//g, "_"), ".").concat(param1549.name, ".").concat(param1550),
        local1555 = this.$t(local1554);
      if (local1555 !== local1554) return local1555;
      var local1556 = "label" === param1550 ? param1549.label || param1549.name : param1549.desc || "",
        local1557 = String(local1556).replace(/<[^>]+>/g, "").trim();
      return "HK" === this.$i18n.locale ? module_32.b("HK", local1557, local1557) : local1557;
    },
    fieldNodeOptions: function (param1567) {
      var vm1568 = this,
        local1569 = this.flowNodeOptions,
        local1570 = local1569.filter(function (param1579) {
          var local1580 = vm1568.graph && vm1568.graph.getCellById(param1579.value);
          return local1580 && "ec" === (local1580.getData() || {}).componentKind;
        }),
        local1571 = param1567 && param1567.refCanvasEndpoints;
      if (param1567 && "primary" === param1567.ref) {
        if (Array.isArray(param1567.component && param1567.component.options) && param1567.component.options.length) return param1567.component.options;
        if (!Array.isArray(local1571) || !local1571.length || !this.graph) return [];
      } else {
        if (!Array.isArray(local1571) || !local1571.length || !this.graph) return local1569;
      }
      var instance1572 = new Set(local1571);
      return local1570.filter(function (param1583) {
        var local1584 = vm1568.graph.getCellById(param1583.value);
        return local1584 && instance1572.has((local1584.getData() || {}).type);
      });
    },
    fieldOptionText: function (param1587, param1588) {
      var local1589 = param1587 && null != param1587.value ? String(param1587.value) : "",
        local1590 = param1587 && null != param1587.label ? String(param1587.label) : local1589,
        record1591 = {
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
        local1592 = param1588 && record1591[param1588.name] && record1591[param1588.name][local1589];
      if (local1592) return module_32.b(this.$i18n.locale, local1592[0], local1592[1]);
      if ("US" === this.$i18n.locale && /[\u3400-\u9fff]/.test(local1590)) {
        var record1593 = {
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
        return param1588 && record1593[param1588.name] && record1593[param1588.name][local1589] || {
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
        }[local1589] || local1589 || local1590;
      }
      return "HK" === this.$i18n.locale ? module_32.b("HK", local1590, local1590) : local1590;
    },
    relationText: function (param1601) {
      var local1602 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
        local1603 = local1602 ? this.graph && this.graph.getCellById(local1602) : this.selectedEdge && this.graph && this.graph.getCellById(this.selectedEdge.getSourceCellId()),
        local1604 = local1603 && (local1603.getData() || {});
      if (local1604 && "ec" === local1604.componentKind) {
        var local1605 = (local1604.routers || []).find(function (param1615) {
          return param1615 && param1615.id === param1601;
        });
        return this.endpointRouterLabel(local1605, local1604.type);
      }
      var local1606 = local1604 && local1604.relationTypeLabels,
        local1607 = local1606 && local1606[param1601] ? local1606[param1601] : {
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
        }[param1601] || param1601;
      return module_32.b(this.$i18n.locale, local1607, param1601);
    },
    setNodeField: function (param1617, param1618) {
      if (this.$set(this.nodeForm.configuration, param1617, param1618), "provider" === param1617 && param1618 && "custom" !== param1618) {
        var local1619 = (("ai/localIntent" === this.nodeForm.type ? this.nodeForm.aiEmbeddingProviders : this.nodeForm.aiProviders) || []).find(function (param1625) {
          return param1625.id === param1618;
        });
        if (local1619) {
          local1619.url && this.$set(this.nodeForm.configuration, "url", local1619.url);
          var local1620 = (Array.isArray(local1619.models) ? local1619.models : []).map(function (param1627) {
            return param1627 && null != param1627.value ? param1627.value : param1627;
          }).filter(Boolean);
          local1619.defaultModel ? this.$set(this.nodeForm.configuration, "model", local1619.defaultModel) : local1620.includes(this.nodeForm.configuration.model) || this.$set(this.nodeForm.configuration, "model", local1620[0] || "");
        }
      }
      "provider" === param1617 && this.syncProviderModelOptions(param1618);
      this.applyNodeForm();
    },
    setNodeRefMode: function (param1629) {
      var local1630 = this.nodePrimaryRefField;
      local1630 && "custom" === param1629 && (this.$set(this.nodeForm.configuration, local1630.name, ""), this.applyNodeForm());
    },
    setSharedRef: function (param1633) {
      var local1634 = this.nodePrimaryRefField;
      local1634 && (this.$set(this.nodeForm.configuration, local1634.name, param1633 ? "ref://".concat(param1633) : ""), this.applyNodeForm());
    },
    syncProviderModelOptions: function (param1637) {
      if (param1637 && "custom" !== param1637) {
        var local1638 = (("ai/localIntent" === this.nodeForm.type ? this.nodeForm.aiEmbeddingProviders : this.nodeForm.aiProviders) || []).find(function (param1645) {
            return param1645.id === param1637;
          }),
          local1639 = (this.nodeForm.fields || []).findIndex(function (param1647) {
            return "model" === param1647.name;
          });
        if (local1638 && !(local1639 < 0)) {
          var local1640 = this.nodeForm.fields[local1639];
          this.$set(this.nodeForm.fields, local1639, module_23.a(module_23.a({}, local1640), {}, {
            component: module_23.a(module_23.a({}, local1640.component || {}), {}, {
              type: "select",
              options: local1638.models || []
            })
          }));
        }
      }
    },
    setEndpointRouterField: function (param1649, param1650) {
      var local1651 = Array.isArray(this.nodeForm.routers) ? JSON.parse(JSON.stringify(this.nodeForm.routers)) : [],
        local1652 = local1651[0] || {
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
      "path" === param1649 ? (local1652.from = local1652.from || {
        configuration: {},
        processors: []
      }, local1652.from.path = param1650) : local1652[param1649] = param1650;
      local1651[0] = local1652;
      this.$set(this.nodeForm, "routers", local1651);
      this.applyNodeForm();
    },
    setEndpointRouteProperty: function (param1657, param1658) {
      var local1659 = Array.isArray(this.nodeForm.routers) ? JSON.parse(JSON.stringify(this.nodeForm.routers)) : [],
        local1660 = local1659[0] || {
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
      local1660.params = Array.isArray(local1660.params) ? local1660.params : [];
      local1660.from = local1660.from || {
        path: "",
        configuration: {},
        processors: []
      };
      local1660.to = local1660.to || {
        path: "",
        configuration: {},
        processors: []
      };
      local1660.from.configuration = local1660.from.configuration || {};
      local1660.to.configuration = local1660.to.configuration || {};
      "method" === param1657 ? local1660.params[0] = param1658 : "fromProcessors" === param1657 ? local1660.from.processors = Array.isArray(param1658) ? param1658 : [] : "toProcessors" === param1657 ? local1660.to.processors = Array.isArray(param1658) ? param1658 : [] : "wait" === param1657 ? local1660.to.wait = Boolean(param1658) : "scheduleMessage" === param1657 ? local1660.params[0] = param1658 : "scheduleType" === param1657 ? local1660.params[1] = param1658 : "mcpDescription" === param1657 ? local1660.params[0] = param1658 : "mcpInputSchema" === param1657 && (local1660.params[1] = param1658);
      local1659[0] = local1660;
      this.$set(this.nodeForm, "routers", local1659);
      this.applyNodeForm();
    },
    endpointProcessorOptions: function (param1665) {
      var local1666 = this.nodeForm.routerForm && this.nodeForm.routerForm.options && this.nodeForm.routerForm.options[param1665];
      return Array.isArray(local1666) ? local1666 : [];
    },
    endpointRouterShowProcessors: function (param1669) {
      if (!this.nodeForm.routerForm) return false;
      var local1670 = this.nodeForm.routerForm["from" === param1669 ? "from" : "to"] && this.nodeForm.routerForm["from" === param1669 ? "from" : "to"].processors;
      return !local1670 || true !== local1670.hide;
    },
    blankEndpointRouter: function () {
      var local1673 = this.nodeForm.type,
        local1674 = "endpoint/http" === local1673 ? ["POST"] : "endpoint/schedule" === local1673 ? ["", ""] : [],
        record1675 = {
          id: "router-".concat(this.selectedNode && this.selectedNode.id, "-").concat(Date.now()),
          params: local1674,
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
      return this.nodeForm.routerForm && this.nodeForm.routerForm.hide && (record1675.from.path = "*"), record1675;
    },
    addEndpointRouter: function () {
      this.endpointRouterForm = this.blankEndpointRouter();
      this.endpointRouterEditing = false;
      this.endpointRouterIndex = -1;
      this.endpointRouterVisible = true;
    },
    editEndpointRouter: function (param1679) {
      if (this.endpointRouterForm = JSON.parse(JSON.stringify(param1679 || this.blankEndpointRouter())), this.endpointRouterForm.params = Array.isArray(this.endpointRouterForm.params) ? this.endpointRouterForm.params : [], "endpoint/mcpServer" === this.nodeForm.type) {
        var local1680 = this.endpointRouterForm.from || {},
          local1681 = local1680.configuration || {};
        this.endpointRouterForm.params = [this.endpointRouterForm.params[0] || local1680.desc || local1681.description || "", this.endpointRouterForm.params[1] || local1680.inputSchema || ""];
        delete local1680.desc;
        delete local1680.inputSchema;
        this.endpointRouterForm.from = local1680;
      }
      this.endpointRouterForm.from = module_23.a(module_23.a({}, this.endpointRouterForm.from || {}), {}, {
        processors: Array.isArray(this.endpointRouterForm.from && this.endpointRouterForm.from.processors) ? this.endpointRouterForm.from.processors : []
      });
      this.endpointRouterForm.to = module_23.a(module_23.a({}, this.endpointRouterForm.to || {}), {}, {
        processors: Array.isArray(this.endpointRouterForm.to && this.endpointRouterForm.to.processors) ? this.endpointRouterForm.to.processors : []
      });
      this.endpointRouterIndex = (this.nodeForm.routers || []).findIndex(function (param1685) {
        return param1685 && param1685.id === param1679.id;
      });
      this.endpointRouterEditing = true;
      this.endpointRouterVisible = true;
    },
    removeEndpointRouter: function (param1687) {
      var vm1688 = this;
      param1687 && this.selectedNode && this.graph && this.graph.getEdges().filter(function (param1693) {
        return param1693.getSourceCellId() === vm1688.selectedNode.id && (param1693.getData() || {}).routerId === param1687.id;
      }).forEach(function (param1695) {
        return vm1688.graph.removeEdge(param1695);
      });
      var local1689 = (this.nodeForm.routers || []).filter(function (param1697) {
        return !param1687 || param1697.id !== param1687.id;
      });
      this.$set(this.nodeForm, "routers", local1689);
      this.applyNodeForm();
      this.endpointRouterIndex >= local1689.length && (this.endpointRouterIndex = -1);
    },
    saveEndpointRouter: function () {
      var local1699 = JSON.parse(JSON.stringify(this.endpointRouterForm || this.blankEndpointRouter()));
      if (local1699.from = local1699.from || {
        path: "",
        configuration: {},
        processors: []
      }, local1699.to = local1699.to || {
        path: "",
        configuration: {},
        processors: []
      }, local1699.params = Array.isArray(local1699.params) ? local1699.params : [], delete local1699.from.desc, delete local1699.from.inputSchema, local1699.id || (local1699.id = "router-".concat(this.selectedNode && this.selectedNode.id, "-").concat(Date.now())), !(local1699.from.path || this.nodeForm.routerForm && this.nodeForm.routerForm.hide)) return this.$message.error(this.$t("FlowManager.requiredField", {
        node: this.nodeForm.name,
        field: this.endpointRoutePathLabel
      }));
      if (["endpoint/schedule", "endpoint/mcpServer"].includes(this.nodeForm.type) && local1699.params.length < 2 && (local1699.params = [].concat(module_26.a(local1699.params), module_26.a(Array(2 - local1699.params.length).fill("")))), "endpoint/mcpServer" === this.nodeForm.type && !String(local1699.params[0] || "").trim()) return this.$message.error(this.$t("FlowManager.requiredField", {
        node: this.nodeForm.name,
        field: this.$t("FlowManager.endpointMcpDescription")
      }));
      "endpoint/http" !== this.nodeForm.type || local1699.params.length || (local1699.params = ["POST"]);
      var local1700 = (this.nodeForm.routers || []).map(function (param1705) {
        return JSON.parse(JSON.stringify(param1705));
      });
      if (this.endpointRouterEditing && this.endpointRouterIndex >= 0 ? local1700.splice(this.endpointRouterIndex, 1, local1699) : local1700.push(local1699), "endpoint/mcpServer" === this.nodeForm.type) {
        var local1701 = local1700.map(function (param1707) {
          return param1707 && param1707.from && param1707.from.path;
        }).filter(Boolean);
        if (new Set(local1701).size !== local1701.length) return this.$message.error(this.$t("FlowManager.duplicateRoute"));
      }
      this.$set(this.nodeForm, "routers", local1700);
      this.applyNodeForm();
      this.endpointRouterVisible = false;
    },
    validateRequiredFields: function () {
      var local1709,
        vm1710 = this,
        local1711 = this.graph ? this.graph.getNodes() : [],
        local1712 = module_22.a(local1711);
      try {
        var local1713,
          handler1714 = function () {
            var local1721 = local1709.value,
              local1722 = local1721.getData() || {},
              local1723 = local1722.configuration || {},
              local1724 = vm1710.isMultiDataPointType(local1722.type),
              local1725 = "ism/deviceStatusInput" === local1722.type;
            if ((local1724 || ["ism/deviceOutput", "ism/writeAndConfirm", "ism/derivedDataOutput", "ism/alarmAction"].includes(local1722.type)) && (!local1723.deviceUuid || (local1724 ? !(Array.isArray(local1723.dataUuids) && local1723.dataUuids.length) : !local1723.dataUuid)) || local1725 && !local1723.deviceUuid) return vm1710.selectNode(local1721), vm1710.$message.error(vm1710.$t(local1725 ? "FlowManager.nodeDeviceRequired" : "FlowManager.nodeDataPointRequired", {
              node: local1722.name || local1722.type
            })), vm1710.$nextTick(function () {
              return vm1710.openDevicePointSelector();
            }), {
              v: false
            };
            if ("ec" === local1722.componentKind && local1722.routerForm && !local1722.routerForm.hide) {
              var local1726 = Array.isArray(local1722.routers) ? local1722.routers : [],
                local1727 = local1722.routerForm.from && local1722.routerForm.from.path,
                local1728 = local1722.routerForm.params,
                local1729 = local1722.routerForm.from && local1722.routerForm.from.desc,
                local1730 = local1722.routerForm.from && local1722.routerForm.from.inputSchema,
                local1731 = local1726.length ? null : local1727 || local1728 || {
                  name: "path",
                  label: "Path",
                  required: true
                };
              if (local1726.some(function (param1747) {
                var local1748 = param1747 && param1747.from && param1747.from.path;
                return local1727 && vm1710.fieldIsRequired(local1727) && !local1748 ? (local1731 = local1727, true) : !local1728 || !vm1710.fieldIsRequired(local1728) || "endpoint/schedule" !== local1722.type || Array.isArray(param1747 && param1747.params) && param1747.params[0] ? !(!local1729 || !vm1710.fieldIsRequired(local1729) || "endpoint/mcpServer" !== local1722.type || param1747 && String(Array.isArray(param1747.params) && param1747.params[0] || param1747.from && param1747.from.desc || "").trim()) && (local1731 = module_23.a(module_23.a({}, local1729), {}, {
                  name: "desc"
                }), true) : (local1731 = local1728, true);
              }), local1731) return vm1710.selectNode(local1721), vm1710.$message.error(vm1710.$t("FlowManager.requiredField", {
                node: local1722.name || local1722.type,
                field: vm1710.fieldText(local1731, "label")
              })), {
                v: false
              };
              if ("endpoint/mcpServer" === local1722.type && local1730) {
                if (local1726.find(function (param1751) {
                  return param1751 && (Array.isArray(param1751.params) && param1751.params[1] || param1751.from && param1751.from.inputSchema) && !vm1710.validJson(Array.isArray(param1751.params) && param1751.params[1] || param1751.from && param1751.from.inputSchema);
                })) return vm1710.selectNode(local1721), vm1710.$message.error(vm1710.$t("FlowManager.invalidField", {
                  node: local1722.name || local1722.type,
                  field: vm1710.fieldText(module_23.a(module_23.a({}, local1730), {}, {
                    name: "inputSchema"
                  }), "label")
                })), {
                  v: false
                };
              }
              if (local1722.routerForm.from && local1722.routerForm.from.path && local1722.routerForm.from.path.unique) {
                var local1732 = local1726.map(function (param1753) {
                  return param1753 && param1753.from && param1753.from.path;
                }).filter(Boolean);
                if (new Set(local1732).size !== local1732.length) return vm1710.selectNode(local1721), vm1710.$message.error(vm1710.$t("FlowManager.duplicateRoute")), {
                  v: false
                };
              }
            }
            var local1733 = vm1710.fieldValidationIssue(local1722.fields || [], local1723) || vm1710.toolValidationIssue(local1722, local1723);
            return local1733 && "required" === local1733.kind ? (vm1710.selectNode(local1721), vm1710.$message.error(vm1710.$t("FlowManager.requiredField", {
              node: local1722.name || local1722.type,
              field: vm1710.fieldText(local1733.field, "label")
            })), {
              v: false
            }) : local1733 && "invalid" === local1733.kind ? (vm1710.selectNode(local1721), vm1710.$message.error(vm1710.$t("FlowManager.invalidField", {
              node: local1722.name || local1722.type,
              field: vm1710.fieldText(local1733.field, "label")
            })), {
              v: false
            }) : void 0;
          };
        for (local1712.s(); !(local1709 = local1712.n()).done;) if (local1713 = handler1714()) return local1713.v;
      } catch (local1755) {
        local1712.e(local1755);
      } finally {
        local1712.f();
      }
      return true;
    },
    categoryLabel: function (param1757) {
      var local1758 = "FlowManager.categories.".concat(param1757),
        local1759 = this.$t(local1758);
      return local1759 === local1758 ? param1757 : local1759;
    },
    categoryIcon: function (param1763) {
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
      }[param1763] || "appstore";
    },
    categoryClass: function (param1765) {
      return "category-".concat(String(param1765 || "other").replace(/[^a-z0-9_-]/gi, "-"));
    },
    nodeColor: function (param1767, param1768) {
      return ["ism/deviceInput", "ism/realtimeAlarm", "ism/deviceStatusInput", "ism/staleDetector"].includes(param1768) ? {
        fill: "#eef8f7",
        stroke: "#0f9d8c"
      } : ["ism/historyData", "ism/historyAlarm", "ism/historyStats", "ism/changeFilter", "ism/dataQuality"].includes(param1768) ? {
        fill: "#fff8e8",
        stroke: "#c58b18"
      } : ["ism/dataAggregate", "ism/windowAggregate"].includes(param1768) ? {
        fill: "#eef7f3",
        stroke: "#3c8975"
      } : ["ism/deviceOutput", "ism/deviceBatchOutput", "ism/derivedDataOutput", "ism/writeAndConfirm", "ism/alarmAction"].includes(param1768) ? {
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
      }[param1767] || {
        fill: "#f7f9fa",
        stroke: "#6f8190"
      };
    },
    defaultFieldValue: function (param1771) {
      return "bool" !== param1771.type && (this.isNumberField(param1771) ? 0 : this.isComplexField(param1771) ? param1771.type && param1771.type.startsWith("map") ? {} : [] : "");
    },
    hasOfficialDefault: function (param1773) {
      return Boolean(param1773) || param1773 === 0;
    },
    cloneFieldValue: function (param1775) {
      if (null == param1775) return param1775;
      if ("object" !== module_27.a(param1775)) return param1775;
      try {
        return JSON.parse(JSON.stringify(param1775));
      } catch (local1777) {
        return param1775;
      }
    },
    isNumberField: function (param1779) {
      return /^(u?int|float)/.test(param1779.type || "");
    },
    isComplexField: function (param1781) {
      return /^(\[|map|struct)/.test(param1781.type || "") || param1781.fields && param1781.fields.length;
    },
    isCodeField: function (param1783) {
      return param1783.component && "codeEditor" === param1783.component.type;
    },
    complexFieldValue: function (param1785) {
      var local1786 = this.nodeForm.configuration[param1785.name];
      try {
        return JSON.stringify(local1786, null, 2);
      } catch (local1789) {
        return String(null == local1786 ? "" : local1786);
      }
    },
    setComplexField: function (param1791, param1792) {
      try {
        this.$set(this.nodeForm.configuration, param1791.name, JSON.parse(param1792));
        this.applyNodeForm();
      } catch (local1795) {
        return;
      }
    },
    updateEdgeLabel: function (param1797, param1798) {
      var local1799 = this.graph && this.graph.getCellById(param1797.getSourceCellId()),
        local1800 = local1799 && (local1799.getData() || {}),
        local1801 = local1800 && local1800.relationTypeLabels || {},
        local1802 = local1800 && "ec" === local1800.componentKind && (local1800.routers || []).find(function (param1811) {
          return param1811 && param1811.id === param1798;
        }),
        local1803 = local1802 ? this.endpointRouterLabel(local1802, local1800.type) : module_32.b(this.$i18n.locale, local1801[param1798] || {
          Success: "成功",
          Pending: "等待",
          Failure: "失败",
          Default: "默认",
          Filtered: "过滤",
          True: "真",
          False: "假",
          window_event: "窗口事件",
          stream_event: "流事件"
        }[param1798] || param1798, param1798);
      param1797.setData(module_23.a(module_23.a({}, param1797.getData()), {}, {
        relation: param1798
      }));
      param1797.setLabels([{
        attrs: {
          label: {
            text: local1803,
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
    endpointRouterLabel: function (param1813, param1814) {
      if (!param1813) return "";
      if ("endpoint/mcpServer" === param1814) return param1813.from && param1813.from.path || param1813.id || "";
      var local1815 = Array.isArray(param1813.params) ? param1813.params.join(" ") : "",
        local1816 = param1813.from && param1813.from.path || "";
      return "".concat(local1815).concat(local1815 && local1816 ? " " : "").concat(local1816).trim() || param1813.id || "";
    },
    ensureEndpointEdgeRouter: function (param1821) {
      var vm1822 = this,
        local1823 = this.graph && this.graph.getCellById(param1821.getSourceCellId());
      if (local1823) {
        var local1824 = local1823.getData() || {},
          local1825 = Array.isArray(local1824.routers) ? JSON.parse(JSON.stringify(local1824.routers)) : [],
          local1826 = param1821.getTargetCellId(),
          local1827 = local1825.find(function (param1837) {
            return param1837 && param1837.to && vm1822.endpointPathTargets(param1837.to.path, local1826);
          });
        if (!local1827) {
          var instance1828 = new Set(this.graph.getEdges().filter(function (param1839) {
            return param1839 !== param1821 && param1839.getSourceCellId() === local1823.id;
          }).map(function (param1841) {
            return (param1841.getData() || {}).routerId;
          }).filter(Boolean));
          local1827 = local1825.find(function (param1843) {
            return param1843 && param1843.id && !instance1828.has(param1843.id) && !(param1843.to && param1843.to.path);
          });
        }
        if (!local1827) {
          local1827 = {
            id: "router-".concat(local1823.id, "-").concat(local1825.length + 1),
            params: [],
            from: {
              path: local1824.routerForm && local1824.routerForm.hide ? "*" : "",
              configuration: {},
              processors: []
            },
            to: {
              path: "node:".concat(local1826),
              configuration: {},
              processors: []
            }
          };
          local1825.push(local1827);
        }
        param1821.setData(module_23.a(module_23.a({}, param1821.getData() || {}), {}, {
          relation: local1827.id,
          routerId: local1827.id
        }));
        local1823.setData(module_23.a(module_23.a({}, local1824), {}, {
          routers: local1825
        }));
        this.selectedNode && this.selectedNode.id === local1823.id && this.$set(this.nodeForm, "routers", JSON.parse(JSON.stringify(local1825)));
        this.updateEdgeLabel(param1821, local1827.id);
      }
    },
    endpointPathTargets: function (param1845, param1846) {
      var local1847 = String(param1845 || "");
      return local1847 === "node:".concat(param1846) || local1847.endsWith(":".concat(param1846));
    },
    setEdgeRelation: function (param1851) {
      if (this.selectedEdge) {
        var local1852 = this.graph && this.graph.getCellById(this.selectedEdge.getSourceCellId()),
          local1853 = local1852 && (local1852.getData() || {});
        if (local1853 && "ec" === local1853.componentKind) {
          (local1853.routers || []).find(function (param1857) {
            return param1857 && param1857.id === param1851;
          });
          this.selectedEdge.setData(module_23.a(module_23.a({}, this.selectedEdge.getData()), {}, {
            relation: param1851,
            routerId: param1851
          }));
          this.updateEdgeLabel(this.selectedEdge, param1851);
        } else this.updateEdgeLabel(this.selectedEdge, param1851);
      }
    },
    deleteSelectedEdge: function () {
      var local1859 = this.getGraphSelectedCell("edge") || this.selectedEdge;
      local1859 && this.graph && this.graph.getCellById(local1859.id) && (this.graph.removeEdge(local1859), this.clearGraphSelection());
    },
    formatDateTime: function (param1861) {
      if (!param1861) return "-";
      var instance1862 = new Date(param1861);
      if (Number.isNaN(instance1862.getTime())) return String(param1861);
      var handler1863 = function (param1867) {
        return String(param1867).padStart(2, "0");
      };
      return "".concat(instance1862.getFullYear(), "-").concat(handler1863(instance1862.getMonth() + 1), "-").concat(handler1863(instance1862.getDate()), " ").concat(handler1863(instance1862.getHours()), ":").concat(handler1863(instance1862.getMinutes()), ":").concat(handler1863(instance1862.getSeconds()));
    }
  }
};</script>
<style src="@/styles/chunks/chunk-21f27fea.css"></style>
<style src="@/styles/chunks/chunk-2efa0fff.css"></style>
