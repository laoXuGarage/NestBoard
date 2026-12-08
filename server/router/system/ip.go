package system

import (
	"sun-panel/api/api_v1"

	"github.com/gin-gonic/gin"
)

// InitIPInfoRouter 出口 IP / 归属地查询与版本号，首页顶栏使用，无需登录
func InitIPInfoRouter(router *gin.RouterGroup) {
	ipInfo := api_v1.ApiGroupApp.ApiSystem.IPInfoApi
	router.GET("ip", ipInfo.Get)
	router.GET("version", api_v1.ApiGroupApp.ApiSystem.VersionApi.Get)
}
