<script setup lang="ts">
import { onMounted, ref } from 'vue'
import markUrl from '@/assets/brand/nestboard-mark.svg'
import { APP_VERSION_FALLBACK, fetchAppVersion } from '@/config/version'

// 版本号跟随后端 global.NESTBOARD_VERSION，不跟随上游发布号
const VERSION = ref(APP_VERSION_FALLBACK)
const GITHUB_URL = 'https://github.com/laoXuGarage'

onMounted(async () => {
  const v = await fetchAppVersion()
  if (v)
    VERSION.value = v
})
</script>

<template>
  <div class="sp-about-wrap">
    <div class="sp-about-hero">
      <img class="sp-about-logo-img" :src="markUrl" width="68" height="68" alt="NestBoard">
      <h2 class="sp-about-name">
        NestBoard
      </h2>
      <span class="sp-version-pill font-mono-tabular">{{ VERSION }}</span>
    </div>

    <p class="sp-about-desc">
      家庭内网导航面板
    </p>

    <div class="sp-about-divider" />

    <div class="sp-about-links">
      <a
        :href="GITHUB_URL"
        target="_blank"
        rel="noopener noreferrer"
        class="sp-community-chip"
      >
        <svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true">
          <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.4 7.4 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
        </svg>
        <span>GitHub</span>
      </a>
    </div>

    <div class="sp-about-credit">
      <a
        href="https://github.com/hslr-s/sun-panel"
        target="_blank"
        rel="noopener noreferrer"
        class="sp-about-link"
      >基于 Sun-Panel 开源版二次开发</a>
      <span class="mx-2 opacity-40">·</span>
      <a
        href="https://github.com/liandu2024/AnGe-Panel"
        target="_blank"
        rel="noopener noreferrer"
        class="sp-about-link"
      >部分代码来自 AnGe-Panel（安格）</a>
      <span class="mx-2 opacity-40">·</span>
      <a
        href="https://igoutu.cn/icons"
        target="_blank"
        rel="noopener noreferrer"
        class="sp-about-link"
      >Icons by igoutu.cn</a>
    </div>
  </div>
</template>

<style scoped>
.sp-about-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 18px 0 8px;
  text-align: center;
}

.sp-about-hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.sp-about-logo-img {
  width: 68px;
  height: 68px;
  display: block;
  object-fit: contain;
  margin-bottom: 6px;
}

.sp-about-name {
  margin: 0;
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--sp-ink);
}

.sp-version-pill {
  display: inline-flex;
  align-items: center;
  padding: 3px 11px;
  border-radius: var(--sp-ui-radius-pill);
  background-color: var(--sp-accent-tint);
  color: var(--sp-accent);
  font-size: 12px;
  font-weight: 600;
  line-height: 1.5;
}

.sp-about-desc {
  margin: 12px 0 0;
  font-size: 12.5px;
  color: var(--sp-ink-muted);
}

.sp-about-divider {
  width: 100%;
  height: 1px;
  background-color: var(--sp-border);
  margin: 18px 0 16px;
}

.sp-about-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.sp-community-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 34px;
  padding: 0 14px;
  border-radius: var(--sp-ui-radius-sm);
  border: 1px solid var(--sp-border);
  background-color: var(--sp-subtle);
  color: var(--sp-ink);
  font-size: 13px;
  text-decoration: none;
  transition: border-color var(--sp-dur-fast) var(--sp-ease),
              color var(--sp-dur-fast) var(--sp-ease);
}

.sp-community-chip:hover {
  border-color: var(--sp-accent);
  color: var(--sp-accent);
}

.sp-about-credit {
  margin-top: 20px;
  font-size: 12px;
  color: var(--sp-ink-muted);
}

.sp-about-link {
  color: var(--sp-ink-secondary);
  text-decoration: none;
}

.sp-about-link:hover {
  color: var(--sp-accent);
}
</style>
