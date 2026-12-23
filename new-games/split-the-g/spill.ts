// When to warn that it's coming too fast, and why a gulp ended. The rules themselves are in `sim.ts`.
import { BREATH_MS, SHIRT, step, TICK_MS, TILT_STEPS, type Glass, type Gulp } from './sim'

/** How far it looks ahead. At full tilt, the first drop and the end are only 0.3 seconds apart, so a warning then is too late. */
const AHEAD_MS = 300

/** From 0, all fine, to 1: that's it, it's all down your shirt. Above 0, it spills soon if you keep it tipped like this. */
export function dangerOf(glass: Glass, gulp: Gulp, tilts: number[]) {
  const last = tilts.at(-1) ?? 0
  // Where a quick thumb is going, not only where it is. A slow one can still turn back
  const tilt = last && Math.max(1, Math.min(TILT_STEPS, Math.round(last + Math.max(0, last - (tilts.at(-6) ?? 0) - 20) * 2)))
  if (gulp.letGo !== undefined || !tilt) return Math.min(1, gulp.shirt / SHIRT)
  const soon = { ...gulp }
  for (let ms = 0; ms < AHEAD_MS; ms += TICK_MS) step(glass, soon, tilt)
  if (soon.shirt === gulp.shirt) return 0
  return Math.min(1, 0.25 + 0.75 * (gulp.shirt / SHIRT))
}

export type End = 'you' | 'shirt' | 'breath' | 'dry'

/** Ask when the glass starts to go down. `holding` is whether the player still held it. */
export function endOf(gulp: Gulp, holding: boolean): End {
  if (gulp.shirt >= SHIRT) return 'shirt'
  if (!holding) return 'you'
  return gulp.breath >= BREATH_MS ? 'breath' : 'dry'
}
