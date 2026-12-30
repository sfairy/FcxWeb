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
