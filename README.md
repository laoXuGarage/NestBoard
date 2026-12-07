# NestBoard

自己用的导航面板。Go 写后端，Vue 3 写前端，数据存在 SQLite 里，一个容器就能跑。

基于 [Sun-Panel](https://github.com/hslr-s/sun-panel) 二次开发，首页、图标管理、壁纸这些按自己的习惯改了不少地方，不承诺跟上上游节奏。

## 有什么

- **首页**：分组图标导航，顶部时钟日期，搜索框可切百度 / 必应
- **内外网自适应**：配两个内网检测地址，内网通就直连内网地址，不通自动落到外网地址
- **图标**：在线图标库、上传图片、文字图标、自定义颜色都支持
- **壁纸**：上传多张随时切换，模糊程度和遮罩浓度可调
- **分组**：拖拽排序，支持跨分组移动
- **登录**：单管理员，登录默认长期有效，只有主动退出、改密码或停用账号才会失效
- **数据**：图标、分组、壁纸、配置全在 `/data` 下，备份就是拷这个目录

## 部署

```yaml
services:
  nestboard:
    build: .
    image: nestboard:latest
    container_name: nestboard
    volumes:
      - ./data:/data
    ports:
      - "3005:3005"
    restart: unless-stopped
```

```bash
docker build -t nestboard:latest .
docker compose up -d
```

默认账号 `admin`，密码 `admin`，第一次登录后建议在「账号管理」里改掉。

## 从源码构建

后端需要 Go 1.22 以上，前端需要 Node 18 以上。

```bash
npm install
npx vite build          # 前端产物输出到 dist/
go build -o nestboard ./main.go
```

Dockerfile 里已经包含前端产物拷贝，`docker build .` 一步到位。

## 目录结构

```
main.go          程序入口
api/             业务接口（登录、图标、分组、上传、设置）
router/          路由与静态资源挂载
initialize/      初始化：配置、数据库、缓存、语言
models/          数据模型
lib/             通用库（缓存、加密、图标抓取等）
src/             前端源码（Vue 3 + Vite + TS）
dist/            前端构建产物，Docker 构建时打包进去
seed/            首次启动用的空数据库模板
docker/          容器入口脚本
```

运行时数据（数据库、上传、配置、日志）在容器内都指向 `/data`，挂出来就不会丢。

## 致谢

- [Sun-Panel](https://github.com/hslr-s/sun-panel)：本项目的底座，MIT 许可
- [igoutu.cn](https://igoutu.cn/icons)：在线图标源
- 图标库里各站点的图标版权归各站点所有

## 许可

MIT，见 [LICENSE](LICENSE)。
