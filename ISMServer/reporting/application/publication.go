// Package application —— ISMServer 逆向还原（publication.go）。
package application

import (
	"errors"
	"sort"

	"ISMServer/models"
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

func NewPublicationService() {
	// 逆向还原
}

func normalizeName() {
	// 逆向还原
}

func normalizeStatus() {
	// 逆向还原
}

// ErrNotPublished 表示模板尚未发布过任何版本。
var ErrNotPublished = errors.New("reporting: template not published")

// GetPublishedVersion 按模板 uuid 取当前已发布版本：
// 委托仓储读取模板的 published_version 对应版本记录；未发布返回 ErrNotPublished。
func (s *PublicationService) GetPublishedVersion(templateUUID string) (*models.CustomReportTemplateVersion, error) {
	if templateUUID == "" {
		return nil, errors.New("reporting: template uuid required")
	}
	if s.repo == nil {
		return nil, errors.New("reporting: publication repository not configured")
	}
	v, err := s.repo.GetPublishedVersion(templateUUID)
	if err != nil {
		return nil, err
	}
	if v == nil {
		return nil, ErrNotPublished
	}
	return v, nil
}

// ListVersions 列出模板的版本历史（按版本号升序）。
func (s *PublicationService) ListVersions(templateUUID string) ([]models.CustomReportTemplateVersion, error) {
	if templateUUID == "" {
		return nil, errors.New("reporting: template uuid required")
	}
	if s.repo == nil {
		return nil, errors.New("reporting: publication repository not configured")
	}
	versions, err := s.repo.ListVersions(templateUUID)
	if err != nil {
		return nil, err
	}
	sort.Slice(versions, func(i, j int) bool { return versions[i].Version < versions[j].Version })
	return versions, nil
}
