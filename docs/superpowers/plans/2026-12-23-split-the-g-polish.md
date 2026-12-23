# Split the G polish: implementation plan

> **For agentic workers:** use superpowers:executing-plans to implement this plan task by task.

**Goal:** a convincing hand, a warning before beer spills, a clear reason when the game ends a gulp, and a cleaner rim and result.

**Architecture:** the hand stays a shape computed in the fragment shader of `view.ts`, with more bones and a cheap test that skips rays that
can't hit it. The spill logic is a small pure file, used by the page. The rules in `sim.ts` don't change.

**Tech stack:** Vue 3, TypeScript, WebGL 1, Vitest. **Spec:** `docs/superpowers/specs/2026-12-23-split-the-g-polish-design.md`

## Global constraints

- `sim.ts`, `server.ts` and `games/` stay untouched. No new libraries or downloads.
- Drawing takes at most 15% longer than before, on the same computer.
- `isCalm()` players get no grip movement.

## Review focus

- Letting go just before the breath runs out must say "Ahhh…", not "Out of breath!" → task 1 test.
- A normal, good gulp must not be nagged by the warning → task 1 test.
- A finger or nail must not poke through any of the eight glasses → task 2 pictures.
- A phone without WebGL still gets the messages → task 1, which doesn't use `view.ts`.
- Many players with nearly the same score: tags stay readable and on the screen → task 3 pictures, with 12 names.

## Tasks

### 1. Spill warning and reasons
**Files:** create `new-games/split-the-g/spill.ts` and `spill.test.ts`; change `SplitTheGPage.vue`.
**Produces:** `dangerOf(gulp: Gulp): number` (0 is fine, above 0 warns, 1 is the limit) and
`endOf(gulp: Gulp, holding: boolean): 'you' | 'shirt' | 'breath' | 'dry'`, called at the tick the glass starts to go down.

- [ ] Tests: at full tilt, `dangerOf` is above 0 before `gulp.shirt` is, for every glass; it reaches 1 at the limit; at the pace of a perfect gulp it's
  above 0 in under 10% of the ticks; `endOf` gives each of the four answers.
- [ ] Implement, then use them in the page: repeating sound and haptics, "Too fast! Ease off", and the end messages of the spec.

### 2. The hand
**Files:** `new-games/split-the-g/view.ts`.
**Produces:** `RealView.grip: number` (0 relaxed, 1 tight) and `draw()` returning where the rim is on the screen, for task 3.

- [ ] Measure the drawing time now. Build a page that draws any glass at any moment, for pictures.
- [ ] Resculpt: three bones a finger, thumb with joint and nail, palm, cuffed sleeve, skin. Check pictures of all eight glasses at five moments.
- [ ] Measure again: at most 15% more.

### 3. Beer over the rim, clean rim, result
**Files:** `view.ts`, `scene.ts`, `SplitTheGPage.vue`.

- [ ] Beer runs from the rim on both sides of the mouth, by `dangerOf`. No black dashes on the rim.
- [ ] The whole word shows on the result at 360 and 390 pixels wide. 12 close names don't cover each other.

### 4. Finish
- [ ] `npm run check`, `npm test`, `npm run build`, `npm run changes`. Play it through in both modes.
- [ ] `CHANGES.md`, `HANDOFF.md`, new screenshots.
