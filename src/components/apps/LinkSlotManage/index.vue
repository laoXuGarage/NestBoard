<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { NButton, NInput, NSpin, useMessage } from 'naive-ui'
import { getListWithGroups } from '@/api/panel/itemIcon'
import { SvgIcon } from '@/components/common'
import { usePanelState } from '@/store'
import { isImeComposing } from '@/utils/cmn'
import {
  LINK_SLOT_NAME_MAX_LENGTH,
  computeLinkSlotStats,
  getDefaultLinkSlotLabel,
  sanitizeLinkSlotNames,
} from '@/utils/linkSlots'
import { t } from '@/locales'

interface SlotRowView {
  slot: number
  key: string
  defaultLabel: string
  metaLabel: string
  itemCount: number
  isCustom: boolean
}

const panelState = usePanelState()
const ms = useMessage()

const loading = ref(false)
const loadedOnce = ref(false)
const saving = ref(false)
const maxLinkCount = ref(1)
const slotItemCounts = ref<number[]>([0])
const draftNames = ref<Record<string, string>>({
  ...sanitizeLinkSlotNames(panelState.panelConfig.linkSlotNames),
})

let loadSeq = 0

/* ---------- 内网检测：两个槽位都用来填「内网检测地址」，任一可达即判定为内网 ---------- */
const LAN_PROBE_COUNT = 2
const lanDrafts = ref<string[]>(['', ''])
const lanStatuses = ref<('idle' | 'checking' | 'ok' | 'fail')[]>(['idle', 'idle'])
const lanLatencies = ref<number[]>([0, 0])
let lanSeq = 0

function normalizeProbeUrl(raw: string) {
  const v = (raw || '').trim()
  if (!v)
    return ''
  return /^https?:\/\//i.test(v) ? v : `http://${v}`
}

function readLanProbes(): string[] {
  const raw = panelState.panelConfig.lanProbeUrls
  const list = Array.isArray(raw) ? raw.filter(x => typeof x === 'string') : []
  // 兼容上一版只存一个 WAN 地址的配置
  if (!list.some(x => (x || '').trim()) && (panelState.panelConfig.wanProbeUrl || '').trim())
    list[0] = (panelState.panelConfig.wanProbeUrl || '').trim()
  return Array.from({ length: LAN_PROBE_COUNT }, (_, i) => (list[i] || '').trim())
}

async function probeOne(url: string, timeout = 5000): Promise<{ ok: boolean, ms: number }> {
  const target = normalizeProbeUrl(url)
  if (!target)
    return { ok: false, ms: 0 }
  const started = Date.now()
  const ctrl = new AbortController()
  const timer = window.setTimeout(() => ctrl.abort(), timeout)
  try {
    await fetch(`${target}${target.includes('?') ? '&' : '?'}_nb_probe=${Date.now()}`, {
      mode: 'no-cors',
      cache: 'no-store',
      redirect: 'follow',
      signal: ctrl.signal,
    })
    return { ok: true, ms: Date.now() - started }
  }
  catch {
    return { ok: false, ms: Date.now() - started }
  }
  finally {
    window.clearTimeout(timer)
  }
}

const lanEnvLabel = computed(() => {
  const filled = lanDrafts.value
    .map((v, i) => (normalizeProbeUrl(v) ? i : -1))
    .filter(i => i >= 0)
  if (!filled.length)
    return { text: t('apps.linkSlotManage.lanEnvUnset'), tone: 'none' }
  if (filled.some(i => lanStatuses.value[i] === 'checking'))
    return { text: t('apps.linkSlotManage.lanEnvChecking'), tone: 'none' }
  if (filled.some(i => lanStatuses.value[i] === 'ok'))
    return { text: t('apps.linkSlotManage.lanEnvInside'), tone: 'inside' }
  if (filled.every(i => lanStatuses.value[i] === 'fail'))
    return { text: t('apps.linkSlotManage.lanEnvOutside'), tone: 'outside' }
  return { text: t('apps.linkSlotManage.lanEnvPending'), tone: 'none' }
})

