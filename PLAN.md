# Filebrowser Fork Plan

Get CI working, pin GHA actions to SHAs, set up Renovate and Release Please.

## Tasks

### 1. Fix CI for fork

**`.goreleaser.yml`:**
- [ ] Remove `dockers` section (all Docker image builds)
- [ ] Remove `docker_manifests` section
- [ ] Remove `homebrew_casks` section
- [ ] Keep `builds` and `archives` as-is (multi-arch binary builds work great)

**Remove Docker files:**
- [ ] Delete `Dockerfile`, `Dockerfile.s6`, `docker/`, `compose.yaml`

**`ci.yaml`:**
- [ ] Replace hardcoded `go-version: "1.26.x"` / `"1.26"` with `go-version-file: ./go.mod` in all jobs
- [ ] In `release` job: remove Docker steps (setup-qemu, setup-buildx, docker login)
- [ ] In `release` job: change `GH_PAT` to `GITHUB_TOKEN` (no need for a PAT on our fork)
- [ ] Pin all actions to SHAs (see below)

**`lint-pr.yaml`:**
- [ ] Keep or remove — semantic PR titles are nice for Release Please conventional commits
- [ ] Pin actions to SHAs

### 2. Pin GHA actions to SHAs

`ci.yaml`:
- [ ] `actions/checkout@v6`
- [ ] `actions/setup-go@v6`
- [ ] `actions/setup-node@v6`
- [ ] `pnpm/action-setup@v6`
- [ ] `golangci/golangci-lint-action@v9`
- [ ] `go-task/setup-task@v2`
- [ ] `goreleaser/goreleaser-action@v7`

`lint-pr.yaml`:
- [ ] `amannn/action-semantic-pull-request@v6`
- [ ] `marocchino/sticky-pull-request-comment@v3`

### 3. Clean up upstream maintenance-mode references

- [ ] Update PR template (`.github/PULL_REQUEST_TEMPLATE.md` or similar) — remove maintenance mode language
- [ ] Update README if it mentions archived/maintenance status
- [ ] Remove or update `CLAUDE.md` if it references maintenance mode
- [ ] Check `CONTRIBUTING.md`, `SECURITY.md`, issue templates for stale references

### 4. Release Please

- [ ] Add `release-please.yml` workflow
- [ ] Configure for Go + npm (frontend has its own version)
- [ ] Release Please creates the release → existing `release` job in `ci.yaml` triggers on tag and runs GoReleaser
- [ ] After first release: update `versions.json` in rasp-web to point at `apkatsikas/filebrowser`

### 5. E2E tests (Playwright)

Add a GHA workflow that runs Playwright against a live filebrowser instance to validate the delete-only user flow.

- [ ] Start filebrowser in CI with a temp directory and DB
- [ ] Provision a delete-only user (same perms as the `deleter` user in Ansible)
- [ ] Create a test file in the served directory
- [ ] Playwright test: log in as delete-only user, verify file is visible, delete it via UI, verify it's gone
- [ ] Verify non-permitted actions (upload, rename, etc.) are blocked in the UI
- [ ] Run on push/PR alongside existing CI jobs

### 6. Use .nvmrc for Node version

- [ ] Add `.nvmrc` with Node version at repo root
- [ ] Replace hardcoded `node-version: "24.x"` with `node-version-file: .nvmrc` in all workflow jobs
- [ ] Renovate tracks `.nvmrc` via its `nvm` manager
