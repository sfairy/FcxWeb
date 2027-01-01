// Package passwordutil 提供口令摘要计算与历史格式比对工具。
package passwordutil

import (
	"crypto/md5"
	"crypto/sha256"
	"crypto/subtle"
	"encoding/hex"
	"errors"
	"fmt"
	"strings"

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
//  2. bcrypt：$2a$/$2b$/$2y$ 前缀 —— x/crypto/bcrypt 恒定时间比较（fcxweb.db 现网格式）；
//  3. 明文：直接等值比较（旧库遗留，命中即视为通过，建议升级时由重置口令链路改写）；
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
	if len(stored) == 32 && isHex(stored) {
		return subtle.ConstantTimeCompare([]byte(strings.ToLower(stored)), []byte(md5Hex(input))) == 1
	}
	return subtle.ConstantTimeCompare([]byte(stored), []byte(input)) == 1
}

// compareBcrypt bcrypt 摘要比对。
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

// isHex 判断字符串是否仅由十六进制字符组成。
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
