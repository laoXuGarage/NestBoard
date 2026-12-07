<script setup lang="ts">
/**
 * NestBoard 首页移植层（NestBoard 版）
 * 结构、样式、网格算法沿用上游首页（v5.16.0 时点的结构）逐条照搬，
 * 数据源换成 NestBoard 真实接口 /api/panel/itemIcon/getListWithGroups，
 * 网络能力（自动/手动切换、入口判定、出口 IP 探测与刷新）同样照搬 NestBoard 逻辑。
 */
import markUrl from '@/assets/brand/nestboard-mark.svg'
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import { useOsTheme } from 'naive-ui'
import { edit as editItemApi, getListWithGroups, saveSortBatch } from '@/api/panel/itemIcon'
import AppStarter from '@/views/home/components/AppStarter/index.vue'
import EditItem from '@/views/home/components/EditItem/index.vue'
import { iconScaleFactor } from '@/utils/iconScale'
import { resolveBackgroundImageSrc } from '@/store/modules/panel/helper'
import { router } from '@/router'
import { sanitizeFooterHtml } from '@/utils/cmn'
import { useAppStore, usePanelState } from '@/store'
import { DEFAULT_BOOKMARKS } from './defaultBookmarks'
import './nestboard.css'

interface Group extends Panel.ItemIconGroup {
  items?: Panel.ItemInfo[]
}

type NetMode = 'auto' | 'lan' | 'wan'
type Addr = { url: string, lan: boolean }

interface ViewItem {
  raw: Panel.ItemInfo
  id: number | string
  title: string
  target: string
  img?: string
  online?: string
  letter?: string
  bg?: string
  factor: number
  lanAddrs: number
  wanAddrs: number
}

/* ---------- 设置中心 → 首页：外观与显示项全部读 NestBoard 面板配置 ---------- */
const panelState = usePanelState()
const appStore = useAppStore()
const osTheme = useOsTheme()

const panelCfg = computed(() => panelState.panelConfig)
const isDark = computed(() => (appStore.theme === 'auto' ? osTheme.value === 'dark' : appStore.theme === 'dark'))

const cleanCanvas = computed(() => panelCfg.value.cleanCanvasMode === true)
const showBrand = computed(() => panelCfg.value.topHeaderShow !== false)
const showClock = computed(() => panelCfg.value.topClockShow !== false)
const showSearch = computed(() => panelCfg.value.searchBoxShow !== false)
const brandText = computed(() => (panelCfg.value.logoText || 'NestBoard').trim() || 'NestBoard')

const wallImage = computed(() => resolveBackgroundImageSrc(panelCfg.value.backgroundImageSrc))

/** 自定义壁纸：与旧首页一致，套 blur 与缩放，避免图片边缘发硬 */
const wallStyle = computed(() => {
  const s: Record<string, string> = {}
  if (wallImage.value) {
    s.backgroundImage = `url("${wallImage.value}")`
    s.backgroundSize = 'cover'
    s.backgroundPosition = 'center'
    // 壁纸是整页背景，按配置的模糊值等比收敛（0~40 → 0~6px），否则一层厚模糊等于看不到图
    const blurPx = Math.max(0, Math.min(6, Number(panelCfg.value.backgroundBlur ?? 20) / 4))
    s.filter = `blur(${blurPx}px) saturate(1.05)`
  }
  return s
})

/** 遮罩浓度：深浅主题各有一套（0~100 或 0~1 都兼容） */
const maskAlpha = computed(() => {
  const raw = isDark.value ? panelCfg.value.backgroundMaskDark : panelCfg.value.backgroundMaskLight
  const n = Number(raw)
  if (!Number.isFinite(n))
    return isDark.value ? 0.28 : 0.2
  const v = n > 1 ? n / 100 : n
  return Math.max(0, Math.min(1, v))
})
const maskStyle = computed(() => ({
  background: isDark.value ? `rgba(6,10,22,${maskAlpha.value})` : `rgba(246,248,252,${maskAlpha.value})`,
}))

/** 全局圆角（详细设定里的“统一圆角”）与图标间距 */
const nbVars = computed(() => {
  const c = panelCfg.value
  const v: Record<string, string> = {}
  const on = c.globalRadiusEnabled !== false
  const px = Number(c.globalRadiusPx ?? 20)
  const r = on ? Math.max(0, Math.min(30, Number.isFinite(px) ? px : 20)) : 0
  v['--tile-radius'] = `${r}px`
  v['--radius'] = `${r}px`
  const mw = Number(c.maxWidth)
  if (Number.isFinite(mw) && mw > 0)
    v['--nb-maxw'] = `${mw}${c.maxWidthUnit === '%' ? '%' : 'px'}`

  /* 详细设定 → 首页：边距、间距、字号、颜色、加粗 */
  const num = (raw: unknown, def: number) => {
    const n = Number(raw)
    return Number.isFinite(n) ? Math.max(0, Math.round(n)) : def
  }
  // 详细设定里的数值即首页实际像素（1:1，不做换算）。
  // 上边距额外加上固定顶栏高度（66px），保证内容不会钻到顶栏下面。
  v['--nb-pad-top'] = `${66 + num(c.marginTop, 30)}px`
  v['--nb-pad-bottom'] = `${num(c.marginBottom, 80)}px`
  v['--nb-pad-x'] = `${num(c.marginX, 28)}px`
  v['--nb-group-gap'] = `${num(c.groupToGroupGapPx, 26)}px`
  v['--nb-hero-gap'] = `${num(c.searchToBelowGapPx, 34)}px`
  v['--nb-head-gap'] = `${num(c.tabsToFirstGroupGapPx, 12)}px`
  v['--nb-clock-size'] = `${Math.max(12, num(c.topClockTimeSizePx, 56))}px`
  v['--nb-date-size'] = `${Math.max(8, num(c.topClockDateSizePx, 14))}px`
  v['--nb-brand-size'] = `${Math.max(8, num(c.topHeaderTitleSizePx, 15))}px`
  v['--nb-clock-weight'] = c.topClockTimeBold ? '800' : '700'
  v['--nb-date-weight'] = c.topClockDateBold ? '700' : '400'
  v['--nb-brand-weight'] = c.topHeaderTitleBold ? '800' : '700'
  v['--nb-sep-weight'] = c.topHeaderSepBold ? '900' : '400'
  if (c.topClockTimeColor)
    v['--nb-clock-color'] = c.topClockTimeColor
  if (c.topClockDateColor)
    v['--nb-date-color'] = c.topClockDateColor
  if (c.topHeaderTitleColor)
    v['--nb-brand-color'] = c.topHeaderTitleColor
  if (c.topHeaderSepColor)
    v['--nb-sep-color'] = c.topHeaderSepColor
  // 控件背景透明度（详细设定）：映射到首页毛玻璃强度
  const op = Number(c.controlBgOpacity)
  if (Number.isFinite(op)) {
    const a = Math.max(0, Math.min(1, op > 1 ? op / 100 : op))
    v['--glass'] = `rgba(255,255,255,${(0.06 + a * 0.26).toFixed(3)})`
    v['--glass-strong'] = `rgba(255,255,255,${(0.12 + a * 0.32).toFixed(3)})`
  }
  return v
})

const safeFooterHtml = computed(() => sanitizeFooterHtml(panelCfg.value.footerHtml || ''))
const showFooter = computed(() => Boolean(safeFooterHtml.value))

watch(brandText, (v) => {
  document.title = v
}, { immediate: true })

