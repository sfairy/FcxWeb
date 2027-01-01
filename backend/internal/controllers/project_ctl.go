// Package controllers —— ISMServer 逆向还原（ProjectCtl.go）。
// 项目辅助：资产路径收集、zip 包读写、项目数据访问校验。
package controllers

import (
	"archive/zip"
	"bytes"
	"errors"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"fcxweb/backend/internal/middleware"
)

// collectProjectAssetPaths 收集项目资产路径：扫描项目静态目录下的引用文件清单
func collectProjectAssetPaths(projectUuid string) []string {
	paths := make([]string, 0)
	dir := filepath.Join("data", "project", projectUuid, "assets")
	_ = filepath.Walk(dir, func(path string, fileInfo os.FileInfo, err error) error {
		if err != nil || fileInfo.IsDir() {
			return nil
		}
		addAssetPath(&paths, filepath.ToSlash(path))
		return nil
	})
	return paths
}

// normalizeProjectAssetPath 归一化资产路径：统一斜杠、去前缀 ./ 与 ../ 逃逸
func normalizeProjectAssetPath(text string) string {
	text = strings.ReplaceAll(strings.TrimSpace(text), "\\", "/")
	text = strings.TrimPrefix(text, "./")
	for strings.HasPrefix(text, "../") {
		text = strings.TrimPrefix(text, "../")
	}
	return strings.TrimPrefix(text, "/")
}

// projectCanReadData 判断请求者是否可读取指定项目的数据（管理员或项目成员）
func projectCanReadData(request *http.Request, projectUuid string) bool {
	return requestProjectAllowed(middleware.GetClaims(request), projectUuid)
}

// readProjectZipPackage 读取 zip 项目包：返回包内全部文件（路径 -> 内容）
func readProjectZipPackage(payloadBuffer []byte) (map[string][]byte, error) {
	zr, err := zip.NewReader(bytes.NewReader(payloadBuffer), int64(len(payloadBuffer)))
	if err != nil {
		return nil, err
	}
	files := make(map[string][]byte, len(zr.File))
	for _, packageValue := range zr.File {
		packageName, err := safeZipName(packageValue.Name)
		if err != nil {
			return nil, err
		}
		rc, err := packageValue.Open()
		if err != nil {
			return nil, err
		}
		currentPackageValue, err := io.ReadAll(rc)
		rc.Close()
		if err != nil {
			return nil, err
		}
		files[packageName] = currentPackageValue
	}
	return files, nil
}

// writeProjectZipPackage 将文件集合写入 zip 包，返回 zip 字节
func writeProjectZipPackage(files map[string][]byte) ([]byte, error) {
	writeBuffer := new(bytes.Buffer)
	zw := zip.NewWriter(writeBuffer)
	for packageName, content := range files {
		packageValue, err := zw.Create(packageName)
		if err != nil {
			return nil, err
		}
		if _, err := packageValue.Write(content); err != nil {
			return nil, err
		}
	}
	if err := zw.Close(); err != nil {
		return nil, err
	}
	return writeBuffer.Bytes(), nil
}

// requestProjectAllowed 判断请求者对项目的访问权：管理员放行，否则须匹配项目 uuid
func requestProjectAllowed(claims *middleware.MyClaims, projectUuid string) bool {
	if claims == nil {
		return false
	}
	if claims.Admin {
		return true
	}
	return projectUuid == "" || claims.ProjectUUID == projectUuid
}

// safeZipName 校验 zip 条目名安全（拒绝绝对路径与 .. 逃逸）
func safeZipName(itemName string) (string, error) {
	itemName = filepath.ToSlash(itemName)
	if itemName == "" || strings.HasPrefix(itemName, "/") {
		return "", errors.New("非法 zip 条目: " + itemName)
	}
	if _, err := maintenanceSafePath(".", itemName); err != nil {
		return "", err
	}
	return itemName, nil
}
