# AGENTS.md

## Project Shape

NestBoard 是单仓库的 Go + Vue 应用。

- 后端：Go 模块 `sun-panel`，Gin + Gorm，SQLite / MySQL，源码在 `server/`（`main.go`、`api/`、`router/`、`initialize/`、`models/`、`lib/`、`global/`、`structs/`）。
- 前端：Vue 3 + Vite + TypeScript + Pinia + Naive UI，源码在 `web/`（`src/`、`public/`、`browser-extension/`）。
- 运行时后端从 `./web` 提供前端静态文件；仓库里提交的 `server/dist/` 就是前端构建产物，供 Docker 构建与发布打包使用。
- 运行时可变数据在 `conf/`、`database/`、`uploads/`、`runtime/`，由 `deploy/entrypoint.sh` 在容器内映射到 `/data`（这几个目录不进仓库）。
- 部署相关都在 `deploy/`：入口脚本、systemd 服务、Linux 安装脚本。

## 约束

- Go 模块路径保持 `sun-panel`，大量 import 与链接参数依赖它，不要随手改名。
- 保留 `Sun-Panel` 的历史命名（代码、脚本、版权声明），这是上游 MIT 项目，抹掉会有许可问题。
- 不要在没要求的情况下重新生成或删除已提交的种子与构建产物：
  - `server/seed/database/database.db`
  - `server/dist/**`
- 前端构建：`cd web && npx vite build`，产物直接输出到 `server/dist/`（vite.config.ts 里配的 outDir）。改完前端必须重新构建，Docker 构建时拷贝的是这份产物。
- 顶层目录只有 `server/`、`web/`、`deploy/`、`screenshots/` 四个，不要再往根上堆新目录或零散脚本。
- 后端构建：`cd server && CGO_ENABLED=0 go build -o nestboard ./main.go`（纯 Go SQLite 驱动，无动态依赖）。

## 品牌约定

- 产品名统一 `NestBoard`。
- 品牌图标：`web/src/assets/brand/nestboard-mark.svg`；站点图标：`web/public/favicon.svg`、`favicon.ico`、`logo.png`。
- 界面固定简体中文，不做多语言切换。

## 代码习惯

- Vue 组件优先复用现有 `web/src/components/apps/*` 结构与 `--sp-*` 样式变量，不要另起视觉体系。
- 面板里所有数值配置以首页实际像素为准，不做等比换算。
- 改 `.vue` 模板结构前先确认 `<script>` / `<template>` / `<style>` 三段位置，避免删坏结构。