/* ---------- 配置联动：设置面板改动后面板数据即时回读 ---------- */
watch(() => panelCfg.value.backgroundImageSrc, () => nextTick(() => fitGrid()))
// 图标行/列间距、左右边距、最大宽度变化会改变网格可用宽度与列数，实时重算
watch(
  () => [
    panelCfg.value.iconRowGapPx,
    panelCfg.value.iconColGapPx,
    panelCfg.value.marginX,
    panelCfg.value.maxWidth,
    panelCfg.value.maxWidthUnit,
  ],
  () => nextTick(() => fitGrid()),
)

const NET_KEY = 'nestboard-net-mode'

/* ---------- NestBoard 原版设置中心 / 图标编辑弹窗 ---------- */
const settingShow = ref(false)
const appStarterMounted = ref(false)
const settingsApp = ref<string | undefined>(undefined)
// 登录态：首页默认公开浏览，未登录时在内容区引导登录
const needsLogin = ref(false)
const editing = ref(false)
const editShow = ref(false)
const editMounted = ref(false)
const editData = ref<Panel.ItemInfo | null>(null)
const editGroupId = ref<number | undefined>()

/* ---------- 版本胶囊（照搬 NestBoard：GitHub 仓库 + 页面版本 + 检查更新） ---------- */
const NB_REPO = 'https://github.com/laoXuGarage/NestBoard'
const NB_VER = 'v1.00'
const verText = ref(NB_VER)
const verChecking = ref(false)
const toastText = ref('')
const toastShow = ref(false)
let toastTimer: number | undefined

function showToast(msg: string) {
  toastText.value = msg
  toastShow.value = true
  window.clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => { toastShow.value = false }, 2600)
}

function openRepo() {
  window.open(NB_REPO, '_blank', 'noopener')
}

function cmpVer(a: string, b: string) {
  const pa = String(a || '').replace(/^v/i, '').split('.').map(n => Number.parseInt(n, 10) || 0)
  const pb = String(b || '').replace(/^v/i, '').split('.').map(n => Number.parseInt(n, 10) || 0)
  const len = Math.max(pa.length, pb.length)
  for (let i = 0; i < len; i++) {
    const d = (pa[i] || 0) - (pb[i] || 0)
    if (d !== 0)
      return d > 0 ? 1 : -1
  }
  return 0
}

/** 读取家里 NestBoard 服务器上的首页文件，解析其中的 const VERSION = "..." */
async function fetchLatestVer() {
  try {
    const base = `${location.protocol}//${location.hostname}:11010`
    const r = await fetch(`${base}/index.html?_=${Date.now()}`, { cache: 'no-store' })
    if (!r.ok)
      return ''
    const txt = await r.text()
    const m = txt.match(/const VERSION\s*=\s*["']([^"']+)["']/)
    return m ? m[1] : ''
  }
  catch {
    return ''
  }
}

async function checkUpdate() {
  if (verChecking.value)
    return
  verChecking.value = true
  showToast('正在检查更新…')
  const latest = await fetchLatestVer()
  verChecking.value = false
  if (!latest) {
    showToast('检查失败：读不到 NestBoard 服务器上的页面文件')
    return
  }
  const d = cmpVer(latest, NB_VER)
  if (d > 0)
    showToast(`服务器已是 ${latest}（本页 ${NB_VER}），可同步新版本`)
  else if (d < 0)
    showToast(`当前 ${NB_VER} 比服务器上的 ${latest} 更新`)
  else
    showToast(`已是最新版本 ${NB_VER}`)
}

function openSettings(app: string = 'ThemeLanguage') {
  if (needsLogin.value) {
    goLogin()
    return
  }
  settingsApp.value = app
  appStarterMounted.value = true
  settingShow.value = true
}

function goLogin() {
  router.push('/login')
}

watch(settingShow, (v) => {
  // 设置中心里可能改了分组/站点，关闭后回读一次真实数据
  if (!v)
    loadGroups()
})

function toggleEditing() {
  if (needsLogin.value) {
    showToast('未登录，登录后可编辑书签')
    goLogin()
    return
  }
  editing.value = !editing.value
  if (!editing.value) {
    editShow.value = false
    editData.value = null
    dragging.value = null
    dropHint.value = null
  }
}

function openEdit(raw: Panel.ItemInfo) {
  editData.value = raw
  editGroupId.value = undefined
  editMounted.value = true
  editShow.value = true
}

function openAdd(groupId?: number) {
  if (needsLogin.value) {
    showToast('未登录，登录后可添加书签')
    goLogin()
    return
  }
  editData.value = null
  editGroupId.value = groupId
  editMounted.value = true
  editShow.value = true
}

watch(editShow, (v) => {
  if (v)
    editMounted.value = true
})

function onEdited() {
  loadGroups()
}

const rootRef = ref<HTMLElement | null>(null)
const groupsWrap = ref<HTMLElement | null>(null)
const keyword = ref('')
const loading = ref(true)
const loadError = ref(false)
const clock = ref('--:--')
const dateMain = ref('')
const dateWeek = ref('')

/* ---------- 网络模式：自动 / 内网 / 外网（手动优先，不被自动识别覆盖） ---------- */
function readMode(): NetMode {
  try {
    const v = localStorage.getItem(NET_KEY)
    if (v === 'lan' || v === 'wan' || v === 'auto')
      return v
  } catch {}
  return 'auto'
}

const netMode = ref<NetMode>(readMode())

watch(netMode, (v) => {
  try {
    localStorage.setItem(NET_KEY, v)
  } catch {}
})

/* ---------- 入口判定：完全沿用 NestBoard 的 LAN_RE ---------- */
const LAN_RE = /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|127\.|localhost|::1)/i

const entryHost = ref('')
const entryLan = ref(false)

/* ---------- 内网检测：设置里填 1~2 个内网地址，任一可达即判定当前在内网 ---------- */
function normalizeProbeUrl(raw: string) {
  const v = (raw || '').trim()
  if (!v)
    return ''
  return /^https?:\/\//i.test(v) ? v : `http://${v}`
}

const lanProbes = computed<string[]>(() => {
  const raw = panelState.panelConfig.lanProbeUrls
  const list = (Array.isArray(raw) ? raw : []).map(v => normalizeProbeUrl(String(v || ''))).filter(Boolean)
  const legacy = normalizeProbeUrl(panelState.panelConfig.wanProbeUrl || '')
  if (!list.length && legacy)
    list.push(legacy)
  return list
})

const lanProbeStatus = ref<('idle' | 'checking' | 'ok' | 'fail')[]>([])
/** 内网判定：ok=内网可用；fail=全部不通；unknown=未配置或未检测 */
const lanReach = ref<'unknown' | 'checking' | 'ok' | 'fail'>('unknown')
let lanSeq = 0

async function pingOnce(url: string, timeout = 5000): Promise<boolean> {
  const ctrl = new AbortController()
  const timer = window.setTimeout(() => ctrl.abort(), timeout)
  try {
    await fetch(`${url}${url.includes('?') ? '&' : '?'}_nb_probe=${Date.now()}`, {
      mode: 'no-cors',
      cache: 'no-store',
      redirect: 'follow',
      signal: ctrl.signal,
    })
    return true
  }
  catch {
    return false
  }
  finally {
    window.clearTimeout(timer)
  }
}

async function probeLan() {
  const targets = lanProbes.value
  if (!targets.length) {
    lanProbeStatus.value = []
    lanReach.value = 'unknown'
    return
  }
  const seq = ++lanSeq
  lanReach.value = 'checking'
  lanProbeStatus.value = targets.map(() => 'checking')
  const results = await Promise.all(targets.map(u => pingOnce(u)))
  if (seq !== lanSeq)
    return
  lanProbeStatus.value = results.map(ok => (ok ? 'ok' : 'fail'))
  lanReach.value = results.some(Boolean) ? 'ok' : 'fail'
}

