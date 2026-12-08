# Estudio compu + Datrio OS Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Replace the Lego studio with the original pastel studio, Sandra seated from behind at a big monitor, and an HTML «Datrio OS» with six folders.

**Architecture:** `rooms.js#makeStudio` returns to the original room; `studio-pieces.js` gains `sandraBack(g)` and a bigger monitor whose screen mesh is named `os-screen`. New `datrio-os-data.js` (content) + `datrio-os.js` (UI, `openOS({onClose})`) + `datrio-os.css`. `universe.js` opens it from the screen.

**Tech Stack:** Vanilla ES modules, Three.js, Node assert scripts.

**Spec:** `docs/superpowers/specs/2026-12-08-estudio-compu-design.md`

## Global Constraints
- Folder order exactly: `Tableros, Proyectos, Ideas ML, Fotos, Cursos, Libros`.
- Brand: cherry `#8E1825`, columbia `#C8D9EC`, butter `#FFEDAD`, chocolate `#3D2722`, paper `#FFF8EE`.
- Spanish, «tú», facts only from the CV / existing pages. No Lego left in the site.
- Bump every changed module `?v=`; same module ⇒ same version everywhere.

## Review Focus
- Esc / back button while a photo viewer or book card is open → closes that layer only.
- Opening the OS twice (double click on screen) → one overlay.
- Phone 375×812: windows fit, no horizontal scroll.
- External link (Kurtos) opens in a new tab; internal links stay.
- Body scroll locked while OS is open and restored after.

### Task 1: Scene — original studio, Sandra from behind, OS screen
Files: `rooms.js`, `studio-pieces.js`, delete `studio-lego.js`, `studio-lego-data.js`, `scripts/check-living-room.mjs`.
- [ ] Test: studio has mesh `os-screen`; group `sandra-back` with bounds min.y ≥ 0 and max.y > 2; no `lego-*` objects. Run → FAIL.
- [ ] Implement; run → PASS; commit.

### Task 2: Datrio OS content + UI
Files: create `datrio-os-data.js`, `datrio-os.js`, `datrio-os.css`; test in `check-living-room.mjs`.
- [ ] Test: `FOLDERS.map(f=>f.name)` equals the order above; each folder ≥ 2 items; every internal `href` (no `http`, `mailto`) resolves to an existing file (strip `#`); `BOOKS` ≥ 11 with `title, author, why, shelf`. Run → FAIL.
- [ ] Implement data; run → PASS. Implement UI (`openOS({onClose})`, `closeOS()`); browser check; commit.

### Task 3: Wiring — click, intro, Rincones, captions, thumbnail
Files: `universe.js`, `mobile.js`, `tour-math.js`, `tour.js`, `index.html`, `scripts/check-tour.mjs`, `art/card-estudio.webp`.
- [ ] Test: STUDIO_CHAPTERS ids `estudio, compu, pizarra, diplomas`, ends on diplomas `[-.6,3.05,-3.9]`. Run → FAIL; implement → PASS.
- [ ] `enterObject('computer')` → over-shoulder shot, then `openOS({onClose:resetView})`; raycast click/hover on monitor; points `computer, board, degrees, dog`; mobile corners; captions; new thumbnail; browser PC + 375×812; commit.
