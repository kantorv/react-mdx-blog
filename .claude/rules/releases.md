---
paths:
  - ".github/**"
---

# Branches, CI, releases and the GitHub Pages deploy

Loaded when you work on `.github/`. Ported from the chess app (`~/projects/chess-app/chessapp-analyze-v1/.github/
workflows/` on the author's machine: `ci.yml`, `cut-release.yml`, `release.yml`, `build-gh.yml`), less its second
host, its accessibility pass and its nightly run. Decided with the user 2026-12-11 (T16).

## 1. The branches

| Branch | What | Changes by |
| --- | --- | --- |
| `development` | The integration branch: every feature lands here | `feature/<KEY>-<slug>` merged `--no-ff` (locally, or a pull request) |
| `release/<X.Y.Z>` | A release being checked | `cut-release.yml`; fixes as pull requests into it |
| `hotfix/<slug>` | An urgent fix to what is live | Branched off `main`, a pull request into `main` |
| `main` | What the latest release shipped, and what GitHub Pages serves | Only release and hotfix pull requests, and `release.yml`'s version commit |

## 2. The workflows — `.github/workflows/`

| File | `name:` | Runs on | Does |
| --- | --- | --- | --- |
| `ci.yml` | CI | every pull request (opened, pushed to, reopened, **marked ready**); a push to `development`; by hand | `yarn test:run`, `yarn lint`, `VITE_SITE_URL=https://example.org yarn build:static` + `check:blog-build` + `check:static-build`, three jobs side by side. Skipped when only docs, `.md`, `.claude/`, `kanban.jsonl` or article images change, or for a pull request labelled `skip-ci` |
| `cut-release.yml` | Cut release | by hand: a bump (patch / **minor** / major) | Next version from the latest `vX.Y.Z` tag on origin (none: `0.1.0`); `release/<X.Y.Z>` off `development` with an empty marker commit; a draft pull request into `main`; dispatches CI on the branch |
| `release.yml` | Release | a pull request from `release/*` or `hotfix/*` merged into `main` | Tags the merge commit `vX.Y.Z` (release: the branch name; hotfix: latest + patch); the GitHub Release (commit subjects since the previous tag, `chore:` left out, then GitHub's generated notes); `package.json`'s `version` on `main`; `main` merged back into `development` (a conflict opens a `sync/…` pull request instead); the branch deleted; then dispatches the deploy |
| `deploy-pages.yml` | **Deploy to GitHub Pages** | `workflow_dispatch` only: `release.yml`, or by hand from `main` | `actions/configure-pages` → `VITE_SITE_URL` (its `origin`) and `BASE_PATH` (its `base_path` + `/`), `DEPLOY_TARGET=gh yarn build:static`, both dist checks, upload, `actions/deploy-pages` |

- **The deploy's `name:` is a contract**: `release.yml` dispatches it by name. Rename both together.
- **Why a dispatch, not a `push` trigger or a called workflow**: a push made with `GITHUB_TOKEN` starts no workflow,
  and a called workflow runs in `release.yml`'s `pull_request` context (`refs/pull/<n>/merge`), which the
  `github-pages` environment refuses. A dispatch runs at `refs/heads/main`.
- **No repository name is written anywhere**, so a site started from the template deploys unedited: `configure-pages`
  answers `https://<owner>.github.io` and `/<repo>` for a project site, or the domain and `""` with a custom domain.
- **A release pull request gets no CI when opened**: `cut-release.yml` opens it with `GITHUB_TOKEN`, and an event
  caused by `GITHUB_TOKEN` starts no workflow. So `cut-release.yml` dispatches CI on the branch (a run in the Actions
  tab, not a check on the pull request), and `ci.yml` also runs on `ready_for_review`: marking the draft ready is a
  person's act, and that run is the pull request's check. Fix pull requests into the branch, opened by a person, run
  it as usual. (Found on the first release, T17.)
- **Node 24** (`setup-node`), Yarn classic from the runner, `yarn install --frozen-lockfile`. A new check in
  "Commands" (`CLAUDE.md`) that a change must pass goes in `ci.yml` too.

## 3. Releasing

1. Actions → **Cut release** → Run workflow (minor unless told otherwise). It opens *Release vX.Y.Z*, a draft.
2. Check the site on the branch (`yarn build:static` + `yarn preview` locally; CI's dispatched run in the Actions
   tab). Fixes: pull requests into `release/<X.Y.Z>`.
3. Mark the pull request ready, wait for its CI check, and merge it (a merge commit, not squash: the back-merge relies on `main` and
   `development` sharing history). `release.yml` and then the deploy do the rest; the Actions tab shows both.
4. Locally: `git fetch && git switch development && git pull` (the back-merge and the version commit).

A redeploy without a release: Actions → **Deploy to GitHub Pages** → Run workflow on `main`.

## 4. Repository settings the workflows need (once per repository; not fixable from here)

- Settings → Pages → Build and deployment → **Source: GitHub Actions** (else "Get Pages site failed").
- Settings → Actions → General → Workflow permissions → **Allow GitHub Actions to create and approve pull requests**
  (`cut-release.yml`'s draft, `release.yml`'s sync pull request).
- A `development` branch on origin. Optionally the `skip-ci` label: `gh label create skip-ci --color '#5319e7'`.
- If `main` or `development` get branch protection: GitHub Actions in the bypass list (`release.yml` pushes to both).

## 5. Limits

- **A release that changes `.github/workflows/`** cannot be merged back by `release.yml`: GitHub refuses a
  `GITHUB_TOKEN` push that carries a workflow file, so step "Merge main back into development" fails. Finish by hand:
  `git switch development && git merge --no-ff origin/main && git push`. (A token with the `workflow` scope, as a
  secret, would lift this; not set up.)
- The workflows are checked by a YAML parse and by running their shell by hand; `actionlint` is not run anywhere yet.
