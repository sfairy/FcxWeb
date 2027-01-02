// Package passwordutil 提供口令策略、真实 scrypt v2 哈希与历史格式一次性迁移校验。
//
// 安全约定：
//   - 新写入只允许 v2 scrypt PHC 格式：$scrypt$ln=15,r=8,p=1$<salt_b64>$<key_b64>；
//   - ComparePasswords 只接受 v2 哈希，明文/裸 MD5/旧伪 scrypt 永远不能通过新比对；
//   - 旧格式仅在 VerifyLegacyPassword 中用于登录成功后的一次性在线迁移，
//     迁移失败或不可验证的账号必须由管理员重置口令。
package passwordutil

import (
	"crypto/md5"
	"crypto/rand"
	"crypto/sha256"
	"crypto/subtle"
	"encoding/base64"
	"encoding/hex"
	"errors"
	"fmt"
	"strconv"
	"strings"
	"unicode"
	"unicode/utf8"

	"golang.org/x/crypto/bcrypt"
	"golang.org/x/crypto/scrypt"
)

// v2 scrypt 参数（OWASP 推荐量级，兼顾登录延迟；ln=15 即 N=32768）。
const (
	ScryptLogN     = 15
	ScryptN        = 1 << ScryptLogN
	ScryptR        = 8
	ScryptP        = 1
	ScryptSaltLen  = 16
	ScryptKeyLen   = 32
	V2HashPrefix   = "$scrypt$"
	MinPasswordLen = 8
	MaxPasswordLen = 64
)

var (
	// ErrWeakPassword 表示口令不满足服务端策略。
	ErrWeakPassword = errors.New("密码需为 8-64 位，且至少包含字母与数字，首尾不能有空白")
	// ErrInvalidHashFormat 表示口令摘要格式非法或参数越界。
	ErrInvalidHashFormat = errors.New("口令摘要格式非法")
)

// ValidatePasswordPolicy 校验明文口令策略：8-64 位、至少包含字母与数字、首尾无空白。
func ValidatePasswordPolicy(password string) error {
	if password == "" || strings.TrimSpace(password) != password {
		return ErrWeakPassword
	}
	if !utf8.ValidString(password) {
		return ErrWeakPassword
	}
	length := utf8.RuneCountInString(password)
	if length < MinPasswordLen || length > MaxPasswordLen {
		return ErrWeakPassword
	}
	hasLetter, hasDigit := false, false
	for _, r := range password {
		if unicode.IsSpace(r) && (r == '\n' || r == '\r' || r == '\t') {
			return ErrWeakPassword
		}
		if unicode.IsLetter(r) {
			hasLetter = true
		}
		if unicode.IsDigit(r) {
			hasDigit = true
		}
	}
	if !hasLetter || !hasDigit {
		return ErrWeakPassword
	}
	if password == "12345678" || strings.EqualFold(password, "123456") {
		return ErrWeakPassword
	}
	return nil
}

// HashPassword 使用真实 scrypt 计算 v2 PHC 哈希（随机 16 字节盐）。
func HashPassword(password string) (string, error) {
	if password == "" {
		return "", ErrWeakPassword
	}
	salt := make([]byte, ScryptSaltLen)
	if _, err := rand.Read(salt); err != nil {
		return "", err
	}
	key, err := scrypt.Key([]byte(password), salt, ScryptN, ScryptR, ScryptP, ScryptKeyLen)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("%sln=%d,r=%d,p=%d$%s$%s",
		V2HashPrefix, ScryptLogN, ScryptR, ScryptP,
		base64.RawStdEncoding.EncodeToString(salt),
		base64.RawStdEncoding.EncodeToString(key)), nil
}

// IsV2Hash 判断字符串是否为可解析的 v2 scrypt PHC 哈希。
func IsV2Hash(stored string) bool {
	_, _, _, _, _, err := parseV2Hash(stored)
	return err == nil
}

// ComparePasswords 严格校验 v2 scrypt 哈希；不接受明文、裸 MD5 或未标记旧哈希。
func ComparePasswords(stored, input string) bool {
	if input == "" {
		return false
	}
	logN, r, p, salt, want, err := parseV2Hash(stored)
	if err != nil {
		return false
	}
	got, err := scrypt.Key([]byte(input), salt, 1<<logN, r, p, len(want))
	if err != nil {
		return false
	}
	return subtle.ConstantTimeCompare(want, got) == 1
}