/**
 * 自动模式最终是否走内网地址：
 * 手动模式直接给定；自动模式下只要任一内网检测地址可达就走内网，
 * 全部不可达则改走外网地址；没配检测地址时退回按访问域名判定。
 */
const useLan = computed(() => {
  if (netMode.value === 'lan')
    return true
  if (netMode.value === 'wan')
    return false
  if (lanReach.value === 'ok')
    return true
  if (lanReach.value === 'fail')
    return false
  return entryLan.value
})

const lanProbeLabel = computed(() => {
  if (!lanProbes.value.length)
    return '未设置'
  if (lanReach.value === 'checking')
    return '检测中'
  if (lanReach.value === 'ok')
    return '可达 · 内网'
  if (lanReach.value === 'fail')
    return '全部不可达'
  return '未检测'
})

const modeLabel = computed(() => {
  if (netMode.value === 'lan')
    return '手动 · 内网'
  if (netMode.value === 'wan')
    return '手动 · 外网'
  if (lanReach.value === 'ok')
    return '自动 · 内网'
  if (lanReach.value === 'fail')
    return '自动 · 外网'
  return entryLan.value ? '自动 · 局域网' : '自动 · 外网'
})

/* ---------- 国内直连探测：照搬 NestBoard 原版 probeDirect（/api/ip，带本地缓存兜底） ---------- */
interface DirectState {
  status: 'idle' | 'pending' | 'ok' | 'fail'
  ip?: string
  area?: string
  isp?: string
  detail?: string
  at?: string
  cached?: boolean
  note?: string
}

const DIRECT_CACHE_KEY = 'nestboard-direct-ip'
const directInfo = ref<DirectState>({ status: 'idle' })

function ispFromLocation(loc: string) {
  if (/Unicom/i.test(loc))
    return '联通'
  if (/Telecom/i.test(loc))
    return '电信'
  if (/Mobile/i.test(loc))
    return '移动'
  if (/Broadnet|Broadband/i.test(loc))
    return '宽带'
  return ''
}

function readDirectCache(): DirectState | null {
  try {
    const raw = localStorage.getItem(DIRECT_CACHE_KEY)
    if (!raw)
      return null
    const c = JSON.parse(raw)
    return c && c.ip ? c : null
  }
  catch {
    return null
  }
}

async function probeDirect() {
  directInfo.value = { ...directInfo.value, status: 'pending' }
  const base = `${location.protocol}//${location.hostname}:11010`
  try {
    const r = await fetch(`${base}/api/ip`, { cache: 'no-store' })
    if (!r.ok)
      throw new Error('bad')
    const d = await r.json()
    if (!d || !d.ip)
      throw new Error('empty')
    const city = String(d.city || d.region || '').replace(/市$/, '')
    const isp = ispFromLocation(String(d.location || ''))
    const area = [city, isp].filter(Boolean).join(' · ') || geoCN(d.country_code, d.country) || '国内'
    const st: DirectState = { status: 'ok', ip: d.ip, area, isp, detail: '国内直连', at: nowClock() }
    directInfo.value = st
    try {
      localStorage.setItem(DIRECT_CACHE_KEY, JSON.stringify(st))
    }
    catch {}
  }
  catch {
    const c = readDirectCache()
    if (c) {
      directInfo.value = { ...c, status: 'ok', cached: true, note: '缓存结果（直连探测接口不可达）' }
      return
    }
    directInfo.value = { status: 'fail', note: '直连探测接口 /api/ip 不可达' }
  }
}

/* ---------- 出口 IP 探测（NestBoard probeProxy 的三级兜底） ---------- */
interface ExitState {
  status: 'idle' | 'pending' | 'ok' | 'fail'
  ip?: string
  area?: string
  isp?: string
  at?: string
  note?: string
}

const exitInfo = ref<ExitState>({ status: 'idle' })

const GEO_CN: Record<string, string> = {
  SG: '新加坡', HK: '香港', JP: '日本', US: '美国', TW: '台湾', KR: '韩国', GB: '英国', UK: '英国',
  DE: '德国', FR: '法国', NL: '荷兰', CA: '加拿大', AU: '澳大利亚', RU: '俄罗斯', IN: '印度',
  TH: '泰国', MY: '马来西亚', PH: '菲律宾', VN: '越南', ID: '印尼', AE: '阿联酋', TR: '土耳其',
  BR: '巴西', CH: '瑞士', SE: '瑞典',
}

function geoCN(code?: string, name?: string) {
  const c = String(code || '').toUpperCase()
  if (GEO_CN[c])
    return GEO_CN[c]
  if (c === 'CN' || /China/i.test(name || ''))
    return '中国'
  return name || c || ''
}

const SMALL_REGION: Record<string, number> = { HK: 1, SG: 1, MO: 1 }

const CITY_CN: Record<string, string> = {
  'Chongqing': '重庆', 'Beijing': '北京', 'Shanghai': '上海', 'Tianjin': '天津', 'Guangzhou': '广州',
  'Shenzhen': '深圳', 'Hangzhou': '杭州', 'Chengdu': '成都', 'Wuhan': '武汉', 'Nanjing': '南京',
  'Xi\'an': '西安', 'Suzhou': '苏州', 'Changsha': '长沙', 'Zhengzhou': '郑州', 'Qingdao': '青岛',
  'Ningbo': '宁波', 'Xiamen': '厦门', 'Fuzhou': '福州', 'Kunming': '昆明', 'Guiyang': '贵阳',
  'Dongguan': '东莞', 'Foshan': '佛山', 'Wuxi': '无锡', 'Hefei': '合肥', 'Shenyang': '沈阳',
  'Dalian': '大连', 'Jinan': '济南', 'Nanning': '南宁', 'Nanchang': '南昌', 'Shijiazhuang': '石家庄',
  'Taiyuan': '太原', 'Urumqi': '乌鲁木齐', 'Lhasa': '拉萨', 'Haikou': '海口', 'Sanya': '三亚',
  'Hong Kong': '香港', 'HongKong': '香港', 'Macau': '澳门', 'Macao': '澳门', 'Taipei': '台北',
  'Osaka': '大阪', 'Tokyo': '东京', 'Seoul': '首尔', 'Singapore': '新加坡', 'Bangkok': '曼谷',
  'Los Angeles': '洛杉矶', 'San Jose': '圣何塞', 'New York': '纽约', 'Seattle': '西雅图',
  'Frankfurt': '法兰克福', 'London': '伦敦', 'Amsterdam': '阿姆斯特丹', 'Paris': '巴黎',
  'Sydney': '悉尼', 'Mumbai': '孟买', 'Dubai': '迪拜', 'Taipei City': '台北',
}

function ispCN(raw?: string) {
  const v = String(raw || '').trim()
  if (!v)
    return ''
  const k = v.toLowerCase()
  if (k.includes('unicom'))
    return '联通'
  if (k.includes('telecom'))
    return '电信'
  if (k.includes('mobile'))
    return '移动'
  if (k.includes('broadnet') || k.includes('netcom'))
    return '网通'
  if (k.includes('cernet'))
    return '教育网'
  if (k.includes('hkt') || k.includes('hkbn') || k.includes('hong kong'))
    return '香港宽带'
  return v
}

function cityCN(raw?: string) {
  const c = String(raw || '').trim()
  if (!c)
    return ''
  return CITY_CN[c] || CITY_CN[c.replace(/\s*City$/i, '')] || c
}

function proxyGeo(code?: string, country?: string, city?: string) {
  const cn = geoCN(code, country)
  const c = cityCN(city)
  if (!c || c.toLowerCase() === String(country || '').toLowerCase())
    return cn
  if (SMALL_REGION[String(code || '').toUpperCase()])
    return cn
  return cn ? `${cn} · ${c}` : c
}

