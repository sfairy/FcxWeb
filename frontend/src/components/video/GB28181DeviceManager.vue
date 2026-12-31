<template>
<a-card>
  <a-spin :spinning="loading">
    <div class="gb-device-header">
      <div>
        <div class="gb-device-title">
          {{ $t('SystemParams.GB28181Server.DeviceManagerTitle') }}</div>
          <div class="gb-device-desc">
            {{ $t('SystemParams.GB28181Server.DeviceManagerDesc') }}</div>
          </div>
          <div class="gb-device-tools">
            <a-input style="width: 220px" size="small" allow-clear="" :placeholder="deviceSearchPlaceholder" v-model="deviceKeyword" @change="onDeviceKeywordChange">
            </a-input>
            <span class="gb-device-auto">
              <a-switch :checked="autoRefresh" size="small" @change="onAutoRefreshChange">
              </a-switch>
              {{ $t('SystemParams.GB28181Server.AutoRefresh') }}</span>
              <a-button size="small" icon="reload" @click="loadStatus(true)">
                {{ $t('SystemParams.GB28181Server.Refresh') }}</a-button>
                <a-button size="small" icon="alert" @click="openEventCenter">
                  {{ $t('SystemParams.GB28181Server.EventCenter') }}</a-button>
                </div>
              </div>
              <a-row class="gb-device-summary" :gutter="12">
                <a-col :xs="24" :sm="12" :lg="6">
                  <div class="gb-metric">
                    <div class="gb-metric-label">
                      {{ $t('SystemParams.GB28181Server.Status') }}</div>
                      <div class="gb-metric-value">
                        <a-tag :color="status.running?'green':'red'">
                          {{ status.running?$t('SystemParams.GB28181Server.Running'):$t('SystemParams.GB28181Server.Stopped') }}
                        </a-tag>
                        <template v-if="!status.running&amp;&amp;status.lastError">
                          <div style="color: #f5222d; font-size: 12px; margin-top: 4px">
                            {{ $t('SystemParams.GB28181Server.StartError') }}: {{ status.lastError }}
                          </div>
                        </template>
                      </div>
                    </div>
                  </a-col>
                  <a-col :xs="24" :sm="12" :lg="6">
                    <div class="gb-metric">
                      <div class="gb-metric-label">
                        {{ $t('SystemParams.GB28181Server.OnlineDevices') }}</div>
                        <div class="gb-metric-value">
                          {{ status.onlineDevices||0 }} / {{ status.totalDevices||devices.length }}
                        </div>
                      </div>
                    </a-col>
                    <a-col :xs="24" :sm="12" :lg="6">
                      <div class="gb-metric">
                        <div class="gb-metric-label">
                          {{ $t('SystemParams.GB28181Server.TotalDevices') }}</div>
                          <div class="gb-metric-value">
                            {{ status.totalDevices||devices.length }}</div>
                          </div>
                        </a-col>
                        <a-col :xs="24" :sm="12" :lg="6">
                          <div class="gb-metric">
                            <div class="gb-metric-label">
                              {{ $t('SystemParams.GB28181Server.TotalChannels') }}</div>
                              <div class="gb-metric-value">
                                {{ status.allChannels||channels.length }}</div>
                              </div>
                            </a-col>
                          </a-row>
                          <div class="gb-probe">
                            {{ $t('SystemParams.GB28181Server.HealthSummary') }}: {{ health.sipAddr||'-' }} ({{ health.sipProtocol||'-' }}) · {{ $t('SystemParams.GB28181Server.ActiveSessions') }}: {{ health.activeSessions||0 }} · {{ $t('SystemParams.GB28181Server.Streams') }}: {{ (health.streams||[]).length }} · {{ $t('SystemParams.GB28181Server.CascadeStatus') }}: {{ cascadeState }}
                          </div>
                          <div class="gb-split">
                            <div class="gb-split-pane gb-device-pane">
                              <div class="gb-pane-header">
                                <span class="gb-section-title">
                                  {{ $t('SystemParams.GB28181Server.GroupStatus') }}</span>
                                </div>
                                <div class="gb-device-filter">
                                  <a-input size="small" allow-clear="" :placeholder="deviceSearchPlaceholder" v-model="deviceKeyword" @change="onDeviceKeywordChange">
                                  </a-input>
                                  <a-radio-group class="gb-device-status-filter" size="small" button-style="solid" v-model="deviceStatusFilter" @change="onDeviceStatusFilterChange">
                                    <a-radio-button value="all">
                                      {{ $t('SystemParams.GB28181Server.FilterAll') }} ({{ devices.length }})
                                    </a-radio-button>
                                    <a-radio-button value="online">
                                      {{ $t('SystemParams.GB28181Server.FilterOnline') }} ({{ onlineDeviceCount }})
                                    </a-radio-button>
                                    <a-radio-button value="offline">
                                      {{ $t('SystemParams.GB28181Server.FilterOffline') }} ({{ offlineDeviceCount }})
                                    </a-radio-button>
                                  </a-radio-group>
                                </div>
                                <div class="gb-device-list">
                                  <div class="gb-device-item gb-device-item-all" :class="{'gb-device-item-active':!selectedDeviceId}" @click="selectDevice('')">
                                    <span class="gb-device-item-title">
                                      {{ $t('SystemParams.GB28181Server.AllDevices') }}</span>
                                      <span class="gb-device-item-count">
                                        {{ $t('SystemParams.GB28181Server.TotalDevices') }}: {{ filteredDevices.length }}
                                      </span>
                                    </div>
                                    <template v-for="item in pagedDevices">
                                      <div class="gb-device-item" :class="{'gb-device-item-active':selectedDeviceId===item.deviceId}" :key="item.deviceId" @click="selectDevice(item.deviceId)">
                                        <div class="gb-device-item-head">
                                          <span class="gb-status-dot" :class="item.online?'gb-status-dot-online':'gb-status-dot-offline'">
                                          </span>
                                          <span class="gb-device-item-code" :title="item.deviceId">
                                            {{ item.deviceId }}</span>
                                            <span class="gb-device-item-channels">
                                              {{ item.channels||0 }} {{ $t('SystemParams.GB28181Server.DeviceChannels') }}
                                            </span>
                                          </div>
                                          <div class="gb-device-item-meta">
                                            <span>
                                              {{ item.ip||'-' }}:{{ item.port||'-' }}</span>
                                              <span>
                                                {{ item.transport||'-' }} · SIP {{ item.sipVersion||'-' }}</span>
                                              </div>
                                              <div class="gb-device-item-foot">
                                                <span :title="formatTime(item.registeredAt)">
                                                  {{ formatTime(item.registeredAt) }}</span>
                                                  <span class="gb-action-links" @click="(event) => { event.stopPropagation(); }">
                                                    <a @click="editInDeviceLibrary(item,false)">
                                                      {{ $t('SystemParams.GB28181Server.EditToDeviceLibrary') }}</a>
                                                      <a-divider type="vertical">
                                                      </a-divider>
                                                      <a-popconfirm :title="$t('SystemParams.GB28181Server.UnregisterConfirm')" @confirm="unregister(item)">
                                                        <a style="color: #f5222d">
                                                          {{ $t('SystemParams.GB28181Server.Unregister') }}</a>
                                                        </a-popconfirm>
                                                      </span>
                                                    </div>
                                                  </div>
                                                </template>
                                                <template v-if="!(pagedDevices.length)">
                                                  <a-empty>
                                                  </a-empty>
                                                </template>
                                              </div>
                                              <div class="gb-pane-pager">
                                                <a-pagination size="small" :current="devicePage" :page-size="devicePageSize" :total="filteredDevices.length" :show-size-changer="true" :page-size-options="['20','50','100']" :show-total="showTotal($t('SystemParams.GB28181Server.TotalDevices'))" @change="onDevicePageChange" @showSizeChange="onDevicePageChange">
                                                </a-pagination>
                                              </div>
                                            </div>
                                            <div class="gb-split-pane gb-channel-pane">
                                              <div class="gb-pane-header">
                                                <span class="gb-section-title">
                                                  {{ $t('SystemParams.GB28181Server.ChannelList') }}</span>
                                                  <span class="gb-pane-scope" :title="selectedDeviceId">
                                                    {{ selectedDeviceId||$t('SystemParams.GB28181Server.AllDevices') }}
                                                  </span>
                                                </div>
                                                <div class="gb-channel-filter">
                                                  <div class="gb-channel-filter-left">
                                                    <span>
                                                      {{ $t('SystemParams.GB28181Server.TotalChannels') }}: {{ channelTotal }}
                                                    </span>
                                                    <template v-if="selectedDeviceId">
                                                      <a @click="selectDevice('')">
                                                        {{ $t('SystemParams.GB28181Server.AllDevices') }}</a>
                                                      </template>
                                                    </div>
                                                    <a-input style="width: 240px" size="small" allow-clear="" :placeholder="channelSearchPlaceholder" v-model="channelKeyword" @change="onChannelKeywordChange">
                                                    </a-input>
                                                  </div>
                                                  <a-table class="gb-table gb-channel-table" :columns="channelColumns" :data-source="pagedChannels" row-key="stream" size="small" :pagination="false" :scroll="{y:360}" :customRow="channelRowProps" :rowClassName="channelRowClass">
                                                    <template #channelName="slotScope, slotData">
                                                      <div class="gb-channel-name-cell">
                                                        <span class="gb-channel-name-text" :title="slotScope">
                                                          {{ slotScope }}</span>
                                                          <template v-if="analysisOf(slotData)">
                                                            <a-tag class="gb-channel-analysis-tag" :color="analysisTagColor(analysisOf(slotData))" :title="analysisTooltip(analysisOf(slotData))">
                                                              {{ analysisTagLabel(analysisOf(slotData)) }}</a-tag>
                                                            </template>
                                                          </div>
                                                        </template>
                                                        <template #action="slotScope, slotData">
                                                          <span class="gb-action-links">
                                                            <template v-if="isVideoChannel(slotData)">
                                                              <a @click.stop="playChannel(slotData)">
                                                                {{ $t('SystemParams.GB28181Server.Play') }}</a>
                                                                <a-divider type="vertical">
                                                                </a-divider>
                                                                <a @click.stop="copyStreamURL(slotData)">
                                                                  {{ $t('SystemParams.GB28181Server.CopyStreamURL') }}</a>
                                                                  <a-divider type="vertical">
                                                                  </a-divider>
                                                                  <a @click.stop="editInDeviceLibrary(slotData,true)">
                                                                    {{ $t('SystemParams.GB28181Server.EditToDeviceLibrary') }}</a>
                                                                    <a-divider type="vertical">
                                                                    </a-divider>
                                                                    <a @click.stop="openChannelAnalysis(slotData)">
                                                                      {{ $t('SystemParams.GB28181Server.ChannelAnalysis') }}</a>
                                                                    </template>
                                                                    <template v-else>
                                                                      <span>
                                                                        {{ $t('SystemParams.GB28181Server.AlarmChannel') }}</span>
                                                                      </template>
                                                                    </span>
                                                                  </template>
                                                                </a-table>
                                                                <div class="gb-table-pager">
                                                                  <a-pagination size="small" :current="channelPage" :page-size="channelPageSize" :total="channelTotal" :show-size-changer="true" :page-size-options="['20','50','100']" :show-total="showTotal($t('SystemParams.GB28181Server.TotalChannels'))" @change="onChannelPageChange" @showSizeChange="onChannelPageChange">
                                                                  </a-pagination>
                                                                </div>
                                                              </div>
                                                            </div>
                                                          </a-spin>
                                                          <a-modal :title="playerTitle" :footer="null" :width="960" :destroyOnClose="true" v-model="playerVisible">
                                                            <div class="gb-player-toolbar">
                                                              <span>
                                                                {{ $t('SystemParams.GB28181Server.PlayProtocol') }}</span>
                                                                <a-select style="width: 150px" :value="playerProtocol" size="small" @change="onProtocolChange">
                                                                  <template v-for="item in protocolOptions">
                                                                    <a-select-option :disabled="item.disabled" :key="item.value">
                                                                      {{ item.label }}</a-select-option>
                                                                    </template>
                                                                  </a-select>
                                                                  <template v-if="playerUrl">
                                                                    <a-button size="small" icon="copy" @click="copyCurrentUrl">
                                                                      {{ $t('SystemParams.GB28181Server.CopyPlayUrl') }}</a-button>
                                                                    </template>
                                                                    <span class="gb-player-url" :title="playerUrl">
                                                                      {{ playerUrl }}</span>
                                                                    </div>
                                                                    <div class="gb-player-stage">
                                                                      <template v-if="playerUrl&amp;&amp;isLivePlayerProtocol">
                                                                        <LivePlayer :video-url="playerUrl" :video-title="playerTitle" aspect="fullscreen" fluent="" autoplay="" live="" stretch="" :key="playerUrl" @error="onPlayerError" @play="onPlayerPlay">
                                                                        </LivePlayer>
                                                                      </template>
                                                                      <template v-else-if="playerUrl&amp;&amp;'hls'===playerProtocol">
                                                                        <GB28181HLSPlayer :play-url="playerUrl" :video-title="playerTitle" :key="playerUrl" @error="onPlayerError" @play="onPlayerPlay">
                                                                        </GB28181HLSPlayer>
                                                                      </template>
                                                                      <template v-else-if="playerUrl&amp;&amp;'webrtc'===playerProtocol">
                                                                        <GB28181WebRTCPlayer :offer-url="playerUrl" :video-title="playerTitle" :key="playerUrl" @error="onPlayerError" @play="onPlayerPlay">
                                                                        </GB28181WebRTCPlayer>
                                                                      </template>
                                                                      <VideoDetectionOverlay :device-uuid="playerChannelId" :video-url="playerUrl" :active="!!playerUrl">
                                                                      </VideoDetectionOverlay>
                                                                      <template v-if="'rtmp'===playerProtocol">
                                                                        <div class="gb-player-error">
                                                                          <div>
                                                                            {{ $t('SystemParams.GB28181Server.RTMPExternalTip') }}</div>
                                                                          <div class="gb-player-url-inline">
                                                                            {{ playerUrl }}</div>
                                                                        </div>
                                                                      </template>
                                                                      <template v-else-if="playerError">
                                                                        <div class="gb-player-error">
                                                                          <div>
                                                                            {{ playerError }}</div>
                                                                          <a-button style="margin-top: 12px" size="small" type="primary" @click="retryPlay">
                                                                            {{ $t('SystemParams.GB28181Server.Retry') }}</a-button>
                                                                        </div>
                                                                      </template>
                                                                    </div>
                                                                            <div class="gb-ptz-panel">
                                                                              <div class="gb-ptz-toolbar">
                                                                                <strong>
                                                                                  {{ $t('SystemParams.GB28181Server.PTZControl') }}</strong>
                                                                                  <span class="gb-ptz-target" :title="ptzDeviceId">
                                                                                    {{ ptzDeviceId }}</span>
                                                                                    <span>
                                                                                      {{ $t('SystemParams.GB28181Server.PTZSpeed') }}</span>
                                                                                      <a-slider style="width: 110px; display: inline-block; vertical-align: middle" :min="1" :max="255" v-model="ptzSpeed">
                                                                                      </a-slider>
                                                                                      <span>
                                                                                        {{ ptzSpeed }}</span>
                                                                                        <a-switch size="small" :checked="ptzPositionSubscribed" @change="onPTZSubscribeChange">
                                                                                        </a-switch>
                                                                                        <span>
                                                                                          {{ $t('SystemParams.GB28181Server.PTZSubscribe') }}</span>
                                                                                          <a-button size="small" @click="queryPTZPosition">
                                                                                            {{ $t('SystemParams.GB28181Server.PTZQuery') }}</a-button>
                                                                                          </div>
                                                                                          <div class="gb-ptz-body">
                                                                                            <div class="gb-ptz-pad">
                                                                                              <div class="gb-ptz-row">
                                                                                                <a-button size="small" @mousedown.native="ptzMove(5)" @mouseup.native="ptzStop" @mouseleave.native="ptzStop" @touchstart.prevent.native="ptzMove(5)" @touchend.native="ptzStop">
                                                                                                  {{ $t('SystemParams.GB28181Server.PTZLeftUp') }}</a-button>
                                                                                                  <a-button size="small" @mousedown.native="ptzMove(3)" @mouseup.native="ptzStop" @mouseleave.native="ptzStop" @touchstart.prevent.native="ptzMove(3)" @touchend.native="ptzStop">
                                                                                                    {{ $t('SystemParams.GB28181Server.PTZUp') }}</a-button>
                                                                                                    <a-button size="small" @mousedown.native="ptzMove(6)" @mouseup.native="ptzStop" @mouseleave.native="ptzStop" @touchstart.prevent.native="ptzMove(6)" @touchend.native="ptzStop">
                                                                                                      {{ $t('SystemParams.GB28181Server.PTZRightUp') }}</a-button>
                                                                                                    </div>
                                                                                                    <div class="gb-ptz-row">
                                                                                                      <a-button size="small" @mousedown.native="ptzMove(1)" @mouseup.native="ptzStop" @mouseleave.native="ptzStop" @touchstart.prevent.native="ptzMove(1)" @touchend.native="ptzStop">
                                                                                                        {{ $t('SystemParams.GB28181Server.PTZLeft') }}</a-button>
                                                                                                        <a-button size="small" type="primary" @click="ptzStop">
                                                                                                          {{ $t('SystemParams.GB28181Server.PTZStop') }}</a-button>
                                                                                                          <a-button size="small" @mousedown.native="ptzMove(2)" @mouseup.native="ptzStop" @mouseleave.native="ptzStop" @touchstart.prevent.native="ptzMove(2)" @touchend.native="ptzStop">
                                                                                                            {{ $t('SystemParams.GB28181Server.PTZRight') }}</a-button>
                                                                                                          </div>
                                                                                                          <div class="gb-ptz-row">
                                                                                                            <a-button size="small" @mousedown.native="ptzMove(7)" @mouseup.native="ptzStop" @mouseleave.native="ptzStop" @touchstart.prevent.native="ptzMove(7)" @touchend.native="ptzStop">
                                                                                                              {{ $t('SystemParams.GB28181Server.PTZLeftDown') }}</a-button>
                                                                                                              <a-button size="small" @mousedown.native="ptzMove(4)" @mouseup.native="ptzStop" @mouseleave.native="ptzStop" @touchstart.prevent.native="ptzMove(4)" @touchend.native="ptzStop">
                                                                                                                {{ $t('SystemParams.GB28181Server.PTZDown') }}</a-button>
                                                                                                                <a-button size="small" @mousedown.native="ptzMove(8)" @mouseup.native="ptzStop" @mouseleave.native="ptzStop" @touchstart.prevent.native="ptzMove(8)" @touchend.native="ptzStop">
                                                                                                                  {{ $t('SystemParams.GB28181Server.PTZRightDown') }}</a-button>
                                                                                                                </div>
                                                                                                              </div>
                                                                                                              <div class="gb-ptz-zoom">
                                                                                                                <a-button size="small" @mousedown.native="ptzMove(9)" @mouseup.native="ptzStop" @mouseleave.native="ptzStop" @touchstart.prevent.native="ptzMove(9)" @touchend.native="ptzStop">
                                                                                                                  {{ $t('SystemParams.GB28181Server.PTZZoomIn') }}</a-button>
                                                                                                                  <a-button size="small" @mousedown.native="ptzMove(10)" @mouseup.native="ptzStop" @mouseleave.native="ptzStop" @touchstart.prevent.native="ptzMove(10)" @touchend.native="ptzStop">
                                                                                                                    {{ $t('SystemParams.GB28181Server.PTZZoomOut') }}</a-button>
                                                                                                                    <a-button size="small" @mousedown.native="ptzMove(11)" @mouseup.native="ptzStop" @mouseleave.native="ptzStop" @touchstart.prevent.native="ptzMove(11)" @touchend.native="ptzStop">
                                                                                                                      {{ $t('SystemParams.GB28181Server.PTZFocusNear') }}</a-button>
                                                                                                                      <a-button size="small" @mousedown.native="ptzMove(12)" @mouseup.native="ptzStop" @mouseleave.native="ptzStop" @touchstart.prevent.native="ptzMove(12)" @touchend.native="ptzStop">
                                                                                                                        {{ $t('SystemParams.GB28181Server.PTZFocusFar') }}</a-button>
                                                                                                                      </div>
                                                                                                                      <div class="gb-ptz-precise">
                                                                                                                        <div class="gb-ptz-readout">
                                                                                                                          {{ $t('SystemParams.GB28181Server.PTZCurrent') }}:
                                                                                                                          <template v-if="ptzCurrent.panAngle||ptzCurrent.tiltAngle||ptzCurrent.zoomMultiple">
                                                                                                                            <span>
                                                                                                                              {{ $t('SystemParams.GB28181Server.PTPanAngle') }} {{ ptzCurrent.panAngle||'--' }}° / {{ $t('SystemParams.GB28181Server.PTTiltAngle') }} {{ ptzCurrent.tiltAngle||'--' }}° / {{ $t('SystemParams.GB28181Server.PTZZoomMultiple') }} {{ ptzCurrent.zoomMultiple||'--' }}
                                                                                                                            </span>
                                                                                                                          </template>
                                                                                                                          <template v-else>
                                                                                                                            <span>
                                                                                                                              --</span>
                                                                                                                            </template>
                                                                                                                          </div>
                                                                                                                          <div class="gb-ptz-inputs">
                                                                                                                            <a-input-number style="width: 115px" size="small" :placeholder="$t('SystemParams.GB28181Server.PTPanAngle')" v-model="ptzPrecise.pan">
                                                                                                                            </a-input-number>
                                                                                                                            <a-input-number style="width: 115px" size="small" :placeholder="$t('SystemParams.GB28181Server.PTTiltAngle')" v-model="ptzPrecise.tilt">
                                                                                                                            </a-input-number>
                                                                                                                            <a-input-number style="width: 115px" size="small" :placeholder="$t('SystemParams.GB28181Server.PTZZoomMultiple')" v-model="ptzPrecise.zoom">
                                                                                                                            </a-input-number>
                                                                                                                            <a-button size="small" type="primary" :loading="ptzSubmitting" @click="submitPTZPrecise">
                                                                                                                              {{ $t('SystemParams.GB28181Server.PTZPreciseGo') }}</a-button>
                                                                                                                            </div>
                                                                                                                          </div>
                                                                                                                        </div>
                                                                                                                      </div>
                                                                                                                      <template v-if="playerVisible&amp;&amp;ptzDeviceId">
                                                                                                                        <GB28181TalkPanel :device-id="ptzDeviceId" @change="onTalkChange">
                                                                                                                        </GB28181TalkPanel>
                                                                                                                      </template>
                                                                                                                    </a-modal>
                                                                                                                    <a-modal :title="$t('SystemParams.GB28181Server.EventCenter')" :width="1000" :footer="null" :destroyOnClose="true" v-model="eventVisible">
                                                                                                                      <div class="gb-event-toolbar">
                                                                                                                        <a-select style="width: 260px" size="small" allow-clear="" :placeholder="$t('SystemParams.GB28181Server.AllDevices')" v-model="eventDeviceId">
                                                                                                                          <template v-for="item in devices">
                                                                                                                            <a-select-option :value="item.deviceId" :key="item.deviceId">
                                                                                                                              {{ item.deviceId }}</a-select-option>
                                                                                                                            </template>
                                                                                                                          </a-select>
                                                                                                                          <a-select style="width: 160px" size="small" v-model="eventType">
                                                                                                                            <a-select-option value="MobilePosition">
                                                                                                                              MobilePosition</a-select-option>
                                                                                                                              <a-select-option value="Alarm">
                                                                                                                                Alarm</a-select-option>
                                                                                                                                <a-select-option value="Catalog">
                                                                                                                                  Catalog</a-select-option>
                                                                                                                                </a-select>
                                                                                                                                <a-button size="small" type="primary" :disabled="!eventDeviceId||subscribeLoading" @click="subscribeEvent">
                                                                                                                                  {{ $t('SystemParams.GB28181Server.SubscribeEvent') }}</a-button>
                                                                                                                                  <a-button size="small" icon="reload" @click="loadEventData">
                                                                                                                                    {{ $t('SystemParams.GB28181Server.Refresh') }}</a-button>
                                                                                                                                  </div>
                                                                                                                                  <template v-if="latestPosition">
                                                                                                                                    <div class="gb-latest-position">
                                                                                                                                      {{ $t('SystemParams.GB28181Server.LatestPosition') }}: {{ latestPosition.DeviceID }} / {{ latestPosition.ChannelID }} — {{ latestPosition.Longitude }}, {{ latestPosition.Latitude }} ({{ formatTime(latestPosition.HappenTime) }})
                                                                                                                                    </div>
                                                                                                                                  </template>
                                                                                                                                  <a-tabs size="small" v-model="eventTab">
                                                                                                                                    <a-tab-pane :tab="$t('SystemParams.GB28181Server.AlarmChannel')" key="alarm">
                                                                                                                                      <a-table row-key="ID" size="small" :columns="alarmEventColumns" :data-source="alarmEvents" :pagination="{pageSize:10}" :loading="eventLoading">
                                                                                                                                        <template #happenTime="slotScope">
                                                                                                                                          {{ formatTime(slotScope) }}</template>
                                                                                                                                        </a-table>
                                                                                                                                      </a-tab-pane>
                                                                                                                                      <a-tab-pane :tab="$t('SystemParams.GB28181Server.PositionReport')" key="position">
                                                                                                                                        <a-table row-key="ID" size="small" :columns="positionColumns" :data-source="positionEvents" :pagination="{pageSize:10}" :loading="eventLoading">
                                                                                                                                          <template #happenTime="slotScope">
                                                                                                                                            {{ formatTime(slotScope) }}</template>
                                                                                                                                          </a-table>
                                                                                                                                        </a-tab-pane>
                                                                                                                                      </a-tabs>
                                                                                                                                    </a-modal>
                                                                                                                                    <a-modal :title="channelAnalysisTitle" :width="560" :mask-closable="false" :destroyOnClose="true" v-model="channelAnalysisVisible" @cancel="closeChannelAnalysis">
                                                                                                                                      <a-alert style="margin-bottom: 12px" type="info" show-icon="" :message="$t('SystemParams.GB28181Server.ChannelAnalysisHint')">
                                                                                                                                      </a-alert>
                                                                                                                                      <a-spin :spinning="channelAnalysisLoading">
                                                                                                                                        <div class="gb-analysis-row">
                                                                                                                                          <div class="gb-analysis-label">
                                                                                                                                            {{ $t('SystemParams.GB28181Server.ChannelAnalysisModels') }}</div>
                                                                                                                                            <template v-if="channelAnalysisModels.length">
                                                                                                                                              <a-checkbox-group class="gb-analysis-models" v-model="channelAnalysisSelected">
                                                                                                                                                <template v-for="item in channelAnalysisModels">
                                                                                                                                                  <a-checkbox :value="item.name" :disabled="!item.enabled" :key="item.name">
                                                                                                                                                    {{ item.name }}
                                                                                                                                                    <template v-if="!(item.enabled)">
                                                                                                                                                      <span class="gb-analysis-model-disabled">
                                                                                                                                                        ({{ $t('SystemParams.GB28181Server.ChannelAnalysisModelDisabled') }})
                                                                                                                                                      </span>
                                                                                                                                                    </template>
                                                                                                                                                  </a-checkbox>
                                                                                                                                                </template>
                                                                                                                                              </a-checkbox-group>
                                                                                                                                            </template>
                                                                                                                                            <template v-else>
                                                                                                                                              <div class="gb-analysis-empty">
                                                                                                                                                {{ $t('SystemParams.GB28181Server.ChannelAnalysisNoModels') }}
                                                                                                                                              </div>
                                                                                                                                            </template>
                                                                                                                                          </div>
                                                                                                                                          <div class="gb-analysis-row">
                                                                                                                                            <div class="gb-analysis-label">
                                                                                                                                              {{ $t('SystemParams.GB28181Server.ChannelAnalysisEnabled') }}
                                                                                                                                            </div>
                                                                                                                                            <a-switch size="small" v-model="channelAnalysisEnabled">
                                                                                                                                            </a-switch>
                                                                                                                                          </div>
                                                                                                                                          <template v-if="channelAnalysisState">
                                                                                                                                            <div class="gb-analysis-state">
                                                                                                                                              <span>
                                                                                                                                                {{ $t('SystemParams.GB28181Server.ChannelAnalysisCurrent') }}：
                                                                                                                                              </span>
                                                                                                                                              <a-tag style="margin-right: 4px" :color="analysisTagColor(channelAnalysisState)">
                                                                                                                                                {{ analysisTagLabel(channelAnalysisState) }}</a-tag>
                                                                                                                                                <span>
                                                                                                                                                  {{ analysisModelsText(channelAnalysisState) }}</span>
                                                                                                                                                </div>
                                                                                                                                              </template>
                                                                                                                                            </a-spin>
                                                                                                                                            <template slot="footer">
                                                                                                                                              <template v-if="channelAnalysisConfigured">
                                                                                                                                                <a-popconfirm :title="$t('SystemParams.GB28181Server.ChannelAnalysisDeleteConfirm')" @confirm="deleteChannelAnalysis">
                                                                                                                                                  <a-button style="float: left" type="danger" :loading="channelAnalysisSaving">
                                                                                                                                                    {{ $t('SystemParams.GB28181Server.ChannelAnalysisClear') }}</a-button>
                                                                                                                                                  </a-popconfirm>
                                                                                                                                                </template>
                                                                                                                                                <a-button @click="closeChannelAnalysis">
                                                                                                                                                  {{ $t('SystemParams.GB28181Server.ChannelAnalysisCancel') }}</a-button>
                                                                                                                                                  <a-button type="primary" :loading="channelAnalysisSaving" @click="saveChannelAnalysis">
                                                                                                                                                    {{ $t('SystemParams.GB28181Server.ChannelAnalysisConfirm') }}
                                                                                                                                                  </a-button>
                                                                                                                                                </template>
                                                                                                                                              </a-modal>
                                                                                                                                            </a-card>
