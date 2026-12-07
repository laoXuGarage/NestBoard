<div align="center">

<img src="./screenshots/home.webp" width="100%" alt="NestBoard 首页" />

# NestBoard

自用的网站导航面板 · Go 后端 + Vue 3 前端 · 一个容器就能跑

</div>

---

自己家里那台 NAS 上的导航页，把常去的站点按类别排在首页，点开就走。图标、壁纸、内外网地址、界面圆角这些都在面板里直接改，不用碰代码。

基于 [Sun-Panel](https://github.com/hslr-s/sun-panel) 与 [AnGe-Panel](https://github.com/liandu2024/AnGe-Panel) 继续做，按自己的使用习惯改了挺多，不承诺跟上上游节奏。

## 界面

首页：分组图标、大时钟、搜索框、内外网状态胶囊。左上的「国内 / 代理」是实时探测结果，走不通的那条会自己变灰。

<img src="./screenshots/settings.webp" width="49%" alt="详细设定" /> <img src="./screenshots/wallpaper.webp" width="49%" alt="壁纸管理" />

左：设置中心的详细设定，圆角、透明度、间距、行列数全部是实时预览的数字。右：上传文件管理里的壁纸列表，带「使用中」标记，点一下直接换。

<img src="./screenshots/about.webp" width="49%" alt="关于" /> <img src="./screenshots/login.webp" width="49%" alt="登录" />

## 有什么

- **首页**：分组图标导航，时钟日期，搜索框可切必应 / 谷歌
- **搜索**：回车默认走必应，点一下谷歌图标就换成谷歌，之后回车一直用谷歌——只记在浏览器本地，不写后台
- **内外网自适应**：配两个内网检测地址，通内网就直连内网，不通自动落外网
- **图标**：在线图标库、上传图片、文字图标、自定义颜色、拖拽排序、跨分组移动
- **壁纸**：多图管理随时切换，模糊程度和遮罩浓度可调
- **未登录也能看**：没登录时展示一份默认书签，登录后换成你自己的
- **登录**：单管理员，登录默认长期有效，只有主动退出、改密码或停用账号才失效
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

后端需要 Go 1.22 以上，前端需要 Node 18 以上。前端产物要先进 `server/dist`，后端才能对外提供页面。

```bash
cd web
npm install
npm run build           # 类型检查 + 打包，产物输出到 server/dist

cd ../server
go build -o nestboard ./main.go
```

`server/dist` 已经随仓库提交，只想要后端的话可以直接 `go build` 后跑起来，不用装 Node。改了前端再按上面两步重跑，然后 `docker build -t nestboard:latest .` 一步打成镜像。

## 目录结构

```
server/        后端：Go 程序入口、接口、路由、模型、初始化
  main.go        程序入口
  api/           业务接口（登录、图标、分组、上传、设置）
  router/        路由与静态资源
  initialize/    初始化：配置、数据库、缓存、语言
  models/        数据模型
  lib/           通用库（缓存、加密、图标抓取）
  assets/        内嵌资源（版本号、示例配置、语言文件）
  conf/          默认配置
  lang/          语言文件
  seed/          首次启动的空库模板
  dist/          前端构建产物，后端从这里对外提供页面

web/           前端：Vue 3 + Vite + TS
  src/           页面与组件源码
  public/        静态资源、浏览器扩展桥接脚本
  browser-extension/  Chrome / Edge 扩展源码
  index.html     入口页面
  vite.config.ts 构建配置（产物输出到 server/dist）

deploy/        入口脚本、systemd 服务、Linux 安装脚本
screenshots/   README 里的界面截图
Dockerfile     两阶段构建：先编后端，再把 dist 作为静态站点打包
docker-compose.yml
```

运行时数据（数据库、上传、配置、临时文件）在容器内都指向 `/data`，挂出来就不会丢。

## 致谢

- **[AnGe-Panel](https://github.com/liandu2024/AnGe-Panel)（安格）**：这个项目是直接站在它上面继续做的，界面框架、设置中心、图标与壁纸管理、浏览器扩展桥接这些相当一部分代码出自安格，只是我把里面的推广位、社群链接和默认数据换成了自己的。这部分的功劳是他的。
- [Sun-Panel](https://github.com/hslr-s/sun-panel)（红烧猎人）：更早的底座，MIT 许可，本仓库保留了原始版权声明
- [igoutu.cn](https://igoutu.cn/icons)：在线图标源
- 图标库里各站点的图标版权归各站点所有

## 许可

MIT，见 [LICENSE](LICENSE)。
