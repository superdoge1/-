# Cross-border E-commerce Learning Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deliver and publish the Cross-border Field Desk.

**Architecture:** Astro renders typed MDX; local TypeScript islands manage learning state with no server API.

**Tech Stack:** Astro 7, MDX, TypeScript, Vitest, Playwright, GitHub Pages Actions.

**Spec:** `docs/superpowers/specs/2026-08-23-cross-border-learning-site-design.md`

## Global Constraints

- Base path `/-/`; storage key `crossBorderLearningProgress.v1`.
- Live business rules require dated primary-source verification.

### Task 1: Course engine

- [x] Define typed content, graph validation, local progress, and scoring.
- [x] Test malformed state, current-id filtering, scoring, duplicates, missing dependencies, and cycles.

### Task 2: Learning interface

- [x] Build all routes, interactions, 11 original lessons, disclaimers, and source trails.
- [x] Verify desktop/mobile persistence, base paths, capstone, and 404 behavior.

### Task 3: Deployment

- [x] Add README, license, lockfile, Node version, and Pages workflow.
- [x] Push `main`, enable Pages, and verify the public URL.

Deployment verified on 2026-08-24: [public site](https://superdoge1.github.io/-/) and [successful verify/build/deploy run](https://github.com/superdoge1/-/actions/runs/32683364792).
