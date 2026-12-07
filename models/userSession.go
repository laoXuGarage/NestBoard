package models

import (
	"time"

	"gorm.io/gorm"
	"gorm.io/gorm/clause"
)

// UserSession 持久化客户端会话，把随机 cToken 映射到用户持久 token。
// 作用：服务重启后内存缓存清空，会话仍可从这里恢复，
// 因此登录默认长期有效，只有主动退出、修改密码或账号停用才会失效。
type UserSession struct {
	CToken    string    `gorm:"column:c_token;primaryKey;size:128" json:"cToken"`
	BToken    string    `gorm:"column:b_token;size:128;index" json:"bToken"`
	CreatedAt time.Time `json:"createdAt"`
}

func (UserSession) TableName() string {
	return "user_session"
}

// SaveSession 写入或刷新一条持久会话
func (m *UserSession) SaveSession(db *gorm.DB, cToken string, bToken string) error {
	row := UserSession{CToken: cToken, BToken: bToken, CreatedAt: time.Now()}
	return db.Clauses(clause.OnConflict{UpdateAll: true}).Create(&row).Error
}

// GetByCToken 按客户端会话 token 取回持久 token 与签发时间
func (m *UserSession) GetByCToken(db *gorm.DB, cToken string) (bToken string, issuedAt time.Time, err error) {
	row := UserSession{}
	if err = db.Where("c_token = ?", cToken).First(&row).Error; err != nil {
		return "", time.Time{}, err
	}
	return row.BToken, row.CreatedAt, nil
}

// DeleteByCToken 删除单条会话（主动退出）
func (m *UserSession) DeleteByCToken(db *gorm.DB, cToken string) error {
	if cToken == "" {
		return nil
	}
	return db.Where("c_token = ?", cToken).Delete(&UserSession{}).Error
}

// DeleteByBToken 删除某个用户的所有会话（改密、停用等强制下线场景）
func (m *UserSession) DeleteByBToken(db *gorm.DB, bToken string) error {
	if bToken == "" {
		return nil
	}
	return db.Where("b_token = ?", bToken).Delete(&UserSession{}).Error
}

// ClearExpired 清理超过 maxAge 的历史会话记录，避免表无限增长
func (m *UserSession) ClearExpired(db *gorm.DB, maxAge time.Duration) error {
	return db.Where("created_at < ?", time.Now().Add(-maxAge)).Delete(&UserSession{}).Error
}