</template>

<script>import { interopDefault } from "@/utils/runtime.js";
import objectSpread from "@babel/runtime/helpers/esm/objectSpread2";
import * as systemApi from "@/api/services/systemApi.js";
import * as easyPlayer from "@/components/video/EasyPlayer.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
import hls2 from "hls.js";
import IndexComponent from "@/views/device/deviceLibraryConfig.vue";
const computedValue = interopDefault(easyPlayer);
const computedValue2 = hls2;
var componentOptions = componentNormalizer.normalizeComponent({}, function () {
    var componentInstance = this,
      cValue = componentInstance._self._c;
    return cValue("div", {
      staticClass: "gb-webrtc-player"
    }, [cValue("video", {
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
    }), componentInstance.message ? cValue("div", {
      staticClass: "gb-webrtc-msg"
    }, [componentInstance._v(componentInstance._s(componentInstance.message))]) : componentInstance._e()]);
  }, [], false, null, "164ba378", null).exports,
  componentOptions2 = {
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
        var componentInstance2 = this;
        if (this.stop(), this.playUrl) {
          var videoValue = this.$refs.video;
          if (videoValue) {
            if (this.message = "", computedValue2.a.isSupported()) {
              var aInstance = new computedValue2.a({
                enableWorker: false,
                lowLatencyMode: false,
                maxBufferLength: 10,
                liveSyncDurationCount: 3
              });
              this.hls = aInstance;
              var flagValue = false;
              aInstance.on(computedValue2.a.Events.ERROR, function (itemValue, record) {
                if (record && record.fatal) {
                  if (record.type === computedValue2.a.ErrorTypes.NETWORK_ERROR && !flagValue) return flagValue = true, void aInstance.startLoad();
                  if (record.type === computedValue2.a.ErrorTypes.MEDIA_ERROR && !flagValue) return flagValue = true, void aInstance.recoverMediaError();
                  componentInstance2.message = record.details || "HLS error";
                  componentInstance2.$emit("error", record);
                }
              });
              aInstance.on(computedValue2.a.Events.MANIFEST_PARSED, function () {
                videoValue.play().catch(function () {});
              });
              aInstance.loadSource(this.playUrl);
              aInstance.attachMedia(videoValue);
              videoValue.play().catch(function () {});
            } else videoValue.canPlayType("application/vnd.apple.mpegurl") ? (videoValue.src = this.playUrl, videoValue.play().catch(function () {})) : (this.message = "HLS not supported", this.$emit("error", new Error(this.message)));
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
          } catch (localValue) {}
          this.hls = null;
        }
        var videoValue2 = this.$refs.video;
        videoValue2 && (videoValue2.removeAttribute("src"), videoValue2.load());
      }
    }
  };