function nowClock() {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  return `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
}

let probing = false

async function probeExit() {
  if (probing)
    return
  probing = true
  exitInfo.value = { status: 'pending' }
  const srcs: Array<{ u: string, p: (d: any) => ExitState }> = [
    {
      u: 'https://api.ip.sb/geoip',
      p: d => ({
        status: 'ok',
        ip: d.ip,
        area: proxyGeo(d.country_code, d.country, d.city),
        isp: d.isp || d.organization || '',
        at: nowClock(),
      }),
    },
    {
      u: 'https://ipinfo.io/json',
      p: d => ({ status: 'ok', ip: d.ip, area: proxyGeo(d.country, d.country, d.city), isp: d.org || '', at: nowClock() }),
    },
    {
      u: 'https://api.ipify.org?format=json',
      p: d => ({ status: 'ok', ip: d.ip, area: '仅 IP（地区库不可用）', isp: '', at: nowClock() }),
    },
  ]
  for (const s of srcs) {
    try {
      const ctl = new AbortController()
      const t = window.setTimeout(() => ctl.abort(), 6000)
      const r = await fetch(s.u, { cache: 'no-store', signal: ctl.signal, mode: 'cors' })
      window.clearTimeout(t)
      if (!r.ok)
        continue
      const d = await r.json()
      const o = s.p(d || {})
      if (o && o.ip) {
        exitInfo.value = o
        probing = false
        return
      }
    } catch {}
  }
  exitInfo.value = { status: 'fail', note: '三个海外 IP 服务都取不到（出口不通或浏览器拦截）', at: nowClock() }
  probing = false
}

/* ---------- 地址解析：适配 NestBoard 的多地址（url / lanUrl / extraLinks） ---------- */
function isLanAddr(u: string) {
  const t = (u || '').trim()
  if (!t)
    return false
  try {
    return LAN_RE.test(new URL(/^https?:/i.test(t) ? t : `http://${t}`).hostname)
  } catch {
    return LAN_RE.test(t)
  }
}

function addrsOf(it: Panel.ItemInfo): Addr[] {
  // NestBoard 的 lanUrl 本身就是「内网地址」语义，extraLinks 里标题带内网/局域网的也算内网；
  // 同时保留 NestBoard 的 IP 段兜底判断（直接把 192.168.x 写进 url 也会被认成内网）。
  const list: Addr[] = []
  const seen = new Set<string>()
  const push = (raw: string | undefined, semanticLan: boolean, forceLan = false) => {
    const v = (raw || '').trim()
    if (!v || seen.has(v))
      return
    seen.add(v)
    list.push({ url: v, lan: forceLan || semanticLan || isLanAddr(v) })
  }
  push(it.lanUrl, true)
  push(it.url, false)
  // 只认一个内网地址：编辑弹窗里的「内网地址」固定是第二行，位置即语义
  ;(it.extraLinks || []).slice(0, 1).forEach(l => push(l.url, true, true))
  return list
}

/** 打开规则（NestBoard resolveUrl）：按模式选内外网，缺哪边就回退另一边 */
function pickTarget(it: Panel.ItemInfo) {
  const addrs = addrsOf(it)
  const lan = addrs.filter(a => a.lan)
  const wan = addrs.filter(a => !a.lan)
  if (useLan.value)
    return (lan[0] || wan[0])?.url || ''
  return (wan[0] || lan[0])?.url || ''
}

