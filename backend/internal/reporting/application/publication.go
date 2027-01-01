// Package application —— ISMServer 逆向还原（Publication.go）。
package application

import (
	"context"
	"errors"
	"fmt"
	"sort"
	"strings"
	"time"

	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/reporting/store"
)

type PublicationService struct {
	// repo 模板版本仓储（发布记录读写）
	repo PublicationRepository
}

// PublicationRepository 发布记录仓储接口（由 store.GormTemplateRepository 实现）。
type PublicationRepository interface {
	// GetPublishedVersion 取模板当前已发布版本记录。
	GetPublishedVersion(templateUUID string) (*models.CustomReportTemplateVersion, error)
	// ListVersions 列模板版本历史。
	ListVersions(templateUUID string) ([]models.CustomReportTemplateVersion, error)
}

// NewPublicationService 创建发布服务（repo 可为 nil，调用方法时再校验）。
func NewPublicationService(repo PublicationRepository) *PublicationService {
	return &PublicationService{repo: repo}
}

// normalizeName 归一化模板/发布名称（去首尾空白并压缩连续空白）。
func normalizeName(text string) string {
	return strings.Join(strings.Fields(strings.TrimSpace(text)), " ")
}

// normalizeStatus 归一化发布状态为小写枚举值。
func normalizeStatus(text string) string {
	text = strings.ToLower(strings.TrimSpace(text))
	switch text {
	case "published", "publish", "released", "release":
		return "published"
	case "draft":
		return "draft"
	case "archived", "archive":
		return "archived"
	case "":
		return "draft"
	default:
		return text
	}
}

// ErrNotPublished 表示模板尚未发布过任何版本。
var ErrNotPublished = errors.New("reporting: template not published")

// GetPublishedVersion 按模板 uuid 取当前已发布版本：
// 委托仓储读取模板的 published_version 对应版本记录；未发布返回 ErrNotPublished。
func (publicationService *PublicationService) GetPublishedVersion(templateUUID string) (*models.CustomReportTemplateVersion, error) {
	if templateUUID == "" {
		return nil, errors.New("reporting: template uuid required")
	}
	if publicationService.repo == nil {
		return nil, errors.New("reporting: publication repository not configured")
	}
	versionValue, err := publicationService.repo.GetPublishedVersion(templateUUID)
	if err != nil {
		return nil, err
	}
	if versionValue == nil {
		return nil, ErrNotPublished
	}
	return versionValue, nil
}

// ListVersions 列出模板的版本历史（按版本号升序）。
func (publicationService *PublicationService) ListVersions(templateUUID string) ([]models.CustomReportTemplateVersion, error) {
	if templateUUID == "" {
		return nil, errors.New("reporting: template uuid required")
	}
	if publicationService.repo == nil {
		return nil, errors.New("reporting: publication repository not configured")
	}
	versions, err := publicationService.repo.ListVersions(templateUUID)
	if err != nil {
		return nil, err
	}
	sort.Slice(versions, func(i, count int) bool { return versions[i].Version < versions[count].Version })
	return versions, nil
}

// publicationStore 扩展仓储能力（发布与版本读取）；仓储未实现时返回明确错误。
type publicationStore interface {
	GetVersion(ctx context.Context, templateUUID string, version int) (*models.CustomReportTemplateVersion, error)
	Publish(ctx context.Context, templateUUID, publishedBy string) (*models.CustomReportTemplateVersion, error)
}

func (publicationService *PublicationService) storeHandle() (publicationStore, error) {
	if publicationService == nil || publicationService.repo == nil {
		if models.DB == nil {
			return nil, errors.New("reporting: publication repository not configured")
		}
		return store.NewGormTemplateRepository(nil), nil
	}
	currentPublicationStore, ok := publicationService.repo.(publicationStore)
	if !ok {
		return nil, errors.New("reporting: publication repository does not support version operations")
	}
	return currentPublicationStore, nil
}

// Publish 发布模板：归一化发布人并生成新的不可变版本记录。
func (publicationService *PublicationService) Publish(ctx context.Context, templateUUID, publishedBy string) (*models.CustomReportTemplateVersion, error) {
	templateUUID = strings.TrimSpace(templateUUID)
	if templateUUID == "" {
		return nil, errors.New("reporting: template uuid required")
	}
	publishedBy = normalizeName(publishedBy)
	repo, err := publicationService.storeHandle()
	if err != nil {
		return nil, err
	}
	if ctx == nil {
		ctx = context.Background()
	}
	return repo.Publish(ctx, templateUUID, publishedBy)
}

// GetVersion 读取模板指定版本；version <= 0 时读取当前已发布版本。
func (publicationService *PublicationService) GetVersion(ctx context.Context, templateUUID string, version int) (*models.CustomReportTemplateVersion, error) {
	templateUUID = strings.TrimSpace(templateUUID)
	if templateUUID == "" {
		return nil, errors.New("reporting: template uuid required")
	}
	if version <= 0 {
		return publicationService.GetPublishedVersion(templateUUID)
	}
	repo, err := publicationService.storeHandle()
	if err != nil {
		return nil, err
	}
	if ctx == nil {
		ctx = context.Background()
	}
	versionValue, err := repo.GetVersion(ctx, templateUUID, version)
	if err != nil {
		return nil, err
	}
	if versionValue == nil {
		return nil, fmt.Errorf("%w: version %d", ErrNotPublished, version)
	}
	return versionValue, nil
}

// publicationUUID 生成发布版本记录 uuid。
func publicationUUID() string {
	now := time.Now().UTC()
	return fmt.Sprintf("pub-%d-%09d", now.Unix(), now.Nanosecond())
}
