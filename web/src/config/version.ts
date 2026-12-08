// NestBoard 版本号的唯一来源是后端 global.NESTBOARD_VERSION（GET /api/version）。
// 下面的常量只是首屏兜底，避免接口返回前版本胶囊一片空白，正常情况会被接口值覆盖。
export const APP_VERSION_FALLBACK = 'v1.06'

/** 向同源后端取版本号；失败返回空串，调用方继续用兜底值。 */
export async function fetchAppVersion(): Promise<string> {
  try {
    const r = await fetch('/api/version', { cache: 'no-store' })
    if (!r.ok)
      return ''
    const d: any = await r.json()
    const v = d && typeof d.version === 'string' ? d.version.trim() : ''
    return v
  }
  catch {
    return ''
  }
}
