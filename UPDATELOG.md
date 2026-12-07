# 更新说明

本仓库是自建自用的分支，版本号从 v1.00 起算，不跟随上游发布号。

## 未发布

- 目录重构成 `server/`（Go 后端 + dist + seed）、`web/`（Vue 源码 + 浏览器扩展）、`deploy/`、`screenshots/` 四块，根目录从 43 项降到 15 项
- 前端构建产物改为输出到 `server/dist`，Dockerfile 跟着改路径
- 删除从未被引用的 `config/`（vite proxy 死代码）
- 顶层目录合并：`scripts/`、`packaging/`、`docker/` 与根目录 `install.sh` 全部并进 `deploy/`，删掉空的 `runtime/`、`uploads/`、`.husky/`、`.vscode/`
- 去掉重复的 `pnpm-lock.yaml`（统一用 npm）、`sun-panel.code-workspace`、`.commitlintrc.json`
- 环境变量前缀 `ANGE_*` 统一改为 `NESTBOARD_*`
- 顶栏版本胶囊改为 v1.00，与关于页一致
- 搜索框记住上一次用的引擎：回车走上次用的那个，默认必应，存在 localStorage 不同步后台

## v1.00

首个自用版本，在 Sun-Panel 基础上做了这些改动：

- 首页重做为分组图标导航，支持搜索、时钟日期、内外网状态提示
- 图标管理：在线图标库、上传、文字图标、自定义颜色、拖拽排序、跨分组移动
- 壁纸：多图管理、一键切换、模糊与遮罩浓度可调
- 网络检测：两个内网地址，只在你点保存时才写库，打开设置回显已保存值
- 登录：默认长期有效，只有主动退出、改密码或停用账号才失效；改昵称等资料编辑不再踢下线
- 去掉网页收藏与多语言设置，界面固定中文
- 品牌与图标全部换成 NestBoard