const detectionClassLabels = {
  CN: { face: "人脸", person: "人员", smoke: "烟雾", fire: "火灾", helmet: "安全帽", no_helmet: "未戴安全帽" },
  HK: { face: "人臉", person: "人員", smoke: "煙霧", fire: "火災", helmet: "安全帽", no_helmet: "未戴安全帽" },
  US: { face: "face", person: "person", smoke: "smoke", fire: "fire", helmet: "helmet", no_helmet: "no helmet" }
};
function translateDetectionClass(value, locale) {
  const dict = detectionClassLabels[locale] || detectionClassLabels.CN;
  return dict[value] || value;
}
var componentOptions3 = {
  name: "VideoDetectionOverlay",
  props: {
    deviceUuid: { type: String, default: "" },
    videoUrl: { type: String, default: "" },
    active: { type: Boolean, default: true }
  },
  data: function () {
    return {
      analysisWidth: 0,
      analysisHeight: 0,
      detections: [],
      clearTimer: null,
      pendingMessages: [],
      applyTimer: null
    };
  },
  computed: {
    targetDeviceUuid: function () {
      if (this.deviceUuid) return this.deviceUuid;
      if (typeof this.videoUrl !== "string") return "";
      var match = this.videoUrl.match(/\/webrtcstream\/([^/?#]+)/i);
      if (match) {
        try {
          return decodeURIComponent(match[1]);
        } catch (e) {
          return match[1];
        }
      }
      var hdlMatch = this.videoUrl.match(/\/hdl\/([^?#]+?)(?:\.flv)?(?:[?#]|$)/i);
      if (!hdlMatch) return "";
      var parts = hdlMatch[1].split("/").filter(Boolean);
      var last = parts.length ? parts[parts.length - 1] : "";
      try {
        return decodeURIComponent(last.replace(/\.flv$/i, ""));
      } catch (e) {
        return last.replace(/\.flv$/i, "");
      }
    },
    visible: function () {
      return this.active && this.analysisWidth > 0 && this.analysisHeight > 0 && this.detections.length > 0;
    }
  },
  watch: {
    targetDeviceUuid: function () {
      this.clearDetections();
    },
    active: function (value) {
      if (!value) this.clearDetections();
    }
  },
  mounted: function () {
    this.$EventBus.$on("VideoDetections", this.onVideoDetections);
  },
  beforeDestroy: function () {
    this.$EventBus.$off("VideoDetections", this.onVideoDetections);
    this.clearDetections();
  },
  methods: {
    onVideoDetections: function (message) {
      if (this.active && message && this.targetDeviceUuid && String(message.DeviceUuid) === String(this.targetDeviceUuid)) {
        var playbackLatency = this.estimatePlaybackLatencyMs();
        var messageTime = Date.parse(message.at);
        var elapsed = Number.isFinite(messageTime) ? Date.now() - messageTime : 0;
        if (!Number.isFinite(elapsed) || elapsed < 0 || elapsed > 15000) elapsed = 0;
        var delay = Math.max(0, Math.min(15000, playbackLatency - elapsed));
        if (delay < 80) {
          this.applyDetectionMessage(message);
        } else {
          this.pendingMessages.push({ applyAt: Date.now() + delay, message: message });
          this.pendingMessages.sort(function (a, b) {
            return a.applyAt - b.applyAt;
          });
          if (this.pendingMessages.length > 20) this.pendingMessages = this.pendingMessages.slice(-20);
          this.schedulePendingApply();
        }
      }
    },
    findPlayerVideo: function () {
      for (var node = this.$el && this.$el.parentElement, depth = 0; node && depth < 4; depth++) {
        var videos = node.querySelectorAll ? node.querySelectorAll("video") : [];
        for (var i = 0; i < videos.length; i++) {
          var video = videos[i];
          if (video && video.readyState >= 2 && video.clientWidth > 0 && video.clientHeight > 0) return video;
        }
        node = node.parentElement;
      }
      return null;
    },
    estimatePlaybackLatencyMs: function () {
      var video = this.findPlayerVideo();
      if (!video) return 0;
      var latency = 250;
      try {
        var buffered = video.buffered;
        if (buffered && buffered.length > 0) {
          var ahead = buffered.end(buffered.length - 1) - video.currentTime;
          if (Number.isFinite(ahead) && ahead > 0 && ahead < 30) latency += 1000 * ahead;
        }
      } catch (e) {
        return latency;
      }
      return latency;
    },
    schedulePendingApply: function () {
      if (this.applyTimer) {
        clearTimeout(this.applyTimer);
        this.applyTimer = null;
      }
      if (this.pendingMessages.length) {
        var wait = Math.max(0, this.pendingMessages[0].applyAt - Date.now());
        this.applyTimer = setTimeout(this.flushPendingMessages, wait);
      }
    },
    flushPendingMessages: function () {
      this.applyTimer = null;
      var now = Date.now();
      var latest = null;
      while (this.pendingMessages.length && this.pendingMessages[0].applyAt <= now) latest = this.pendingMessages.shift().message;
      if (latest) this.applyDetectionMessage(latest);
      if (this.pendingMessages.length) this.schedulePendingApply();
    },
    applyDetectionMessage: function (message) {
      var width = Number(message.width);
      var height = Number(message.height);
      this.analysisWidth = Number.isFinite(width) && width > 0 ? width : 0;
      this.analysisHeight = Number.isFinite(height) && height > 0 ? height : 0;
      this.detections = Array.isArray(message.detections) ? message.detections : [];
      if (this.clearTimer) clearTimeout(this.clearTimer);
      this.clearTimer = setTimeout(this.clearDetections, 5000);
    },
    clearDetections: function () {
      if (this.clearTimer) {
        clearTimeout(this.clearTimer);
        this.clearTimer = null;
      }
      if (this.applyTimer) {
        clearTimeout(this.applyTimer);
        this.applyTimer = null;
      }
      this.pendingMessages = [];
      this.analysisWidth = 0;
      this.analysisHeight = 0;
      this.detections = [];
    },
    detectionKey: function (detection, index) {
      return [detection.modelName, detection.classId, detection.x1, detection.y1, index].join("-");
    },
    detectionLabel: function (detection) {
      var className = detection.className || detection.modelName || "object";
      return translateDetectionClass(className, this.$i18n && this.$i18n.locale) + " " + Math.round(100 * (Number(detection.confidence) || 0)) + "%";
    }
  },
  render: function (createElement) {
    if (!this.visible) return createElement("div", { staticClass: "video-detection-overlay" });
    return createElement("svg", {
      staticClass: "video-detection-overlay",
      attrs: {
        viewBox: "0 0 " + this.analysisWidth + " " + this.analysisHeight,
        preserveAspectRatio: "none",
        "aria-hidden": "true"
      }
    }, this.detections.map(function (detection, index) {
      return createElement("g", { key: this.detectionKey(detection, index) }, [
        createElement("rect", {
          staticClass: "video-detection-box",
          attrs: {
            x: detection.x1,
            y: detection.y1,
            width: Math.max(0, detection.x2 - detection.x1),
            height: Math.max(0, detection.y2 - detection.y1)
          }
        }),
        createElement("text", {
          staticClass: "video-detection-label",
          attrs: {
            x: detection.x1,
            y: Math.max(14, detection.y1 - 4)
          }
        }, [this.detectionLabel(detection)])
      ]);
    }, this));
  }
};
export default {
  name: "GB28181DeviceManager",
  components: {
    LivePlayer: computedValue.a,
    GB28181WebRTCPlayer: componentOptions,
    GB28181HLSPlayer: componentOptions2,
    GB28181TalkPanel: IndexComponent,
    VideoDetectionOverlay: componentOptions3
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
        customRender: function (currentValue, longitudeValue) {
          return longitudeValue.longitude && longitudeValue.latitude ? "".concat(longitudeValue.longitude, ", ").concat(longitudeValue.latitude) : "";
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
        customRender: function (fieldValue, longitudeValue2) {
          return longitudeValue2.longitude && longitudeValue2.latitude ? "".concat(longitudeValue2.longitude, ", ").concat(longitudeValue2.latitude) : "";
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
    playerVisible: function (entryValue) {
      entryValue || (this.playerUrl = "", this.playerTitle = "", this.playerError = "");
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
      return this.devices.filter(function (item) {
        return !!item.online;
      }).length;
    },
    offlineDeviceCount: function () {
      return this.devices.length - this.onlineDeviceCount;
    },
    filteredDevices: function () {
      var normalizedText = this.deviceKeyword.trim().toLowerCase(),
        deviceStatusFilterValue = this.deviceStatusFilter;
      return this.devices.filter(function (item2) {
        return !("online" === deviceStatusFilterValue && !item2.online) && ("offline" !== deviceStatusFilterValue || !item2.online) && (!normalizedText || String(item2.deviceId || "").toLowerCase().indexOf(normalizedText) >= 0 || String(item2.ip || "").toLowerCase().indexOf(normalizedText) >= 0 || String(item2.contactIp || "").toLowerCase().indexOf(normalizedText) >= 0);
      });
    },
    pagedDevices: function () {
      return this.filteredDevices.slice((this.devicePage - 1) * this.devicePageSize, this.devicePage * this.devicePageSize);
    },
    filteredChannels: function () {
      if (this.status.channelPaged) return this.channels;
      var selectedDeviceIdValue = this.selectedDeviceId,
        normalizedText2 = this.channelKeyword.trim().toLowerCase();
      return this.channels.filter(function (item3) {
        return (!selectedDeviceIdValue || item3.deviceId === selectedDeviceIdValue || item3.parentId === selectedDeviceIdValue) && (!normalizedText2 || String(item3.deviceId || "").toLowerCase().indexOf(normalizedText2) >= 0 || String(item3.name || "").toLowerCase().indexOf(normalizedText2) >= 0 || String(item3.stream || "").toLowerCase().indexOf(normalizedText2) >= 0);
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
      var selectedValue = this.status.outputs || {},
        handleAction = function (dataValue) {
          return void 0 !== selectedValue[dataValue] ? !!selectedValue[dataValue] : "httpFlv" === dataValue;
        };
      return [{
        value: "httpFlv",
        label: "HTTP-FLV",
        disabled: false
      }, {
        value: "wsFlv",
        label: "WebSocket-FLV",
        disabled: !handleAction("wsFlv")
      }, {
        value: "hls",
        label: "HLS",
        disabled: !handleAction("hls")
      }, {
        value: "webrtc",
        label: "WebRTC",
        disabled: !handleAction("webrtc")
      }, {
        value: "rtmp",
        label: "RTMP",
        disabled: !handleAction("rtmp")
      }];
    },
    isLivePlayerProtocol: function () {
      return ["httpFlv", "wsFlv"].indexOf(this.playerProtocol) >= 0;
    },
    cascadeState: function () {
      var cascadeValue = this.health.cascade;
      if (!cascadeValue) return "-";
      var selectedValue2 = void 0 !== cascadeValue.enabled ? cascadeValue.enabled : cascadeValue.Enabled,
        selectedValue3 = void 0 !== cascadeValue.registered ? cascadeValue.registered : cascadeValue.Registered;
      return selectedValue2 ? selectedValue3 ? "OK" : "Registering" : "Disabled";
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
      var $tValue = this.$t("SystemParams.GB28181Server.ChannelAnalysisTitle"),
        channelAnalysisRecordValue = this.channelAnalysisRecord;
      if (!channelAnalysisRecordValue) return $tValue;
      var selectedValue4 = channelAnalysisRecordValue.name || channelAnalysisRecordValue.deviceId || channelAnalysisRecordValue.stream || "";
      return selectedValue4 ? $tValue + " - " + selectedValue4 : $tValue;
    },
    channelAnalysisState: function () {
      var channelAnalysisRecordValue2 = this.channelAnalysisRecord;
      return channelAnalysisRecordValue2 ? this.analysisOf(channelAnalysisRecordValue2) : null;
    }
  },
  created: function () {
    var componentInstance3 = this;
    this.loadStatus(true);
    this.refreshChannelAnalysisList();
    this.timer = setInterval(function () {
      componentInstance3.autoRefresh && componentInstance3.loadStatus();
    }, 10000);
    this.visibilityHandler = function () {
      "undefined" == typeof document || document.hidden || componentInstance3.loadStatus(true);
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
  methods: objectSpread({
    payloadOf: function (response) {
      return response && void 0 !== response.data ? response.data : response;
    },
    loadStatus: function (optionValue) {
      var componentInstance4 = this;
      this.loadingRequest ? this.pendingRefresh = true : !optionValue && "undefined" != typeof document && document.hidden || (this.loadingRequest = true, systemApi.getGb28181ServerStatus(this.statusQuery()).then(function (inputValue) {
        var payloadOfValue = componentInstance4.payloadOf(inputValue);
        payloadOfValue && payloadOfValue.code === 0 && payloadOfValue.result && (componentInstance4.applyStatus(payloadOfValue.result), componentInstance4.refreshChannelAnalysisList());
      }).catch(function () {}).then(function () {
        componentInstance4.loadingRequest = false;
        componentInstance4.pendingRefresh && (componentInstance4.pendingRefresh = false, componentInstance4.loadStatus(true));
      }));
    },
    statusQuery: function () {
      var channelOffsetRecord = {
        channelOffset: (this.channelPage - 1) * this.channelPageSize,
        channelLimit: this.channelPageSize
      };
      return this.selectedDeviceId && (channelOffsetRecord.deviceId = this.selectedDeviceId), this.channelKeyword.trim() && (channelOffsetRecord.channelKeyword = this.channelKeyword.trim()), channelOffsetRecord;
    },
    hashList: function (cellValue, lengthValue) {
      var numericValue = 2166136261,
        handleAction2 = function (rowValue) {
          for (var stringValue = String(null == rowValue ? "" : rowValue), numericValue4 = 0; numericValue4 < stringValue.length; numericValue4++) {
            numericValue ^= stringValue.charCodeAt(numericValue4);
            numericValue = Math.imul(numericValue, 16777619);
          }
        },
        selectedValue5 = cellValue || [];
      handleAction2(selectedValue5.length);
      for (var numericValue2 = 0; numericValue2 < selectedValue5.length; numericValue2++) for (var numericValue2Value = selectedValue5[numericValue2], numericValue3 = 0; numericValue3 < lengthValue.length; numericValue3++) handleAction2(numericValue2Value[lengthValue[numericValue3]]);
      return numericValue >>> 0;
    },
    applyStatus: function (devicesValue) {
      var hashListValue = this.hashList(devicesValue.devices, ["deviceId", "online", "channels", "ip"]),
        hashListValue2 = this.hashList(devicesValue.channels, ["deviceId", "status", "name"]),
        selectedValue6 = hashListValue !== this.deviceSignature || !this.statusInitialized,
        selectedValue7 = hashListValue2 !== this.channelSignature || !this.statusInitialized,
        localValue2 = !!devicesValue.channelPaged;
      this.statusInitialized = true;
      this.deviceSignature = hashListValue;
      this.channelSignature = hashListValue2;
      this.status.running = devicesValue.running;
      this.status.lastError = devicesValue.lastError;
      this.status.onlineDevices = devicesValue.onlineDevices;
      this.status.totalDevices = devicesValue.totalDevices;
      this.status.totalChannels = devicesValue.totalChannels;
      this.status.allChannels = devicesValue.allChannels;
      this.status.channelPaged = localValue2;
      this.status.health = devicesValue.health || {};
      this.status.outputs = devicesValue.outputs || {};
      selectedValue6 && (this.status.devices = devicesValue.devices || [], this.rebuildDeviceIndex());
      (localValue2 || selectedValue7) && (this.status.channels = devicesValue.channels || [], this.channelRowCache = {});
    },
    rebuildDeviceIndex: function () {
      for (var resultRecord = {}, selectedValue8 = this.status.devices || [], numericValue5 = 0; numericValue5 < selectedValue8.length; numericValue5++) resultRecord[selectedValue8[numericValue5].deviceId] = !!selectedValue8[numericValue5].online;
      this.deviceOnlineMap = resultRecord;
    },
    showTotal: function (payloadValue) {
      return function (valueA) {
        return payloadValue + ": " + valueA;
      };
    },
    onDeviceKeywordChange: function () {
      this.devicePage = 1;
    },
    onDeviceStatusFilterChange: function () {
      var componentInstance5 = this;
      this.devicePage = 1;
      this.selectedDeviceId && !this.filteredDevices.some(function (item4) {
        return item4.deviceId === componentInstance5.selectedDeviceId;
      }) && this.selectDevice("");
    },
    onChannelKeywordChange: function () {
      var componentInstance6 = this;
      this.channelPage = 1;
      this.status.channelPaged && (this.channelSearchTimer && clearTimeout(this.channelSearchTimer), this.channelSearchTimer = setTimeout(function () {
        componentInstance6.channelSearchTimer = null;
        componentInstance6.loadStatus(true);
      }, 300));
    },
    onDevicePageChange: function (valueB, valueC) {
      this.devicePage = valueB;
      this.devicePageSize = valueC;
    },
    onChannelPageChange: function (valueD, valueE) {
      this.channelPage = valueD;
      this.channelPageSize = valueE;
      this.status.channelPaged && this.loadStatus(true);
    },
    onAutoRefreshChange: function (valueF) {
      this.autoRefresh = valueF;
    },
    selectDevice: function (valueG) {
      this.selectedDeviceId = this.selectedDeviceId === valueG ? "" : valueG;
      this.channelPage = 1;
      this.status.channelPaged && this.loadStatus(true);
    },
    channelRowProps: function (streamValue) {
      var componentInstance7 = this,
        selectedValue9 = streamValue.stream || streamValue.deviceId,
        selectedValue9Value = this.channelRowCache[selectedValue9];
      if (!selectedValue9Value) {
        var localValue3 = streamValue;
        selectedValue9Value = {
          on: {
            click: function () {
              return componentInstance7.playChannel(localValue3);
            }
          }
        };
        this.channelRowCache[selectedValue9] = selectedValue9Value;
      }
      return selectedValue9Value;
    },
    channelRowClass: function (deviceIdValue) {
      return this.playerVisible && this.playerRecord && this.playerRecord.deviceId === deviceIdValue.deviceId ? "gb-device-row-selected" : "";
    },
    formatTime: function (valueH) {
      return valueH ? String(valueH).replace("T", " ").slice(0, 19) : "-";
    },
    unregister: function (deviceIdValue2) {
      var componentInstance8 = this;
      systemApi.gb28181ServerUnregisterDevice({
        deviceId: deviceIdValue2.deviceId
      }).then(function (valueJ) {
        var payloadOfValue2 = componentInstance8.payloadOf(valueJ);
        payloadOfValue2 && payloadOfValue2.code === 0 ? (componentInstance8.$message.success(componentInstance8.$t("SystemParams.GB28181Server.Unregister") + " OK"), componentInstance8.selectedDeviceId === deviceIdValue2.deviceId && (componentInstance8.selectedDeviceId = "", componentInstance8.channelPage = 1), componentInstance8.loadStatus(true)) : componentInstance8.$message.error(payloadOfValue2 && payloadOfValue2.result || "error");
      }).catch(function () {
        componentInstance8.$message.error("error");
      });
    },
    buildStreamUrl: function (parentIdValue, valueK) {
      var itemList = [];
      parentIdValue.parentId && parentIdValue.parentId !== parentIdValue.deviceId && itemList.push(parentIdValue.parentId);
      itemList.push(parentIdValue.deviceId || parentIdValue.stream);
      var joinedText = itemList.map(function (item5) {
          return encodeURIComponent(item5);
        }).join("/"),
        originValue = window.location.origin;
      switch (valueK || this.playerProtocol) {
        case "wsFlv":
          return originValue.replace(/^http/i, "ws") + "/gb28181/ws/" + joinedText + ".flv";
        case "hls":
          return originValue + "/gb28181/hls/" + joinedText + "/index.m3u8";
        case "webrtc":
          return originValue + "/gb28181/webrtc/" + joinedText;
        case "rtmp":
          return "rtmp://" + window.location.hostname + ":1935/live/" + joinedText;
        default:
          return originValue + "/gb28181/hdl/" + joinedText + ".flv";
      }
    },
    isVideoChannel: function (videoValue3) {
      if (!videoValue3) return false;
      if (Object.prototype.hasOwnProperty.call(videoValue3, "video")) return !!videoValue3.video;
      var stringValue2 = String(videoValue3.deviceId || "");
      if (!/^\d{20}$/.test(stringValue2)) return true;
      var derivedList = stringValue2.slice(10, 13);
      return "131" === derivedList || "132" === derivedList;
    },
    channelAnalysisKey: function (deviceIdValue3) {
      return deviceIdValue3 ? String(deviceIdValue3.deviceId || deviceIdValue3.stream || "") : "";
    },
    errorTextOf: function (resultValue) {
      return resultValue ? "string" == typeof resultValue.result && resultValue.result ? resultValue.result : "string" == typeof resultValue.msg && resultValue.msg ? resultValue.msg : "" : "";
    },
    applyChannelAnalysisList: function (listValue) {
      var resultRecord2 = {};
      (listValue && Array.isArray(listValue.list) ? listValue.list : []).forEach(function (item6) {
        item6 && item6.channelId && (resultRecord2[String(item6.channelId)] = item6);
      });
      this.channelAnalysisMap = resultRecord2;
      this.channelAnalysisModels = listValue && Array.isArray(listValue.models) ? listValue.models : [];
    },
    refreshChannelAnalysisList: function () {
      var componentInstance9 = this;
      this.channelAnalysisRequesting || (this.channelAnalysisRequesting = true, systemApi.gb28181ChannelAnalysisList({}).then(function (valueL) {
        var payloadOfValue3 = componentInstance9.payloadOf(valueL);
        payloadOfValue3 && payloadOfValue3.code === 0 && payloadOfValue3.result && (componentInstance9.applyChannelAnalysisList(payloadOfValue3.result), componentInstance9.channelAnalysisRecord && (componentInstance9.channelAnalysisConfigured = !!componentInstance9.analysisOf(componentInstance9.channelAnalysisRecord)));
      }).catch(function () {}).then(function () {
        componentInstance9.channelAnalysisRequesting = false;
      }));
    },
    analysisOf: function (valueM) {
      var channelAnalysisKeyValue = this.channelAnalysisKey(valueM);
      return channelAnalysisKeyValue && this.channelAnalysisMap[channelAnalysisKeyValue] || null;
    },
    analysisTagLabel: function (enabledValue) {
      return enabledValue ? enabledValue.enabled ? enabledValue.active ? this.$t("SystemParams.GB28181Server.ChannelAnalysisActive") : this.$t("SystemParams.GB28181Server.ChannelAnalysisConfigured") : this.$t("SystemParams.GB28181Server.ChannelAnalysisInactive") : "";
    },
    analysisTagColor: function (enabledValue2) {
      return enabledValue2 && enabledValue2.enabled ? enabledValue2.active ? "green" : "blue" : "";
    },
    analysisModelsText: function (modelsValue) {
      var selectedValue10 = modelsValue && Array.isArray(modelsValue.models) ? modelsValue.models : [];
      return selectedValue10.length ? selectedValue10.join(", ") : "-";
    },
    analysisTooltip: function (valueN) {
      return valueN ? this.analysisTagLabel(valueN) + ": " + this.analysisModelsText(valueN) : "";
    },
    openChannelAnalysis: function (valueP) {
      var componentInstance10 = this;
      if (this.isVideoChannel(valueP)) {
        this.channelAnalysisRecord = valueP;
        this.channelAnalysisVisible = true;
        this.channelAnalysisSaving = false;
        this.channelAnalysisLoading = true;
        var channelAnalysisKeyValue2 = this.channelAnalysisKey(valueP),
          channelAnalysisKeyValue2Value = this.channelAnalysisMap[channelAnalysisKeyValue2];
        this.channelAnalysisSelected = channelAnalysisKeyValue2Value && Array.isArray(channelAnalysisKeyValue2Value.models) ? channelAnalysisKeyValue2Value.models.slice() : [];
        this.channelAnalysisEnabled = !channelAnalysisKeyValue2Value || !!channelAnalysisKeyValue2Value.enabled;
        this.channelAnalysisConfigured = !!channelAnalysisKeyValue2Value;
        systemApi.gb28181ChannelAnalysisList({}).then(function (valueQ) {
          var payloadOfValue4 = componentInstance10.payloadOf(valueQ);
          if (payloadOfValue4 && payloadOfValue4.code === 0 && payloadOfValue4.result) {
            componentInstance10.applyChannelAnalysisList(payloadOfValue4.result);
            var channelAnalysisKeyValue2Value2 = componentInstance10.channelAnalysisMap[channelAnalysisKeyValue2];
            componentInstance10.channelAnalysisSelected = channelAnalysisKeyValue2Value2 && Array.isArray(channelAnalysisKeyValue2Value2.models) ? channelAnalysisKeyValue2Value2.models.slice() : [];
            componentInstance10.channelAnalysisEnabled = !channelAnalysisKeyValue2Value2 || !!channelAnalysisKeyValue2Value2.enabled;
            componentInstance10.channelAnalysisConfigured = !!channelAnalysisKeyValue2Value2;
          } else componentInstance10.$message && componentInstance10.$message.error(componentInstance10.errorTextOf(payloadOfValue4) || componentInstance10.$t("SystemParams.GB28181Server.ChannelAnalysisLoadFailed"));
        }).catch(function () {
          componentInstance10.$message && componentInstance10.$message.error(componentInstance10.$t("SystemParams.GB28181Server.ChannelAnalysisLoadFailed"));
        }).then(function () {
          componentInstance10.channelAnalysisLoading = false;
        });
      }
    },
    closeChannelAnalysis: function () {
      this.channelAnalysisVisible = false;
    },
    saveChannelAnalysis: function () {
      var componentInstance11 = this,
        channelAnalysisRecordValue3 = this.channelAnalysisRecord;
      if (channelAnalysisRecordValue3 && !this.channelAnalysisSaving) {
        var resultRecord3 = {};
        this.channelAnalysisModels.forEach(function (item7) {
          item7 && item7.enabled && (resultRecord3[item7.name] = true);
        });
        var derivedList2 = (this.channelAnalysisSelected || []).filter(function (item8) {
            return resultRecord3[item8];
          }),
          localValue4 = !!this.channelAnalysisEnabled;
        if (!localValue4 || derivedList2.length) {
          this.channelAnalysisSaving = true;
          var channelIdRecord = {
            channelId: channelAnalysisRecordValue3.deviceId || channelAnalysisRecordValue3.stream || "",
            deviceId: channelAnalysisRecordValue3.parentId || channelAnalysisRecordValue3.deviceId || "",
            channelName: channelAnalysisRecordValue3.name || "",
            models: derivedList2,
            enabled: localValue4
          };
          systemApi.gb28181ChannelAnalysisSet(channelIdRecord).then(function (valueR) {
            var payloadOfValue5 = componentInstance11.payloadOf(valueR);
            payloadOfValue5 && payloadOfValue5.code === 0 ? (componentInstance11.$message && componentInstance11.$message.success(componentInstance11.$t("SystemParams.GB28181Server.ChannelAnalysisSaveSuccess")), componentInstance11.channelAnalysisVisible = false, componentInstance11.refreshChannelAnalysisList()) : componentInstance11.$message && componentInstance11.$message.error(componentInstance11.errorTextOf(payloadOfValue5) || componentInstance11.$t("SystemParams.GB28181Server.ChannelAnalysisSaveFailed"));
          }).catch(function () {
            componentInstance11.$message && componentInstance11.$message.error(componentInstance11.$t("SystemParams.GB28181Server.ChannelAnalysisSaveFailed"));
          }).then(function () {
            componentInstance11.channelAnalysisSaving = false;
          });
        } else this.$message && this.$message.warning(this.$t("SystemParams.GB28181Server.ChannelAnalysisModelRequired"));
      }
    },
    deleteChannelAnalysis: function () {
      var componentInstance12 = this,
        channelAnalysisRecordValue4 = this.channelAnalysisRecord;
      channelAnalysisRecordValue4 && !this.channelAnalysisSaving && (this.channelAnalysisSaving = true, systemApi.gb28181ChannelAnalysisDelete({
        channelId: channelAnalysisRecordValue4.deviceId || channelAnalysisRecordValue4.stream || ""
      }).then(function (valueS) {
        var payloadOfValue6 = componentInstance12.payloadOf(valueS);
        payloadOfValue6 && payloadOfValue6.code === 0 ? (componentInstance12.$message && componentInstance12.$message.success(componentInstance12.$t("SystemParams.GB28181Server.ChannelAnalysisDeleteSuccess")), componentInstance12.channelAnalysisSelected = [], componentInstance12.channelAnalysisEnabled = false, componentInstance12.channelAnalysisConfigured = false, componentInstance12.channelAnalysisVisible = false, componentInstance12.refreshChannelAnalysisList()) : componentInstance12.$message && componentInstance12.$message.error(componentInstance12.errorTextOf(payloadOfValue6) || componentInstance12.$t("SystemParams.GB28181Server.ChannelAnalysisDeleteFailed"));
      }).catch(function () {
        componentInstance12.$message && componentInstance12.$message.error(componentInstance12.$t("SystemParams.GB28181Server.ChannelAnalysisDeleteFailed"));
      }).then(function () {
        componentInstance12.channelAnalysisSaving = false;
      }));
    },
    isChannelOnline: function (recordData) {
      if (!recordData) return false;
      if (recordData.status && "OFF" === String(recordData.status).toUpperCase()) return false;
      var selectedValue11 = recordData.parentId || recordData.deviceId;
      return !Object.prototype.hasOwnProperty.call(this.deviceOnlineMap, selectedValue11) || !!this.deviceOnlineMap[selectedValue11];
    },
    playChannel: function (recordItem) {
      var componentInstance13 = this;
      if (this.isVideoChannel(recordItem)) {
        if (this.isChannelOnline(recordItem)) {
          var findValue = this.protocolOptions.find(function (item9) {
            return item9.value === componentInstance13.playerProtocol;
          });
          findValue && !findValue.disabled || (this.playerProtocol = "httpFlv");
          this.playerRecord = recordItem;
          this.ptzDeviceId = recordItem.stream || recordItem.deviceId || "";
          this.ptzCurrent = {
            panAngle: "",
            tiltAngle: "",
            zoomMultiple: ""
          };
          this.playerTitle = (recordItem.name || recordItem.deviceId || recordItem.stream) + " - " + this.$t("SystemParams.GB28181Server.PlayerTitle");
          this.playerError = "";
          this.playerUrl = "";
          this.$nextTick(function () {
            componentInstance13.playerUrl = componentInstance13.buildStreamUrl(recordItem, componentInstance13.playerProtocol);
            componentInstance13.playerVisible = true;
          });
        } else this.$message.warning(this.$t("SystemParams.GB28181Server.DeviceOfflineTip"));
      }
    },
    onProtocolChange: function (valueT) {
      var componentInstance14 = this;
      this.playerProtocol = valueT;
      this.playerError = "";
      this.playerVisible && this.playerRecord && (this.playerUrl = "", this.$nextTick(function () {
        componentInstance14.playerUrl = componentInstance14.buildStreamUrl(componentInstance14.playerRecord, valueT);
      }));
    },
    onPlayerError: function () {
      this.playerError = this.$t("SystemParams.GB28181Server.PlayFailedTip");
    },
    onPlayerPlay: function () {
      this.playerError = "";
    },
    retryPlay: function () {
      var componentInstance15 = this;
      if (this.loadStatus(true), this.playerRecord) this.playChannel(this.playerRecord);else {
        this.playerError = "";
        var playerUrlValue = this.playerUrl;
        this.playerUrl = "";
        this.$nextTick(function () {
          componentInstance15.playerUrl = playerUrlValue;
        });
      }
    },
    copyText: function (valueU) {
      var componentInstance16 = this;
      valueU && navigator.clipboard && navigator.clipboard.writeText && navigator.clipboard.writeText(valueU).then(function () {
        componentInstance16.$message.success(componentInstance16.$t("SystemParams.GB28181Server.CopyPlayUrl"));
      }).catch(function () {});
    },
    copyCurrentUrl: function () {
      this.copyText(this.playerUrl);
    },
    copyStreamURL: function (valueV) {
      this.copyText(this.buildStreamUrl(valueV));
    },
    editInDeviceLibrary: function (recordInfo, valueW) {
      var componentInstance17 = this;
      if (!this.editingInLibrary) {
        var selectedValue12 = valueW && recordInfo.parentId || recordInfo.deviceId,
          selectedValue13 = valueW ? recordInfo.deviceId : "",
          selectedValue14 = valueW ? recordInfo.name || recordInfo.deviceId : recordInfo.deviceId || "";
        this.editingInLibrary = true;
        systemApi.gb28181ServerImportDevice({
          deviceId: selectedValue12,
          channelId: selectedValue13,
          name: selectedValue14
        }).then(function (valueX) {
          var payloadOfValue7 = componentInstance17.payloadOf(valueX);
          if (payloadOfValue7 && payloadOfValue7.code === 0) {
            var selectedValue15 = payloadOfValue7.result && payloadOfValue7.result.uuid;
            selectedValue15 ? componentInstance17.$router.push({
              path: "/DeviceLibraryConfig",
              query: {
                gbEditUuid: selectedValue15
              }
            }).catch(function () {}) : componentInstance17.$message && componentInstance17.$message.warning("设备已导入，但未返回设备UUID，请在设备管理中手动选择编辑");
          } else componentInstance17.$message && componentInstance17.$message.error(payloadOfValue7 && payloadOfValue7.result || "error");
        }).catch(function () {
          componentInstance17.$message && componentInstance17.$message.error("error");
        }).finally(function () {
          componentInstance17.editingInLibrary = false;
        });
      }
    },
    onPositionEvent: function (deviceIDValue) {
      deviceIDValue && deviceIDValue.DeviceID && (this.latestPosition = deviceIDValue, this.eventVisible && "position" === this.eventTab && this.loadPositionEvents());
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
      var componentInstance18 = this;
      this.eventLoading = true;
      systemApi.gb28181ServerAlarmEvents({
        deviceId: this.eventDeviceId || "",
        limit: 100
      }).then(function (valueY) {
        var payloadOfValue8 = componentInstance18.payloadOf(valueY);
        payloadOfValue8 && payloadOfValue8.code === 0 && Array.isArray(payloadOfValue8.result) && (componentInstance18.alarmEvents = payloadOfValue8.result);
      }).catch(function () {}).finally(function () {
        componentInstance18.eventLoading = false;
      });
    },
    loadPositionEvents: function () {
      var componentInstance19 = this;
      systemApi.gb28181ServerPositions({
        deviceId: this.eventDeviceId || "",
        limit: 100
      }).then(function (valueZ) {
        var payloadOfValue9 = componentInstance19.payloadOf(valueZ);
        payloadOfValue9 && payloadOfValue9.code === 0 && Array.isArray(payloadOfValue9.result) && (componentInstance19.positionEvents = payloadOfValue9.result);
      }).catch(function () {});
    },
    subscribeEvent: function () {
      var componentInstance20 = this;
      this.eventDeviceId && (this.subscribeLoading = true, systemApi.gb28181ServerSubscribeEvent({
        deviceId: this.eventDeviceId,
        event: this.eventType,
        duration: 3600
      }).then(function (valueAA) {
        var payloadOfValue10 = componentInstance20.payloadOf(valueAA);
        payloadOfValue10 && payloadOfValue10.code === 0 ? componentInstance20.$message && componentInstance20.$message.success(componentInstance20.$t("SystemParams.GB28181Server.SubscribeSuccess")) : componentInstance20.$message && componentInstance20.$message.error(payloadOfValue10 && payloadOfValue10.msg || componentInstance20.$t("SystemParams.GB28181Server.SubscribeFailed"));
      }).catch(function () {
        componentInstance20.$message && componentInstance20.$message.error(componentInstance20.$t("SystemParams.GB28181Server.SubscribeFailed"));
      }).finally(function () {
        componentInstance20.subscribeLoading = false;
      }));
    },
    onTalkChange: function (valueAB) {
      !valueAB && this.playerVisible && this.retryPlay();
    },
    onPTZPositionEvent: function (deviceIDValue2) {
      if (deviceIDValue2 && this.playerVisible) {
        var selectedValue16 = this.playerRecord && this.playerRecord.deviceId,
          ptzDeviceIdValue = this.ptzDeviceId;
        ptzDeviceIdValue && deviceIDValue2.DeviceID !== ptzDeviceIdValue && deviceIDValue2.ChannelID !== ptzDeviceIdValue && (!selectedValue16 || deviceIDValue2.DeviceID !== selectedValue16 && deviceIDValue2.ChannelID !== selectedValue16) || (this.ptzCurrent = {
          panAngle: deviceIDValue2.PanAngle || "",
          tiltAngle: deviceIDValue2.TiltAngle || "",
          zoomMultiple: deviceIDValue2.ZoomMultiple || ""
        });
      }
    },
    ptzSend: function (valueAC) {
      if (this.ptzDeviceId) {
        var selectedValue17 = Number(this.ptzSpeed) || 128,
          selectedValue18 = valueAC === 9 || valueAC === 10 ? Math.max(1, Math.min(15, Math.round(selectedValue17 / 17))) : 0;
        systemApi.gb28181ServerPtzControl({
          deviceId: this.ptzDeviceId,
          action: valueAC,
          pan: selectedValue17,
          tilt: selectedValue17,
          zoom: selectedValue18
        }).catch(function () {});
      }
    },
    ptzMove: function (valueAD) {
      var componentInstance21 = this;
      this.ptzRepeatTimer && (clearInterval(this.ptzRepeatTimer), this.ptzRepeatTimer = null);
      this.ptzSend(valueAD);
      this.ptzRepeatTimer = setInterval(function () {
        return componentInstance21.ptzSend(valueAD);
      }, 180);
    },
    ptzStop: function () {
      this.ptzRepeatTimer && (clearInterval(this.ptzRepeatTimer), this.ptzRepeatTimer = null);
      this.ptzSend(0);
    },
    submitPTZPrecise: function () {
      var componentInstance22 = this;
      if (this.ptzDeviceId) {
        var selectedValue19 = this.ptzPrecise || {};
        void 0 !== selectedValue19.pan || void 0 !== selectedValue19.tilt || void 0 !== selectedValue19.zoom ? (this.ptzSubmitting = true, systemApi.gb28181ServerPtzPreciseControl({
          deviceId: this.ptzDeviceId,
          panAngle: void 0 === selectedValue19.pan || null === selectedValue19.pan ? void 0 : String(selectedValue19.pan),
          tiltAngle: void 0 === selectedValue19.tilt || null === selectedValue19.tilt ? void 0 : String(selectedValue19.tilt),
          zoomMultiple: void 0 === selectedValue19.zoom || null === selectedValue19.zoom ? void 0 : String(selectedValue19.zoom)
        }).then(function (valueAE) {
          componentInstance22.ptzSubmitting = false;
          var payloadOfValue11 = componentInstance22.payloadOf(valueAE);
          payloadOfValue11 && payloadOfValue11.code === 0 ? componentInstance22.$message && componentInstance22.$message.success(componentInstance22.$t("SystemParams.GB28181Server.PTZSendSuccess")) : componentInstance22.$message && componentInstance22.$message.error(payloadOfValue11 && (payloadOfValue11.msg || payloadOfValue11.result) || "error");
        }).catch(function () {
          componentInstance22.ptzSubmitting = false;
          componentInstance22.$message && componentInstance22.$message.error("error");
        })) : this.$message && this.$message.warning(this.$t("SystemParams.GB28181Server.PTZPreciseTip"));
      }
    },
    queryPTZPosition: function () {
      var componentInstance23 = this;
      this.ptzDeviceId && systemApi.gb28181ServerPtzPositionQuery({
        deviceId: this.ptzDeviceId
      }).then(function (valueAF) {
        var payloadOfValue12 = componentInstance23.payloadOf(valueAF);
        payloadOfValue12 && payloadOfValue12.code === 0 ? componentInstance23.$message && componentInstance23.$message.success(componentInstance23.$t("SystemParams.GB28181Server.PTZQuerySent")) : componentInstance23.$message && componentInstance23.$message.error(payloadOfValue12 && (payloadOfValue12.msg || payloadOfValue12.result) || "error");
      }).catch(function () {});
    },
    onPTZSubscribeChange: function (valueAG) {
      var componentInstance24 = this;
      this.ptzDeviceId && systemApi.gb28181ServerPtzPositionSubscribe({
        deviceId: this.ptzDeviceId,
        interval: 0,
        duration: valueAG ? 3600 : 0
      }).then(function (valueAH) {
        var payloadOfValue13 = componentInstance24.payloadOf(valueAH);
        payloadOfValue13 && payloadOfValue13.code === 0 ? (componentInstance24.ptzPositionSubscribed = valueAG, componentInstance24.$message && componentInstance24.$message.success(componentInstance24.$t("SystemParams.GB28181Server.SubscribeSuccess"))) : componentInstance24.$message && componentInstance24.$message.error(payloadOfValue13 && (payloadOfValue13.msg || payloadOfValue13.result) || "error");
      }).catch(function () {
        componentInstance24.$message && componentInstance24.$message.error(componentInstance24.$t("SystemParams.GB28181Server.SubscribeFailed"));
      });
    }
  }, "formatTime", function (valueAJ) {
    if (!valueAJ) return "";
    var dateValue = new Date(valueAJ);
    if (isNaN(dateValue.getTime())) return String(valueAJ);
    var handleAction3 = function (valueAK) {
      return valueAK < 10 ? "0" + valueAK : "" + valueAK;
    };
    return "".concat(dateValue.getFullYear(), "-").concat(handleAction3(dateValue.getMonth() + 1), "-").concat(handleAction3(dateValue.getDate()), " ").concat(handleAction3(dateValue.getHours()), ":").concat(handleAction3(dateValue.getMinutes()), ":").concat(handleAction3(dateValue.getSeconds()));
  })
};</script>
<style>
.gb-webrtc-player[data-v-164ba378]{position:relative;width:100%;height:100%;background:#000}.gb-webrtc-video[data-v-164ba378]{width:100%;height:100%;-o-object-fit:contain;object-fit:contain}.gb-webrtc-msg[data-v-164ba378]{position:absolute;left:0;right:0;bottom:0;padding:8px 12px;background:rgba(0,0,0,.6);color:#ffccc7;font-size:12px}.gb-hls-player[data-v-7d8ebf71]{position:relative;width:100%;height:100%;background:#000}.gb-hls-video[data-v-7d8ebf71]{width:100%;height:100%;-o-object-fit:contain;object-fit:contain}.gb-hls-title[data-v-7d8ebf71]{position:absolute;top:8px;right:8px;padding:2px 8px;background:rgba(0,0,0,.6);color:#fff;font-size:12px;pointer-events:none}.gb-hls-msg[data-v-7d8ebf71]{position:absolute;left:0;right:0;bottom:0;padding:8px 12px;background:rgba(0,0,0,.6);color:#ffccc7;font-size:12px}.week-mode[data-v-1f1aa988]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-1f1aa988]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-1f1aa988]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-1f1aa988]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-1f1aa988]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-1f1aa988],.ant-select-dropdown-menu[data-v-1f1aa988],.ant-select-tree[data-v-1f1aa988]{-ms-overflow-style:none}.ant-cascader-menu[data-v-1f1aa988]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-1f1aa988]::-webkit-scrollbar,.ant-select-tree[data-v-1f1aa988]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-1f1aa988]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-1f1aa988]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-1f1aa988]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-1f1aa988]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-1f1aa988]::-webkit-scrollbar-track,.ant-select-tree[data-v-1f1aa988]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-1f1aa988]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-1f1aa988]::-webkit-scrollbar-button,.ant-select-tree[data-v-1f1aa988]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-1f1aa988]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-1f1aa988]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-1f1aa988]{pointer-events:none}#nprogress .bar[data-v-1f1aa988]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-1f1aa988]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-1f1aa988]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-1f1aa988]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-1f1aa988 .4s linear infinite;animation:nprogress-spinner-1f1aa988 .4s linear infinite}.nprogress-custom-parent[data-v-1f1aa988]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-1f1aa988],.nprogress-custom-parent #nprogress .spinner[data-v-1f1aa988]{position:absolute}@-webkit-keyframes nprogress-spinner-1f1aa988{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-1f1aa988{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.gb-talk-panel[data-v-1f1aa988]{background:#fff;border:1px solid #e8e8e8;border-radius:4px;padding:8px 10px;font-size:12px}.gb-talk-toolbar[data-v-1f1aa988]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-ms-flex-wrap:wrap;flex-wrap:wrap;gap:6px}.gb-talk-target[data-v-1f1aa988]{color:#999;max-width:180px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.gb-talk-state[data-v-1f1aa988]{color:#999}.gb-talk-state-active[data-v-1f1aa988]{color:#52c41a;font-weight:600}.gb-talk-error[data-v-1f1aa988]{color:#f5222d;margin-top:6px}.gb-talk-tip[data-v-1f1aa988]{color:#999;margin-top:4px}.video-detection-overlay[data-v-444c04d6]{position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none}.video-detection-box[data-v-444c04d6]{fill:none;stroke:#00ff00;stroke-width:1.5;vector-effect:non-scaling-stroke}.video-detection-label[data-v-444c04d6]{fill:#00ff00;stroke:#111;stroke-width:.5;paint-order:stroke;font-size:18px;font-weight:700}.gb-device-header[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;-webkit-box-align:start;-ms-flex-align:start;align-items:flex-start;-ms-flex-wrap:wrap;flex-wrap:wrap;gap:12px;margin-bottom:16px}.gb-device-title[data-v-8bbae7b6]{font-size:16px;font-weight:600}.gb-device-desc[data-v-8bbae7b6]{color:#999;font-size:12px;margin-top:6px}.gb-device-tools[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-ms-flex-wrap:wrap;flex-wrap:wrap;gap:12px}.gb-device-auto[data-v-8bbae7b6]{color:#666;font-size:12px}.gb-device-auto .ant-switch[data-v-8bbae7b6]{margin-right:6px}.gb-device-summary[data-v-8bbae7b6]{margin-bottom:12px}.gb-metric[data-v-8bbae7b6]{background:#fafafa;border:1px solid #f0f0f0;border-radius:4px;padding:12px 16px}.gb-metric-label[data-v-8bbae7b6]{color:#999;font-size:12px}.gb-metric-value[data-v-8bbae7b6]{font-size:20px;font-weight:600;margin-top:6px}.gb-probe[data-v-8bbae7b6]{color:#666;font-size:12px;background:#fafafa;border:1px solid #f0f0f0;border-radius:4px;padding:8px 12px}.gb-split[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:stretch;-ms-flex-align:stretch;align-items:stretch;gap:12px;margin-top:14px}.gb-split-pane[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;min-width:0;background:#fff;border:1px solid #f0f0f0;border-radius:4px;padding:12px}.gb-device-pane[data-v-8bbae7b6]{-webkit-box-flex:0;-ms-flex:0 0 380px;flex:0 0 380px}.gb-channel-pane[data-v-8bbae7b6]{-webkit-box-flex:1;-ms-flex:1 1 auto;flex:1 1 auto}.gb-pane-header[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;gap:8px;margin-bottom:10px}.gb-section-title[data-v-8bbae7b6]{font-size:14px;font-weight:600;color:#1f2d3d;line-height:18px;padding-left:10px;border-left:3px solid #1890ff}.gb-pane-scope[data-v-8bbae7b6]{color:#555;font-size:12px;max-width:55%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;background:#f5f5f5;border-radius:3px;padding:2px 8px}.gb-device-filter[data-v-8bbae7b6]{margin-bottom:10px}.gb-device-filter .ant-input[data-v-8bbae7b6]{width:100%}.gb-device-status-filter[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;margin-top:8px}.gb-device-status-filter .ant-radio-button-wrapper[data-v-8bbae7b6]{-webkit-box-flex:1;-ms-flex:1 1 0px;flex:1 1 0;padding:0 4px;text-align:center;white-space:nowrap}.gb-device-list[data-v-8bbae7b6]{-webkit-box-flex:1;-ms-flex:1 1 auto;flex:1 1 auto;height:420px;overflow-y:auto;padding-right:4px}.gb-device-item[data-v-8bbae7b6]{border:1px solid #f0f0f0;border-radius:4px;padding:8px 10px;margin-bottom:8px;cursor:pointer;-webkit-transition:border-color .2s,background .2s;transition:border-color .2s,background .2s}.gb-device-item[data-v-8bbae7b6]:hover{border-color:#91d5ff;background:#fafcff}.gb-device-item-active[data-v-8bbae7b6]{border-color:#1890ff;background:#e6f7ff}.gb-device-item-all[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between}.gb-device-item-title[data-v-8bbae7b6]{font-size:13px;font-weight:600;color:#1f2d3d}.gb-device-item-count[data-v-8bbae7b6]{color:#999;font-size:12px}.gb-device-item-head[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:6px}.gb-status-dot[data-v-8bbae7b6]{-webkit-box-flex:0;-ms-flex:none;flex:none;width:8px;height:8px;border-radius:50%}.gb-status-dot-online[data-v-8bbae7b6]{background:#52c41a}.gb-status-dot-offline[data-v-8bbae7b6]{background:#ff4d4f}.gb-device-item-code[data-v-8bbae7b6]{-webkit-box-flex:1;-ms-flex:1;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#1f2d3d;font-size:12px;font-weight:600}.gb-device-item-channels[data-v-8bbae7b6]{-webkit-box-flex:0;-ms-flex:none;flex:none;color:#1890ff;font-size:11px;background:#e6f7ff;border-radius:3px;padding:1px 6px}.gb-device-item-active .gb-device-item-channels[data-v-8bbae7b6]{background:#d0e9ff}.gb-device-item-foot[data-v-8bbae7b6],.gb-device-item-meta[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;gap:8px;margin-top:6px;color:#999;font-size:11px;white-space:nowrap}.gb-device-item-foot>span[data-v-8bbae7b6]:first-child{overflow:hidden;text-overflow:ellipsis}.gb-device-item-foot .gb-action-links[data-v-8bbae7b6]{font-size:12px}.gb-device-item-foot .ant-divider-vertical[data-v-8bbae7b6]{margin:0 6px}.gb-channel-filter[data-v-8bbae7b6]{color:#666;font-size:12px;margin-bottom:10px;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;-ms-flex-wrap:wrap;flex-wrap:wrap}.gb-channel-filter[data-v-8bbae7b6],.gb-channel-filter-left[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:12px}.gb-channel-filter-left[data-v-8bbae7b6]{min-width:0}.gb-action-links[data-v-8bbae7b6]{display:-webkit-inline-box;display:-ms-inline-flexbox;display:inline-flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;white-space:nowrap}.gb-table[data-v-8bbae7b6] .ant-table-content{overflow-x:auto}.gb-table[data-v-8bbae7b6] .ant-table-content table{min-width:1180px}.gb-table[data-v-8bbae7b6] .ant-table-tbody>tr>td,.gb-table[data-v-8bbae7b6] .ant-table-thead>tr>th{white-space:nowrap}.gb-pane-pager[data-v-8bbae7b6],.gb-table-pager[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-pack:end;-ms-flex-pack:end;justify-content:flex-end;padding-top:8px}.gb-device-row-selected[data-v-8bbae7b6]{background:#e6f7ff}.gb-channel-table[data-v-8bbae7b6] .ant-table-tbody>tr{cursor:pointer}@media (max-width:1200px){.gb-split[data-v-8bbae7b6]{-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column}.gb-device-pane[data-v-8bbae7b6]{-webkit-box-flex:0;-ms-flex:none;flex:none}.gb-device-list[data-v-8bbae7b6]{height:220px}}.gb-player-toolbar[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:10px;margin-bottom:10px;color:#666;font-size:12px}.gb-player-url[data-v-8bbae7b6]{-webkit-box-flex:1;-ms-flex:1;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#999;font-size:12px}.gb-player-url-inline[data-v-8bbae7b6]{margin-top:10px;color:#91d5ff;font-size:12px;word-break:break-all}.gb-ptz-panel[data-v-8bbae7b6]{margin-top:12px;border-top:1px solid #f0f0f0;padding-top:10px;color:#666;font-size:12px}.gb-ptz-toolbar[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:10px;-ms-flex-wrap:wrap;flex-wrap:wrap;margin-bottom:10px}.gb-ptz-target[data-v-8bbae7b6]{color:#999;max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.gb-ptz-body[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:start;-ms-flex-align:start;align-items:flex-start;gap:20px;-ms-flex-wrap:wrap;flex-wrap:wrap}.gb-ptz-pad[data-v-8bbae7b6]{width:190px}.gb-ptz-row[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;gap:4px;margin-bottom:4px}.gb-ptz-row .ant-btn[data-v-8bbae7b6]{width:60px;padding:0 2px}.gb-ptz-zoom[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;gap:4px}.gb-ptz-precise[data-v-8bbae7b6]{-webkit-box-flex:1;-ms-flex:1;flex:1;min-width:260px}.gb-ptz-readout[data-v-8bbae7b6]{margin-bottom:8px;color:#333}.gb-ptz-inputs[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;gap:6px;-ms-flex-wrap:wrap;flex-wrap:wrap;-webkit-box-align:center;-ms-flex-align:center;align-items:center}.gb-player-stage[data-v-8bbae7b6]{position:relative;width:100%;height:540px;background:#000;overflow:hidden}.gb-player-stage[data-v-8bbae7b6] .player-wrapper,.gb-player-stage[data-v-8bbae7b6] .video-js,.gb-player-stage[data-v-8bbae7b6] .video-wrapper{width:100%;height:100%}.gb-player-error[data-v-8bbae7b6]{position:absolute;top:0;left:0;right:0;bottom:0;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center;background:rgba(0,0,0,.75);color:#fff;font-size:14px;text-align:center;padding:20px}.gb-player-error[data-v-8bbae7b6],.gb-event-toolbar[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center}.gb-event-toolbar[data-v-8bbae7b6]{-ms-flex-wrap:wrap;flex-wrap:wrap;gap:8px;margin-bottom:12px}.gb-latest-position[data-v-8bbae7b6]{margin-bottom:12px;padding:8px 12px;background:#e6f7ff;border:1px solid #91d5ff;border-radius:4px;color:#0958d9;font-size:12px}.gb-channel-name-cell[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:4px;min-width:0}.gb-channel-name-text[data-v-8bbae7b6]{-webkit-box-flex:0;-ms-flex:0 1 auto;flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.gb-channel-analysis-tag[data-v-8bbae7b6]{-webkit-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto;margin:0;padding:0 4px;font-size:11px;line-height:16px}.gb-analysis-row[data-v-8bbae7b6]{margin-bottom:14px}.gb-analysis-label[data-v-8bbae7b6]{margin-bottom:8px;color:#333;font-weight:500}.gb-analysis-models[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;gap:6px;max-height:240px;overflow-y:auto}.gb-analysis-models .ant-checkbox-wrapper[data-v-8bbae7b6]{margin-left:0}.gb-analysis-model-disabled[data-v-8bbae7b6]{color:#999;font-size:12px;margin-left:4px}.gb-analysis-empty[data-v-8bbae7b6]{color:#999;font-size:12px}.gb-analysis-state[data-v-8bbae7b6]{padding:8px 10px;background:#fafafa;border:1px solid #f0f0f0;border-radius:4px;color:#555;font-size:12px;word-break:break-all}
</style>
