<template>
<a-card>
  <a-spin :spinning="loading">
    <div class="gb-device-header">
      <div>
        <div class="gb-device-title">
          {{ $t("SystemParams.GB28181Server.DeviceManagerTitle") }}</div>
          <div class="gb-device-desc">
            {{ $t("SystemParams.GB28181Server.DeviceManagerDesc") }}</div>
          </div>
          <div class="gb-device-tools">
            <a-input size="small" allow-clear="" :placeholder="deviceSearchPlaceholder" v-model="deviceKeyword" style="width: 220px" @change="onDeviceKeywordChange">
            </a-input>
            <span class="gb-device-auto">
              <a-switch :checked="autoRefresh" size="small" @change="onAutoRefreshChange">
              </a-switch>
              {{ " "+$t("SystemParams.GB28181Server.AutoRefresh")+" " }}</span>
              <a-button size="small" icon="reload" @click="(event435) => (loadStatus(true))">
                {{ $t("SystemParams.GB28181Server.Refresh") }}</a-button>
                <a-button size="small" icon="alert" @click="openEventCenter">
                  {{ $t("SystemParams.GB28181Server.EventCenter") }}</a-button>
                </div>
              </div>
              <a-row gutter="12" class="gb-device-summary">
                <a-col xs="24" sm="12" lg="6">
                  <div class="gb-metric">
                    <div class="gb-metric-label">
                      {{ $t("SystemParams.GB28181Server.Status") }}</div>
                      <div class="gb-metric-value">
                        <a-tag :color="status.running?&quot;green&quot;:&quot;red&quot;">
                          {{ " "+(status.running?$t("SystemParams.GB28181Server.Running"):$t("SystemParams.GB28181Server.Stopped"))+" " }}
                        </a-tag>
                        <template v-if="!status.running&&status.lastError">
                          <div style="color: #f5222d; font-size: 12px; margin-top: 4px">
                            {{ " "+$t("SystemParams.GB28181Server.StartError")+": "+status.lastError+" " }}
                          </div>
                        </template>
                        <template v-else>
                        </template>
                      </div>
                    </div>
                  </a-col>
                  <a-col xs="24" sm="12" lg="6">
                    <div class="gb-metric">
                      <div class="gb-metric-label">
                        {{ $t("SystemParams.GB28181Server.OnlineDevices") }}</div>
                        <div class="gb-metric-value">
                          {{ (status.onlineDevices||0)+" / "+(status.totalDevices||devices.length) }}
                        </div>
                      </div>
                    </a-col>
                    <a-col xs="24" sm="12" lg="6">
                      <div class="gb-metric">
                        <div class="gb-metric-label">
                          {{ $t("SystemParams.GB28181Server.TotalDevices") }}</div>
                          <div class="gb-metric-value">
                            {{ status.totalDevices||devices.length }}</div>
                          </div>
                        </a-col>
                        <a-col xs="24" sm="12" lg="6">
                          <div class="gb-metric">
                            <div class="gb-metric-label">
                              {{ $t("SystemParams.GB28181Server.TotalChannels") }}</div>
                              <div class="gb-metric-value">
                                {{ status.allChannels||channels.length }}</div>
                              </div>
                            </a-col>
                          </a-row>
                          <div class="gb-probe">
                            {{ " "+$t("SystemParams.GB28181Server.HealthSummary")+": "+(health.sipAddr||"-")+" ("+(health.sipProtocol||"-")+") · "+$t("SystemParams.GB28181Server.ActiveSessions")+": "+(health.activeSessions||0)+" · "+$t("SystemParams.GB28181Server.Streams")+": "+(health.streams||[]).length+" · "+$t("SystemParams.GB28181Server.CascadeStatus")+": "+cascadeState+" " }}
                          </div>
                          <div class="gb-split">
                            <div class="gb-split-pane gb-device-pane">
                              <div class="gb-pane-header">
                                <span class="gb-section-title">
                                  {{ $t("SystemParams.GB28181Server.GroupStatus") }}</span>
                                </div>
                                <div class="gb-device-filter">
                                  <a-input size="small" allow-clear="" :placeholder="deviceSearchPlaceholder" v-model="deviceKeyword" @change="onDeviceKeywordChange">
                                  </a-input>
                                  <a-radio-group size="small" button-style="solid" v-model="deviceStatusFilter" class="gb-device-status-filter" @change="onDeviceStatusFilterChange">
                                    <a-radio-button value="all">
                                      {{ " "+$t("SystemParams.GB28181Server.FilterAll")+" ("+devices.length+") " }}
                                    </a-radio-button>
                                    <a-radio-button value="online">
                                      {{ " "+$t("SystemParams.GB28181Server.FilterOnline")+" ("+onlineDeviceCount+") " }}
                                    </a-radio-button>
                                    <a-radio-button value="offline">
                                      {{ " "+$t("SystemParams.GB28181Server.FilterOffline")+" ("+offlineDeviceCount+") " }}
                                    </a-radio-button>
                                  </a-radio-group>
                                </div>
                                <div class="gb-device-list">
                                  <div :class="{&quot;gb-device-item-active&quot;:!selectedDeviceId}" class="gb-device-item gb-device-item-all" @click="(event441) => (selectDevice(&quot;&quot;))">
                                    <span class="gb-device-item-title">
                                      {{ $t("SystemParams.GB28181Server.AllDevices") }}</span>
                                      <span class="gb-device-item-count">
                                        {{ $t("SystemParams.GB28181Server.TotalDevices")+": "+filteredDevices.length }}
                                      </span>
                                    </div>
                                    <template v-for="event443 in pagedDevices">
                                      <div :key="event443.deviceId" :class="{&quot;gb-device-item-active&quot;:selectedDeviceId===event443.deviceId}" class="gb-device-item" @click="(event445) => (selectDevice(event443.deviceId))">
                                        <div class="gb-device-item-head">
                                          <span :class="event443.online?&quot;gb-status-dot-online&quot;:&quot;gb-status-dot-offline&quot;" class="gb-status-dot">
                                          </span>
                                          <span :title="event443.deviceId" class="gb-device-item-code">
                                            {{ event443.deviceId }}</span>
                                            <span class="gb-device-item-channels">
                                              {{ (event443.channels||0)+" "+$t("SystemParams.GB28181Server.DeviceChannels") }}
                                            </span>
                                          </div>
                                          <div class="gb-device-item-meta">
                                            <span>
                                              {{ (event443.ip||"-")+":"+(event443.port||"-") }}</span>
                                              <span>
                                                {{ (event443.transport||"-")+" · SIP "+(event443.sipVersion||"-") }}
                                              </span>
                                            </div>
                                            <div class="gb-device-item-foot">
                                              <span :title="formatTime(event443.registeredAt)">
                                                {{ formatTime(event443.registeredAt) }}</span>
                                                <span class="gb-action-links" @click="(event447) => { event447.stopPropagation(); }">
                                                  <a @click="(event449) => (editInDeviceLibrary(event443,false))">
                                                    {{ $t("SystemParams.GB28181Server.EditToDeviceLibrary") }}</a>
                                                    <a-divider type="vertical">
                                                    </a-divider>
                                                    <a-popconfirm :title="$t(&quot;SystemParams.GB28181Server.UnregisterConfirm&quot;)" @confirm="(event451) => (unregister(event443))">
                                                      <a style="color: #f5222d">
                                                        {{ $t("SystemParams.GB28181Server.Unregister") }}</a>
                                                      </a-popconfirm>
                                                    </span>
                                                  </div>
                                                </div>
                                              </template>
                                              <template v-if="pagedDevices.length">
                                              </template>
                                              <template v-else>
                                                <a-empty>
                                                </a-empty>
                                              </template>
                                            </div>
                                            <div class="gb-pane-pager">
                                              <a-pagination size="small" :current="devicePage" :page-size="devicePageSize" :total="filteredDevices.length" :show-size-changer="true" :page-size-options="[&quot;20&quot;,&quot;50&quot;,&quot;100&quot;]" :show-total="showTotal($t(&quot;SystemParams.GB28181Server.TotalDevices&quot;))" @change="onDevicePageChange" @showSizeChange="onDevicePageChange">
                                              </a-pagination>
                                            </div>
                                          </div>
                                          <div class="gb-split-pane gb-channel-pane">
                                            <div class="gb-pane-header">
                                              <span class="gb-section-title">
                                                {{ $t("SystemParams.GB28181Server.ChannelList") }}</span>
                                                <span :title="selectedDeviceId" class="gb-pane-scope">
                                                  {{ selectedDeviceId||$t("SystemParams.GB28181Server.AllDevices") }}
                                                </span>
                                              </div>
                                              <div class="gb-channel-filter">
                                                <div class="gb-channel-filter-left">
                                                  <span>
                                                    {{ $t("SystemParams.GB28181Server.TotalChannels")+": "+channelTotal }}
                                                  </span>
                                                  <template v-if="selectedDeviceId">
                                                    <a @click="(event453) => (selectDevice(&quot;&quot;))">
                                                      {{ $t("SystemParams.GB28181Server.AllDevices") }}</a>
                                                    </template>
                                                    <template v-else>
                                                    </template>
                                                  </div>
                                                  <a-input size="small" allow-clear="" :placeholder="channelSearchPlaceholder" v-model="channelKeyword" style="width: 240px" @change="onChannelKeywordChange">
                                                  </a-input>
                                                </div>
                                                <a-table :columns="channelColumns" :data-source="pagedChannels" row-key="stream" size="small" :pagination="false" :scroll="{y:360}" :customRow="channelRowProps" :rowClassName="channelRowClass" class="gb-table gb-channel-table">
                                                  <template #channelName="slotProps">
                                                    <div class="gb-channel-name-cell">
                                                      <span :title="slotProps" class="gb-channel-name-text">
                                                        {{ slotProps }}</span>
                                                        <template v-if="analysisOf(slotIndex)">
                                                          <a-tag :color="analysisTagColor(analysisOf(slotIndex))" :title="analysisTooltip(analysisOf(slotIndex))" class="gb-channel-analysis-tag">
                                                            {{ analysisTagLabel(analysisOf(slotIndex)) }}</a-tag>
                                                          </template>
                                                          <template v-else>
                                                          </template>
                                                        </div>
                                                      </template>
                                                      <template #action="slotProps">
                                                        <span class="gb-action-links">
                                                          <template v-if="isVideoChannel(slotIndex)">
                                                            <a @click="(event465) => (event465.stopPropagation(),playChannel(slotIndex))">
                                                              {{ $t("SystemParams.GB28181Server.Play") }}</a>
                                                              <a-divider type="vertical">
                                                              </a-divider>
                                                              <a @click="(event467) => (event467.stopPropagation(),copyStreamURL(slotIndex))">
                                                                {{ $t("SystemParams.GB28181Server.CopyStreamURL") }}</a>
                                                                <a-divider type="vertical">
                                                                </a-divider>
                                                                <a @click="(event469) => (event469.stopPropagation(),editInDeviceLibrary(slotIndex,true))">
                                                                  {{ $t("SystemParams.GB28181Server.EditToDeviceLibrary") }}</a>
                                                                  <a-divider type="vertical">
                                                                  </a-divider>
                                                                  <a @click="(event471) => (event471.stopPropagation(),openChannelAnalysis(slotIndex))">
                                                                    {{ $t("SystemParams.GB28181Server.ChannelAnalysis") }}</a>
                                                                  </template>
                                                                  <template v-else>
                                                                    <span>
                                                                      {{ $t("SystemParams.GB28181Server.AlarmChannel") }}</span>
                                                                    </template>
                                                                  </span>
                                                                </template>
                                                              </a-table>
                                                              <div class="gb-table-pager">
                                                                <a-pagination size="small" :current="channelPage" :page-size="channelPageSize" :total="channelTotal" :show-size-changer="true" :page-size-options="[&quot;20&quot;,&quot;50&quot;,&quot;100&quot;]" :show-total="showTotal($t(&quot;SystemParams.GB28181Server.TotalChannels&quot;))" @change="onChannelPageChange" @showSizeChange="onChannelPageChange">
                                                                </a-pagination>
                                                              </div>
                                                            </div>
                                                          </div>
                                                        </a-spin>
                                                        <a-modal :title="playerTitle" footer="" width="960" :destroyOnClose="true" v-model="playerVisible">
                                                          <div class="gb-player-toolbar">
                                                            <span>
                                                              {{ $t("SystemParams.GB28181Server.PlayProtocol") }}</span>
                                                              <a-select :value="playerProtocol" size="small" style="width: 150px" @change="onProtocolChange">
                                                              </a-select>
                                                              <template v-if="playerUrl">
                                                                <a-button size="small" icon="copy" @click="copyCurrentUrl">
                                                                  {{ " "+$t("SystemParams.GB28181Server.CopyPlayUrl")+" " }}</a-button>
                                                                </template>
                                                                <template v-else>
                                                                </template>
                                                                <span :title="playerUrl" class="gb-player-url">
                                                                  {{ playerUrl }}</span>
                                                                </div>
                                                                <div class="gb-player-stage">
                                                                  <template v-if="playerUrl&&isLivePlayerProtocol">
                                                                    <LivePlayer :key="playerUrl" :video-url="playerUrl" :video-title="playerTitle" aspect="fullscreen" fluent="" autoplay="" live="" stretch="" @error="onPlayerError" @play="onPlayerPlay">
                                                                    </LivePlayer>
                                                                  </template>
                                                                  <template v-else>
                                                                    <template v-if="playerUrl&&&quot;hls&quot;===playerProtocol">
                                                                      <GB28181HLSPlayer :key="playerUrl" :play-url="playerUrl" :video-title="playerTitle" @error="onPlayerError" @play="onPlayerPlay">
                                                                      </GB28181HLSPlayer>
                                                                    </template>
                                                                    <template v-else>
                                                                      <template v-if="playerUrl&&&quot;webrtc&quot;===playerProtocol">
                                                                        <GB28181WebRTCPlayer :key="playerUrl" :offer-url="playerUrl" :video-title="playerTitle" @error="onPlayerError" @play="onPlayerPlay">
                                                                        </GB28181WebRTCPlayer>
                                                                      </template>
                                                                      <template v-else>
                                                                      </template>
                                                                    </template>
                                                                  </template>
                                                                  <template v-if="&quot;rtmp&quot;===playerProtocol">
                                                                    <div class="gb-player-error">
                                                                      <div>
                                                                        {{ $t("SystemParams.GB28181Server.RTMPExternalTip") }}</div>
                                                                        <div class="gb-player-url-inline">
                                                                          {{ playerUrl }}</div>
                                                                        </div>
                                                                      </template>
                                                                      <template v-else>
                                                                        <template v-if="playerError">
                                                                          <div class="gb-player-error">
                                                                            <div>
                                                                              {{ playerError }}</div>
                                                                              <a-button size="small" type="primary" style="margin-top: 12px" @click="retryPlay">
                                                                                {{ " "+$t("SystemParams.GB28181Server.Retry")+" " }}</a-button>
                                                                              </div>
                                                                            </template>
                                                                            <template v-else>
                                                                            </template>
                                                                          </template>
                                                                        </div>
                                                                        <div class="gb-ptz-panel">
                                                                          <div class="gb-ptz-toolbar">
                                                                            <strong>
                                                                              {{ $t("SystemParams.GB28181Server.PTZControl") }}</strong>
                                                                              <span :title="ptzDeviceId" class="gb-ptz-target">
                                                                                {{ ptzDeviceId }}</span>
                                                                                <span>
                                                                                  {{ $t("SystemParams.GB28181Server.PTZSpeed") }}</span>
                                                                                  <a-slider min="1" max="255" v-model="ptzSpeed" style="width: 110px; display: inline-block; vertical-align: middle">
                                                                                  </a-slider>
                                                                                  <span>
                                                                                    {{ ptzSpeed }}</span>
                                                                                    <a-switch size="small" :checked="ptzPositionSubscribed" @change="onPTZSubscribeChange">
                                                                                    </a-switch>
                                                                                    <span>
                                                                                      {{ $t("SystemParams.GB28181Server.PTZSubscribe") }}</span>
                                                                                      <a-button size="small" @click="queryPTZPosition">
                                                                                        {{ $t("SystemParams.GB28181Server.PTZQuery") }}</a-button>
                                                                                      </div>
                                                                                      <div class="gb-ptz-body">
                                                                                        <div class="gb-ptz-pad">
                                                                                          <div class="gb-ptz-row">
                                                                                            <a-button size="small" @mousedown.native="(event479) => (ptzMove(5))" @mouseup.native="(event481) => (ptzStop.apply(null,arguments))" @mouseleave.native="(event483) => (ptzStop.apply(null,arguments))" @touchstart.native="(event485) => (event485.preventDefault(),ptzMove(5))" @touchend.native="(event487) => (ptzStop.apply(null,arguments))">
                                                                                              {{ $t("SystemParams.GB28181Server.PTZLeftUp") }}</a-button>
                                                                                              <a-button size="small" @mousedown.native="(event489) => (ptzMove(3))" @mouseup.native="(event491) => (ptzStop.apply(null,arguments))" @mouseleave.native="(event493) => (ptzStop.apply(null,arguments))" @touchstart.native="(event495) => (event495.preventDefault(),ptzMove(3))" @touchend.native="(event497) => (ptzStop.apply(null,arguments))">
                                                                                                {{ $t("SystemParams.GB28181Server.PTZUp") }}</a-button>
                                                                                                <a-button size="small" @mousedown.native="(event499) => (ptzMove(6))" @mouseup.native="(event501) => (ptzStop.apply(null,arguments))" @mouseleave.native="(event503) => (ptzStop.apply(null,arguments))" @touchstart.native="(event505) => (event505.preventDefault(),ptzMove(6))" @touchend.native="(event507) => (ptzStop.apply(null,arguments))">
                                                                                                  {{ $t("SystemParams.GB28181Server.PTZRightUp") }}</a-button>
                                                                                                </div>
                                                                                                <div class="gb-ptz-row">
                                                                                                  <a-button size="small" @mousedown.native="(event509) => (ptzMove(1))" @mouseup.native="(event511) => (ptzStop.apply(null,arguments))" @mouseleave.native="(event513) => (ptzStop.apply(null,arguments))" @touchstart.native="(event515) => (event515.preventDefault(),ptzMove(1))" @touchend.native="(event517) => (ptzStop.apply(null,arguments))">
                                                                                                    {{ $t("SystemParams.GB28181Server.PTZLeft") }}</a-button>
                                                                                                    <a-button size="small" type="primary" @click="ptzStop">
                                                                                                      {{ $t("SystemParams.GB28181Server.PTZStop") }}</a-button>
                                                                                                      <a-button size="small" @mousedown.native="(event519) => (ptzMove(2))" @mouseup.native="(event521) => (ptzStop.apply(null,arguments))" @mouseleave.native="(event523) => (ptzStop.apply(null,arguments))" @touchstart.native="(event525) => (event525.preventDefault(),ptzMove(2))" @touchend.native="(event527) => (ptzStop.apply(null,arguments))">
                                                                                                        {{ $t("SystemParams.GB28181Server.PTZRight") }}</a-button>
                                                                                                      </div>
                                                                                                      <div class="gb-ptz-row">
                                                                                                        <a-button size="small" @mousedown.native="(event529) => (ptzMove(7))" @mouseup.native="(event531) => (ptzStop.apply(null,arguments))" @mouseleave.native="(event533) => (ptzStop.apply(null,arguments))" @touchstart.native="(event535) => (event535.preventDefault(),ptzMove(7))" @touchend.native="(event537) => (ptzStop.apply(null,arguments))">
                                                                                                          {{ $t("SystemParams.GB28181Server.PTZLeftDown") }}</a-button>
                                                                                                          <a-button size="small" @mousedown.native="(event539) => (ptzMove(4))" @mouseup.native="(event541) => (ptzStop.apply(null,arguments))" @mouseleave.native="(event543) => (ptzStop.apply(null,arguments))" @touchstart.native="(event545) => (event545.preventDefault(),ptzMove(4))" @touchend.native="(event547) => (ptzStop.apply(null,arguments))">
                                                                                                            {{ $t("SystemParams.GB28181Server.PTZDown") }}</a-button>
                                                                                                            <a-button size="small" @mousedown.native="(event549) => (ptzMove(8))" @mouseup.native="(event551) => (ptzStop.apply(null,arguments))" @mouseleave.native="(event553) => (ptzStop.apply(null,arguments))" @touchstart.native="(event555) => (event555.preventDefault(),ptzMove(8))" @touchend.native="(event557) => (ptzStop.apply(null,arguments))">
                                                                                                              {{ $t("SystemParams.GB28181Server.PTZRightDown") }}</a-button>
                                                                                                            </div>
                                                                                                          </div>
                                                                                                          <div class="gb-ptz-zoom">
                                                                                                            <a-button size="small" @mousedown.native="(event559) => (ptzMove(9))" @mouseup.native="(event561) => (ptzStop.apply(null,arguments))" @mouseleave.native="(event563) => (ptzStop.apply(null,arguments))" @touchstart.native="(event565) => (event565.preventDefault(),ptzMove(9))" @touchend.native="(event567) => (ptzStop.apply(null,arguments))">
                                                                                                              {{ $t("SystemParams.GB28181Server.PTZZoomIn") }}</a-button>
                                                                                                              <a-button size="small" @mousedown.native="(event569) => (ptzMove(10))" @mouseup.native="(event571) => (ptzStop.apply(null,arguments))" @mouseleave.native="(event573) => (ptzStop.apply(null,arguments))" @touchstart.native="(event575) => (event575.preventDefault(),ptzMove(10))" @touchend.native="(event577) => (ptzStop.apply(null,arguments))">
                                                                                                                {{ $t("SystemParams.GB28181Server.PTZZoomOut") }}</a-button>
                                                                                                                <a-button size="small" @mousedown.native="(event579) => (ptzMove(11))" @mouseup.native="(event581) => (ptzStop.apply(null,arguments))" @mouseleave.native="(event583) => (ptzStop.apply(null,arguments))" @touchstart.native="(event585) => (event585.preventDefault(),ptzMove(11))" @touchend.native="(event587) => (ptzStop.apply(null,arguments))">
                                                                                                                  {{ $t("SystemParams.GB28181Server.PTZFocusNear") }}</a-button>
                                                                                                                  <a-button size="small" @mousedown.native="(event589) => (ptzMove(12))" @mouseup.native="(event591) => (ptzStop.apply(null,arguments))" @mouseleave.native="(event593) => (ptzStop.apply(null,arguments))" @touchstart.native="(event595) => (event595.preventDefault(),ptzMove(12))" @touchend.native="(event597) => (ptzStop.apply(null,arguments))">
                                                                                                                    {{ $t("SystemParams.GB28181Server.PTZFocusFar") }}</a-button>
                                                                                                                  </div>
                                                                                                                  <div class="gb-ptz-precise">
                                                                                                                    <div class="gb-ptz-readout">
                                                                                                                      {{ " "+$t("SystemParams.GB28181Server.PTZCurrent")+": " }}
                                                                                                                      <template v-if="ptzCurrent.panAngle||ptzCurrent.tiltAngle||ptzCurrent.zoomMultiple">
                                                                                                                        <span>
                                                                                                                          {{ " "+$t("SystemParams.GB28181Server.PTPanAngle")+" "+(ptzCurrent.panAngle||"--")+"° / "+$t("SystemParams.GB28181Server.PTTiltAngle")+" "+(ptzCurrent.tiltAngle||"--")+"° / "+$t("SystemParams.GB28181Server.PTZZoomMultiple")+" "+(ptzCurrent.zoomMultiple||"--")+" " }}
                                                                                                                        </span>
                                                                                                                      </template>
                                                                                                                      <template v-else>
                                                                                                                        <span>
                                                                                                                          --</span>
                                                                                                                        </template>
                                                                                                                      </div>
                                                                                                                      <div class="gb-ptz-inputs">
                                                                                                                        <a-input-number size="small" :placeholder="$t(&quot;SystemParams.GB28181Server.PTPanAngle&quot;)" v-model="ptzPrecise.pan" style="width: 115px">
                                                                                                                        </a-input-number>
                                                                                                                        <a-input-number size="small" :placeholder="$t(&quot;SystemParams.GB28181Server.PTTiltAngle&quot;)" v-model="ptzPrecise.tilt" style="width: 115px">
                                                                                                                        </a-input-number>
                                                                                                                        <a-input-number size="small" :placeholder="$t(&quot;SystemParams.GB28181Server.PTZZoomMultiple&quot;)" v-model="ptzPrecise.zoom" style="width: 115px">
                                                                                                                        </a-input-number>
                                                                                                                        <a-button size="small" type="primary" :loading="ptzSubmitting" @click="submitPTZPrecise">
                                                                                                                          {{ " "+$t("SystemParams.GB28181Server.PTZPreciseGo")+" " }}</a-button>
                                                                                                                        </div>
                                                                                                                      </div>
                                                                                                                    </div>
                                                                                                                  </div>
                                                                                                                  <template v-if="playerVisible&&ptzDeviceId">
                                                                                                                    <GB28181TalkPanel :device-id="ptzDeviceId" @change="onTalkChange">
                                                                                                                    </GB28181TalkPanel>
                                                                                                                  </template>
                                                                                                                  <template v-else>
                                                                                                                  </template>
                                                                                                                </a-modal>
                                                                                                                <a-modal :title="$t(&quot;SystemParams.GB28181Server.EventCenter&quot;)" width="1000" footer="" :destroyOnClose="true" v-model="eventVisible">
                                                                                                                  <div class="gb-event-toolbar">
                                                                                                                    <a-select size="small" allow-clear="" :placeholder="$t(&quot;SystemParams.GB28181Server.AllDevices&quot;)" v-model="eventDeviceId" style="width: 260px">
                                                                                                                    </a-select>
                                                                                                                    <a-select size="small" v-model="eventType" style="width: 160px">
                                                                                                                      <a-select-option value="MobilePosition">
                                                                                                                        MobilePosition</a-select-option>
                                                                                                                        <a-select-option value="Alarm">
                                                                                                                          Alarm</a-select-option>
                                                                                                                          <a-select-option value="Catalog">
                                                                                                                            Catalog</a-select-option>
                                                                                                                          </a-select>
                                                                                                                          <a-button size="small" type="primary" :disabled="!eventDeviceId||subscribeLoading" @click="subscribeEvent">
                                                                                                                            {{ " "+$t("SystemParams.GB28181Server.SubscribeEvent")+" " }}
                                                                                                                          </a-button>
                                                                                                                          <a-button size="small" icon="reload" @click="loadEventData">
                                                                                                                            {{ $t("SystemParams.GB28181Server.Refresh") }}</a-button>
                                                                                                                          </div>
                                                                                                                          <template v-if="latestPosition">
                                                                                                                            <div class="gb-latest-position">
                                                                                                                              {{ " "+$t("SystemParams.GB28181Server.LatestPosition")+": "+latestPosition.DeviceID+" / "+latestPosition.ChannelID+" — "+latestPosition.Longitude+", "+latestPosition.Latitude+" ("+formatTime(latestPosition.HappenTime)+") " }}
                                                                                                                            </div>
                                                                                                                          </template>
                                                                                                                          <template v-else>
                                                                                                                          </template>
                                                                                                                          <a-tabs size="small" v-model="eventTab">
                                                                                                                            <a-tab-pane key="alarm" :tab="$t(&quot;SystemParams.GB28181Server.AlarmChannel&quot;)">
                                                                                                                              <a-table row-key="ID" size="small" :columns="alarmEventColumns" :data-source="alarmEvents" :pagination="{pageSize:10}" :loading="eventLoading">
                                                                                                                                <template #happenTime="slotProps">
                                                                                                                                  {{ formatTime(slotProps) }}</template>
                                                                                                                                </a-table>
                                                                                                                              </a-tab-pane>
                                                                                                                              <a-tab-pane key="position" :tab="$t(&quot;SystemParams.GB28181Server.PositionReport&quot;)">
                                                                                                                                <a-table row-key="ID" size="small" :columns="positionColumns" :data-source="positionEvents" :pagination="{pageSize:10}" :loading="eventLoading">
                                                                                                                                  <template #happenTime="slotProps">
                                                                                                                                    {{ formatTime(slotProps) }}</template>
                                                                                                                                  </a-table>
                                                                                                                                </a-tab-pane>
                                                                                                                              </a-tabs>
                                                                                                                            </a-modal>
                                                                                                                            <a-modal :title="channelAnalysisTitle" width="560" :mask-closable="false" :destroyOnClose="true" v-model="channelAnalysisVisible" @cancel="closeChannelAnalysis">
                                                                                                                              <a-alert type="info" show-icon="" :message="$t(&quot;SystemParams.GB28181Server.ChannelAnalysisHint&quot;)" style="margin-bottom: 12px">
                                                                                                                              </a-alert>
                                                                                                                              <a-spin :spinning="channelAnalysisLoading">
                                                                                                                                <div class="gb-analysis-row">
                                                                                                                                  <div class="gb-analysis-label">
                                                                                                                                    {{ $t("SystemParams.GB28181Server.ChannelAnalysisModels") }}</div>
                                                                                                                                    <template v-if="channelAnalysisModels.length">
                                                                                                                                      <a-checkbox-group v-model="channelAnalysisSelected" class="gb-analysis-models">
                                                                                                                                      </a-checkbox-group>
                                                                                                                                    </template>
                                                                                                                                    <template v-else>
                                                                                                                                      <div class="gb-analysis-empty">
                                                                                                                                        {{ $t("SystemParams.GB28181Server.ChannelAnalysisNoModels") }}
                                                                                                                                      </div>
                                                                                                                                    </template>
                                                                                                                                  </div>
                                                                                                                                  <div class="gb-analysis-row">
                                                                                                                                    <div class="gb-analysis-label">
                                                                                                                                      {{ $t("SystemParams.GB28181Server.ChannelAnalysisEnabled") }}
                                                                                                                                    </div>
                                                                                                                                    <a-switch size="small" v-model="channelAnalysisEnabled">
                                                                                                                                    </a-switch>
                                                                                                                                  </div>
                                                                                                                                  <template v-if="channelAnalysisState">
                                                                                                                                    <div class="gb-analysis-state">
                                                                                                                                      <span>
                                                                                                                                        {{ $t("SystemParams.GB28181Server.ChannelAnalysisCurrent")+"：" }}
                                                                                                                                      </span>
                                                                                                                                      <a-tag :color="analysisTagColor(channelAnalysisState)" style="margin-right: 4px">
                                                                                                                                        {{ analysisTagLabel(channelAnalysisState) }}</a-tag>
                                                                                                                                        <span>
                                                                                                                                          {{ analysisModelsText(channelAnalysisState) }}</span>
                                                                                                                                        </div>
                                                                                                                                      </template>
                                                                                                                                      <template v-else>
                                                                                                                                      </template>
                                                                                                                                    </a-spin>
                                                                                                                                    <template>
                                                                                                                                      <template v-if="channelAnalysisConfigured">
                                                                                                                                        <a-popconfirm :title="$t(&quot;SystemParams.GB28181Server.ChannelAnalysisDeleteConfirm&quot;)" @confirm="deleteChannelAnalysis">
                                                                                                                                          <a-button type="danger" :loading="channelAnalysisSaving" style="float: left">
                                                                                                                                            {{ " "+$t("SystemParams.GB28181Server.ChannelAnalysisClear")+" " }}
                                                                                                                                          </a-button>
                                                                                                                                        </a-popconfirm>
                                                                                                                                      </template>
                                                                                                                                      <template v-else>
                                                                                                                                      </template>
                                                                                                                                      <a-button @click="closeChannelAnalysis">
                                                                                                                                        {{ $t("SystemParams.GB28181Server.ChannelAnalysisCancel") }}</a-button>
                                                                                                                                        <a-button type="primary" :loading="channelAnalysisSaving" @click="saveChannelAnalysis">
                                                                                                                                          {{ " "+$t("SystemParams.GB28181Server.ChannelAnalysisConfirm")+" " }}
                                                                                                                                        </a-button>
                                                                                                                                      </template>
                                                                                                                                    </a-modal>
                                                                                                                                  </a-card>