async function runLanProbe(index?: number) {
  const seq = ++lanSeq
  const targets = index === undefined ? [0, 1] : [index]
  for (const i of targets) {
    if (!normalizeProbeUrl(lanDrafts.value[i] || ''))
      lanStatuses.value[i] = 'idle'
    else
      lanStatuses.value[i] = 'checking'
  }
  const results = await Promise.all(targets.map(async (i) => {
    const url = lanDrafts.value[i] || ''
    if (!normalizeProbeUrl(url))
      return { i, ok: false, ms: 0, skip: true }
    const r = await probeOne(url)
    return { i, ...r, skip: false }
  }))
  if (seq !== lanSeq)
    return
  for (const r of results) {
    if (r.skip)
      continue
    lanStatuses.value[r.i] = r.ok ? 'ok' : 'fail'
    lanLatencies.value[r.i] = r.ms
  }
}

// 只把本地草稿写进面板配置对象（不落库）；真正持久化只发生在点「保存」时
function applyLanProbesToConfig() {
  panelState.panelConfig.lanProbeUrls = Array.from({ length: LAN_PROBE_COUNT }, (_, i) => {
    const v = (lanDrafts.value[i] || '').trim()
    return v ? normalizeProbeUrl(v) : ''
  })
  panelState.panelConfig.wanProbeUrl = ''
}

// 失焦时只做协议规范化，不落库，也不改变已保存的值
function settleLanProbe(index: number) {
  const next = [...lanDrafts.value]
  next[index] = normalizeProbeUrl(next[index] || '')
  lanDrafts.value = next
}

function handleLanInput(index: number, v: string) {
  const next = [...lanDrafts.value]
  next[index] = v
  lanDrafts.value = next
  lanStatuses.value[index] = 'idle'
  lanLatencies.value[index] = 0
}

function handleLanEnter(index: number, e: KeyboardEvent) {
  if (isImeComposing(e))
    return
  settleLanProbe(index)
  runLanProbe(index)
}

function syncDraftsFromStore() {
  lanDrafts.value = readLanProbes()
  draftNames.value = {
    ...sanitizeLinkSlotNames(panelState.panelConfig.linkSlotNames),
  }
}

const normalizedDraftNames = computed(() => sanitizeLinkSlotNames(draftNames.value))

const hasAnyCustomName = computed(() => Object.keys(normalizedDraftNames.value).length > 0)

const slotRows = computed<SlotRowView[]>(() => {
  const rows: SlotRowView[] = []
  const names = normalizedDraftNames.value
  for (let slot = 0; slot < maxLinkCount.value; slot++) {
    const key = String(slot)
    const defaultLabel = getDefaultLinkSlotLabel(slot, t)
    const customName = names[key] || ''
    const isCustom = Boolean(customName)
    const baseMeta = slot === 0 ? t('apps.linkSlotManage.lanProbeOne') : t('apps.linkSlotManage.lanProbeTwo')
    rows.push({
      slot,
      key,
      defaultLabel,
      metaLabel: isCustom ? t('apps.linkSlotManage.originalPrefix', { name: defaultLabel }) : baseMeta,
      itemCount: slotItemCounts.value[slot] ?? 0,
      isCustom,
    })
  }
  return rows
})

function commitNamesToStore() {
  panelState.panelConfig.linkSlotNames = sanitizeLinkSlotNames(draftNames.value)
}

function handleSlotInput(slotKey: string, val: string) {
  draftNames.value = {
    ...draftNames.value,
    [slotKey]: val,
  }
  commitNamesToStore()
}

function handleSlotBlur(slotKey: string) {
  const raw = draftNames.value[slotKey] ?? ''
  const trimmed = raw.trim().slice(0, LINK_SLOT_NAME_MAX_LENGTH)
  if (trimmed !== raw) {
    const next = { ...draftNames.value }
    if (trimmed)
      next[slotKey] = trimmed
    else
      delete next[slotKey]
    draftNames.value = next
    commitNamesToStore()
  }
}

function handleSlotEnter(slotKey: string, e: KeyboardEvent) {
  if (isImeComposing(e))
    return
  handleSlotBlur(slotKey)
  handleSaveNow()
}

function handleResetSlot(slot: number) {
  const key = String(slot)
  if (!draftNames.value[key])
    return
  const next = { ...draftNames.value }
  delete next[key]
  draftNames.value = next
  commitNamesToStore()
}

function handleResetAll() {
  if (!hasAnyCustomName.value)
    return
  draftNames.value = {}
  commitNamesToStore()
}

