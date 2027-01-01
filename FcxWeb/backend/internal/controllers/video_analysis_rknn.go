package controllers

import (
	"archive/tar"
	"archive/zip"
	"compress/gzip"
	"errors"
	"fcxweb/backend/internal/service"
	"io"
	"os"
	"path/filepath"
	"strings"

	"fcxweb/backend/internal/protocol/videoanalysis"
)

// uploadRKNNModel 上传 RKNN 模型包（单文件或 zip/tar.gz 压缩包），
// 解包后解析芯片型号、输入尺寸与类别元信息。
func (videoController *VideoController) uploadRKNNModel() {
	file, header, err := videoController.GetFile("file")
	if err != nil {
		videoController.videoFail(err)
		return
	}
	defer file.Close()
	dir := filepath.Join("data", "tpl", "analysis")
	if err := os.MkdirAll(dir, 0o755); err != nil {
		videoController.videoFail(err)
		return
	}
	modelName := filepath.Base(header.Filename)
	if modelName == "." || modelName == "" || modelName == string(filepath.Separator) {
		modelName = service.RandString(8) + ".rknn"
	}
	path := filepath.Join(dir, modelName)
	if err := videoController.SaveToFile(header.Filename, path); err != nil {
		videoController.videoFail(err)
		return
	}
	// 上传压缩包时提取其中的 .rknn 模型文件。
	if isRKNNArchive(modelName) {
		extracted, err := extractRKNNPackage(path, dir)
		if err != nil {
			videoController.videoFail(err)
			return
		}
		if len(extracted) > 0 {
			path = extracted[0]
			modelName = filepath.Base(path)
		}
	}
	currentModelInfo := videoanalysis.InspectRknnForUpload(path)
	if chip := inferRKNNChipFromName(modelName); chip != "" {
		currentModelInfo.Chip = chip
	}
	videoController.videoOK(currentModelInfo)
}

// inferRKNNChipFromName 从上传文件名推断 Rockchip 芯片型号，无法识别返回空串。
func inferRKNNChipFromName(itemName string) string {
	lowerName := strings.ToLower(filepath.Base(itemName))
	for _, chip := range []string{"rk3588", "rk3576", "rk3568", "rk3566", "rk3562", "rk3528", "rk1808", "rv1126", "rv1109", "rv1106", "rv1103"} {
		if strings.Contains(lowerName, chip) {
			return chip
		}
	}
	return "rk3588"
}

// isRKNNArchive 判断上传文件名是否为模型压缩包。
func isRKNNArchive(itemName string) bool {
	text := strings.ToLower(itemName)
	return strings.HasSuffix(text, ".zip") || strings.HasSuffix(text, ".tar.gz") || strings.HasSuffix(text, ".tgz")
}

// extractRKNNPackage 从上传压缩包中提取全部 .rknn 模型文件到 dir，返回落盘路径列表。
func extractRKNNPackage(archivePath, dir string) ([]string, error) {
	lowerName := strings.ToLower(archivePath)
	if strings.HasSuffix(lowerName, ".tar.gz") || strings.HasSuffix(lowerName, ".tgz") {
		return extractRKNNTarGz(archivePath, dir)
	}
	zr, err := zip.OpenReader(archivePath)
	if err != nil {
		return nil, err
	}
	defer zr.Close()
	var out []string
	for _, packageValue := range zr.File {
		if packageValue.FileInfo().IsDir() || !strings.HasSuffix(strings.ToLower(packageValue.Name), ".rknn") {
			continue
		}
		dst := filepath.Join(dir, sanitizePackageFileName(filepath.Base(packageValue.Name)))
		if err = os.MkdirAll(dir, 0o755); err != nil {
			return out, err
		}
		rc, err := packageValue.Open()
		if err != nil {
			return out, err
		}
		currentPackageValue, werr := copyReaderToFile(rc, dst)
		_ = rc.Close()
		if werr != nil {
			return out, werr
		}
		if currentPackageValue == 0 {
			return out, errors.New("empty rknn model in archive")
		}
		out = append(out, dst)
	}
	if len(out) == 0 {
		return nil, errors.New("rknn model not found in archive")
	}
	return out, nil
}

// extractRKNNTarGz 从 tar.gz 压缩包中提取 .rknn 模型文件到 dir。
func extractRKNNTarGz(archivePath, dir string) ([]string, error) {
	file, err := os.Open(archivePath)
	if err != nil {
		return nil, err
	}
	defer file.Close()
	gz, err := gzip.NewReader(file)
	if err != nil {
		return nil, err
	}
	defer gz.Close()
	tr := tar.NewReader(gz)
	var out []string
	for {
		hdr, err := tr.Next()
		if err == io.EOF {
			break
		}
		if err != nil {
			return out, err
		}
		if hdr.FileInfo().IsDir() || !strings.HasSuffix(strings.ToLower(hdr.Name), ".rknn") {
			continue
		}
		dst := filepath.Join(dir, sanitizePackageFileName(filepath.Base(hdr.Name)))
		gzValue, werr := copyReaderToFile(tr, dst)
		if werr != nil {
			return out, werr
		}
		if gzValue == 0 {
			return out, errors.New("empty rknn model in archive")
		}
		out = append(out, dst)
	}
	if len(out) == 0 {
		return nil, errors.New("rknn model not found in tar.gz archive")
	}
	return out, nil
}

// copyReaderToFile 将流写入目标文件并返回写入字节数。
func copyReaderToFile(reader io.Reader, dst string) (int64, error) {
	if err := os.MkdirAll(filepath.Dir(dst), 0o755); err != nil {
		return 0, err
	}
	out, err := os.Create(dst)
	if err != nil {
		return 0, err
	}
	fileValue, cpErr := io.Copy(out, reader)
	closeErr := out.Close()
	if cpErr != nil {
		return fileValue, cpErr
	}
	return fileValue, closeErr
}
