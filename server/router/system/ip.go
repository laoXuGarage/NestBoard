package system

import (
	"sun-panel/api/api_v1"

	"github.com/gin-gonic/gin"
)

// InitIPInfoRouter 出口 IP / 归属地查询，首页「国内」胶囊使用，无需登录
func InitIPInfoRouter(router *gin.RouterGroup) {
	ipInfo := api_v1.ApiGroupApp.ApiSystem.IPInfoApi
	router.GET("ip", ipInfo.Get)
}