</template>

<script>import { interopDefault as __interopDefault } from "@/utils/runtime.js";
import * as module_4 from "@/utils/modules/ade3.js";
import * as module_5 from "@/constants/modules/1d40.js";
import * as module_6 from "@/constants/modules/3f2c.js";
import * as module_8 from "@/constants/modules/e9c4.js";
import * as module_9 from "@/utils/modules/2877.js";
import * as module_11 from "@/constants/modules/ba56.js";
import * as module_14 from "@/constants/modules/b384.js";
import * as module_15 from "@/constants/modules/comp_e86c.js";
import * as module_17 from "@/constants/modules/cb29c.js";
import * as __inline_fe87 from "@/constants/modules/fe87.js";
import * as __inline_b384 from "@/constants/modules/b384.js";
import * as __inline_e86c from "@/utils/modules/e86c.js";
import * as __inline_cb29c from "@/constants/modules/cb29c.js";
const local7 = __interopDefault(module_6);
const local12 = __interopDefault(module_11);
var local10 = module_9.a(module_8, function () {
    var vm61 = this,
      local62 = vm61._self._c;
    return local62("div", {
      staticClass: "gb-webrtc-player"
    }, [local62("video", {
      ref: "video",
      staticClass: "gb-webrtc-video",
      attrs: {
        autoplay: "",
        muted: "",
        playsinline: "",
        controls: ""
      },
      domProps: {
        muted: true
      }
    }), vm61.message ? local62("div", {
      staticClass: "gb-webrtc-msg"
    }, [vm61._v(vm61._s(vm61.message))]) : vm61._e()]);
  }, [], false, null, "164ba378", null).exports,
  record13 = {
    name: "GB28181HLSPlayer",
    props: {
      playUrl: {
        type: String,
        default: ""
      },
      videoTitle: {
        type: String,
        default: ""
      }
    },
    data: function () {
      return {
        hls: null,
        message: ""
      };
    },
    watch: {
      playUrl: function () {
        this.start();
      }
    },
    mounted: function () {
      this.start();
    },
    beforeDestroy: function () {
      this.stop();
    },
    methods: {
      start: function () {
        var vm65 = this;
        if (this.stop(), this.playUrl) {
          var local66 = this.$refs.video;
          if (local66) {
            if (this.message = "", local12.a.isSupported()) {
              var instance67 = new local12.a({
                enableWorker: false,
                lowLatencyMode: false,
                maxBufferLength: 10,
                liveSyncDurationCount: 3
              });
              this.hls = instance67;
              var local68 = false;
              instance67.on(local12.a.Events.ERROR, function (param73, param74) {
                if (param74 && param74.fatal) {
                  if (param74.type === local12.a.ErrorTypes.NETWORK_ERROR && !local68) return local68 = true, void instance67.startLoad();
                  if (param74.type === local12.a.ErrorTypes.MEDIA_ERROR && !local68) return local68 = true, void instance67.recoverMediaError();
                  vm65.message = param74.details || "HLS error";
                  vm65.$emit("error", param74);
                }
              });
              instance67.on(local12.a.Events.MANIFEST_PARSED, function () {
                local66.play().catch(function () {});
              });
              instance67.loadSource(this.playUrl);
              instance67.attachMedia(local66);
              local66.play().catch(function () {});
            } else local66.canPlayType("application/vnd.apple.mpegurl") ? (local66.src = this.playUrl, local66.play().catch(function () {})) : (this.message = "HLS not supported", this.$emit("error", new Error(this.message)));
          }
        }
      },
      onPlaying: function () {
        this.message = "";
        this.$refs.video && this.$emit("play", this.$refs.video.currentTime);
      },
      stop: function () {
        if (this.hls) {
          try {
            this.hls.destroy();
          } catch (local79) {}
          this.hls = null;
        }
        var local77 = this.$refs.video;
        local77 && (local77.removeAttribute("src"), local77.load());
      }
    }
  };