/* ---------- 图标地址：相对路径补 NestBoard 站点前缀 ---------- */
function iconSrcOf(icon?: Panel.ItemIcon | null) {
  const src = (icon?.src || '').trim()
  if (!src)
    return ''
  if (/^data:|^https?:|^\/\//i.test(src))
    return src
  return `${window.location.origin}/${src.replace(/^\/+/, '')}`
}

/* NestBoard：无图标时按网址取站点图标兜底 */
function favOf(url?: string) {
  const raw = (url || '').trim()
  if (!/^https?:\/\//i.test(raw))
    return ''
  try {
    const host = new URL(raw).hostname
    return host ? `https://favicon.cccyun.cc/${host}` : ''
  } catch {
    return ''
  }
}

function toViewItem(it: Panel.ItemInfo): ViewItem {
  const icon = it.icon || null
  const addrs = addrsOf(it)
  const bg = (icon?.backgroundColor || '').trim()
  const v: ViewItem = {
    raw: it,
    id: it.id ?? it.title,
    title: it.title || '',
    target: pickTarget(it),
    lanAddrs: addrs.filter(a => a.lan).length,
    wanAddrs: addrs.filter(a => !a.lan).length,
    bg: bg && !/^#0000(0000)?$|^transparent$/i.test(bg) ? bg : undefined,
    factor: iconScaleFactor(icon?.scale),
  }
  if (icon && icon.itemType === 2 && icon.src)
    v.img = iconSrcOf(icon)
  else if (icon && icon.itemType === 3 && icon.text)
    v.online = icon.text
  else if (icon && icon.itemType === 1 && icon.text)
    v.letter = icon.text.slice(0, 6)
  else if ((!icon || (!icon.src && !icon.text)) && favOf(it.url))
    v.img = favOf(it.url)
  return v
}

const groups = ref<Group[]>([])

const viewGroups = computed(() => {
  const kw = keyword.value.trim().toLowerCase()
  // 依赖 useLan，网络环境/模式变化后首页链接即时跟随
  const _lan = useLan.value
  return groups.value
    .map((g) => {
      const items = (g.items || []).map(toViewItem)
      if (!kw)
        return { id: g.id, title: g.title || '分组', items }
      return {
        id: g.id,
        title: g.title || '分组',
        items: items.filter(i => i.title.toLowerCase().includes(kw) || i.target.toLowerCase().includes(kw)),
      }
    })
    .filter(g => g.items.length > 0)
})

const firstGroupId = computed(() => (viewGroups.value[0]?.id ?? null))

/* ---------- 时钟 / 日期：格式照搬 NestBoard ---------- */
function tick() {
  const d = new Date()
  const h = String(d.getHours()).padStart(2, '0')
  const m = String(d.getMinutes()).padStart(2, '0')
  clock.value = `${h}:${m}`
  dateMain.value = `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
  dateWeek.value = `星期${['日', '一', '二', '三', '四', '五', '六'][d.getDay()]}`
}

/* ---------- 数据：NestBoard 真实接口 ---------- */
async function loadGroups() {
  try {
    const res = await getListWithGroups<Common.ListResponse<Group[]>>('website')
    if (res.code === 1001) {
      // 未登录：展示内置的默认书签，只读
      needsLogin.value = true
      loadError.value = false
      groups.value = JSON.parse(JSON.stringify(DEFAULT_BOOKMARKS)) as unknown as Group[]
      return
    }
    needsLogin.value = false
    if (res.code === 0 && Array.isArray(res.data?.list))
      groups.value = res.data.list.filter(g => Array.isArray(g.items) && g.items.length > 0)
    loadError.value = false
  } catch {
    loadError.value = true
  } finally {
    loading.value = false
    await nextTick()
    fitGrid()
  }
}

async function refreshAll() {
  await Promise.all([loadGroups(), probeExit(), probeLan()])
}

/* ---------- 入口环境识别 ---------- */
function detectEntry() {
  entryHost.value = window.location.hostname
  // 页面自身在内网域名/内网 IP 时直接判内网（NestBoard detectNet 同款判断）
  entryLan.value = LAN_RE.test(window.location.hostname)
}

/* ---------- 网格：逐条照搬 NestBoard 的 fitGrid ---------- */
function isNarrow() {
  return window.matchMedia('(max-width:820px)').matches
}

function fitGrid() {
  const sec = groupsWrap.value
  const root = rootRef.value
  if (!sec || !root)
    return
  const cfgColGap = Number(panelCfg.value.iconColGapPx)
  // 直接使用「详细设定」里的像素值（0~100），不再截断
  const baseGap = Number.isFinite(cfgColGap) && cfgColGap >= 0 ? Math.min(100, Math.round(cfgColGap)) : 5
  const cfgRowGap = Number(panelCfg.value.iconRowGapPx)
  const baseRowGap = Number.isFinite(cfgRowGap) && cfgRowGap >= 0 ? Math.min(100, Math.round(cfgRowGap)) : 15
  const mainEl = sec.closest('main') as HTMLElement | null
  const cs = mainEl ? getComputedStyle(mainEl) : null
  const pad = cs ? (Number.parseFloat(cs.paddingLeft) || 0) + (Number.parseFloat(cs.paddingRight) || 0) : 56
  const avail = Math.max(160, (mainEl ? mainEl.clientWidth : window.innerWidth) - pad)
  let c: number
  let gap: number
  let cols: number
  if (isNarrow()) {
    cols = Math.round(avail / 76)
    cols = Math.max(3, Math.min(8, cols))
    if (cols % 2)
      cols--
    cols = Math.max(2, cols)
    c = Math.round((avail / cols) * 0.78)
    c = Math.max(44, Math.min(76, c))
    gap = Math.max(8, Math.min(baseGap, Math.floor((avail - cols * c) / (cols - 1))))
    root.style.setProperty('--icon-size', `${c}px`)
    root.style.setProperty('--cgap', `${gap}px`)
    root.style.setProperty('--gap', `${baseRowGap}px`)
  } else {
    c = 68
    gap = baseGap
    root.style.setProperty('--icon-size', `${c}px`)
    root.style.setProperty('--cgap', `${gap}px`)
    root.style.setProperty('--gap', `${baseRowGap}px`)
    cols = Math.max(2, Math.floor((avail + gap) / (c + gap)))
    if (cols % 2)
      cols--
  }
  const total = cols * c + (cols - 1) * gap
  sec.style.setProperty('--gcols', String(cols))
  sec.style.width = `${total}px`
  repackGrid()
}

/* ---------- 每行按偶数格重新排版（NestBoard repackGrid） ---------- */
function repackGrid() {
  const sec = groupsWrap.value
  if (!sec)
    return
  const cols = Number.parseInt(sec.style.getPropertyValue('--gcols')) || 12
  sec.querySelectorAll('.grid').forEach((grid) => {
    const items = [...(grid as HTMLElement).children] as HTMLElement[]
    items.forEach((el) => {
      el.style.gridRow = ''
      el.style.gridColumn = ''
    })
    items.forEach((el, i) => {
      el.style.gridRow = String(Math.floor(i / cols) + 1)
      el.style.gridColumn = `${(i % cols) + 1} / span 1`
    })
  })
}

/* ---------- 编辑态拖拽：组内排序 + 跨组移动 ---------- */
interface DragInfo { groupId?: number, itemId: number | string }
const dragging = ref<DragInfo | null>(null)
const dropHint = ref<{ groupId?: number, index: number } | null>(null)
let dragEndedAt = 0

function isDropBefore(g: Group, idx: number) {
  return Boolean(dropHint.value) && dropHint.value!.groupId === g.id && dropHint.value!.index === idx
}

function isDropAfterLast(g: Group, idx: number) {
  const n = (g.items || []).length
  return Boolean(dropHint.value) && dropHint.value!.groupId === g.id && dropHint.value!.index === n && idx === n - 1
}

function onItemDragStart(e: DragEvent, g: Group, it: ViewItem) {
  if (!editing.value)
    return
  dragging.value = { groupId: g.id, itemId: it.id }
  dropHint.value = null
  if (e.dataTransfer) {
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', String(it.id))
  }
}

function onItemDragOver(e: DragEvent, g: Group, idx: number) {
  if (!dragging.value)
    return
  e.preventDefault()
  e.stopPropagation()
  if (e.dataTransfer)
    e.dataTransfer.dropEffect = 'move'
  const el = e.currentTarget as HTMLElement | null
  if (!el)
    return
  const r = el.getBoundingClientRect()
  dropHint.value = { groupId: g.id, index: e.clientX < r.left + r.width / 2 ? idx : idx + 1 }
}

function onGroupDragOver(e: DragEvent, g: Group) {
  if (!dragging.value)
    return
  e.preventDefault()
  if (e.dataTransfer)
    e.dataTransfer.dropEffect = 'move'
  dropHint.value = { groupId: g.id, index: (g.items || []).length }
}

function onDragEnd() {
  dragging.value = null
  dropHint.value = null
  dragEndedAt = Date.now()
}

async function persistItemOrder(src: Group, dst: Group | null, moved: Panel.ItemInfo) {
  try {
    if (dst) {
      const mv = await editItemApi({ ...moved, itemIconGroupId: dst.id })
      if (mv.code !== 0)
        throw new Error(mv.msg || 'move failed')
    }
    const build = (g: Group): Panel.ItemIconSortRequest => ({
      itemIconGroupId: g.id as number,
      sortItems: (g.items || [])
        .filter(i => typeof i.id === 'number')
        .map((i, idx) => ({ id: i.id as number, sort: idx + 1 })),
    })
    const req = dst ? [build(src), build(dst)] : [build(src)]
    const res = await saveSortBatch(req)
    if (res.code !== 0)
      throw new Error(res.msg || 'sort failed')
    panelState.bumpGroupsVersion()
    showToast(dst ? `已移动到「${dst.title || '分组'}」` : '排序已保存')
  }
  catch {
    showToast('保存失败，已重新加载')
    await loadGroups()
  }
}

async function commitMove() {
  const drag = dragging.value
  const hint = dropHint.value
  if (!drag || !hint) {
    onDragEnd()
    return
  }
  const src = groups.value.find(g => g.id === drag.groupId)
  const dst = groups.value.find(g => g.id === hint.groupId)
  if (!src || !dst) {
    onDragEnd()
    return
  }
  const srcItems = src.items || []
  const from = srcItems.findIndex(i => i.id === drag.itemId)
  if (from < 0) {
    onDragEnd()
    return
  }
  const sameGroup = src.id === dst.id
  let to = hint.index
  if (sameGroup) {
    if (from < to)
      to -= 1
    if (to === from) {
      onDragEnd()
      return
    }
  }
  const [moved] = srcItems.splice(from, 1)
  if (sameGroup) {
    srcItems.splice(Math.max(0, Math.min(to, srcItems.length)), 0, moved)
    src.items = srcItems
  }
  else {
    moved.itemIconGroupId = dst.id
    dst.items = dst.items || []
    dst.items.splice(Math.max(0, Math.min(to, dst.items.length)), 0, moved)
    src.items = srcItems
  }
  onDragEnd()
  await nextTick()
  fitGrid()
  await persistItemOrder(src, sameGroup ? null : dst, moved)
}

/* ---------- 打开网站 ---------- */
function openItem(it: ViewItem) {
  if (Date.now() - dragEndedAt < 300)
    return
  if (editing.value) {
    openEdit(it.raw)
    return
  }
  if (!it.target)
    return
  window.open(it.target, '_blank', 'noopener,noreferrer')
}

function onImgErr(it: ViewItem) {
  const fb = favOf(it.target)
  if (fb) {
    it.img = fb
    return
  }
  it.img = undefined
  it.letter = (it.title || '?').slice(0, 6)
}

/* ---------- 搜索：本地过滤，回车走「上一次用的引擎」，只存本地 ---------- */
const ENGINE_KEY = 'nb_search_engine'
const lastEngine = ref<'bing' | 'google'>('bing')
try {
  const saved = localStorage.getItem(ENGINE_KEY)
  if (saved === 'google' || saved === 'bing')
    lastEngine.value = saved
}
catch {}

function searchWeb(engine: 'bing' | 'google', remember = true) {
  const q = keyword.value.trim()
  if (!q)
    return
  if (remember) {
    lastEngine.value = engine
    try { localStorage.setItem(ENGINE_KEY, engine) }
    catch {}
  }
  const url = engine === 'bing'
    ? `https://www.bing.com/search?q=${encodeURIComponent(q)}`
    : `https://www.google.com/search?q=${encodeURIComponent(q)}`
  window.open(url, '_blank', 'noopener,noreferrer')
}

let timer: number | undefined
let ro: ResizeObserver | undefined

function refreshIp() {
  probeDirect()
  probeExit()
}

onMounted(async () => {
  tick()
  timer = window.setInterval(tick, 1000)
  detectEntry()
  loadGroups()
  probeExit()
  probeDirect()
  // 跨会话先把云端配置（含内网检测地址）拉下来，再做内网判定
  await panelState.updatePanelConfigByCloud().catch(() => false)
  probeLan()
  window.addEventListener('resize', fitGrid)
  if (typeof ResizeObserver !== 'undefined' && rootRef.value) {
    ro = new ResizeObserver(() => fitGrid())
    ro.observe(rootRef.value)
  }
})

watch(lanProbes, () => {
  lanReach.value = 'unknown'
  probeLan()
})

onUnmounted(() => {
  if (timer)
    window.clearInterval(timer)
  ro?.disconnect()
  window.removeEventListener('resize', fitGrid)
})

/* timer 声明提前，供 onMounted 使用 */
</script>

<template>
  <div
    ref="rootRef"
    class="nb-root"
    :class="{ editing, 'is-light': !isDark, 'is-clean': cleanCanvas, 'has-wall-image': Boolean(wallImage) }"
    :style="nbVars"
  >
    <div id="wallpaper" :class="wallImage ? 'wp-image' : 'wp-aurora'" :style="wallStyle" />
    <div id="wallmask" :style="maskStyle" />

    <!-- 顶部工具条 -->
    <div id="topbar">
      <div id="tl">
        <div v-if="showBrand" id="brand">
          <img class="logo logo-img" :src="markUrl" alt="">
          <span>{{ brandText }}</span>
        </div>
        <!-- 入口 / 出口探针：结构与 NestBoard 顶栏 ip-bar 一致 -->
        <div id="ip-bar">
          <div class="ippill" id="ip-cn">
            <span class="dot" :class="directInfo.status === 'ok' ? 'ok' : (directInfo.status === 'pending' ? '' : 'bad')" />
            <span class="k">国内</span>
            <span class="geo" :class="{ bad: directInfo.status === 'fail' }">
              {{ directInfo.status === 'pending' ? '探测中…' : (directInfo.status === 'ok' ? (directInfo.area || '未知') : '未连通') }}
            </span>
            <div class="ippop">
              <div class="tt">
                国内直连线路
              </div>
              <div v-if="directInfo.status === 'pending'" class="r"><span>状态</span><b>正在探测…</b></div>
              <template v-else-if="directInfo.status === 'ok'">
                <div class="r"><span>出口 IP</span><b>{{ directInfo.ip || '—' }}</b></div>
                <div v-if="directInfo.area" class="r"><span>落地</span><b>{{ directInfo.area }}</b></div>
                <div v-if="directInfo.isp" class="r"><span>运营商</span><b class="dim">{{ directInfo.isp }}</b></div>
                <div v-if="directInfo.detail" class="r"><span>线路</span><b class="dim">{{ directInfo.detail }}</b></div>
                <div class="r"><span>状态</span><b class="ok">连通</b></div>
              </template>
              <template v-else>
                <div class="r"><span>出口 IP</span><b>—</b></div>
                <div class="r"><span>状态</span><b class="bad">不通</b></div>
                <div v-if="directInfo.note" class="r"><span>原因</span><b class="dim">{{ directInfo.note }}</b></div>
              </template>
              <div class="r"><span>检测</span><b class="dim">{{ directInfo.at || '-' }}</b></div>
            </div>
          </div>
          <div class="ippill" id="ip-proxy">
            <span
              class="dot"
              :class="exitInfo.status === 'ok' ? 'ok' : (exitInfo.status === 'pending' || exitInfo.status === 'idle' ? '' : 'bad')"
            />
            <span class="k">代理</span>
            <span class="geo" :class="{ bad: exitInfo.status === 'fail' }">
              {{ exitInfo.status === 'pending' || exitInfo.status === 'idle' ? '探测中…'
                : (exitInfo.status === 'ok' ? (exitInfo.area || '未知') : '未连通') }}
            </span>
            <div class="ippop">
              <div class="tt">
                代理线路
              </div>
              <div v-if="exitInfo.status === 'pending' || exitInfo.status === 'idle'" class="r"><span>状态</span><b>正在探测…</b></div>
              <template v-else-if="exitInfo.status === 'ok'">
                <div class="r"><span>出口 IP</span><b>{{ exitInfo.ip || '—' }}</b></div>
                <div v-if="exitInfo.area" class="r"><span>落地</span><b>{{ exitInfo.area }}</b></div>
                <div v-if="exitInfo.isp" class="r"><span>运营商</span><b class="dim">{{ ispCN(exitInfo.isp) }}</b></div>
                <div class="r"><span>状态</span><b class="ok">连通</b></div>
              </template>
              <template v-else>
                <div class="r"><span>出口 IP</span><b>—</b></div>
                <div class="r"><span>状态</span><b class="bad">不通</b></div>
                <div v-if="exitInfo.note" class="r"><span>原因</span><b class="dim">{{ exitInfo.note }}</b></div>
              </template>
              <div class="r"><span>检测</span><b class="dim">{{ exitInfo.at || '-' }}</b></div>
            </div>
          </div>
          <button
            class="tool ipref"
            id="ip-refresh"
            :class="{ spin: exitInfo.status === 'pending' }"
            title="重新探测出口 IP"
            @click.stop="refreshIp()"
          >
            <svg viewBox="0 0 24 24">
              <g transform="translate(12 12) scale(.95) translate(-12 -12)">
                <path d="M20 12a8 8 0 01-13.4 5.9" /><path d="M4 12a8 8 0 0113.4-5.9" />
                <path d="M17.9 2.8v3.9h-3.9" /><path d="M6.1 21.2v-3.9h3.9" />
              </g>
            </svg>
          </button>
        </div>
      </div>
      <!-- 版本胶囊：GitHub 仓库 + 当前首页版本（与 NestBoard 原版 #ver-pill 同构） -->
      <div id="ver-pill" :class="{ checking: verChecking }">
        <button id="v-gh" title="打开 GitHub 仓库" @click="openRepo">
          <svg class="fill" viewBox="0 0 24 24">
            <path d="M12 .3a12 12 0 00-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.9 1.4 3.6 1 .1-.8.4-1.4.8-1.7-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 016 0C17.3 4.7 18.3 5 18.3 5c.6 1.6.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0012 .3z" />
          </svg>
        </button>
        <span class="vsep" />
        <button id="v-check" title="检查更新" @click="checkUpdate">
          <span class="vdot" />
          <span id="ver-text">{{ verText }}</span>
        </button>
      </div>
      <button class="tool" id="t-edit" :class="{ on: editing }" title="编辑：开启后点击图标即打开原版图标设置" @click="toggleEditing">
        <svg viewBox="0 0 24 24"><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z" /></svg>
      </button>
      <button class="tool" id="t-set" title="设置（NestBoard 原版设置中心）" @click="openSettings('ThemeLanguage')">
        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 00.34 1.87l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.7 1.7 0 00-2.87 1.2V21a2 2 0 11-4 0v-.09A1.7 1.7 0 007.2 19.4a1.7 1.7 0 00-1.87.34l-.06.06a2 2 0 11-2.83-2.83l.06-.06A1.7 1.7 0 003 15a2 2 0 010-4h.09A1.7 1.7 0 004.6 8.6a1.7 1.7 0 00-.34-1.87l-.06-.06a2 2 0 112.83-2.83l.06.06A1.7 1.7 0 009 4.6h.09A1.7 1.7 0 0110.8 3V3a2 2 0 114 0v.09A1.7 1.7 0 0116.8 4.6a1.7 1.7 0 001.87-.34l.06-.06a2 2 0 112.83 2.83l-.06.06A1.7 1.7 0 0021 9v.09a2 2 0 010 4h-.09a1.7 1.7 0 00-1.51 1.91z" /></svg>
      </button>
    </div>

    <div class="toast" :class="{ show: toastShow }">
      {{ toastText }}
    </div>

    <main>
      <section class="hero">
        <div v-if="showClock" id="clock">{{ clock }}</div>
        <div v-if="showClock" id="date">
          {{ dateMain }}<span class="sep">·</span>{{ dateWeek }}
        </div>
        <div v-if="showSearch" class="search">
          <input
            v-model="keyword"
            placeholder="搜索本站图标 / 按回车网搜"
            autocomplete="off"
            @keydown.enter.prevent="searchWeb(lastEngine)"
          >
          <div class="sbtns">
            <button class="sbtn" :class="{ on: lastEngine === 'bing' }" title="用必应搜索（回车默认走这里）" @click="searchWeb('bing')">
              <svg class="bi" xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 256 388"><defs><radialGradient id="SVGGZQEKcDW" cx="93.717%" cy="77.818%" r="143.121%" fx="93.717%" fy="77.818%" gradientTransform="matrix(-.65486 -.5438 .75575 -.4712 .963 1.654)"><stop offset="0%" stop-color="#00cacc"/><stop offset="100%" stop-color="#048fce"/></radialGradient><radialGradient id="SVG8Pn4lbDv" cx="13.893%" cy="71.448%" r="150.086%" fx="13.893%" fy="71.448%" gradientTransform="matrix(.55155 -.39387 .23634 .91917 -.107 .112)"><stop offset="0%" stop-color="#00bbec"/><stop offset="100%" stop-color="#2756a9"/></radialGradient><linearGradient id="SVGavx67sXC" x1="50%" x2="50%" y1="0%" y2="100%"><stop offset="0%" stop-color="#00bbec"/><stop offset="100%" stop-color="#2756a9"/></linearGradient></defs><path fill="url(#SVGGZQEKcDW)" d="M129.424 122.047c-7.133.829-12.573 6.622-13.079 13.928c-.218 3.147-.15 3.36 6.986 21.722c16.233 41.774 20.166 51.828 20.827 53.243c1.603 3.427 3.856 6.65 6.672 9.544c2.16 2.22 3.585 3.414 5.994 5.024c4.236 2.829 6.337 3.61 22.818 8.49c16.053 4.754 24.824 7.913 32.381 11.664c9.791 4.86 16.623 10.387 20.944 16.946c3.1 4.706 5.846 13.145 7.04 21.64c.468 3.321.47 10.661.006 13.663c-1.008 6.516-3.021 11.976-6.101 16.545c-1.638 2.43-1.068 2.023 1.313-.939c6.74-8.379 13.605-22.7 17.108-35.687c4.24-15.718 4.817-32.596 1.66-48.57c-6.147-31.108-25.786-57.955-53.444-73.06c-1.738-.95-8.357-4.42-17.331-9.085a1633 1633 0 0 1-4.127-2.154c-.907-.477-2.764-1.447-4.126-2.154c-1.362-.708-5.282-2.75-8.711-4.539l-8.528-4.446a6021 6021 0 0 1-8.344-4.357c-8.893-4.655-12.657-6.537-13.73-6.863c-1.125-.343-3.984-.782-4.701-.723c-.152.012-.838.088-1.527.168"/><path fill="url(#SVG8Pn4lbDv)" d="M148.81 277.994c-.493.292-1.184.714-1.537.938c-.354.225-1.137.712-1.743 1.083a8315 8315 0 0 0-13.204 8.137a2848 2848 0 0 0-8.07 4.997a388 388 0 0 1-3.576 2.198c-.454.271-2.393 1.465-4.31 2.654a2652 2652 0 0 1-7.427 4.586a3958 3958 0 0 0-8.62 5.316a3011 3011 0 0 1-7.518 4.637c-1.564.959-3.008 1.885-3.21 2.058c-.3.257-14.205 8.87-21.182 13.121c-5.3 3.228-11.43 5.387-17.705 6.235c-2.921.395-8.45.396-11.363.003c-7.9-1.067-15.176-4.013-21.409-8.666c-2.444-1.826-7.047-6.425-8.806-8.8c-4.147-5.598-6.829-11.602-8.218-18.396c-.32-1.564-.622-2.884-.672-2.935c-.13-.13.105 2.231.528 5.319c.44 3.211 1.377 7.856 2.387 11.829c7.814 30.743 30.05 55.749 60.15 67.646c8.668 3.424 17.415 5.582 26.932 6.64c3.576.4 13.699.56 17.43.276c17.117-1.296 32.02-6.334 47.308-15.996c1.362-.86 3.92-2.474 5.685-3.585a877 877 0 0 0 4.952-3.14c.958-.615 2.114-1.341 2.567-1.614a91 91 0 0 0 2.018-1.268c.656-.424 3.461-2.2 6.235-3.944l11.092-7.006l3.809-2.406l.137-.086l.42-.265l.199-.126l2.804-1.771l9.69-6.121c12.348-7.759 16.03-10.483 21.766-16.102c2.392-2.342 5.997-6.34 6.176-6.848c.037-.104.678-1.092 1.424-2.197c3.036-4.492 5.06-9.995 6.064-16.484c.465-3.002.462-10.342-.005-13.663c-.903-6.42-2.955-13.702-5.167-18.339c-3.627-7.603-11.353-14.512-22.453-20.076c-3.065-1.537-6.23-2.943-6.583-2.924c-.168.009-10.497 6.322-22.954 14.03c-12.457 7.71-23.268 14.4-24.025 14.87s-2.056 1.263-2.888 1.764z"/><path fill="url(#SVGavx67sXC)" d="m.053 241.013l.054 53.689l.695 3.118c2.172 9.747 5.937 16.775 12.482 23.302c3.078 3.07 5.432 4.922 8.768 6.896c7.06 4.177 14.657 6.238 22.978 6.235c8.716-.005 16.256-2.179 24.025-6.928c1.311-.801 6.449-3.964 11.416-7.029l9.032-5.572v-127.4l-.002-58.273c-.002-37.177-.07-59.256-.188-60.988c-.74-10.885-5.293-20.892-12.948-28.461c-2.349-2.323-4.356-3.875-10.336-7.99a25160 25160 0 0 1-12.104-8.336L28.617 5.835C22.838 1.85 22.386 1.574 20.639.949C18.367.136 15.959-.163 13.67.084C6.998.804 1.657 5.622.269 12.171C.053 13.191.013 26.751.01 100.35l-.003 86.975H0z"/></svg>
            </button>
            <button class="sbtn" :class="{ on: lastEngine === 'google' }" title="用谷歌搜索（回车会记住这里）" @click="searchWeb('google')">
              <svg class="bi" xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 256 262"><path fill="#4285f4" d="M255.878 133.451c0-10.734-.871-18.567-2.756-26.69H130.55v48.448h71.947c-1.45 12.04-9.283 30.172-26.69 42.356l-.244 1.622l38.755 30.023l2.685.268c24.659-22.774 38.875-56.282 38.875-96.027"/><path fill="#34a853" d="M130.55 261.1c35.248 0 64.839-11.605 86.453-31.622l-41.196-31.913c-11.024 7.688-25.82 13.055-45.257 13.055c-34.523 0-63.824-22.773-74.269-54.25l-1.531.13l-40.298 31.187l-.527 1.465C35.393 231.798 79.49 261.1 130.55 261.1"/><path fill="#fbbc05" d="M56.281 156.37c-2.756-8.123-4.351-16.827-4.351-25.82c0-8.994 1.595-17.697 4.206-25.82l-.073-1.73L15.26 71.312l-1.335.635C5.077 89.644 0 109.517 0 130.55s5.077 40.905 13.925 58.602z"/><path fill="#eb4335" d="M130.55 50.479c24.514 0 41.05 10.589 50.479 19.438l36.844-35.974C195.245 12.91 165.798 0 130.55 0C79.49 0 35.393 29.301 13.925 71.947l42.211 32.783c10.59-31.477 39.891-54.251 74.414-54.251"/></svg>
            </button>
          </div>
        </div>
      </section>

      <section v-if="loading" class="sync-state">● 正在读取 NestBoard 站点数据</section>
      <section v-else-if="needsLogin" class="sync-state login-hint">
        <span>● 当前显示默认书签，登录后可使用你自己的导航</span>
        <button class="login-cta" @click="goLogin">
          登录
        </button>
      </section>
      <section v-else-if="loadError" class="sync-state off">● 站点数据读取失败</section>
      <section v-else-if="viewGroups.length === 0" class="sync-state">
        {{ keyword.trim() ? '● 没有匹配的站点' : '● NestBoard 里还没有网站图标' }}
      </section>

      <section ref="groupsWrap" id="groups">
        <div
          v-for="g in viewGroups"
          :key="g.id"
          class="group"
          :data-gid="g.id"
          @dragover="onGroupDragOver($event, g)"
          @drop.prevent.stop="commitMove()"
        >
          <div class="group-head">
            <span class="gpill">
              <span class="dot" /><h2>{{ g.title }}</h2><span class="arr">▾</span>
            </span>
            <!-- 网络模式胶囊：与 NestBoard 一致，只挂在第一个分组标题右侧 -->
            <div v-if="g.id === firstGroupId" id="net-seg" role="group" aria-label="网络模式">
              <button
                class="net-btn" id="net-auto" :class="{ on: netMode === 'auto' }"
                title="自动：检测到局域网就走内网地址，否则走外网"
                @click.stop="netMode = 'auto'"
              >
                <svg viewBox="0 0 24 24">
                  <g transform="translate(12 12) scale(.95) translate(-12 -12)">
                    <path d="M20 12a8 8 0 01-13.4 5.9" /><path d="M4 12a8 8 0 0113.4-5.9" />
                    <path d="M17.9 2.8v3.9h-3.9" /><path d="M6.1 21.2v-3.9h3.9" />
                  </g>
                </svg>
                <span class="lbl">自动</span>
              </button>
              <button
                class="net-btn" id="net-lan" :class="{ on: netMode === 'lan' }"
                title="内网：只用局域网地址（家里/公司内网访问）"
                @click.stop="netMode = 'lan'"
              >
                <svg viewBox="0 0 24 24">
                  <path d="M3.2 10.4 12 3.2l8.8 7.2" />
                  <path d="M5.4 9.6V20a.9.9 0 0 0 .9.9h11.4a.9.9 0 0 0 .9-.9V9.6" />
                  <path d="M9.6 20.9v-5.5h4.8v5.5" />
                </svg>
                <span class="lbl">内网</span>
              </button>
              <button
                class="net-btn" id="net-wan" :class="{ on: netMode === 'wan' }"
                title="外网：只用公网地址（在外面用手机流量访问）"
                @click.stop="netMode = 'wan'"
              >
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="8.6" /><path d="M3.4 12h17.2" />
                  <path d="M12 3.4c2.5 2.4 3.9 5.4 3.9 8.6s-1.4 6.2-3.9 8.6c-2.5-2.4-3.9-5.4-3.9-8.6s1.4-6.2 3.9-8.6z" />
                </svg>
                <span class="lbl">外网</span>
              </button>
            </div>
          </div>

          <div class="grid" @dragover="onGroupDragOver($event, g)" @drop.prevent.stop="commitMove()">
            <div
              v-for="(it, idx) in g.items"
              :key="it.id"
              class="item"
              :class="{
                'drag-src': editing && dragging && dragging.groupId === g.id && dragging.itemId === it.id,
                'drop-before': editing && isDropBefore(g, idx),
                'drop-after': editing && isDropAfterLast(g, idx),
              }"
              :data-c="1"
              :data-target="it.target"
              :title="it.title"
              :draggable="editing"
              @dragstart="onItemDragStart($event, g, it)"
              @dragover="onItemDragOver($event, g, idx)"
              @dragend="onDragEnd"
              @drop.prevent.stop="commitMove()"
              @click="openItem(it)"
            >
              <div class="tile-wrap">
                <div
                  class="tile"
                  :class="{ 'img-icon': Boolean(it.img) }"
                  :style="it.bg ? { background: it.bg } : undefined"
                >
                  <span class="isc" :style="{ transform: `scale(${it.factor.toFixed(3)})` }">
                    <img v-if="it.img" :src="it.img" alt="" decoding="async" @error="onImgErr(it)">
                    <Icon v-else-if="it.online" :icon="it.online" class="nb-online" />
                    <span v-else class="letter">{{ it.letter || (it.title || '?').slice(0, 6) }}</span>
                  </span>
                </div>
              </div>
              <span class="nm">{{ it.title }}</span>
            </div>
            <div v-if="editing" class="item add-tile" title="在这个分组里添加图标" @click="openAdd(g.id)">
              <div class="tile-wrap"><div class="tile addx"><span>＋</span></div></div>
              <span class="nm">添加图标</span>
            </div>
          </div>
        </div>
      </section>

      <footer v-if="showFooter" class="nb-footer" v-html="safeFooterHtml" />
    </main>

    <!-- NestBoard 原版设置中心（原封不动） -->
    <AppStarter v-if="appStarterMounted" v-model:visible="settingShow" :initial-app="settingsApp" />

    <!-- NestBoard 原版图标设置弹窗（原封不动） -->
    <EditItem
      v-if="editMounted"
      v-model:visible="editShow"
      :item-info="editData"
      :item-group-id="editGroupId"
      group-type="website"
      @done="onEdited"
    />
  </div>
</template>

<style scoped>
/* 在线 iconify 图标：与 NestBoard 磨砂板内图标同尺寸 */
.nb-root :deep(.tile .isc) {
  color: #fff;
}

/* 编辑态：图标加虚线框，与 NestBoard 编辑模式观感一致 */
.nb-root.editing .item .tile {
  outline: 1px dashed rgba(124, 196, 255, 0.55);
  outline-offset: 3px;
}

.nb-root.editing .item.add-tile .tile {
  outline: none;
}

.nb-root :deep(.tile .nb-online) {
  font-size: calc(var(--icon-size) * 0.56);
  line-height: 1;
  filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.42));
}
</style>
