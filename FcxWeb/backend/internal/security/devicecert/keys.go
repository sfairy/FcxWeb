package devicecert

import (
	"crypto/rand"
	"crypto/rsa"
	"crypto/x509"
	"encoding/pem"
	"errors"
)

// generateRSAKey 生成 2048 位 RSA 私钥。
func generateRSAKey() (*rsa.PrivateKey, error) {
	return rsa.GenerateKey(rand.Reader, 2048)
}

// marshalPrivateKey 将私钥序列化为 PKCS8 PEM。
func marshalPrivateKey(lookupKey interface{}) ([]byte, error) {
	der, err := x509.MarshalPKCS8PrivateKey(lookupKey)
	if err != nil {
		return nil, err
	}
	return pem.EncodeToMemory(&pem.Block{Type: "PRIVATE KEY", Bytes: der}), nil
}

// parsePrivateKey 解析 PEM 私钥（PKCS8/PKCS1 自适应）。
func parsePrivateKey(pemBytes []byte) (interface{}, error) {
	blk, _ := pem.Decode(pemBytes)
	if blk == nil {
		return nil, errors.New("私钥 PEM 解析失败")
	}
	if privateValue, err := x509.ParsePKCS8PrivateKey(blk.Bytes); err == nil {
		return privateValue, nil
	}
	if currentPrivateValue, err := x509.ParsePKCS1PrivateKey(blk.Bytes); err == nil {
		return currentPrivateValue, nil
	}
	return nil, errors.New("不支持的私钥格式")
}