export default {
  name: "GB28181DeviceManager",
  components: {
    LivePlayer: local7.a,
    GB28181WebRTCPlayer: local10,
    GB28181HLSPlayer: module_14,
    GB28181TalkPanel: module_15.a
  },
  data: function () {
    return {
      loading: false,
      autoRefresh: true,
      timer: null,
      status: {
        running: false,
        onlineDevices: 0,
        totalDevices: 0,
        totalChannels: 0,
        allChannels: 0,
        channelPaged: false,
        devices: [],
        channels: [],
        health: {},
        outputs: {}
      },
      deviceKeyword: "",
      deviceStatusFilter: "all",
      channelKeyword: "",
      devicePage: 1,
      devicePageSize: 20,
      channelPage: 1,
      channelPageSize: 20,
      loadingRequest: false,
      pendingRefresh: false,
      deviceSignature: "",
      channelSignature: "",
      statusInitialized: false,
      deviceOnlineMap: {},
      channelRowCache: {},
      channelSearchTimer: null,
      visibilityHandler: null,
      selectedDeviceId: "",
      playerVisible: false,
      playerUrl: "",
      playerTitle: "",
      playerError: "",
      playerProtocol: "httpFlv",
      playerRecord: null,
      ptzDeviceId: "",
      ptzSpeed: 128,
      ptzRepeatTimer: null,
      ptzPositionSubscribed: false,
      ptzSubmitting: false,
      ptzCurrent: {
        panAngle: "",
        tiltAngle: "",
        zoomMultiple: ""
      },
      ptzPrecise: {
        pan: void 0,
        tilt: void 0,
        zoom: void 0
      },
      editingInLibrary: false,
      channelAnalysisMap: {},
      channelAnalysisModels: [],
      channelAnalysisVisible: false,
      channelAnalysisLoading: false,
      channelAnalysisSaving: false,
      channelAnalysisRequesting: false,
      channelAnalysisRecord: null,
      channelAnalysisSelected: [],
      channelAnalysisEnabled: false,
      channelAnalysisConfigured: false,
      eventVisible: false,
      eventLoading: false,
      subscribeLoading: false,
      eventTab: "alarm",
      eventDeviceId: void 0,
      eventType: "MobilePosition",
      alarmEvents: [],
      positionEvents: [],
      latestPosition: null,
      alarmEventColumns: [{
        title: this.$t("SystemParams.GB28181Server.ChannelStream"),
        dataIndex: "channelId",
        width: 170
      }, {
        title: this.$t("SystemParams.GB28181Server.AlarmPriority"),
        dataIndex: "alarmPriority",
        width: 80
      }, {
        title: this.$t("SystemParams.GB28181Server.AlarmMethod"),
        dataIndex: "alarmMethod",
        width: 90
      }, {
        title: this.$t("SystemParams.GB28181Server.AlarmDescription"),
        dataIndex: "alarmDescription"
      }, {
        title: this.$t("SystemParams.GB28181Server.PositionLongLat"),
        dataIndex: "longitude",
        width: 170,
        customRender: function (param85, param86) {
          return param86.longitude && param86.latitude ? "".concat(param86.longitude, ", ").concat(param86.latitude) : "";
        }
      }, {
        title: this.$t("SystemParams.GB28181Server.HappenTime"),
        dataIndex: "happenTime",
        width: 160,
        scopedSlots: {
          customRender: "happenTime"
        }
      }],
      positionColumns: [{
        title: this.$t("SystemParams.GB28181Server.DeviceID"),
        dataIndex: "deviceId",
        width: 170
      }, {
        title: this.$t("SystemParams.GB28181Server.ChannelStream"),
        dataIndex: "channelId",
        width: 170
      }, {
        title: this.$t("SystemParams.GB28181Server.PositionLongLat"),
        dataIndex: "longitude",
        width: 170,
        customRender: function (param89, param90) {
          return param90.longitude && param90.latitude ? "".concat(param90.longitude, ", ").concat(param90.latitude) : "";
        }
      }, {
        title: this.$t("SystemParams.GB28181Server.PositionSpeed"),
        dataIndex: "speed",
        width: 90
      }, {
        title: this.$t("SystemParams.GB28181Server.PositionBearing"),
        dataIndex: "bearing",
        width: 90
      }, {
        title: this.$t("SystemParams.GB28181Server.HappenTime"),
        dataIndex: "happenTime",
        width: 160,
        scopedSlots: {
          customRender: "happenTime"
        }
      }]
    };
  },
  watch: {
    playerVisible: function (param93) {
      param93 || (this.playerUrl = "", this.playerTitle = "", this.playerError = "");
    }
  },
  computed: {
    devices: function () {
      return this.status.devices || [];
    },
    channels: function () {
      return this.status.channels || [];
    },
    deviceSearchPlaceholder: function () {
      return this.$t("SystemParams.GB28181Server.DeviceID") + " / " + this.$t("SystemParams.GB28181Server.DeviceIP");
    },
    channelSearchPlaceholder: function () {
      return this.$t("SystemParams.GB28181Server.ChannelName") + " / " + this.$t("SystemParams.GB28181Server.DeviceID");
    },
    onlineDeviceCount: function () {
      return this.devices.filter(function (param95) {
        return !!param95.online;
      }).length;
    },
    offlineDeviceCount: function () {
      return this.devices.length - this.onlineDeviceCount;
    },
    filteredDevices: function () {
      var local97 = this.deviceKeyword.trim().toLowerCase(),
        local98 = this.deviceStatusFilter;
      return this.devices.filter(function (param101) {
        return !("online" === local98 && !param101.online) && ("offline" !== local98 || !param101.online) && (!local97 || String(param101.deviceId || "").toLowerCase().indexOf(local97) >= 0 || String(param101.ip || "").toLowerCase().indexOf(local97) >= 0 || String(param101.contactIp || "").toLowerCase().indexOf(local97) >= 0);
      });
    },
    pagedDevices: function () {
      return this.filteredDevices.slice((this.devicePage - 1) * this.devicePageSize, this.devicePage * this.devicePageSize);
    },
    filteredChannels: function () {
      if (this.status.channelPaged) return this.channels;
      var local103 = this.selectedDeviceId,
        local104 = this.channelKeyword.trim().toLowerCase();
      return this.channels.filter(function (param107) {
        return (!local103 || param107.deviceId === local103 || param107.parentId === local103) && (!local104 || String(param107.deviceId || "").toLowerCase().indexOf(local104) >= 0 || String(param107.name || "").toLowerCase().indexOf(local104) >= 0 || String(param107.stream || "").toLowerCase().indexOf(local104) >= 0);
      });
    },
    pagedChannels: function () {
      return this.status.channelPaged ? this.channels : this.filteredChannels.slice((this.channelPage - 1) * this.channelPageSize, this.channelPage * this.channelPageSize);
    },
    channelTotal: function () {
      return this.status.channelPaged ? this.status.totalChannels || 0 : this.filteredChannels.length;
    },
    health: function () {
      return this.status.health || {};
    },
    protocolOptions: function () {
      var local109 = this.status.outputs || {},
        handler110 = function (param113) {
          return void 0 !== local109[param113] ? !!local109[param113] : "httpFlv" === param113;
        };
      return [{
        value: "httpFlv",
        label: "HTTP-FLV",
        disabled: false
      }, {
        value: "wsFlv",
        label: "WebSocket-FLV",
        disabled: !handler110("wsFlv")
      }, {
        value: "hls",
        label: "HLS",
        disabled: !handler110("hls")
      }, {
        value: "webrtc",
        label: "WebRTC",
        disabled: !handler110("webrtc")
      }, {
        value: "rtmp",
        label: "RTMP",
        disabled: !handler110("rtmp")
      }];
    },
    isLivePlayerProtocol: function () {
      return ["httpFlv", "wsFlv"].indexOf(this.playerProtocol) >= 0;
    },
    cascadeState: function () {
      var local115 = this.health.cascade;
      if (!local115) return "-";
      var local116 = void 0 !== local115.enabled ? local115.enabled : local115.Enabled,
        local117 = void 0 !== local115.registered ? local115.registered : local115.Registered;
      return local116 ? local117 ? "OK" : "Registering" : "Disabled";
    },
    channelColumns: function () {
      return [{
        title: this.$t("SystemParams.GB28181Server.DeviceID"),
        dataIndex: "deviceId",
        width: 220,
        ellipsis: true
      }, {
        title: this.$t("SystemParams.GB28181Server.ChannelName"),
        dataIndex: "name",
        width: 160,
        scopedSlots: {
          customRender: "channelName"
        }
      }, {
        title: this.$t("SystemParams.GB28181Server.ChannelCodec"),
        dataIndex: "codec",
        width: 90
      }, {
        title: this.$t("SystemParams.GB28181Server.ChannelStatus"),
        dataIndex: "status",
        width: 90
      }, {
        title: this.$t("SystemParams.GB28181Server.ChannelStream"),
        dataIndex: "stream",
        width: 220,
        ellipsis: true
      }, {
        title: this.$t("SystemParams.GB28181Server.Action"),
        key: "action",
        scopedSlots: {
          customRender: "action"
        },
        width: 400
      }];
    },
    channelAnalysisTitle: function () {
      var local121 = this.$t("SystemParams.GB28181Server.ChannelAnalysisTitle"),
        local122 = this.channelAnalysisRecord;
      if (!local122) return local121;
      var local123 = local122.name || local122.deviceId || local122.stream || "";
      return local123 ? local121 + " - " + local123 : local121;
    },
    channelAnalysisState: function () {
      var local127 = this.channelAnalysisRecord;
      return local127 ? this.analysisOf(local127) : null;
    }
  },
  created: function () {
    var vm129 = this;
    this.loadStatus(true);
    this.refreshChannelAnalysisList();
    this.timer = setInterval(function () {
      vm129.autoRefresh && vm129.loadStatus();
    }, 10000);
    this.visibilityHandler = function () {
      "undefined" == typeof document || document.hidden || vm129.loadStatus(true);
    };
    "undefined" != typeof document && document.addEventListener("visibilitychange", this.visibilityHandler);
    this.$EventBus && (this.$EventBus.$on("GB28181Position", this.onPositionEvent), this.$EventBus.$on("GB28181PTZPosition", this.onPTZPositionEvent));
  },
  beforeDestroy: function () {
    this.timer && (clearInterval(this.timer), this.timer = null);
    this.channelSearchTimer && (clearTimeout(this.channelSearchTimer), this.channelSearchTimer = null);
    this.ptzRepeatTimer && (clearInterval(this.ptzRepeatTimer), this.ptzRepeatTimer = null);
    this.visibilityHandler && "undefined" != typeof document && (document.removeEventListener("visibilitychange", this.visibilityHandler), this.visibilityHandler = null);
    this.$EventBus && (this.$EventBus.$off("GB28181Position", this.onPositionEvent), this.$EventBus.$off("GB28181PTZPosition", this.onPTZPositionEvent));
  },
  methods: module_4.a({
    payloadOf: function (param131) {
      return param131 && void 0 !== param131.data ? param131.data : param131;
    },
    loadStatus: function (param133) {
      var vm134 = this;
      this.loadingRequest ? this.pendingRefresh = true : !param133 && "undefined" != typeof document && document.hidden || (this.loadingRequest = true, module_5.s(this.statusQuery()).then(function (param137) {
        var local138 = vm134.payloadOf(param137);
        local138 && local138.code === 0 && local138.result && (vm134.applyStatus(local138.result), vm134.refreshChannelAnalysisList());
      }).catch(function () {}).then(function () {
        vm134.loadingRequest = false;
        vm134.pendingRefresh && (vm134.pendingRefresh = false, vm134.loadStatus(true));
      }));
    },
    statusQuery: function () {
      var record141 = {
        channelOffset: (this.channelPage - 1) * this.channelPageSize,
        channelLimit: this.channelPageSize
      };
      return this.selectedDeviceId && (record141.deviceId = this.selectedDeviceId), this.channelKeyword.trim() && (record141.channelKeyword = this.channelKeyword.trim()), record141;
    },
    hashList: function (param143, param144) {
      var local145 = 2166136261,
        handler146 = function (param159) {
          for (var local160 = String(null == param159 ? "" : param159), local161 = 0; local161 < local160.length; local161++) {
            local145 ^= local160.charCodeAt(local161);
            local145 = Math.imul(local145, 16777619);
          }
        },
        local147 = param143 || [];
      handler146(local147.length);
      for (var local148 = 0; local148 < local147.length; local148++) for (var local149 = local147[local148], local150 = 0; local150 < param144.length; local150++) handler146(local149[param144[local150]]);
      return local145 >>> 0;
    },
    applyStatus: function (param165) {
      var local166 = this.hashList(param165.devices, ["deviceId", "online", "channels", "ip"]),
        local167 = this.hashList(param165.channels, ["deviceId", "status", "name"]),
        local168 = local166 !== this.deviceSignature || !this.statusInitialized,
        local169 = local167 !== this.channelSignature || !this.statusInitialized,
        local170 = !!param165.channelPaged;
      this.statusInitialized = true;
      this.deviceSignature = local166;
      this.channelSignature = local167;
      this.status.running = param165.running;
      this.status.lastError = param165.lastError;
      this.status.onlineDevices = param165.onlineDevices;
      this.status.totalDevices = param165.totalDevices;
      this.status.totalChannels = param165.totalChannels;
      this.status.allChannels = param165.allChannels;
      this.status.channelPaged = local170;
      this.status.health = param165.health || {};
      this.status.outputs = param165.outputs || {};
      local168 && (this.status.devices = param165.devices || [], this.rebuildDeviceIndex());
      (local170 || local169) && (this.status.channels = param165.channels || [], this.channelRowCache = {});
    },
    rebuildDeviceIndex: function () {
      for (var record177 = {}, local178 = this.status.devices || [], local179 = 0; local179 < local178.length; local179++) record177[local178[local179].deviceId] = !!local178[local179].online;
      this.deviceOnlineMap = record177;
    },
    showTotal: function (param183) {
      return function (param185) {
        return param183 + ": " + param185;
      };
    },
    onDeviceKeywordChange: function () {
      this.devicePage = 1;
    },
    onDeviceStatusFilterChange: function () {
      var vm187 = this;
      this.devicePage = 1;
      this.selectedDeviceId && !this.filteredDevices.some(function (param189) {
        return param189.deviceId === vm187.selectedDeviceId;
      }) && this.selectDevice("");
    },
    onChannelKeywordChange: function () {
      var vm191 = this;
      this.channelPage = 1;
      this.status.channelPaged && (this.channelSearchTimer && clearTimeout(this.channelSearchTimer), this.channelSearchTimer = setTimeout(function () {
        vm191.channelSearchTimer = null;
        vm191.loadStatus(true);
      }, 300));
    },
    onDevicePageChange: function (param193, param194) {
      this.devicePage = param193;
      this.devicePageSize = param194;
    },
    onChannelPageChange: function (param197, param198) {
      this.channelPage = param197;
      this.channelPageSize = param198;
      this.status.channelPaged && this.loadStatus(true);
    },
    onAutoRefreshChange: function (param201) {
      this.autoRefresh = param201;
    },
    selectDevice: function (param203) {
      this.selectedDeviceId = this.selectedDeviceId === param203 ? "" : param203;
      this.channelPage = 1;
      this.status.channelPaged && this.loadStatus(true);
    },
    channelRowProps: function (param205) {
      var vm206 = this,
        local207 = param205.stream || param205.deviceId,
        local208 = this.channelRowCache[local207];
      if (!local208) {
        var local209 = param205;
        local208 = {
          on: {
            click: function () {
              return vm206.playChannel(local209);
            }
          }
        };
        this.channelRowCache[local207] = local208;
      }
      return local208;
    },
    channelRowClass: function (param215) {
      return this.playerVisible && this.playerRecord && this.playerRecord.deviceId === param215.deviceId ? "gb-device-row-selected" : "";
    },
    formatTime: function (param217) {
      return param217 ? String(param217).replace("T", " ").slice(0, 19) : "-";
    },
    unregister: function (param219) {
      var vm220 = this;
      module_5.Z({
        deviceId: param219.deviceId
      }).then(function (param223) {
        var local224 = vm220.payloadOf(param223);
        local224 && local224.code === 0 ? (vm220.$message.success(vm220.$t("SystemParams.GB28181Server.Unregister") + " OK"), vm220.selectedDeviceId === param219.deviceId && (vm220.selectedDeviceId = "", vm220.channelPage = 1), vm220.loadStatus(true)) : vm220.$message.error(local224 && local224.result || "error");
      }).catch(function () {
        vm220.$message.error("error");
      });
    },
    buildStreamUrl: function (param227, param228) {
      var list229 = [];
      param227.parentId && param227.parentId !== param227.deviceId && list229.push(param227.parentId);
      list229.push(param227.deviceId || param227.stream);
      var local230 = list229.map(function (param237) {
          return encodeURIComponent(param237);
        }).join("/"),
        local231 = window.location.origin;
      switch (param228 || this.playerProtocol) {
        case "wsFlv":
          return local231.replace(/^http/i, "ws") + "/gb28181/ws/" + local230 + ".flv";
        case "hls":
          return local231 + "/gb28181/hls/" + local230 + "/index.m3u8";
        case "webrtc":
          return local231 + "/gb28181/webrtc/" + local230;
        case "rtmp":
          return "rtmp://" + window.location.hostname + ":1935/live/" + local230;
        default:
          return local231 + "/gb28181/hdl/" + local230 + ".flv";
      }
    },
    isVideoChannel: function (param239) {
      if (!param239) return false;
      if (Object.prototype.hasOwnProperty.call(param239, "video")) return !!param239.video;
      var local240 = String(param239.deviceId || "");
      if (!/^\d{20}$/.test(local240)) return true;
      var local241 = local240.slice(10, 13);
      return "131" === local241 || "132" === local241;
    },
    channelAnalysisKey: function (param245) {
      return param245 ? String(param245.deviceId || param245.stream || "") : "";
    },
    errorTextOf: function (param247) {
      return param247 ? "string" == typeof param247.result && param247.result ? param247.result : "string" == typeof param247.msg && param247.msg ? param247.msg : "" : "";
    },
    applyChannelAnalysisList: function (param249) {
      var record250 = {};
      (param249 && Array.isArray(param249.list) ? param249.list : []).forEach(function (param253) {
        param253 && param253.channelId && (record250[String(param253.channelId)] = param253);
      });
      this.channelAnalysisMap = record250;
      this.channelAnalysisModels = param249 && Array.isArray(param249.models) ? param249.models : [];
    },
    refreshChannelAnalysisList: function () {
      var vm255 = this;
      this.channelAnalysisRequesting || (this.channelAnalysisRequesting = true, module_5.e({}).then(function (param257) {
        var local258 = vm255.payloadOf(param257);
        local258 && local258.code === 0 && local258.result && (vm255.applyChannelAnalysisList(local258.result), vm255.channelAnalysisRecord && (vm255.channelAnalysisConfigured = !!vm255.analysisOf(vm255.channelAnalysisRecord)));
      }).catch(function () {}).then(function () {
        vm255.channelAnalysisRequesting = false;
      }));
    },
    analysisOf: function (param261) {
      var local262 = this.channelAnalysisKey(param261);
      return local262 && this.channelAnalysisMap[local262] || null;
    },
    analysisTagLabel: function (param265) {
      return param265 ? param265.enabled ? param265.active ? this.$t("SystemParams.GB28181Server.ChannelAnalysisActive") : this.$t("SystemParams.GB28181Server.ChannelAnalysisConfigured") : this.$t("SystemParams.GB28181Server.ChannelAnalysisInactive") : "";
    },
    analysisTagColor: function (param267) {
      return param267 && param267.enabled ? param267.active ? "green" : "blue" : "";
    },
    analysisModelsText: function (param269) {
      var local270 = param269 && Array.isArray(param269.models) ? param269.models : [];
      return local270.length ? local270.join(", ") : "-";
    },
    analysisTooltip: function (param273) {
      return param273 ? this.analysisTagLabel(param273) + ": " + this.analysisModelsText(param273) : "";
    },
    openChannelAnalysis: function (param275) {
      var vm276 = this;
      if (this.isVideoChannel(param275)) {
        this.channelAnalysisRecord = param275;
        this.channelAnalysisVisible = true;
        this.channelAnalysisSaving = false;
        this.channelAnalysisLoading = true;
        var local277 = this.channelAnalysisKey(param275),
          local278 = this.channelAnalysisMap[local277];
        this.channelAnalysisSelected = local278 && Array.isArray(local278.models) ? local278.models.slice() : [];
        this.channelAnalysisEnabled = !local278 || !!local278.enabled;
        this.channelAnalysisConfigured = !!local278;
        module_5.e({}).then(function (param283) {
          var local284 = vm276.payloadOf(param283);
          if (local284 && local284.code === 0 && local284.result) {
            vm276.applyChannelAnalysisList(local284.result);
            var local285 = vm276.channelAnalysisMap[local277];
            vm276.channelAnalysisSelected = local285 && Array.isArray(local285.models) ? local285.models.slice() : [];
            vm276.channelAnalysisEnabled = !local285 || !!local285.enabled;
            vm276.channelAnalysisConfigured = !!local285;
          } else vm276.$message && vm276.$message.error(vm276.errorTextOf(local284) || vm276.$t("SystemParams.GB28181Server.ChannelAnalysisLoadFailed"));
        }).catch(function () {
          vm276.$message && vm276.$message.error(vm276.$t("SystemParams.GB28181Server.ChannelAnalysisLoadFailed"));
        }).then(function () {
          vm276.channelAnalysisLoading = false;
        });
      }
    },
    closeChannelAnalysis: function () {
      this.channelAnalysisVisible = false;
    },
    saveChannelAnalysis: function () {
      var vm289 = this,
        local290 = this.channelAnalysisRecord;
      if (local290 && !this.channelAnalysisSaving) {
        var record291 = {};
        this.channelAnalysisModels.forEach(function (param301) {
          param301 && param301.enabled && (record291[param301.name] = true);
        });
        var local292 = (this.channelAnalysisSelected || []).filter(function (param303) {
            return record291[param303];
          }),
          local293 = !!this.channelAnalysisEnabled;
        if (!local293 || local292.length) {
          this.channelAnalysisSaving = true;
          var record294 = {
            channelId: local290.deviceId || local290.stream || "",
            deviceId: local290.parentId || local290.deviceId || "",
            channelName: local290.name || "",
            models: local292,
            enabled: local293
          };
          module_5.f(record294).then(function (param305) {
            var local306 = vm289.payloadOf(param305);
            local306 && local306.code === 0 ? (vm289.$message && vm289.$message.success(vm289.$t("SystemParams.GB28181Server.ChannelAnalysisSaveSuccess")), vm289.channelAnalysisVisible = false, vm289.refreshChannelAnalysisList()) : vm289.$message && vm289.$message.error(vm289.errorTextOf(local306) || vm289.$t("SystemParams.GB28181Server.ChannelAnalysisSaveFailed"));
          }).catch(function () {
            vm289.$message && vm289.$message.error(vm289.$t("SystemParams.GB28181Server.ChannelAnalysisSaveFailed"));
          }).then(function () {
            vm289.channelAnalysisSaving = false;
          });
        } else this.$message && this.$message.warning(this.$t("SystemParams.GB28181Server.ChannelAnalysisModelRequired"));
      }
    },
    deleteChannelAnalysis: function () {
      var vm309 = this,
        local310 = this.channelAnalysisRecord;
      local310 && !this.channelAnalysisSaving && (this.channelAnalysisSaving = true, module_5.d({
        channelId: local310.deviceId || local310.stream || ""
      }).then(function (param313) {
        var local314 = vm309.payloadOf(param313);
        local314 && local314.code === 0 ? (vm309.$message && vm309.$message.success(vm309.$t("SystemParams.GB28181Server.ChannelAnalysisDeleteSuccess")), vm309.channelAnalysisSelected = [], vm309.channelAnalysisEnabled = false, vm309.channelAnalysisConfigured = false, vm309.channelAnalysisVisible = false, vm309.refreshChannelAnalysisList()) : vm309.$message && vm309.$message.error(vm309.errorTextOf(local314) || vm309.$t("SystemParams.GB28181Server.ChannelAnalysisDeleteFailed"));
      }).catch(function () {
        vm309.$message && vm309.$message.error(vm309.$t("SystemParams.GB28181Server.ChannelAnalysisDeleteFailed"));
      }).then(function () {
        vm309.channelAnalysisSaving = false;
      }));
    },
    isChannelOnline: function (param317) {
      if (!param317) return false;
      if (param317.status && "OFF" === String(param317.status).toUpperCase()) return false;
      var local318 = param317.parentId || param317.deviceId;
      return !Object.prototype.hasOwnProperty.call(this.deviceOnlineMap, local318) || !!this.deviceOnlineMap[local318];
    },
    playChannel: function (param321) {
      var vm322 = this;
      if (this.isVideoChannel(param321)) {
        if (this.isChannelOnline(param321)) {
          var local323 = this.protocolOptions.find(function (param327) {
            return param327.value === vm322.playerProtocol;
          });
          local323 && !local323.disabled || (this.playerProtocol = "httpFlv");
          this.playerRecord = param321;
          this.ptzDeviceId = param321.stream || param321.deviceId || "";
          this.ptzCurrent = {
            panAngle: "",
            tiltAngle: "",
            zoomMultiple: ""
          };
          this.playerTitle = (param321.name || param321.deviceId || param321.stream) + " - " + this.$t("SystemParams.GB28181Server.PlayerTitle");
          this.playerError = "";
          this.playerUrl = "";
          this.$nextTick(function () {
            vm322.playerUrl = vm322.buildStreamUrl(param321, vm322.playerProtocol);
            vm322.playerVisible = true;
          });
        } else this.$message.warning(this.$t("SystemParams.GB28181Server.DeviceOfflineTip"));
      }
    },
    onProtocolChange: function (param329) {
      var vm330 = this;
      this.playerProtocol = param329;
      this.playerError = "";
      this.playerVisible && this.playerRecord && (this.playerUrl = "", this.$nextTick(function () {
        vm330.playerUrl = vm330.buildStreamUrl(vm330.playerRecord, param329);
      }));
    },
    onPlayerError: function () {
      this.playerError = this.$t("SystemParams.GB28181Server.PlayFailedTip");
    },
    onPlayerPlay: function () {
      this.playerError = "";
    },
    retryPlay: function () {
      var vm333 = this;
      if (this.loadStatus(true), this.playerRecord) this.playChannel(this.playerRecord);else {
        this.playerError = "";
        var local334 = this.playerUrl;
        this.playerUrl = "";
        this.$nextTick(function () {
          vm333.playerUrl = local334;
        });
      }
    },
    copyText: function (param337) {
      var vm338 = this;
      param337 && navigator.clipboard && navigator.clipboard.writeText && navigator.clipboard.writeText(param337).then(function () {
        vm338.$message.success(vm338.$t("SystemParams.GB28181Server.CopyPlayUrl"));
      }).catch(function () {});
    },
    copyCurrentUrl: function () {
      this.copyText(this.playerUrl);
    },
    copyStreamURL: function (param341) {
      this.copyText(this.buildStreamUrl(param341));
    },
    editInDeviceLibrary: function (param343, param344) {
      var vm345 = this;
      if (!this.editingInLibrary) {
        var local346 = param344 && param343.parentId || param343.deviceId,
          local347 = param344 ? param343.deviceId : "",
          local348 = param344 ? param343.name || param343.deviceId : param343.deviceId || "";
        this.editingInLibrary = true;
        module_5.H({
          deviceId: local346,
          channelId: local347,
          name: local348
        }).then(function (param355) {
          var local356 = vm345.payloadOf(param355);
          if (local356 && local356.code === 0) {
            var local357 = local356.result && local356.result.uuid;
            local357 ? vm345.$router.push({
              path: "/DeviceLibraryConfig",
              query: {
                gbEditUuid: local357
              }
            }).catch(function () {}) : vm345.$message && vm345.$message.warning("设备已导入，但未返回设备UUID，请在设备管理中手动选择编辑");
          } else vm345.$message && vm345.$message.error(local356 && local356.result || "error");
        }).catch(function () {
          vm345.$message && vm345.$message.error("error");
        }).finally(function () {
          vm345.editingInLibrary = false;
        });
      }
    },
    onPositionEvent: function (param361) {
      param361 && param361.DeviceID && (this.latestPosition = param361, this.eventVisible && "position" === this.eventTab && this.loadPositionEvents());
    },
    openEventCenter: function () {
      this.eventVisible = true;
      this.loadEventData();
    },
    loadEventData: function () {
      this.loadAlarmEvents();
      this.loadPositionEvents();
    },
    loadAlarmEvents: function () {
      var vm363 = this;
      this.eventLoading = true;
      module_5.n({
        deviceId: this.eventDeviceId || "",
        limit: 100
      }).then(function (param365) {
        var local366 = vm363.payloadOf(param365);
        local366 && local366.code === 0 && Array.isArray(local366.result) && (vm363.alarmEvents = local366.result);
      }).catch(function () {}).finally(function () {
        vm363.eventLoading = false;
      });
    },
    loadPositionEvents: function () {
      var vm369 = this;
      module_5.p({
        deviceId: this.eventDeviceId || "",
        limit: 100
      }).then(function (param371) {
        var local372 = vm369.payloadOf(param371);
        local372 && local372.code === 0 && Array.isArray(local372.result) && (vm369.positionEvents = local372.result);
      }).catch(function () {});
    },
    subscribeEvent: function () {
      var vm375 = this;
      this.eventDeviceId && (this.subscribeLoading = true, module_5.X({
        deviceId: this.eventDeviceId,
        event: this.eventType,
        duration: 3600
      }).then(function (param377) {
        var local378 = vm375.payloadOf(param377);
        local378 && local378.code === 0 ? vm375.$message && vm375.$message.success(vm375.$t("SystemParams.GB28181Server.SubscribeSuccess")) : vm375.$message && vm375.$message.error(local378 && local378.msg || vm375.$t("SystemParams.GB28181Server.SubscribeFailed"));
      }).catch(function () {
        vm375.$message && vm375.$message.error(vm375.$t("SystemParams.GB28181Server.SubscribeFailed"));
      }).finally(function () {
        vm375.subscribeLoading = false;
      }));
    },
    onTalkChange: function (param381) {
      !param381 && this.playerVisible && this.retryPlay();
    },
    onPTZPositionEvent: function (param383) {
      if (param383 && this.playerVisible) {
        var local384 = this.playerRecord && this.playerRecord.deviceId,
          local385 = this.ptzDeviceId;
        local385 && param383.DeviceID !== local385 && param383.ChannelID !== local385 && (!local384 || param383.DeviceID !== local384 && param383.ChannelID !== local384) || (this.ptzCurrent = {
          panAngle: param383.PanAngle || "",
          tiltAngle: param383.TiltAngle || "",
          zoomMultiple: param383.ZoomMultiple || ""
        });
      }
    },
    ptzSend: function (param389) {
      if (this.ptzDeviceId) {
        var local390 = Number(this.ptzSpeed) || 128,
          local391 = param389 === 9 || param389 === 10 ? Math.max(1, Math.min(15, Math.round(local390 / 17))) : 0;
        module_5.g({
          deviceId: this.ptzDeviceId,
          action: param389,
          pan: local390,
          tilt: local390,
          zoom: local391
        }).catch(function () {});
      }
    },
    ptzMove: function (param395) {
      var vm396 = this;
      this.ptzRepeatTimer && (clearInterval(this.ptzRepeatTimer), this.ptzRepeatTimer = null);
      this.ptzSend(param395);
      this.ptzRepeatTimer = setInterval(function () {
        return vm396.ptzSend(param395);
      }, 180);
    },
    ptzStop: function () {
      this.ptzRepeatTimer && (clearInterval(this.ptzRepeatTimer), this.ptzRepeatTimer = null);
      this.ptzSend(0);
    },
    submitPTZPrecise: function () {
      var vm399 = this;
      if (this.ptzDeviceId) {
        var local400 = this.ptzPrecise || {};
        void 0 !== local400.pan || void 0 !== local400.tilt || void 0 !== local400.zoom ? (this.ptzSubmitting = true, module_5.j({
          deviceId: this.ptzDeviceId,
          panAngle: void 0 === local400.pan || null === local400.pan ? void 0 : String(local400.pan),
          tiltAngle: void 0 === local400.tilt || null === local400.tilt ? void 0 : String(local400.tilt),
          zoomMultiple: void 0 === local400.zoom || null === local400.zoom ? void 0 : String(local400.zoom)
        }).then(function (param403) {
          vm399.ptzSubmitting = false;
          var local404 = vm399.payloadOf(param403);
          local404 && local404.code === 0 ? vm399.$message && vm399.$message.success(vm399.$t("SystemParams.GB28181Server.PTZSendSuccess")) : vm399.$message && vm399.$message.error(local404 && (local404.msg || local404.result) || "error");
        }).catch(function () {
          vm399.ptzSubmitting = false;
          vm399.$message && vm399.$message.error("error");
        })) : this.$message && this.$message.warning(this.$t("SystemParams.GB28181Server.PTZPreciseTip"));
      }
    },
    queryPTZPosition: function () {
      var vm407 = this;
      this.ptzDeviceId && module_5.h({
        deviceId: this.ptzDeviceId
      }).then(function (param409) {
        var local410 = vm407.payloadOf(param409);
        local410 && local410.code === 0 ? vm407.$message && vm407.$message.success(vm407.$t("SystemParams.GB28181Server.PTZQuerySent")) : vm407.$message && vm407.$message.error(local410 && (local410.msg || local410.result) || "error");
      }).catch(function () {});
    },
    onPTZSubscribeChange: function (param413) {
      var vm414 = this;
      this.ptzDeviceId && module_5.i({
        deviceId: this.ptzDeviceId,
        interval: 0,
        duration: param413 ? 3600 : 0
      }).then(function (param417) {
        var local418 = vm414.payloadOf(param417);
        local418 && local418.code === 0 ? (vm414.ptzPositionSubscribed = param413, vm414.$message && vm414.$message.success(vm414.$t("SystemParams.GB28181Server.SubscribeSuccess"))) : vm414.$message && vm414.$message.error(local418 && (local418.msg || local418.result) || "error");
      }).catch(function () {
        vm414.$message && vm414.$message.error(vm414.$t("SystemParams.GB28181Server.SubscribeFailed"));
      });
    }
  }, "formatTime", function (param421) {
    if (!param421) return "";
    var instance422 = new Date(param421);
    if (isNaN(instance422.getTime())) return String(param421);
    var handler423 = function (param427) {
      return param427 < 10 ? "0" + param427 : "" + param427;
    };
    return "".concat(instance422.getFullYear(), "-").concat(handler423(instance422.getMonth() + 1), "-").concat(handler423(instance422.getDate()), " ").concat(handler423(instance422.getHours()), ":").concat(handler423(instance422.getMinutes()), ":").concat(handler423(instance422.getSeconds()));
  })
};</script>
<style src="@/styles/chunks/chunk-4b1a4b2e.css"></style>
