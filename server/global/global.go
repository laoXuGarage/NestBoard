package global

import (
	"io/fs"
	"sun-panel/initialize/database"
	"sun-panel/lib/cache"
	"sun-panel/lib/cmn/systemSetting"
	"sun-panel/lib/iniConfig"
	"sun-panel/lib/language"
	"sun-panel/models"

	redis "github.com/redis/go-redis/v9"
	"go.uber.org/zap"
	"gorm.io/gorm"
)

var (
	ISDOCKER    = ""      // 是否为docker模式运行
	RUNCODE     = "debug" // 运行模式：debug | release
	BUILDCOMMIT = ""      // 可选构建 commit 信息
	// NESTBOARD_VERSION 本项目（NestBoard）自己的版本号，从 v1.00 起算，不跟随上游发布号。
	// 前端顶栏版本胶囊与「关于」页都从这里取值，改版本只需改这一处。
	NESTBOARD_VERSION = "1.04"
	// DB_MYSQL  = "mysql"
	// DB_SQLITE = "sqlite"
	DB_DRIVER = database.SQLITE

	// 运行时目录与自定义监听配置（支持 Linux systemd / OpenWrt procd 单二进制运行）
	EmbeddedWebFS fs.FS
	WebDir        string
	SeedDir       string
	DataDir       string
	ListenHost    string
	ListenPort    string
	LogToFile     = true

	// SelfRestartCh 用于自更新原子替换二进制后通知主 HTTP 服务优雅停机并原地 exec 重启。
	SelfRestartCh = make(chan string, 1)
)

// RequestSelfRestart 非阻塞投递原地热重启请求；若已有重启请求排队则返回 false。
func RequestSelfRestart(exePath string) bool {
	select {
	case SelfRestartCh <- exePath:
		return true
	default:
		return false
	}
}

// var Log *cmn.LogStruct

var (
	Lang *language.LangStructObj

	UserToken           cache.Cacher[models.User]
	CUserToken          cache.Cacher[string] // 用户token
	Logger              *zap.SugaredLogger
	LoggerLevel         = zap.NewAtomicLevel() // 支持通过http以及配置文件动态修改日志级别
	VerifyCodeCachePool cache.Cacher[string]
	Config              *iniConfig.IniConfig
	Db                  *gorm.DB
	RedisDb             *redis.Client
	SystemSetting       *systemSetting.SystemSettingCache
	RateLimit           *RateLimiter
)