// VerifyLegacyPassword 仅用于旧账号登录时的一次性在线迁移校验。
// 支持的旧格式包括：旧伪 scrypt（含缺少参数分隔符的坏格式）、bcrypt(H(raw)/H(md5(raw)))、
// 裸 MD5(raw) 与早期明文口令。它绝不能被用于新登录或新写入。
func VerifyLegacyPassword(stored, input string) bool {
	stored = strings.TrimSpace(stored)
	if stored == "" || input == "" {
		return false
	}
	if strings.HasPrefix(strings.ToLower(stored), V2HashPrefix) {
		// 无法通过严格 v2 解析的 $scrypt$ 哈希视为旧/坏哈希。
		if IsV2Hash(stored) {
			return false
		}
		return verifyLegacyScrypt(stored, input)
	}
	if strings.HasPrefix(stored, "$2a$") || strings.HasPrefix(stored, "$2b$") || strings.HasPrefix(stored, "$2y$") {
		md5Raw := legacyMD5Hex(input)
		return bcrypt.CompareHashAndPassword([]byte(stored), []byte(md5Raw)) == nil ||
			bcrypt.CompareHashAndPassword([]byte(stored), []byte(input)) == nil
	}
	if len(stored) == 32 && isHex(stored) {
		md5Raw := legacyMD5Hex(input)
		return subtle.ConstantTimeCompare([]byte(strings.ToLower(stored)), []byte(md5Raw)) == 1
	}
	// 早期遗留明文口令：仅在完全相等时迁移。
	return subtle.ConstantTimeCompare([]byte(stored), []byte(input)) == 1
}

// parseV2Hash 严格解析 $scrypt$ln=15,r=8,p=1$<salt>$<key> 并限制参数上限防 DoS。
func parseV2Hash(stored string) (logN, r, p int, salt, key []byte, err error) {
	stored = strings.TrimSpace(stored)
	if !strings.HasPrefix(stored, V2HashPrefix) {
		return 0, 0, 0, nil, nil, ErrInvalidHashFormat
	}
	parts := strings.Split(stored, "$")
	// ["", "scrypt", "ln=15,r=8,p=1", salt, key]
	if len(parts) != 5 || parts[0] != "" || parts[1] != "scrypt" {
		return 0, 0, 0, nil, nil, ErrInvalidHashFormat
	}
	params := strings.Split(parts[2], ",")
	if len(params) != 3 {
		return 0, 0, 0, nil, nil, ErrInvalidHashFormat
	}
	values := map[string]int{}
	for _, item := range params {
		kv := strings.SplitN(strings.TrimSpace(item), "=", 2)
		if len(kv) != 2 {
			return 0, 0, 0, nil, nil, ErrInvalidHashFormat
		}
		number, convErr := strconv.Atoi(kv[1])
		if convErr != nil {
			return 0, 0, 0, nil, nil, ErrInvalidHashFormat
		}
		values[strings.ToLower(strings.TrimSpace(kv[0]))] = number
	}
	logN, ok1 := values["ln"]
	r, ok2 := values["r"]
	p, ok3 := values["p"]
	if !ok1 || !ok2 || !ok3 {
		return 0, 0, 0, nil, nil, ErrInvalidHashFormat
	}
	// 参数边界：ln 14..20，r 1..32，p 1..8，内存 <= 256 MiB。
	if logN < 14 || logN > 20 || r < 1 || r > 32 || p < 1 || p > 8 {
		return 0, 0, 0, nil, nil, ErrInvalidHashFormat
	}
	if int64(128)*int64(r)*int64(1<<logN) > 256<<20 {
		return 0, 0, 0, nil, nil, ErrInvalidHashFormat
	}
	salt, err = base64.RawStdEncoding.DecodeString(parts[3])
	if err != nil || len(salt) < 8 || len(salt) > 64 {
		return 0, 0, 0, nil, nil, ErrInvalidHashFormat
	}
	key, err = base64.RawStdEncoding.DecodeString(parts[4])
	if err != nil || len(key) < 16 || len(key) > 64 {
		return 0, 0, 0, nil, nil, ErrInvalidHashFormat
	}
	return logN, r, p, salt, key, nil
}

