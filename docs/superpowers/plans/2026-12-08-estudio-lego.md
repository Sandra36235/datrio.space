# Estudio Lego Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the home page's studio room with a close-up worktable full of clickable Lego-style builds and Sandra as a minifig.

**Architecture:** A new `studio-lego.js` builds the scene from primitives (shared geometries, instanced studs) and exposes per-frame animation; `rooms.js#makeStudio` delegates to it. `universe.js` gets the build data, raycast click/hover and an in-page card; tour, mobile corners and captions point at the new builds.

**Tech Stack:** Vanilla ES modules, Three.js (`vendor/three.module.js`), Node assert scripts in `scripts/`.

**Spec:** `docs/superpowers/specs/2026-12-08-estudio-lego-design.md`

## Global Constraints

- Brand colours: cherry `#8E1825`, columbia `#C8D9EC`, butter `#FFEDAD`, chocolate `#3D2722`, paper `#FFF8EE`.
- Lego unit `U=.16`, brick height `.192`, plate `.064`; table top at `y=0`.
- Build keys, exactly: `dashboards, routes, pricing, etl, robot, forecast, teaching, trackmiau, eusebios, idea`; plus `sandra` (minifig) and existing `dog`.
- Copy in Spanish, first person, «tú»; facts only from the published CV (Formación page).
- Never touch salon code paths, pet paintings, Puyol's corner. Never commit `liquid-glass-demo.html`.
- `prefers-reduced-motion`: no bounce/animation.
- Cache-bust every changed module import (`?v=`).

## Review Focus

- Tap on a phone (portrait, `touch-action: pan-y`): a tap on a build must open it, a vertical scroll must not. → Task 3 browser check.
- Clicking a build while a card is already open or the intro tour is running must not stack dialogs. → Task 3 guard `if(dialog.open||document.body.classList.contains('touring'))return`.
- Switching salon ↔ estudio must clear hover state (no build stuck raised). → Task 3 `clearHover()` in `chooseRoom`.
- Draw calls on phones: whole studio ≤ 450 meshes. → Task 1 test asserts mesh count.
- Old hashes/links `#estudio` and `rincon.html?zona=work|board` keep working (rincon falls back). → Task 4 browser check of `rincon.html?zona=work`.

---

### Task 1: Lego kit + scene builder

**Files:**
- Create: `studio-lego.js`
- Modify: `rooms.js` (`makeStudio` → `return makeLegoStudio()`; import; drop studio-only helpers only if unused elsewhere)
- Modify: `room-life.js#animateRoom` (call `room.userData.legoTick?.(t,dt)`)
- Test: `scripts/check-living-room.mjs`

**Interfaces:**
- Produces: `export const LEGO_KEYS` (array above); `export function makeLegoStudio(): THREE.Group` — group named `'estudio'`, children groups named `lego-<key>` with `userData.legoKey=key` and `userData.anchor=[x,y,z]` (pin point, top of build); minifig group `lego-sandra`; `userData.life` (same shape room-life expects) and `userData.legoTick(t,dt)`; `userData.setHover(key|null)`.

- [ ] Step 1: add to `check-living-room.mjs` after the room loop:
```js
const {LEGO_KEYS}=await import('../studio-lego.js?v=1');
const studio=makeStudio();studio.updateWorldMatrix(true,true);
for(const key of [...LEGO_KEYS,'sandra']){const g=studio.getObjectByName('lego-'+key);assert(g,key+': build missing');
 const b=new T.Box3().setFromObject(g);assert(Number.isFinite(b.min.y)&&b.min.y>-.01,key+': below the table');}
let meshes=0;studio.traverse(o=>{if(o.isMesh)meshes++});assert(meshes<=450,'too many meshes: '+meshes);
console.log('Lego studio:',LEGO_KEYS.length,'builds,',meshes,'meshes');
```
- [ ] Step 2: run `node scripts/check-living-room.mjs` → FAIL (module missing).
- [ ] Step 3: implement `studio-lego.js`: kit `brick(group,w,d,h,color,x,y,z,{studs=true})` in stud units queuing studs; `finish(group)` → one `InstancedMesh` per colour; table, back wall with «datrio» stud mosaic, bins shelf; 10 builds + minifig (Sandra: long brown hair, white shirt, cherry detail) + existing `createPoodle3D()` sitting on a pouf; animations in `legoTick` (bars, truck, conveyor, robot wave, bulb flicker, minifig placing a brick, hover bounce).
- [ ] Step 4: run → PASS; also `node scripts/check-tour.mjs` still PASS.
- [ ] Step 5: commit «Studio: Lego worktable scene».

### Task 2: Content and in-page card

**Files:** Modify `universe.js` (`data`, `points.estudio`, `HOME_VIEW.estudio`, `enterObject`, new `legoDetail(key)`), `style.css` or `maximal.css` (card chips/link styles if missing).

**Interfaces:**
- Consumes: `LEGO_KEYS`, group `userData.anchor`.
- Produces: `data[key]={name,title,text,chips:[...],link:{href,label}}` for every Lego key and `sandra`; `legoDetail(key)`; `LEGO_SHOTS[key]={angle,elevation,zoom,focus}` exported for mobile.

- [ ] Step 1: write copy per spec table (links exactly as spec).
- [ ] Step 2: `enterObject(key)` for Lego keys → `setShot(LEGO_SHOTS[key])`, then after 450 ms `legoDetail(key)`; dialog close → `resetView()` when `active==='estudio'`.
- [ ] Step 3: browser check: each `#object-buttons` shortcut opens the right card; no console errors.
- [ ] Step 4: commit.

### Task 3: Click, hover, guards

**Files:** Modify `universe.js` (canvas pointer handlers, `chooseRoom`).

- [ ] Step 1: raycast helper `pickLego(e)` against `rooms.estudio` → nearest ancestor with `userData.legoKey`.
- [ ] Step 2: `pointerup` without drag in estudio → `enterObject(key)`; guard dialog/touring.
- [ ] Step 3: `pointermove` (pointerType mouse, not dragging) → `setHover(key)`, `canvas.style.cursor`; `clearHover()` on room change/leave.
- [ ] Step 4: browser check desktop (hover raises, click opens) and mobile tap; commit.

### Task 4: Tour, captions, Rincones, thumbnail

**Files:** Modify `tour-math.js` (`STUDIO_CHAPTERS` ids `estudio, tableros, robot, idea`), `scripts/check-tour.mjs`, `index.html` (3 studio captions, `universe.js?v=`, intro text), `tour.js` import version, `mobile.js` (`CORNERS.estudio` = Lego keys with `LEGO_SHOTS`), replace `art/card-estudio.webp`.

- [ ] Step 1: update `check-tour.mjs`: ids `['estudio','tableros','robot','idea']`; final focus equals `idea` shot focus.
- [ ] Step 2: run → FAIL; update `tour-math.js` → PASS.
- [ ] Step 3: captions + mobile corners; browser check intro, Rincones on 375×812, `rincon.html?zona=work` still loads.
- [ ] Step 4: screenshot new table → crop to `art/card-estudio.webp` (same size as current); commit.

### Task 5: Final verification
- [ ] Both check scripts pass; desktop 1366×860 and mobile 375×812 without horizontal scroll or console errors; reduced-motion static. Show Sandra; push only on her approval.