async function handleSaveNow() {
  if (saving.value)
    return
  const cleaned = sanitizeLinkSlotNames(draftNames.value)
  draftNames.value = { ...cleaned }
  panelState.panelConfig.linkSlotNames = cleaned
  lanDrafts.value = lanDrafts.value.map(v => normalizeProbeUrl(v || ''))
  applyLanProbesToConfig()
  saving.value = true
  try {
    const { ok, msg } = await panelState.savePanelConfigToCloud()
    if (ok)
      ms.success(t('apps.baseSettings.configSaved'))
    else
      ms.error(t('apps.baseSettings.configFailed', { message: msg || '' }))
  }
  finally {
    saving.value = false
  }
}

async function loadSlotStats(showRefreshToast = false) {
  const seq = ++loadSeq
  loading.value = true
  try {
    const websiteRes = await getListWithGroups<Common.ListResponse<Panel.ItemIconGroup[]>>('website')
    if (seq !== loadSeq)
      return

    const websiteGroups = (websiteRes.code === 0 && Array.isArray(websiteRes.data?.list)) ? websiteRes.data.list : []
    const stats = computeLinkSlotStats([websiteGroups])
    maxLinkCount.value = stats.maxLinkCount
    slotItemCounts.value = stats.slotItemCounts
    loadedOnce.value = true

    if (showRefreshToast)
      ms.success(t('apps.linkSlotManage.detectedCount', { count: stats.maxLinkCount }))
  }
  catch {
    if (seq !== loadSeq)
      return
    ms.error(t('common.networkError'))
    loadedOnce.value = true
  }
  finally {
    if (seq === loadSeq)
      loading.value = false
  }
}

watch(
  () => panelState.groupsVersion,
  () => {
    loadSlotStats(false)
  },
)

// 页面隐藏 / 关闭前把未落盘的防抖保存立刻冲刷，避免刷新丢配置
function handlePageHide() {
  panelState.flushPendingPanelConfigSave()
}

onMounted(() => {
  syncDraftsFromStore()
  loadSlotStats(false)
  if (lanDrafts.value.some(v => (v || '').trim()))
    runLanProbe()
  document.addEventListener('visibilitychange', handlePageHide)
  window.addEventListener('beforeunload', handlePageHide)
})

onBeforeUnmount(() => {
  document.removeEventListener('visibilitychange', handlePageHide)
  window.removeEventListener('beforeunload', handlePageHide)
  panelState.flushPendingPanelConfigSave()
})
</script>

