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

<script>import { interopDefault } from "@/utils/Runtime";
import objectSpread from "@babel/runtime/helpers/esm/objectSpread2";
import * as systemApi from "@/api/services/SystemApi";
import * as easyPlayer from "@/components/video/EasyPlayer.js";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
import hls from "hls.js";
import IndexComponent from "@/views/device/DeviceLibraryConfig.vue";
const computedValue = interopDefault(easyPlayer);
const computedValueSecondary = hls;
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
  componentOptionsSecondary = {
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
        var componentInstanceSecondary = this;
        if (this.stop(), this.playUrl) {
          var videoValue = this.$refs.video;
          if (videoValue) {
            if (this.message = "", computedValueSecondary.a.isSupported()) {
              var aInstance = new computedValueSecondary.a({
                enableWorker: false,
                lowLatencyMode: false,
                maxBufferLength: 10,
                liveSyncDurationCount: 3
              });
              this.hls = aInstance;
              var flagValue = false;
              aInstance.on(computedValueSecondary.a.Events.ERROR, function (itemValue, recordItemSecondary) {
                if (recordItemSecondary && recordItemSecondary.fatal) {
                  if (recordItemSecondary.type === computedValueSecondary.a.ErrorTypes.NETWORK_ERROR && !flagValue) return flagValue = true, void aInstance.startLoad();
                  if (recordItemSecondary.type === computedValueSecondary.a.ErrorTypes.MEDIA_ERROR && !flagValue) return flagValue = true, void aInstance.recoverMediaError();
                  componentInstanceSecondary.message = recordItemSecondary.details || "HLS error";
                  componentInstanceSecondary.$emit("error", recordItemSecondary);
                }
              });
              aInstance.on(computedValueSecondary.a.Events.MANIFEST_PARSED, function () {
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
        var videoValueSecondary = this.$refs.video;
        videoValueSecondary && (videoValueSecondary.removeAttribute("src"), videoValueSecondary.load());
      }
    }
  };
const detectionClassLabels = {
  CN: {
    face: "人脸",
    person: "人员",
    smoke: "烟雾",
    fire: "火灾",
    helmet: "安全帽",
    no_helmet: "未戴安全帽"
  },
  HK: {
    face: "人臉",
    person: "人員",
    smoke: "煙霧",
    fire: "火災",
    helmet: "安全帽",
    no_helmet: "未戴安全帽"
  },
  US: {
    face: "face",
    person: "person",
    smoke: "smoke",
    fire: "fire",
    helmet: "helmet",
    no_helmet: "no helmet"
  }
};
function translateDetectionClass(fieldValueSecondary, locale) {
  const dict = detectionClassLabels[locale] || detectionClassLabels.CN;
  return dict[fieldValueSecondary] || fieldValueSecondary;
}
var componentOptionsTertiary = {
  name: "VideoDetectionOverlay",
  props: {
    deviceUuid: {
      type: String,
      default: ""
    },
    videoUrl: {
      type: String,
      default: ""
    },
    active: {
      type: Boolean,
      default: true
    }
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
        } catch (caughtError) {
          return match[1];
        }
      }
      var hdlMatch = this.videoUrl.match(/\/hdl\/([^?#]+?)(?:\.flv)?(?:[?#]|$)/i);
      if (!hdlMatch) return "";
      var parts = hdlMatch[1].split("/").filter(Boolean);
      var last = parts.length ? parts[parts.length - 1] : "";
      try {
        return decodeURIComponent(last.replace(/\.flv$/i, ""));
      } catch (caughtErrorSecondary) {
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
    active: function (fieldValueTertiary) {
      if (!fieldValueTertiary) this.clearDetections();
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
          this.pendingMessages.push({
            applyAt: Date.now() + delay,
            message: message
          });
          this.pendingMessages.sort(function (leftMessage, rightMessage) {
            return leftMessage.applyAt - rightMessage.applyAt;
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
      } catch (caughtErrorTertiary) {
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
    detectionKey: function (detection, itemIndex) {
      return [detection.modelName, detection.classId, detection.x1, detection.y1, itemIndex].join("-");
    },
    detectionLabel: function (detection) {
      var className = detection.className || detection.modelName || "object";
      return translateDetectionClass(className, this.$i18n && this.$i18n.locale) + " " + Math.round(100 * (Number(detection.confidence) || 0)) + "%";
    }
  },
  render: function (createElement) {
    if (!this.visible) return createElement("div", {
      staticClass: "video-detection-overlay"
    });
    return createElement("svg", {
      staticClass: "video-detection-overlay",
      attrs: {
        viewBox: "0 0 " + this.analysisWidth + " " + this.analysisHeight,
        preserveAspectRatio: "none",
        "aria-hidden": "true"
      }
    }, this.detections.map(function (detection, itemIndexSecondary) {
      return createElement("g", {
        key: this.detectionKey(detection, itemIndexSecondary)
      }, [createElement("rect", {
        staticClass: "video-detection-box",
        attrs: {
          x: detection.x1,
          y: detection.y1,
          width: Math.max(0, detection.x2 - detection.x1),
          height: Math.max(0, detection.y2 - detection.y1)
        }
      }), createElement("text", {
        staticClass: "video-detection-label",
        attrs: {
          x: detection.x1,
          y: Math.max(14, detection.y1 - 4)
        }
      }, [this.detectionLabel(detection)])]);
    }, this));
  }
};
export default {
  name: "GB28181DeviceManager",
  components: {
    LivePlayer: computedValue.EasyPlayer,
    GB28181WebRTCPlayer: componentOptions,
    GB28181HLSPlayer: componentOptionsSecondary,
    GB28181TalkPanel: IndexComponent,
    VideoDetectionOverlay: componentOptionsTertiary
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
        customRender: function (fieldValue, longitudeValueSecondary) {
          return longitudeValueSecondary.longitude && longitudeValueSecondary.latitude ? "".concat(longitudeValueSecondary.longitude, ", ").concat(longitudeValueSecondary.latitude) : "";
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
      return this.devices.filter(function (entryItem) {
        return !!entryItem.online;
      }).length;
    },
    offlineDeviceCount: function () {
      return this.devices.length - this.onlineDeviceCount;
    },
    filteredDevices: function () {
      var normalizedText = this.deviceKeyword.trim().toLowerCase(),
        deviceStatusFilterValue = this.deviceStatusFilter;
      return this.devices.filter(function (entryItemSecondary) {
        return !("online" === deviceStatusFilterValue && !entryItemSecondary.online) && ("offline" !== deviceStatusFilterValue || !entryItemSecondary.online) && (!normalizedText || String(entryItemSecondary.deviceId || "").toLowerCase().indexOf(normalizedText) >= 0 || String(entryItemSecondary.ip || "").toLowerCase().indexOf(normalizedText) >= 0 || String(entryItemSecondary.contactIp || "").toLowerCase().indexOf(normalizedText) >= 0);
      });
    },
    pagedDevices: function () {
      return this.filteredDevices.slice((this.devicePage - 1) * this.devicePageSize, this.devicePage * this.devicePageSize);
    },
    filteredChannels: function () {
      if (this.status.channelPaged) return this.channels;
      var selectedDeviceIdValue = this.selectedDeviceId,
        normalizedTextSecondary = this.channelKeyword.trim().toLowerCase();
      return this.channels.filter(function (entryItemTertiary) {
        return (!selectedDeviceIdValue || entryItemTertiary.deviceId === selectedDeviceIdValue || entryItemTertiary.parentId === selectedDeviceIdValue) && (!normalizedTextSecondary || String(entryItemTertiary.deviceId || "").toLowerCase().indexOf(normalizedTextSecondary) >= 0 || String(entryItemTertiary.name || "").toLowerCase().indexOf(normalizedTextSecondary) >= 0 || String(entryItemTertiary.stream || "").toLowerCase().indexOf(normalizedTextSecondary) >= 0);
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
      var selectedValueSecondary = void 0 !== cascadeValue.enabled ? cascadeValue.enabled : cascadeValue.Enabled,
        selectedValueTertiary = void 0 !== cascadeValue.registered ? cascadeValue.registered : cascadeValue.Registered;
      return selectedValueSecondary ? selectedValueTertiary ? "OK" : "Registering" : "Disabled";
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
      var selectedValueQuaternary = channelAnalysisRecordValue.name || channelAnalysisRecordValue.deviceId || channelAnalysisRecordValue.stream || "";
      return selectedValueQuaternary ? $tValue + " - " + selectedValueQuaternary : $tValue;
    },
    channelAnalysisState: function () {
      var channelAnalysisRecordValueSecondary = this.channelAnalysisRecord;
      return channelAnalysisRecordValueSecondary ? this.analysisOf(channelAnalysisRecordValueSecondary) : null;
    }
  },
  created: function () {
    var componentInstanceTertiary = this;
    this.loadStatus(true);
    this.refreshChannelAnalysisList();
    this.timer = setInterval(function () {
      componentInstanceTertiary.autoRefresh && componentInstanceTertiary.loadStatus();
    }, 10000);
    this.visibilityHandler = function () {
      "undefined" == typeof document || document.hidden || componentInstanceTertiary.loadStatus(true);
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
      var componentInstanceQuaternary = this;
      this.loadingRequest ? this.pendingRefresh = true : !optionValue && "undefined" != typeof document && document.hidden || (this.loadingRequest = true, systemApi.getGb28181ServerStatus(this.statusQuery()).then(function (inputValue) {
        var payloadOfValue = componentInstanceQuaternary.payloadOf(inputValue);
        payloadOfValue && payloadOfValue.code === 0 && payloadOfValue.result && (componentInstanceQuaternary.applyStatus(payloadOfValue.result), componentInstanceQuaternary.refreshChannelAnalysisList());
      }).catch(function () {}).then(function () {
        componentInstanceQuaternary.loadingRequest = false;
        componentInstanceQuaternary.pendingRefresh && (componentInstanceQuaternary.pendingRefresh = false, componentInstanceQuaternary.loadStatus(true));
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
        handleActionSecondary = function (rowValue) {
          for (var stringValue = String(null == rowValue ? "" : rowValue), numericValueQuaternary = 0; numericValueQuaternary < stringValue.length; numericValueQuaternary++) {
            numericValue ^= stringValue.charCodeAt(numericValueQuaternary);
            numericValue = Math.imul(numericValue, 16777619);
          }
        },
        selectedValueQuinary = cellValue || [];
      handleActionSecondary(selectedValueQuinary.length);
      for (var numericValueSecondary = 0; numericValueSecondary < selectedValueQuinary.length; numericValueSecondary++) for (var numericValue2Value = selectedValueQuinary[numericValueSecondary], numericValueTertiary = 0; numericValueTertiary < lengthValue.length; numericValueTertiary++) handleActionSecondary(numericValue2Value[lengthValue[numericValueTertiary]]);
      return numericValue >>> 0;
    },
    applyStatus: function (devicesValue) {
      var hashListValue = this.hashList(devicesValue.devices, ["deviceId", "online", "channels", "ip"]),
        hashListValueSecondary = this.hashList(devicesValue.channels, ["deviceId", "status", "name"]),
        selectedValueSenary = hashListValue !== this.deviceSignature || !this.statusInitialized,
        selectedValueSeptenary = hashListValueSecondary !== this.channelSignature || !this.statusInitialized,
        currentValueSecondary = !!devicesValue.channelPaged;
      this.statusInitialized = true;
      this.deviceSignature = hashListValue;
      this.channelSignature = hashListValueSecondary;
      this.status.running = devicesValue.running;
      this.status.lastError = devicesValue.lastError;
      this.status.onlineDevices = devicesValue.onlineDevices;
      this.status.totalDevices = devicesValue.totalDevices;
      this.status.totalChannels = devicesValue.totalChannels;
      this.status.allChannels = devicesValue.allChannels;
      this.status.channelPaged = currentValueSecondary;
      this.status.health = devicesValue.health || {};
      this.status.outputs = devicesValue.outputs || {};
      selectedValueSenary && (this.status.devices = devicesValue.devices || [], this.rebuildDeviceIndex());
      (currentValueSecondary || selectedValueSeptenary) && (this.status.channels = devicesValue.channels || [], this.channelRowCache = {});
    },
    rebuildDeviceIndex: function () {
      for (var resultRecord = {}, selectedValueOctonary = this.status.devices || [], numericValueQuinary = 0; numericValueQuinary < selectedValueOctonary.length; numericValueQuinary++) resultRecord[selectedValueOctonary[numericValueQuinary].deviceId] = !!selectedValueOctonary[numericValueQuinary].online;
      this.deviceOnlineMap = resultRecord;
    },
    showTotal: function (payloadValue) {
      return function (fieldValueQuaternary) {
        return payloadValue + ": " + fieldValueQuaternary;
      };
    },
    onDeviceKeywordChange: function () {
      this.devicePage = 1;
    },
    onDeviceStatusFilterChange: function () {
      var componentInstanceQuinary = this;
      this.devicePage = 1;
      this.selectedDeviceId && !this.filteredDevices.some(function (entryItemQuaternary) {
        return entryItemQuaternary.deviceId === componentInstanceQuinary.selectedDeviceId;
      }) && this.selectDevice("");
    },
    onChannelKeywordChange: function () {
      var componentInstanceSenary = this;
      this.channelPage = 1;
      this.status.channelPaged && (this.channelSearchTimer && clearTimeout(this.channelSearchTimer), this.channelSearchTimer = setTimeout(function () {
        componentInstanceSenary.channelSearchTimer = null;
        componentInstanceSenary.loadStatus(true);
      }, 300));
    },
    onDevicePageChange: function (fieldValueQuinary, fieldValueSenary) {
      this.devicePage = fieldValueQuinary;
      this.devicePageSize = fieldValueSenary;
    },
    onChannelPageChange: function (fieldValueSeptenary, fieldValueOctonary) {
      this.channelPage = fieldValueSeptenary;
      this.channelPageSize = fieldValueOctonary;
      this.status.channelPaged && this.loadStatus(true);
    },
    onAutoRefreshChange: function (fieldValueNonary) {
      this.autoRefresh = fieldValueNonary;
    },
    selectDevice: function (fieldValueDenary) {
      this.selectedDeviceId = this.selectedDeviceId === fieldValueDenary ? "" : fieldValueDenary;
      this.channelPage = 1;
      this.status.channelPaged && this.loadStatus(true);
    },
    channelRowProps: function (streamValue) {
      var componentInstanceSeptenary = this,
        selectedValueNonary = streamValue.stream || streamValue.deviceId,
        selectedValue9Value = this.channelRowCache[selectedValueNonary];
      if (!selectedValue9Value) {
        var currentValueTertiary = streamValue;
        selectedValue9Value = {
          on: {
            click: function () {
              return componentInstanceSeptenary.playChannel(currentValueTertiary);
            }
          }
        };
        this.channelRowCache[selectedValueNonary] = selectedValue9Value;
      }
      return selectedValue9Value;
    },
    channelRowClass: function (deviceIdValue) {
      return this.playerVisible && this.playerRecord && this.playerRecord.deviceId === deviceIdValue.deviceId ? "gb-device-row-selected" : "";
    },
    formatTime: function (fieldValueAuxiliary) {
      return fieldValueAuxiliary ? String(fieldValueAuxiliary).replace("T", " ").slice(0, 19) : "-";
    },
    unregister: function (deviceIdValueSecondary) {
      var componentInstanceOctonary = this;
      systemApi.gb28181ServerUnregisterDevice({
        deviceId: deviceIdValueSecondary.deviceId
      }).then(function (fieldValueAlternate) {
        var payloadOfValueSecondary = componentInstanceOctonary.payloadOf(fieldValueAlternate);
        payloadOfValueSecondary && payloadOfValueSecondary.code === 0 ? (componentInstanceOctonary.$message.success(componentInstanceOctonary.$t("SystemParams.GB28181Server.Unregister") + " OK"), componentInstanceOctonary.selectedDeviceId === deviceIdValueSecondary.deviceId && (componentInstanceOctonary.selectedDeviceId = "", componentInstanceOctonary.channelPage = 1), componentInstanceOctonary.loadStatus(true)) : componentInstanceOctonary.$message.error(payloadOfValueSecondary && payloadOfValueSecondary.result || "error");
      }).catch(function () {
        componentInstanceOctonary.$message.error("error");
      });
    },
    buildStreamUrl: function (parentIdValue, fieldValueBackup) {
      var itemList = [];
      parentIdValue.parentId && parentIdValue.parentId !== parentIdValue.deviceId && itemList.push(parentIdValue.parentId);
      itemList.push(parentIdValue.deviceId || parentIdValue.stream);
      var joinedText = itemList.map(function (entryItemQuinary) {
          return encodeURIComponent(entryItemQuinary);
        }).join("/"),
        originValue = window.location.origin;
      switch (fieldValueBackup || this.playerProtocol) {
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
    isVideoChannel: function (videoValueTertiary) {
      if (!videoValueTertiary) return false;
      if (Object.prototype.hasOwnProperty.call(videoValueTertiary, "video")) return !!videoValueTertiary.video;
      var stringValueSecondary = String(videoValueTertiary.deviceId || "");
      if (!/^\d{20}$/.test(stringValueSecondary)) return true;
      var derivedList = stringValueSecondary.slice(10, 13);
      return "131" === derivedList || "132" === derivedList;
    },
    channelAnalysisKey: function (deviceIdValueTertiary) {
      return deviceIdValueTertiary ? String(deviceIdValueTertiary.deviceId || deviceIdValueTertiary.stream || "") : "";
    },
    errorTextOf: function (resultValue) {
      return resultValue ? "string" == typeof resultValue.result && resultValue.result ? resultValue.result : "string" == typeof resultValue.msg && resultValue.msg ? resultValue.msg : "" : "";
    },
    applyChannelAnalysisList: function (listValue) {
      var resultRecordSecondary = {};
      (listValue && Array.isArray(listValue.list) ? listValue.list : []).forEach(function (entryItemSenary) {
        entryItemSenary && entryItemSenary.channelId && (resultRecordSecondary[String(entryItemSenary.channelId)] = entryItemSenary);
      });
      this.channelAnalysisMap = resultRecordSecondary;
      this.channelAnalysisModels = listValue && Array.isArray(listValue.models) ? listValue.models : [];
    },
    refreshChannelAnalysisList: function () {
      var componentInstanceNonary = this;
      this.channelAnalysisRequesting || (this.channelAnalysisRequesting = true, systemApi.gb28181ChannelAnalysisList({}).then(function (fieldValueCached) {
        var payloadOfValueTertiary = componentInstanceNonary.payloadOf(fieldValueCached);
        payloadOfValueTertiary && payloadOfValueTertiary.code === 0 && payloadOfValueTertiary.result && (componentInstanceNonary.applyChannelAnalysisList(payloadOfValueTertiary.result), componentInstanceNonary.channelAnalysisRecord && (componentInstanceNonary.channelAnalysisConfigured = !!componentInstanceNonary.analysisOf(componentInstanceNonary.channelAnalysisRecord)));
      }).catch(function () {}).then(function () {
        componentInstanceNonary.channelAnalysisRequesting = false;
      }));
    },
    analysisOf: function (fieldValueCandidate) {
      var channelAnalysisKeyValue = this.channelAnalysisKey(fieldValueCandidate);
      return channelAnalysisKeyValue && this.channelAnalysisMap[channelAnalysisKeyValue] || null;
    },
    analysisTagLabel: function (enabledValue) {
      return enabledValue ? enabledValue.enabled ? enabledValue.active ? this.$t("SystemParams.GB28181Server.ChannelAnalysisActive") : this.$t("SystemParams.GB28181Server.ChannelAnalysisConfigured") : this.$t("SystemParams.GB28181Server.ChannelAnalysisInactive") : "";
    },
    analysisTagColor: function (enabledValueSecondary) {
      return enabledValueSecondary && enabledValueSecondary.enabled ? enabledValueSecondary.active ? "green" : "blue" : "";
    },
    analysisModelsText: function (modelsValue) {
      var selectedValueDenary = modelsValue && Array.isArray(modelsValue.models) ? modelsValue.models : [];
      return selectedValueDenary.length ? selectedValueDenary.join(", ") : "-";
    },
    analysisTooltip: function (fieldValueCaptured) {
      return fieldValueCaptured ? this.analysisTagLabel(fieldValueCaptured) + ": " + this.analysisModelsText(fieldValueCaptured) : "";
    },
    openChannelAnalysis: function (fieldValueCombined) {
      var componentInstanceDenary = this;
      if (this.isVideoChannel(fieldValueCombined)) {
        this.channelAnalysisRecord = fieldValueCombined;
        this.channelAnalysisVisible = true;
        this.channelAnalysisSaving = false;
        this.channelAnalysisLoading = true;
        var channelAnalysisKeyValueSecondary = this.channelAnalysisKey(fieldValueCombined),
          channelAnalysisKeyValue2Value = this.channelAnalysisMap[channelAnalysisKeyValueSecondary];
        this.channelAnalysisSelected = channelAnalysisKeyValue2Value && Array.isArray(channelAnalysisKeyValue2Value.models) ? channelAnalysisKeyValue2Value.models.slice() : [];
        this.channelAnalysisEnabled = !channelAnalysisKeyValue2Value || !!channelAnalysisKeyValue2Value.enabled;
        this.channelAnalysisConfigured = !!channelAnalysisKeyValue2Value;
        systemApi.gb28181ChannelAnalysisList({}).then(function (fieldValueCompact) {
          var payloadOfValueQuaternary = componentInstanceDenary.payloadOf(fieldValueCompact);
          if (payloadOfValueQuaternary && payloadOfValueQuaternary.code === 0 && payloadOfValueQuaternary.result) {
            componentInstanceDenary.applyChannelAnalysisList(payloadOfValueQuaternary.result);
            var channelAnalysisKeyValue2ValueSecondary = componentInstanceDenary.channelAnalysisMap[channelAnalysisKeyValueSecondary];
            componentInstanceDenary.channelAnalysisSelected = channelAnalysisKeyValue2ValueSecondary && Array.isArray(channelAnalysisKeyValue2ValueSecondary.models) ? channelAnalysisKeyValue2ValueSecondary.models.slice() : [];
            componentInstanceDenary.channelAnalysisEnabled = !channelAnalysisKeyValue2ValueSecondary || !!channelAnalysisKeyValue2ValueSecondary.enabled;
            componentInstanceDenary.channelAnalysisConfigured = !!channelAnalysisKeyValue2ValueSecondary;
          } else componentInstanceDenary.$message && componentInstanceDenary.$message.error(componentInstanceDenary.errorTextOf(payloadOfValueQuaternary) || componentInstanceDenary.$t("SystemParams.GB28181Server.ChannelAnalysisLoadFailed"));
        }).catch(function () {
          componentInstanceDenary.$message && componentInstanceDenary.$message.error(componentInstanceDenary.$t("SystemParams.GB28181Server.ChannelAnalysisLoadFailed"));
        }).then(function () {
          componentInstanceDenary.channelAnalysisLoading = false;
        });
      }
    },
    closeChannelAnalysis: function () {
      this.channelAnalysisVisible = false;
    },
    saveChannelAnalysis: function () {
      var componentInstanceAuxiliary = this,
        channelAnalysisRecordValueTertiary = this.channelAnalysisRecord;
      if (channelAnalysisRecordValueTertiary && !this.channelAnalysisSaving) {
        var resultRecordTertiary = {};
        this.channelAnalysisModels.forEach(function (entryItemSeptenary) {
          entryItemSeptenary && entryItemSeptenary.enabled && (resultRecordTertiary[entryItemSeptenary.name] = true);
        });
        var derivedListSecondary = (this.channelAnalysisSelected || []).filter(function (entryItemOctonary) {
            return resultRecordTertiary[entryItemOctonary];
          }),
          currentValueQuaternary = !!this.channelAnalysisEnabled;
        if (!currentValueQuaternary || derivedListSecondary.length) {
          this.channelAnalysisSaving = true;
          var channelIdRecord = {
            channelId: channelAnalysisRecordValueTertiary.deviceId || channelAnalysisRecordValueTertiary.stream || "",
            deviceId: channelAnalysisRecordValueTertiary.parentId || channelAnalysisRecordValueTertiary.deviceId || "",
            channelName: channelAnalysisRecordValueTertiary.name || "",
            models: derivedListSecondary,
            enabled: currentValueQuaternary
          };
          systemApi.gb28181ChannelAnalysisSet(channelIdRecord).then(function (fieldValueComputed) {
            var payloadOfValueQuinary = componentInstanceAuxiliary.payloadOf(fieldValueComputed);
            payloadOfValueQuinary && payloadOfValueQuinary.code === 0 ? (componentInstanceAuxiliary.$message && componentInstanceAuxiliary.$message.success(componentInstanceAuxiliary.$t("SystemParams.GB28181Server.ChannelAnalysisSaveSuccess")), componentInstanceAuxiliary.channelAnalysisVisible = false, componentInstanceAuxiliary.refreshChannelAnalysisList()) : componentInstanceAuxiliary.$message && componentInstanceAuxiliary.$message.error(componentInstanceAuxiliary.errorTextOf(payloadOfValueQuinary) || componentInstanceAuxiliary.$t("SystemParams.GB28181Server.ChannelAnalysisSaveFailed"));
          }).catch(function () {
            componentInstanceAuxiliary.$message && componentInstanceAuxiliary.$message.error(componentInstanceAuxiliary.$t("SystemParams.GB28181Server.ChannelAnalysisSaveFailed"));
          }).then(function () {
            componentInstanceAuxiliary.channelAnalysisSaving = false;
          });
        } else this.$message && this.$message.warning(this.$t("SystemParams.GB28181Server.ChannelAnalysisModelRequired"));
      }
    },
    deleteChannelAnalysis: function () {
      var componentInstanceAlternate = this,
        channelAnalysisRecordValueQuaternary = this.channelAnalysisRecord;
      channelAnalysisRecordValueQuaternary && !this.channelAnalysisSaving && (this.channelAnalysisSaving = true, systemApi.gb28181ChannelAnalysisDelete({
        channelId: channelAnalysisRecordValueQuaternary.deviceId || channelAnalysisRecordValueQuaternary.stream || ""
      }).then(function (fieldValueContextual) {
        var payloadOfValueSenary = componentInstanceAlternate.payloadOf(fieldValueContextual);
        payloadOfValueSenary && payloadOfValueSenary.code === 0 ? (componentInstanceAlternate.$message && componentInstanceAlternate.$message.success(componentInstanceAlternate.$t("SystemParams.GB28181Server.ChannelAnalysisDeleteSuccess")), componentInstanceAlternate.channelAnalysisSelected = [], componentInstanceAlternate.channelAnalysisEnabled = false, componentInstanceAlternate.channelAnalysisConfigured = false, componentInstanceAlternate.channelAnalysisVisible = false, componentInstanceAlternate.refreshChannelAnalysisList()) : componentInstanceAlternate.$message && componentInstanceAlternate.$message.error(componentInstanceAlternate.errorTextOf(payloadOfValueSenary) || componentInstanceAlternate.$t("SystemParams.GB28181Server.ChannelAnalysisDeleteFailed"));
      }).catch(function () {
        componentInstanceAlternate.$message && componentInstanceAlternate.$message.error(componentInstanceAlternate.$t("SystemParams.GB28181Server.ChannelAnalysisDeleteFailed"));
      }).then(function () {
        componentInstanceAlternate.channelAnalysisSaving = false;
      }));
    },
    isChannelOnline: function (recordData) {
      if (!recordData) return false;
      if (recordData.status && "OFF" === String(recordData.status).toUpperCase()) return false;
      var selectedValueAuxiliary = recordData.parentId || recordData.deviceId;
      return !Object.prototype.hasOwnProperty.call(this.deviceOnlineMap, selectedValueAuxiliary) || !!this.deviceOnlineMap[selectedValueAuxiliary];
    },
    playChannel: function (recordItem) {
      var componentInstanceBackup = this;
      if (this.isVideoChannel(recordItem)) {
        if (this.isChannelOnline(recordItem)) {
          var findValue = this.protocolOptions.find(function (entryItemNonary) {
            return entryItemNonary.value === componentInstanceBackup.playerProtocol;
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
            componentInstanceBackup.playerUrl = componentInstanceBackup.buildStreamUrl(recordItem, componentInstanceBackup.playerProtocol);
            componentInstanceBackup.playerVisible = true;
          });
        } else this.$message.warning(this.$t("SystemParams.GB28181Server.DeviceOfflineTip"));
      }
    },
    onProtocolChange: function (fieldValueCurrent) {
      var componentInstanceCached = this;
      this.playerProtocol = fieldValueCurrent;
      this.playerError = "";
      this.playerVisible && this.playerRecord && (this.playerUrl = "", this.$nextTick(function () {
        componentInstanceCached.playerUrl = componentInstanceCached.buildStreamUrl(componentInstanceCached.playerRecord, fieldValueCurrent);
      }));
    },
    onPlayerError: function () {
      this.playerError = this.$t("SystemParams.GB28181Server.PlayFailedTip");
    },
    onPlayerPlay: function () {
      this.playerError = "";
    },
    retryPlay: function () {
      var componentInstanceCandidate = this;
      if (this.loadStatus(true), this.playerRecord) this.playChannel(this.playerRecord);else {
        this.playerError = "";
        var playerUrlValue = this.playerUrl;
        this.playerUrl = "";
        this.$nextTick(function () {
          componentInstanceCandidate.playerUrl = playerUrlValue;
        });
      }
    },
    copyText: function (fieldValueDerived) {
      var componentInstanceCaptured = this;
      fieldValueDerived && navigator.clipboard && navigator.clipboard.writeText && navigator.clipboard.writeText(fieldValueDerived).then(function () {
        componentInstanceCaptured.$message.success(componentInstanceCaptured.$t("SystemParams.GB28181Server.CopyPlayUrl"));
      }).catch(function () {});
    },
    copyCurrentUrl: function () {
      this.copyText(this.playerUrl);
    },
    copyStreamURL: function (fieldValueDetailed) {
      this.copyText(this.buildStreamUrl(fieldValueDetailed));
    },
    editInDeviceLibrary: function (recordInfo, fieldValueEffective) {
      var componentInstanceCombined = this;
      if (!this.editingInLibrary) {
        var selectedValueAlternate = fieldValueEffective && recordInfo.parentId || recordInfo.deviceId,
          selectedValueBackup = fieldValueEffective ? recordInfo.deviceId : "",
          selectedValueCached = fieldValueEffective ? recordInfo.name || recordInfo.deviceId : recordInfo.deviceId || "";
        this.editingInLibrary = true;
        systemApi.gb28181ServerImportDevice({
          deviceId: selectedValueAlternate,
          channelId: selectedValueBackup,
          name: selectedValueCached
        }).then(function (fieldValueExpanded) {
          var payloadOfValueSeptenary = componentInstanceCombined.payloadOf(fieldValueExpanded);
          if (payloadOfValueSeptenary && payloadOfValueSeptenary.code === 0) {
            var selectedValueCandidate = payloadOfValueSeptenary.result && payloadOfValueSeptenary.result.uuid;
            selectedValueCandidate ? componentInstanceCombined.$router.push({
              path: "/DeviceLibraryConfig",
              query: {
                gbEditUuid: selectedValueCandidate
              }
            }).catch(function () {}) : componentInstanceCombined.$message && componentInstanceCombined.$message.warning("设备已导入，但未返回设备UUID，请在设备管理中手动选择编辑");
          } else componentInstanceCombined.$message && componentInstanceCombined.$message.error(payloadOfValueSeptenary && payloadOfValueSeptenary.result || "error");
        }).catch(function () {
          componentInstanceCombined.$message && componentInstanceCombined.$message.error("error");
        }).finally(function () {
          componentInstanceCombined.editingInLibrary = false;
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
      var componentInstanceCompact = this;
      this.eventLoading = true;
      systemApi.gb28181ServerAlarmEvents({
        deviceId: this.eventDeviceId || "",
        limit: 100
      }).then(function (fieldValueExtended) {
        var payloadOfValueOctonary = componentInstanceCompact.payloadOf(fieldValueExtended);
        payloadOfValueOctonary && payloadOfValueOctonary.code === 0 && Array.isArray(payloadOfValueOctonary.result) && (componentInstanceCompact.alarmEvents = payloadOfValueOctonary.result);
      }).catch(function () {}).finally(function () {
        componentInstanceCompact.eventLoading = false;
      });
    },
    loadPositionEvents: function () {
      var componentInstanceComputed = this;
      systemApi.gb28181ServerPositions({
        deviceId: this.eventDeviceId || "",
        limit: 100
      }).then(function (fieldValueFallback) {
        var payloadOfValueNonary = componentInstanceComputed.payloadOf(fieldValueFallback);
        payloadOfValueNonary && payloadOfValueNonary.code === 0 && Array.isArray(payloadOfValueNonary.result) && (componentInstanceComputed.positionEvents = payloadOfValueNonary.result);
      }).catch(function () {});
    },
    subscribeEvent: function () {
      var componentInstanceContextual = this;
      this.eventDeviceId && (this.subscribeLoading = true, systemApi.gb28181ServerSubscribeEvent({
        deviceId: this.eventDeviceId,
        event: this.eventType,
        duration: 3600
      }).then(function (fieldValueFiltered) {
        var payloadOfValueDenary = componentInstanceContextual.payloadOf(fieldValueFiltered);
        payloadOfValueDenary && payloadOfValueDenary.code === 0 ? componentInstanceContextual.$message && componentInstanceContextual.$message.success(componentInstanceContextual.$t("SystemParams.GB28181Server.SubscribeSuccess")) : componentInstanceContextual.$message && componentInstanceContextual.$message.error(payloadOfValueDenary && payloadOfValueDenary.msg || componentInstanceContextual.$t("SystemParams.GB28181Server.SubscribeFailed"));
      }).catch(function () {
        componentInstanceContextual.$message && componentInstanceContextual.$message.error(componentInstanceContextual.$t("SystemParams.GB28181Server.SubscribeFailed"));
      }).finally(function () {
        componentInstanceContextual.subscribeLoading = false;
      }));
    },
    onTalkChange: function (fieldValueGrouped) {
      !fieldValueGrouped && this.playerVisible && this.retryPlay();
    },
    onPTZPositionEvent: function (deviceIDValueSecondary) {
      if (deviceIDValueSecondary && this.playerVisible) {
        var selectedValueCaptured = this.playerRecord && this.playerRecord.deviceId,
          ptzDeviceIdValue = this.ptzDeviceId;
        ptzDeviceIdValue && deviceIDValueSecondary.DeviceID !== ptzDeviceIdValue && deviceIDValueSecondary.ChannelID !== ptzDeviceIdValue && (!selectedValueCaptured || deviceIDValueSecondary.DeviceID !== selectedValueCaptured && deviceIDValueSecondary.ChannelID !== selectedValueCaptured) || (this.ptzCurrent = {
          panAngle: deviceIDValueSecondary.PanAngle || "",
          tiltAngle: deviceIDValueSecondary.TiltAngle || "",
          zoomMultiple: deviceIDValueSecondary.ZoomMultiple || ""
        });
      }
    },
    ptzSend: function (fieldValueHandled) {
      if (this.ptzDeviceId) {
        var selectedValueCombined = Number(this.ptzSpeed) || 128,
          selectedValueCompact = fieldValueHandled === 9 || fieldValueHandled === 10 ? Math.max(1, Math.min(15, Math.round(selectedValueCombined / 17))) : 0;
        systemApi.gb28181ServerPtzControl({
          deviceId: this.ptzDeviceId,
          action: fieldValueHandled,
          pan: selectedValueCombined,
          tilt: selectedValueCombined,
          zoom: selectedValueCompact
        }).catch(function () {});
      }
    },
    ptzMove: function (fieldValueIncoming) {
      var componentInstanceCurrent = this;
      this.ptzRepeatTimer && (clearInterval(this.ptzRepeatTimer), this.ptzRepeatTimer = null);
      this.ptzSend(fieldValueIncoming);
      this.ptzRepeatTimer = setInterval(function () {
        return componentInstanceCurrent.ptzSend(fieldValueIncoming);
      }, 180);
    },
    ptzStop: function () {
      this.ptzRepeatTimer && (clearInterval(this.ptzRepeatTimer), this.ptzRepeatTimer = null);
      this.ptzSend(0);
    },
    submitPTZPrecise: function () {
      var componentInstanceDerived = this;
      if (this.ptzDeviceId) {
        var selectedValueComputed = this.ptzPrecise || {};
        void 0 !== selectedValueComputed.pan || void 0 !== selectedValueComputed.tilt || void 0 !== selectedValueComputed.zoom ? (this.ptzSubmitting = true, systemApi.gb28181ServerPtzPreciseControl({
          deviceId: this.ptzDeviceId,
          panAngle: void 0 === selectedValueComputed.pan || null === selectedValueComputed.pan ? void 0 : String(selectedValueComputed.pan),
          tiltAngle: void 0 === selectedValueComputed.tilt || null === selectedValueComputed.tilt ? void 0 : String(selectedValueComputed.tilt),
          zoomMultiple: void 0 === selectedValueComputed.zoom || null === selectedValueComputed.zoom ? void 0 : String(selectedValueComputed.zoom)
        }).then(function (fieldValueIndexed) {
          componentInstanceDerived.ptzSubmitting = false;
          var payloadOfValueAuxiliary = componentInstanceDerived.payloadOf(fieldValueIndexed);
          payloadOfValueAuxiliary && payloadOfValueAuxiliary.code === 0 ? componentInstanceDerived.$message && componentInstanceDerived.$message.success(componentInstanceDerived.$t("SystemParams.GB28181Server.PTZSendSuccess")) : componentInstanceDerived.$message && componentInstanceDerived.$message.error(payloadOfValueAuxiliary && (payloadOfValueAuxiliary.msg || payloadOfValueAuxiliary.result) || "error");
        }).catch(function () {
          componentInstanceDerived.ptzSubmitting = false;
          componentInstanceDerived.$message && componentInstanceDerived.$message.error("error");
        })) : this.$message && this.$message.warning(this.$t("SystemParams.GB28181Server.PTZPreciseTip"));
      }
    },
    queryPTZPosition: function () {
      var componentInstanceDetailed = this;
      this.ptzDeviceId && systemApi.gb28181ServerPtzPositionQuery({
        deviceId: this.ptzDeviceId
      }).then(function (fieldValueJoined) {
        var payloadOfValueAlternate = componentInstanceDetailed.payloadOf(fieldValueJoined);
        payloadOfValueAlternate && payloadOfValueAlternate.code === 0 ? componentInstanceDetailed.$message && componentInstanceDetailed.$message.success(componentInstanceDetailed.$t("SystemParams.GB28181Server.PTZQuerySent")) : componentInstanceDetailed.$message && componentInstanceDetailed.$message.error(payloadOfValueAlternate && (payloadOfValueAlternate.msg || payloadOfValueAlternate.result) || "error");
      }).catch(function () {});
    },
    onPTZSubscribeChange: function (fieldValueKeyed) {
      var componentInstanceEffective = this;
      this.ptzDeviceId && systemApi.gb28181ServerPtzPositionSubscribe({
        deviceId: this.ptzDeviceId,
        interval: 0,
        duration: fieldValueKeyed ? 3600 : 0
      }).then(function (fieldValueLinked) {
        var payloadOfValueBackup = componentInstanceEffective.payloadOf(fieldValueLinked);
        payloadOfValueBackup && payloadOfValueBackup.code === 0 ? (componentInstanceEffective.ptzPositionSubscribed = fieldValueKeyed, componentInstanceEffective.$message && componentInstanceEffective.$message.success(componentInstanceEffective.$t("SystemParams.GB28181Server.SubscribeSuccess"))) : componentInstanceEffective.$message && componentInstanceEffective.$message.error(payloadOfValueBackup && (payloadOfValueBackup.msg || payloadOfValueBackup.result) || "error");
      }).catch(function () {
        componentInstanceEffective.$message && componentInstanceEffective.$message.error(componentInstanceEffective.$t("SystemParams.GB28181Server.SubscribeFailed"));
      });
    }
  }, "formatTime", function (fieldValueLocal) {
    if (!fieldValueLocal) return "";
    var dateValue = new Date(fieldValueLocal);
    if (isNaN(dateValue.getTime())) return String(fieldValueLocal);
    var handleActionTertiary = function (fieldValueMapped) {
      return fieldValueMapped < 10 ? "0" + fieldValueMapped : "" + fieldValueMapped;
    };
    return "".concat(dateValue.getFullYear(), "-").concat(handleActionTertiary(dateValue.getMonth() + 1), "-").concat(handleActionTertiary(dateValue.getDate()), " ").concat(handleActionTertiary(dateValue.getHours()), ":").concat(handleActionTertiary(dateValue.getMinutes()), ":").concat(handleActionTertiary(dateValue.getSeconds()));
  })
};</script>
<style>
.gb-webrtc-player[data-v-164ba378]{position:relative;width:100%;height:100%;background:#000}.gb-webrtc-video[data-v-164ba378]{width:100%;height:100%;-o-object-fit:contain;object-fit:contain}.gb-webrtc-msg[data-v-164ba378]{position:absolute;left:0;right:0;bottom:0;padding:8px 12px;background:rgba(0,0,0,.6);color:#ffccc7;font-size:12px}.gb-hls-player[data-v-7d8ebf71]{position:relative;width:100%;height:100%;background:#000}.gb-hls-video[data-v-7d8ebf71]{width:100%;height:100%;-o-object-fit:contain;object-fit:contain}.gb-hls-title[data-v-7d8ebf71]{position:absolute;top:8px;right:8px;padding:2px 8px;background:rgba(0,0,0,.6);color:#fff;font-size:12px;pointer-events:none}.gb-hls-msg[data-v-7d8ebf71]{position:absolute;left:0;right:0;bottom:0;padding:8px 12px;background:rgba(0,0,0,.6);color:#ffccc7;font-size:12px}.week-mode[data-v-1f1aa988]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-1f1aa988]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-1f1aa988]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-1f1aa988]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-1f1aa988]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-1f1aa988],.ant-select-dropdown-menu[data-v-1f1aa988],.ant-select-tree[data-v-1f1aa988]{-ms-overflow-style:none}.ant-cascader-menu[data-v-1f1aa988]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-1f1aa988]::-webkit-scrollbar,.ant-select-tree[data-v-1f1aa988]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-1f1aa988]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-1f1aa988]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-1f1aa988]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-1f1aa988]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-1f1aa988]::-webkit-scrollbar-track,.ant-select-tree[data-v-1f1aa988]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-1f1aa988]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-1f1aa988]::-webkit-scrollbar-button,.ant-select-tree[data-v-1f1aa988]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-1f1aa988]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-1f1aa988]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-1f1aa988]{pointer-events:none}#nprogress .bar[data-v-1f1aa988]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-1f1aa988]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-1f1aa988]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-1f1aa988]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-1f1aa988 .4s linear infinite;animation:nprogress-spinner-1f1aa988 .4s linear infinite}.nprogress-custom-parent[data-v-1f1aa988]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-1f1aa988],.nprogress-custom-parent #nprogress .spinner[data-v-1f1aa988]{position:absolute}@-webkit-keyframes nprogress-spinner-1f1aa988{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-1f1aa988{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.gb-talk-panel[data-v-1f1aa988]{background:#fff;border:1px solid #e8e8e8;border-radius:4px;padding:8px 10px;font-size:12px}.gb-talk-toolbar[data-v-1f1aa988]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-ms-flex-wrap:wrap;flex-wrap:wrap;gap:6px}.gb-talk-target[data-v-1f1aa988]{color:#999;max-width:180px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.gb-talk-state[data-v-1f1aa988]{color:#999}.gb-talk-state-active[data-v-1f1aa988]{color:#52c41a;font-weight:600}.gb-talk-error[data-v-1f1aa988]{color:#f5222d;margin-top:6px}.gb-talk-tip[data-v-1f1aa988]{color:#999;margin-top:4px}.video-detection-overlay[data-v-444c04d6]{position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none}.video-detection-box[data-v-444c04d6]{fill:none;stroke:#00ff00;stroke-width:1.5;vector-effect:non-scaling-stroke}.video-detection-label[data-v-444c04d6]{fill:#00ff00;stroke:#111;stroke-width:.5;paint-order:stroke;font-size:18px;font-weight:700}.gb-device-header[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;-webkit-box-align:start;-ms-flex-align:start;align-items:flex-start;-ms-flex-wrap:wrap;flex-wrap:wrap;gap:12px;margin-bottom:16px}.gb-device-title[data-v-8bbae7b6]{font-size:16px;font-weight:600}.gb-device-desc[data-v-8bbae7b6]{color:#999;font-size:12px;margin-top:6px}.gb-device-tools[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-ms-flex-wrap:wrap;flex-wrap:wrap;gap:12px}.gb-device-auto[data-v-8bbae7b6]{color:#666;font-size:12px}.gb-device-auto .ant-switch[data-v-8bbae7b6]{margin-right:6px}.gb-device-summary[data-v-8bbae7b6]{margin-bottom:12px}.gb-metric[data-v-8bbae7b6]{background:#fafafa;border:1px solid #f0f0f0;border-radius:4px;padding:12px 16px}.gb-metric-label[data-v-8bbae7b6]{color:#999;font-size:12px}.gb-metric-value[data-v-8bbae7b6]{font-size:20px;font-weight:600;margin-top:6px}.gb-probe[data-v-8bbae7b6]{color:#666;font-size:12px;background:#fafafa;border:1px solid #f0f0f0;border-radius:4px;padding:8px 12px}.gb-split[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:stretch;-ms-flex-align:stretch;align-items:stretch;gap:12px;margin-top:14px}.gb-split-pane[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;min-width:0;background:#fff;border:1px solid #f0f0f0;border-radius:4px;padding:12px}.gb-device-pane[data-v-8bbae7b6]{-webkit-box-flex:0;-ms-flex:0 0 380px;flex:0 0 380px}.gb-channel-pane[data-v-8bbae7b6]{-webkit-box-flex:1;-ms-flex:1 1 auto;flex:1 1 auto}.gb-pane-header[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;gap:8px;margin-bottom:10px}.gb-section-title[data-v-8bbae7b6]{font-size:14px;font-weight:600;color:#1f2d3d;line-height:18px;padding-left:10px;border-left:3px solid #1890ff}.gb-pane-scope[data-v-8bbae7b6]{color:#555;font-size:12px;max-width:55%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;background:#f5f5f5;border-radius:3px;padding:2px 8px}.gb-device-filter[data-v-8bbae7b6]{margin-bottom:10px}.gb-device-filter .ant-input[data-v-8bbae7b6]{width:100%}.gb-device-status-filter[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;margin-top:8px}.gb-device-status-filter .ant-radio-button-wrapper[data-v-8bbae7b6]{-webkit-box-flex:1;-ms-flex:1 1 0px;flex:1 1 0;padding:0 4px;text-align:center;white-space:nowrap}.gb-device-list[data-v-8bbae7b6]{-webkit-box-flex:1;-ms-flex:1 1 auto;flex:1 1 auto;height:420px;overflow-y:auto;padding-right:4px}.gb-device-item[data-v-8bbae7b6]{border:1px solid #f0f0f0;border-radius:4px;padding:8px 10px;margin-bottom:8px;cursor:pointer;-webkit-transition:border-color .2s,background .2s;transition:border-color .2s,background .2s}.gb-device-item[data-v-8bbae7b6]:hover{border-color:#91d5ff;background:#fafcff}.gb-device-item-active[data-v-8bbae7b6]{border-color:#1890ff;background:#e6f7ff}.gb-device-item-all[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between}.gb-device-item-title[data-v-8bbae7b6]{font-size:13px;font-weight:600;color:#1f2d3d}.gb-device-item-count[data-v-8bbae7b6]{color:#999;font-size:12px}.gb-device-item-head[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:6px}.gb-status-dot[data-v-8bbae7b6]{-webkit-box-flex:0;-ms-flex:none;flex:none;width:8px;height:8px;border-radius:50%}.gb-status-dot-online[data-v-8bbae7b6]{background:#52c41a}.gb-status-dot-offline[data-v-8bbae7b6]{background:#ff4d4f}.gb-device-item-code[data-v-8bbae7b6]{-webkit-box-flex:1;-ms-flex:1;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#1f2d3d;font-size:12px;font-weight:600}.gb-device-item-channels[data-v-8bbae7b6]{-webkit-box-flex:0;-ms-flex:none;flex:none;color:#1890ff;font-size:11px;background:#e6f7ff;border-radius:3px;padding:1px 6px}.gb-device-item-active .gb-device-item-channels[data-v-8bbae7b6]{background:#d0e9ff}.gb-device-item-foot[data-v-8bbae7b6],.gb-device-item-meta[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;gap:8px;margin-top:6px;color:#999;font-size:11px;white-space:nowrap}.gb-device-item-foot>span[data-v-8bbae7b6]:first-child{overflow:hidden;text-overflow:ellipsis}.gb-device-item-foot .gb-action-links[data-v-8bbae7b6]{font-size:12px}.gb-device-item-foot .ant-divider-vertical[data-v-8bbae7b6]{margin:0 6px}.gb-channel-filter[data-v-8bbae7b6]{color:#666;font-size:12px;margin-bottom:10px;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;-ms-flex-wrap:wrap;flex-wrap:wrap}.gb-channel-filter[data-v-8bbae7b6],.gb-channel-filter-left[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:12px}.gb-channel-filter-left[data-v-8bbae7b6]{min-width:0}.gb-action-links[data-v-8bbae7b6]{display:-webkit-inline-box;display:-ms-inline-flexbox;display:inline-flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;white-space:nowrap}.gb-table[data-v-8bbae7b6] .ant-table-content{overflow-x:auto}.gb-table[data-v-8bbae7b6] .ant-table-content table{min-width:1180px}.gb-table[data-v-8bbae7b6] .ant-table-tbody>tr>td,.gb-table[data-v-8bbae7b6] .ant-table-thead>tr>th{white-space:nowrap}.gb-pane-pager[data-v-8bbae7b6],.gb-table-pager[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-pack:end;-ms-flex-pack:end;justify-content:flex-end;padding-top:8px}.gb-device-row-selected[data-v-8bbae7b6]{background:#e6f7ff}.gb-channel-table[data-v-8bbae7b6] .ant-table-tbody>tr{cursor:pointer}@media (max-width:1200px){.gb-split[data-v-8bbae7b6]{-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column}.gb-device-pane[data-v-8bbae7b6]{-webkit-box-flex:0;-ms-flex:none;flex:none}.gb-device-list[data-v-8bbae7b6]{height:220px}}.gb-player-toolbar[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:10px;margin-bottom:10px;color:#666;font-size:12px}.gb-player-url[data-v-8bbae7b6]{-webkit-box-flex:1;-ms-flex:1;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#999;font-size:12px}.gb-player-url-inline[data-v-8bbae7b6]{margin-top:10px;color:#91d5ff;font-size:12px;word-break:break-all}.gb-ptz-panel[data-v-8bbae7b6]{margin-top:12px;border-top:1px solid #f0f0f0;padding-top:10px;color:#666;font-size:12px}.gb-ptz-toolbar[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:10px;-ms-flex-wrap:wrap;flex-wrap:wrap;margin-bottom:10px}.gb-ptz-target[data-v-8bbae7b6]{color:#999;max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.gb-ptz-body[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:start;-ms-flex-align:start;align-items:flex-start;gap:20px;-ms-flex-wrap:wrap;flex-wrap:wrap}.gb-ptz-pad[data-v-8bbae7b6]{width:190px}.gb-ptz-row[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;gap:4px;margin-bottom:4px}.gb-ptz-row .ant-btn[data-v-8bbae7b6]{width:60px;padding:0 2px}.gb-ptz-zoom[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;gap:4px}.gb-ptz-precise[data-v-8bbae7b6]{-webkit-box-flex:1;-ms-flex:1;flex:1;min-width:260px}.gb-ptz-readout[data-v-8bbae7b6]{margin-bottom:8px;color:#333}.gb-ptz-inputs[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;gap:6px;-ms-flex-wrap:wrap;flex-wrap:wrap;-webkit-box-align:center;-ms-flex-align:center;align-items:center}.gb-player-stage[data-v-8bbae7b6]{position:relative;width:100%;height:540px;background:#000;overflow:hidden}.gb-player-stage[data-v-8bbae7b6] .player-wrapper,.gb-player-stage[data-v-8bbae7b6] .video-js,.gb-player-stage[data-v-8bbae7b6] .video-wrapper{width:100%;height:100%}.gb-player-error[data-v-8bbae7b6]{position:absolute;top:0;left:0;right:0;bottom:0;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center;background:rgba(0,0,0,.75);color:#fff;font-size:14px;text-align:center;padding:20px}.gb-player-error[data-v-8bbae7b6],.gb-event-toolbar[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center}.gb-event-toolbar[data-v-8bbae7b6]{-ms-flex-wrap:wrap;flex-wrap:wrap;gap:8px;margin-bottom:12px}.gb-latest-position[data-v-8bbae7b6]{margin-bottom:12px;padding:8px 12px;background:#e6f7ff;border:1px solid #91d5ff;border-radius:4px;color:#0958d9;font-size:12px}.gb-channel-name-cell[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:4px;min-width:0}.gb-channel-name-text[data-v-8bbae7b6]{-webkit-box-flex:0;-ms-flex:0 1 auto;flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.gb-channel-analysis-tag[data-v-8bbae7b6]{-webkit-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto;margin:0;padding:0 4px;font-size:11px;line-height:16px}.gb-analysis-row[data-v-8bbae7b6]{margin-bottom:14px}.gb-analysis-label[data-v-8bbae7b6]{margin-bottom:8px;color:#333;font-weight:500}.gb-analysis-models[data-v-8bbae7b6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;gap:6px;max-height:240px;overflow-y:auto}.gb-analysis-models .ant-checkbox-wrapper[data-v-8bbae7b6]{margin-left:0}.gb-analysis-model-disabled[data-v-8bbae7b6]{color:#999;font-size:12px;margin-left:4px}.gb-analysis-empty[data-v-8bbae7b6]{color:#999;font-size:12px}.gb-analysis-state[data-v-8bbae7b6]{padding:8px 10px;background:#fafafa;border:1px solid #f0f0f0;border-radius:4px;color:#555;font-size:12px;word-break:break-all}
</style>
