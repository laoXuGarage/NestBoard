# build backend (纯 Go SQLite 驱动，CGO_ENABLED=0 零动态依赖静态构建)
FROM golang:1.23-alpine AS server_image

WORKDIR /build

# 只复制后端与 main.go //go:embed 需要的资源目录（dist / conf / lang / assets）
COPY ./server/go.mod ./server/go.sum ./server/main.go ./
COPY ./server/api ./api
COPY ./server/assets ./assets
COPY ./server/conf ./conf
COPY ./server/dist ./dist
COPY ./server/global ./global
COPY ./server/initialize ./initialize
COPY ./server/lang ./lang
COPY ./server/lib ./lib
COPY ./server/models ./models
COPY ./server/router ./router
COPY ./server/structs ./structs

RUN go env -w GO111MODULE=on GOPROXY=https://goproxy.cn,direct \
    && CGO_ENABLED=0 go build -trimpath -o nestboard \
       -ldflags="-s -w -X sun-panel/global.RUNCODE=release -X sun-panel/global.ISDOCKER=docker" \
       ./main.go


# run_image
FROM alpine:3.21

WORKDIR /app

# 前端构建产物（server/dist）作为静态站点发布
COPY ./server/dist /app/web

COPY --from=server_image /build/nestboard /app/nestboard

# 首次启动用的种子数据（空库模板）
COPY ./server/seed /app/seed

# 入口脚本负责把 /app/{conf,database,uploads,runtime} 链到 /data
COPY ./deploy/entrypoint.sh /entrypoint.sh

EXPOSE 3005

RUN apk add --no-cache bash ca-certificates su-exec tzdata \
    && chmod +x /app/nestboard /entrypoint.sh \
    && test -f /app/nestboard \
    && /app/nestboard -config \
    && mkdir -p /app/defaults \
    && rm -rf /app/defaults/conf \
    && mv /app/conf /app/defaults/conf

ENTRYPOINT ["/entrypoint.sh"]
CMD ["/app/nestboard"]