<template>
  <div class="sp-link-manage">
    <!-- 顶部标题与操作栏 -->
    <div class="sp-ls-head">
      <div class="sp-ls-head-meta">
        <div class="sp-ls-title-row">
          <h3 class="sp-ls-title">
            {{ $t('apps.linkSlotManage.appName') }}
          </h3>
          <span class="sp-ls-detected-pill font-mono-tabular">
            {{ $t('apps.linkSlotManage.detectedCount', { count: maxLinkCount }) }}
          </span>
        </div>
        <p class="sp-ls-desc">
          <span class="sp-ls-env-tag" :class="`is-${lanEnvLabel.tone}`">{{ lanEnvLabel.text }}</span>
          <span class="sp-ls-desc-text">{{ $t('apps.linkSlotManage.lanProbeDesc') }}</span>
        </p>
      </div>

      <div class="sp-ls-head-actions">
        <NButton size="small" secondary :loading="loading" @click="loadSlotStats(true)">
          <template #icon>
            <SvgIcon icon="lucide:refresh-cw" />
          </template>
          {{ $t('common.refresh') }}
        </NButton>
      </div>
    </div>

    <!-- 首次加载态 -->
    <div v-if="loading && !loadedOnce" class="sp-ls-loading">
      <NSpin size="small" />
    </div>

    <!-- 动态链接槽位列表 -->
    <template v-else>
      <div class="sp-ls-list-card">
        <div
          v-for="row in slotRows"
          :key="row.key"
          class="sp-ls-row"
          :class="{ 'is-custom': row.isCustom }"
        >
          <div class="sp-ls-meta">
            <span class="sp-ls-icon-slot" aria-hidden="true">
              <span class="sp-ls-icon-wrap">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="sp-ls-net-svg"
                >
                  <rect x="9" y="3" width="6" height="5" rx="1.2" />
                  <rect x="3" y="16" width="6" height="5" rx="1.2" />
                  <rect x="15" y="16" width="6" height="5" rx="1.2" />
                  <path d="M12 8v4" />
                  <path d="M6 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2" />
                </svg>
                <span
                  v-if="row.slot > 0"
                  class="sp-ls-slot-badge font-mono-tabular"
                >
                  {{ row.slot + 1 }}
                </span>
              </span>
            </span>

            <div class="sp-ls-meta-text">
              <span class="sp-ls-slot-name" :title="row.metaLabel">
                {{ row.metaLabel }}
              </span>
            </div>
          </div>

          <div class="sp-ls-input-wrap">
            <div class="sp-ls-wan-row">
              <NInput
                :value="lanDrafts[row.slot] || ''"
                size="small"
                clearable
                :placeholder="$t('apps.linkSlotManage.lanProbePlaceholder')"
                :input-props="{ 'aria-label': row.metaLabel }"
                @update:value="(v: string) => handleLanInput(row.slot, v)"
                @blur="settleLanProbe(row.slot)"
                @keydown.enter="(e: KeyboardEvent) => handleLanEnter(row.slot, e)"
              />
              <NButton size="tiny" secondary :loading="lanStatuses[row.slot] === 'checking'" @click="runLanProbe(row.slot)">
                <template #icon>
                  <SvgIcon icon="lucide:activity" />
                </template>
                {{ $t('apps.linkSlotManage.wanProbeAction') }}
              </NButton>
            </div>
          </div>

          <div class="sp-ls-status-cell">
            <span class="sp-ls-wan-state" :class="`is-${lanStatuses[row.slot]}`">
              <span class="sp-ls-wan-dot" aria-hidden="true" />
              <span v-if="lanStatuses[row.slot] === 'checking'">{{ $t('apps.linkSlotManage.wanChecking') }}</span>
              <span v-else-if="lanStatuses[row.slot] === 'ok'">{{ $t('apps.linkSlotManage.wanOk', { ms: lanLatencies[row.slot] }) }}</span>
              <span v-else-if="lanStatuses[row.slot] === 'fail'">{{ $t('apps.linkSlotManage.wanFail') }}</span>
              <span v-else>{{ $t('apps.linkSlotManage.wanIdle') }}</span>
            </span>
          </div>

        </div>
      </div>

      <!-- 仅 1 个链接时的说明引导 -->
      <div v-if="maxLinkCount <= 1" class="sp-ls-single-hint">
        <SvgIcon icon="lucide:info" class="sp-ls-single-hint-icon" />
        <span>{{ $t('apps.linkSlotManage.singleSlotHint') }}</span>
      </div>
    </template>

    <!-- 底部操作栏 -->
    <div class="sp-ls-footer">
      <span class="sp-ls-footer-hint">{{ $t('apps.linkSlotManage.footerHint') }}</span>
      <NButton size="small" type="primary" :loading="saving" @click="handleSaveNow">
        <template #icon>
          <SvgIcon icon="lucide:save" />
        </template>
        {{ $t('common.save') }}
      </NButton>
    </div>
  </div>
</template>

<style scoped>
.sp-ls-desc-text {
  margin-left: 8px;
}

.sp-ls-env-tag {
  display: inline-flex;
  align-items: center;
  height: 22px;
  padding: 0 9px;
  border-radius: 7px;
  font-size: 12px;
  font-weight: 600;
  color: #8a9199;
  background: rgba(0, 0, 0, 0.05);
}

.sp-ls-env-tag.is-none {
  color: #6b7280;
  background: rgba(107, 114, 128, 0.12);
}

.sp-ls-env-tag.is-inside {
  color: #0f7b4d;
  background: rgba(24, 160, 88, 0.14);
}

.sp-ls-env-tag.is-outside {
  color: #b45309;
  background: rgba(240, 160, 32, 0.16);
}

.sp-ls-wan-row {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
}

.sp-ls-wan-row :deep(.n-input) {
  flex: 1;
  min-width: 0;
}

.sp-ls-wan-state {
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--sp-ink-3, #8a9199);
  white-space: nowrap;
}

.sp-ls-wan-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #c9ced4;
}

.sp-ls-wan-state.is-ok {
  color: #18a058;
}

.sp-ls-wan-state.is-ok .sp-ls-wan-dot {
  background: #18a058;
  box-shadow: 0 0 6px rgba(24, 160, 88, 0.55);
}

.sp-ls-wan-state.is-fail {
  color: #d03050;
}

.sp-ls-wan-state.is-fail .sp-ls-wan-dot {
  background: #d03050;
}

.sp-ls-wan-state.is-checking .sp-ls-wan-dot {
  background: #f0a020;
  animation: wan-blink 0.9s ease-in-out infinite;
}