// verifyLegacyScrypt 校验旧版伪 scrypt 哈希（仅迁移使用）。
func verifyLegacyScrypt(stored, input string) bool {
	parts := strings.Split(stored, "$")
	// ["", "scrypt", ...]
	if len(parts) < 4 || parts[0] != "" || parts[1] != "scrypt" {
		return false
	}
	var saltHex, keyHex string
	params := [3]int{ScryptN, ScryptR, ScryptP}
	realScrypt := false
	if len(parts) == 5 {
		// 旧版 ScryptPw 坏格式：$scrypt$1638481$<salt_hex>$<key_hex>
		saltHex, keyHex = parts[3], parts[4]
	} else if len(parts) == 7 {
		// 旧版 compareScrypt 期望形态：$scrypt$N$r$p$<salt_hex>$<key_hex>
		n, e1 := strconv.Atoi(parts[2])
		r, e2 := strconv.Atoi(parts[3])
		p, e3 := strconv.Atoi(parts[4])
		if e1 != nil || e2 != nil || e3 != nil {
			return false
		}
		params = [3]int{n, r, p}
		saltHex, keyHex = parts[5], parts[6]
		realScrypt = true
	} else {
		return false
	}
	salt, err := hex.DecodeString(saltHex)
	if err != nil || len(salt) == 0 {
		return false
	}
	want, err := hex.DecodeString(keyHex)
	if err != nil || len(want) == 0 {
		return false
	}
	md5Raw := legacyMD5Hex(input)
	candidates := []string{md5Raw, input}
	for _, candidate := range candidates {
		var got []byte
		if realScrypt && params[0] > 0 && params[1] > 0 && params[2] > 0 {
			if key, err := scrypt.Key([]byte(candidate), salt, params[0], params[1], params[2], len(want)); err == nil {
				got = key
			}
		}
		if got == nil {
			got = legacySHA256KDF([]byte(candidate), salt, params[0], params[1], params[2], len(want))
		}
		if len(got) == len(want) && subtle.ConstantTimeCompare(want, got) == 1 {
			return true
		}
	}
	return false
}

// legacySHA256KDF 复现旧版本的伪 KDF，仅用于验证历史坏哈希并在线迁移，禁止新写入。
func legacySHA256KDF(password, salt []byte, count, currentCount, previousCount, keyLen int) []byte {
	param := sha256.Sum256([]byte(fmt.Sprintf("%d:%d:%d", count, currentCount, previousCount)))
	out := make([]byte, 0, keyLen)
	counter := uint32(0)
	for len(out) < keyLen {
		h := sha256.New()
		h.Write(param[:])
		h.Write(salt)
		var c [4]byte
		c[0] = byte(counter >> 24)
		c[1] = byte(counter >> 16)
		c[2] = byte(counter >> 8)
		c[3] = byte(counter)
		h.Write(c[:])
		h.Write(password)
		block := h.Sum(nil)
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

// legacyMD5Hex 仅用于验证旧版前端 MD5 提交格式。
func legacyMD5Hex(text string) string {
	sum := md5.Sum([]byte(text))
	return hex.EncodeToString(sum[:])
}

func isHex(text string) bool {
	if text == "" {
		return false
	}
	for i := 0; i < len(text); i++ {
		ch := text[i]
		if (ch >= '0' && ch <= '9') || (ch >= 'a' && ch <= 'f') || (ch >= 'A' && ch <= 'F') {
			continue
		}
		return false
	}
	return true
}

// LegacyScryptHashForTest 生成旧版伪 scrypt 坏格式哈希，仅供迁移测试使用。
func LegacyScryptHashForTest(password string) string {
	salt := []byte("0123456789abcdef")
	key := legacySHA256KDF([]byte(password), salt, ScryptN, ScryptR, ScryptP, ScryptKeyLen)
	return fmt.Sprintf("%s%d%d%d$%s$%s", V2HashPrefix, ScryptN, ScryptR, ScryptP,
		hex.EncodeToString(salt), hex.EncodeToString(key))
}

// LegacyMD5ForTest 返回旧版裸 MD5 摘要，仅供迁移测试使用。
func LegacyMD5ForTest(password string) string { return legacyMD5Hex(password) }
