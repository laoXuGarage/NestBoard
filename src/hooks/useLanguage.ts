import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { dateEnUS, dateZhCN, dateZhTW, enUS, zhCN, zhTW } from 'naive-ui'
import { useAppStore } from '@/store'
import type { EffectiveLanguage } from '@/store/modules/app/helper'
import { setLocale } from '@/locales'

export function useLanguage() {
  const appStore = useAppStore()
  const systemLangTick = ref(0)

  function handleLanguageChange() {
    systemLangTick.value += 1
  }

  onMounted(() => {
    window.addEventListener('languagechange', handleLanguageChange)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('languagechange', handleLanguageChange)
  })

  // 本项目只有简体中文，语言固定不随系统或用户设置变化
  const effectiveLanguage = computed<EffectiveLanguage>(() => 'zh-CN')

  watch(
    effectiveLanguage,
    (lang) => {
      setLocale(lang)
    },
    { immediate: true, flush: 'sync' },
  )

  const language = computed(() => {
    switch (effectiveLanguage.value) {
      case 'zh-CN':
        return zhCN
      case 'zh-TW':
        return zhTW
      case 'en-US':
      default:
        return enUS
    }
  })

  const dateLocale = computed(() => {
    switch (effectiveLanguage.value) {
      case 'zh-CN':
        return dateZhCN
      case 'zh-TW':
        return dateZhTW
      case 'en-US':
      default:
        return dateEnUS
    }
  })

  return { language, dateLocale, effectiveLanguage }
}
