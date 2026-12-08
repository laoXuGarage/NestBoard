package system

import (
	"encoding/json"
	"io"
	"net/http"
	"regexp"
	"strings"
	"sync"
	"time"

	"github.com/gin-gonic/gin"
)

// IPInfo 返回面板所在主机（家宽直连线路）的出口 IP 与归属地，
// 供首页「国内」胶囊展示。接口不校验登录：仅暴露公网出口信息。
type IPInfo struct{}

type ipInfoCache struct {
	mu   sync.Mutex
	data map[string]interface{}
	at   time.Time
}

var ipInfoResult = &ipInfoCache{}

const ipInfoTTL = 90 * time.Second

var (
	httpClientIPInfo = &http.Client{Timeout: 8 * time.Second}
	reMyIPIPIP       = regexp.MustCompile(`([0-9]{1,3}(?:\.[0-9]{1,3}){3})`)
	reMyIPIPArea     = regexp.MustCompile(`来自于[：:]+\s*(.*)$`)
)

func (a *IPInfo) Get(ctx *gin.Context) {
	ipInfoResult.mu.Lock()
	if ipInfoResult.data != nil && time.Since(ipInfoResult.at) < ipInfoTTL {
		data := ipInfoResult.data
		ipInfoResult.mu.Unlock()
		ctx.JSON(http.StatusOK, data)
		return
	}
	ipInfoResult.mu.Unlock()

	data, ok := fetchIPInfo()
	if !ok {
		ctx.JSON(http.StatusOK, gin.H{"code": 1200, "msg": "IP 归属地服务均不可达"})
		return
	}

	ipInfoResult.mu.Lock()
	ipInfoResult.data = data
	ipInfoResult.at = time.Now()
	ipInfoResult.mu.Unlock()

	ctx.JSON(http.StatusOK, data)
}

// fetchIPInfo 先走国内接口（myip.ipip.net），失败再走海外接口
func fetchIPInfo() (map[string]interface{}, bool) {
	if d, ok := fetchMyIPIP(); ok {
		return d, true
	}
	for _, u := range []string{"https://api.ip.sb/geoip", "https://ipinfo.io/json"} {
		if d, ok := fetchJSONGeo(u); ok {
			return d, true
		}
	}
	return nil, false
}

func getBody(u string) ([]byte, bool) {
	resp, err := httpClientIPInfo.Get(u)
	if err != nil {
		return nil, false
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		return nil, false
	}
	body, err := io.ReadAll(io.LimitReader(resp.Body, 1<<16))
	if err != nil || len(body) == 0 {
		return nil, false
	}
	return body, true
}

// fetchMyIPIP 解析 myip.ipip.net 的纯文本：当前 IP：27.8.42.127 来自于：中国 重庆 重庆 联通
func fetchMyIPIP() (map[string]interface{}, bool) {
	body, ok := getBody("http://myip.ipip.net/")
	if !ok {
		return nil, false
	}
	text := strings.TrimSpace(string(body))
	ip := reMyIPIPIP.FindString(text)
	if ip == "" {
		return nil, false
	}
	area := ""
	if m := reMyIPIPArea.FindStringSubmatch(text); len(m) > 1 {
		area = strings.TrimSpace(m[1])
	}
	parts := strings.Fields(area)
	d := map[string]interface{}{
		"ip":      ip,
		"country": "中国",
		"source":  "myip.ipip.net",
	}
	if len(parts) > 0 {
		if len(parts) > 1 {
			d["region"] = parts[1]
		} else {
			d["region"] = parts[0]
		}
	}
	if len(parts) > 1 {
		d["city"] = parts[1]
	}
	if len(parts) > 2 {
		d["city"] = parts[2]
	}
	if len(parts) > 0 {
		d["isp"] = parts[len(parts)-1]
		d["location"] = parts[len(parts)-1]
	}
	return d, true
}

func fetchJSONGeo(u string) (map[string]interface{}, bool) {
	body, ok := getBody(u)
	if !ok {
		return nil, false
	}
	var raw map[string]interface{}
	if err := json.Unmarshal(body, &raw); err != nil {
		return nil, false
	}
	ip, _ := raw["ip"].(string)
	if ip == "" {
		return nil, false
	}
	d := map[string]interface{}{"ip": ip, "source": u}
	for k, v := range raw {
		d[k] = v
	}
	// 统一运营商字段名
	if _, has := d["isp"]; !has {
		if org, ok2 := raw["org"].(string); ok2 && org != "" {
			d["isp"] = org
		}
	}
	return d, true
}
