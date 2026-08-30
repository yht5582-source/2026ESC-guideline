# 2026 ESC Conservative Public Navigator Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and deploy a copyright-conscious, non-prescriptive Traditional-Chinese navigator for four 2026 ESC documents.

**Architecture:** A static React/Vite application separates immutable source metadata, pure navigation/safety functions, and accessible UI components. No patient identifiers, persistence, analytics, backend, clinical scoring, or treatment recommendation logic is included.

**Tech Stack:** React, TypeScript, Vite, Vitest, Testing Library, GitHub Actions, GitHub Pages

**Spec:** `docs/superpowers/specs/2026-08-30-conservative-public-navigator-design.md`

## Global Constraints

- Repository base is exactly `/2026ESC-guideline/`.
- All user-facing clinical text is Traditional Chinese.
- ESC materials are linked, not reproduced, translated, or converted into recommendation algorithms.
- Safety Gate precedes all navigation output; unknown is never treated as negative.
- No patient identifiers, free-text history, local persistence, analytics, network submission, Class/Level, thresholds, doses, or personalized recommendations.
- Every task uses red-green-refactor and preserves unrelated behavior.

---

### Task 1: Project foundation and source metadata

**Files:** Create `package.json`, TypeScript/Vite configs, `src/data/documents.ts`, `src/types.ts`, and metadata tests.

**Interfaces:** Produces `EscDocument`, `TopicCard`, and immutable `documents` used by search and UI.

- [ ] Write failing tests for four unique official documents, dates, URLs, and copyright boundary copy.
- [ ] Run tests and confirm failure.
- [ ] Implement the minimal typed metadata and configuration.
- [ ] Run tests and typecheck.

### Task 2: Safety Gate domain

**Files:** Create `src/domain/safetyGate.ts` and `src/domain/safetyGate.test.ts`.

**Interfaces:** Produces `evaluateSafety(signals): SafetyResult` with `urgent`, `unknown`, or `routine-information` states.

- [ ] Write failing tests for urgent flags, explicit negatives, and unknown inputs.
- [ ] Run tests and confirm failure.
- [ ] Implement the pure function without diagnosis or treatment output.
- [ ] Run focused tests.

### Task 3: Search and query-organizer domain

**Files:** Create `src/domain/search.ts`, `src/domain/organizer.ts`, and tests.

**Interfaces:** Produces `searchTopics(query, module)` and `buildReadingChecklist(input)`.

- [ ] Write failing tests for Chinese/English matching, filtering, empty state, and checklist wording.
- [ ] Run tests and confirm failure.
- [ ] Implement minimal pure functions.
- [ ] Run focused tests and typecheck.

### Task 4: Shared visual system and application shell

**Files:** Create `index.html`, `src/main.tsx`, `src/App.tsx`, `src/styles.css`, and shared UI components.

**Interfaces:** Produces accessible header, footer, notices, cards, and section navigation.

- [ ] Write failing render/accessibility tests.
- [ ] Implement the approved burgundy/navy/warm-white responsive shell.
- [ ] Verify keyboard labels, focus states, and disclaimer visibility.

### Task 5: Dual-entry home and four modules

**Files:** Create `src/components/Home.tsx`, `ModuleGrid.tsx`, and component tests.

**Interfaces:** Produces entry selection and module cards driven only by `documents`.

- [ ] Write failing tests for two entry paths and four modules.
- [ ] Implement entry navigation and module presentation.
- [ ] Run component tests.

### Task 6: Reading-question organizer

**Files:** Create `src/components/Organizer.tsx`, `SafetyPanel.tsx`, and tests.

**Interfaces:** Consumes domain functions; produces a non-prescriptive checklist and official links.

- [ ] Write failing interaction tests for incomplete, urgent, and routine information states.
- [ ] Implement controlled form without identifiers/free text.
- [ ] Verify Safety Gate appears before reading output.

### Task 7: Guideline explorer

**Files:** Create `src/components/Explorer.tsx`, `TopicCard.tsx`, and tests.

**Interfaces:** Consumes `searchTopics`; produces filters, empty state, and safe external links.

- [ ] Write failing search/filter/link tests.
- [ ] Implement explorer and clear-filter behavior.
- [ ] Run component tests.

### Task 8: Test matrix and production hardening

**Files:** Create `src/domain/testMatrix.test.ts`, `src/test/setup.ts`, and adjust source/tests only as failures prove necessary.

**Interfaces:** Produces a deterministic total of 295 passing tests.

- [ ] Add data-driven boundary cases with meaningful assertions.
- [ ] Run the complete suite and verify exactly 295 tests.
- [ ] Run typecheck and fix only root causes.

### Task 9: Documentation and Pages workflow

**Files:** Create `README.md`, `LICENSE`, `.gitignore`, `.github/workflows/deploy-pages.yml`.

**Interfaces:** Produces reproducible local commands and least-privilege Pages deployment.

- [ ] Document scope, limitations, official sources, and non-affiliation.
- [ ] Configure `contents: read`, `pages: write`, `id-token: write` only at deploy job where needed.
- [ ] Pin the latest stable majors to immutable release SHAs: `actions/checkout@v7.0.1`, `actions/setup-node@v7.0.0`, `actions/configure-pages@v6.0.0`, `actions/upload-pages-artifact@v5.0.0`, and `actions/deploy-pages@v5.0.0`.
- [ ] Verify the uploaded artifact is `dist` and the first-push Pages setup path is documented.

### Task 10: Clean verification, commit, push, and live QA

**Files:** Modify only files whose failures reveal a root cause.

**Interfaces:** Produces verified `main`, successful Actions run, and live Pages URL.

- [ ] Run isolated `npm ci`, full typecheck, exactly 295 tests, and production build.
- [ ] Inspect `dist/index.html` and every emitted JS/CSS/assets URL for `/2026ESC-guideline/`.
- [ ] Review git status/diff and run `git diff --check`.
- [ ] Commit and push `main` to the approved empty repository.
- [ ] Set Pages build type to `workflow`, wait for successful workflow and Pages deployment.
- [ ] Verify live page identity, non-blank content, console health, primary interaction, mobile viewport, and no asset 404s.
