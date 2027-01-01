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

## Re-audit 2027-01-01 (plan: 前后端全量代码级分析与语义化命名重构)

### Scope and artifacts

- Frontend analysis: tool `tools/reverse/analyze_frontend.js` scanned **286** code/config files under `frontend/src/**` (Vue 177 / JS 104 / JSON 5; 140,562 lines: template 23,574 / script 93,341 / style 9,889; template compile errors 0). Pre-refactor baseline: `docs/analysis/frontend-code-analysis-pre-refactor.json`.
- Backend analysis: `backend/tools/analyze_backend/Main.go` scanned **634** files under `backend/src/**` (Go 627 / test 23 / C-H 5 / SQL 2; 121,244 lines; 109 package directories; parse errors 0). Pre-refactor baseline: `docs/analysis/backend-code-analysis-pre-refactor.json`.
- Reports: `docs/analysis/frontend-code-analysis.md` / `.json` and `docs/analysis/backend-code-analysis.md` / `.json` (100% file coverage, architecture graph, domain/data-flow review, complex-file review, naming audit).
- Conventions: `docs/analysis/frontend-naming-convention.md`, `docs/analysis/backend-naming-convention.md`.
- File/metric ledgers: `frontend-file-rename-ledger.json`, `backend-file-rename-ledger.json`, `frontend-naming-ledger.json`, `backend-naming-ledger.json`.

### Rename statistics (before → after)

- Frontend file naming: non-PascalCase files **253 → 0**; naming audit issues: single-letter bindings **29 → 0**, numbered synthetic identifiers **4,359 → 0**, vague declarations **43 → 0**, vague Vue data keys **44 → 0** (39 remaining at the start of this pass: 33 files, 39 data keys remapped), vague Vue props **7 → 0**, minified default exports **139 → 0**.
- Frontend identifier ledger: **230** files initially transformed; **8,082** bindings, **25** exports, **6** Vue props, **39** Vue data keys, **5** template aliases renamed. `verify_template_parity.js` reverse-maps both props and data keys via the ledger.
- Backend file naming: non-PascalCase `.go` files **584 → 0**; recovery/synthetic filenames **59 → 0**; spelling-error filenames **7 → 0**; package directories/package names/import paths unchanged.
- Backend identifier ledger: **506** files changed, **6,000** identifiers renamed (local 2,757 / param 1,664 / range 1,147 / receiver 325 / field 69 / result 25 / typeparam 10 / const 3), **0** protected symbols skipped; vague declarations **2,980 → 0**, numbered synthetic **955 → 0**, single-letter **0**.

### Gate outputs (2027-01-01)

- `node tools/reverse/analyze_frontend.js --verify`: `files=286 lines=140562 nonPascal=0 single=0 numbered=0 vagueDecl=0 vagueDataKeys=0 minifiedExports=0 parseErrors=0` → OK.
- `node tools/reverse/analyze_backend/Main.go --verify`: `files=634 go=627 test=23 native=5 sql=2 lines=121244 packages=109 nonPascal=0 legacy=0 typo=0 single=0 vague=0 numbered=0 parseErrors=0` → OK.
- `cd frontend && npm run check`: `check-pages` total=138/checked=137/missing=0/placeholders=0; `check-quality` errorCount=0 (semantic `filesScanned=319/legacyFilenames=0/nonCanonicalViewDirs=0/syntheticIdentifiers=0`; routes 175/175 styled; modules 651/651; i18n 0 missing); `check-api-layer` apiServices=38/storeModules=5/axiosFiles=2.
- `cd frontend && npm run build`: PASS.
- `node tools/reverse/verify_template_parity.js`: checked=163/163 passed=163 failed=0 missing=0.
- `python3 tools/reverse/verify_css_parity.py --gate`: baseline=148 checked=148 drift=0 unmapped=0.
- `python3 tools/reverse/verify_asset_manifest.py --gate`: baseline=3865 public=3865 dist=3865 mismatched=0.
- `node tools/reverse/sync_route_aliases.js --check`: aliases=18 componentWrappers=4 canonical=125 duplicates=0.
- `node tools/reverse/build_route_map.js --check`: routes=175 unresolved=0 nullChunk=0.
- `backend/tools/verify_gates.sh`: ALL GATES PASSED (`gofmt` clean; `CGO_ENABLED=1 go build ./...`; `go vet ./...`; `CGO_ENABLED=1 go test ./...` incl. `ISMServer/gates`; native asset manifest; reverse parity gates; frontend `npm run check`).
- `python3 tools/reverse/compare_backend_symbols.py`: ELF functions 9,743 / artifacts 5,680 / backend declarations 7,381 / matched **4,063** / missing **0**.
- `git status --porcelain 原项目`: 0 lines (read-only boundary preserved).

### Environment note

- `backend/tools/verify_gates.sh --with-ui` (Playwright) and `--with-linux-cgo` were not run in this pass; their prior 2026-12-31 evidence remains recorded above and in `docs/analysis/alignment-report.md`.
