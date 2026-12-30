# Alignment Re-Audit Evidence

## Re-audit 2026-12-31 (plan: 全量对齐复核与语义化重构)

Baseline: `docs/analysis/full_alignment_gap_closure_e04a914d.plan.md` (8 closure items completed).

### Static and build gates

- Backend: `gofmt` clean, `go build ./...` ok, `go vet ./...` ok, `go test ./...` 44 PASS / 0 FAIL / 0 SKIP (includes `backend/src/gates/runtime_gates_test.go`).
- Frontend: `npm run check` pass; Playwright `tests/visual-styles.spec.js` 1 passed (5 key pages computed-style + scoped CSS checks); route smoke enumerated 142 routes (`tests/routes.spec.js`).

### Live original vs restored parity

- Original runtime: `fcx-orig` container on `:18081`.
- Restored runtime: CGO-enabled `ismserver_cgo` binary on `:18082`.
- 133 authenticated status probes: status distribution `{200:110, 404:21, 400:1, 403:1}`; status diff vs original = 0.
- 207 GET content probes: 206 identical, 1 residual diff (`/ws/livestream/`: both 400, Content-Type `text/plain` vs empty).
- 511 unauthenticated route sweep: routing matches expected 302/200 behavior; only residual class is unregistered `/CustomReport/*` paths returning 404 on original vs 302 on restored, none present in the 133-route baseline.
- Baselines cross-checked: 545 backend routes, 138 menu pages, 142 frontend routes, computed-style baseline.

### Residual environment boundaries

- Original app/vendor entry bundles are absent from 原项目, so pixel-for-pixel side-by-side visual diff remains unreproducible; computed-style assertions are used instead.
- Live cameras, GPU/ONNX inference, and hardware encoders are not available in this environment.
- Linux+CGO production build verification requires the external builder (`/tmp/golinux` + Docker), not run on macOS.

Full structured data is stored in `docs/analysis/runtime-parity.json` (`reaudit_2026_12_31`).


## Semantic refactor (2026-12-31)

Plan: `全量对齐复核与语义化重构_ff7b923f.plan.md`

### Frontend

- 53 non-canonical view directories renamed to lowerCamelCase (routes/router unchanged).
- 450 hex-named modules under `api/services`, `utils/modules`, `constants/modules`, `mixins` renamed to semantic domain files; Babel/regenerator helpers imported directly from `@babel/runtime`.
- 352 compatibility shims removed (159 unreferenced deleted, 160 referenced replaced with real semantic modules, 14 `comp_*.js` aliases deleted, 7 util aliases consolidated).
- 24 duplicate `*__chunk_*.vue` / `Recovered_daf8_*.vue` components consolidated into semantic components; `components/registry.js` updated.
- AST-based scope renaming of synthetic identifiers (`paramN/localN/vmN/module_N/recordN/handlerN/fnN/eventN/listN/instanceN/valueN/errorN/slotProps/__inline_*/__req_*/__cjs_export_0/__interopDefault`); API/utility export aliases renamed and call sites updated.
- `frontend/scripts/check-quality.js` extended with section 9.7: `filesScanned=445, parsedScripts=291, legacyFilenames=0, nonCanonicalViewDirs=0, syntheticIdentifiers=0`, `shimFiles=0`, `definitionCount=678/listed=678/missingFiles=0`.

### Backend

- 4 dotted Go files renamed: `protocol/start_services.go`, `protocol/websocket_entry.go`, `task/TaskPlan/set_device_data.go`, `task/alarm/alarm_loop.go`.
- `models/restored_*.go` → `history_models.go`, `history_remote.go`, `protocol_models.go`, `schema_models.go`, `video_models.go`, `mib_models.go`, `structured_models.go`; `models/crud_gen.go` → `entity_crud.go`; `controllers/missing_actions.go` → `action_fallbacks.go`; `controllers/compat_templates.go` → `response_templates.go`; `controllers/compat_filter.go` → `response_filter.go`.
- 427 Go files refactored by AST (26,944 single-letter business variable renames); struct tags, JSON/SQL fields, exported symbols unchanged; conventional loop index `i` retained.
- New gate `backend/src/gates/semantic_gates_test.go` (`TestBackendSemanticNamingGate`) enforces no dotted files, no legacy restored/compat file names, no single-letter local/parameter names (excluding constructors/testing params).

### Final verification

- `gofmt` clean; `CGO_ENABLED=1 go build ./...` ok; `go vet ./...` ok; `CGO_ENABLED=1 go test ./...` all packages PASS.
- `npm run check` errorCount=0; `npm run build` pass; `backend/conf/integrity.json` regenerated (8539 files).
- Playwright `visual-styles.spec.js` 1 passed (5 key pages computed styles + scoped CSS).
- Live parity re-run vs `fcx-orig :18081` with freshly built CGO binary on `:18082`: 133 status probes diff=0; 207 content probes raw identical 203 / raw diff 4 of which 3 are JSON key-order only (parsed JSON equal) and 1 is `/ws/livestream/` Content-Type only; 511 unauth sweep equals baseline (`cmp_final.log` == `cmp_b4.log`, 14 pre-existing residuals, no regression). See `docs/analysis/runtime-parity.json`.
