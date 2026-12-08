package system

import (
	"sun-panel/global"

	"github.com/gin-gonic/gin"
)

// Version 本项目（NestBoard）自己的版本号，供顶栏版本胶囊与「关于」页使用。
// 版本号唯一来源是 global.NESTBOARD_VERSION，前端不再各自写死。
type Version struct{}

func (v *Version) Get(c *gin.Context) {
	c.JSON(200, gin.H{
		"code":    0,
		"msg":     "OK",
		"version": "v" + global.NESTBOARD_VERSION,
	})
}
