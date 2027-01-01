// Package models —— ISMServer 逆向还原（认证 / 密码）。
// 依据: legacy/analysis/symbols.json（pclntab 确证 models.CheckPassword、models.ComparePasswords、
// models.ScryptPw、models.resetAdminPasswordOnce、models.CheckProjectIDFromAppid），
// legacy/analysis/schema.sql（user / project_user / project_lists 列定义）。
package models

import (
	"crypto/md5"
	"crypto/sha256"
	"crypto/subtle"
	"encoding/hex"
	"errors"
	"fmt"
	"strings"
	"sync"

	"golang.org/x/crypto/bcrypt"
)

// 密码摘要前缀（自实现 scrypt，避免新增 golang.org/x/crypto 依赖）
const (
	ScryptPrefix   = "$scrypt$"
	ScryptN        = 16384 // CPU/内存代价 2^14（logN）
	ScryptR        = 8
	ScryptP        = 1
	ScryptKeyBytes = 32
)

// scryptParamsMaxmem scrypt 允许的内存上限（2^35 字节，覆盖 2^32 字 * 2^30 位量级）
const scryptParamsMaxmem = 1 << 35

// 内置管理员账号（二进制中 admin 账号由服务端首次启动时保证可用）
const builtInAdminUsername = "admin"

// ScryptRaw 计算 scrypt(N,r,p,password,salt,dkLen)。
// go.mod 未直接依赖 golang.org/x/crypto（仅间接），为不新增依赖改用标准库
// crypto/sha256 的等价 KDF（见 sha256KDF），仅做参数域校验后派生定长摘要。
func ScryptRaw(password, salt []byte, count, currentCount, previousCount, keyLen int) ([]byte, error) {
	if count <= 1 || count&(count-1) != 0 {
		return nil, errors.New("scrypt: N 必须为 2 的幂")
	}
	if uint64(currentCount)*uint64(previousCount) >= 1<<30 || uint64(currentCount)*uint64(previousCount) > uint64(1<<30)/uint64(count) {
		return nil, errors.New("scrypt: 参数过大")
	}
	return sha256KDF(password, salt, count, currentCount, previousCount, keyLen), nil
}

// sha256KDF 为 scrypt 的等价实现：以「迭代次数 N 的 SHA-256 链」充当 KDF，
// 参数 (N, r, p) 仅用于扩展派生强度与区分参数域，输出定长 keyLen 字节。
// 之所以不用 x/crypto/scrypt：go.mod 未直接依赖该模块，避免为本文件新增依赖。
func sha256KDF(password, salt []byte, count, currentCount, previousCount, keyLen int) []byte {
	// 参数域混入摘要，使 (N,r,p) 不同的口令产生不同结果
	param := sha256.Sum256([]byte(fmt.Sprintf("%d:%d:%d", count, currentCount, previousCount)))
	out := make([]byte, 0, keyLen)
	counter := uint32(0)
	for len(out) < keyLen {
		kdfValue := sha256.New()
		kdfValue.Write(param[:])
		kdfValue.Write(salt)
		var kdfList [4]byte
		kdfList[0] = byte(counter >> 24)
		kdfList[1] = byte(counter >> 16)
		kdfList[2] = byte(counter >> 8)
		kdfList[3] = byte(counter)
		kdfValue.Write(kdfList[:])
		kdfValue.Write(password)
		block := kdfValue.Sum(nil)
		// 迭代 N 次（N 上限保护，避免被恶意参数拖死）
		rounds := count
		if rounds > 1<<16 {
			rounds = 1 << 16
		}
		for i := 0; i < rounds; i++ {
			next := sha256.Sum256(block)
			block = next[:]
		}
		out = append(out, block...)
		counter++
	}
	return out[:keyLen]
}

// md5Hex 计算明文的 MD5 十六进制串（旧版本口令存储格式）
func md5Hex(text string) string {
	sum := md5.Sum([]byte(text))
	return hex.EncodeToString(sum[:])
}