@keyframes wan-blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.25; }
}
.sp-link-manage {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.sp-ls-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px 16px;
  flex-wrap: wrap;
}

.sp-ls-head-meta {
  flex: 1;
  min-width: 220px;
}

.sp-ls-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.sp-ls-title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--sp-ink);
}

.sp-ls-detected-pill {
  display: inline-flex;
  align-items: center;
  height: 22px;
  padding: 0 9px;
  border-radius: var(--sp-ui-radius-pill);
  border: 1px solid var(--sp-border);
  background-color: var(--sp-subtle);
  color: var(--sp-ink-secondary);
  font-size: 11.5px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
}

.sp-ls-desc {
  margin: 5px 0 0;
  font-size: 12px;
  line-height: 1.5;
  color: var(--sp-ink-muted);
}

.sp-ls-head-actions {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.sp-ls-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 160px;
}

.sp-ls-list-card {
  border: 1px solid var(--sp-border);
  border-radius: var(--sp-ui-radius);
  background-color: var(--sp-surface);
  overflow: hidden;
}

.sp-ls-row {
  display: grid;
  grid-template-columns: 200px minmax(0, 1fr) 104px;
  align-items: center;
  gap: 12px;
  padding: 11px 14px;
  border-top: 1px solid var(--sp-border);
  transition: background-color var(--sp-dur-fast) var(--sp-ease);
}

.sp-ls-row:first-child {
  border-top: none;
}

.sp-ls-row:hover {
  background-color: var(--sp-subtle);
}

.sp-ls-row:hover .sp-ls-count-tag {
  background-color: var(--sp-surface);
}

.sp-ls-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.sp-ls-icon-slot {
  width: 22px;
  height: 22px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: var(--sp-ink);
}

.sp-ls-icon-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.sp-ls-net-svg {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
  opacity: 0.88;
}

.sp-ls-slot-badge {
  position: absolute;
  right: -5px;
  bottom: -4px;
  min-width: 14px;
  height: 14px;
  padding: 0 3px;
  border-radius: 999px;
  background-color: var(--sp-accent);
  color: #ffffff;
  font-size: 10px;
  font-weight: 700;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  box-sizing: border-box;
}

:global(.dark) .sp-ls-slot-badge {
  color: #0a0d12;
}

.sp-ls-meta-text {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.sp-ls-slot-name {
  font-size: 12.5px;
  font-weight: 500;
  color: var(--sp-ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sp-ls-meta-text {
  overflow: visible;
}

.sp-ls-count-tag {
  display: inline-flex;
  align-items: center;
  height: 20px;
  padding: 0 6px;
  border-radius: var(--sp-ui-radius-xs);
  background-color: var(--sp-subtle);
  color: var(--sp-ink-muted);
  font-size: 11px;
  line-height: 1;
  white-space: nowrap;
  flex-shrink: 0;
}

.sp-ls-input-wrap {
  min-width: 0;
}

.sp-ls-status-cell {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  min-width: 0;
}

.sp-ls-custom-tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
  font-weight: 500;
  color: var(--sp-accent);
  white-space: nowrap;
}

.sp-ls-custom-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background-color: var(--sp-accent);
  flex-shrink: 0;
}

.sp-ls-action-cell {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-shrink: 0;
  white-space: nowrap;
}

.sp-ls-single-hint {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 10px 12px;
  border-radius: var(--sp-ui-radius-sm);
  border: 1px solid var(--sp-border);
  background-color: var(--sp-subtle);
  font-size: 12px;
  line-height: 1.5;
  color: var(--sp-ink-secondary);
}

.sp-ls-single-hint-icon {
  font-size: 15px;
  color: var(--sp-ink-muted);
  margin-top: 1px;
  flex-shrink: 0;
}

.sp-ls-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 14px;
  border-top: 1px solid var(--sp-border);
  flex-wrap: wrap;
}

.sp-ls-footer-hint {
  font-size: 12px;
  color: var(--sp-ink-muted);
}

@media (max-width: 640px) {
  .sp-ls-row {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 8px 10px;
  }

  .sp-ls-meta {
    grid-column: 1 / 2;
  }

  .sp-ls-action-cell {
    grid-column: 2 / 3;
    grid-row: 1 / 2;
  }

  .sp-ls-input-wrap {
    grid-column: 1 / -1;
  }

  .sp-ls-status-cell {
    display: none;
  }
}
</style>