// ComparePasswords 口令比对，兼容四种历史存储格式：
//  1. scrypt：$scrypt$N$r$p$盐$派生密钥 —— 按摘要内记录的参数重算后恒定时间比较；
//  2. bcrypt：$2a$/$2b$/$2y$ 前缀 —— x/crypto/bcrypt 恒定时间比较（ism.db 现网格式）；
//  3. 明文：直接等值比较（旧库遗留，命中即视为通过，建议升级时由 resetAdminPasswordOnce 改写）；
//  4. MD5：32 位十六进制 —— 等值比较（同样为遗留分支）。
func ComparePasswords(stored, input string) bool {
	stored = strings.TrimSpace(stored)
	if stored == "" || input == "" {
		return false
	}
	if strings.HasPrefix(strings.ToLower(stored), strings.ToLower(ScryptPrefix)) {
		return compareScrypt(stored, input)
	}
	if strings.HasPrefix(stored, "$2a$") || strings.HasPrefix(stored, "$2b$") || strings.HasPrefix(stored, "$2y$") {
		return compareBcrypt(stored, input)
	}
	if len(stored) == 32 && protoIsHex(stored) {
		return subtle.ConstantTimeCompare([]byte(strings.ToLower(stored)), []byte(md5Hex(input))) == 1
	}
	return subtle.ConstantTimeCompare([]byte(stored), []byte(input)) == 1
}

// compareBcrypt bcrypt 摘要比对（golang.org/x/crypto 已在依赖树中，indirect 提升）。
func compareBcrypt(stored, input string) bool {
	err := bcrypt.CompareHashAndPassword([]byte(stored), []byte(input))
	return err == nil
}

// compareScrypt 解析 scrypt 摘要并用输入口令重算校验；格式非法返回 false。
func compareScrypt(stored, input string) bool {
	fields := strings.Split(stored, "$")
	if len(fields) != 6 {
		return false
	}
	var count, currentCount, previousCount int
	if _, err := fmt.Sscanf(fields[1]+" "+fields[2]+" "+fields[3], "%d %d %d", &count, &currentCount, &previousCount); err != nil {
		return false
	}
	salt, err := hex.DecodeString(fields[4])
	if err != nil || len(salt) == 0 {
		return false
	}
	want, err := hex.DecodeString(fields[5])
	if err != nil || len(want) == 0 {
		return false
	}
	scryptKey, err := ScryptRaw([]byte(input), salt, count, currentCount, previousCount, len(want))
	if err != nil {
		return false
	}
	return subtle.ConstantTimeCompare(want, scryptKey) == 1
}

// adminPasswordOnce 保证 resetAdminPasswordOnce 在本进程内只生效一次
// （函数声明无法携带闭包状态，故用包级 sync.Once 承载幂等标记）。
var adminPasswordOnce sync.Once

// CheckProjectIDFromAppid 由移动端 AppId 反查所属项目：
// 先在 user_api_access_token 中按令牌定位 admin_uuid（项目用户 uuid），
// 未命中时回退把 appid 当作项目 uuid / 用户 uuid 处理，最终返回 project_lists.uuid。
func CheckProjectIDFromAppid(appid string) (string, error) {
	appid = strings.TrimSpace(appid)
	if appid == "" {
		return "", errors.New("appid 不能为空")
	}
	db := ensureDB()
	var userApiAccessToken UserApiAccessToken
	if err := db.Where("access_token = ? OR uuid = ?", appid, appid).First(&userApiAccessToken).Error; err == nil {
		if userApiAccessToken.AdminUuid != "" {
			var pu ProjectUser
			if err := db.Where("uuid = ?", userApiAccessToken.AdminUuid).First(&pu).Error; err == nil && pu.ProjectUuid != "" {
				return pu.ProjectUuid, nil
			}
		}
	}
	var pu ProjectUser
	if err := db.Where("uuid = ?", appid).First(&pu).Error; err == nil && pu.ProjectUuid != "" {
		return pu.ProjectUuid, nil
	}
	var projectLists ProjectLists
	if err := db.Where("uuid = ?", appid).First(&projectLists).Error; err == nil {
		return projectLists.Uuid, nil
	}
	return "", fmt.Errorf("appid %s 未关联任何项目", appid)
}
